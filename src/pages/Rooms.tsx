import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useScrollAnimation, staggerContainer, fadeInUp } from '@/hooks/useScrollAnimation'
import { ROOM_CATEGORIES } from '@/data/hotelData'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import { Users, Maximize, Bed, Check, IndianRupee, ArrowRight, X } from 'lucide-react'

function RoomCard({ room, index }: { room: typeof ROOM_CATEGORIES[0]; index: number }) {
  const [activeImage, setActiveImage] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <>
      <motion.div
        id={room.id}
        variants={fadeInUp}
        className="bg-white border border-gray-100 overflow-hidden group"
        style={{ scrollMarginTop: '80px' }}
      >
        {/* Image gallery */}
        <div className="relative h-72 overflow-hidden">
          <img
            src={`https://images.unsplash.com/${room.images[activeImage]}?auto=format&fit=crop&w=900&q=80`}
            alt={room.name}
            className="w-full h-full object-cover transition-all duration-700"
            onClick={() => setLightboxOpen(true)}
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors cursor-pointer" onClick={() => setLightboxOpen(true)} />

          {room.popular && (
            <div className="absolute top-4 left-4 bg-gold-500 text-white text-xs font-sans font-semibold tracking-widest uppercase px-3 py-1.5">
              Most Popular
            </div>
          )}

          {/* Thumbnail strip */}
          <div className="absolute bottom-3 left-3 flex gap-2">
            {room.images.map((img, i) => (
              <button
                key={img}
                onClick={(e) => { e.stopPropagation(); setActiveImage(i) }}
                className={`w-10 h-10 overflow-hidden border-2 transition-all ${
                  activeImage === i ? 'border-gold-400 opacity-100' : 'border-white/50 opacity-70'
                }`}
              >
                <img
                  src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=80&q=60`}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs text-gold-500 font-sans font-semibold tracking-widest uppercase mb-1">
                {room.bedType}
              </p>
              <h2 className="text-2xl font-display text-hotel-dark">{room.name}</h2>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-0.5">
                <IndianRupee size={14} className="text-gold-500" />
                <span className="text-2xl font-display text-hotel-dark">{room.pricePerNight.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-400 font-sans">per night</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4 mb-5 text-sm text-gray-500 font-sans">
            <span className="flex items-center gap-1.5">
              <Users size={14} className="text-gold-400" />
              {room.maxOccupancy} Guests
            </span>
            <span className="flex items-center gap-1.5">
              <Maximize size={14} className="text-gold-400" />
              {room.size}
            </span>
            <span className="flex items-center gap-1.5">
              <Bed size={14} className="text-gold-400" />
              {room.bedType}
            </span>
          </div>

          <p className="text-gray-500 font-sans text-sm leading-relaxed mb-5">
            {room.description}
          </p>

          {/* Highlights */}
          <div className="flex flex-wrap gap-2 mb-5">
            {room.highlights.map((h) => (
              <span key={h} className="text-xs font-sans bg-gold-50 text-gold-700 border border-gold-200 px-3 py-1">
                {h}
              </span>
            ))}
          </div>

          {/* Amenities */}
          <div className="border-t border-gray-100 pt-5 mb-6">
            <p className="text-xs font-sans font-semibold tracking-widest uppercase text-gray-400 mb-3">
              Room Amenities
            </p>
            <div className="grid grid-cols-2 gap-2">
              {room.amenities.map((a) => (
                <div key={a} className="flex items-center gap-2 text-xs text-gray-500 font-sans">
                  <Check size={11} className="text-gold-500 shrink-0" />
                  {a}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Link
            to={`/check-availability?room=${room.id}`}
            className="flex items-center justify-between w-full px-5 py-3 bg-hotel-dark text-white text-xs font-sans font-medium tracking-widest uppercase hover:bg-gold-500 transition-colors duration-300"
          >
            Inquire Now
            <ArrowRight size={14} />
          </Link>
        </div>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gold-400 transition-colors"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <div className="relative max-w-4xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
              <img
                src={`https://images.unsplash.com/${room.images[activeImage]}?auto=format&fit=crop&w=1400&q=90`}
                alt={room.name}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
              <div className="flex justify-center gap-3 mt-4">
                {room.images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setActiveImage(i)}
                    className={`w-12 h-12 overflow-hidden border-2 transition-all ${
                      activeImage === i ? 'border-gold-400' : 'border-white/30'
                    }`}
                  >
                    <img src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=100&q=60`} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default function Rooms() {
  const { ref, inView } = useScrollAnimation(0.05)

  return (
    <>
      <Helmet>
        <title>Rooms & Suites | Narang Hotel Hanumangarh</title>
        <meta name="description" content="Explore our 45 well-appointed rooms and suites at Narang Hotel, Hanumangarh. Choose from Standard, Deluxe, Executive Suite, and Family Room categories." />
      </Helmet>

      <PageHero
        title="Rooms & Suites"
        subtitle="45 thoughtfully designed rooms offering comfort, elegance, and modern amenities"
        imageUrl="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=85"
        breadcrumb="Accommodation"
      />

      <section ref={ref} className="py-20 bg-hotel-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Our Accommodation"
            title="Find Your Perfect Room"
            subtitle="Every room at Narang Hotel is designed with your comfort in mind — air-conditioned, Wi-Fi enabled, and thoughtfully furnished."
            inView={inView}
          />

          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {ROOM_CATEGORIES.map((room, i) => (
              <RoomCard key={room.id} room={room} index={i} />
            ))}
          </motion.div>

          {/* Pricing note */}
          <div className="mt-12 bg-white border border-gold-200 p-6">
            <p className="text-xs text-gray-400 font-sans text-center">
              * Prices shown are indicative starting rates per night. Actual rates may vary based on dates, season, and availability. GST applicable as per government norms. Contact us for exact pricing and special packages.
            </p>
          </div>
        </div>
      </section>

      {/* Policies section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Check-in / Check-out', items: ['Check-in: 12:00 PM', 'Check-out: 11:00 AM', 'Early check-in subject to availability', 'Late check-out on request'] },
              { title: 'Inclusions', items: ['Complimentary Wi-Fi', 'Daily housekeeping', 'Complimentary parking', 'Welcome refreshment'] },
              { title: 'Policies', items: ['ID proof mandatory at check-in', 'No pets allowed', 'Non-smoking rooms available', 'Extra bed on request'] },
            ].map(({ title, items }) => (
              <div key={title} className="p-6 border border-gray-100">
                <h3 className="text-sm font-sans font-semibold tracking-widest uppercase text-gold-500 mb-4">{title}</h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-500 font-sans">
                      <Check size={12} className="text-gold-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
