import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollAnimation, fadeInUp } from '@/hooks/useScrollAnimation'
import { Phone } from 'lucide-react'
import { HOTEL_INFO } from '@/data/hotelData'
import { useFirestoreSiteImages } from '@/hooks/useFirestoreSiteImages'

export default function CtaSection() {
  const { ref, inView } = useScrollAnimation()
  const siteImages = useFirestoreSiteImages()

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={siteImages.ctaBg}
          alt="GM Resorts super deluxe room"
          className="w-full h-full object-cover"
          data-edit-id="site:ctaBg"
        />
        <div className="absolute inset-0 bg-hotel-dark/85" />
      </div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-gold-400 rotate-45" />
        <div className="absolute bottom-10 right-10 w-24 h-24 border border-gold-400 rotate-12" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <p className="text-gold-400 text-xs font-sans font-semibold tracking-widest uppercase mb-4">
            Plan Your Stay
          </p>
          <h2 className="text-4xl md:text-6xl font-display text-white leading-tight mb-4">
            Ready to Experience
          </h2>
          <h2 className="text-4xl md:text-6xl font-display text-gold-400 leading-tight mb-6">
            Rajasthani Hospitality?
          </h2>
          <div className="w-14 h-px bg-gold-400 mx-auto mb-6" />
          <p className="text-white/70 font-sans text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Book your stay at GM Resorts and enjoy premium comfort, rooftop dining, a stunning pool, and the warm hospitality Hanumangarh is known for.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/check-availability" className="btn-primary">
              Check Availability
            </Link>
            <a
              href={`tel:${HOTEL_INFO.contact.phone[0]}`}
              className="btn-outline border-white text-white hover:bg-white hover:text-hotel-dark flex items-center gap-2"
            >
              <Phone size={15} />
              Call Us Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
