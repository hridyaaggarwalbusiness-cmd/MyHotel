import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollAnimation, fadeInUp, slideInLeft, slideInRight } from '@/hooks/useScrollAnimation'
import { HOTEL_INFO } from '@/data/hotelData'
import { Award, MapPin, Star } from 'lucide-react'

export default function WelcomeSection() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section ref={ref} className="py-24 bg-hotel-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={slideInLeft}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80"
                alt="Narang Hotel lobby"
                className="w-full h-[480px] object-cover"
              />
              {/* Second image overlay */}
              <div className="absolute -bottom-8 -right-8 w-56 h-44 hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=80"
                  alt="Narang Hotel restaurant"
                  className="w-full h-full object-cover border-4 border-white shadow-2xl"
                />
              </div>
            </div>

            {/* Experience badge */}
            <div className="absolute -top-5 -left-5 bg-gold-500 text-white p-5 text-center hidden md:block">
              <p className="text-3xl font-display font-bold">20+</p>
              <p className="text-xs font-sans font-medium tracking-wide uppercase mt-1">Years of<br />Excellence</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={slideInRight}
          >
            <p className="text-gold-500 text-xs font-sans font-semibold tracking-widest uppercase mb-4">
              Welcome to Narang Hotel
            </p>
            <h2 className="text-4xl md:text-5xl font-display text-hotel-dark leading-tight mb-2">
              A Premier Stay in
            </h2>
            <h2 className="text-4xl md:text-5xl font-display text-gold-500 leading-tight mb-6">
              Hanumangarh
            </h2>
            <div className="w-14 h-px bg-gold-500 mb-6" />

            <p className="text-gray-600 font-sans leading-relaxed mb-4">
              Located on Sri Ganganagar Road, just steps from Hanumangarh Junction's bus stand, Narang Hotel & Restaurant has been welcoming guests from across India with genuine Rajasthani warmth for over two decades.
            </p>
            <p className="text-gray-600 font-sans leading-relaxed mb-8">
              Our 45 well-appointed rooms and suites combine modern amenities with comfortable elegance. Whether you're here for business, leisure, or a family gathering, we ensure every stay is memorable.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: Star, label: '3-Star', sub: 'Rating' },
                { icon: Award, label: '4.3/5', sub: 'Guest Score' },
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
