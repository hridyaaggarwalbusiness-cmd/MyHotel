import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { useScrollAnimation, slideInLeft, slideInRight } from '@/hooks/useScrollAnimation'
import { HOTEL_INFO } from '@/data/hotelData'
import PageHero from '@/components/ui/PageHero'
import { MapPin, Phone, Mail, Clock, CheckCircle, Send } from 'lucide-react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '@/firebase/config'

interface ContactForm {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export default function Contact() {
  const { ref, inView } = useScrollAnimation()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>()

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)
    setError(null)
    try {
      await addDoc(collection(db, 'contact_messages'), {
        ...data,
        createdAt: serverTimestamp(),
        status: 'unread',
      })
      setIsSuccess(true)
      reset()
    } catch (err) {
      setError('Failed to send message. Please try again or contact us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact | GM Resorts Hanumangarh</title>
        <meta name="description" content="Get in touch with GM Resorts, Hanumangarh. Call, email, or send us a message. We're here to help 24/7." />
      </Helmet>

      <PageHero
        title="Contact Us"
        subtitle="We're here to help make your stay perfect"
        imageUrl="https://lbcdn.airpaz.com/cdn-cgi/image/w=1920,h=1080,f=webp/hotelimages/4587103/gm-resorts-hanumangarh-ebab0a655e886e4e5a5af59b6239d702.jpg"
        breadcrumb="Contact"
        editId="site:contactHero"
      />

      <section ref={ref} className="py-20 bg-hotel-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={slideInLeft}
              className="lg:col-span-2"
            >
              <p className="text-gold-500 text-xs font-sans font-semibold tracking-widest uppercase mb-4">
                Reach Out
              </p>
              <h2 className="text-3xl md:text-4xl font-display text-hotel-dark mb-6">
                Get In Touch
              </h2>
              <div className="w-14 h-px bg-gold-500 mb-8" />

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-hotel-dark flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-sm font-sans font-semibold text-hotel-dark mb-1">Address</p>
                    <p className="text-sm text-gray-500 font-sans leading-relaxed">
                      {HOTEL_INFO.address.line1},<br />
                      {HOTEL_INFO.address.line2},<br />
                      {HOTEL_INFO.address.city}, {HOTEL_INFO.address.state} {HOTEL_INFO.address.pincode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-hotel-dark flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-sm font-sans font-semibold text-hotel-dark mb-1">Phone</p>
                    {HOTEL_INFO.contact.phone.map((ph) => (
                      <a key={ph} href={`tel:${ph}`} className="block text-sm text-gray-500 font-sans hover:text-gold-500 transition-colors">
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-hotel-dark flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-sm font-sans font-semibold text-hotel-dark mb-1">Email</p>
                    <a href={`mailto:${HOTEL_INFO.contact.email}`} className="text-sm text-gray-500 font-sans hover:text-gold-500 transition-colors">
                      {HOTEL_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-hotel-dark flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-sm font-sans font-semibold text-hotel-dark mb-1">Hours</p>
                    <p className="text-sm text-gray-500 font-sans">Front Desk: 24 Hours</p>
                    <p className="text-sm text-gray-500 font-sans">Restaurant: 24 Hours</p>
                    <p className="text-sm text-gray-500 font-sans">Check-in: 12:00 PM</p>
                    <p className="text-sm text-gray-500 font-sans">Check-out: 11:00 AM</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 h-56 overflow-hidden border-2 border-white shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.5!2d74.3218!3d29.5989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391358000000000%3A0x0!2sHanumangarh+Junction!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="GM Resorts Map"
                />
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={slideInRight}
              className="lg:col-span-3"
            >
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <h3 className="text-2xl font-display text-hotel-dark mb-2">Send a Message</h3>
                <p className="text-sm text-gray-500 font-sans mb-6">
                  Have a question or need assistance? Fill in the form below and we'll get back to you promptly.
                </p>

                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-green-500" />
                    </div>
                    <h4 className="text-xl font-display text-hotel-dark mb-2">Message Sent!</h4>
                    <p className="text-sm text-gray-500 font-sans mb-6">
                      Thank you for reaching out. We'll respond within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="btn-outline"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="label-field">Your Name *</label>
                        <input
                          {...register('name', { required: 'Name is required' })}
                          type="text"
                          placeholder="Full name"
                          className={`input-field ${errors.name ? 'border-red-400' : ''}`}
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="label-field">Phone Number</label>
                        <input
                          {...register('phone')}
                          type="tel"
                          placeholder="+91 98765 43210"
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label-field">Email Address *</label>
                      <input
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
                        })}
                        type="email"
                        placeholder="your@email.com"
                        className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="label-field">Subject *</label>
                      <input
                        {...register('subject', { required: 'Subject is required' })}
                        type="text"
                        placeholder="What's this about?"
                        className={`input-field ${errors.subject ? 'border-red-400' : ''}`}
                      />
                      {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
                    </div>

                    <div>
                      <label className="label-field">Message *</label>
                      <textarea
                        {...register('message', { required: 'Message is required', minLength: { value: 20, message: 'Message too short' } })}
                        rows={5}
                        placeholder="Tell us how we can help..."
                        className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`}
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-sans p-3">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
