import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateProfile } from '../store/authSlice'
import Sidebar from '../components/common/Sidebar'
import api from '../utils/api'
import { FiUser, FiMail, FiLock, FiSave, FiShield } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user } = useSelector(s => s.auth)
  const dispatch = useDispatch()

  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '' })
  const [passForm, setPassForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPass, setSavingPass] = useState(false)

  const handleProfileSave = async (e) => {
    e.preventDefault()
    setSavingProfile(true)
    const res = await dispatch(updateProfile(profileForm))
    setSavingProfile(false)
    if (!res.error) toast.success('Profile updated!')
    else toast.error('Failed to update profile')
  }

  const handlePassSave = async (e) => {
    e.preventDefault()
    if (passForm.newPassword !== passForm.confirmPassword) return toast.error('Passwords do not match')
    if (passForm.newPassword.length < 6) return toast.error('Password must be at least 6 characters')
    setSavingPass(true)
    try {
      await api.put('/auth/change-password', { currentPassword: passForm.currentPassword, newPassword: passForm.newPassword })
      toast.success('Password changed!')
      setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password')
    } finally {
      setSavingPass(false)
    }
  }

  return (
    <Sidebar>
      <div className="p-6 md:p-8 max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">Profile Settings</h1>
          <p className="text-slate-400">Manage your account information and security</p>
        </div>

        {/* Avatar */}
        <div className="card p-6 mb-5 flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-primary-800 flex items-center justify-center text-primary-200 text-3xl font-bold flex-shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-white text-lg">{user?.name}</p>
            <p className="text-slate-400 text-sm">{user?.email}</p>
            <span className={`badge mt-2 ${user?.role === 'admin' ? 'badge-warning' : 'badge-primary'}`}>
              {user?.role === 'admin' ? '⚡ Admin' : '👤 User'}
            </span>
          </div>
        </div>

        {/* Profile form */}
        <div className="card p-6 mb-5">
          <h2 className="section-title mb-5">
            <FiUser className="text-primary-400" /> Personal Information
          </h2>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <input className="input" type="text" value={profileForm.name}
                onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} required />
            </div>
            <div>
              <label className="label">Email Address</label>
              <input className="input" type="email" value={profileForm.email}
                onChange={e => setProfileForm({ ...profileForm, email: e.target.value })} required />
            </div>
            <button type="submit" disabled={savingProfile} className="btn-primary">
              <FiSave size={15} />
              {savingProfile ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Password form */}
        <div className="card p-6">
          <h2 className="section-title mb-5">
            <FiShield className="text-primary-400" /> Change Password
          </h2>
          <form onSubmit={handlePassSave} className="space-y-4">
            <div>
              <label className="label">Current Password</label>
              <input className="input" type="password" placeholder="••••••••"
                value={passForm.currentPassword}
                onChange={e => setPassForm({ ...passForm, currentPassword: e.target.value })} required />
            </div>
            <div>
              <label className="label">New Password</label>
              <input className="input" type="password" placeholder="Min 6 characters"
                value={passForm.newPassword}
                onChange={e => setPassForm({ ...passForm, newPassword: e.target.value })} required />
            </div>
            <div>
              <label className="label">Confirm New Password</label>
              <input className="input" type="password" placeholder="Repeat new password"
                value={passForm.confirmPassword}
                onChange={e => setPassForm({ ...passForm, confirmPassword: e.target.value })} required />
            </div>
            <button type="submit" disabled={savingPass} className="btn-primary">
              <FiLock size={15} />
              {savingPass ? 'Changing...' : 'Change Password'}
            </button>
          </form>
        </div>
      </div>
    </Sidebar>
  )
}
