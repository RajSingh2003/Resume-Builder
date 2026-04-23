import { useEffect, useState } from 'react'
import Sidebar from '../components/common/Sidebar'
import api from '../utils/api'
import { FiUsers, FiFileText, FiUserCheck, FiTrendingUp, FiTrash2, FiToggleLeft, FiToggleRight, FiShield } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function AdminPage() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const fetchData = async () => {
    setLoading(true)
    try {
      const [dashRes, usersRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/users')
      ])
      setStats(dashRes.data.stats)
      setUsers(usersRes.data.users)
    } catch (err) {
      toast.error('Failed to load admin data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  const handleToggle = async (id) => {
    try {
      const res = await api.put(`/admin/users/${id}/toggle-status`)
      setUsers(users.map(u => u._id === id ? { ...u, isActive: res.data.user.isActive } : u))
      toast.success(res.data.message)
    } catch { toast.error('Failed to update user') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Permanently delete this user and all their data?')) return
    try {
      await api.delete(`/admin/users/${id}`)
      setUsers(users.filter(u => u._id !== id))
      toast.success('User deleted')
    } catch { toast.error('Failed to delete user') }
  }

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="card p-5">
      <div className={`${color} mb-3 w-10 h-10 rounded-xl bg-current/10 flex items-center justify-center`}>
        <Icon size={20} className={color} />
      </div>
      <div className="font-display text-2xl font-bold text-white">{value ?? '—'}</div>
      <div className="text-slate-400 text-sm mt-0.5">{label}</div>
    </div>
  )

  return (
    <Sidebar>
      <div className="p-6 md:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-amber-900/30 border border-amber-700/30 flex items-center justify-center">
            <FiShield className="text-amber-400" size={20} />
          </div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400 text-sm">Manage users and monitor platform usage</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-slate-900 rounded-xl p-1 border border-slate-800 w-fit">
          {['overview', 'users'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all
                ${activeTab === tab ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}>
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : activeTab === 'overview' ? (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon={FiUsers} label="Total Users" value={stats?.totalUsers} color="text-primary-400" />
              <StatCard icon={FiFileText} label="Total Resumes" value={stats?.totalResumes} color="text-violet-400" />
              <StatCard icon={FiUserCheck} label="Active Users" value={stats?.activeUsers} color="text-emerald-400" />
              <StatCard icon={FiTrendingUp} label="New This Month" value={stats?.newUsersThisMonth} color="text-amber-400" />
            </div>

            {/* Recent users */}
            <div className="card p-6">
              <h2 className="section-title mb-5">Recent Registrations</h2>
              <div className="space-y-3">
                {stats?.recentUsers?.slice(0, 8).map(u => (
                  <div key={u._id} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-900 flex items-center justify-center text-primary-300 text-sm font-bold">
                        {u.name?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`badge ${u.isActive ? 'badge-success' : 'badge-danger'}`}>
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                      <span className="text-xs text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Users table */
          <div className="card overflow-hidden">
            <div className="p-5 border-b border-slate-800">
              <h2 className="section-title">All Users</h2>
              <p className="text-slate-500 text-sm mt-1">{users.length} total users</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">User</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Joined</th>
                    <th className="text-right px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} className="border-b border-slate-800/60 hover:bg-slate-800/30 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary-900 flex items-center justify-center text-primary-300 text-sm font-bold flex-shrink-0">
                            {u.name?.[0]?.toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-200">{u.name}</p>
                            <p className="text-xs text-slate-500">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`badge ${u.isActive ? 'badge-success' : 'badge-danger'}`}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-slate-400">
                        {new Date(u.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => handleToggle(u._id)}
                            className="p-2 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                            title={u.isActive ? 'Deactivate' : 'Activate'}>
                            {u.isActive ? <FiToggleRight size={18} className="text-emerald-400" /> : <FiToggleLeft size={18} />}
                          </button>
                          <button onClick={() => handleDelete(u._id)}
                            className="p-2 rounded-lg hover:bg-red-950/40 text-slate-500 hover:text-red-400 transition-colors">
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && (
                <div className="text-center py-12 text-slate-500">No users found</div>
              )}
            </div>
          </div>
        )}
      </div>
    </Sidebar>
  )
}
