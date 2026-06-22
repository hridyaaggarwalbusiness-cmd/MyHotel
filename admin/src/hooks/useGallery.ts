import { useState, useEffect } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/firebase/config'

export interface GalleryImage {
  id: string
  url: string
  category: string
  caption: string
  alt: string
  order: number
  createdAt?: { seconds: number; nanoseconds: number } | string
}

interface GalleryState {
  images: GalleryImage[]
  loading: boolean
  error: string | null
}

export function useGallery(): GalleryState {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('order', 'asc'))
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as GalleryImage[]
        setImages(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
    return unsubscribe
  }, [])

  return { images, loading, error }
}
