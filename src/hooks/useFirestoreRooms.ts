import { useEffect, useState } from 'react'
import { collection, onSnapshot, query } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { ROOM_CATEGORIES } from '@/data/hotelData'

export function useFirestoreRooms() {
  const [rooms, setRooms] = useState(ROOM_CATEGORIES)

  useEffect(() => {
    const q = query(collection(db, 'rooms'))
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const data = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as typeof ROOM_CATEGORIES
          setRooms(data)
        }
      },
      () => {} // silently fall back on error
    )
    return unsub
  }, [])

  return rooms
}
