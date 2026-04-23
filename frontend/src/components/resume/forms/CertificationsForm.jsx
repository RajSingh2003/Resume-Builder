import { FiPlus, FiTrash2 } from 'react-icons/fi'

const emptyCert = { name: '', issuer: '', date: '', expiryDate: '', credentialId: '', link: '' }

export default function CertificationsForm({ data = [], onChange }) {
  const add = () => onChange([...data, { ...emptyCert }])
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i))
  const update = (i, key, val) => {
    const updated = [...data]; updated[i] = { ...updated[i], [key]: val }; onChange(updated)
  }

  return (
    <div className="space-y-4">
      {data.map((cert, i) => (
        <div key={i} className="border border-slate-700/60 rounded-xl p-4 space-y-3 bg-slate-900/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Certification {i + 1}</span>
            <button onClick={() => remove(i)} className="btn-danger py-1 px-2 text-xs"><FiTrash2 size={12} /> Remove</button>
          </div>
          <div>
            <label className="label">Certification Name</label>
            <input className="input" placeholder="AWS Solutions Architect" value={cert.name || ''}
              onChange={e => update(i, 'name', e.target.value)} />
          </div>
          <div>
            <label className="label">Issuing Organization</label>
            <input className="input" placeholder="Amazon Web Services" value={cert.issuer || ''}
              onChange={e => update(i, 'issuer', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Issue Date</label>
              <input className="input" placeholder="Jan 2023" value={cert.date || ''}
                onChange={e => update(i, 'date', e.target.value)} />
            </div>
            <div>
              <label className="label">Expiry Date</label>
              <input className="input" placeholder="Jan 2026" value={cert.expiryDate || ''}
                onChange={e => update(i, 'expiryDate', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Credential ID</label>
            <input className="input" placeholder="ABC-12345" value={cert.credentialId || ''}
              onChange={e => update(i, 'credentialId', e.target.value)} />
          </div>
          <div>
            <label className="label">Verification Link</label>
            <input className="input" placeholder="https://verify.example.com/..." value={cert.link || ''}
              onChange={e => update(i, 'link', e.target.value)} />
          </div>
        </div>
      ))}
      <button onClick={add} className="btn-secondary w-full justify-center text-sm">
        <FiPlus size={15} /> Add Certification
      </button>
    </div>
  )
}
