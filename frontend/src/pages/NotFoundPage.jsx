import { Link } from 'react-router-dom'
import { FiArrowLeft, FiFileText } from 'react-icons/fi'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center animate-fade-in">
        <div className="font-display text-9xl font-black text-slate-800 mb-4 select-none">404</div>
        <div className="w-16 h-16 rounded-2xl bg-primary-900/40 border border-primary-800/40 flex items-center justify-center mx-auto mb-6">
          <FiFileText className="text-primary-400" size={28} />
        </div>
        <h1 className="font-display text-2xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-slate-400 mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/dashboard" className="btn-primary mx-auto">
          <FiArrowLeft size={16} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
