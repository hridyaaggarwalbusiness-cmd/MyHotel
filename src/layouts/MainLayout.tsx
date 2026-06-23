import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState, useCallback } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import EditModeOverlay from '@/components/EditModeOverlay'
import InquiryStatusBanner from '@/components/InquiryStatusBanner'
import { useInquiryStatus, InquiryNotification, clearStoredNotification } from '@/hooks/useInquiryStatus'

export default function MainLayout() {
  const statusNotification = useInquiryStatus()
  const [banner, setBanner] = useState<InquiryNotification | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (statusNotification) setBanner(statusNotification)
  }, [statusNotification])

  const dismiss = useCallback(() => {
    setBanner(null)
    clearStoredNotification()
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <EditModeOverlay />
      <InquiryStatusBanner notification={banner} onDismiss={dismiss} />
    </div>
  )
}
