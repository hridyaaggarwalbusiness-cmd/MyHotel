import { HelmetProvider, Helmet } from 'react-helmet-async'
import HeroSection from '@/components/home/HeroSection'
import WelcomeSection from '@/components/home/WelcomeSection'
import FeaturedRooms from '@/components/home/FeaturedRooms'
import AmenitiesSection from '@/components/home/AmenitiesSection'
import GalleryPreview from '@/components/home/GalleryPreview'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import LocationSection from '@/components/home/LocationSection'
import CtaSection from '@/components/home/CtaSection'
import HotelHighlights from '@/components/home/HotelHighlights'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Narang Hotel & Restaurant | Premier 3-Star Hotel in Hanumangarh, Rajasthan</title>
        <meta name="description" content="Experience premium 3-star hospitality at Narang Hotel & Restaurant, Hanumangarh Junction, Rajasthan. 45 rooms, multi-cuisine restaurant, free Wi-Fi, conference hall. Book now!" />
        <meta property="og:title" content="Narang Hotel & Restaurant | Hanumangarh, Rajasthan" />
        <meta property="og:description" content="Premier 3-star hotel with 45 rooms, multi-cuisine restaurant, conference facilities. Near bus stand, Hanumangarh Junction." />
      </Helmet>

      <HeroSection />
      <WelcomeSection />
      <HotelHighlights />
      <FeaturedRooms />
      <AmenitiesSection />
      <GalleryPreview />
      <TestimonialsSection />
      <LocationSection />
      <CtaSection />
    </>
  )
}
