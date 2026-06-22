import { getMessaging, getToken, onMessage } from 'firebase/messaging'
import { doc, getDoc } from 'firebase/firestore'
import { app, db } from '@/firebase/config'

const VAPID_KEY = import.meta.env.VITE_FCM_VAPID_KEY as string | undefined
const SA_B64 = import.meta.env.VITE_FCM_SERVICE_ACCOUNT as string | undefined

interface ServiceAccount {
  client_email: string
  private_key: string
  project_id: string
}

const sa: ServiceAccount | null = (() => {
  try { return SA_B64 ? JSON.parse(atob(SA_B64)) : null } catch { return null }
})()

let tokenCache: { value: string; expiresAt: number } | null = null

function b64url(str: string): string {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

function b64urlBytes(buf: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

function pemToBuf(pem: string): ArrayBuffer {
  const b64 = pem.replace(/-----[^-]+-----/g, '').replace(/\s/g, '')
  const bin = atob(b64)
  const buf = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i)
  return buf.buffer
}

async function getOAuthToken(): Promise<string | null> {
  if (!sa) return null
  if (tokenCache && Date.now() < tokenCache.expiresAt) return tokenCache.value
  try {
    const now = Math.floor(Date.now() / 1000)
    const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
    const payload = b64url(JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/firebase.messaging',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }))
    const unsigned = `${header}.${payload}`
    const key = await crypto.subtle.importKey(
      'pkcs8', pemToBuf(sa.private_key),
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false, ['sign']
    )
    const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(unsigned))
    const jwt = `${unsigned}.${b64urlBytes(sig)}`
    const res = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwt,
      }),
    })
    const data = await res.json() as { access_token?: string }
    if (!data.access_token) return null
    tokenCache = { value: data.access_token, expiresAt: Date.now() + 55 * 60 * 1000 }
    return data.access_token
  } catch {
    return null
  }
}

export async function requestFCMToken(): Promise<string | null> {
  if (!('Notification' in window) || !VAPID_KEY) return null
  try {
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') return null
    const messaging = getMessaging(app)
    const token = await getToken(messaging, { vapidKey: VAPID_KEY })
    if (!token) return null
    onMessage(messaging, (payload) => {
      const title = payload.notification?.title ?? 'GM Resorts'
      const body = payload.notification?.body ?? ''
      if (title) new Notification(title, { body, icon: '/favicon.svg' })
    })
    return token
  } catch {
    return null
  }
}

export async function sendFCMPush(token: string, title: string, body: string): Promise<void> {
  if (!sa || !token) return
  try {
    const accessToken = await getOAuthToken()
    if (!accessToken) return
    await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        message: { token, notification: { title, body } },
      }),
    })
  } catch { /* silently fail */ }
}

export async function notifyAdmin(title: string, body: string): Promise<void> {
  try {
    const snap = await getDoc(doc(db, 'adminConfig', 'fcm'))
    const token = snap.data()?.token as string | undefined
    if (token) await sendFCMPush(token, title, body)
  } catch { /* silently fail */ }
}
