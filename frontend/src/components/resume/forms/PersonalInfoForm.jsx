export default function PersonalInfoForm({ data = {}, onChange }) {
  const field = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label className="label">{label}</label>
      <input type={type} className="input" placeholder={placeholder}
        value={data[key] || ''} onChange={e => onChange(key, e.target.value)} />
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {field('fullName', 'Full Name', 'text', 'John Doe')}
        {field('jobTitle', 'Job Title', 'text', 'Software Engineer')}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {field('email', 'Email', 'email', 'john@example.com')}
        {field('phone', 'Phone', 'tel', '+1 (555) 000-0000')}
      </div>
      {field('location', 'Location', 'text', 'San Francisco, CA')}
      <div className="grid grid-cols-2 gap-3">
        {field('website', 'Website', 'url', 'portfolio.com')}
        {field('linkedin', 'LinkedIn', 'url', 'linkedin.com/in/johndoe')}
      </div>
      {field('github', 'GitHub', 'url', 'github.com/johndoe')}
      <div>
        <label className="label">Professional Summary</label>
        <textarea className="input resize-none" rows={4}
          placeholder="Write a compelling summary of your professional background and goals..."
          value={data.summary || ''} onChange={e => onChange('summary', e.target.value)} />
      </div>
    </div>
  )
}
