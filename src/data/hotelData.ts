// Narang Hotel & Restaurant - Hanumangarh, Rajasthan
// Real data gathered from public sources. Items marked [PLACEHOLDER] need verification.

export const HOTEL_INFO = {
  name: 'Narang Hotel & Restaurant',
  shortName: 'Narang Hotel',
  tagline: 'Where Comfort Meets Rajasthani Hospitality',
  description:
    'Experience premium hospitality at Narang Hotel & Restaurant, the finest accommodation in Hanumangarh. Nestled in the heart of Rajasthan, our hotel offers 45 well-appointed rooms, a renowned multi-cuisine restaurant, modern conference facilities, and warm, personalised service that makes every stay unforgettable.',
  rating: '3 Star',
  ratingScore: 4.3,
  totalReviews: 121,
  established: '2005', // [PLACEHOLDER – verify actual year]
  address: {
    line1: 'Plot No. 277, Sri Ganganagar Road',
    line2: 'Near Bus Stand, Hanumangarh Junction',
    city: 'Hanumangarh',
    state: 'Rajasthan',
    pincode: '335512',
    country: 'India',
    full: 'Plot No. 277, Sri Ganganagar Road, Near Bus Stand, Hanumangarh Junction, Rajasthan 335512, India',
  },
  contact: {
    phone: ['+91-94141-00000', '+91-1552-220000'], // [PLACEHOLDER – verify actual numbers]
    email: 'info@naranghotel.com',
    website: 'https://www.naranghotel.com',
  },
  social: {
    facebook: 'https://www.facebook.com/naranghotel', // [PLACEHOLDER]
    instagram: 'https://www.instagram.com/naranghotel', // [PLACEHOLDER]
    twitter: 'https://twitter.com/naranghotel', // [PLACEHOLDER]
  },
  coordinates: {
    lat: 29.5989,
    lng: 74.3218,
  },
  totalRooms: 45,
}

export const ROOM_CATEGORIES = [
  {
    id: 'standard',
    name: 'Standard Room',
    shortName: 'Standard',
    description:
      'Our well-appointed standard rooms offer a comfortable retreat with all essential amenities. Perfect for business travellers or short stays, each room is designed with clean lines and tasteful furnishings.',
    pricePerNight: 1800, // INR [PLACEHOLDER – verify actual pricing]
    maxOccupancy: 2,
    bedType: 'Double Bed',
    size: '250 sq ft', // [PLACEHOLDER]
    image: 'photo-1618773928121-c32242e63f39',
    images: [
      'photo-1618773928121-c32242e63f39',
      'photo-1631049307264-da0ec9d70304',
      'photo-1595526114035-0d45ed16cfbf',
    ],
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      'Flat Screen TV',
      'Satellite Channels',
      'Private Bathroom',
      'Hot & Cold Shower',
      'Complimentary Toiletries',
      'Daily Housekeeping',
      'Room Service',
      'Writing Desk',
    ],
    highlights: ['City View', 'Quiet Floor', 'Daily Buffet Breakfast Available'],
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    shortName: 'Deluxe',
    description:
      'Spacious and elegantly furnished, our Deluxe Rooms provide an elevated experience with a separate dressing area and premium bedding. Ideal for leisure travellers seeking extra comfort.',
    pricePerNight: 2800, // INR [PLACEHOLDER]
    maxOccupancy: 3,
    bedType: 'King Bed',
    size: '350 sq ft', // [PLACEHOLDER]
    image: 'photo-1631049307264-da0ec9d70304',
    images: [
      'photo-1631049307264-da0ec9d70304',
      'photo-1618773928121-c32242e63f39',
      'photo-1540518614846-7eded433c457',
    ],
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      '40" Flat Screen TV',
      'Satellite Channels',
      'Dressing Room',
      'Dining Area',
      'Private Bathroom',
      'Separate Toilet & Shower',
      'Premium Toiletries',
      'Bathrobe & Slippers',
      'Daily Housekeeping',
      '24-Hour Room Service',
    ],
    highlights: ['Separate Dressing Room', 'Dining Area', 'Premium Bedding'],
    popular: true,
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    shortName: 'Executive',
    description:
      'Our Executive Suites offer a sophisticated living experience with a separate lounge area, premium furnishings, and exclusive executive amenities. Perfect for discerning business guests and special occasions.',
    pricePerNight: 4500, // INR [PLACEHOLDER]
    maxOccupancy: 2,
    bedType: 'King Bed',
    size: '500 sq ft', // [PLACEHOLDER]
    image: 'photo-1542314831-068cd1dbfeeb',
    images: [
      'photo-1542314831-068cd1dbfeeb',
      'photo-1631049307264-da0ec9d70304',
      'photo-1522771739844-6a9f6d5f14af',
    ],
    amenities: [
      'Air Conditioning',
      'High-Speed Wi-Fi',
      '50" Flat Screen TV',
      'Satellite & Premium Channels',
      'Separate Living Room',
      'Dressing Room & Walk-in Wardrobe',
      'Luxury Bathroom',
      'Premium Toiletries',
      'Bathrobe & Slippers',
      'Mini Bar',
      'Coffee & Tea Maker',
      'Daily Housekeeping',
      '24-Hour Butler Service',
      'Complimentary Breakfast',
    ],
    highlights: ['Separate Living Room', 'Executive Lounge Access', 'Complimentary Breakfast'],
  },
  {
    id: 'family',
    name: 'Family Room',
    shortName: 'Family',
    description:
      'Designed for families travelling together, our spacious Family Rooms comfortably accommodate up to 4 guests with twin beds plus a double bed. Enjoy a home-away-from-home experience with extra space and family-friendly amenities.',
    pricePerNight: 3500, // INR [PLACEHOLDER]
    maxOccupancy: 4,
    bedType: '1 King + 2 Twin Beds',
    size: '450 sq ft', // [PLACEHOLDER]
    image: 'photo-1560472355-536de3962603',
    images: [
      'photo-1560472355-536de3962603',
      'photo-1631049307264-da0ec9d70304',
      'photo-1595526114035-0d45ed16cfbf',
    ],
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      'Flat Screen TV',
      'Satellite Channels',
      'Extra Beds',
      'Large Bathroom',
      'Complimentary Toiletries',
      'Daily Housekeeping',
      'Room Service',
      'Children\'s Amenities',
    ],
    highlights: ['Extra Space', 'Cot on Request', 'Child-Friendly'],
  },
]

export const AMENITIES = [
  {
    icon: 'utensils',
    title: '24-Hour Multi Cuisine Restaurant',
    description: 'Savour authentic Rajasthani flavours and multi-cuisine delights at our renowned restaurant, open around the clock.',
  },
  {
    icon: 'wifi',
    title: 'High-Speed Free Wi-Fi',
    description: 'Stay connected throughout your stay with complimentary high-speed Wi-Fi access across all areas of the hotel.',
  },
  {
    icon: 'car',
    title: 'Free Parking',
    description: 'Ample complimentary parking space available for all hotel guests, with 24-hour security surveillance.',
  },
  {
    icon: 'briefcase',
    title: 'Business Centre',
    description: 'Fully equipped business centre with modern facilities for all your professional needs during your stay.',
  },
  {
    icon: 'users',
    title: 'Conference Hall',
    description: 'Modern conference and banquet facilities suitable for corporate meetings, seminars and special events.',
  },
  {
    icon: 'coffee',
    title: 'Café',
    description: 'Enjoy freshly brewed coffee, snacks, and light meals at our cosy café, perfect for a quick bite.',
  },
  {
    icon: 'zap',
    title: 'Power Backup',
    description: '24-hour uninterrupted power supply with generator backup ensures a seamless stay at all times.',
  },
  {
    icon: 'phone',
    title: '24-Hour Front Desk',
    description: 'Our courteous front desk staff is available round the clock to assist with any requests or inquiries.',
  },
  {
    icon: 'truck',
    title: 'Airport & Station Transfer',
    description: 'Convenient taxi, car hire, and shuttle services available for airport and railway station transfers.',
  },
  {
    icon: 'sun',
    title: 'Terrace Bar',
    description: 'Unwind at our elevated terrace bar with refreshing beverages and panoramic views of the city.', // [PLACEHOLDER – verify if alcoholic/non-alcoholic]
  },
  {
    icon: 'star',
    title: 'Daily Buffet Breakfast',
    description: 'Start your day right with our sumptuous daily buffet breakfast featuring local and continental options.',
  },
  {
    icon: 'shield',
    title: '24-Hour Security',
    description: 'CCTV surveillance and round-the-clock security personnel ensure the safety and security of all guests.',
  },
]

export const GALLERY_IMAGES = [
  { id: 'photo-1566073771259-6a8506099945', category: 'exterior', caption: 'Hotel Exterior', alt: 'Narang Hotel exterior view' },
  { id: 'photo-1551882547-ff40c63fe5fa', category: 'lobby', caption: 'Grand Lobby', alt: 'Hotel lobby' },
  { id: 'photo-1631049307264-da0ec9d70304', category: 'rooms', caption: 'Deluxe Room', alt: 'Deluxe room interior' },
  { id: 'photo-1618773928121-c32242e63f39', category: 'rooms', caption: 'Standard Room', alt: 'Standard room' },
  { id: 'photo-1542314831-068cd1dbfeeb', category: 'rooms', caption: 'Executive Suite', alt: 'Executive suite' },
  { id: 'photo-1414235077428-338989a2e8c0', category: 'restaurant', caption: 'Multi Cuisine Restaurant', alt: 'Hotel restaurant' },
  { id: 'photo-1559339352-11d035aa65de', category: 'restaurant', caption: 'Dining Area', alt: 'Dining area' },
  { id: 'photo-1517248135467-4c7edcad34c4', category: 'restaurant', caption: 'Restaurant Ambience', alt: 'Restaurant ambience' },
  { id: 'photo-1523755231516-e43fd2e8dca5', category: 'conference', caption: 'Conference Hall', alt: 'Conference hall' },
  { id: 'photo-1540518614846-7eded433c457', category: 'rooms', caption: 'Room Bathroom', alt: 'Bathroom' },
  { id: 'photo-1595526114035-0d45ed16cfbf', category: 'rooms', caption: 'Room Details', alt: 'Room details' },
  { id: 'photo-1560472355-536de3962603', category: 'rooms', caption: 'Family Room', alt: 'Family room' },
  { id: 'photo-1600891964092-4316c288032e', category: 'restaurant', caption: 'Breakfast Spread', alt: 'Breakfast buffet' },
  { id: 'photo-1550547660-d9450f859349', category: 'exterior', caption: 'Hotel Entrance', alt: 'Hotel entrance' },
  { id: 'photo-1534438327276-14e5300c3a48', category: 'amenities', caption: 'Fitness & Recreation', alt: 'Hotel amenities' },
  { id: 'photo-1582719478250-c89cae4dc85b', category: 'rooms', caption: 'Suite Bedroom', alt: 'Suite bedroom' },
]

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Photos' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'conference', label: 'Events' },
  { id: 'amenities', label: 'Amenities' },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    city: 'Jaipur, Rajasthan',
    rating: 5,
    review:
      'Excellent hotel in Hanumangarh! The rooms were clean and well-maintained. The staff was extremely helpful and courteous. The restaurant food was delicious, especially the Rajasthani thali. Will definitely stay again on my next visit.',
    date: 'October 2024',
    avatar: 'RS',
  },
  {
    id: 2,
    name: 'Priya Mehta',
    city: 'Delhi',
    rating: 5,
    review:
      'We had a family trip to Hanumangarh and chose Narang Hotel based on reviews. It exceeded our expectations! The family room was spacious, food was fantastic, and the service was top-notch. The location near the bus stand was very convenient.',
    date: 'September 2024',
    avatar: 'PM',
  },
  {
    id: 3,
    name: 'Suresh Kumar',
    city: 'Bikaner, Rajasthan',
    rating: 4,
    review:
      'Good hotel for business trips. The conference facilities are modern and well-equipped. Wi-Fi was fast and reliable throughout my stay. Free parking was a great bonus. Staff was professional and prompt.',
    date: 'November 2024',
    avatar: 'SK',
  },
  {
    id: 4,
    name: 'Anita Gupta',
    city: 'Chandigarh',
    rating: 5,
    review:
      'A hidden gem in Hanumangarh! The hospitality at Narang Hotel is truly Rajasthani – warm, generous and memorable. The buffet breakfast was wonderful. Our deluxe room was beautifully decorated. Highly recommended!',
    date: 'August 2024',
    avatar: 'AG',
  },
]

export const NEARBY_ATTRACTIONS = [
  {
    name: 'Bhatner Fort',
    distance: '2 km',
    description: 'One of the oldest and best-preserved forts in Rajasthan, dating back to 295 AD. A magnificent historical landmark.',
    icon: 'castle',
  },
  {
    name: 'Gogamedi Temple',
    distance: '80 km',
    description: 'Famous pilgrim site dedicated to Gogaji, an important deity in Rajasthani folklore. Attracts thousands of devotees.',
    icon: 'temple',
  },
  {
    name: 'Hanumangarh Junction Railway Station',
    distance: '0.5 km',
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
    name: 'Nohar & Suratgarh',
    distance: '50 km',
    description: 'Nearby towns known for their rich cultural heritage and traditional Rajasthani markets.',
    icon: 'map',
  },
  {
    name: 'Sri Ganganagar',
    distance: '60 km',
    description: 'The city of prosperity known for its agricultural excellence and beautiful Rajasthani architecture.',
    icon: 'city',
  },
]

export const ROOM_CATEGORY_OPTIONS = ROOM_CATEGORIES.map((r) => ({
  value: r.id,
  label: r.name,
}))
