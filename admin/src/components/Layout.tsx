import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '@/firebase/config'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'
import {
  LayoutDashboard,
  ClipboardList,
  BedDouble,
  Images,
  Building2,
  MessageSquare,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Camera,
} from 'lucide-react'

const navItems = [
  { path: '/',                 label: 'Dashboard',       icon: LayoutDashboard },
  { path: '/inquiries',        label: 'Inquiries',       icon: ClipboardList   },
  { path: '/rooms',            label: 'Rooms',           icon: BedDouble       },
  { path: '/gallery',          label: 'Gallery',         icon: Images          },
  { path: '/hotel-info',       label: 'Hotel Info',      icon: Building2       },
  { path: '/contact-messages', label: 'Messages',        icon: MessageSquare   },
  { path: '/visual-editor',    label: 'Visual Editor',   icon: Camera          },
]

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  const handleLogout = async () => {
    try {
      await signOut(auth)
      navigate('/login')
      toast.success('Logged out successfully')
    } catch {
      toast.error('Failed to log out')
    }
  }

  const currentPage = navItems.find((item) => item.path === location.pathname)?.label ?? 'Admin'

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-navy-900 flex flex-col transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-navy-800">
          <div className="w-10 h-10 rounded-lg bg-gold-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-xl leading-none">G</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">GM Resorts</p>
            <p className="text-gold-400 text-xs leading-tight">Admin Panel</p>
          </div>
          <button
            className="ml-auto text-gray-400 hover:text-white lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-3">
          <ul className="space-y-1">
            {navItems.map(({ path, label, icon: Icon }) => {
              const isActive = location.pathname === path
              return (
                <li key={path}>
                  <Link
                    to={path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
                      ${isActive
                        ? 'bg-gold-500/15 text-gold-400 border border-gold-500/30'
                        : 'text-gray-400 hover:text-white hover:bg-navy-800'
                      }`}
                  >
                    <Icon
                      size={18}
                      className={isActive ? 'text-gold-400' : 'text-gray-500 group-hover:text-gray-300'}
                    />
                    <span>{label}</span>
                    {isActive && <ChevronRight size={14} className="ml-auto text-gold-400" />}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User info + logout */}
        <div className="border-t border-navy-800 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
              <span className="text-gold-400 text-xs font-bold uppercase">
                {user?.email?.charAt(0) ?? 'A'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-medium truncate">{user?.email ?? 'Admin'}</p>
              <p className="text-gray-500 text-xs">Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors text-sm"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center gap-4 flex-shrink-0">
          <button
            className="lg:hidden text-gray-500 hover:text-gray-700"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>
          <div>
            <h1 className="text-gray-900 font-semibold text-lg leading-tight">{currentPage}</h1>
            <p className="text-gray-500 text-xs">GM Resorts Management System</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://gm-resorts-hanumangarh.web.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-gold-600 hover:text-gold-700 font-medium border border-gold-200 hover:border-gold-400 rounded-lg px-3 py-1.5 transition-colors"
            >
              View Live Site
              <ChevronRight size={12} />
            </a>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
