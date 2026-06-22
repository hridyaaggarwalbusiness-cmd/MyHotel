import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { doc, setDoc } from 'firebase/firestore'
import toast from 'react-hot-toast'
import { db } from '@/firebase/config'
import { useInquiries } from '@/hooks/useInquiries'
import { useRooms } from '@/hooks/useRooms'
import { useGallery } from '@/hooks/useGallery'
import { seedInitialData } from '@/services/seedService'
import { setupAdminNotifications, sendFCMPush, getFreshFCMToken } from '@/utils/notifications'
import {
  ClipboardList,
  BedDouble,
  Images,
  Clock,
  CheckCircle2,
  XCircle,
  TrendingUp,
  ArrowRight,
  RefreshCw,
  Bell,
} from 'lucide-react'

function formatDate(ts: { seconds: number; nanoseconds: number } | string | undefined): string {
  if (!ts) return '—'
  if (typeof ts === 'string') return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  return new Date(ts.seconds * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

const statusConfig = {
  pending:   { label: 'Pending',   classes: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  confirmed: { label: 'Confirmed', classes: 'bg-green-100  text-green-800  border-green-200'  },
  rejected:  { label: 'Rejected',  classes: 'bg-red-100    text-red-800    border-red-200'    },
}

export default function Dashboard() {
  const { inquiries, loading: inquiriesLoading } = useInquiries()
  const { rooms, loading: roomsLoading } = useRooms()
  const { images, loading: galleryLoading } = useGallery()
  const [seeded, setSeeded] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [testingPush, setTestingPush] = useState(false)

  async function handleTestPush() {
    setTestingPush(true)
    try {
      // 1. Verify Notification API works at all
      if (Notification.permission !== 'granted') {
        toast.error('Notification permission is not granted in this browser.')
        return
      }

      // 2. Check service worker registration
      const regs = await navigator.serviceWorker.getRegistrations()
      const swReg = regs.find(r => r.active?.scriptURL.includes('firebase-messaging-sw'))
      if (!swReg) {
        toast.error('FCM service worker not registered. Try refreshing the page.')
        return
      }

      // 3. Force-delete old subscription and get a brand-new token
      toast('Renewing push subscription…', { duration: 2000 })
      const freshToken = await getFreshFCMToken(true) // true = deleteToken first
      if (!freshToken) {
        toast.error('Could not get FCM token after renewal. Check browser console.')
        return
      }

      // 4. Save the new token to Firestore
      await setDoc(doc(db, 'adminConfig', 'fcm'), { token: freshToken }, { merge: true })
      toast(`New token saved (…${freshToken.slice(-8)})`, { duration: 3000 })

      // 5. Send push to the new token
      await sendFCMPush(freshToken, 'Test Notification', 'FCM pipeline is working!')
      toast.success('Push sent — a notification should appear in a few seconds.')

      // 6. Direct browser notification for comparison
      new Notification('Direct test', { body: 'This is instant. The FCM one takes ~2 sec.', icon: '/favicon.svg' })
    } catch (e) {
      console.error('[FCM] handleTestPush error:', e)
      toast.error('Test failed: ' + String(e))
    } finally {
      setTestingPush(false)
    }
  }

  useEffect(() => {
    setupAdminNotifications().catch(() => {})
  }, [])

  useEffect(() => {
    if (!navigator.serviceWorker) return
    const handler = (e: MessageEvent) => {
      if (e.data?.type === 'FCM_PUSH_RECEIVED') {
        toast('Push event reached service worker!', { duration: 8000, icon: '✅' })
      }
    }
    navigator.serviceWorker.addEventListener('message', handler)
    return () => navigator.serviceWorker.removeEventListener('message', handler)
  }, [])

  useEffect(() => {
    if (!seeded && !roomsLoading) {
      setSeeded(true)
      setSeeding(true)
      seedInitialData()
        .catch(() => { /* silently fail if seeding not needed */ })
        .finally(() => setSeeding(false))
    }
  }, [roomsLoading, seeded])

  const pending   = inquiries.filter((i) => i.status === 'pending').length
  const confirmed = inquiries.filter((i) => i.status === 'confirmed').length
  const rejected  = inquiries.filter((i) => i.status === 'rejected').length
  const recentInquiries = inquiries.slice(0, 5)

  const stats = [
    {
      label: 'Total Inquiries',
      value: inquiries.length,
      icon: ClipboardList,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      link: '/inquiries',
    },
    {
      label: 'Pending',
      value: pending,
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      link: '/inquiries',
    },
    {
      label: 'Confirmed',
      value: confirmed,
      icon: CheckCircle2,
      color: 'text-green-600',
      bg: 'bg-green-50',
      link: '/inquiries',
    },
    {
      label: 'Rejected',
      value: rejected,
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-50',
      link: '/inquiries',
    },
    {
      label: 'Room Types',
      value: rooms.length,
      icon: BedDouble,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      link: '/rooms',
    },
    {
      label: 'Gallery Images',
      value: images.length,
      icon: Images,
      color: 'text-pink-600',
      bg: 'bg-pink-50',
      link: '/gallery',
    },
  ]

  const isLoading = inquiriesLoading || roomsLoading || galleryLoading

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Welcome back</h2>
          <p className="text-gray-500 text-sm mt-0.5">Here's what's happening at GM Resorts today.</p>
        </div>
        <div className="flex items-center gap-3">
          {(seeding || isLoading) && (
            <div className="flex items-center gap-2 text-gold-600 text-sm">
              <RefreshCw size={14} className="animate-spin" />
              <span>{seeding ? 'Initialising data…' : 'Loading…'}</span>
            </div>
          )}
          <button
            onClick={handleTestPush}
            disabled={testingPush}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all disabled:opacity-50"
            title="Send a test FCM push to this device"
          >
            <Bell size={13} className={testingPush ? 'animate-bounce' : ''} />
            {testingPush ? 'Sending…' : 'Test Push'}
          </button>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg, link }) => (
          <Link
            key={label}
            to={link}
            className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all group"
          >
            <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {isLoading ? (
                <span className="inline-block w-8 h-6 bg-gray-100 rounded animate-pulse" />
              ) : value}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </Link>
        ))}
      </div>

      {/* Conversion overview */}
      {!isLoading && inquiries.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-gold-500" />
            <h3 className="font-semibold text-gray-900">Inquiry Overview</h3>
          </div>
          <div className="flex gap-3 items-center">
            {[
              { label: 'Pending', count: pending, total: inquiries.length, color: 'bg-yellow-400' },
              { label: 'Confirmed', count: confirmed, total: inquiries.length, color: 'bg-green-400' },
              { label: 'Rejected', count: rejected, total: inquiries.length, color: 'bg-red-400' },
            ].map(({ label, count, total, color }) => (
              <div key={label} className="flex-1">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>{label}</span>
                  <span>{total > 0 ? Math.round((count / total) * 100) : 0}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${color} rounded-full transition-all duration-500`}
                    style={{ width: total > 0 ? `${(count / total) * 100}%` : '0%' }}
                  />
                </div>
                <p className="text-sm font-semibold text-gray-900 mt-1">{count}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent inquiries */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Recent Inquiries</h3>
          <Link
            to="/inquiries"
            className="text-xs text-gold-600 hover:text-gold-700 font-medium flex items-center gap-1"
          >
            View all <ArrowRight size={12} />
          </Link>
        </div>

        {inquiriesLoading ? (
          <div className="p-6 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-12 bg-gray-100 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : recentInquiries.length === 0 ? (
          <div className="p-10 text-center">
            <ClipboardList size={40} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No inquiries yet</p>
            <p className="text-gray-400 text-xs mt-1">Booking inquiries from the main site will appear here</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {recentInquiries.map((inquiry) => {
              const status = statusConfig[inquiry.status] ?? statusConfig.pending
              return (
                <div key={inquiry.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-900 truncate">{inquiry.fullName}</p>
                      <span className="hidden sm:block text-gray-300">·</span>
                      <p className="hidden sm:block text-xs text-gray-500 truncate">{inquiry.roomCategory}</p>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {inquiry.inquiryNumber} · {formatDate(inquiry.createdAt)}
                    </p>
                  </div>
                  <span className={`flex-shrink-0 text-xs font-medium px-2.5 py-1 rounded-full border ${status.classes}`}>
                    {status.label}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/rooms',     label: 'Manage Rooms',   desc: 'Edit prices & images',    icon: BedDouble,    color: 'text-purple-500' },
          { to: '/gallery',   label: 'Update Gallery', desc: 'Add or remove photos',    icon: Images,       color: 'text-pink-500'   },
          { to: '/hotel-info', label: 'Hotel Settings', desc: 'Update contact & social', icon: TrendingUp,   color: 'text-gold-500'   },
        ].map(({ to, label, desc, icon: Icon, color }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md hover:border-gray-200 transition-all group"
          >
            <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-gray-100 transition-colors">
              <Icon size={20} className={color} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900">{label}</p>
              <p className="text-xs text-gray-500">{desc}</p>
            </div>
            <ArrowRight size={16} className="ml-auto text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  )
}


