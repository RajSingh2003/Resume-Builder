import { useState } from 'react'
import { FiMenu, FiEye, FiEyeOff } from 'react-icons/fi'

const DEFAULT_SECTIONS = [
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'languages', label: 'Languages' },
]

export default function SectionOrderEditor({ order = [], onChange }) {
  const sections = order.length > 0
    ? order.filter(id => id !== 'personalInfo').map(id => DEFAULT_SECTIONS.find(s => s.id === id) || { id, label: id })
    : DEFAULT_SECTIONS

  const [dragging, setDragging] = useState(null)
  const [dragOver, setDragOver] = useState(null)

  const handleDragStart = (e, index) => {
    setDragging(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    setDragOver(index)
  }

  const handleDrop = (e, dropIndex) => {
    e.preventDefault()
    if (dragging === null || dragging === dropIndex) return
    const newSections = [...sections]
    const [moved] = newSections.splice(dragging, 1)
    newSections.splice(dropIndex, 0, moved)
    onChange(['personalInfo', ...newSections.map(s => s.id)])
    setDragging(null)
    setDragOver(null)
  }

  return (
    <div className="p-4">
      <div className="mb-4">
        <h3 className="font-display font-semibold text-white mb-1">Section Order</h3>
        <p className="text-slate-400 text-xs">Drag to reorder sections in your resume</p>
      </div>
      <div className="space-y-2">
        {sections.map((section, index) => (
          <div
            key={section.id}
            draggable
            onDragStart={e => handleDragStart(e, index)}
            onDragOver={e => handleDragOver(e, index)}
            onDrop={e => handleDrop(e, index)}
            onDragEnd={() => { setDragging(null); setDragOver(null) }}
            className={`flex items-center gap-3 p-3 rounded-xl border cursor-grab active:cursor-grabbing
              transition-all duration-150 select-none
              ${dragOver === index ? 'border-primary-500 bg-primary-950/30 scale-[1.02]' : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'}
              ${dragging === index ? 'opacity-40' : 'opacity-100'}`}
          >
            <FiMenu size={15} className="text-slate-600 flex-shrink-0" />
            <span className="text-sm text-slate-300 font-medium flex-1">{section.label}</span>
            <span className="text-xs text-slate-600">#{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
