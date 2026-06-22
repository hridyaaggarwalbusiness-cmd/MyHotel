import { motion } from 'framer-motion'
import { useFirestoreSiteImages, SiteImages } from '@/hooks/useFirestoreSiteImages'

interface PageHeroProps {
  title: string
  subtitle?: string
  imageUrl: string
  breadcrumb?: string
  editId?: string
}

export default function PageHero({ title, subtitle, imageUrl, breadcrumb, editId }: PageHeroProps) {
  const siteImages = useFirestoreSiteImages()

  const effectiveUrl = editId
    ? (siteImages[editId.split(':')[1] as keyof SiteImages] ?? imageUrl)
    : imageUrl

  return (
    <div className="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
      <img
        src={effectiveUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        data-edit-id={editId}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 text-center px-6 pt-20">
        {breadcrumb && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gold-400 text-xs font-sans font-semibold tracking-widest uppercase mb-4"
          >
            {breadcrumb}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl font-display text-white text-shadow-lg"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-white/80 font-sans text-base mt-3 max-w-xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-16 h-px bg-gold-400 mx-auto mt-5"
        />
      </div>
    </div>
  )
}
