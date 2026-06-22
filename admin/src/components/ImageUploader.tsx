import { useState, useRef, useCallback } from 'react'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { storage } from '@/firebase/config'
import { Upload, X, ImageIcon } from 'lucide-react'
import toast from 'react-hot-toast'

interface ImageUploaderProps {
  storagePath: string
  onUploadComplete: (url: string) => void
  accept?: string
  maxSizeMB?: number
  label?: string
}

export default function ImageUploader({
  storagePath,
  onUploadComplete,
  accept = 'image/*',
  maxSizeMB = 5,
  label = 'Upload Image',
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [progress, setProgress] = useState<number | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const uploadFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file')
        return
      }
      if (file.size > maxSizeMB * 1024 * 1024) {
        toast.error(`File must be smaller than ${maxSizeMB}MB`)
        return
      }

      const objectUrl = URL.createObjectURL(file)
      setPreview(objectUrl)

      const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`
      const storageRef = ref(storage, `${storagePath}/${filename}`)
      const uploadTask = uploadBytesResumable(storageRef, file)

      setProgress(0)

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
          setProgress(pct)
        },
        () => {
          toast.error('Upload failed. Please try again.')
          setProgress(null)
          setPreview(null)
          URL.revokeObjectURL(objectUrl)
        },
        async () => {
          try {
            const url = await getDownloadURL(uploadTask.snapshot.ref)
            onUploadComplete(url)
            toast.success('Image uploaded successfully')
          } catch {
            toast.error('Failed to get download URL')
          } finally {
            setProgress(null)
            URL.revokeObjectURL(objectUrl)
          }
        }
      )
    },
    [storagePath, maxSizeMB, onUploadComplete]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) uploadFile(file)
    },
    [uploadFile]
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) uploadFile(file)
    e.target.value = ''
  }

  const clearPreview = () => {
    setPreview(null)
    setProgress(null)
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      {preview ? (
        <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
          <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
          {progress !== null && (
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-2">
              <div className="w-48 bg-white/20 rounded-full h-2">
                <div
                  className="bg-gold-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-white text-sm font-medium">{progress}%</span>
            </div>
          )}
          {progress === null && (
            <button
              onClick={clearPreview}
              className="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-700 rounded-full p-1 shadow-sm transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors
            ${isDragging
              ? 'border-gold-400 bg-gold-50'
              : 'border-gray-300 hover:border-gold-400 hover:bg-gray-50'
            }`}
        >
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
            {isDragging ? (
              <ImageIcon size={22} className="text-gold-500" />
            ) : (
              <Upload size={22} className="text-gray-400" />
            )}
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-700">
              {isDragging ? 'Drop to upload' : 'Drag & drop or click to upload'}
            </p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG, WebP up to {maxSizeMB}MB</p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleChange}
            className="hidden"
          />
        </div>
      )}
    </div>
  )
}
