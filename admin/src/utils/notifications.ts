import { getMessaging, getToken, onMessage } from 'firebase/messaging'
import { doc, setDoc } from 'firebase/firestore'
import { app, db } from '@/firebase/config'

const VAPID_KEY = import.meta.env.VITE_FCM_VAPID_KEY as string | undefined
const SERVER_KEY = import.meta.env.VITE_FCM_SERVER_KEY as string | undefined

export async function setupAdminNotifications(): Promise<void> {
  if (!('Notification' in window) || !VAPID_KEY) return
  try {
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') return
    const messaging = getMessaging(app)
    const token = await getToken(messaging, { vapidKey: VAPID_KEY })
    if (token) {
      await setDoc(doc(db, 'adminConfig', 'fcm'), { token }, { merge: true })
      onMessage(messaging, (payload) => {
        const title = payload.notification?.title ?? 'GM Resorts Admin'
        const body = payload.notification?.body ?? ''
        if (title) new Notification(title, { body, icon: '/favicon.svg' })
      })
    }
  } catch { /* silently fail */ }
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
