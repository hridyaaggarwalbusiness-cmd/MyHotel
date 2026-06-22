import { motion } from 'framer-motion'
import { fadeInUp } from '@/hooks/useScrollAnimation'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  inView?: boolean
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
  inView = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeInUp}
      className={`mb-12 ${centered ? 'text-center' : ''}`}
    >
      {eyebrow && (
        <p className={`text-xs font-sans font-semibold tracking-widest uppercase mb-3 ${
          light ? 'text-gold-300' : 'text-gold-500'
        }`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-4xl md:text-5xl font-display leading-tight ${
        light ? 'text-white' : 'text-hotel-dark'
      }`}>
        {title}
      </h2>
      <div className={`w-14 h-px bg-gold-500 mt-5 mb-5 ${centered ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`text-base font-sans leading-relaxed max-w-2xl ${
          centered ? 'mx-auto' : ''
        } ${light ? 'text-white/70' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
