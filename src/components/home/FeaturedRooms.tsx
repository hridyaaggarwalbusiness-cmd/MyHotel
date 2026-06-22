import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollAnimation, staggerContainer, fadeInUp } from '@/hooks/useScrollAnimation'
import { useFirestoreRooms } from '@/hooks/useFirestoreRooms'
import { Users, ArrowRight, IndianRupee } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'

export default function FeaturedRooms() {
  const { ref, inView } = useScrollAnimation(0.1)
  const rooms = useFirestoreRooms()

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Accommodation"
          title="Rooms & Suites"
          subtitle="Choose from our selection of 34 thoughtfully designed rooms and suites, each offering a perfect blend of comfort, style, and modern amenities."
          inView={inView}
        />

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {rooms.map((room) => (
            <motion.div
              key={room.id}
              variants={fadeInUp}
              className="group relative bg-white border border-gray-100 overflow-hidden card-hover"
            >
              {room.popular && (
                <div className="absolute top-4 left-4 z-10 bg-gold-500 text-white text-xs font-sans font-semibold tracking-widest uppercase px-3 py-1">
                  Popular
                </div>
              )}
              <div className="relative overflow-hidden h-56">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  data-edit-id={`room:${room.id}:0`}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              <div className="p-5">
                <p className="text-xs text-gold-500 font-sans font-semibold tracking-widest uppercase mb-2">
                  {room.bedType}
                </p>
                <h3 className="text-xl font-display text-hotel-dark mb-2">{room.name}</h3>
                <p className="text-sm text-gray-500 font-sans leading-relaxed mb-4 line-clamp-2">
                  {room.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Users size={13} />
                      <span className="text-xs font-sans">{room.maxOccupancy} guests</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-0.5 text-hotel-dark">
                      <IndianRupee size={13} className="text-gold-500" />
                      <span className="text-lg font-display">{room.pricePerNight.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-gray-400 font-sans">per night</p>
                  </div>
                </div>
              </div>

              <Link
                to={`/rooms#${room.id}`}
                className="flex items-center justify-between px-5 py-3 bg-hotel-dark text-white text-xs font-sans font-medium tracking-widest uppercase group-hover:bg-gold-500 transition-colors duration-300"
              >
                View Details
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link to="/rooms" className="btn-outline">
            View All Rooms
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
