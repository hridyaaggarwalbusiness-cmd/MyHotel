import { useState, useEffect } from 'react'
import { collection, onSnapshot, query } from 'firebase/firestore'
import { db } from '@/firebase/config'

export interface Room {
  id: string
  name: string
  shortName: string
  description: string
  pricePerNight: number
  maxOccupancy: number
  bedType: string
  size: string
  image: string
  images: string[]
  amenities: string[]
  highlights: string[]
  popular?: boolean
}

interface RoomsState {
  rooms: Room[]
  loading: boolean
  error: string | null
}

export function useRooms(): RoomsState {
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const q = query(collection(db, 'rooms'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Room[]
        setRooms(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
    return unsubscribe
  }, [])

  return { rooms, loading, error }
}
