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
        <title>GM Resorts | Luxury 4-Star Resort in Hanumangarh, Rajasthan</title>
        <meta name="description" content="Experience 4-star luxury at GM Resorts, Hanumangarh's only luxury resort. 34 rooms, outdoor swimming pool, rooftop dining, banquet halls, wedding lawns. Book now!" />
        <meta property="og:title" content="GM Resorts | Hanumangarh, Rajasthan" />
        <meta property="og:description" content="Hanumangarh's only 4-star luxury resort with 34 rooms, outdoor swimming pool, rooftop dining, and wedding lawns on Satipura Bypass Road." />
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
