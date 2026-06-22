import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollAnimation, staggerContainer, scaleIn } from '@/hooks/useScrollAnimation'
import SectionHeader from '@/components/ui/SectionHeader'
import { ArrowRight } from 'lucide-react'
import { useFirestoreSiteImages } from '@/hooks/useFirestoreSiteImages'

export default function GalleryPreview() {
  const { ref, inView } = useScrollAnimation(0.1)
  const siteImages = useFirestoreSiteImages()

  const previewImages = [
    { url: siteImages.galleryPreview0, editId: 'site:galleryPreview0', span: 'lg:col-span-2 lg:row-span-2', height: 'h-64 lg:h-full', alt: 'GM Resorts exterior' },
    { url: siteImages.galleryPreview1, editId: 'site:galleryPreview1', span: '', height: 'h-48', alt: 'Suite room' },
    { url: siteImages.galleryPreview2, editId: 'site:galleryPreview2', span: '', height: 'h-48', alt: 'Swimming pool' },
    { url: siteImages.galleryPreview3, editId: 'site:galleryPreview3', span: 'lg:col-span-2', height: 'h-48', alt: 'Resort amenities' },
  ]

  return (
    <section ref={ref} className="py-24 bg-hotel-warm overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Our Gallery"
          title="A Glimpse of GM Resorts"
          subtitle="Step inside and explore our beautiful spaces — from elegant suites to our stunning pool and rooftop dining."
          inView={inView}
        />

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 lg:h-96"
        >
          {previewImages.map((img) => (
            <motion.div
              key={img.editId}
              variants={scaleIn}
              className={`group relative overflow-hidden ${img.span} ${img.height}`}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-edit-id={img.editId}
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
