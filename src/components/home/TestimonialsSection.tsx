import { motion } from 'framer-motion'
import { useScrollAnimation, staggerContainer, fadeInUp } from '@/hooks/useScrollAnimation'
import { TESTIMONIALS } from '@/data/hotelData'
import SectionHeader from '@/components/ui/SectionHeader'
import StarRating from '@/components/ui/StarRating'
import { Quote } from 'lucide-react'

export default function TestimonialsSection() {
  const { ref, inView } = useScrollAnimation(0.1)

  return (
    <section ref={ref} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Guest Reviews"
          title="What Our Guests Say"
          subtitle="Hear from travellers who have experienced the warmth and comfort of Narang Hotel."
          inView={inView}
        />

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.id}
              variants={fadeInUp}
              className="bg-hotel-cream border border-gray-100 p-8 relative group hover:shadow-lg transition-shadow duration-300"
            >
              <div className="absolute top-6 right-6 text-gold-200">
                <Quote size={40} />
              </div>
              <StarRating rating={t.rating} className="mb-4" />
              <p className="text-gray-600 font-sans text-sm leading-relaxed mb-6 italic">
                "{t.review}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold-500 flex items-center justify-center text-white font-display font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-sans font-semibold text-hotel-dark">{t.name}</p>
                  <p className="text-xs text-gray-400 font-sans">{t.city} · {t.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Overall rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-6 bg-hotel-dark text-white px-10 py-5">
            <div>
              <p className="text-4xl font-display text-gold-400">4.3</p>
              <p className="text-xs text-white/60 font-sans tracking-wide">Overall Rating</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div>
              <StarRating rating={4} size={20} />
              <p className="text-xs text-white/60 font-sans mt-1">Based on 121+ reviews</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div>
              <p className="text-lg font-display text-white">MakeMyTrip</p>
              <p className="text-xs text-white/60 font-sans">Verified Reviews</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
