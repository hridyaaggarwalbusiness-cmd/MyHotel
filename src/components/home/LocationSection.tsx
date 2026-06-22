import { motion } from 'framer-motion'
import { useScrollAnimation, slideInLeft, slideInRight } from '@/hooks/useScrollAnimation'
import { HOTEL_INFO, NEARBY_ATTRACTIONS } from '@/data/hotelData'
import { MapPin, Phone, Clock, Navigation } from 'lucide-react'

export default function LocationSection() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section ref={ref} className="py-24 bg-hotel-warm overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Content */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={slideInLeft}
          >
            <p className="text-gold-500 text-xs font-sans font-semibold tracking-widest uppercase mb-4">
              Our Location
            </p>
            <h2 className="text-4xl md:text-5xl font-display text-hotel-dark leading-tight mb-2">
              Perfectly Located in
            </h2>
            <h2 className="text-4xl md:text-5xl font-display text-gold-500 leading-tight mb-6">
              Hanumangarh
            </h2>
            <div className="w-14 h-px bg-gold-500 mb-8" />

            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-gold-200 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-sm font-sans font-semibold text-hotel-dark mb-1">Address</p>
                  <p className="text-sm text-gray-500 font-sans">{HOTEL_INFO.address.full}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-gold-200 flex items-center justify-center shrink-0">
                  <Phone size={16} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-sm font-sans font-semibold text-hotel-dark mb-1">Phone</p>
                  {HOTEL_INFO.contact.phone.map((ph) => (
                    <a key={ph} href={`tel:${ph}`} className="block text-sm text-gray-500 font-sans hover:text-gold-500 transition-colors">
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white border border-gold-200 flex items-center justify-center shrink-0">
                  <Clock size={16} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-sm font-sans font-semibold text-hotel-dark mb-1">Timings</p>
                  <p className="text-sm text-gray-500 font-sans">Check-in: 12:00 PM | Check-out: 11:00 AM</p>
                  <p className="text-sm text-gray-500 font-sans">Restaurant: Open 24 Hours</p>
                </div>
              </div>
            </div>

            {/* Nearby attractions */}
            <div>
              <h3 className="text-sm font-sans font-semibold tracking-widest uppercase text-hotel-dark mb-4">
                Nearby Attractions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {NEARBY_ATTRACTIONS.slice(0, 4).map((attr) => (
                  <div key={attr.name} className="flex items-start gap-3 bg-white p-3 border border-gray-100">
                    <Navigation size={13} className="text-gold-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-sans font-semibold text-hotel-dark">{attr.name}</p>
                      <p className="text-xs text-gray-400 font-sans">{attr.distance}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={slideInRight}
          >
            <div className="relative h-[500px] border-4 border-white shadow-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.5!2d74.3218!3d29.5989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391358000000000%3A0x0!2sHanumangarh+Junction!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Narang Hotel Location Map"
              />
              {/* Map overlay badge */}
              <div className="absolute top-4 left-4 bg-white shadow-lg px-4 py-2 flex items-center gap-2">
                <div className="w-2 h-2 bg-gold-500 rounded-full animate-pulse" />
                <div>
                  <p className="text-xs font-sans font-semibold text-hotel-dark">Narang Hotel</p>
                  <p className="text-xs text-gray-400 font-sans">Hanumangarh Junction</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
