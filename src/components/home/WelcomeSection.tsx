import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollAnimation, slideInLeft, slideInRight } from '@/hooks/useScrollAnimation'
import { HOTEL_INFO } from '@/data/hotelData'
import { useFirestoreSiteImages } from '@/hooks/useFirestoreSiteImages'
import { Award, MapPin, Star } from 'lucide-react'

export default function WelcomeSection() {
  const { ref, inView } = useScrollAnimation()
  const siteImages = useFirestoreSiteImages()

  return (
    <section ref={ref} className="py-24 bg-hotel-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={slideInLeft}
            className="relative"
          >
            <div className="relative">
              <img
                src={siteImages.welcomeMain}
                alt="GM Resorts overview"
                className="w-full h-[480px] object-cover"
                data-edit-id="site:welcomeMain"
              />
              <div className="absolute -bottom-8 -right-8 w-56 h-44 hidden md:block">
                <img
                  src={siteImages.welcomeSecondary}
                  alt="GM Resorts swimming pool"
                  className="w-full h-full object-cover border-4 border-white shadow-2xl"
                  data-edit-id="site:welcomeSecondary"
                />
              </div>
            </div>

            <div className="absolute -top-5 -left-5 bg-gold-500 text-white p-5 text-center hidden md:block">
              <p className="text-3xl font-display font-bold">4★</p>
              <p className="text-xs font-sans font-medium tracking-wide uppercase mt-1">Luxury<br />Resort</p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={slideInRight}
          >
            <p className="text-gold-500 text-xs font-sans font-semibold tracking-widest uppercase mb-4">
              Welcome to GM Resorts
            </p>
            <h2 className="text-4xl md:text-5xl font-display text-hotel-dark leading-tight mb-2">
              The Only Luxury Resort in
            </h2>
            <h2 className="text-4xl md:text-5xl font-display text-gold-500 leading-tight mb-6">
              Hanumangarh
            </h2>
            <div className="w-14 h-px bg-gold-500 mb-6" />

            <p className="text-gray-600 font-sans leading-relaxed mb-4">
              Situated on the scenic Satipura Bypass Road, GM Resorts is Hanumangarh's only 4-star luxury resort — featuring an outdoor swimming pool, rooftop dining, three banquet halls, and sprawling wedding lawns.
            </p>
            <p className="text-gray-600 font-sans leading-relaxed mb-8">
              Our 34 meticulously designed rooms and suites combine modern amenities with elegant décor. Whether you're here for leisure, a wedding, or a corporate retreat, we ensure every stay is truly memorable.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: Star, label: '4-Star', sub: 'Rating' },
                { icon: Award, label: '4.0/5', sub: 'Guest Score' },
                { icon: MapPin, label: '335512', sub: 'Hanumangarh' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center p-4 bg-white border border-gray-100">
                  <Icon size={18} className="text-gold-500 mx-auto mb-2" />
                  <p className="text-lg font-display text-hotel-dark">{label}</p>
                  <p className="text-xs text-gray-500 font-sans">{sub}</p>
                </div>
              ))}
            </div>

            <Link to="/about" className="btn-primary">
              Our Story
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
