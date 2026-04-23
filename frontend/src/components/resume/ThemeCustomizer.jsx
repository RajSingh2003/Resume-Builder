const COLORS = [
  { name: 'Indigo', value: '#4f46e5' },
  { name: 'Blue', value: '#2563eb' },
  { name: 'Violet', value: '#7c3aed' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Pink', value: '#db2777' },
  { name: 'Amber', value: '#d97706' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Slate', value: '#334155' },
  { name: 'Teal', value: '#0d9488' },
  { name: 'Orange', value: '#ea580c' },
]

const FONTS = [
  { name: 'Plus Jakarta Sans', value: 'Plus Jakarta Sans' },
  { name: 'Inter', value: 'Inter' },
  { name: 'Georgia (Serif)', value: 'Georgia' },
  { name: 'Merriweather', value: 'Merriweather' },
  { name: 'Lato', value: 'Lato' },
  { name: 'Roboto', value: 'Roboto' },
]

const SIZES = [
  { name: 'Small', value: 'small' },
  { name: 'Medium', value: 'medium' },
  { name: 'Large', value: 'large' },
]

export default function ThemeCustomizer({ theme = {}, onChange }) {
  const update = (key, val) => onChange({ ...theme, [key]: val })

  return (
    <div className="p-4 space-y-6">
      <div>
        <h3 className="font-display font-semibold text-white mb-1">Customize Theme</h3>
        <p className="text-slate-400 text-sm">Personalize colors, fonts, and sizing</p>
      </div>

      {/* Accent color */}
      <div>
        <label className="label text-slate-300 font-semibold">Accent Color</label>
        <div className="grid grid-cols-5 gap-2.5 mt-2">
          {COLORS.map(c => (
            <button
              key={c.value}
              onClick={() => update('primaryColor', c.value)}
              className="relative group flex flex-col items-center gap-1.5"
              title={c.name}
            >
              <div
                className={`w-9 h-9 rounded-full border-2 transition-transform duration-150 group-hover:scale-110
                  ${theme.primaryColor === c.value ? 'border-white scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c.value }}
              />
              {theme.primaryColor === c.value && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7l4 4 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
              <span className="text-[10px] text-slate-500">{c.name}</span>
            </button>
          ))}
        </div>
        {/* Custom color */}
        <div className="mt-3 flex items-center gap-3">
          <label className="text-sm text-slate-400">Custom:</label>
          <input
            type="color"
            value={theme.primaryColor || '#4f46e5'}
            onChange={e => update('primaryColor', e.target.value)}
            className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border border-slate-700 p-1"
          />
          <input
            type="text"
            className="input flex-1 py-2 text-sm font-mono"
            value={theme.primaryColor || '#4f46e5'}
            onChange={e => update('primaryColor', e.target.value)}
            placeholder="#4f46e5"
          />
        </div>
      </div>

      {/* Font */}
      <div>
        <label className="label text-slate-300 font-semibold">Font Family</label>
        <div className="space-y-2 mt-2">
          {FONTS.map(f => (
            <button
              key={f.value}
              onClick={() => update('fontFamily', f.value)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all duration-150
                ${theme.fontFamily === f.value
                  ? 'border-primary-500 bg-primary-950/30 text-primary-300'
                  : 'border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              style={{ fontFamily: f.value }}
            >
              <span className="text-sm">{f.name}</span>
              {theme.fontFamily === f.value && (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7l4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Font size */}
      <div>
        <label className="label text-slate-300 font-semibold">Font Size</label>
        <div className="flex gap-2 mt-2">
          {SIZES.map(s => (
            <button
              key={s.value}
              onClick={() => update('fontSize', s.value)}
              className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150
                ${theme.fontSize === s.value
                  ? 'border-primary-500 bg-primary-950/30 text-primary-300'
                  : 'border-slate-800 hover:border-slate-700 text-slate-400'
                }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
