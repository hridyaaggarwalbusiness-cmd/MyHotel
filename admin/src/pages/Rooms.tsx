import { useState } from 'react'
import { doc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { useRooms, type Room } from '@/hooks/useRooms'
import { useForm } from 'react-hook-form'
import ImageUploader from '@/components/ImageUploader'
import toast from 'react-hot-toast'
import {
  BedDouble,
  Users,
  Maximize,
  IndianRupee,
  Save,
  Trash2,
  Plus,
  ChevronDown,
  ChevronUp,
  Star,
} from 'lucide-react'

interface RoomEditForm {
  name: string
  description: string
  pricePerNight: number
  bedType: string
  size: string
  maxOccupancy: number
  popular: boolean
  newAmenity: string
  newHighlight: string
}

function RoomCard({ room }: { room: Room }) {
  const [expanded, setExpanded] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'details' | 'images' | 'amenities'>('details')

  const { register, handleSubmit, formState: { isDirty }, reset } = useForm<RoomEditForm>({
    defaultValues: {
      name: room.name,
      description: room.description,
      pricePerNight: room.pricePerNight,
      bedType: room.bedType,
      size: room.size,
      maxOccupancy: room.maxOccupancy,
      popular: room.popular ?? false,
      newAmenity: '',
      newHighlight: '',
    },
  })

  const saveDetails = async (data: RoomEditForm) => {
    setSaving(true)
    try {
      await updateDoc(doc(db, 'rooms', room.id), {
        name: data.name,
        description: data.description,
        pricePerNight: Number(data.pricePerNight),
        bedType: data.bedType,
        size: data.size,
        maxOccupancy: Number(data.maxOccupancy),
        popular: data.popular,
      })
      toast.success('Room details saved')
      reset(data)
    } catch {
      toast.error('Failed to save room details')
    } finally {
      setSaving(false)
    }
  }

  const updateMainImage = async (url: string) => {
    try {
      await updateDoc(doc(db, 'rooms', room.id), { image: url, images: arrayUnion(url) })
      toast.success('Main image updated')
    } catch {
      toast.error('Failed to update image')
    }
  }

  const addGalleryImage = async (url: string) => {
    try {
      await updateDoc(doc(db, 'rooms', room.id), { images: arrayUnion(url) })
      toast.success('Image added to gallery')
    } catch {
      toast.error('Failed to add image')
    }
  }

  const removeGalleryImage = async (url: string) => {
    try {
      await updateDoc(doc(db, 'rooms', room.id), { images: arrayRemove(url) })
      toast.success('Image removed')
    } catch {
      toast.error('Failed to remove image')
    }
  }

  const addAmenity = async (data: RoomEditForm) => {
    if (!data.newAmenity.trim()) return
    setSaving(true)
    try {
      await updateDoc(doc(db, 'rooms', room.id), { amenities: arrayUnion(data.newAmenity.trim()) })
      toast.success('Amenity added')
      reset({ ...data, newAmenity: '' })
    } catch {
      toast.error('Failed to add amenity')
    } finally {
      setSaving(false)
    }
  }

  const removeAmenity = async (amenity: string) => {
    try {
      await updateDoc(doc(db, 'rooms', room.id), { amenities: arrayRemove(amenity) })
      toast.success('Amenity removed')
    } catch {
      toast.error('Failed to remove amenity')
    }
  }

  const addHighlight = async (data: RoomEditForm) => {
    if (!data.newHighlight.trim()) return
    setSaving(true)
    try {
      await updateDoc(doc(db, 'rooms', room.id), { highlights: arrayUnion(data.newHighlight.trim()) })
      toast.success('Highlight added')
      reset({ ...data, newHighlight: '' })
    } catch {
      toast.error('Failed to add highlight')
    } finally {
      setSaving(false)
    }
  }

  const removeHighlight = async (highlight: string) => {
    try {
      await updateDoc(doc(db, 'rooms', room.id), { highlights: arrayRemove(highlight) })
      toast.success('Highlight removed')
    } catch {
      toast.error('Failed to remove highlight')
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center gap-4 p-4 sm:p-5 hover:bg-gray-50 transition-colors text-left"
      >
        <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
          <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-gray-900">{room.name}</p>
            {room.popular && (
              <span className="text-xs bg-gold-100 text-gold-700 border border-gold-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Star size={10} fill="currentColor" /> Popular
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
            <span className="flex items-center gap-1"><IndianRupee size={11} />₹{room.pricePerNight.toLocaleString('en-IN')}/night</span>
            <span className="flex items-center gap-1"><Users size={11} />{room.maxOccupancy} guests</span>
            <span className="flex items-center gap-1"><Maximize size={11} />{room.size}</span>
          </div>
        </div>
        {expanded ? <ChevronUp size={18} className="text-gray-400 flex-shrink-0" /> : <ChevronDown size={18} className="text-gray-400 flex-shrink-0" />}
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-gray-100">
          {/* Tabs */}
          <div className="flex border-b border-gray-100 bg-gray-50">
            {(['details', 'images', 'amenities'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px
                  ${activeTab === tab
                    ? 'text-gold-600 border-gold-500 bg-white'
                    : 'text-gray-500 border-transparent hover:text-gray-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-5">
            {/* Details tab */}
            {activeTab === 'details' && (
              <form onSubmit={handleSubmit(saveDetails)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Room Name</label>
                    <input
                      {...register('name', { required: true })}
                      className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Price per Night (₹)</label>
                    <div className="relative">
                      <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        {...register('pricePerNight', { required: true, min: 0 })}
                        type="number"
                        className="w-full text-sm border border-gray-200 rounded-lg pl-8 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Bed Type</label>
                    <input
                      {...register('bedType')}
                      className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Room Size</label>
                    <div className="relative">
                      <Maximize size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        {...register('size')}
                        className="w-full text-sm border border-gray-200 rounded-lg pl-8 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Max Occupancy</label>
                    <div className="relative">
                      <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        {...register('maxOccupancy', { required: true, min: 1 })}
                        type="number"
                        className="w-full text-sm border border-gray-200 rounded-lg pl-8 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-5">
                    <input
                      {...register('popular')}
                      type="checkbox"
                      id={`popular-${room.id}`}
                      className="w-4 h-4 accent-gold-500"
                    />
                    <label htmlFor={`popular-${room.id}`} className="text-sm text-gray-700">Mark as Popular</label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
                  <textarea
                    {...register('description', { required: true })}
                    rows={4}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving || !isDirty}
                  className="flex items-center gap-2 bg-navy-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Save size={15} />
                  {saving ? 'Saving…' : 'Save Details'}
                </button>
              </form>
            )}

            {/* Images tab */}
            {activeTab === 'images' && (
              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Main Image</h4>
                  <div className="flex gap-3 items-start">
                    <div className="w-32 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <img src={room.image} alt="Main" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <ImageUploader
                        storagePath={`rooms/${room.id}`}
                        onUploadComplete={updateMainImage}
                        label="Replace main image"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Gallery Images ({room.images.length})</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
                    {room.images.map((url, idx) => (
                      <div key={`${url}-${idx}`} className="relative group rounded-lg overflow-hidden bg-gray-100 aspect-video">
                        <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                          <button
                            onClick={() => removeGalleryImage(url)}
                            className="opacity-0 group-hover:opacity-100 bg-red-500 text-white p-1.5 rounded-full transition-opacity hover:bg-red-600"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <ImageUploader
                    storagePath={`rooms/${room.id}/gallery`}
                    onUploadComplete={addGalleryImage}
                    label="Add to gallery"
                  />
                </div>
              </div>
            )}

            {/* Amenities tab */}
            {activeTab === 'amenities' && (
              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Amenities</h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {room.amenities.map((amenity) => (
                      <span key={amenity} className="flex items-center gap-1.5 text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full">
                        {amenity}
                        <button
                          onClick={() => removeAmenity(amenity)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                  <form
                    onSubmit={handleSubmit(addAmenity)}
                    className="flex gap-2"
                  >
                    <input
                      {...register('newAmenity')}
                      placeholder="Add amenity…"
                      className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
                    />
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-1 bg-gold-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-gold-600 disabled:opacity-50 transition-colors"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </form>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Highlights</h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {room.highlights.map((highlight) => (
                      <span key={highlight} className="flex items-center gap-1.5 text-xs bg-gold-50 text-gold-700 border border-gold-200 px-3 py-1.5 rounded-full">
                        {highlight}
                        <button
                          onClick={() => removeHighlight(highlight)}
                          className="text-gold-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                  <form
                    onSubmit={handleSubmit(addHighlight)}
                    className="flex gap-2"
                  >
                    <input
                      {...register('newHighlight')}
                      placeholder="Add highlight…"
                      className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
                    />
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-1 bg-gold-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-gold-600 disabled:opacity-50 transition-colors"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Rooms() {
  const { rooms, loading, error } = useRooms()

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-600 font-medium">Failed to load rooms</p>
        <p className="text-red-500 text-sm mt-1">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Manage room details, pricing, images and amenities. Changes reflect on the main site in real-time.
      </p>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : rooms.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <BedDouble size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No rooms found</p>
          <p className="text-gray-400 text-sm mt-1">Visit the Dashboard to initialise room data</p>
        </div>
      ) : (
        rooms.map((room) => <RoomCard key={room.id} room={room} />)
      )}
    </div>
  )
}
