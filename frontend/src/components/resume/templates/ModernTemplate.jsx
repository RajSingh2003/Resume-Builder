import { FiMail, FiPhone, FiMapPin, FiGlobe, FiLinkedin, FiGithub } from 'react-icons/fi'

function Section({ title, children, color }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3 mb-3">
        <h2 style={{ color, fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {title}
        </h2>
        <div style={{ flex: 1, height: '1px', backgroundColor: color + '40' }} />
      </div>
      {children}
    </div>
  )
}

export default function ModernTemplate({ resume, primaryColor }) {
  const p = resume?.personalInfo || {}
  const exp = resume?.experience || []
  const edu = resume?.education || []
  const skills = resume?.skills || []
  const projects = resume?.projects || []
  const certs = resume?.certifications || []

  return (
    <div style={{ fontFamily: 'inherit', background: '#fff', color: '#1e293b', padding: 0 }}>
      {/* Header */}
      <div style={{ backgroundColor: primaryColor, padding: '32px 40px 28px', color: '#fff' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }}>
          {p.fullName || 'Your Name'}
        </h1>
        <p style={{ fontSize: '14px', marginTop: '4px', opacity: 0.9, fontWeight: 500 }}>
          {p.jobTitle || 'Job Title'}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '12px', fontSize: '11px', opacity: 0.85 }}>
          {p.email && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>✉ {p.email}</span>}
          {p.phone && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>📞 {p.phone}</span>}
          {p.location && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>📍 {p.location}</span>}
          {p.linkedin && <span>🔗 {p.linkedin}</span>}
          {p.github && <span>💻 {p.github}</span>}
          {p.website && <span>🌐 {p.website}</span>}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '28px 40px' }}>
        {/* Summary */}
        {p.summary && (
          <Section title="Professional Summary" color={primaryColor}>
            <p style={{ lineHeight: 1.7, color: '#374151', fontSize: '12px' }}>{p.summary}</p>
          </Section>
        )}

        {/* Experience */}
        {exp.length > 0 && (
          <Section title="Work Experience" color={primaryColor}>
            {exp.map((e, i) => (
              <div key={i} style={{ marginBottom: i < exp.length - 1 ? '16px' : 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '13px', color: '#111827', margin: 0 }}>{e.position}</p>
                    <p style={{ color: primaryColor, fontWeight: 600, fontSize: '12px', margin: '2px 0' }}>{e.company}</p>
                    {e.location && <p style={{ color: '#6b7280', fontSize: '11px' }}>{e.location}</p>}
                  </div>
                  <span style={{ color: '#6b7280', fontSize: '11px', whiteSpace: 'nowrap', marginLeft: '12px', marginTop: '2px' }}>
                    {e.startDate} – {e.current ? 'Present' : e.endDate}
                  </span>
                </div>
                {e.description && <p style={{ marginTop: '6px', color: '#374151', lineHeight: 1.6, fontSize: '12px' }}>{e.description}</p>}
                {e.achievements?.length > 0 && (
                  <ul style={{ marginTop: '6px', paddingLeft: '16px', color: '#374151', lineHeight: 1.6 }}>
                    {e.achievements.filter(Boolean).map((a, j) => (
                      <li key={j} style={{ fontSize: '12px', marginBottom: '2px' }}>{a}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Section>
        )}

        {/* Education */}
        {edu.length > 0 && (
          <Section title="Education" color={primaryColor}>
            {edu.map((e, i) => (
              <div key={i} style={{ marginBottom: i < edu.length - 1 ? '12px' : 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '13px', color: '#111827', margin: 0 }}>{e.degree} {e.field && `in ${e.field}`}</p>
                    <p style={{ color: primaryColor, fontWeight: 600, fontSize: '12px' }}>{e.institution}</p>
                    {e.gpa && <p style={{ color: '#6b7280', fontSize: '11px' }}>GPA: {e.gpa}</p>}
                  </div>
                  <span style={{ color: '#6b7280', fontSize: '11px', whiteSpace: 'nowrap' }}>
                    {e.startDate} – {e.current ? 'Present' : e.endDate}
                  </span>
                </div>
              </div>
            ))}
          </Section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <Section title="Skills" color={primaryColor}>
            {skills.map((s, i) => (
              <div key={i} style={{ marginBottom: '8px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ color: primaryColor, fontWeight: 700, fontSize: '12px', whiteSpace: 'nowrap', minWidth: '120px' }}>{s.category}:</span>
                <span style={{ color: '#374151', fontSize: '12px', lineHeight: 1.5 }}>{s.items?.join(' · ')}</span>
              </div>
            ))}
          </Section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <Section title="Projects" color={primaryColor}>
            {projects.map((p, i) => (
              <div key={i} style={{ marginBottom: i < projects.length - 1 ? '12px' : 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <p style={{ fontWeight: 700, fontSize: '13px', color: '#111827', margin: 0 }}>{p.name}</p>
                  {p.link && <a href={p.link} style={{ color: primaryColor, fontSize: '11px' }}>{p.link}</a>}
                </div>
                {p.description && <p style={{ color: '#374151', fontSize: '12px', lineHeight: 1.6, marginTop: '4px' }}>{p.description}</p>}
                {p.technologies?.length > 0 && (
                  <p style={{ color: '#6b7280', fontSize: '11px', marginTop: '4px' }}>
                    <strong>Tech:</strong> {p.technologies.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </Section>
        )}

        {/* Certifications */}
        {certs.length > 0 && (
          <Section title="Certifications" color={primaryColor}>
            {certs.map((c, i) => (
              <div key={i} style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '12px', color: '#111827', margin: 0 }}>{c.name}</p>
                  <p style={{ color: '#6b7280', fontSize: '11px' }}>{c.issuer}{c.credentialId && ` · ID: ${c.credentialId}`}</p>
                </div>
                <span style={{ color: '#6b7280', fontSize: '11px', whiteSpace: 'nowrap' }}>{c.date}</span>
              </div>
            ))}
          </Section>
        )}
      </div>
    </div>
  )
}
