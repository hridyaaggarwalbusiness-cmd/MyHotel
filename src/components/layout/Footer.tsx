import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react'
import { HOTEL_INFO } from '@/data/hotelData'

const footerLinks = {
  quickLinks: [
    { path: '/', label: 'Home' },
    { path: '/rooms', label: 'Rooms & Suites' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
    { path: '/check-availability', label: 'Check Availability' },
  ],
  services: [
    'Multi Cuisine Restaurant',
    'Conference Hall',
    'Business Centre',
    'Free Parking',
    'Airport Transfer',
    'Room Service',
    'Buffet Breakfast',
    'Terrace Bar',
  ],
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-hotel-dark text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gold-500 flex items-center justify-center font-display text-white text-xl font-bold">
                N
              </div>
              <div>
                <p className="font-display text-lg font-semibold leading-tight">Narang Hotel</p>
                <p className="text-gold-400 text-xs font-sans tracking-widest uppercase">& Restaurant</p>
              </div>
            </div>
            <p className="text-white/60 text-sm font-sans leading-relaxed mb-6">
              A premier 3-star hotel in Hanumangarh Junction, offering exceptional hospitality, fine dining, and modern amenities in the heart of Rajasthan.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={HOTEL_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-400 transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={15} />
              </a>
              <a
                href={HOTEL_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-400 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
              <a
                href={HOTEL_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:text-gold-400 hover:border-gold-400 transition-all duration-200"
                aria-label="Twitter"
              >
                <Twitter size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-sans font-semibold tracking-widest uppercase text-gold-400 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map(({ path, label }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm text-white/60 hover:text-gold-400 transition-colors animated-underline font-sans"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-sans font-semibold tracking-widest uppercase text-gold-400 mb-6">
              Our Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((service) => (
                <li key={service} className="text-sm text-white/60 font-sans flex items-start gap-2">
                  <span className="text-gold-500 mt-1">›</span>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-sans font-semibold tracking-widest uppercase text-gold-400 mb-6">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <p className="text-sm text-white/60 font-sans leading-relaxed">
                  {HOTEL_INFO.address.line1},<br />
                  {HOTEL_INFO.address.line2},<br />
                  {HOTEL_INFO.address.city}, {HOTEL_INFO.address.state} {HOTEL_INFO.address.pincode}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-gold-400 shrink-0" />
                <div>
                  {HOTEL_INFO.contact.phone.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph}`}
                      className="block text-sm text-white/60 hover:text-gold-400 transition-colors font-sans"
                    >
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-gold-400 shrink-0" />
                <a
                  href={`mailto:${HOTEL_INFO.contact.email}`}
                  className="text-sm text-white/60 hover:text-gold-400 transition-colors font-sans"
                >
                  {HOTEL_INFO.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white/60 font-sans">Check-in: 12:00 PM</p>
                  <p className="text-sm text-white/60 font-sans">Check-out: 11:00 AM</p>
                  <p className="text-sm text-white/60 font-sans">Restaurant: 24 Hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/40 font-sans text-center md:text-left">
            © {currentYear} Narang Hotel & Restaurant, Hanumangarh. All rights reserved.
          </p>
          <p className="text-xs text-white/30 font-sans">
            Plot No. 277, Sri Ganganagar Road, Near Bus Stand, Hanumangarh Junction - 335512
          </p>
        </div>
      </div>
    </footer>
  )
}
