import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { GALLERY_IMAGES } from '@/data/hotelData'

export interface GalleryImageItem {
  id?: string
  url: string
  category: string
  caption: string
  alt: string
  order?: number
}

export function useFirestoreGallery(): GalleryImageItem[] {
  const [images, setImages] = useState<GalleryImageItem[]>(GALLERY_IMAGES)

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('order', 'asc'))
    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const data = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as GalleryImageItem[]
          setImages(data)
        }
      },
      () => {}
    )
    return unsub
  }, [])

  return images
}
