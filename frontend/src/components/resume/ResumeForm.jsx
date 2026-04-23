import { useState } from 'react'
import {
  FiUser, FiBook, FiBriefcase, FiCode, FiFolder,
  FiAward, FiGlobe, FiChevronDown, FiChevronUp
} from 'react-icons/fi'
import PersonalInfoForm from './forms/PersonalInfoForm'
import EducationForm from './forms/EducationForm'
import ExperienceForm from './forms/ExperienceForm'
import SkillsForm from './forms/SkillsForm'
import ProjectsForm from './forms/ProjectsForm'
import CertificationsForm from './forms/CertificationsForm'
import LanguagesForm from './forms/LanguagesForm'

const SECTIONS = [
  { id: 'personal',        icon: FiUser,      label: 'Personal Info',    key: 'personalInfo' },
  { id: 'experience',      icon: FiBriefcase, label: 'Experience',        key: 'experience' },
  { id: 'education',       icon: FiBook,      label: 'Education',         key: 'education' },
  { id: 'skills',          icon: FiCode,      label: 'Skills',            key: 'skills' },
  { id: 'projects',        icon: FiFolder,    label: 'Projects',          key: 'projects' },
  { id: 'certifications',  icon: FiAward,     label: 'Certifications',    key: 'certifications' },
  { id: 'languages',       icon: FiGlobe,     label: 'Languages',         key: 'languages' },
]

export default function ResumeForm({ resume, onChange }) {
  const [openSection, setOpenSection] = useState('personal')

  const toggle = (id) => setOpenSection(openSection === id ? null : id)

  const handlePersonalChange = (field, value) =>
    onChange({ personalInfo: { ...resume.personalInfo, [field]: value } })

  const handleArrayChange = (key, value) => onChange({ [key]: value })

  const sectionForms = {
    personal:       <PersonalInfoForm data={resume.personalInfo} onChange={handlePersonalChange} />,
    experience:     <ExperienceForm data={resume.experience} onChange={v => handleArrayChange('experience', v)} />,
    education:      <EducationForm data={resume.education} onChange={v => handleArrayChange('education', v)} />,
    skills:         <SkillsForm data={resume.skills} onChange={v => handleArrayChange('skills', v)} />,
    projects:       <ProjectsForm data={resume.projects} onChange={v => handleArrayChange('projects', v)} />,
    certifications: <CertificationsForm data={resume.certifications} onChange={v => handleArrayChange('certifications', v)} />,
    languages:      <LanguagesForm data={resume.languages} onChange={v => handleArrayChange('languages', v)} />,
  }

  const sectionCount = (section) => {
    switch (section.id) {
      case 'personal': return null
      case 'experience': return resume.experience?.length || 0
      case 'education': return resume.education?.length || 0
      case 'skills': return resume.skills?.length || 0
      case 'projects': return resume.projects?.length || 0
      case 'certifications': return resume.certifications?.length || 0
      case 'languages': return resume.languages?.length || 0
      default: return null
    }
  }

  return (
    <div className="p-4 space-y-2">
      {/* Resume title */}
      <div className="mb-5">
        <label className="label">Resume Title</label>
        <input
          type="text"
          className="input"
          value={resume.title || ''}
          onChange={e => onChange({ title: e.target.value })}
          placeholder="e.g. Software Engineer Resume"
        />
      </div>

      {/* Accordion sections */}
      {SECTIONS.map(section => {
        const isOpen = openSection === section.id
        const count = sectionCount(section)

        return (
          <div key={section.id} className="border border-slate-800 rounded-xl overflow-hidden">
            <button
              onClick={() => toggle(section.id)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
                  ${isOpen ? 'bg-primary-600/20 border border-primary-600/30' : 'bg-slate-800'}`}>
                  <section.icon size={14} className={isOpen ? 'text-primary-400' : 'text-slate-500'} />
                </div>
                <span className="font-medium text-slate-200 text-sm">{section.label}</span>
                {count !== null && count > 0 && (
                  <span className="badge badge-primary text-xs">{count}</span>
                )}
              </div>
              {isOpen
                ? <FiChevronUp size={15} className="text-slate-500 flex-shrink-0" />
                : <FiChevronDown size={15} className="text-slate-500 flex-shrink-0" />
              }
            </button>

            {isOpen && (
              <div className="border-t border-slate-800 p-4 bg-slate-950/40 animate-fade-in">
                {sectionForms[section.id]}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
