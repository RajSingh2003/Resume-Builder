import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { createResume } from '../store/resumeSlice'
import Sidebar from '../components/common/Sidebar'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import toast from 'react-hot-toast'

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    desc: 'Bold header with clean two-column layout. Perfect for tech and design roles.',
    tags: ['Popular', 'ATS-Friendly'],
    accent: '#2563eb',
    bg: 'from-blue-950/40 to-slate-900/40',
    border: 'border-blue-800/40',
  },
  {
    id: 'classic',
    name: 'Classic',
    desc: 'Traditional single-column layout. Timeless and universally accepted.',
    tags: ['ATS-Friendly', 'Traditional'],
    accent: '#334155',
    bg: 'from-slate-800/40 to-slate-900/40',
    border: 'border-slate-700/40',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    desc: 'Ultra-clean typography-driven layout. Less is more.',
    tags: ['Clean', 'Modern'],
    accent: '#7c3aed',
    bg: 'from-violet-950/40 to-slate-900/40',
    border: 'border-violet-800/40',
  },
  {
    id: 'creative',
    name: 'Creative',
    desc: 'Vibrant sidebar design for creative professionals and designers.',
    tags: ['Standout', 'Creative Roles'],
    accent: '#db2777',
    bg: 'from-pink-950/40 to-slate-900/40',
    border: 'border-pink-800/40',
  },
  {
    id: 'executive',
    name: 'Executive',
    desc: 'Premium dark header layout for senior leaders and executives.',
    tags: ['Premium', 'Senior Roles'],
    accent: '#d97706',
    bg: 'from-amber-950/40 to-slate-900/40',
    border: 'border-amber-800/40',
  },
]

function TemplatePreviewCard({ template, selected, onSelect }) {
  return (
    <div
      onClick={() => onSelect(template.id)}
      className={`card-hover p-0 overflow-hidden border-2 transition-all duration-200
        ${selected === template.id ? 'border-primary-500' : `border-slate-800 hover:${template.border}`}`}
    >
      {/* Mini resume preview */}
      <div className={`bg-gradient-to-br ${template.bg} p-4 h-48 flex flex-col gap-2 relative`}>
        {selected === template.id && (
          <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center z-10">
            <FiCheck size={13} className="text-white" />
          </div>
        )}
        {/* Fake header */}
        <div className="h-8 rounded" style={{ backgroundColor: template.accent + '40', borderLeft: `3px solid ${template.accent}` }} />
        <div className="h-2 rounded w-1/2" style={{ backgroundColor: template.accent + '30' }} />
        {/* Fake content lines */}
        {[80, 65, 90, 50, 75].map((w, i) => (
          <div key={i} className="h-1.5 rounded bg-white/10" style={{ width: `${w}%` }} />
        ))}
        <div className="h-2 rounded mt-1 w-1/3" style={{ backgroundColor: template.accent + '20' }} />
        {[60, 80].map((w, i) => (
          <div key={i} className="h-1.5 rounded bg-white/10" style={{ width: `${w}%` }} />
        ))}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-display font-bold text-white">{template.name}</h3>
          <div className="flex gap-1">
            {template.tags.slice(0, 1).map(t => (
              <span key={t} className="badge badge-primary text-xs">{t}</span>
            ))}
          </div>
        </div>
        <p className="text-slate-400 text-sm">{template.desc}</p>
      </div>
    </div>
  )
}

export default function TemplatesPage() {
  const [selected, setSelected] = useState('modern')
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleUseTemplate = async () => {
    const res = await dispatch(createResume({ title: `${TEMPLATES.find(t => t.id === selected)?.name} Resume`, template: selected }))
    if (!res.error) {
      toast.success('Resume created!')
      navigate(`/resume/${res.payload.resume._id}`)
    }
  }

  return (
    <Sidebar>
      <div className="p-6 md:p-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">Resume Templates</h1>
          <p className="text-slate-400">Choose a professional template to start your resume. All templates are ATS-optimized.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {TEMPLATES.map(t => (
            <TemplatePreviewCard key={t.id} template={t} selected={selected} onSelect={setSelected} />
          ))}
        </div>

        <div className="flex items-center justify-between card p-5">
          <div>
            <p className="font-semibold text-white">
              Selected: <span className="text-primary-400">{TEMPLATES.find(t => t.id === selected)?.name}</span>
            </p>
            <p className="text-slate-400 text-sm">{TEMPLATES.find(t => t.id === selected)?.desc}</p>
          </div>
          <button onClick={handleUseTemplate} className="btn-primary">
            Use This Template <FiArrowRight />
          </button>
        </div>
      </div>
    </Sidebar>
  )
}
