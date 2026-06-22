import { useEffect, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { GM_IMAGES } from '@/data/hotelData'

export interface SiteImages {
  hero: string
  welcomeMain: string
  welcomeSecondary: string
  ctaBg: string
  highlight0: string
  highlight1: string
  highlight2: string
  galleryPreview0: string
  galleryPreview1: string
  galleryPreview2: string
  galleryPreview3: string
  aboutImg1: string
  aboutImg2: string
  aboutImg3: string
  roomsHero: string
  galleryHero: string
  aboutHero: string
  checkAvailabilityHero: string
  contactHero: string
}

export const SITE_IMAGE_DEFAULTS: SiteImages = {
  hero: GM_IMAGES.main,
  welcomeMain: GM_IMAGES.trip,
  welcomeSecondary: GM_IMAGES.ap4,
  ctaBg: GM_IMAGES.ap2,
  highlight0: GM_IMAGES.ap1,
  highlight1: GM_IMAGES.ap4,
  highlight2: GM_IMAGES.ap5,
  galleryPreview0: GM_IMAGES.main,
  galleryPreview1: GM_IMAGES.ap3,
  galleryPreview2: GM_IMAGES.ap4,
  galleryPreview3: GM_IMAGES.ap5,
  aboutImg1: GM_IMAGES.ap1,
  aboutImg2: GM_IMAGES.ap3,
  aboutImg3: GM_IMAGES.ap4,
  roomsHero: GM_IMAGES.main,
  galleryHero: GM_IMAGES.main,
  aboutHero: GM_IMAGES.main,
  checkAvailabilityHero: GM_IMAGES.ap2,
  contactHero: GM_IMAGES.main,
}

export function useFirestoreSiteImages(): SiteImages {
  const [images, setImages] = useState<SiteImages>(SITE_IMAGE_DEFAULTS)

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'siteImages', 'main'),
      (snap) => {
        if (snap.exists()) {
          setImages({ ...SITE_IMAGE_DEFAULTS, ...snap.data() } as SiteImages)
        }
      },
      () => {}
    )
    return unsub
  }, [])

  return images
}
