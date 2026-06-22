import { useEffect } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '@/firebase/config'

const STORAGE_KEY = 'gmr_pending_inquiry_id'

export function saveInquiryId(id: string): void {
  try { localStorage.setItem(STORAGE_KEY, id) } catch {}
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
        if (Notification.permission === 'granted') {
          new Notification('Inquiry Confirmed!', {
            body: 'Your room inquiry has been confirmed. We will contact you shortly.',
            icon: '/favicon.svg',
          })
        }
        try { localStorage.removeItem(STORAGE_KEY) } catch {}
      } else if (status === 'rejected') {
        if (Notification.permission === 'granted') {
          new Notification('Inquiry Update', {
            body: 'Your inquiry could not be accommodated at this time. Please contact us for alternatives.',
            icon: '/favicon.svg',
          })
        }
        try { localStorage.removeItem(STORAGE_KEY) } catch {}
      }
    })
    return unsub
  }, [])
}
