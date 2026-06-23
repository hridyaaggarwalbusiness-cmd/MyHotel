importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js')
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js')

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))

firebase.initializeApp({
  apiKey: 'AIzaSyDlzTOW94NVohQMlboRoS9V7dDkEKwNLOw',
  authDomain: 'gm-resorts-hanumangarh.firebaseapp.com',
  projectId: 'gm-resorts-hanumangarh',
  storageBucket: 'gm-resorts-hanumangarh.appspot.com',
  messagingSenderId: '483275028756',
  appId: '1:483275028756:web:667d5f213771337b57ea01',
})

const messaging = firebase.messaging()

messaging.onBackgroundMessage((payload) => {
  const title = payload.data?.title ?? payload.notification?.title ?? 'GM Resorts'
  const body  = payload.data?.body  ?? payload.notification?.body  ?? ''
  const notificationType = payload.data?.notificationType ||
    (title.toLowerCase().includes('confirm') ? 'confirmed' : 'rejected')

  self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
    clients.forEach(c => c.postMessage({ type: 'INQUIRY_NOTIFICATION', notificationType, title, body }))
  })

  self.registration.showNotification(title || 'GM Resorts', {
    body,
    icon: '/favicon.svg',
    vibrate: [200, 100, 200],
    requireInteraction: true,
    data: { notificationType, title, body },
  })
})

// When user taps the notification, pass data to the page
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const data = event.notification.data || {}
  const notificationType = data.notificationType || (event.notification.title?.toLowerCase().includes('confirm') ? 'confirmed' : 'rejected')
  const title = data.title || event.notification.title || ''
  const body  = data.body  || event.notification.body  || ''
  const msg = { type: 'INQUIRY_NOTIFICATION', notificationType, title, body }

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      const existing = clients.find(c => new URL(c.url).origin === self.location.origin)
      if (existing) {
        existing.postMessage(msg)
        return existing.focus()
      }
      // No open page — encode data in URL so page reads it on load
      const params = new URLSearchParams({ gmr_type: notificationType, gmr_title: title, gmr_body: body })
      return self.clients.openWindow('/?' + params.toString())
    })
  )
})
