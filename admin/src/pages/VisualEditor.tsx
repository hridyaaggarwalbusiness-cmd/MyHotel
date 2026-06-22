import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { doc, setDoc, updateDoc, getDoc, collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { ArrowLeft, RefreshCw, X, Check, Link2, Camera } from 'lucide-react'
import toast from 'react-hot-toast'

const PAGES = [
  { label: 'Home', path: '/' },
  { label: 'Rooms', path: '/rooms' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Check Availability', path: '/check-availability' },
]

const MAIN_SITE = 'https://gm-resorts-hanumangarh.web.app'

interface GalleryItem {
  id: string
  url: string
  caption: string
}

interface EditState {
  editId: string
  currentUrl: string
}

export default function VisualEditor() {
  const [currentPage, setCurrentPage] = useState('/')
  const [editState, setEditState] = useState<EditState | null>(null)
  const [selectedUrl, setSelectedUrl] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [saving, setSaving] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('order', 'asc'))
    const unsub = onSnapshot(q, (snap) => {
      setGallery(
        snap.docs.map((d) => ({
          id: d.id,
          url: d.data().url as string,
          caption: d.data().caption as string,
        }))
      )
    }, () => {})
    return unsub
  }, [])

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === 'GM_EDIT_IMAGE') {
        setEditState({ editId: e.data.editId as string, currentUrl: e.data.currentUrl as string })
        setSelectedUrl('')
        setUrlInput('')
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  const iframeSrc = `${MAIN_SITE}${currentPage}?__gm_edit__=1`

  const handleSave = async () => {
    if (!editState) return
    const url = urlInput.trim() || selectedUrl
    if (!url) {
      toast.error('Select an image or enter a URL')
      return
    }

    setSaving(true)
    try {
      const { editId } = editState
      if (editId.startsWith('site:')) {
        const field = editId.slice(5)
        await setDoc(doc(db, 'siteImages', 'main'), { [field]: url }, { merge: true })
      } else if (editId.startsWith('room:')) {
        const parts = editId.split(':')
        const roomId = parts[1]
        const index = parseInt(parts[2])
        const roomSnap = await getDoc(doc(db, 'rooms', roomId))
        const images: string[] = [...((roomSnap.data()?.images as string[]) || [])]
        images[index] = url
        await updateDoc(doc(db, 'rooms', roomId), {
          images,
          ...(index === 0 ? { image: url } : {}),
        })
      } else if (editId.startsWith('gallery:')) {
        const docId = editId.slice(8)
        await updateDoc(doc(db, 'gallery', docId), { url })
      }
      toast.success('Image updated! Changes are now live.')
      setEditState(null)
    } catch (err) {
      toast.error('Failed to update image')
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const reload = () => {
    if (iframeRef.current) {
      const src = iframeRef.current.src
      iframeRef.current.src = ''
      setTimeout(() => {
        if (iframeRef.current) iframeRef.current.src = src
      }, 50)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-900">
      {/* Top bar */}
      <header className="bg-navy-900 border-b border-navy-800 px-4 py-3 flex items-center gap-3 flex-shrink-0">
        <Link
          to="/"
          className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors shrink-0"
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">Admin</span>
        </Link>
        <div className="h-4 w-px bg-navy-700 hidden sm:block" />
        <div className="flex items-center gap-2 shrink-0">
          <Camera size={16} className="text-gold-400" />
          <span className="text-white font-semibold text-sm">Visual Editor</span>
        </div>
        <div className="flex-1" />

        <div className="flex items-center gap-2">
          <span className="text-gray-500 text-xs hidden md:block">Page:</span>
          <select
            value={currentPage}
            onChange={(e) => setCurrentPage(e.target.value)}
            className="bg-navy-800 border border-navy-700 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-gold-500"
          >
            {PAGES.map((p) => (
              <option key={p.path} value={p.path}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={reload}
          className="p-2 text-gray-400 hover:text-white hover:bg-navy-800 rounded-lg transition-colors"
          title="Reload preview"
        >
          <RefreshCw size={15} />
        </button>

        <p className="text-xs text-gray-500 hidden lg:block">
          Click <span className="text-gold-400 font-medium">camera icons</span> on any image to edit
        </p>
      </header>

      {/* iframe container */}
      <div className="flex-1 relative overflow-hidden bg-gray-800">
        <iframe
          ref={iframeRef}
          src={iframeSrc}
          className="w-full h-full border-0"
          title="Site Preview"
        />
      </div>

      {/* Image picker modal */}
      {editState && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Change Image</h2>
                <p className="text-xs text-gray-400 mt-0.5 font-mono">{editState.editId}</p>
              </div>
              <button
                onClick={() => setEditState(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Current image */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Current Image
                </p>
                <img
                  src={editState.currentUrl}
                  alt="Current"
                  className="h-28 w-auto rounded-lg object-cover border border-gray-200"
                />
              </div>

              {/* Gallery thumbnails */}
              {gallery.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Select from Gallery
                  </p>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-52 overflow-y-auto pr-1">
                    {gallery.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedUrl(item.url)
                          setUrlInput('')
                        }}
                        className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                          selectedUrl === item.url
                            ? 'border-gold-500 shadow-md'
                            : 'border-transparent hover:border-gray-300'
                        }`}
                        title={item.caption}
                      >
                        <img
                          src={item.url}
                          alt={item.caption}
                          className="w-full h-full object-cover"
                        />
                        {selectedUrl === item.url && (
                          <div className="absolute inset-0 bg-gold-500/20 flex items-center justify-center">
                            <Check size={16} className="text-gold-600 drop-shadow" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* URL input */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Or Enter Image URL
                </p>
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 focus-within:border-gold-400 transition-colors">
                  <Link2 size={14} className="text-gray-400 shrink-0" />
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value)
                      setSelectedUrl('')
                    }}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400 bg-transparent"
                  />
                </div>
                {urlInput && (
                  <img
                    src={urlInput}
                    alt="Preview"
                    className="mt-2 h-20 rounded-lg object-cover border border-gray-200"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-5 border-t border-gray-100">
              <button
                onClick={() => setEditState(null)}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || (!selectedUrl && !urlInput.trim())}
                className="px-5 py-2.5 bg-gold-500 hover:bg-gold-600 disabled:bg-gray-100 disabled:text-gray-400 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                {saving ? 'Updating...' : 'Update Image'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
