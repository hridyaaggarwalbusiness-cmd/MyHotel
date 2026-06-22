import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { useInquiry } from '@/hooks/useInquiry'
import { InquiryFormData } from '@/services/inquiryService'
import { ROOM_CATEGORY_OPTIONS, HOTEL_INFO } from '@/data/hotelData'
import PageHero from '@/components/ui/PageHero'
import { CheckCircle, Calendar, Users, Phone, Mail, User, Bed, MessageSquare, ArrowRight, Copy } from 'lucide-react'
import { getTodayString, getTomorrowString } from '@/utils/helpers'
import { useState } from 'react'

export default function CheckAvailability() {
  const [searchParams] = useSearchParams()
  const preSelectedRoom = searchParams.get('room') || ''
  const [copied, setCopied] = useState(false)

  const { isSubmitting, isSuccess, error, inquiryNumber, submitInquiry, reset } = useInquiry()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<InquiryFormData>({
    defaultValues: {
      checkInDate: getTodayString(),
      checkOutDate: getTomorrowString(),
      numberOfGuests: 2,
      roomCategory: preSelectedRoom,
    },
  })

  const checkIn = watch('checkInDate')

  useEffect(() => {
    if (preSelectedRoom) setValue('roomCategory', preSelectedRoom)
  }, [preSelectedRoom, setValue])

  const copyInquiryNumber = () => {
    if (inquiryNumber) {
      navigator.clipboard.writeText(inquiryNumber)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const onSubmit = async (data: InquiryFormData) => {
    await submitInquiry(data)
  }

  return (
    <>
      <Helmet>
        <title>Check Availability | GM Resorts Hanumangarh</title>
        <meta name="description" content="Check room availability at GM Resorts, Hanumangarh. Submit an inquiry for your stay and our team will confirm within 24 hours." />
      </Helmet>

      <PageHero
        title="Check Availability"
        subtitle="Submit your inquiry and our team will confirm your booking within 24 hours"
        imageUrl="https://static.airpaz.com/cdn-cgi/image/w=900,h=650,f=webp/h001/650/NDkxNjg4Mzg3LmpwZw==/az1iYjkwZTUxMGFjYTY0ZjcyYTY1MWM2ZGExMzJkZjBmYTc4MzU5N2UzMmI1MmIxN2EzNjU0ODYyODUxOTgyZWM1Jm89.png?hotelId=4587103"
        editId="site:checkAvailabilityHero"
        breadcrumb="Book a Stay"
      />

      <section className="py-20 bg-hotel-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Sidebar info */}
            <div className="lg:col-span-2">
              <div className="bg-hotel-dark text-white p-8 sticky top-24">
                <p className="text-gold-400 text-xs font-sans font-semibold tracking-widest uppercase mb-4">
                  Inquiry Process
                </p>
                <h2 className="text-2xl font-display mb-6">How It Works</h2>
                <div className="w-10 h-px bg-gold-500 mb-8" />

                <div className="space-y-6">
                  {[
                    { step: '01', title: 'Submit Inquiry', desc: 'Fill in your stay details and preferences.' },
                    { step: '02', title: 'We Verify', desc: 'Our team checks availability and confirms within 24 hours.' },
                    { step: '03', title: 'Confirmation', desc: 'You receive a confirmation call or email with booking details.' },
                    { step: '04', title: 'Enjoy Your Stay', desc: 'Arrive at the hotel and experience our warm hospitality.' },
                  ].map(({ step, title, desc }) => (
                    <div key={step} className="flex gap-4">
                      <div className="w-8 h-8 bg-gold-500/20 border border-gold-500/30 flex items-center justify-center text-gold-400 text-xs font-display font-bold shrink-0">
                        {step}
                      </div>
                      <div>
                        <p className="text-sm font-sans font-semibold text-white">{title}</p>
                        <p className="text-xs text-white/60 font-sans mt-0.5">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="text-xs text-white/50 font-sans mb-3">Need immediate assistance?</p>
                  <a
                    href={`tel:${HOTEL_INFO.contact.phone[0]}`}
                    className="flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors"
                  >
                    <Phone size={14} />
                    <span className="text-sm font-sans">{HOTEL_INFO.contact.phone[0]}</span>
                  </a>
                  <a
                    href={`mailto:${HOTEL_INFO.contact.email}`}
                    className="flex items-center gap-2 text-white/60 hover:text-gold-400 transition-colors mt-2"
                  >
                    <Mail size={14} />
                    <span className="text-sm font-sans">{HOTEL_INFO.contact.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {isSuccess && inquiryNumber ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-white border border-gray-100 p-10 text-center"
                  >
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={40} className="text-green-500" />
                    </div>
                    <h3 className="text-3xl font-display text-hotel-dark mb-2">Inquiry Received!</h3>
                    <p className="text-gray-500 font-sans text-sm mb-6">
                      Thank you for your inquiry. Our team will contact you within 24 hours to confirm availability.
                    </p>

                    {/* Inquiry number */}
                    <div className="bg-gold-50 border border-gold-200 p-5 mb-6">
                      <p className="text-xs font-sans font-semibold tracking-widest uppercase text-gray-500 mb-2">
                        Your Inquiry Reference
                      </p>
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-2xl font-display text-gold-600">{inquiryNumber}</span>
                        <button
                          onClick={copyInquiryNumber}
                          className="p-2 text-gray-400 hover:text-gold-500 transition-colors"
                          aria-label="Copy inquiry number"
                        >
                          <Copy size={16} />
                        </button>
                      </div>
                      {copied && <p className="text-xs text-green-600 font-sans mt-1">Copied!</p>}
                      <p className="text-xs text-gray-500 font-sans mt-2">
                        Save this reference for future communication
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 mb-8 text-left">
                      <p className="text-xs font-sans text-gray-600">
                        <strong>Status:</strong> <span className="text-yellow-600 font-semibold">Pending Review</span>
                      </p>
                      <p className="text-xs font-sans text-gray-500 mt-1">
                        We'll call you or email you within 24 hours with confirmation.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button onClick={reset} className="btn-outline">
                        New Inquiry
                      </button>
                      <a href={`tel:${HOTEL_INFO.contact.phone[0]}`} className="btn-primary gap-2">
                        <Phone size={14} />
                        Call for Faster Confirmation
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-white border border-gray-100 shadow-sm"
                  >
                    <div className="p-6 border-b border-gray-100">
                      <h3 className="text-2xl font-display text-hotel-dark">Room Inquiry Form</h3>
                      <p className="text-sm text-gray-500 font-sans mt-1">
                        All fields marked * are required
                      </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
                      {/* Personal Info */}
                      <div>
                        <p className="text-xs font-sans font-semibold tracking-widest uppercase text-gold-500 mb-4 flex items-center gap-2">
                          <User size={12} /> Personal Information
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="label-field">Full Name *</label>
                            <input
                              {...register('fullName', { required: 'Full name is required' })}
                              type="text"
                              placeholder="Your full name"
                              className={`input-field ${errors.fullName ? 'border-red-400' : ''}`}
                            />
                            {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>}
                          </div>
                          <div>
                            <label className="label-field">Mobile Number *</label>
                            <input
                              {...register('mobileNumber', {
                                required: 'Mobile number is required',
                                pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit Indian mobile number' },
                              })}
                              type="tel"
                              placeholder="10-digit mobile number"
                              className={`input-field ${errors.mobileNumber ? 'border-red-400' : ''}`}
                            />
                            {errors.mobileNumber && <p className="mt-1 text-xs text-red-500">{errors.mobileNumber.message}</p>}
                          </div>
                          <div className="sm:col-span-2">
                            <label className="label-field">Email Address *</label>
                            <input
                              {...register('email', {
                                required: 'Email is required',
                                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                              })}
                              type="email"
                              placeholder="your@email.com"
                              className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                          </div>
                        </div>
                      </div>

                      {/* Stay Details */}
                      <div className="border-t border-gray-100 pt-5">
                        <p className="text-xs font-sans font-semibold tracking-widest uppercase text-gold-500 mb-4 flex items-center gap-2">
                          <Calendar size={12} /> Stay Details
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="label-field">Check-in Date *</label>
                            <input
                              {...register('checkInDate', { required: 'Check-in date is required' })}
                              type="date"
                              min={getTodayString()}
                              className={`input-field ${errors.checkInDate ? 'border-red-400' : ''}`}
                            />
                            {errors.checkInDate && <p className="mt-1 text-xs text-red-500">{errors.checkInDate.message}</p>}
                          </div>
                          <div>
                            <label className="label-field">Check-out Date *</label>
                            <input
                              {...register('checkOutDate', {
                                required: 'Check-out date is required',
                                validate: (val) => val > checkIn || 'Check-out must be after check-in',
                              })}
                              type="date"
                              min={checkIn || getTomorrowString()}
                              className={`input-field ${errors.checkOutDate ? 'border-red-400' : ''}`}
                            />
                            {errors.checkOutDate && <p className="mt-1 text-xs text-red-500">{errors.checkOutDate.message}</p>}
                          </div>
                          <div>
                            <label className="label-field">Number of Guests *</label>
                            <div className="relative">
                              <Users size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                              <select
                                {...register('numberOfGuests', { required: 'Select number of guests' })}
                                className={`input-field pl-9 appearance-none ${errors.numberOfGuests ? 'border-red-400' : ''}`}
                              >
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                  <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="label-field">Room Category *</label>
                            <div className="relative">
                              <Bed size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                              <select
                                {...register('roomCategory', { required: 'Please select a room category' })}
                                className={`input-field pl-9 appearance-none ${errors.roomCategory ? 'border-red-400' : ''}`}
                              >
                                <option value="">-- Select Room Type --</option>
                                {ROOM_CATEGORY_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                              </select>
                            </div>
                            {errors.roomCategory && <p className="mt-1 text-xs text-red-500">{errors.roomCategory.message}</p>}
                          </div>
                        </div>
                      </div>

                      {/* Special Requests */}
                      <div className="border-t border-gray-100 pt-5">
                        <p className="text-xs font-sans font-semibold tracking-widest uppercase text-gold-500 mb-4 flex items-center gap-2">
                          <MessageSquare size={12} /> Special Requests
                        </p>
                        <textarea
                          {...register('specialRequests')}
                          rows={4}
                          placeholder="Any special requirements, dietary needs, early check-in request, anniversary/birthday celebrations, etc. (Optional)"
                          className="input-field resize-none"
                        />
                      </div>

                      {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-sans p-3">
                          {error}
                        </div>
                      )}

                      <div className="border-t border-gray-100 pt-5">
                        <p className="text-xs text-gray-400 font-sans mb-4">
                          By submitting this form, you agree to our terms. This is an inquiry only — not a confirmed booking. We'll contact you within 24 hours.
                        </p>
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
                              Submitting...
                            </>
                          ) : (
                            <>
                              Submit Inquiry
                              <ArrowRight size={14} />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
