import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, X } from 'lucide-react'
import { InquiryNotification } from '@/hooks/useInquiryStatus'

interface Props {
  notification: InquiryNotification | null
  onDismiss: () => void
}

export default function InquiryStatusBanner({ notification, onDismiss }: Props) {
  useEffect(() => {
    if (!notification) return
    const t = setTimeout(onDismiss, 8000)
    return () => clearTimeout(t)
  }, [notification, onDismiss])

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          key={notification.type}
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className={`fixed top-4 left-4 right-4 z-[9999] rounded-xl shadow-2xl p-4 flex items-start gap-3 text-white ${
            notification.type === 'confirmed' ? 'bg-green-600' : 'bg-red-600'
          }`}
        >
          {notification.type === 'confirmed'
            ? <CheckCircle className="w-6 h-6 shrink-0 mt-0.5" />
            : <XCircle className="w-6 h-6 shrink-0 mt-0.5" />
          }
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-base leading-tight">{notification.title}</p>
            <p className="text-sm mt-0.5 opacity-90 leading-snug">{notification.body}</p>
          </div>
          <button onClick={onDismiss} className="shrink-0 opacity-80 hover:opacity-100">
            <X className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
