import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useScrollAnimation, staggerContainer, scaleIn } from '@/hooks/useScrollAnimation'
import { GALLERY_CATEGORIES } from '@/data/hotelData'
import { useFirestoreGallery } from '@/hooks/useFirestoreGallery'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

export default function Gallery() {
  const { ref, inView } = useScrollAnimation(0.05)
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const galleryImages = useFirestoreGallery()

  const filtered =
    activeCategory === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory)

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () => setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null))
  const nextImage = () => setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null))

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowLeft') prevImage()
    if (e.key === 'ArrowRight') nextImage()
  }

  return (
    <>
      <Helmet>
        <title>Gallery | GM Resorts Hanumangarh</title>
        <meta name="description" content="Explore the gallery of GM Resorts, Hanumangarh – rooms, swimming pool, rooftop dining, banquet halls, and more." />
      </Helmet>

      <PageHero
        title="Photo Gallery"
        subtitle="A visual journey through the spaces and experiences at GM Resorts"
        imageUrl="https://lbcdn.airpaz.com/cdn-cgi/image/w=1920,h=1080,f=webp/hotelimages/4587103/gm-resorts-hanumangarh-ebab0a655e886e4e5a5af59b6239d702.jpg"
        breadcrumb="Gallery"
        editId="site:galleryHero"
      />

      <section ref={ref} className="py-20 bg-hotel-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Our Gallery"
            title="Explore GM Resorts"
            subtitle="From elegant rooms to our stunning pool, rooftop dining, and event spaces — see it all."
            inView={inView}
          />

          {/* Category filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 text-xs font-sans font-semibold tracking-widest uppercase transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gold-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gold-400 hover:text-gold-500'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          {/* Masonry grid */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-3"
          >
            <AnimatePresence>
              {filtered.map((img, index) => (
                <motion.div
                  key={img.url}
                  variants={scaleIn}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative break-inside-avoid cursor-pointer overflow-hidden"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    data-edit-id={img.id ? `gallery:${img.id}` : undefined}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                      <ZoomIn size={28} className="text-white" />
                      <p className="text-white text-xs font-sans font-medium">{img.caption}</p>
                    </div>
                  </div>
                  {/* Category tag */}
                  <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs font-sans px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    {img.caption}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={closeLightbox}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 z-10 text-white hover:text-gold-400 transition-colors"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <X size={28} />
            </button>

            {/* Counter */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-sm font-sans">
              {lightboxIndex + 1} / {filtered.length}
            </div>

            {/* Prev */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gold-400 transition-colors bg-black/30 p-2"
              onClick={(e) => { e.stopPropagation(); prevImage() }}
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="max-w-5xl w-full mx-16 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIndex].url}
                alt={filtered[lightboxIndex].alt}
                className="max-h-[80vh] max-w-full mx-auto object-contain"
              />
              <p className="text-white/70 font-sans text-sm mt-3">{filtered[lightboxIndex].caption}</p>
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gold-400 transition-colors bg-black/30 p-2"
              onClick={(e) => { e.stopPropagation(); nextImage() }}
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
