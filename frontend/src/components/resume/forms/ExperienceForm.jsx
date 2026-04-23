import { FiPlus, FiTrash2, FiPlusCircle, FiMinusCircle } from 'react-icons/fi'

const emptyExp = { company: '', position: '', location: '', startDate: '', endDate: '', current: false, description: '', achievements: [] }

export default function ExperienceForm({ data = [], onChange }) {
  const add = () => onChange([...data, { ...emptyExp }])
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i))
  const update = (i, key, val) => {
    const updated = [...data]
    updated[i] = { ...updated[i], [key]: val }
    onChange(updated)
  }
  const addAchievement = (i) => {
    const updated = [...data]
    updated[i] = { ...updated[i], achievements: [...(updated[i].achievements || []), ''] }
    onChange(updated)
  }
  const updateAchievement = (i, j, val) => {
    const updated = [...data]
    const achs = [...updated[i].achievements]
    achs[j] = val
    updated[i] = { ...updated[i], achievements: achs }
    onChange(updated)
  }
  const removeAchievement = (i, j) => {
    const updated = [...data]
    updated[i] = { ...updated[i], achievements: updated[i].achievements.filter((_, idx) => idx !== j) }
    onChange(updated)
  }

  return (
    <div className="space-y-4">
      {data.map((exp, i) => (
        <div key={i} className="border border-slate-700/60 rounded-xl p-4 space-y-3 bg-slate-900/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Experience {i + 1}</span>
            <button onClick={() => remove(i)} className="btn-danger py-1 px-2 text-xs">
              <FiTrash2 size={12} /> Remove
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Company</label>
              <input className="input" placeholder="Google" value={exp.company || ''}
                onChange={e => update(i, 'company', e.target.value)} />
            </div>
            <div>
              <label className="label">Position</label>
              <input className="input" placeholder="Senior Engineer" value={exp.position || ''}
                onChange={e => update(i, 'position', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Location</label>
            <input className="input" placeholder="Mountain View, CA" value={exp.location || ''}
              onChange={e => update(i, 'location', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Start Date</label>
              <input className="input" placeholder="Jan 2021" value={exp.startDate || ''}
                onChange={e => update(i, 'startDate', e.target.value)} />
            </div>
            <div>
              <label className="label">End Date</label>
              <input className="input" placeholder="Present" value={exp.endDate || ''} disabled={exp.current}
                onChange={e => update(i, 'endDate', e.target.value)} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
            <input type="checkbox" checked={exp.current || false}
              onChange={e => update(i, 'current', e.target.checked)} className="w-4 h-4 accent-primary-600" />
            Currently working here
          </label>
          <div>
            <label className="label">Description</label>
            <textarea className="input resize-none" rows={3} value={exp.description || ''}
              placeholder="Brief overview of your role and responsibilities..."
              onChange={e => update(i, 'description', e.target.value)} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0">Key Achievements</label>
              <button onClick={() => addAchievement(i)} className="text-primary-400 hover:text-primary-300 flex items-center gap-1 text-xs">
                <FiPlusCircle size={13} /> Add
              </button>
            </div>
            <div className="space-y-2">
              {(exp.achievements || []).map((ach, j) => (
                <div key={j} className="flex items-center gap-2">
                  <span className="text-slate-600 text-sm">•</span>
                  <input className="input flex-1 py-2 text-sm" value={ach}
                    placeholder="Increased performance by 40%..."
                    onChange={e => updateAchievement(i, j, e.target.value)} />
                  <button onClick={() => removeAchievement(i, j)} className="text-slate-600 hover:text-red-400 flex-shrink-0">
                    <FiMinusCircle size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
      <button onClick={add} className="btn-secondary w-full justify-center text-sm">
        <FiPlus size={15} /> Add Experience
      </button>
    </div>
  )
}
