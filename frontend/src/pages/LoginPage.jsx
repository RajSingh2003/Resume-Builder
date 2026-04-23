import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, clearError } from '../store/authSlice'
import { FiMail, FiLock, FiFileText, FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector(s => s.auth)

  useEffect(() => {
    if (error) { toast.error(error); dispatch(clearError()) }
  }, [error])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await dispatch(login(form))
    if (!res.error) {
      toast.success('Welcome back!')
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 to-slate-950 border-r border-slate-800 flex-col justify-center items-center p-12">
        <div className="max-w-sm text-center">
          <Link to="/" className="flex items-center justify-center gap-2 mb-12">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
              <FiFileText className="text-white text-lg" />
            </div>
            <span className="font-display font-bold text-2xl text-white">ResumeForge</span>
          </Link>
          <h2 className="font-display text-3xl font-bold text-white mb-4">Build Your Career Story</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Create professional resumes that get noticed by top employers worldwide.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 text-left">
            {['Real-time Preview', 'AI Suggestions', 'ATS Optimized', 'PDF Export'].map(f => (
              <div key={f} className="card p-4 text-sm text-slate-300 font-medium">✦ {f}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-slide-up">
          <div className="mb-8 text-center lg:text-left">
            <Link to="/" className="flex items-center justify-center lg:justify-start gap-2 mb-6 lg:hidden">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                <FiFileText className="text-white text-sm" />
              </div>
              <span className="font-display font-bold text-xl text-white">ResumeForge</span>
            </Link>
            <h1 className="font-display text-3xl font-bold text-white mb-2">Welcome back</h1>
            <p className="text-slate-400">Sign in to continue building your resume</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Email address</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="email"
                  className="input pl-11"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type={showPass ? 'text' : 'password'}
                  className="input pl-11 pr-11"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 text-base">
              {loading ? <span className="animate-spin">⟳</span> : null}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-slate-400 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium">
              Create one free
            </Link>
          </p>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-slate-900/60 rounded-xl border border-slate-800 text-xs text-slate-500">
            <p className="font-medium text-slate-400 mb-1">Demo credentials:</p>
            <p>Admin: admin@demo.com / admin123</p>
            <p>User: user@demo.com / user123</p>
          </div>
        </div>
      </div>
    </div>
  )
}
