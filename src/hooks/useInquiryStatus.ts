import { useState, useEffect } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { getMessaging, getToken, onMessage } from 'firebase/messaging'
import { app, db } from '@/firebase/config'

const VAPID_KEY = import.meta.env.VITE_FCM_VAPID_KEY as string | undefined

const INQUIRY_KEY      = 'gmr_pending_inquiry_id'
const NOTIFICATION_KEY = 'gmr_pending_notification'

export function saveInquiryId(id: string): void {
  try { localStorage.setItem(INQUIRY_KEY, id) } catch {}
}

export function clearStoredNotification(): void {
  try { localStorage.removeItem(NOTIFICATION_KEY) } catch {}
}

export interface InquiryNotification {
  title: string
  body: string
  type: 'confirmed' | 'rejected'
}

function playNotificationSound(): void {
  try {
    const ctx = new AudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.frequency.value = 587
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.6)
    setTimeout(() => ctx.close(), 1000)
  } catch {}
}

async function showOsNotification(title: string, body: string): Promise<void> {
  if (Notification.permission !== 'granted') return
  if ('serviceWorker' in navigator) {
    const reg = await navigator.serviceWorker.ready.catch(() => null)
    if (reg) {
      reg.showNotification(title, {
        body,
        icon: '/favicon.svg',
        vibrate: [200, 100, 200],
        requireInteraction: true,
      } as NotificationOptions)
      return
    }
  }
  new Notification(title, { body, icon: '/favicon.svg' })
}

function storeNotification(n: InquiryNotification): void {
  try { localStorage.setItem(NOTIFICATION_KEY, JSON.stringify(n)) } catch {}
}

function loadStoredNotification(): InquiryNotification | null {
  try {
    const raw = localStorage.getItem(NOTIFICATION_KEY)
    return raw ? (JSON.parse(raw) as InquiryNotification) : null
  } catch { return null }
}

// Read notification data passed via URL params (from notificationclick in SW)
function loadFromUrlParams(): InquiryNotification | null {
  try {
    const params = new URLSearchParams(window.location.search)
    const type  = params.get('gmr_type') as 'confirmed' | 'rejected' | null
    const title = params.get('gmr_title')
    const body  = params.get('gmr_body')
    if (type && title && body) {
      const url = new URL(window.location.href)
      url.searchParams.delete('gmr_type')
      url.searchParams.delete('gmr_title')
      url.searchParams.delete('gmr_body')
      window.history.replaceState({}, '', url.toString())
      return { type, title, body }
    }
  } catch {}
  return null
}

export function useInquiryStatus(): InquiryNotification | null {
  const [notification, setNotification] = useState<InquiryNotification | null>(
    () => loadFromUrlParams() || loadStoredNotification()
  )

  // FCM foreground handler — page is open and visible.
  // Must call getToken() first to establish the FCM connection so onMessage fires.
  useEffect(() => {
    if (!('serviceWorker' in navigator) || !VAPID_KEY) return
    let unsub: (() => void) | undefined
    const setup = async () => {
      try {
        const messaging = getMessaging(app)
        const swReg = await navigator.serviceWorker.register('/firebase-messaging-sw.js').catch(() => null)
        if (swReg && Notification.permission === 'granted') {
          await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg }).catch(() => {})
        }
        unsub = onMessage(messaging, (payload) => {
          const title = payload.data?.['title'] ?? payload.notification?.title ?? 'GM Resorts'
          const body  = payload.data?.['body']  ?? payload.notification?.body  ?? ''
          const type: 'confirmed' | 'rejected' =
            title.toLowerCase().includes('confirm') ? 'confirmed' : 'rejected'
          const n: InquiryNotification = { title, body, type }
          playNotificationSound()
          showOsNotification(title, body)
          storeNotification(n)
          setNotification(n)
        })
      } catch {}
    }
    setup()
    return () => { unsub?.() }
  }, [])

  // SW postMessage handler — covers background tab and notificationclick tap
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    const handler = (e: MessageEvent) => {
      if (e.data?.type !== 'INQUIRY_NOTIFICATION') return
      const n: InquiryNotification = {
        title: e.data.title,
        body: e.data.body,
        type: e.data.notificationType,
      }
      storeNotification(n)
      setNotification(n)
    }
    navigator.serviceWorker.addEventListener('message', handler)
    return () => navigator.serviceWorker.removeEventListener('message', handler)
  }, [])

  // visibilitychange — when user returns to tab without tapping the notification.
  // Mobile suspends tab JS so the SW postMessage above gets dropped on backgrounding;
  // this recovers by reading the still-pending OS notification directly from the SW.
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return

    const checkPending = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const reg = await navigator.serviceWorker.ready
        const pending = await reg.getNotifications()
        const inquiry = pending.find(n => n.data?.notificationType)
        if (!inquiry) return
        const iType = (inquiry.data?.notificationType as string) ||
          (inquiry.title?.toLowerCase().includes('confirm') ? 'confirmed' : 'rejected')
        const n: InquiryNotification = {
          title: inquiry.data?.title || inquiry.title || 'GM Resorts',
          body:  inquiry.data?.body  || inquiry.body  || '',
          type:  iType as 'confirmed' | 'rejected',
        }
        storeNotification(n)
        setNotification(n)
        inquiry.close()
      } catch {}
    }

    document.addEventListener('visibilitychange', checkPending)
    checkPending()
    return () => document.removeEventListener('visibilitychange', checkPending)
  }, [])

  // Firestore real-time listener — covers open-tab case on laptop/desktop
  useEffect(() => {
    let id: string | null = null
    try { id = localStorage.getItem(INQUIRY_KEY) } catch {}
    if (!id) return

    const unsub = onSnapshot(doc(db, 'inquiries', id), (snap) => {
      if (!snap.exists()) return
      const status = snap.data().status as string
      if (status === 'confirmed') {
        const n: InquiryNotification = {
          title: 'Inquiry Confirmed!',
          body: 'Your room inquiry has been confirmed. We will contact you shortly.',
          type: 'confirmed',
        }
        showOsNotification(n.title, n.body)
        storeNotification(n)
        setNotification(n)
        try { localStorage.removeItem(INQUIRY_KEY) } catch {}
      } else if (status === 'rejected') {
        const n: InquiryNotification = {
          title: 'Inquiry Update',
          body: 'Your inquiry could not be accommodated at this time. Please contact us for alternatives.',
          type: 'rejected',
        }
        showOsNotification(n.title, n.body)
        storeNotification(n)
        setNotification(n)
        try { localStorage.removeItem(INQUIRY_KEY) } catch {}
      }
    })
    return unsub
  }, [])

  return notification
}
