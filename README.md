# Narang Hotel & Restaurant — Web App

Production-quality hotel website and booking inquiry platform for **Narang Hotel & Restaurant**, Hanumangarh Junction, Rajasthan.

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **React Router v6** | **Firebase v10** (Firestore, Storage, Hosting)
- **Tailwind CSS v3** | **Framer Motion** | **React Hook Form**

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/rooms` | Rooms & Suites |
| `/gallery` | Photo Gallery |
| `/about` | About |
| `/contact` | Contact |
| `/check-availability` | Booking Inquiry |

## Firebase Setup

1. Create Firebase project, enable Firestore + Storage + Hosting
2. Copy `.env.example` → `.env.local`, fill Firebase credentials
3. `firebase deploy --only firestore:rules,storage,hosting`

## Development

```bash
npm install && npm run dev
```

## Hotel

Narang Hotel & Restaurant · Plot No. 277, Sri Ganganagar Road, Near Bus Stand, Hanumangarh Junction, Rajasthan 335512 · 3-Star · 45 Rooms
