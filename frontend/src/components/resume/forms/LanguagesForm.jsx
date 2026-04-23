import { FiPlus, FiTrash2 } from 'react-icons/fi'

const PROFICIENCY_LEVELS = ['Beginner', 'Elementary', 'Intermediate', 'Upper Intermediate', 'Advanced', 'Native']
const emptyLang = { language: '', proficiency: 'Intermediate' }

export default function LanguagesForm({ data = [], onChange }) {
  const add = () => onChange([...data, { ...emptyLang }])
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i))
  const update = (i, key, val) => {
    const updated = [...data]
    updated[i] = { ...updated[i], [key]: val }
    onChange(updated)
  }

  return (
    <div className="space-y-3">
      {data.map((lang, i) => (
        <div key={i} className="flex items-center gap-3">
          <input
            className="input flex-1"
            placeholder="e.g. English"
            value={lang.language || ''}
            onChange={e => update(i, 'language', e.target.value)}
          />
          <select
            className="input w-44 flex-shrink-0"
            value={lang.proficiency || 'Intermediate'}
            onChange={e => update(i, 'proficiency', e.target.value)}
          >
            {PROFICIENCY_LEVELS.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <button
            onClick={() => remove(i)}
            className="p-2 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-950/30 transition-colors flex-shrink-0"
          >
            <FiTrash2 size={15} />
          </button>
        </div>
      ))}
      <button onClick={add} className="btn-secondary w-full justify-center text-sm">
        <FiPlus size={15} /> Add Language
      </button>
    </div>
  )
}
