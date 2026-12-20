// Retire the old client-side sender without subscribing visitors to push.
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()))
