import { getMessaging, getToken, onMessage } from 'firebase/messaging'
import { doc, getDoc } from 'firebase/firestore'
import { app, db } from '@/firebase/config'

const VAPID_KEY = import.meta.env.VITE_FCM_VAPID_KEY as string | undefined
const SERVER_KEY = import.meta.env.VITE_FCM_SERVER_KEY as string | undefined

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
  if (!SERVER_KEY || !token) return
  try {
    await fetch('https://fcm.googleapis.com/fcm/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `key=${SERVER_KEY}`,
      },
      body: JSON.stringify({
        to: token,
        notification: { title, body },
        data: { title, body },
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
