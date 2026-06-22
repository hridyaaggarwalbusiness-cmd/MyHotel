importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js')
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js')

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))

// Raw push listener — tells the page whether push events reach the SW at all
self.addEventListener('push', () => {
  self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
    clients.forEach(c => c.postMessage({ type: 'FCM_PUSH_RECEIVED' }))
  })
})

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
  const title = payload.data?.title ?? payload.notification?.title ?? 'GM Resorts Admin'
  const body  = payload.data?.body  ?? payload.notification?.body  ?? ''
  self.registration.showNotification(title, { body, icon: '/favicon.svg' })
})
