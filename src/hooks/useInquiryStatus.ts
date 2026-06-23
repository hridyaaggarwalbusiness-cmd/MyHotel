import { useState, useEffect } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '@/firebase/config'

const INQUIRY_KEY = 'gmr_pending_inquiry_id'
const NOTIFICATION_KEY = 'gmr_pending_notification'

export function saveInquiryId(id: string): void {
  try { localStorage.setItem(INQUIRY_KEY, id) } catch {}
}

export function clearStoredNotification(): void {
  try { localStorage.removeItem(NOTIFICATION_KEY) } catch {}
}

export interface InquiryNotification {
  title: string
  body: string
  type: 'confirmed' | 'rejected'
}

async function showOsNotification(title: string, body: string): Promise<void> {
  if (Notification.permission !== 'granted') return
  if ('serviceWorker' in navigator) {
    const reg = await navigator.serviceWorker.ready.catch(() => null)
    if (reg) {
      reg.showNotification(title, {
        body,
        icon: '/favicon.svg',
        vibrate: [200, 100, 200],
        requireInteraction: true,
      } as NotificationOptions)
      return
    }
  }
  new Notification(title, { body, icon: '/favicon.svg' })
}

function storeNotification(n: InquiryNotification): void {
  try { localStorage.setItem(NOTIFICATION_KEY, JSON.stringify(n)) } catch {}
}

function loadStoredNotification(): InquiryNotification | null {
  try {
    const raw = localStorage.getItem(NOTIFICATION_KEY)
    return raw ? (JSON.parse(raw) as InquiryNotification) : null
  } catch { return null }
}

export function useInquiryStatus(): InquiryNotification | null {
  const [notification, setNotification] = useState<InquiryNotification | null>(
    () => loadStoredNotification()
  )

  useEffect(() => {
    let id: string | null = null
    try { id = localStorage.getItem(INQUIRY_KEY) } catch {}
    if (!id) return

    const unsub = onSnapshot(doc(db, 'inquiries', id), (snap) => {
      if (!snap.exists()) return
      const status = snap.data().status as string
      if (status === 'confirmed') {
        const n: InquiryNotification = {
          title: 'Inquiry Confirmed!',
          body: 'Your room inquiry has been confirmed. We will contact you shortly.',
          type: 'confirmed',
        }
        showOsNotification(n.title, n.body)
        storeNotification(n)
        setNotification(n)
        try { localStorage.removeItem(INQUIRY_KEY) } catch {}
      } else if (status === 'rejected') {
        const n: InquiryNotification = {
          title: 'Inquiry Update',
          body: 'Your inquiry could not be accommodated at this time. Please contact us for alternatives.',
          type: 'rejected',
        }
        showOsNotification(n.title, n.body)
        storeNotification(n)
        setNotification(n)
        try { localStorage.removeItem(INQUIRY_KEY) } catch {}
      }
    })
    return unsub
  }, [])

  return notification
}
