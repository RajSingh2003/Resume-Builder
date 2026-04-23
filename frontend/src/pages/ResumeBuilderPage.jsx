import { useEffect, useState, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchResume, updateResume, updateCurrentResume } from '../store/resumeSlice'
import Sidebar from '../components/common/Sidebar'
import ResumeForm from '../components/resume/ResumeForm'
import ResumePreview from '../components/resume/ResumePreview'
import TemplateSelector from '../components/resume/TemplateSelector'
import ThemeCustomizer from '../components/resume/ThemeCustomizer'
import AIAssistant from '../components/resume/AIAssistant'
import SectionOrderEditor from '../components/resume/SectionOrderEditor'
import { PageLoader } from '../components/common/Spinner'
import { generatePDF } from '../utils/pdfGenerator'
import {
  FiSave, FiDownload, FiEye, FiEdit2, FiLayout,
  FiSliders, FiZap, FiArrowLeft, FiCheck, FiList, FiMonitor
} from 'react-icons/fi'
import toast from 'react-hot-toast'

const TABS = [
  { id: 'edit',     icon: FiEdit2,   label: 'Edit'     },
  { id: 'template', icon: FiLayout,  label: 'Template' },
  { id: 'theme',    icon: FiSliders, label: 'Theme'    },
  { id: 'order',    icon: FiList,    label: 'Order'    },
  { id: 'ai',       icon: FiZap,     label: 'AI'       },
]

const AUTO_SAVE_DELAY = 2000

export default function ResumeBuilderPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentResume, loading, saving } = useSelector(s => s.resume)

  const [activeTab, setActiveTab]   = useState('edit')
  const [previewMode, setPreviewMode] = useState(false)
  const [saveStatus, setSaveStatus]  = useState('saved')

  // Use a ref to always hold the latest resume without stale closure issues
  const resumeRef    = useRef(currentResume)
  const autoSaveRef  = useRef(null)

  useEffect(() => { resumeRef.current = currentResume }, [currentResume])

  useEffect(() => {
    if (id) dispatch(fetchResume(id))
    return () => { if (autoSaveRef.current) clearTimeout(autoSaveRef.current) }
  }, [id])

  // Debounced auto-save — always reads from the ref so it uses the latest state
  const scheduleAutoSave = useCallback(() => {
    setSaveStatus('unsaved')
    if (autoSaveRef.current) clearTimeout(autoSaveRef.current)
    autoSaveRef.current = setTimeout(async () => {
      const latest = resumeRef.current
      if (!latest) return
      setSaveStatus('saving')
      const res = await dispatch(updateResume({ id: latest._id, data: latest }))
      setSaveStatus(res.error ? 'unsaved' : 'saved')
    }, AUTO_SAVE_DELAY)
  }, [dispatch])

  const handleFieldChange = useCallback((updates) => {
    dispatch(updateCurrentResume(updates))
    scheduleAutoSave()
  }, [dispatch, scheduleAutoSave])

  const handleManualSave = async () => {
    const latest = resumeRef.current
    if (!latest) return
    if (autoSaveRef.current) clearTimeout(autoSaveRef.current)
    setSaveStatus('saving')
    const res = await dispatch(updateResume({ id: latest._id, data: latest }))
    if (!res.error) {
      setSaveStatus('saved')
      toast.success('Resume saved!')
    } else {
      setSaveStatus('unsaved')
      toast.error('Save failed — check your connection')
    }
  }

  const handleDownloadPDF = async () => {
    const toastId = toast.loading('Generating PDF…')
    try {
      const name = resumeRef.current?.personalInfo?.fullName || 'resume'
      await generatePDF('resume-preview-content', name)
      toast.success('PDF downloaded!', { id: toastId })
    } catch {
      toast.error('PDF generation failed', { id: toastId })
    }
  }

  /* ── Early returns ──────────────────────────────────────── */
  if (loading && !currentResume) {
    return <Sidebar><PageLoader message="Loading your resume…" /></Sidebar>
  }
  if (!currentResume) return null

  /* ── Sub-components ─────────────────────────────────────── */
  const SaveIndicator = () => (
    <span className="flex items-center gap-1 text-xs">
      {saveStatus === 'saved'   && <><FiCheck size={11} className="text-emerald-500"/><span className="text-emerald-500">Saved</span></>}
      {saveStatus === 'saving'  && <span className="text-slate-500 animate-pulse">Saving…</span>}
      {saveStatus === 'unsaved' && <span className="text-amber-400">Unsaved</span>}
    </span>
  )

  return (
    <Sidebar>
      <div className="flex flex-col h-full">

        {/* ── Top toolbar ───────────────────────────────────────── */}
        <header className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-900/70 flex-shrink-0 gap-3 flex-wrap">

          {/* Back + title */}
          <div className="flex items-center gap-2 min-w-0">
            <button onClick={() => navigate('/dashboard')} className="btn-ghost p-2 flex-shrink-0" title="Back">
              <FiArrowLeft size={17}/>
            </button>
            <div className="min-w-0">
              <p className="font-semibold text-white text-sm truncate max-w-[130px] md:max-w-[260px] leading-tight">
                {currentResume.title || 'Untitled Resume'}
              </p>
              <SaveIndicator/>
            </div>
          </div>

          {/* Desktop tab strip */}
          <nav className="hidden md:flex items-center bg-slate-900 rounded-xl p-1 border border-slate-800 gap-0.5">
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                  ${activeTab === tab.id ? 'bg-primary-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}>
                <tab.icon size={12}/>{tab.label}
              </button>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button onClick={() => setPreviewMode(p => !p)}
              className={`btn-ghost text-sm ${previewMode ? 'text-primary-400' : ''}`} title="Toggle preview">
              {previewMode ? <FiMonitor size={16}/> : <FiEye size={16}/>}
              <span className="hidden sm:inline">{previewMode ? 'Edit' : 'Preview'}</span>
            </button>
            <button onClick={handleManualSave} disabled={saving || saveStatus === 'saved'}
              className="btn-secondary text-sm" title="Save">
              <FiSave size={14}/>
              <span className="hidden sm:inline">Save</span>
            </button>
            <button onClick={handleDownloadPDF} className="btn-primary text-sm" title="Download PDF">
              <FiDownload size={14}/>
              <span className="hidden sm:inline">PDF</span>
            </button>
          </div>
        </header>

        {/* ── Mobile tab strip ──────────────────────────────────── */}
        <div className="md:hidden flex border-b border-slate-800 bg-slate-900/40 overflow-x-auto flex-shrink-0 scrollbar-none">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors flex-shrink-0
                ${activeTab === tab.id ? 'border-primary-500 text-primary-300' : 'border-transparent text-slate-400'}`}>
              <tab.icon size={12}/>{tab.label}
            </button>
          ))}
        </div>

        {/* ── Split view ────────────────────────────────────────── */}
        <div className="flex-1 flex overflow-hidden">

          {/* Left — editor */}
          {!previewMode && (
            <aside className="w-full md:w-[420px] lg:w-[460px] flex-shrink-0 overflow-y-auto border-r border-slate-800 bg-slate-950/40">
              {activeTab === 'edit'     && <ResumeForm resume={currentResume} onChange={handleFieldChange}/>}
              {activeTab === 'template' && (
                <TemplateSelector current={currentResume.template}
                  onChange={t => handleFieldChange({ template: t })}/>
              )}
              {activeTab === 'theme'    && (
                <ThemeCustomizer theme={currentResume.theme}
                  onChange={theme => handleFieldChange({ theme })}/>
              )}
              {activeTab === 'order'    && (
                <SectionOrderEditor order={currentResume.sectionOrder}
                  onChange={order => handleFieldChange({ sectionOrder: order })}/>
              )}
              {activeTab === 'ai'       && (
                <AIAssistant resume={currentResume} onApply={handleFieldChange}/>
              )}
            </aside>
          )}

          {/* Right — live preview */}
          <main className={`flex-1 overflow-auto bg-slate-950 flex items-start justify-center py-8 px-4
            ${previewMode ? 'w-full' : 'hidden md:flex'}`}>
            <div className="w-full max-w-[794px]">
              <ResumePreview resume={currentResume}/>
            </div>
          </main>
        </div>
      </div>
    </Sidebar>
  )
}
