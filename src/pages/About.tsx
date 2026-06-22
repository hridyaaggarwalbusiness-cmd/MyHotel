import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useScrollAnimation, staggerContainer, fadeInUp, slideInLeft, slideInRight } from '@/hooks/useScrollAnimation'
import { HOTEL_INFO, AMENITIES, NEARBY_ATTRACTIONS } from '@/data/hotelData'
import { useFirestoreSiteImages } from '@/hooks/useFirestoreSiteImages'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import {
  Utensils, Wifi, Car, Briefcase, Users,
  Phone, Truck, Sun, Star, Waves, Trees, Music, Baby,
  MapPin, Navigation,
} from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  utensils: Utensils, wifi: Wifi, car: Car, briefcase: Briefcase,
  users: Users, phone: Phone, truck: Truck, sun: Sun,
  star: Star, waves: Waves, tree: Trees, music: Music, baby: Baby,
}

export default function About() {
  const storyRef = useScrollAnimation()
  const amenitiesRef = useScrollAnimation(0.1)
  const attractionsRef = useScrollAnimation(0.1)
  const siteImages = useFirestoreSiteImages()

  return (
    <>
      <Helmet>
        <title>About | GM Resorts Hanumangarh</title>
        <meta name="description" content="Learn about GM Resorts – Hanumangarh's only 4-star luxury resort. Our story, amenities, swimming pool, banquet halls, and nearby attractions." />
      </Helmet>

      <PageHero
        title="About GM Resorts"
        subtitle="Hanumangarh's only 4-star luxury resort — where elegance meets Rajasthani warmth"
        imageUrl="https://lbcdn.airpaz.com/cdn-cgi/image/w=1920,h=1080,f=webp/hotelimages/4587103/gm-resorts-hanumangarh-ebab0a655e886e4e5a5af59b6239d702.jpg"
        breadcrumb="About Us"
        editId="site:aboutHero"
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
                Luxury Redefined in Hanumangarh
              </h2>
              <div className="w-14 h-px bg-gold-500 mb-6" />
              <div className="space-y-4 text-gray-600 font-sans leading-relaxed">
                <p>
                  GM Resorts is the only luxury resort in Hanumangarh — a landmark of premium hospitality on the scenic Satipura Bypass Road. Since opening, we have welcomed travellers, families, wedding parties, and corporate guests with genuine Rajasthani warmth elevated to 4-star excellence.
                </p>
                <p>
                  We proudly hold a 4-star rating and have consistently earned the trust and appreciation of our guests across leading travel platforms. Our commitment to quality, comfort, and attentive service sets us apart from every other property in the region.
                </p>
                <p>
                  With 34 thoughtfully designed rooms, an outdoor swimming pool, rooftop dining, three banquet halls, and sprawling wedding lawns, GM Resorts is the preferred choice for anyone seeking a truly memorable stay in Hanumangarh.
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
                  src={siteImages.aboutImg1}
                  alt="GM Resorts deluxe room"
                  className="h-56 w-full object-cover"
                  data-edit-id="site:aboutImg1"
                />
                <img
                  src={siteImages.aboutImg2}
                  alt="GM Resorts suite"
                  className="h-56 w-full object-cover"
                  data-edit-id="site:aboutImg2"
                />
              </div>
              <img
                src={siteImages.aboutImg3}
                alt="GM Resorts swimming pool"
                className="h-48 w-full object-cover"
                data-edit-id="site:aboutImg3"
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
              { value: '34', label: 'Rooms & Suites' },
              { value: '4★', label: 'Star Rating' },
              { value: '4.0', label: 'Guest Rating' },
              { value: '1', label: 'Swimming Pool' },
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
            Book your stay and discover why GM Resorts is Hanumangarh's most trusted luxury hospitality destination.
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
