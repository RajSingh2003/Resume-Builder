function Section({ title }) {
  return (
    <div style={{ borderBottom: '2px solid #1e293b', paddingBottom: '2px', marginBottom: '8px', marginTop: '20px' }}>
      <h2 style={{ fontSize: '13px', fontWeight: 800, color: '#1e293b', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>
        {title}
      </h2>
    </div>
  )
}

export default function ClassicTemplate({ resume, primaryColor }) {
  const p = resume?.personalInfo || {}
  const exp = resume?.experience || []
  const edu = resume?.education || []
  const skills = resume?.skills || []
  const projects = resume?.projects || []
  const certs = resume?.certifications || []

  return (
    <div style={{ fontFamily: 'inherit', background: '#fff', color: '#1e293b', padding: '40px 48px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '3px double #1e293b', paddingBottom: '16px' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '2px' }}>
          {p.fullName || 'Your Name'}
        </h1>
        {p.jobTitle && <p style={{ fontSize: '13px', color: primaryColor, margin: '4px 0', fontWeight: 600 }}>{p.jobTitle}</p>}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px', marginTop: '8px', fontSize: '11px', color: '#475569' }}>
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.website && <span>{p.website}</span>}
        </div>
      </div>

      {p.summary && (
        <>
          <Section title="Summary" />
          <p style={{ lineHeight: 1.7, color: '#374151', fontSize: '12px' }}>{p.summary}</p>
        </>
      )}

      {exp.length > 0 && (
        <>
          <Section title="Professional Experience" />
          {exp.map((e, i) => (
            <div key={i} style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 700, fontSize: '13px' }}>{e.position}</span>
                <span style={{ color: '#6b7280', fontSize: '11px' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: primaryColor, fontWeight: 600, fontSize: '12px' }}>{e.company}</span>
                <span style={{ color: '#6b7280', fontSize: '11px' }}>{e.location}</span>
              </div>
              {e.description && <p style={{ marginTop: '4px', color: '#374151', lineHeight: 1.6, fontSize: '12px' }}>{e.description}</p>}
              {e.achievements?.length > 0 && (
                <ul style={{ paddingLeft: '18px', marginTop: '4px' }}>
                  {e.achievements.filter(Boolean).map((a, j) => (
                    <li key={j} style={{ fontSize: '12px', color: '#374151', marginBottom: '2px' }}>{a}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {edu.length > 0 && (
        <>
          <Section title="Education" />
          {edu.map((e, i) => (
            <div key={i} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: '13px' }}>{e.degree} {e.field && `in ${e.field}`}</span>
                <span style={{ color: '#6b7280', fontSize: '11px' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</span>
              </div>
              <span style={{ color: primaryColor, fontWeight: 600, fontSize: '12px' }}>{e.institution}</span>
              {e.gpa && <span style={{ color: '#6b7280', fontSize: '11px' }}> · GPA: {e.gpa}</span>}
            </div>
          ))}
        </>
      )}

      {skills.length > 0 && (
        <>
          <Section title="Skills" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {skills.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: '8px', fontSize: '12px' }}>
                <strong style={{ color: '#1e293b', minWidth: '130px' }}>{s.category}:</strong>
                <span style={{ color: '#374151' }}>{s.items?.join(', ')}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {projects.length > 0 && (
        <>
          <Section title="Projects" />
          {projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: '13px' }}>{proj.name}</span>
                {proj.link && <a href={proj.link} style={{ color: primaryColor, fontSize: '11px' }}>{proj.link}</a>}
              </div>
              {proj.description && <p style={{ color: '#374151', fontSize: '12px', lineHeight: 1.6, marginTop: '2px' }}>{proj.description}</p>}
              {proj.technologies?.length > 0 && (
                <p style={{ color: '#6b7280', fontSize: '11px' }}><strong>Technologies:</strong> {proj.technologies.join(', ')}</p>
              )}
            </div>
          ))}
        </>
      )}

      {certs.length > 0 && (
        <>
          <Section title="Certifications" />
          {certs.map((c, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div>
                <span style={{ fontWeight: 700, fontSize: '12px' }}>{c.name}</span>
                <span style={{ color: '#6b7280', fontSize: '11px' }}> — {c.issuer}</span>
              </div>
              <span style={{ color: '#6b7280', fontSize: '11px' }}>{c.date}</span>
            </div>
          ))}
        </>
      )}
    </div>
  )
}
