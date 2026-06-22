import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { GALLERY_IMAGES } from '@/data/hotelData'

export function useFirestoreGallery() {
  const [images, setImages] = useState(GALLERY_IMAGES)

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('order', 'asc'))
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const data = snap.docs.map((d) => ({ ...d.data() })) as typeof GALLERY_IMAGES
          setImages(data)
        }
      },
      () => {} // silently fall back on error
    )
    return unsub
  }, [])

  return images
}
