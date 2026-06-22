import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useScrollAnimation, staggerContainer, fadeInUp, slideInLeft, slideInRight } from '@/hooks/useScrollAnimation'
import { HOTEL_INFO, AMENITIES, NEARBY_ATTRACTIONS } from '@/data/hotelData'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import {
  Utensils, Wifi, Car, Briefcase, Users, Coffee,
  Zap, Phone, Truck, Sun, Star, Shield,
  MapPin, Navigation,
} from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  utensils: Utensils, wifi: Wifi, car: Car, briefcase: Briefcase,
  users: Users, coffee: Coffee, zap: Zap, phone: Phone,
  truck: Truck, sun: Sun, star: Star, shield: Shield,
}

export default function About() {
  const storyRef = useScrollAnimation()
  const amenitiesRef = useScrollAnimation(0.1)
  const attractionsRef = useScrollAnimation(0.1)

  return (
    <>
      <Helmet>
        <title>About | Narang Hotel Hanumangarh</title>
        <meta name="description" content="Learn about Narang Hotel & Restaurant – Hanumangarh's premier 3-star hotel. Our story, amenities, services and nearby attractions." />
      </Helmet>

      <PageHero
        title="About Narang Hotel"
        subtitle="Two decades of warm hospitality in the heart of Rajasthan"
        imageUrl="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85"
        breadcrumb="About Us"
      />

      {/* Hotel Story */}
      <section ref={storyRef.ref} className="py-24 bg-hotel-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              animate={storyRef.inView ? 'visible' : 'hidden'}
              variants={slideInLeft}
            >
              <p className="text-gold-500 text-xs font-sans font-semibold tracking-widest uppercase mb-4">Our Story</p>
              <h2 className="text-4xl md:text-5xl font-display text-hotel-dark leading-tight mb-6">
                A Legacy of Hospitality
              </h2>
              <div className="w-14 h-px bg-gold-500 mb-6" />
              <div className="space-y-4 text-gray-600 font-sans leading-relaxed">
                <p>
                  Narang Hotel & Restaurant has been a landmark of hospitality in Hanumangarh Junction since its establishment. Strategically located at Plot No. 277, Sri Ganganagar Road — just moments from the bus stand — our hotel has welcomed travellers, business guests, and families from across India and beyond.
                </p>
                <p>
                  We proudly hold a 3-star rating and have consistently earned the trust and appreciation of our guests, reflected in our 4.3/5 rating across leading travel platforms. Our commitment to quality, comfort, and genuine Rajasthani warmth sets us apart.
                </p>
                <p>
                  With 45 well-appointed rooms, a 24-hour multi-cuisine restaurant, modern conference facilities, and attentive service, Narang Hotel is the preferred choice for business travellers, holidaymakers, and those celebrating special occasions in the region.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={storyRef.inView ? 'visible' : 'hidden'}
              variants={slideInRight}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80"
                  alt="Hotel lobby"
                  className="h-56 w-full object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80"
                  alt="Deluxe room"
                  className="h-56 w-full object-cover"
                />
              </div>
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
                alt="Multi cuisine restaurant"
                className="h-48 w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-hotel-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '45+', label: 'Rooms & Suites' },
              { value: '3★', label: 'Star Rating' },
              { value: '4.3', label: 'Guest Rating' },
              { value: '20+', label: 'Years of Service' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-4xl font-display text-gold-400">{value}</p>
                <p className="text-sm text-white/60 font-sans tracking-wide mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section ref={amenitiesRef.ref} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Facilities"
            title="Our Amenities & Services"
            subtitle="Everything you need for a comfortable and productive stay, all under one roof."
            inView={amenitiesRef.inView}
          />

          <motion.div
            initial="hidden"
            animate={amenitiesRef.inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5"
          >
            {AMENITIES.map((a) => {
              const Icon = iconMap[a.icon] || Star
              return (
                <motion.div
                  key={a.icon}
                  variants={fadeInUp}
                  className="flex items-start gap-4 p-5 border border-gray-100 hover:border-gold-200 transition-colors"
                >
                  <div className="w-10 h-10 bg-gold-50 border border-gold-200 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-sm font-sans font-semibold text-hotel-dark mb-1">{a.title}</h3>
                    <p className="text-xs text-gray-500 font-sans leading-relaxed">{a.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section ref={attractionsRef.ref} className="py-24 bg-hotel-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Explore Hanumangarh"
            title="Nearby Attractions"
            subtitle="Make the most of your visit to Hanumangarh with these must-see destinations nearby."
            inView={attractionsRef.inView}
          />

          <motion.div
            initial="hidden"
            animate={attractionsRef.inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {NEARBY_ATTRACTIONS.map((attr) => (
              <motion.div
                key={attr.name}
                variants={fadeInUp}
                className="bg-white p-6 border border-gray-100 hover:border-gold-200 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold-500/10 border border-gold-200 flex items-center justify-center shrink-0">
                    <Navigation size={16} className="text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-base font-display text-hotel-dark mb-1">{attr.name}</h3>
                    <p className="text-xs text-gold-500 font-sans font-semibold mb-2">
                      {attr.distance} from hotel
                    </p>
                    <p className="text-sm text-gray-500 font-sans leading-relaxed">
                      {attr.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-hotel-dark text-center">
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-gold-400 text-xs font-sans font-semibold tracking-widest uppercase mb-4">Ready to Visit?</p>
          <h2 className="text-3xl font-display text-white mb-4">Experience It Yourself</h2>
          <p className="text-white/60 font-sans text-sm mb-8">
            Book your stay and discover why Narang Hotel is Hanumangarh's most trusted hospitality destination.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/check-availability" className="btn-primary">Check Availability</Link>
            <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-hotel-dark">Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  )
}
