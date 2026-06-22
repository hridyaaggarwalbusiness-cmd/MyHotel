import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, MapPin, Star } from 'lucide-react'
import { HOTEL_INFO } from '@/data/hotelData'

export default function HeroSection() {
  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight - 80, behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=90"
          alt="Narang Hotel - Premium Hotel in Hanumangarh, Rajasthan"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      </div>

      {/* Decorative gold lines */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4">
        <div className="h-24 w-px bg-gradient-to-b from-transparent via-gold-400 to-transparent" />
        <p className="writing-mode-vertical text-xs font-sans font-medium tracking-widest text-gold-400 uppercase">
          Est. 2005
        </p>
        <div className="h-24 w-px bg-gradient-to-b from-transparent via-gold-400 to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-gold-400" />
          <p className="text-gold-400 text-xs font-sans font-semibold tracking-widest uppercase">
            Hanumangarh, Rajasthan
          </p>
          <div className="h-px w-12 bg-gold-400" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display text-white text-shadow-lg leading-none mb-2"
        >
          Narang
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display text-gold-400 text-shadow-lg leading-none mb-6"
        >
          Hotel
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/85 font-sans text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {HOTEL_INFO.tagline} — where the warmth of Rajasthani culture meets modern comfort
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/check-availability"
            className="btn-primary"
          >
            Check Availability
          </Link>
          <Link
            to="/rooms"
            className="btn-outline border-white text-white hover:bg-white hover:text-hotel-dark"
          >
            Explore Rooms
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-14 flex items-center justify-center gap-8 md:gap-16"
        >
          {[
            { value: '45+', label: 'Rooms & Suites' },
            { value: '3 ★', label: 'Star Hotel' },
            { value: '4.3', label: 'Guest Rating' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl md:text-3xl font-display text-gold-400">{value}</p>
              <p className="text-xs text-white/60 font-sans tracking-wide mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Location badge */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-20 right-8 hidden lg:flex items-center gap-2 bg-black/50 backdrop-blur-sm border border-gold-500/30 px-4 py-2.5"
      >
        <MapPin size={13} className="text-gold-400" />
        <div>
          <p className="text-xs text-white font-sans font-medium">Near Bus Stand</p>
          <p className="text-xs text-white/50 font-sans">Hanumangarh Junction</p>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-gold-400 transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-xs font-sans tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  )
}
