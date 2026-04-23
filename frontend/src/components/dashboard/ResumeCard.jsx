import { Link } from 'react-router-dom'
import { FiClock, FiEdit2, FiCopy, FiTrash2 } from 'react-icons/fi'

const TEMPLATE_STYLES = {
  modern:    'from-blue-950/50 to-slate-900/50 border-blue-800/30',
  classic:   'from-slate-800/50 to-slate-900/50 border-slate-700/30',
  minimal:   'from-violet-950/50 to-slate-900/50 border-violet-800/30',
  creative:  'from-pink-950/50 to-slate-900/50 border-pink-800/30',
  executive: 'from-amber-950/50 to-slate-900/50 border-amber-800/30',
}

const TEMPLATE_ACCENT = {
  modern: '#3b82f6', classic: '#64748b',
  minimal: '#8b5cf6', creative: '#ec4899', executive: '#f59e0b',
}

export default function ResumeCard({ resume, onDelete, onDuplicate }) {
  const style = TEMPLATE_STYLES[resume.template] || TEMPLATE_STYLES.modern
  const accent = TEMPLATE_ACCENT[resume.template] || TEMPLATE_ACCENT.modern

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  const handleDelete = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onDelete(resume._id)
  }

  const handleDuplicate = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onDuplicate(resume._id)
  }

  return (
    <Link
      to={`/resume/${resume._id}`}
      className={`group relative flex flex-col rounded-2xl border-2 bg-gradient-to-br ${style} overflow-hidden
        hover:scale-[1.02] transition-all duration-200 hover:shadow-xl hover:shadow-black/30`}
    >
      {/* Action buttons */}
      <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button
          onClick={handleDuplicate}
          className="p-1.5 rounded-lg bg-slate-900/80 backdrop-blur-sm text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors"
          title="Duplicate"
        >
          <FiCopy size={13} />
        </button>
        <button
          onClick={handleDelete}
          className="p-1.5 rounded-lg bg-slate-900/80 backdrop-blur-sm text-slate-400 hover:text-red-400 hover:bg-red-950/60 transition-colors"
          title="Delete"
        >
          <FiTrash2 size={13} />
        </button>
      </div>

      {/* Mini preview */}
      <div className="p-5 flex flex-col gap-2">
        <div className="h-7 rounded-lg w-full" style={{ backgroundColor: accent + '33', borderLeft: `3px solid ${accent}` }} />
        <div className="h-2 rounded w-2/3" style={{ backgroundColor: accent + '22' }} />
        {[90, 75, 85, 60, 70].map((w, i) => (
          <div key={i} className="h-1.5 rounded bg-white/8" style={{ width: `${w}%` }} />
        ))}
        <div className="h-2 rounded mt-1 w-1/3" style={{ backgroundColor: accent + '18' }} />
        {[80, 65].map((w, i) => (
          <div key={i} className="h-1.5 rounded bg-white/8" style={{ width: `${w}%` }} />
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-white/5 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-white text-sm truncate">{resume.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="badge text-xs capitalize px-2 py-0.5"
                style={{ backgroundColor: accent + '22', color: accent, border: `1px solid ${accent}44` }}
              >
                {resume.template}
              </span>
            </div>
          </div>
          <div className="flex-shrink-0 text-right">
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <FiClock size={10} />
              {formatDate(resume.lastModified || resume.createdAt)}
            </span>
            <span className="text-xs text-primary-400 flex items-center justify-end gap-1 mt-1 font-medium">
              <FiEdit2 size={10} />
              Edit
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
