import { motion } from 'framer-motion'
import { useScrollAnimation, staggerContainer, fadeInUp } from '@/hooks/useScrollAnimation'
import { AMENITIES } from '@/data/hotelData'
import SectionHeader from '@/components/ui/SectionHeader'
import {
  Utensils, Wifi, Car, Briefcase, Users, Coffee,
  Zap, Phone, Truck, Sun, Star, Shield,
} from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  utensils: Utensils, wifi: Wifi, car: Car, briefcase: Briefcase,
  users: Users, coffee: Coffee, zap: Zap, phone: Phone,
  truck: Truck, sun: Sun, star: Star, shield: Shield,
}

export default function AmenitiesSection() {
  const { ref, inView } = useScrollAnimation(0.1)

  return (
    <section ref={ref} className="py-24 bg-hotel-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="What We Offer"
          title="Hotel Amenities"
          subtitle="Everything you need for a perfect stay, thoughtfully provided for your comfort and convenience."
          inView={inView}
          light
        />

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {AMENITIES.map((amenity) => {
            const Icon = iconMap[amenity.icon] || Star
            return (
              <motion.div
                key={amenity.icon}
                variants={fadeInUp}
                className="group p-5 border border-white/10 hover:border-gold-500/50 transition-all duration-300 cursor-default"
              >
                <div className="w-10 h-10 bg-gold-500/20 group-hover:bg-gold-500 flex items-center justify-center mb-4 transition-all duration-300">
                  <Icon size={18} className="text-gold-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-sm font-sans font-semibold text-white mb-2 leading-tight">
                  {amenity.title}
                </h3>
                <p className="text-xs text-white/50 font-sans leading-relaxed">
                  {amenity.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
