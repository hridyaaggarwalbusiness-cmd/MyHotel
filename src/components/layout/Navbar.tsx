import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { HOTEL_INFO } from '@/data/hotelData'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/rooms', label: 'Rooms' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const navBg = isHomePage
    ? isScrolled
      ? 'bg-hotel-dark/97 backdrop-blur-md shadow-xl shadow-black/20'
      : 'bg-transparent'
    : 'bg-hotel-dark/97 backdrop-blur-md shadow-xl shadow-black/20'

  const textColor = isHomePage && !isScrolled ? 'text-white' : 'text-white'

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${navBg}`}
    >
      {/* Top bar */}
      <div className={`hidden lg:block border-b transition-all duration-500 ${
        isHomePage && !isScrolled ? 'border-white/10 bg-black/20' : 'border-gold-500/20 bg-hotel-brown/50'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${HOTEL_INFO.contact.phone[0]}`}
              className="flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300 transition-colors font-sans"
            >
              <Phone size={11} />
              {HOTEL_INFO.contact.phone[0]}
            </a>
            <span className="text-white/20">|</span>
            <a
              href={`mailto:${HOTEL_INFO.contact.email}`}
              className="text-xs text-white/60 hover:text-gold-400 transition-colors font-sans"
            >
              {HOTEL_INFO.contact.email}
            </a>
          </div>
          <p className="text-xs text-white/50 font-sans tracking-widest uppercase">
            Hanumangarh Junction, Rajasthan
          </p>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.ejxv3qFrltXjMA4y1f8M7gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="GM Resorts Logo"
              className="w-10 h-10 object-contain"
            />
            <div>
              <p className={`font-display text-lg font-semibold leading-tight transition-colors ${textColor}`}>
                GM Resorts
              </p>
              <p className="text-gold-400 text-xs font-sans tracking-widest uppercase">
                Hanumangarh
              </p>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `nav-link animated-underline transition-colors duration-200 ${
                    isActive
                      ? 'text-gold-400'
                      : `${textColor} hover:text-gold-400`
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* CTA button */}
          <div className="hidden lg:block">
            <Link
              to="/check-availability"
              className="btn-primary text-xs py-2.5 px-6"
            >
              Check Availability
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className={`lg:hidden p-2 ${textColor}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-hotel-dark border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map(({ path, label }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) =>
                    `text-sm font-sans font-medium tracking-widest uppercase py-2 border-b border-white/10 transition-colors ${
                      isActive ? 'text-gold-400' : 'text-white hover:text-gold-400'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <Link
                to="/check-availability"
                className="btn-primary text-xs py-3 mt-2 text-center"
              >
                Check Availability
              </Link>
              <div className="flex items-center gap-2 pt-2">
                <Phone size={13} className="text-gold-400" />
                <a href={`tel:${HOTEL_INFO.contact.phone[0]}`} className="text-sm text-white/70 font-sans">
                  {HOTEL_INFO.contact.phone[0]}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
