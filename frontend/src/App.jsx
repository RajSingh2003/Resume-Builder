import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useSelector } from 'react-redux'

import LandingPage       from './pages/LandingPage'
import LoginPage         from './pages/LoginPage'
import RegisterPage      from './pages/RegisterPage'
import DashboardPage     from './pages/DashboardPage'
import ResumeBuilderPage from './pages/ResumeBuilderPage'
import TemplatesPage     from './pages/TemplatesPage'
import ProfilePage       from './pages/ProfilePage'
import AdminPage         from './pages/AdminPage'
import NotFoundPage      from './pages/NotFoundPage'

/* ── Route guards ──────────────────────────────────────────────────────── */
function PrivateRoute({ children }) {
  const { isAuthenticated } = useSelector(s => s.auth)
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function AdminRoute({ children }) {
  const { isAuthenticated, user } = useSelector(s => s.auth)
  if (!isAuthenticated)         return <Navigate to="/login"     replace />
  if (user?.role !== 'admin')   return <Navigate to="/dashboard" replace />
  return children
}

function PublicOnlyRoute({ children }) {
  const { isAuthenticated } = useSelector(s => s.auth)
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children
}

/* ── Toast config ──────────────────────────────────────────────────────── */
const toastOptions = {
  style: {
    background: '#1e293b',
    color:      '#f1f5f9',
    border:     '1px solid #334155',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    fontSize:   '14px',
  },
  success: { iconTheme: { primary: '#10b981', secondary: '#f1f5f9' }, duration: 3000 },
  error:   { iconTheme: { primary: '#ef4444', secondary: '#f1f5f9' }, duration: 4000 },
  loading: { duration: Infinity },
}

export default function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={toastOptions} />
      <Routes>
        <Route path="/"         element={<LandingPage/>} />
        <Route path="/login"    element={<PublicOnlyRoute><LoginPage/></PublicOnlyRoute>} />
        <Route path="/register" element={<PublicOnlyRoute><RegisterPage/></PublicOnlyRoute>} />

        <Route path="/dashboard"  element={<PrivateRoute><DashboardPage/></PrivateRoute>} />
        <Route path="/resume/new" element={<PrivateRoute><ResumeBuilderPage/></PrivateRoute>} />
        <Route path="/resume/:id" element={<PrivateRoute><ResumeBuilderPage/></PrivateRoute>} />
        <Route path="/templates"  element={<PrivateRoute><TemplatesPage/></PrivateRoute>} />
        <Route path="/profile"    element={<PrivateRoute><ProfilePage/></PrivateRoute>} />

        <Route path="/admin" element={<AdminRoute><AdminPage/></AdminRoute>} />

        <Route path="*" element={<NotFoundPage/>} />
      </Routes>
    </Router>
  )
}
