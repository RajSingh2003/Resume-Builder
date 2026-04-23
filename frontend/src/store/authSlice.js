import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../utils/api'

/* ── Helpers ───────────────────────────────────────────────────────────── */
const persist = (token, user) => {
  localStorage.setItem('token', token)
  localStorage.setItem('user',  JSON.stringify(user))
}
const clear = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}
const stored = {
  token: localStorage.getItem('token'),
  user:  JSON.parse(localStorage.getItem('user') || 'null'),
}

/* ── Thunks ────────────────────────────────────────────────────────────── */
export const register = createAsyncThunk(
  'auth/register',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/register', data)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Registration failed')
    }
  }
)

export const login = createAsyncThunk(
  'auth/login',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/login', data)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Login failed')
    }
  }
)

export const getMe = createAsyncThunk(
  'auth/getMe',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/auth/me')
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message)
    }
  }
)

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.put('/auth/profile', data)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Profile update failed')
    }
  }
)

/* ── Slice ─────────────────────────────────────────────────────────────── */
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user:            stored.user,
    token:           stored.token,
    isAuthenticated: !!stored.token,
    loading:         false,
    error:           null,
  },
  reducers: {
    logout: state => {
      state.user            = null
      state.token           = null
      state.isAuthenticated = false
      clear()
    },
    clearError: state => { state.error = null },
  },
  extraReducers: builder => {
    const onAuthSuccess = (state, { payload }) => {
      state.loading         = false
      state.user            = payload.user
      state.token           = payload.token
      state.isAuthenticated = true
      persist(payload.token, payload.user)
    }
    const onPending  = state => { state.loading = true; state.error = null }
    const onRejected = (state, { payload }) => { state.loading = false; state.error = payload }

    builder
      .addCase(register.pending,   onPending)
      .addCase(register.fulfilled, onAuthSuccess)
      .addCase(register.rejected,  onRejected)

      .addCase(login.pending,   onPending)
      .addCase(login.fulfilled, onAuthSuccess)
      .addCase(login.rejected,  onRejected)

      .addCase(getMe.fulfilled, (state, { payload }) => {
        state.user            = payload.user
        state.isAuthenticated = true
      })
      .addCase(getMe.rejected, state => {
        state.user = null; state.token = null; state.isAuthenticated = false
        clear()
      })

      .addCase(updateProfile.pending,   onPending)
      .addCase(updateProfile.fulfilled, (state, { payload }) => {
        state.loading = false
        state.user    = payload.user
        localStorage.setItem('user', JSON.stringify(payload.user))
      })
      .addCase(updateProfile.rejected, onRejected)
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
