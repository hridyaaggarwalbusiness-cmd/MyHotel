import { getMessaging, getToken } from 'firebase/messaging'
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
  try { return SA_B64 ? JSON.parse(atob(SA_B64)) : null } catch (e) {
    console.error('[FCM] Failed to parse service account', e); return null
  }
})()

let tokenCache: { value: string; expiresAt: number } | null = null

function strToB64url(str: string): string {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  bytes.forEach(b => { bin += String.fromCharCode(b) })
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

function bufToB64url(buf: ArrayBuffer): string {
  let bin = ''
  new Uint8Array(buf).forEach(b => { bin += String.fromCharCode(b) })
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

function pemToBuf(pem: string): ArrayBuffer {
  const b64 = pem.replace(/-----[^-]+-----/g, '').replace(/\s/g, '')
  const bin = atob(b64)
  const buf = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i)
  return buf.buffer
}

async function getOAuthToken(): Promise<string | null> {
  if (!sa) { console.error('[FCM] No service account loaded'); return null }
  if (tokenCache && Date.now() < tokenCache.expiresAt) return tokenCache.value
  try {
    const now = Math.floor(Date.now() / 1000)
    const header  = strToB64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
    const payload = strToB64url(JSON.stringify({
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
    const jwt = `${unsigned}.${bufToB64url(sig)}`
    const res = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwt,
      }),
    })
    const data = await res.json() as { access_token?: string; error?: string }
    if (!data.access_token) {
      console.error('[FCM] OAuth token exchange failed:', data)
      return null
    }
    tokenCache = { value: data.access_token, expiresAt: Date.now() + 55 * 60 * 1000 }
    return data.access_token
  } catch (e) {
    console.error('[FCM] getOAuthToken error:', e)
    return null
  }
}

export async function requestFCMToken(): Promise<string | null> {
  if (!('Notification' in window)) { console.warn('[FCM] Notifications not supported'); return null }
  if (!VAPID_KEY) { console.error('[FCM] VAPID key missing'); return null }
  try {
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') { console.warn('[FCM] Notification permission denied'); return null }
    const messaging = getMessaging(app)
    const swReg = await navigator.serviceWorker.register('/firebase-messaging-sw.js')
    await navigator.serviceWorker.ready
    const token = await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg })
    if (!token) { console.error('[FCM] getToken returned empty'); return null }
    return token
  } catch (e) {
    console.error('[FCM] requestFCMToken error:', e)
    return null
  }
}

export async function sendFCMPush(token: string, title: string, body: string): Promise<void> {
  if (!sa)    { console.error('[FCM] sendFCMPush: no service account'); return }
  if (!token) { console.error('[FCM] sendFCMPush: no token');           return }
  try {
    const accessToken = await getOAuthToken()
    if (!accessToken) return
    const res = await fetch(
      `https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify({
            message: {
              token,
              notification: { title, body },
              data: {
                title,
                body,
                notificationType: title.toLowerCase().includes('confirm') ? 'confirmed' : 'rejected',
              },
              android: {
                priority: 'high',
                notification: {
                  channel_id: 'fcm_fallback_notification_channel',
                  notification_priority: 'PRIORITY_HIGH',
                  default_sound: true,
                  default_vibrate_timings: true,
                },
              },
              webpush: {
                headers: { Urgency: 'high', TTL: '86400' },
              },
            },
          }),
      }
    )
    if (!res.ok) console.error('[FCM] sendFCMPush API error:', await res.text())
  } catch (e) {
    console.error('[FCM] sendFCMPush error:', e)
  }
}

export async function notifyAdmin(title: string, body: string): Promise<void> {
  try {
    const snap = await getDoc(doc(db, 'adminConfig', 'fcm'))
    const token = snap.data()?.token as string | undefined
    if (!token) { console.warn('[FCM] No admin token in Firestore'); return }
    await sendFCMPush(token, title, body)
  } catch (e) {
    console.error('[FCM] notifyAdmin error:', e)
  }
}
