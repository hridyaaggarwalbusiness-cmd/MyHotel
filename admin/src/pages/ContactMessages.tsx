import { useState } from 'react'
import { useContactMessages, type ContactMessage } from '@/hooks/useContactMessages'
import { Search, MessageSquare, Mail, Phone, ChevronDown, ChevronUp, Calendar } from 'lucide-react'

function formatDate(ts: { seconds: number; nanoseconds: number } | string | undefined): string {
  if (!ts) return '—'
  if (typeof ts === 'string') return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  return new Date(ts.seconds * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function MessageCard({ message }: { message: ContactMessage }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center gap-3 px-4 py-3.5 bg-white hover:bg-gray-50 transition-colors text-left"
      >
        <div className="w-9 h-9 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
          <span className="text-gold-700 text-sm font-bold">
            {message.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="min-w-0 flex-1 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{message.name}</p>
            <p className="text-xs text-gray-400 truncate">{message.email}</p>
          </div>
          <div className="hidden sm:block min-w-0 sm:col-span-2">
            <p className="text-sm text-gray-700 truncate">{message.subject}</p>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <Calendar size={11} />
              {formatDate(message.createdAt)}
            </p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp size={16} className="text-gray-400 flex-shrink-0" />
        ) : (
          <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
        )}
      </button>

      {expanded && (
        <div className="border-t border-gray-100 bg-gray-50 p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-gray-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <a href={`mailto:${message.email}`} className="text-sm font-medium text-gold-600 hover:underline">
                  {message.email}
                </a>
              </div>
            </div>
            {message.phone && (
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <a href={`tel:${message.phone}`} className="text-sm font-medium text-gray-900">
                    {message.phone}
                  </a>
                </div>
              </div>
            )}
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-1.5 font-medium">Subject</p>
            <p className="text-sm font-medium text-gray-900">{message.subject}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-1.5 font-medium">Message</p>
            <div className="bg-white rounded-lg border border-gray-100 p-3">
              <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{message.message}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <a
              href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject)}`}
              className="text-xs bg-gold-500 text-white px-3 py-1.5 rounded-lg hover:bg-gold-600 transition-colors"
            >
              Reply via Email
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default function ContactMessages() {
  const { messages, loading, error } = useContactMessages()
  const [search, setSearch] = useState('')

  const filtered = messages.filter((m) => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q) ||
      m.message.toLowerCase().includes(q)
    )
  })

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-600 font-medium">Failed to load messages</p>
        <p className="text-red-500 text-sm mt-1">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search messages…"
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 bg-white"
        />
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <MessageSquare size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No messages yet</p>
          <p className="text-gray-400 text-sm mt-1">
            {search ? 'No messages match your search' : 'Contact form submissions will appear here'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-gray-400 px-1">{filtered.length} {filtered.length === 1 ? 'message' : 'messages'}</p>
          {filtered.map((message) => (
            <MessageCard key={message.id} message={message} />
          ))}
        </div>
      )}
    </div>
  )
}
