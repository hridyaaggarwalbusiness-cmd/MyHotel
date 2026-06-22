import { useState } from 'react'
import { doc, deleteDoc, addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { ref, deleteObject } from 'firebase/storage'
import { db, storage } from '@/firebase/config'
import { useGallery, type GalleryImage } from '@/hooks/useGallery'
import { uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import toast from 'react-hot-toast'
import {
  Images,
  Trash2,
  Upload,
  Filter,
  ImageIcon,
  X,
} from 'lucide-react'

const CATEGORIES = [
  { id: 'all',       label: 'All'       },
  { id: 'exterior',  label: 'Exterior'  },
  { id: 'rooms',     label: 'Rooms'     },
  { id: 'pool',      label: 'Pool'      },
  { id: 'events',    label: 'Events'    },
  { id: 'amenities', label: 'Amenities' },
]

interface UploadingFile {
  file: File
  preview: string
  progress: number
  category: string
  caption: string
}

function ImageCard({ image, onDelete }: { image: GalleryImage; onDelete: (image: GalleryImage) => void }) {
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!window.confirm('Delete this image from the gallery?')) return
    setDeleting(true)
    try {
      await onDelete(image)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-video">
      <img
        src={image.url}
        alt={image.alt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
        <p className="text-white text-xs font-medium truncate">{image.caption}</p>
        <span className="inline-block text-xs bg-white/20 text-white/90 px-2 py-0.5 rounded-full mt-1 capitalize">
          {image.category}
        </span>
      </div>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="absolute top-2 right-2 bg-red-500/90 hover:bg-red-600 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all disabled:opacity-50"
      >
        {deleting ? (
          <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <Trash2 size={12} />
        )}
      </button>
    </div>
  )
}

export default function Gallery() {
  const { images, loading, error } = useGallery()
  const [filter, setFilter] = useState('all')
  const [uploading, setUploading] = useState<UploadingFile[]>([])
  const [showUpload, setShowUpload] = useState(false)
  const [newCaption, setNewCaption] = useState('')
  const [newCategory, setNewCategory] = useState('exterior')
  const [isDragging, setIsDragging] = useState(false)

  const filtered = filter === 'all' ? images : images.filter((img) => img.category === filter)

  const processFiles = (files: FileList | null) => {
    if (!files) return
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return
      const preview = URL.createObjectURL(file)
      const item: UploadingFile = { file, preview, progress: 0, category: newCategory, caption: file.name.replace(/\.[^.]+$/, '') }
      setUploading((prev) => [...prev, item])
    })
  }

  const startUpload = async (item: UploadingFile) => {
    const filename = `${Date.now()}-${item.file.name.replace(/\s+/g, '-')}`
    const storageRef = ref(storage, `gallery/${filename}`)
    const uploadTask = uploadBytesResumable(storageRef, item.file)

    return new Promise<void>((resolve, reject) => {
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
          setUploading((prev) =>
            prev.map((u) => (u.preview === item.preview ? { ...u, progress: pct } : u))
          )
        },
        () => reject(new Error('Upload failed')),
        async () => {
          try {
            const url = await getDownloadURL(uploadTask.snapshot.ref)
            const maxOrder = images.length > 0 ? Math.max(...images.map((i) => i.order ?? 0)) : 0
            await addDoc(collection(db, 'gallery'), {
              url,
              category: item.category,
              caption: item.caption || filename,
              alt: `GM Resorts ${item.category}`,
              order: maxOrder + 1,
              createdAt: serverTimestamp(),
            })
            URL.revokeObjectURL(item.preview)
            setUploading((prev) => prev.filter((u) => u.preview !== item.preview))
            resolve()
          } catch (err) {
            reject(err)
          }
        }
      )
    })
  }

  const uploadAll = async () => {
    if (uploading.length === 0) return
    try {
      await Promise.all(uploading.map(startUpload))
      toast.success(`${uploading.length} image${uploading.length !== 1 ? 's' : ''} uploaded`)
      setShowUpload(false)
      setNewCaption('')
    } catch {
      toast.error('Some uploads failed')
    }
  }

  const removeQueued = (preview: string) => {
    setUploading((prev) => {
      const item = prev.find((u) => u.preview === preview)
      if (item) URL.revokeObjectURL(item.preview)
      return prev.filter((u) => u.preview !== preview)
    })
  }

  const handleDelete = async (image: GalleryImage) => {
    try {
      await deleteDoc(doc(db, 'gallery', image.id))
      // Try to delete from Storage (may fail for external URLs — that's fine)
      try {
        const storageRef = ref(storage, image.url)
        await deleteObject(storageRef)
      } catch {
        // External URL — no storage object to delete
      }
      toast.success('Image deleted')
    } catch {
      toast.error('Failed to delete image')
    }
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-600 font-medium">Failed to load gallery</p>
        <p className="text-red-500 text-sm mt-1">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          <Filter size={14} className="text-gray-400 flex-shrink-0" />
          {CATEGORIES.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors
                ${filter === id
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}
            >
              {label}
              {id !== 'all' && (
                <span className="ml-1 text-gray-400">
                  ({images.filter((i) => i.category === id).length})
                </span>
              )}
              {id === 'all' && <span className="ml-1 text-gray-400">({images.length})</span>}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowUpload((s) => !s)}
          className="ml-auto flex items-center gap-2 bg-gold-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gold-600 transition-colors flex-shrink-0"
        >
          <Upload size={15} />
          Upload Images
        </button>
      </div>

      {/* Upload panel */}
      {showUpload && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
          <h3 className="font-semibold text-gray-900">Upload New Images</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map(({ id, label }) => (
                  <option key={id} value={id}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Caption (optional)</label>
              <input
                value={newCaption}
                onChange={(e) => setNewCaption(e.target.value)}
                placeholder="e.g. Resort Pool Area"
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>

          {/* Drop zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); processFiles(e.dataTransfer.files) }}
            onClick={() => document.getElementById('gallery-file-input')?.click()}
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors
              ${isDragging ? 'border-gold-400 bg-gold-50' : 'border-gray-300 hover:border-gold-400 hover:bg-gray-50'}`}
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
              {isDragging ? <ImageIcon size={22} className="text-gold-500" /> : <Upload size={22} className="text-gray-400" />}
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700">
                {isDragging ? 'Drop images here' : 'Drag & drop images or click to select'}
              </p>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG, WebP — multiple files supported</p>
            </div>
            <input
              id="gallery-file-input"
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => { processFiles(e.target.files); e.target.value = '' }}
              className="hidden"
            />
          </div>

          {/* Queued files */}
          {uploading.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-600">{uploading.length} file{uploading.length !== 1 ? 's' : ''} queued</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {uploading.map((item) => (
                  <div key={item.preview} className="relative rounded-lg overflow-hidden bg-gray-100 aspect-video">
                    <img src={item.preview} alt="" className="w-full h-full object-cover" />
                    {item.progress > 0 && (
                      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-1">
                        <div className="w-3/4 bg-white/20 rounded-full h-1.5">
                          <div
                            className="bg-gold-400 h-1.5 rounded-full transition-all"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                        <span className="text-white text-xs">{item.progress}%</span>
                      </div>
                    )}
                    {item.progress === 0 && (
                      <button
                        onClick={() => removeQueued(item.preview)}
                        className="absolute top-1 right-1 bg-white/90 text-gray-700 rounded-full p-0.5 hover:bg-white"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={uploadAll}
                  className="flex items-center gap-2 bg-gold-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gold-600 transition-colors"
                >
                  <Upload size={15} />
                  Upload All ({uploading.length})
                </button>
                <button
                  onClick={() => { uploading.forEach((u) => URL.revokeObjectURL(u.preview)); setUploading([]) }}
                  className="text-sm text-gray-500 px-3 py-2 rounded-lg hover:text-gray-700 transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Gallery grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-video bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <Images size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No images in this category</p>
          <p className="text-gray-400 text-sm mt-1">Upload some images to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((image) => (
            <ImageCard key={image.id} image={image} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
