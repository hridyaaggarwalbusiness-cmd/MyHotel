import { motion } from 'framer-motion'
import { useScrollAnimation, staggerContainer, fadeInUp } from '@/hooks/useScrollAnimation'

const highlights = [
  {
    number: '45',
    label: 'Rooms & Suites',
    description: 'Well-appointed rooms designed for every type of traveller',
    image: 'photo-1631049307264-da0ec9d70304',
  },
  {
    number: '24/7',
    label: 'Multi-Cuisine Restaurant',
    description: 'Authentic Rajasthani and multi-cuisine dining around the clock',
    image: 'photo-1414235077428-338989a2e8c0',
  },
  {
    number: '200+',
    label: 'Event Capacity',
    description: 'Modern conference and banquet halls for meetings and celebrations',
    image: 'photo-1523755231516-e43fd2e8dca5',
  },
]

export default function HotelHighlights() {
  const { ref, inView } = useScrollAnimation(0.1)

  return (
    <section ref={ref} className="py-20 bg-hotel-cream">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {highlights.map((h) => (
            <motion.div
              key={h.number}
              variants={fadeInUp}
              className="group relative overflow-hidden h-72"
            >
              <img
                src={`https://images.unsplash.com/${h.image}?auto=format&fit=crop&w=800&q=80`}
                alt={h.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-3xl font-display text-gold-400">{h.number}</p>
                <h3 className="text-xl font-display text-white mt-1">{h.label}</h3>
                <p className="text-sm text-white/70 font-sans mt-1 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-xs">
                  {h.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
