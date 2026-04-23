import { FiPlus, FiTrash2 } from 'react-icons/fi'

const emptyEdu = { institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '', current: false }

export default function EducationForm({ data = [], onChange }) {
  const add = () => onChange([...data, { ...emptyEdu, id: Date.now() }])
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i))
  const update = (i, key, val) => {
    const updated = [...data]
    updated[i] = { ...updated[i], [key]: val }
    onChange(updated)
  }

  return (
    <div className="space-y-4">
      {data.map((edu, i) => (
        <div key={i} className="border border-slate-700/60 rounded-xl p-4 space-y-3 bg-slate-900/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Education {i + 1}</span>
            <button onClick={() => remove(i)} className="btn-danger py-1 px-2 text-xs">
              <FiTrash2 size={12} /> Remove
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Institution</label>
              <input className="input" placeholder="MIT" value={edu.institution || ''}
                onChange={e => update(i, 'institution', e.target.value)} />
            </div>
            <div>
              <label className="label">Degree</label>
              <input className="input" placeholder="Bachelor of Science" value={edu.degree || ''}
                onChange={e => update(i, 'degree', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Field of Study</label>
            <input className="input" placeholder="Computer Science" value={edu.field || ''}
              onChange={e => update(i, 'field', e.target.value)} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="label">Start Date</label>
              <input className="input" placeholder="Sep 2019" value={edu.startDate || ''}
                onChange={e => update(i, 'startDate', e.target.value)} />
            </div>
            <div>
              <label className="label">End Date</label>
              <input className="input" placeholder="May 2023" value={edu.endDate || ''} disabled={edu.current}
                onChange={e => update(i, 'endDate', e.target.value)} />
            </div>
            <div>
              <label className="label">GPA</label>
              <input className="input" placeholder="3.8/4.0" value={edu.gpa || ''}
                onChange={e => update(i, 'gpa', e.target.value)} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
            <input type="checkbox" checked={edu.current || false}
              onChange={e => update(i, 'current', e.target.checked)}
              className="w-4 h-4 accent-primary-600" />
            Currently enrolled
          </label>
          <div>
            <label className="label">Description (optional)</label>
            <textarea className="input resize-none" rows={2} value={edu.description || ''}
              placeholder="Notable achievements, activities..."
              onChange={e => update(i, 'description', e.target.value)} />
          </div>
        </div>
      ))}
      <button onClick={add} className="btn-secondary w-full justify-center text-sm">
        <FiPlus size={15} /> Add Education
      </button>
    </div>
  )
}
