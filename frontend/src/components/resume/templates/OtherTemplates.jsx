// Minimal Template
export function MinimalTemplate({ resume, primaryColor }) {
  const p = resume?.personalInfo || {}
  const exp = resume?.experience || []
  const edu = resume?.education || []
  const skills = resume?.skills || []

  const Divider = () => <div style={{ height: '1px', backgroundColor: '#e2e8f0', margin: '16px 0' }} />
  const SectionLabel = ({ children }) => (
    <h2 style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#94a3b8', marginBottom: '12px' }}>
      {children}
    </h2>
  )

  return (
    <div style={{ fontFamily: 'inherit', background: '#fff', color: '#1e293b', padding: '48px 56px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 300, letterSpacing: '-1px', margin: 0, color: '#0f172a' }}>
        {p.fullName || 'Your Name'}
      </h1>
      <p style={{ fontSize: '14px', color: primaryColor, fontWeight: 500, margin: '4px 0 12px' }}>{p.jobTitle}</p>
      <div style={{ display: 'flex', gap: '20px', fontSize: '11px', color: '#64748b', flexWrap: 'wrap' }}>
        {p.email && <span>{p.email}</span>}
        {p.phone && <span>{p.phone}</span>}
        {p.location && <span>{p.location}</span>}
        {p.linkedin && <span>{p.linkedin}</span>}
        {p.github && <span>{p.github}</span>}
      </div>

      {p.summary && (<><Divider /><p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.8 }}>{p.summary}</p></>)}

      {exp.length > 0 && (
        <>
          <Divider />
          <SectionLabel>Experience</SectionLabel>
          {exp.map((e, i) => (
            <div key={i} style={{ marginBottom: '16px', display: 'grid', gridTemplateColumns: '1fr 100px', gap: '12px' }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: '13px', margin: 0 }}>{e.position}</p>
                <p style={{ color: primaryColor, fontSize: '12px', margin: '2px 0' }}>{e.company}</p>
                {e.description && <p style={{ color: '#475569', fontSize: '11px', lineHeight: 1.6, marginTop: '4px' }}>{e.description}</p>}
                {(e.achievements || []).filter(Boolean).map((a, j) => (
                  <p key={j} style={{ color: '#475569', fontSize: '11px', paddingLeft: '12px', position: 'relative', margin: '2px 0' }}>
                    <span style={{ position: 'absolute', left: 0 }}>–</span> {a}
                  </p>
                ))}
              </div>
              <p style={{ fontSize: '11px', color: '#94a3b8', textAlign: 'right' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</p>
            </div>
          ))}
        </>
      )}

      {edu.length > 0 && (
        <>
          <Divider />
          <SectionLabel>Education</SectionLabel>
          {edu.map((e, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 100px', gap: '12px', marginBottom: '10px' }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: '13px', margin: 0 }}>{e.degree}{e.field && ` · ${e.field}`}</p>
                <p style={{ color: '#475569', fontSize: '12px' }}>{e.institution}{e.gpa && ` · GPA ${e.gpa}`}</p>
              </div>
              <p style={{ fontSize: '11px', color: '#94a3b8', textAlign: 'right' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</p>
            </div>
          ))}
        </>
      )}

      {skills.length > 0 && (
        <>
          <Divider />
          <SectionLabel>Skills</SectionLabel>
          {skills.map((s, i) => (
            <p key={i} style={{ fontSize: '12px', color: '#475569', marginBottom: '4px' }}>
              <strong style={{ color: '#1e293b' }}>{s.category}</strong>{' '}{s.items?.join(' · ')}
            </p>
          ))}
        </>
      )}
    </div>
  )
}

// Creative Template — sidebar layout
export function CreativeTemplate({ resume, primaryColor }) {
  const p = resume?.personalInfo || {}
  const exp = resume?.experience || []
  const edu = resume?.education || []
  const skills = resume?.skills || []
  const projects = resume?.projects || []

  return (
    <div style={{ fontFamily: 'inherit', background: '#fff', display: 'flex', minHeight: '1123px' }}>
      {/* Sidebar */}
      <div style={{ width: '240px', backgroundColor: primaryColor, color: '#fff', padding: '32px 20px', flexShrink: 0 }}>
        <div style={{ marginBottom: '28px' }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px', fontWeight: 700, marginBottom: '12px'
          }}>
            {p.fullName?.[0] || 'N'}
          </div>
          <h1 style={{ fontSize: '18px', fontWeight: 800, margin: 0, lineHeight: 1.2 }}>{p.fullName || 'Your Name'}</h1>
          <p style={{ fontSize: '11px', opacity: 0.85, marginTop: '4px' }}>{p.jobTitle}</p>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.15em', opacity: 0.6, marginBottom: '10px' }}>Contact</h3>
          {[p.email, p.phone, p.location, p.linkedin, p.github].filter(Boolean).map((v, i) => (
            <p key={i} style={{ fontSize: '10px', marginBottom: '6px', opacity: 0.9, wordBreak: 'break-all' }}>{v}</p>
          ))}
        </div>

        {skills.length > 0 && (
          <div>
            <h3 style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.15em', opacity: 0.6, marginBottom: '10px' }}>Skills</h3>
            {skills.map((s, i) => (
              <div key={i} style={{ marginBottom: '10px' }}>
                <p style={{ fontSize: '10px', fontWeight: 700, opacity: 0.9, marginBottom: '4px' }}>{s.category}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                  {s.items?.map((item, j) => (
                    <span key={j} style={{
                      backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: '4px',
                      padding: '2px 6px', fontSize: '9px'
                    }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: '32px 28px' }}>
        {p.summary && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: primaryColor, marginBottom: '8px' }}>About Me</h2>
            <p style={{ fontSize: '12px', color: '#374151', lineHeight: 1.7 }}>{p.summary}</p>
          </div>
        )}

        {exp.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: primaryColor, marginBottom: '12px' }}>Experience</h2>
            {exp.map((e, i) => (
              <div key={i} style={{ marginBottom: '14px', paddingLeft: '12px', borderLeft: `2px solid ${primaryColor}44` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <p style={{ fontWeight: 700, fontSize: '13px', margin: 0 }}>{e.position}</p>
                  <span style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: '8px' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</span>
                </div>
                <p style={{ color: primaryColor, fontSize: '11px', fontWeight: 600 }}>{e.company}{e.location && ` · ${e.location}`}</p>
                {e.description && <p style={{ color: '#4b5563', fontSize: '11px', lineHeight: 1.6, marginTop: '4px' }}>{e.description}</p>}
                {(e.achievements || []).filter(Boolean).map((a, j) => (
                  <p key={j} style={{ color: '#4b5563', fontSize: '11px', paddingLeft: '10px', position: 'relative', margin: '2px 0' }}>
                    <span style={{ position: 'absolute', left: 0, color: primaryColor }}>▸</span> {a}
                  </p>
                ))}
              </div>
            ))}
          </div>
        )}

        {edu.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: primaryColor, marginBottom: '12px' }}>Education</h2>
            {edu.map((e, i) => (
              <div key={i} style={{ marginBottom: '10px', paddingLeft: '12px', borderLeft: `2px solid ${primaryColor}44` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <p style={{ fontWeight: 700, fontSize: '12px', margin: 0 }}>{e.degree}{e.field && ` in ${e.field}`}</p>
                  <span style={{ fontSize: '10px', color: '#9ca3af' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</span>
                </div>
                <p style={{ color: primaryColor, fontSize: '11px', fontWeight: 600 }}>{e.institution}</p>
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <h2 style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: primaryColor, marginBottom: '12px' }}>Projects</h2>
            {projects.map((proj, i) => (
              <div key={i} style={{ marginBottom: '12px', padding: '10px', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                <p style={{ fontWeight: 700, fontSize: '12px', margin: 0, color: '#0f172a' }}>{proj.name}</p>
                {proj.description && <p style={{ fontSize: '11px', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>{proj.description}</p>}
                {proj.technologies?.length > 0 && (
                  <p style={{ fontSize: '10px', color: primaryColor, marginTop: '4px', fontWeight: 600 }}>{proj.technologies.join(' · ')}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Executive Template — premium dark header
export function ExecutiveTemplate({ resume, primaryColor }) {
  const p = resume?.personalInfo || {}
  const exp = resume?.experience || []
  const edu = resume?.education || []
  const skills = resume?.skills || []
  const certs = resume?.certifications || []

  const SectionTitle = ({ children }) => (
    <h2 style={{
      fontSize: '11px', fontWeight: 800, textTransform: 'uppercase',
      letterSpacing: '0.12em', color: '#0f172a',
      borderBottom: `2px solid ${primaryColor}`,
      paddingBottom: '6px', marginBottom: '14px'
    }}>{children}</h2>
  )

  return (
    <div style={{ fontFamily: 'inherit', background: '#fff', color: '#1e293b' }}>
      {/* Premium header */}
      <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#fff', padding: '40px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '30px', fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }}>{p.fullName || 'Your Name'}</h1>
            <p style={{ fontSize: '13px', color: primaryColor, fontWeight: 600, margin: '6px 0 14px', textTransform: 'uppercase', letterSpacing: '1.5px' }}>{p.jobTitle}</p>
            {p.summary && <p style={{ fontSize: '12px', opacity: 0.75, lineHeight: 1.7, maxWidth: '480px' }}>{p.summary}</p>}
          </div>
          <div style={{ textAlign: 'right', fontSize: '11px', opacity: 0.8, lineHeight: 2 }}>
            {p.email && <p style={{ margin: 0 }}>{p.email}</p>}
            {p.phone && <p style={{ margin: 0 }}>{p.phone}</p>}
            {p.location && <p style={{ margin: 0 }}>{p.location}</p>}
            {p.linkedin && <p style={{ margin: 0 }}>{p.linkedin}</p>}
          </div>
        </div>
      </div>
      <div style={{ height: '4px', backgroundColor: primaryColor }} />

      <div style={{ padding: '32px 48px' }}>
        {exp.length > 0 && (
          <div style={{ marginBottom: '28px' }}>
            <SectionTitle>Professional Experience</SectionTitle>
            {exp.map((e, i) => (
              <div key={i} style={{ marginBottom: '18px', display: 'grid', gridTemplateColumns: '180px 1fr', gap: '20px' }}>
                <div>
                  <p style={{ color: '#94a3b8', fontSize: '11px', margin: '0 0 2px' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</p>
                  <p style={{ color: primaryColor, fontWeight: 700, fontSize: '12px', margin: 0 }}>{e.company}</p>
                  {e.location && <p style={{ color: '#94a3b8', fontSize: '11px', margin: '2px 0 0' }}>{e.location}</p>}
                </div>
                <div>
                  <p style={{ fontWeight: 800, fontSize: '13px', margin: 0 }}>{e.position}</p>
                  {e.description && <p style={{ color: '#475569', fontSize: '12px', lineHeight: 1.6, marginTop: '4px' }}>{e.description}</p>}
                  {(e.achievements || []).filter(Boolean).map((a, j) => (
                    <p key={j} style={{ color: '#374151', fontSize: '12px', paddingLeft: '14px', position: 'relative', marginTop: '3px' }}>
                      <span style={{ position: 'absolute', left: 0, color: primaryColor, fontWeight: 700 }}>›</span> {a}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          <div>
            {edu.length > 0 && (
              <>
                <SectionTitle>Education</SectionTitle>
                {edu.map((e, i) => (
                  <div key={i} style={{ marginBottom: '14px' }}>
                    <p style={{ fontWeight: 700, fontSize: '12px', margin: 0 }}>{e.degree}{e.field && ` in ${e.field}`}</p>
                    <p style={{ color: primaryColor, fontSize: '11px', fontWeight: 600, margin: '2px 0' }}>{e.institution}</p>
                    <p style={{ color: '#94a3b8', fontSize: '11px', margin: 0 }}>
                      {e.startDate} – {e.current ? 'Present' : e.endDate}{e.gpa && ` · GPA ${e.gpa}`}
                    </p>
                  </div>
                ))}
              </>
            )}
            {certs.length > 0 && (
              <div style={{ marginTop: edu.length ? '20px' : 0 }}>
                <SectionTitle>Certifications</SectionTitle>
                {certs.map((c, i) => (
                  <div key={i} style={{ marginBottom: '10px' }}>
                    <p style={{ fontWeight: 700, fontSize: '12px', margin: 0 }}>{c.name}</p>
                    <p style={{ color: '#64748b', fontSize: '11px' }}>{c.issuer}{c.date && ` · ${c.date}`}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {skills.length > 0 && (
              <>
                <SectionTitle>Core Competencies</SectionTitle>
                {skills.map((s, i) => (
                  <div key={i} style={{ marginBottom: '10px' }}>
                    <p style={{ fontSize: '10px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 3px' }}>{s.category}</p>
                    <p style={{ fontSize: '12px', color: '#374151', margin: 0 }}>{s.items?.join(' · ')}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
