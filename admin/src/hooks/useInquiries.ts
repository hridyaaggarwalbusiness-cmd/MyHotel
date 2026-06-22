import { useState, useEffect } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/firebase/config'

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

  useEffect(() => {
    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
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
