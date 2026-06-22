import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ProtectedRoute from '@/components/ProtectedRoute'
import Layout from '@/components/Layout'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import Inquiries from '@/pages/Inquiries'
import ContactMessages from '@/pages/ContactMessages'
import Rooms from '@/pages/Rooms'
import Gallery from '@/pages/Gallery'
import HotelInfo from '@/pages/HotelInfo'
import VisualEditor from '@/pages/VisualEditor'

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '10px',
            background: '#1e293b',
            color: '#f1f5f9',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#d4a017', secondary: '#1e293b' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#1e293b' },
          },
        }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* Visual Editor — fullscreen, no sidebar */}
        <Route
          path="/visual-editor"
          element={
            <ProtectedRoute>
              <VisualEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/"                 element={<Dashboard />}       />
                  <Route path="/inquiries"        element={<Inquiries />}       />
                  <Route path="/rooms"            element={<Rooms />}           />
                  <Route path="/gallery"          element={<Gallery />}         />
                  <Route path="/hotel-info"       element={<HotelInfo />}       />
                  <Route path="/contact-messages" element={<ContactMessages />} />
                  <Route path="*"                 element={<Navigate to="/" replace />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
