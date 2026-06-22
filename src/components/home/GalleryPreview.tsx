import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollAnimation, staggerContainer, scaleIn } from '@/hooks/useScrollAnimation'
import SectionHeader from '@/components/ui/SectionHeader'
import { ArrowRight } from 'lucide-react'

const previewImages = [
  { url: 'photo-1566073771259-6a8506099945', span: 'lg:col-span-2 lg:row-span-2', height: 'h-64 lg:h-full', alt: 'Hotel exterior' },
  { url: 'photo-1631049307264-da0ec9d70304', span: '', height: 'h-48', alt: 'Deluxe room' },
  { url: 'photo-1414235077428-338989a2e8c0', span: '', height: 'h-48', alt: 'Restaurant' },
  { url: 'photo-1523755231516-e43fd2e8dca5', span: 'lg:col-span-2', height: 'h-48', alt: 'Conference hall' },
]

export default function GalleryPreview() {
  const { ref, inView } = useScrollAnimation(0.1)

  return (
    <section ref={ref} className="py-24 bg-hotel-warm overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Our Gallery"
          title="A Glimpse of Narang"
          subtitle="Step inside and explore our beautiful spaces — from elegant rooms to our renowned restaurant."
          inView={inView}
        />

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 lg:h-96"
        >
          {previewImages.map((img, i) => (
            <motion.div
              key={img.url}
              variants={scaleIn}
              className={`group relative overflow-hidden ${img.span} ${img.height}`}
            >
              <img
                src={`https://images.unsplash.com/${img.url}?auto=format&fit=crop&w=800&q=80`}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 border-2 border-white flex items-center justify-center">
                    <ArrowRight size={16} className="text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-10"
        >
          <Link to="/gallery" className="btn-primary">
            View Full Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
