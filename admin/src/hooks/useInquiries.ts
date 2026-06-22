import { useState, useEffect, useRef } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/firebase/config'
import toast from 'react-hot-toast'

async function showNotification(title: string, body: string, tag?: string): Promise<void> {
  if (Notification.permission !== 'granted') return
  if ('serviceWorker' in navigator) {
    const reg = await navigator.serviceWorker.ready.catch(() => null)
    if (reg) {
      reg.showNotification(title, { body, icon: '/favicon.svg', tag, vibrate: [200, 100, 200] } as NotificationOptions)
      return
    }
  }
  new Notification(title, { body, icon: '/favicon.svg', tag })
}

export interface Inquiry {
  id: string
  inquiryNumber: string
  fullName: string
  mobileNumber: string
  email: string
  checkInDate: string
  checkOutDate: string
  numberOfGuests: number
  roomCategory: string
  specialRequests?: string
  status: 'pending' | 'confirmed' | 'rejected'
  adminNotes?: string
  fcmToken?: string
  createdAt: { seconds: number; nanoseconds: number } | string
  updatedAt?: { seconds: number; nanoseconds: number } | string
}

interface InquiriesState {
  inquiries: Inquiry[]
  loading: boolean
  error: string | null
}

export function useInquiries(): InquiriesState {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const initialLoad = useRef(true)

  useEffect(() => {
    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!initialLoad.current) {
          snapshot.docChanges().forEach((change) => {
            if (change.type === 'added') {
              const d = change.doc.data()
              const name = (d.fullName as string) ?? 'Someone'
              const room = (d.roomCategory as string) ?? 'a room'
              toast(`New inquiry from ${name} — ${room}`, { duration: 10000, icon: '🔔' })
              showNotification('New Inquiry Received!', `${name} — ${room}`, 'inquiry-' + change.doc.id)
            }
          })
        }
        initialLoad.current = false
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Inquiry[]
        setInquiries(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
    return unsubscribe
  }, [])

  return { inquiries, loading, error }
}
