import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../store/authSlice'
import {
  FiFileText, FiGrid, FiLayout, FiUser, FiSettings,
  FiLogOut, FiShield, FiMenu, FiX
} from 'react-icons/fi'
import { useState } from 'react'
import toast from 'react-hot-toast'

const navItems = [
  { to: '/dashboard', icon: FiGrid, label: 'Dashboard' },
  { to: '/templates', icon: FiLayout, label: 'Templates' },
  { to: '/profile', icon: FiUser, label: 'Profile' },
]

export default function Sidebar({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Logged out successfully')
    navigate('/')
  }

  const NavLink = ({ to, icon: Icon, label }) => {
    const active = location.pathname === to
    return (
      <Link to={to} onClick={() => setMobileOpen(false)}
        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
          ${active
            ? 'bg-primary-600/20 text-primary-300 border border-primary-600/30'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}>
        <Icon size={18} />
        {label}
      </Link>
    )
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-4">
      <Link to="/dashboard" className="flex items-center gap-2.5 mb-8 px-1">
        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center flex-shrink-0">
          <FiFileText className="text-white text-sm" />
        </div>
        <span className="font-display font-bold text-lg text-white">ResumeForge</span>
      </Link>

      <nav className="flex-1 space-y-1">
        {navItems.map(item => <NavLink key={item.to} {...item} />)}
        {user?.role === 'admin' && <NavLink to="/admin" icon={FiShield} label="Admin" />}
      </nav>

      <div className="border-t border-slate-800 pt-4 mt-4">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-primary-800 flex items-center justify-center text-primary-300 text-sm font-bold flex-shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-200 truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-red-950/30 transition-all duration-200">
          <FiLogOut size={16} />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 flex-shrink-0 bg-slate-900/80 border-r border-slate-800 flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-slate-900 border-r border-slate-800 z-10">
            <button onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-200">
              <FiX size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <header className="lg:hidden flex items-center gap-3 px-4 h-14 border-b border-slate-800 bg-slate-900/80">
          <button onClick={() => setMobileOpen(true)} className="text-slate-400 hover:text-slate-200">
            <FiMenu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary-600 flex items-center justify-center">
              <FiFileText className="text-white text-xs" />
            </div>
            <span className="font-display font-bold text-white">ResumeForge</span>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
