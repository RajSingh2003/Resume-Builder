# 🚀 ResumeForge — AI-Powered Resume Builder

A production-ready full-stack MERN application for building professional, ATS-optimised resumes with AI assistance, live preview, theme customisation, and one-click PDF export.

---

## 📁 Project Structure

```
resume-builder/
├── backend/                    Node.js + Express + MongoDB API
│   ├── config/                 Cloudinary & DB config
│   ├── controllers/            Route handlers (auth, resume, admin)
│   ├── middleware/             JWT auth, validation, error handler
│   ├── models/                 User & Resume Mongoose schemas
│   ├── routes/                 Express routers
│   ├── seed.js                 Demo data seeder
│   └── server.js               Entry point
├── frontend/                   React + Vite SPA
│   └── src/
│       ├── components/
│       │   ├── common/         Sidebar, Modal, ConfirmDialog, Spinner, EmptyState
│       │   ├── dashboard/      ResumeCard
│       │   └── resume/
│       │       ├── forms/      PersonalInfo, Education, Experience, Skills,
│       │       │               Projects, Certifications, Languages
│       │       └── templates/  Modern, Classic, Minimal, Creative, Executive
│       ├── hooks/              useDebounce, useLocalStorage
│       ├── pages/              Landing, Login, Register, Dashboard, Builder,
│       │                       Templates, Profile, Admin, 404
│       ├── store/              Redux Toolkit — auth + resume slices
│       └── utils/              Axios API client, PDF generator, helpers
├── docker-compose.yml
├── package.json                Root workspace scripts
└── README.md
```

---

## ⚡ Quick Start (Local)

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally **or** a MongoDB Atlas connection string

### 1. Install dependencies

```bash
npm run install:all
# or manually:
cd backend  && npm install
cd ../frontend && npm install
```

### 2. Configure backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resumebuilder
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRE=7d

# Optional — for profile image uploads
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 3. Seed demo accounts (optional)

```bash
npm run seed
# Creates:  admin@demo.com / admin123
#           user@demo.com  / user123
```

### 4. Start both servers

**Terminal 1 — backend**
```bash
npm run dev:backend
# → http://localhost:5000
```

**Terminal 2 — frontend**
```bash
npm run dev:frontend
# → http://localhost:5173
```

---

## 🐳 Docker (full stack)

```bash
cp backend/.env.example backend/.env
# edit backend/.env with your values

npm run docker:up
# → App: http://localhost
# → API: http://localhost:5000/api
```

Stop:
```bash
npm run docker:down
```

---

## 🌟 Feature Overview

### Authentication
| Feature | Detail |
|---------|--------|
| Registration / Login | Email + password, bcrypt hashing |
| JWT tokens | 7-day expiry, stored in localStorage |
| Protected routes | React guard components + Express middleware |
| Role-based access | `user` and `admin` roles |

### Resume Builder
| Feature | Detail |
|---------|--------|
| Sections | Personal Info, Experience, Education, Skills, Projects, Certifications, Languages |
| Live preview | Split-screen, updates as you type |
| Auto-save | Debounced 2 s after last edit |
| Manual save | Save button + keyboard shortcut |
| PDF export | html2canvas + jsPDF, multi-page A4 |
| Drag & drop order | Reorder resume sections |
| 5 Templates | Modern, Classic, Minimal, Creative, Executive |
| Theme | 10 accent colours + custom hex, 6 font families, 3 font sizes |
| AI Assistant | Claude-powered suggestions (summary, bullets, skills) |

### Admin Dashboard
| Feature | Detail |
|---------|--------|
| Stats | Total users, resumes, active users, new this month |
| User management | View, activate/deactivate, delete |
| Recent activity | Latest registrations |

---

## 📡 API Reference

### Auth  `POST /api/auth/...`
| Method | Path | Body | Auth |
|--------|------|------|------|
| POST | `/register` | `{name, email, password}` | — |
| POST | `/login` | `{email, password}` | — |
| GET | `/me` | — | ✅ |
| PUT | `/profile` | `{name, email}` | ✅ |
| PUT | `/change-password` | `{currentPassword, newPassword}` | ✅ |

### Resumes  `/api/resumes/...`
| Method | Path | Auth |
|--------|------|------|
| GET | `/` | ✅ |
| POST | `/` | ✅ |
| GET | `/:id` | ✅ |
| PUT | `/:id` | ✅ |
| DELETE | `/:id` | ✅ |
| POST | `/:id/duplicate` | ✅ |
| GET | `/public/:id` | — |

### Admin  `/api/admin/...`  (admin role only)
| Method | Path |
|--------|------|
| GET | `/dashboard` |
| GET | `/users` |
| PUT | `/users/:id/toggle-status` |
| DELETE | `/users/:id` |
| GET | `/resumes` |

---

## 🎨 Templates

| Name | Style | Best For |
|------|-------|----------|
| **Modern** | Bold colour header, clean body | Tech, product, design |
| **Classic** | Single-column, double-rule header | Traditional industries |
| **Minimal** | Light typography grid | Startups, creative |
| **Creative** | Colour sidebar with skills | Designers, marketers |
| **Executive** | Dark gradient header, two-column | Senior / leadership roles |

---

## 🚀 Production Deployment

### Backend (Railway / Render / Heroku)

Set environment variables from `.env.example` in your hosting dashboard, then:

```bash
cd backend && npm start
```

### Frontend (Vercel / Netlify)

```bash
cd frontend
VITE_API_URL=https://your-backend.railway.app/api npm run build
# Deploy dist/ folder
```

Or set `VITE_API_URL` as an environment variable in your hosting dashboard.

---

## 🤖 AI Assistant

The AI tab in the resume builder calls the Anthropic Claude API.  
**In development** the call is made directly from the browser (no key required — Anthropic handles auth for claude.ai hosted artifacts).  
**In production** proxy the call through your Express backend to protect your API key:

```js
// backend/routes/ai.js  (example)
router.post('/suggest', protect, async (req, res) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(req.body),
  })
  const data = await response.json()
  res.json(data)
})
```

---

## 🛡 Security

- Helmet HTTP headers
- Rate limiting (200 req / 15 min global, 20 req / 15 min for auth)
- CORS restricted to `CLIENT_URL`
- Input validation via `express-validator`
- Passwords hashed with bcrypt (12 rounds)
- JWT verified on every protected request
- Mongoose schema validation

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| State | Redux Toolkit, React-Redux |
| Routing | React Router v6 |
| HTTP client | Axios |
| Backend | Node.js 20, Express 4 |
| Database | MongoDB 7 + Mongoose 8 |
| Auth | JWT + bcryptjs |
| PDF | html2canvas + jsPDF |
| Images | Cloudinary |
| AI | Anthropic Claude API |
| Containerisation | Docker + Docker Compose + Nginx |

---

## 👤 Demo Accounts

After running `npm run seed`:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@demo.com | admin123 |
| User | user@demo.com | user123 |

---

## 📄 Licence

MIT — free to use, modify, and deploy.
