import { getMessaging, getToken, onMessage, deleteToken } from 'firebase/messaging'
import { doc, setDoc } from 'firebase/firestore'
import toast from 'react-hot-toast'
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

export async function getFreshFCMToken(forceRenew = false): Promise<string | null> {
  if (!VAPID_KEY) { console.error('[FCM] VAPID key missing'); return null }
  try {
    const messaging = getMessaging(app)
    if (forceRenew) {
      try { await deleteToken(messaging) } catch { /* no existing token — fine */ }
    }
    // Explicitly register SW and wait for it to be ready, then pass it to getToken.
    // This ensures the push subscription is tied to our firebase-messaging-sw.js,
    // not some stale or default registration.
    const swReg = await navigator.serviceWorker.register('/firebase-messaging-sw.js')
    await navigator.serviceWorker.ready
    const token = await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg })
    return token || null
  } catch (e) {
    console.error('[FCM] getFreshFCMToken error:', e)
    return null
  }
}

export async function setupAdminNotifications(): Promise<void> {
  if (!('Notification' in window)) return
  if (!VAPID_KEY) { console.error('[FCM] VAPID key missing'); return }
  try {
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') return
    const messaging = getMessaging(app)
    const swReg = await navigator.serviceWorker.register('/firebase-messaging-sw.js')
    await navigator.serviceWorker.ready
    const token = await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg })
    if (!token) { console.error('[FCM] getToken returned empty'); return }
    await setDoc(doc(db, 'adminConfig', 'fcm'), { token }, { merge: true })
    console.log('[FCM] Admin notifications set up, token saved')
    onMessage(messaging, (payload) => {
      const title = payload.data?.['title'] ?? payload.notification?.title ?? 'GM Resorts'
      const body  = payload.data?.['body']  ?? payload.notification?.body  ?? ''
      toast((title || 'Notification') + (body ? ` — ${body}` : ''), { duration: 8000, icon: '🔔' })
      new Notification(title || 'GM Resorts', { body, icon: '/favicon.svg' })
    })
  } catch (e) {
    console.error('[FCM] setupAdminNotifications error:', e)
  }
}

export async function sendFCMPush(token: string, title: string, body: string): Promise<boolean> {
  if (!sa)    { console.error('[FCM] sendFCMPush: no service account'); return false }
  if (!token) { console.error('[FCM] sendFCMPush: no FCM token');       return false }
  try {
    const accessToken = await getOAuthToken()
    if (!accessToken) return false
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
    if (!res.ok) {
      const errText = await res.text()
      console.error('[FCM] sendFCMPush API error:', errText)
      throw new Error(errText)
    }
    console.log('[FCM] Push sent:', title)
    return true
  } catch (e) {
    console.error('[FCM] sendFCMPush error:', e)
    throw e
  }
}
