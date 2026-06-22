import {
  collection,
  doc,
  setDoc,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '@/firebase/config'

const GM_IMAGES = {
  main: 'https://lbcdn.airpaz.com/cdn-cgi/image/w=1920,h=1080,f=webp/hotelimages/4587103/gm-resorts-hanumangarh-ebab0a655e886e4e5a5af59b6239d702.jpg',
  trip: 'https://ak-d.tripcdn.com/images/0223m12000iyb6j9f916E_R_960_660_R5_D.jpg',
  ap1:  'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4NDA5LmpwZw==/az0xNDJjZWJjYTBjZWU4YmM1NjE4ZGVmMGM5NmI3ZTA2NzgyOTkxNTM2MjM3ZDg4ZmRiMTRjZTMxMGYwOTUwMDNhJm89.png?hotelId=4587103',
  ap2:  'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4Mzg3LmpwZw==/az1iYjkwZTUxMGFjYTY0ZjcyYTY1MWM2ZGExMzJkZjBmYTc4MzU5N2UzMmI1MmIxN2EzNjU0ODYyODUxOTgyZWM1Jm89.png?hotelId=4587103',
  ap3:  'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4NDA0LmpwZw==/az1lZDM3NWU2YWQ5NmUyMjQ1NzI3YzJiZmY3MmJkOTFmNGIxZGZhMzVhMjY0OWUxOGU5MWNiODc0ZmJlZjQ4MGQ4Jm89.png?hotelId=4587103',
  ap4:  'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4MzgwLmpwZw==/az0zNjhmMjUyYjYyZmJkZTVlNzgzODllNzBjMTQ5MDE1ODlhNzc0YTE5MzJkZGZhZmYwYTFlYjc2NDc4YzllODMxJm89.png?hotelId=4587103',
  ap5:  'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4MzkwLmpwZw==/az1jNmViZThiZjliNWY2NjE1NmVjMGViMGEzMGE4Mjk5NTQ1Mjg1MmVlOTA5YTg2NjkyMWJjNTY4YjU5ZDc3ODM0Jm89.png?hotelId=4587103',
}

const ROOM_SEED = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    shortName: 'Deluxe',
    description: 'Our Deluxe Rooms offer a perfect blend of comfort and style, equipped with modern amenities and elegant décor. Air-conditioned, with flat-screen TV, free Wi-Fi and stunning views — designed for a restful and refreshing stay.',
    pricePerNight: 2500,
    maxOccupancy: 2,
    bedType: 'King Bed',
    size: '300 sq ft',
    image: GM_IMAGES.ap1,
    images: [GM_IMAGES.ap1, GM_IMAGES.ap2, GM_IMAGES.main],
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Flat Screen TV', 'Room Service', 'Daily Housekeeping', 'Complimentary Toiletries', 'Hot & Cold Shower', 'Writing Desk', 'Wardrobe', 'Mini Fridge'],
    highlights: ['Pool Access', 'City View', 'Daily Breakfast Available'],
    popular: false,
  },
  {
    id: 'super-deluxe',
    name: 'Super Deluxe Room',
    shortName: 'Super Deluxe',
    description: 'Spacious Super Deluxe Rooms come with premium bedding, a separate sitting area, and enhanced amenities. Offering balcony views and smart room controls, these rooms are perfect for guests seeking extra space and luxury.',
    pricePerNight: 3500,
    maxOccupancy: 3,
    bedType: 'King Bed + Sofa',
    size: '420 sq ft',
    image: GM_IMAGES.ap2,
    images: [GM_IMAGES.ap2, GM_IMAGES.ap3, GM_IMAGES.trip],
    amenities: ['Air Conditioning', 'Free Wi-Fi', '43" Smart TV', 'Balcony / Terrace', 'Smart Room Controls', 'Dental Kit & Toiletries', 'Air Purifier', 'Hairdryer', 'Room Service', '24-Hour Housekeeping', 'Premium Bedding', 'Mini Bar'],
    highlights: ['Private Balcony', 'Smart Controls', 'Pool Access'],
    popular: true,
  },
  {
    id: 'suite',
    name: 'Suite',
    shortName: 'Suite',
    description: 'Our signature Suites are the pinnacle of luxury at GM Resorts — a separate living room, premium furnishings, panoramic resort views, and exclusive suite-level amenities. Perfect for honeymoons, anniversaries, and VIP stays.',
    pricePerNight: 6000,
    maxOccupancy: 2,
    bedType: 'King Bed',
    size: '600 sq ft',
    image: GM_IMAGES.ap3,
    images: [GM_IMAGES.ap3, GM_IMAGES.ap4, GM_IMAGES.main],
    amenities: ['Air Conditioning', 'High-Speed Wi-Fi', '55" Smart TV', 'Separate Living Room', 'Premium Toiletries', 'Bathrobe & Slippers', 'Air Purifier', 'Hairdryer', 'Dental Kit', 'Mini Bar & Coffee Maker', 'Daily Housekeeping', '24-Hour Butler Service', 'Complimentary Breakfast', 'Pool Access'],
    highlights: ['Separate Living Room', 'Complimentary Breakfast', 'Priority Service'],
    popular: false,
  },
]

const GALLERY_SEED = [
  { url: GM_IMAGES.main, category: 'exterior',  caption: 'GM Resorts Exterior',    alt: 'GM Resorts hotel exterior view',  order: 1  },
  { url: GM_IMAGES.trip, category: 'exterior',  caption: 'Resort Overview',         alt: 'GM Resorts overview',             order: 2  },
  { url: GM_IMAGES.ap1,  category: 'rooms',     caption: 'Deluxe Room',             alt: 'GM Resorts deluxe room',          order: 3  },
  { url: GM_IMAGES.ap2,  category: 'rooms',     caption: 'Super Deluxe Room',       alt: 'GM Resorts super deluxe room',    order: 4  },
  { url: GM_IMAGES.ap3,  category: 'rooms',     caption: 'Suite',                   alt: 'GM Resorts suite',                order: 5  },
  { url: GM_IMAGES.ap4,  category: 'pool',      caption: 'Swimming Pool',           alt: 'GM Resorts swimming pool',        order: 6  },
  { url: GM_IMAGES.ap5,  category: 'amenities', caption: 'Resort Amenities',        alt: 'GM Resorts amenities',            order: 7  },
  { url: GM_IMAGES.main, category: 'events',    caption: 'Banquet Hall',            alt: 'GM Resorts banquet hall',         order: 8  },
  { url: GM_IMAGES.trip, category: 'pool',      caption: 'Poolside',                alt: 'GM Resorts poolside',             order: 9  },
  { url: GM_IMAGES.ap1,  category: 'events',    caption: 'Wedding Lawn',            alt: 'GM Resorts wedding lawn',         order: 10 },
  { url: GM_IMAGES.ap2,  category: 'amenities', caption: 'Garden & Terrace',        alt: 'GM Resorts garden',               order: 11 },
  { url: GM_IMAGES.ap3,  category: 'rooms',     caption: 'Room Interior',           alt: 'GM Resorts room interior',        order: 12 },
]

const SITE_IMAGES_SEED = {
  hero:                  GM_IMAGES.main,
  welcomeMain:           GM_IMAGES.trip,
  welcomeSecondary:      GM_IMAGES.ap4,
  ctaBg:                 GM_IMAGES.ap2,
  highlight0:            GM_IMAGES.ap1,
  highlight1:            GM_IMAGES.ap4,
  highlight2:            GM_IMAGES.ap5,
  galleryPreview0:       GM_IMAGES.main,
  galleryPreview1:       GM_IMAGES.ap3,
  galleryPreview2:       GM_IMAGES.ap4,
  galleryPreview3:       GM_IMAGES.ap5,
  aboutImg1:             GM_IMAGES.ap1,
  aboutImg2:             GM_IMAGES.ap3,
  aboutImg3:             GM_IMAGES.ap4,
  roomsHero:             GM_IMAGES.main,
  galleryHero:           GM_IMAGES.main,
  aboutHero:             GM_IMAGES.main,
  checkAvailabilityHero: GM_IMAGES.ap2,
  contactHero:           GM_IMAGES.main,
}

const HOTEL_INFO_SEED = {
  name: 'GM Resorts',
  tagline: 'Luxury Redefined in the Heart of Hanumangarh',
  description: 'GM Resorts is the only luxury resort in Hanumangarh offering premium rooms and suites, rooftop dining, an outdoor swimming pool, three elegant banquet halls, and sprawling wedding lawns.',
  contact: {
    phone: ['+91-94140-00000', '+91-1552-250000'],
    email: 'info@gmresorts.com',
    website: 'https://gmresorts.com',
  },
  social: {
    facebook: 'https://www.facebook.com/gmresortsandhotel/',
    instagram: 'https://www.instagram.com/gmresorts/',
    twitter: 'https://twitter.com/gmresorts',
  },
  address: {
    line1: 'Satipura Bypass Road',
    line2: 'Town to Junction Bypass Road',
    city: 'Hanumangarh',
    state: 'Rajasthan',
    pincode: '335512',
    country: 'India',
  },
}

export async function seedInitialData(): Promise<void> {
  const roomsSnap = await getDocs(collection(db, 'rooms'))
  if (!roomsSnap.empty) return

  const batch: Promise<void>[] = []

  for (const room of ROOM_SEED) {
    const { id, ...data } = room
    batch.push(setDoc(doc(db, 'rooms', id), data))
  }

  for (let i = 0; i < GALLERY_SEED.length; i++) {
    const galleryItem = GALLERY_SEED[i]
    batch.push(
      setDoc(doc(db, 'gallery', `img-${String(i + 1).padStart(3, '0')}`), {
        ...galleryItem,
        createdAt: serverTimestamp(),
      })
    )
  }

  batch.push(
    setDoc(doc(db, 'hotelInfo', 'main'), HOTEL_INFO_SEED)
  )

  batch.push(
    setDoc(doc(db, 'siteImages', 'main'), SITE_IMAGES_SEED)
  )

  await Promise.all(batch)
}
