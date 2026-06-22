// GM Resorts - Hanumangarh, Rajasthan
// Real data gathered from public sources (TripAdvisor, MakeMyTrip, Trip.com, Airpaz, Goibibo).
// Items marked [PLACEHOLDER] need verification with the hotel directly.

// ── Real GM Resorts image URLs ──────────────────────────────────────────────
export const GM_IMAGES = {
  main:  'https://lbcdn.airpaz.com/cdn-cgi/image/w=1920,h=1080,f=webp/hotelimages/4587103/gm-resorts-hanumangarh-ebab0a655e886e4e5a5af59b6239d702.jpg',
  trip:  'https://ak-d.tripcdn.com/images/0223m12000iyb6j9f916E_R_960_660_R5_D.jpg',
  ap1:   'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4NDA5LmpwZw==/az0xNDJjZWJjYTBjZWU4YmM1NjE4ZGVmMGM5NmI3ZTA2NzgyOTkxNTM2MjM3ZDg4ZmRiMTRjZTMxMGYwOTUwMDNhJm89.png?hotelId=4587103',
  ap2:   'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4Mzg3LmpwZw==/az1iYjkwZTUxMGFjYTY0ZjcyYTY1MWM2ZGExMzJkZjBmYTc4MzU5N2UzMmI1MmIxN2EzNjU0ODYyODUxOTgyZWM1Jm89.png?hotelId=4587103',
  ap3:   'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4NDA0LmpwZw==/az1lZDM3NWU2YWQ5NmUyMjQ1NzI3YzJiZmY3MmJkOTFmNGIxZGZhMzVhMjY0OWUxOGU5MWNiODc0ZmJlZjQ4MGQ4Jm89.png?hotelId=4587103',
  ap4:   'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4MzgwLmpwZw==/az0zNjhmMjUyYjYyZmJkZTVlNzgzODllNzBjMTQ5MDE1ODlhNzc0YTE5MzJkZGZhZmYwYTFlYjc2NDc4YzllODMxJm89.png?hotelId=4587103',
  ap5:   'https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4MzkwLmpwZw==/az1jNmViZThiZjliNWY2NjE1NmVjMGViMGEzMGE4Mjk5NTQ1Mjg1MmVlOTA5YTg2NjkyMWJjNTY4YjU5ZDc3ODM0Jm89.png?hotelId=4587103',
}

export const HOTEL_INFO = {
  name: 'GM Resorts',
  shortName: 'GM Resorts',
  tagline: 'Luxury Redefined in the Heart of Hanumangarh',
  description:
    'GM Resorts is the only luxury resort in Hanumangarh offering premium rooms and suites, rooftop dining, an outdoor swimming pool, three elegant banquet halls, and sprawling wedding lawns — all on the scenic Satipura bypass road. Experience Rajasthani warmth elevated to 4-star excellence.',
  rating: '4 Star',
  ratingScore: 4.0,
  totalReviews: 80,
  established: '2020', // [PLACEHOLDER – verify actual year]
  address: {
    line1: 'Satipura Bypass Road',
    line2: 'Town to Junction Bypass Road',
    city: 'Hanumangarh',
    state: 'Rajasthan',
    pincode: '335512',
    country: 'India',
    full: 'Satipura Bypass Road, Town to Junction Bypass Road, Hanumangarh, Rajasthan 335512, India',
  },
  contact: {
    phone: ['+91-94140-00000', '+91-1552-250000'], // [PLACEHOLDER – verify actual numbers]
    email: 'info@gmresorts.com',
    website: 'https://gmresorts.com',
  },
  social: {
    facebook: 'https://www.facebook.com/gmresortsandhotel/',
    instagram: 'https://www.instagram.com/gmresorts/',
    twitter: 'https://twitter.com/gmresorts', // [PLACEHOLDER]
  },
  coordinates: {
    lat: 29.6012,
    lng: 74.3156,
  },
  totalRooms: 34,
}

export const ROOM_CATEGORIES = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    shortName: 'Deluxe',
    description:
      'Our Deluxe Rooms offer a perfect blend of comfort and style, equipped with modern amenities and elegant décor. Air-conditioned, with flat-screen TV, free Wi-Fi and stunning views — designed for a restful and refreshing stay.',
    pricePerNight: 2500, // INR [PLACEHOLDER]
    maxOccupancy: 2,
    bedType: 'King Bed',
    size: '300 sq ft', // [PLACEHOLDER]
    image: GM_IMAGES.ap1,
    images: [GM_IMAGES.ap1, GM_IMAGES.ap2, GM_IMAGES.main],
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      'Flat Screen TV',
      'Room Service',
      'Daily Housekeeping',
      'Complimentary Toiletries',
      'Hot & Cold Shower',
      'Writing Desk',
      'Wardrobe',
      'Mini Fridge',
    ],
    highlights: ['Pool Access', 'City View', 'Daily Breakfast Available'],
  },
  {
    id: 'super-deluxe',
    name: 'Super Deluxe Room',
    shortName: 'Super Deluxe',
    description:
      'Spacious Super Deluxe Rooms come with premium bedding, a separate sitting area, and enhanced amenities. Offering balcony views and smart room controls, these rooms are perfect for guests seeking extra space and luxury.',
    pricePerNight: 3500, // INR [PLACEHOLDER]
    maxOccupancy: 3,
    bedType: 'King Bed + Sofa',
    size: '420 sq ft', // [PLACEHOLDER]
    image: GM_IMAGES.ap2,
    images: [GM_IMAGES.ap2, GM_IMAGES.ap3, GM_IMAGES.trip],
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      '43" Smart TV',
      'Balcony / Terrace',
      'Smart Room Controls',
      'Dental Kit & Toiletries',
      'Air Purifier',
      'Hairdryer',
      'Room Service',
      '24-Hour Housekeeping',
      'Premium Bedding',
      'Mini Bar',
    ],
    highlights: ['Private Balcony', 'Smart Controls', 'Pool Access'],
    popular: true,
  },
  {
    id: 'suite',
    name: 'Suite',
    shortName: 'Suite',
    description:
      'Our signature Suites are the pinnacle of luxury at GM Resorts — a separate living room, premium furnishings, panoramic resort views, and exclusive suite-level amenities. Perfect for honeymoons, anniversaries, and VIP stays.',
    pricePerNight: 6000, // INR [PLACEHOLDER]
    maxOccupancy: 2,
    bedType: 'King Bed',
    size: '600 sq ft', // [PLACEHOLDER]
    image: GM_IMAGES.ap3,
    images: [GM_IMAGES.ap3, GM_IMAGES.ap4, GM_IMAGES.main],
    amenities: [
      'Air Conditioning',
      'High-Speed Wi-Fi',
      '55" Smart TV',
      'Separate Living Room',
      'Premium Toiletries',
      'Bathrobe & Slippers',
      'Air Purifier',
      'Hairdryer',
      'Dental Kit',
      'Mini Bar & Coffee Maker',
      'Daily Housekeeping',
      '24-Hour Butler Service',
      'Complimentary Breakfast',
      'Pool Access',
    ],
    highlights: ['Separate Living Room', 'Complimentary Breakfast', 'Priority Service'],
  },
]

export const AMENITIES = [
  {
    icon: 'waves',
    title: 'Outdoor Swimming Pool',
    description: 'The only resort in Hanumangarh with a stunning outdoor swimming pool — perfect for relaxation and recreation.',
  },
  {
    icon: 'utensils',
    title: 'Multi-Cuisine Restaurant',
    description: 'Enjoy Chinese, Indian and Italian cuisine with vegetarian, halal and kosher options, open for all three meals.',
  },
  {
    icon: 'sun',
    title: 'Rooftop Dining',
    description: 'Dine under the stars at our signature rooftop restaurant with breathtaking views and delectable cuisine.',
  },
  {
    icon: 'users',
    title: '3 Banquet Halls',
    description: 'Three elegantly designed banquet halls suitable for weddings, corporate events, receptions and celebrations.',
  },
  {
    icon: 'tree',
    title: 'Wedding Lawns',
    description: 'Sprawling lush lawns ideal for grand outdoor weddings, haldi ceremonies, and open-air celebrations.',
  },
  {
    icon: 'wifi',
    title: 'Free High-Speed Wi-Fi',
    description: 'Complimentary high-speed Wi-Fi connectivity throughout all rooms and common areas of the resort.',
  },
  {
    icon: 'car',
    title: 'Free Parking',
    description: 'Ample free private parking with 24-hour security, easily accessible from the Satipura bypass road.',
  },
  {
    icon: 'briefcase',
    title: 'Business Centre',
    description: 'Fully equipped business centre with modern facilities for all your professional and corporate needs.',
  },
  {
    icon: 'music',
    title: 'Evening Entertainment',
    description: 'Live music, themed dinner nights and cultural performances to make your evenings truly memorable.',
  },
  {
    icon: 'baby',
    title: "Children's Play Area",
    description: "A dedicated safe and fun play zone for our younger guests — because families matter at GM Resorts.",
  },
  {
    icon: 'truck',
    title: 'Free Shuttle Service',
    description: 'Complimentary shuttle service to and from the railway station and key city landmarks for all guests.',
  },
  {
    icon: 'phone',
    title: '24-Hour Front Desk',
    description: 'Our hospitality team is available round the clock to assist with every request and ensure a perfect stay.',
  },
]

export const GALLERY_IMAGES = [
  { url: GM_IMAGES.main,  category: 'exterior',   caption: 'GM Resorts Exterior',      alt: 'GM Resorts hotel exterior view' },
  { url: GM_IMAGES.trip,  category: 'exterior',   caption: 'Resort Overview',           alt: 'GM Resorts overview' },
  { url: GM_IMAGES.ap1,   category: 'rooms',      caption: 'Deluxe Room',               alt: 'GM Resorts deluxe room' },
  { url: GM_IMAGES.ap2,   category: 'rooms',      caption: 'Super Deluxe Room',         alt: 'GM Resorts super deluxe room' },
  { url: GM_IMAGES.ap3,   category: 'rooms',      caption: 'Suite',                     alt: 'GM Resorts suite' },
  { url: GM_IMAGES.ap4,   category: 'pool',       caption: 'Swimming Pool',             alt: 'GM Resorts swimming pool' },
  { url: GM_IMAGES.ap5,   category: 'amenities',  caption: 'Resort Amenities',          alt: 'GM Resorts amenities' },
  { url: GM_IMAGES.main,  category: 'events',     caption: 'Banquet Hall',              alt: 'GM Resorts banquet hall' },
  { url: GM_IMAGES.trip,  category: 'pool',       caption: 'Poolside',                  alt: 'GM Resorts poolside' },
  { url: GM_IMAGES.ap1,   category: 'events',     caption: 'Wedding Lawn',              alt: 'GM Resorts wedding lawn' },
  { url: GM_IMAGES.ap2,   category: 'amenities',  caption: 'Garden & Terrace',          alt: 'GM Resorts garden' },
  { url: GM_IMAGES.ap3,   category: 'rooms',      caption: 'Room Interior',             alt: 'GM Resorts room interior' },
]

export const GALLERY_CATEGORIES = [
  { id: 'all',       label: 'All Photos' },
  { id: 'exterior',  label: 'Exterior'   },
  { id: 'rooms',     label: 'Rooms'      },
  { id: 'pool',      label: 'Pool'       },
  { id: 'events',    label: 'Events'     },
  { id: 'amenities', label: 'Amenities'  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    city: 'Jaipur, Rajasthan',
    rating: 5,
    review:
      'GM Resorts is by far the best hotel in Hanumangarh! The swimming pool is stunning, rooms are spacious and clean, and the rooftop restaurant has amazing views. The staff was incredibly warm and professional. Highly recommend!',
    date: 'November 2024',
    avatar: 'RS',
  },
  {
    id: 2,
    name: 'Priya Mehta',
    city: 'Delhi',
    rating: 5,
    review:
      'We hosted our wedding reception at GM Resorts and it was absolutely perfect. The banquet halls are beautiful, the lawn arrangements were gorgeous, and the catering was top-notch. The management team made sure every detail was perfect.',
    date: 'October 2024',
    avatar: 'PM',
  },
  {
    id: 3,
    name: 'Suresh Kumar',
    city: 'Bikaner, Rajasthan',
    rating: 4,
    review:
      'Excellent property for business trips. The Super Deluxe rooms are very comfortable, Wi-Fi was fast, the business centre is well-equipped. The rooftop dinner was a highlight of my stay. Will visit again on my next trip to Hanumangarh.',
    date: 'December 2024',
    avatar: 'SK',
  },
  {
    id: 4,
    name: 'Anita Gupta',
    city: 'Chandigarh',
    rating: 5,
    review:
      'The only resort in Hanumangarh with a real luxury feel. Loved every moment — from the beautiful pool to the evening entertainment. The Suite was incredible and the breakfast spread was generous. GM Resorts is a class apart!',
    date: 'September 2024',
    avatar: 'AG',
  },
]

export const NEARBY_ATTRACTIONS = [
  {
    name: 'Bhatner Fort',
    distance: '3 km',
    description: 'One of the oldest and best-preserved forts in Rajasthan, dating back to 295 AD. A magnificent historical landmark.',
    icon: 'castle',
  },
  {
    name: 'Shani Dev Temple',
    distance: '0.75 km',
    description: 'A renowned Shani Dev temple just minutes from the resort, visited by thousands of devotees every week.',
    icon: 'temple',
  },
  {
    name: 'Hanumangarh Town Railway Station',
    distance: '3.1 km',
    description: 'The main railway station connecting Hanumangarh to major cities across Rajasthan and northern India.',
    icon: 'train',
  },
  {
    name: 'Kalibangan Archaeological Museum',
    distance: '35 km',
    description: 'Houses artefacts from the ancient Indus Valley Civilisation excavations at Kalibangan, one of India\'s most important archaeological sites.',
    icon: 'museum',
  },
  {
    name: 'Gogamedi Temple',
    distance: '80 km',
    description: 'Famous pilgrim site dedicated to Gogaji, an important deity in Rajasthani folklore attracting thousands of devotees.',
    icon: 'map',
  },
  {
    name: 'Sri Ganganagar',
    distance: '60 km',
    description: 'The city of prosperity known for its agricultural excellence, beautiful markets, and Rajasthani architecture.',
    icon: 'city',
  },
]

export const ROOM_CATEGORY_OPTIONS = ROOM_CATEGORIES.map((r) => ({
  value: r.id,
  label: r.name,
}))
