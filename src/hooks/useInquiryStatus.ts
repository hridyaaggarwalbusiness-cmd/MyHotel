import { useEffect } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '@/firebase/config'

const STORAGE_KEY = 'gmr_pending_inquiry_id'

export function saveInquiryId(id: string): void {
  try { localStorage.setItem(STORAGE_KEY, id) } catch {}
}

async function showNotification(title: string, body: string): Promise<void> {
  if (Notification.permission !== 'granted') return
  // ServiceWorkerRegistration.showNotification shows as a heads-up banner on Android,
  // unlike new Notification() which only appears in the tray silently.
  if ('serviceWorker' in navigator) {
    const reg = await navigator.serviceWorker.ready.catch(() => null)
    if (reg) {
      reg.showNotification(title, { body, icon: '/favicon.svg', vibrate: [200, 100, 200] } as NotificationOptions)
      return
    }
  }
  new Notification(title, { body, icon: '/favicon.svg' })
}

export function useInquiryStatus(): void {
  useEffect(() => {
    let id: string | null = null
    try { id = localStorage.getItem(STORAGE_KEY) } catch {}
    if (!id) return

    const unsub = onSnapshot(doc(db, 'inquiries', id), (snap) => {
      if (!snap.exists()) return
      const status = snap.data().status as string
      if (status === 'confirmed') {
        showNotification(
          'Inquiry Confirmed!',
          'Your room inquiry has been confirmed. We will contact you shortly.'
        )
        try { localStorage.removeItem(STORAGE_KEY) } catch {}
      } else if (status === 'rejected') {
        showNotification(
          'Inquiry Update',
          'Your inquiry could not be accommodated at this time. Please contact us for alternatives.'
        )
        try { localStorage.removeItem(STORAGE_KEY) } catch {}
      }
    })
    return unsub
  }, [])
}
