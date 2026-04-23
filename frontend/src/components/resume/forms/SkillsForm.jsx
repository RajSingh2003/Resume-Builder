import { FiPlus, FiTrash2, FiX } from 'react-icons/fi'
import { useState } from 'react'

export default function SkillsForm({ data = [], onChange }) {
  const [newSkill, setNewSkill] = useState({})

  const addCategory = () => onChange([...data, { category: 'Technical Skills', items: [] }])
  const removeCategory = (i) => onChange(data.filter((_, idx) => idx !== i))
  const updateCategory = (i, key, val) => {
    const updated = [...data]; updated[i] = { ...updated[i], [key]: val }; onChange(updated)
  }
  const addSkill = (i) => {
    if (!newSkill[i]?.trim()) return
    const updated = [...data]
    updated[i] = { ...updated[i], items: [...updated[i].items, newSkill[i].trim()] }
    onChange(updated)
    setNewSkill({ ...newSkill, [i]: '' })
  }
  const removeSkill = (i, j) => {
    const updated = [...data]
    updated[i] = { ...updated[i], items: updated[i].items.filter((_, idx) => idx !== j) }
    onChange(updated)
  }

  return (
    <div className="space-y-4">
      {data.map((cat, i) => (
        <div key={i} className="border border-slate-700/60 rounded-xl p-4 space-y-3 bg-slate-900/30">
          <div className="flex items-center gap-2">
            <input className="input flex-1" placeholder="Category (e.g. Languages)"
              value={cat.category || ''} onChange={e => updateCategory(i, 'category', e.target.value)} />
            <button onClick={() => removeCategory(i)} className="text-slate-600 hover:text-red-400 flex-shrink-0">
              <FiTrash2 size={16} />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(cat.items || []).map((skill, j) => (
              <span key={j} className="flex items-center gap-1 bg-primary-900/30 border border-primary-800/40 text-primary-300 rounded-lg px-2.5 py-1 text-xs">
                {skill}
                <button onClick={() => removeSkill(i, j)} className="hover:text-white ml-0.5"><FiX size={11} /></button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input className="input flex-1 py-2 text-sm" placeholder="Type a skill and press Enter"
              value={newSkill[i] || ''}
              onChange={e => setNewSkill({ ...newSkill, [i]: e.target.value })}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(i) } }} />
            <button onClick={() => addSkill(i)} className="btn-secondary py-2 text-sm">Add</button>
          </div>
        </div>
      ))}
      <button onClick={addCategory} className="btn-secondary w-full justify-center text-sm">
        <FiPlus size={15} /> Add Skill Category
      </button>
    </div>
  )
}
