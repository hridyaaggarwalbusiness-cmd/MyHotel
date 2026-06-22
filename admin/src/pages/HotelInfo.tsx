import { useEffect, useState } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { useForm, useFieldArray } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  Building2,
  Phone,
  Mail,
  Globe,
  Facebook,
  Instagram,
  Twitter,
  Save,
  Plus,
  Trash2,
  RefreshCw,
} from 'lucide-react'

interface HotelInfoForm {
  name: string
  tagline: string
  description: string
  phones: { value: string }[]
  email: string
  website: string
  facebook: string
  instagram: string
  twitter: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  pincode: string
}

export default function HotelInfo() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const { register, handleSubmit, control, reset, formState: { isDirty } } = useForm<HotelInfoForm>({
    defaultValues: {
      name: '',
      tagline: '',
      description: '',
      phones: [{ value: '' }],
      email: '',
      website: '',
      facebook: '',
      instagram: '',
      twitter: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'phones' })

  useEffect(() => {
    const fetchHotelInfo = async () => {
      try {
        const snap = await getDoc(doc(db, 'hotelInfo', 'main'))
        if (snap.exists()) {
          const data = snap.data()
          reset({
            name:        data.name ?? '',
            tagline:     data.tagline ?? '',
            description: data.description ?? '',
            phones:      (data.contact?.phone ?? ['']).map((v: string) => ({ value: v })),
            email:       data.contact?.email ?? '',
            website:     data.contact?.website ?? '',
            facebook:    data.social?.facebook ?? '',
            instagram:   data.social?.instagram ?? '',
            twitter:     data.social?.twitter ?? '',
            addressLine1: data.address?.line1 ?? '',
            addressLine2: data.address?.line2 ?? '',
            city:        data.address?.city ?? '',
            state:       data.address?.state ?? '',
            pincode:     data.address?.pincode ?? '',
          })
        }
      } catch {
        toast.error('Failed to load hotel info')
      } finally {
        setLoading(false)
      }
    }
    void fetchHotelInfo()
  }, [reset])

  const onSubmit = async (data: HotelInfoForm) => {
    setSaving(true)
    try {
      await setDoc(doc(db, 'hotelInfo', 'main'), {
        name:        data.name,
        tagline:     data.tagline,
        description: data.description,
        contact: {
          phone:   data.phones.map((p) => p.value).filter(Boolean),
          email:   data.email,
          website: data.website,
        },
        social: {
          facebook:  data.facebook,
          instagram: data.instagram,
          twitter:   data.twitter,
        },
        address: {
          line1:   data.addressLine1,
          line2:   data.addressLine2,
          city:    data.city,
          state:   data.state,
          pincode: data.pincode,
          country: 'India',
          full: [data.addressLine1, data.addressLine2, data.city, data.state, data.pincode, 'India']
            .filter(Boolean)
            .join(', '),
        },
      }, { merge: true })
      toast.success('Hotel info saved successfully')
      reset(data)
    } catch {
      toast.error('Failed to save hotel info')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex items-center gap-3 text-gold-600">
          <RefreshCw size={18} className="animate-spin" />
          <span className="text-sm">Loading hotel info…</span>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">
      {/* General */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Building2 size={18} className="text-gold-500" />
          <h3 className="font-semibold text-gray-900">General Information</h3>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">Hotel Name</label>
          <input
            {...register('name', { required: true })}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">Tagline</label>
          <input
            {...register('tagline')}
            placeholder="e.g. Luxury Redefined in the Heart of Hanumangarh"
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
          <textarea
            {...register('description')}
            rows={4}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400 resize-none"
          />
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Phone size={18} className="text-gold-500" />
          <h3 className="font-semibold text-gray-900">Contact Details</h3>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-2">Phone Numbers</label>
          <div className="space-y-2">
            {fields.map((field, idx) => (
              <div key={field.id} className="flex gap-2">
                <div className="relative flex-1">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    {...register(`phones.${idx}.value`)}
                    placeholder="+91-XXXXX-XXXXX"
                    className="w-full text-sm border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
                  />
                </div>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(idx)}
                    className="text-gray-400 hover:text-red-500 transition-colors px-2"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => append({ value: '' })}
            className="mt-2 flex items-center gap-1.5 text-xs text-gold-600 hover:text-gold-700 font-medium"
          >
            <Plus size={13} /> Add phone number
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Email</label>
            <div className="relative">
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                {...register('email')}
                type="email"
                placeholder="info@gmresorts.com"
                className="w-full text-sm border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Website</label>
            <div className="relative">
              <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                {...register('website')}
                type="url"
                placeholder="https://gmresorts.com"
                className="w-full text-sm border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Globe size={18} className="text-gold-500" />
          <h3 className="font-semibold text-gray-900">Social Media</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Facebook</label>
            <div className="relative">
              <Facebook size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                {...register('facebook')}
                type="url"
                placeholder="https://facebook.com/…"
                className="w-full text-sm border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Instagram</label>
            <div className="relative">
              <Instagram size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                {...register('instagram')}
                type="url"
                placeholder="https://instagram.com/…"
                className="w-full text-sm border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Twitter / X</label>
            <div className="relative">
              <Twitter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                {...register('twitter')}
                type="url"
                placeholder="https://twitter.com/…"
                className="w-full text-sm border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Address */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Building2 size={18} className="text-gold-500" />
          <h3 className="font-semibold text-gray-900">Address</h3>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Address Line 1</label>
            <input
              {...register('addressLine1')}
              placeholder="Street / Road"
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Address Line 2</label>
            <input
              {...register('addressLine2')}
              placeholder="Area / Locality"
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">City</label>
              <input
                {...register('city')}
                placeholder="Hanumangarh"
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">State</label>
              <input
                {...register('state')}
                placeholder="Rajasthan"
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Pincode</label>
              <input
                {...register('pincode')}
                placeholder="335512"
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Save button */}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving || !isDirty}
          className="flex items-center gap-2 bg-navy-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-navy-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Save size={16} />
          {saving ? 'Saving…' : 'Save Hotel Info'}
        </button>
        {isDirty && (
          <p className="text-xs text-amber-600">You have unsaved changes</p>
        )}
      </div>
    </form>
  )
}
