import { useState, useEffect } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/firebase/config'

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  phone?: string
  createdAt?: { seconds: number; nanoseconds: number } | string
}

interface ContactMessagesState {
  messages: ContactMessage[]
  loading: boolean
  error: string | null
}

export function useContactMessages(): ContactMessagesState {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const q = query(collection(db, 'contact_messages'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as ContactMessage[]
        setMessages(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
    return unsubscribe
  }, [])

  return { messages, loading, error }
}
