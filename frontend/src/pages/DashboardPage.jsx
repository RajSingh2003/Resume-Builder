import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchResumes, createResume, deleteResume, duplicateResume } from '../store/resumeSlice'
import Sidebar from '../components/common/Sidebar'
import ResumeCard from '../components/dashboard/ResumeCard'
import EmptyState from '../components/common/EmptyState'
import ConfirmDialog from '../components/common/ConfirmDialog'
import { SkeletonCard } from '../components/common/Spinner'
import {
  FiPlus, FiFileText, FiLayout, FiClock,
  FiTrendingUp, FiSearch
} from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { resumes, loading } = useSelector(s => s.resume)
  const { user } = useSelector(s => s.auth)

  const [search, setSearch] = useState('')
  const [deleteId, setDeleteId] = useState(null)

  useEffect(() => { dispatch(fetchResumes()) }, [])

  const filtered = resumes.filter(r =>
    r.title?.toLowerCase().includes(search.toLowerCase()) ||
    r.template?.toLowerCase().includes(search.toLowerCase())
  )

  const handleCreate = async () => {
    const res = await dispatch(createResume({ title: 'Untitled Resume' }))
    if (!res.error) {
      toast.success('New resume created!')
      navigate(`/resume/${res.payload.resume._id}`)
    } else {
      toast.error('Failed to create resume')
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    const res = await dispatch(deleteResume(deleteId))
    if (!res.error) toast.success('Resume deleted')
    else toast.error('Failed to delete resume')
    setDeleteId(null)
  }

  const handleDuplicate = async (id) => {
    const res = await dispatch(duplicateResume(id))
    if (!res.error) toast.success('Resume duplicated!')
    else toast.error('Failed to duplicate resume')
  }

  const stats = [
    { label: 'Total Resumes', value: resumes.length, icon: FiFileText, color: 'text-primary-400', bg: 'bg-primary-900/20' },
    { label: 'Templates Used', value: new Set(resumes.map(r => r.template)).size, icon: FiLayout, color: 'text-violet-400', bg: 'bg-violet-900/20' },
    { label: 'Last Updated', value: resumes.length ? new Date(resumes[0]?.lastModified).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—', icon: FiClock, color: 'text-emerald-400', bg: 'bg-emerald-900/20' },
    { label: 'Account Plan', value: 'Free', icon: FiTrendingUp, color: 'text-amber-400', bg: 'bg-amber-900/20' },
  ]

  return (
    <Sidebar>
      <div className="p-6 md:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-1">My Resumes</h1>
            <p className="text-slate-400 text-sm">
              Welcome back, <span className="text-slate-300 font-medium">{user?.name}</span>
            </p>
          </div>
          <button onClick={handleCreate} className="btn-primary self-start sm:self-auto">
            <FiPlus size={18} /> New Resume
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {stats.map(s => (
            <div key={s.label} className="card p-4 md:p-5">
              <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon size={18} className={s.color} />
              </div>
              <div className="font-display font-bold text-lg md:text-xl text-white">{s.value}</div>
              <div className="text-slate-500 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search bar */}
        {resumes.length > 3 && (
          <div className="relative mb-6">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              className="input pl-11"
              placeholder="Search resumes by title or template..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
          </div>
        ) : resumes.length === 0 ? (
          <div className="card">
            <EmptyState
              icon={FiFileText}
              title="No resumes yet"
              description="Create your first professional resume and start your job search journey."
              action={
                <button onClick={handleCreate} className="btn-primary">
                  <FiPlus size={16} /> Create Your First Resume
                </button>
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Create new card */}
            <button
              onClick={handleCreate}
              className="min-h-[240px] rounded-2xl border-2 border-dashed border-slate-700
                hover:border-primary-600/60 hover:bg-primary-950/10 transition-all duration-200
                flex flex-col items-center justify-center gap-3 text-slate-600
                hover:text-primary-400 group"
            >
              <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-current flex items-center justify-center
                group-hover:scale-110 transition-transform duration-200">
                <FiPlus size={24} />
              </div>
              <span className="font-semibold text-sm">New Resume</span>
            </button>

            {filtered.map(resume => (
              <ResumeCard
                key={resume._id}
                resume={resume}
                onDelete={(id) => setDeleteId(id)}
                onDuplicate={handleDuplicate}
              />
            ))}

            {filtered.length === 0 && search && (
              <div className="col-span-full text-center py-12 text-slate-500">
                No resumes match "{search}"
              </div>
            )}
          </div>
        )}
      </div>

      {/* Delete confirm dialog */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Resume"
        message="Are you sure you want to delete this resume? This action cannot be undone and all data will be permanently lost."
        confirmLabel="Delete Resume"
        danger
      />
    </Sidebar>
  )
}
