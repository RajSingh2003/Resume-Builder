import { FiCheck } from 'react-icons/fi'

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    desc: 'Clean two-column layout with a bold header',
    accent: '#2563eb',
    preview: 'bg-gradient-to-br from-blue-900/40 to-blue-950/40 border-blue-800/40',
  },
  {
    id: 'classic',
    name: 'Classic',
    desc: 'Traditional single-column ATS-friendly format',
    accent: '#334155',
    preview: 'bg-gradient-to-br from-slate-800/40 to-slate-900/40 border-slate-700/40',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    desc: 'Ultra-clean typographic layout',
    accent: '#7c3aed',
    preview: 'bg-gradient-to-br from-violet-900/40 to-violet-950/40 border-violet-800/40',
  },
  {
    id: 'creative',
    name: 'Creative',
    desc: 'Bold sidebar design for creative roles',
    accent: '#db2777',
    preview: 'bg-gradient-to-br from-pink-900/40 to-pink-950/40 border-pink-800/40',
  },
  {
    id: 'executive',
    name: 'Executive',
    desc: 'Premium layout for senior professionals',
    accent: '#d97706',
    preview: 'bg-gradient-to-br from-amber-900/40 to-amber-950/40 border-amber-800/40',
  },
]

function TemplateMiniPreview({ template, accent }) {
  return (
    <div className="w-full aspect-[3/4] bg-white rounded-lg overflow-hidden shadow-inner p-3 flex flex-col gap-1.5">
      {/* Header */}
      <div className="h-6 rounded" style={{ backgroundColor: accent + '33', borderLeft: `3px solid ${accent}` }} />
      <div className="h-2 bg-gray-200 rounded w-2/3" />
      {/* Body lines */}
      {[1,2,3,4,5,6].map(n => (
        <div key={n} className={`h-1.5 rounded bg-gray-100 ${n % 3 === 0 ? 'w-1/2' : n % 2 === 0 ? 'w-5/6' : 'w-full'}`} />
      ))}
      <div className="h-2 rounded mt-1" style={{ backgroundColor: accent + '22' }} />
      {[1,2,3].map(n => (
        <div key={n} className={`h-1.5 rounded bg-gray-100 ${n === 2 ? 'w-4/5' : 'w-full'}`} />
      ))}
    </div>
  )
}

export default function TemplateSelector({ current, onChange }) {
  return (
    <div className="p-4">
      <div className="mb-5">
        <h3 className="font-display font-semibold text-white mb-1">Choose Template</h3>
        <p className="text-slate-400 text-sm">Select a professional layout for your resume</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {TEMPLATES.map(t => (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`relative rounded-xl border-2 p-3 text-left transition-all duration-200 group
              ${current === t.id
                ? 'border-primary-500 bg-primary-950/30'
                : 'border-slate-800 hover:border-slate-600 bg-slate-900/40'
              }`}
          >
            {current === t.id && (
              <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center z-10">
                <FiCheck size={11} className="text-white" />
              </div>
            )}
            <TemplateMiniPreview template={t.id} accent={t.accent} />
            <div className="mt-3">
              <p className="font-semibold text-white text-sm">{t.name}</p>
              <p className="text-slate-500 text-xs mt-0.5">{t.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
