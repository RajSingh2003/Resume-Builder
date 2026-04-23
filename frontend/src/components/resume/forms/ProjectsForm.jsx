import { FiPlus, FiTrash2, FiX } from 'react-icons/fi'
import { useState } from 'react'

const emptyProject = { name: '', description: '', technologies: [], link: '', github: '', startDate: '', endDate: '' }

export default function ProjectsForm({ data = [], onChange }) {
  const [techInput, setTechInput] = useState({})
  const add = () => onChange([...data, { ...emptyProject }])
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i))
  const update = (i, key, val) => {
    const updated = [...data]; updated[i] = { ...updated[i], [key]: val }; onChange(updated)
  }
  const addTech = (i) => {
    if (!techInput[i]?.trim()) return
    const updated = [...data]
    updated[i] = { ...updated[i], technologies: [...(updated[i].technologies || []), techInput[i].trim()] }
    onChange(updated)
    setTechInput({ ...techInput, [i]: '' })
  }
  const removeTech = (i, j) => {
    const updated = [...data]
    updated[i] = { ...updated[i], technologies: updated[i].technologies.filter((_, idx) => idx !== j) }
    onChange(updated)
  }

  return (
    <div className="space-y-4">
      {data.map((proj, i) => (
        <div key={i} className="border border-slate-700/60 rounded-xl p-4 space-y-3 bg-slate-900/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Project {i + 1}</span>
            <button onClick={() => remove(i)} className="btn-danger py-1 px-2 text-xs"><FiTrash2 size={12} /> Remove</button>
          </div>
          <div>
            <label className="label">Project Name</label>
            <input className="input" placeholder="My Awesome App" value={proj.name || ''}
              onChange={e => update(i, 'name', e.target.value)} />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea className="input resize-none" rows={3} value={proj.description || ''}
              placeholder="What does this project do? What problem does it solve?"
              onChange={e => update(i, 'description', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Live Link</label>
              <input className="input" placeholder="https://myapp.com" value={proj.link || ''}
                onChange={e => update(i, 'link', e.target.value)} />
            </div>
            <div>
              <label className="label">GitHub</label>
              <input className="input" placeholder="github.com/..." value={proj.github || ''}
                onChange={e => update(i, 'github', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Technologies</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {(proj.technologies || []).map((t, j) => (
                <span key={j} className="flex items-center gap-1 bg-slate-800 text-slate-300 rounded-lg px-2.5 py-1 text-xs border border-slate-700">
                  {t}<button onClick={() => removeTech(i, j)} className="hover:text-red-400"><FiX size={11} /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input className="input flex-1 py-2 text-sm" placeholder="e.g. React, Node.js"
                value={techInput[i] || ''}
                onChange={e => setTechInput({ ...techInput, [i]: e.target.value })}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTech(i) } }} />
              <button onClick={() => addTech(i)} className="btn-secondary py-2 text-sm">Add</button>
            </div>
          </div>
        </div>
      ))}
      <button onClick={add} className="btn-secondary w-full justify-center text-sm">
        <FiPlus size={15} /> Add Project
      </button>
    </div>
  )
}
