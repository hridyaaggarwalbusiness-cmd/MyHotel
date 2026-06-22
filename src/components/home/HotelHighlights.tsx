import { motion } from 'framer-motion'
import { useScrollAnimation, staggerContainer, fadeInUp } from '@/hooks/useScrollAnimation'
import { useFirestoreSiteImages } from '@/hooks/useFirestoreSiteImages'

export default function HotelHighlights() {
  const { ref, inView } = useScrollAnimation(0.1)
  const siteImages = useFirestoreSiteImages()

  const highlights = [
    {
      number: '34',
      label: 'Rooms & Suites',
      description: 'Luxury rooms designed for every type of traveller — Deluxe, Super Deluxe, and Suite',
      image: siteImages.highlight0,
      editId: 'site:highlight0',
    },
    {
      number: '1',
      label: 'Outdoor Swimming Pool',
      description: 'The only resort in Hanumangarh with a stunning outdoor swimming pool',
      image: siteImages.highlight1,
      editId: 'site:highlight1',
    },
    {
      number: '3',
      label: 'Banquet Halls & Lawns',
      description: 'Elegantly designed banquet halls and sprawling lawns for weddings and events',
      image: siteImages.highlight2,
      editId: 'site:highlight2',
    },
  ]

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
                src={h.image}
                alt={h.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-edit-id={h.editId}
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
