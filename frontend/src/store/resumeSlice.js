import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../utils/api'

/* ── Async Thunks ──────────────────────────────────────────────────────── */

export const fetchResumes = createAsyncThunk(
  'resume/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/resumes')
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load resumes')
    }
  }
)

export const fetchResume = createAsyncThunk(
  'resume/fetchOne',
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/resumes/${id}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Resume not found')
    }
  }
)

export const createResume = createAsyncThunk(
  'resume/create',
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post('/resumes', data)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create resume')
    }
  }
)

export const updateResume = createAsyncThunk(
  'resume/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/resumes/${id}`, data)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to save resume')
    }
  }
)

export const deleteResume = createAsyncThunk(
  'resume/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/resumes/${id}`)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete resume')
    }
  }
)

export const duplicateResume = createAsyncThunk(
  'resume/duplicate',
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.post(`/resumes/${id}/duplicate`)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to duplicate resume')
    }
  }
)

/* ── Slice ─────────────────────────────────────────────────────────────── */

const initialState = {
  resumes:       [],
  currentResume: null,
  loading:       false,
  saving:        false,
  error:         null,
}

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    setCurrentResume:   (state, action) => { state.currentResume = action.payload },
    // Shallow-merge top-level keys (personalInfo, experience, theme, etc.)
    updateCurrentResume: (state, action) => {
      if (state.currentResume) {
        state.currentResume = { ...state.currentResume, ...action.payload }
      }
    },
    clearCurrentResume: (state) => { state.currentResume = null },
    clearError:         (state) => { state.error = null },
  },
  extraReducers: builder => {
    /* fetchResumes */
    builder
      .addCase(fetchResumes.pending,   state => { state.loading = true; state.error = null })
      .addCase(fetchResumes.fulfilled, (state, { payload }) => {
        state.loading = false
        state.resumes = payload.resumes
      })
      .addCase(fetchResumes.rejected,  (state, { payload }) => {
        state.loading = false
        state.error   = payload
      })

    /* fetchResume */
    builder
      .addCase(fetchResume.pending,   state => { state.loading = true; state.error = null })
      .addCase(fetchResume.fulfilled, (state, { payload }) => {
        state.loading        = false
        state.currentResume  = payload.resume
      })
      .addCase(fetchResume.rejected,  (state, { payload }) => {
        state.loading = false
        state.error   = payload
      })

    /* createResume */
    builder
      .addCase(createResume.fulfilled, (state, { payload }) => {
        state.resumes.unshift(payload.resume)
        state.currentResume = payload.resume
      })

    /* updateResume */
    builder
      .addCase(updateResume.pending,   state => { state.saving = true })
      .addCase(updateResume.fulfilled, (state, { payload }) => {
        state.saving        = false
        state.currentResume = payload.resume
        const idx = state.resumes.findIndex(r => r._id === payload.resume._id)
        if (idx !== -1) state.resumes[idx] = payload.resume
      })
      .addCase(updateResume.rejected,  state => { state.saving = false })

    /* deleteResume */
    builder
      .addCase(deleteResume.fulfilled, (state, { payload: id }) => {
        state.resumes = state.resumes.filter(r => r._id !== id)
        if (state.currentResume?._id === id) state.currentResume = null
      })

    /* duplicateResume */
    builder
      .addCase(duplicateResume.fulfilled, (state, { payload }) => {
        state.resumes.unshift(payload.resume)
      })
  },
})

export const { setCurrentResume, updateCurrentResume, clearCurrentResume, clearError } = resumeSlice.actions
export default resumeSlice.reducer
