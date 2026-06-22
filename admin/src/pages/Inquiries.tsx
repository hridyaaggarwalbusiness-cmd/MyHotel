import { useState } from 'react'
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/firebase/config'
import { useInquiries, type Inquiry } from '@/hooks/useInquiries'
import { sendFCMPush } from '@/utils/notifications'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  Search,
  ChevronDown,
  ChevronUp,
  Users,
  Calendar,
  Phone,
  Mail,
  BedDouble,
  StickyNote,
  CheckCircle2,
  XCircle,
  Clock,
  ClipboardList,
} from 'lucide-react'

type StatusFilter = 'all' | 'pending' | 'confirmed' | 'rejected'

const statusConfig = {
  pending:   { label: 'Pending',   classes: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock        },
  confirmed: { label: 'Confirmed', classes: 'bg-green-100  text-green-800  border-green-200',  icon: CheckCircle2 },
  rejected:  { label: 'Rejected',  classes: 'bg-red-100    text-red-800    border-red-200',    icon: XCircle      },
}

function formatDate(ts: { seconds: number; nanoseconds: number } | string | undefined): string {
  if (!ts) return '—'
  if (typeof ts === 'string') return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  return new Date(ts.seconds * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

interface NotesForm {
  adminNotes: string
}

function InquiryRow({ inquiry }: { inquiry: Inquiry }) {
  const [expanded, setExpanded] = useState(false)
  const [updating, setUpdating] = useState(false)
  const { register, handleSubmit, reset } = useForm<NotesForm>({
    defaultValues: { adminNotes: inquiry.adminNotes ?? '' },
  })

  const updateStatus = async (status: 'confirmed' | 'rejected' | 'pending') => {
    setUpdating(true)
    try {
      await updateDoc(doc(db, 'inquiries', inquiry.id), {
        status,
        updatedAt: serverTimestamp(),
      })
      if (inquiry.fcmToken && status !== 'pending') {
        const title = status === 'confirmed' ? 'Inquiry Confirmed!' : 'Inquiry Update'
        const body = status === 'confirmed'
          ? `Your inquiry ${inquiry.inquiryNumber} has been confirmed. We will contact you shortly.`
          : `Your inquiry ${inquiry.inquiryNumber} could not be accommodated at this time.`
        sendFCMPush(inquiry.fcmToken, title, body).catch(() => {})
      }
      toast.success(`Inquiry marked as ${status}`)
    } catch {
      toast.error('Failed to update status')
    } finally {
      setUpdating(false)
    }
  }

  const saveNotes = async (data: NotesForm) => {
    setUpdating(true)
    try {
      await updateDoc(doc(db, 'inquiries', inquiry.id), {
        adminNotes: data.adminNotes,
        updatedAt: serverTimestamp(),
      })
      toast.success('Notes saved')
      reset({ adminNotes: data.adminNotes })
    } catch {
      toast.error('Failed to save notes')
    } finally {
      setUpdating(false)
    }
  }

  const cfg = statusConfig[inquiry.status] ?? statusConfig.pending
  const StatusIcon = cfg.icon

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      {/* Row header */}
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center gap-3 px-4 py-3.5 bg-white hover:bg-gray-50 transition-colors text-left"
      >
        <div className="min-w-0 flex-1 grid grid-cols-1 sm:grid-cols-4 gap-1 sm:gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{inquiry.fullName}</p>
            <p className="text-xs text-gray-400 truncate">{inquiry.inquiryNumber}</p>
          </div>
          <div className="hidden sm:block min-w-0">
            <p className="text-xs text-gray-500 truncate">{inquiry.roomCategory}</p>
            <p className="text-xs text-gray-400">{inquiry.numberOfGuests} guest{inquiry.numberOfGuests !== 1 ? 's' : ''}</p>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-gray-500">{formatDate(inquiry.checkInDate)} →</p>
            <p className="text-xs text-gray-400">{formatDate(inquiry.checkOutDate)}</p>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-gray-400">{formatDate(inquiry.createdAt)}</p>
          </div>
        </div>
        <span className={`flex-shrink-0 flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${cfg.classes}`}>
          <StatusIcon size={12} />
          <span className="hidden sm:inline">{cfg.label}</span>
        </span>
        {expanded ? (
          <ChevronUp size={16} className="text-gray-400 flex-shrink-0" />
        ) : (
          <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
        )}
      </button>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-gray-100 bg-gray-50 p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-start gap-2.5">
              <Phone size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Mobile</p>
                <p className="text-sm font-medium text-gray-900">{inquiry.mobileNumber}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-900 truncate">{inquiry.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <BedDouble size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Room Type</p>
                <p className="text-sm font-medium text-gray-900">{inquiry.roomCategory}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Check-in</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(inquiry.checkInDate)}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Check-out</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(inquiry.checkOutDate)}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Users size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Guests</p>
                <p className="text-sm font-medium text-gray-900">{inquiry.numberOfGuests}</p>
              </div>
            </div>
          </div>

          {inquiry.specialRequests && (
            <div className="bg-white rounded-lg border border-gray-100 p-3">
              <p className="text-xs text-gray-500 mb-1">Special Requests</p>
              <p className="text-sm text-gray-700">{inquiry.specialRequests}</p>
            </div>
          )}

          {/* Admin notes */}
          <form onSubmit={handleSubmit(saveNotes)} className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
              <StickyNote size={12} />
              Admin Notes
            </label>
            <textarea
              {...register('adminNotes')}
              rows={2}
              placeholder="Add internal notes about this inquiry…"
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-400 resize-none"
            />
            <button
              type="submit"
              disabled={updating}
              className="text-xs bg-gray-900 text-white px-3 py-1.5 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
            >
              Save Notes
            </button>
          </form>

          {/* Status actions */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-gray-500 mr-1">Change status:</span>
            {inquiry.status !== 'confirmed' && (
              <button
                onClick={() => updateStatus('confirmed')}
                disabled={updating}
                className="flex items-center gap-1.5 text-xs bg-green-500 text-white px-3 py-1.5 rounded-lg hover:bg-green-600 disabled:opacity-50 transition-colors"
              >
                <CheckCircle2 size={12} /> Confirm
              </button>
            )}
            {inquiry.status !== 'rejected' && (
              <button
                onClick={() => updateStatus('rejected')}
                disabled={updating}
                className="flex items-center gap-1.5 text-xs bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 disabled:opacity-50 transition-colors"
              >
                <XCircle size={12} /> Reject
              </button>
            )}
            {inquiry.status !== 'pending' && (
              <button
                onClick={() => updateStatus('pending')}
                disabled={updating}
                className="flex items-center gap-1.5 text-xs bg-yellow-500 text-white px-3 py-1.5 rounded-lg hover:bg-yellow-600 disabled:opacity-50 transition-colors"
              >
                <Clock size={12} /> Mark Pending
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Inquiries() {
  const { inquiries, loading, error } = useInquiries()
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [search, setSearch] = useState('')

  const filtered = inquiries
    .filter((i) => filter === 'all' || i.status === filter)
    .filter((i) => {
      if (!search.trim()) return true
      const q = search.toLowerCase()
      return (
        i.fullName.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        i.mobileNumber.includes(q) ||
        i.inquiryNumber?.toLowerCase().includes(q) ||
        i.roomCategory.toLowerCase().includes(q)
      )
    })

  const counts = {
    all:       inquiries.length,
    pending:   inquiries.filter((i) => i.status === 'pending').length,
    confirmed: inquiries.filter((i) => i.status === 'confirmed').length,
    rejected:  inquiries.filter((i) => i.status === 'rejected').length,
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-600 font-medium">Failed to load inquiries</p>
        <p className="text-red-500 text-sm mt-1">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, inquiry number…"
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 bg-white"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-0.5">
          {(['all', 'pending', 'confirmed', 'rejected'] as StatusFilter[]).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`flex-shrink-0 text-xs font-medium px-3 py-2 rounded-lg border transition-colors capitalize
                ${filter === s
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}
            >
              {s === 'all' ? 'All' : s} ({counts[s]})
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <ClipboardList size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No inquiries found</p>
          <p className="text-gray-400 text-sm mt-1">
            {search || filter !== 'all' ? 'Try adjusting your search or filter' : 'Booking inquiries will appear here'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-gray-400 px-1">
            {filtered.length} {filtered.length === 1 ? 'inquiry' : 'inquiries'} {filter !== 'all' ? `(${filter})` : ''}
          </p>
          {filtered.map((inquiry) => (
            <InquiryRow key={inquiry.id} inquiry={inquiry} />
          ))}
        </div>
      )}
    </div>
  )
}
