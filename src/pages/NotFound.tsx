import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-hotel-cream flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-8xl font-display text-gold-400 mb-4">404</p>
          <h1 className="text-3xl font-display text-hotel-dark mb-4">Page Not Found</h1>
          <div className="w-14 h-px bg-gold-500 mx-auto mb-6" />
          <p className="text-gray-500 font-sans text-base mb-8">
            The page you're looking for doesn't exist or has been moved. Let us guide you back.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="btn-primary gap-2">
              <Home size={15} />
              Back to Home
            </Link>
            <Link to="/contact" className="btn-outline gap-2">
              <ArrowLeft size={15} />
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
