# Tanvi Singla — Personal Portfolio

A **Modern Editorial Engineering Portfolio** representing my journey as a developing **AI/ML & Backend Developer**, built step-by-step with clean, modular code.

## Highlights
- **Design Direction:** Warm stone canvas (`#E6E5DF`), soft alabaster surfaces (`#F0EFEA`), deep charcoal typography (`#171715`), Deep Forest Green accent (`#234E3F`), and subtle drifting topographic contour lines.
- **Typography:** `Oswald` (display headings), `Instrument Serif` (editorial accent), `Inter` (body copy), and `JetBrains Mono` (subtle technical labels).
- **Page Flow:** `Hero (+ Direct Contact Modal)` → `Currently` → `About` → `Skills (3×2 Cards)` → `Projects (1×4 Row + Case-Study Modal)` → `Experience & Certifications (1×4 Row + Auto-Sized Credential Modal)` → `Academics (PIET · 7.95 / 10 SGPA)` → `Contact` → `Footer`.
- **Responsive & Accessible:** Mobile-first layouts, keyboard `Escape` support on dialogs/menu, `prefers-reduced-motion` respected, and semantic HTML.
- **Privacy First:** Private source documents stay in `reference-documents/` (gitignored) and phone number is never exposed publicly.

## Architecture
```text
Portfolio/
├── frontend/               # React + Vite + JavaScript + Plain CSS (design tokens)
│   ├── public/
│   │   └── favicon.svg     # Custom TS monogram favicon
│   └── src/
│       ├── assets/         # Portrait photo & verified certificate images
│       ├── components/     # Navbar, ContactModal, ProjectCard, ProjectModal, CertificateModal, SkillCard, TopographicBg, Footer
│       ├── data/           # Single source of truth (site, profile, currently, about, skills, projects, experience, academics)
│       ├── sections/       # Hero, Currently, About, Skills, Projects, Experience, Academics, Contact
│       └── styles/         # tokens.css & global.css
├── backend/                # Python + FastAPI starter (GET /health) — ready for Phase 5
└── reference-documents/    # Private PDFs & originals (gitignored)
```

## Portfolio Development Stack
- **Frontend:** React, Vite, JavaScript, Plain CSS (design tokens), `lucide-react`
- **Backend (starter):** Python, FastAPI, Uvicorn, Pydantic

## Easy Content Updates
All site content lives inside `frontend/src/data/`:
- **Project status / GitHub / live demo links:** edit `frontend/src/data/projects.js`
- **Currently strip:** edit `frontend/src/data/currently.js`
- **Experience & certificates:** edit `frontend/src/data/experience.js`
- **Hero stats / bio / email / links:** edit `frontend/src/data/profile.js` & `about.js`
- **Skills & academics:** edit `frontend/src/data/skills.js` & `academics.js`

## Run Locally

### Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

Build for production:
```bash
npm run build
npm run preview
```

### Backend (FastAPI starter)
```bash
python3 -m venv backend/.venv
backend/.venv/bin/pip install -r backend/requirements.txt
backend/.venv/bin/python -m uvicorn app.main:app --app-dir backend --reload
```
Health check: `http://127.0.0.1:8000/health` · Docs: `http://127.0.0.1:8000/docs`

Run tests:
```bash
cd backend
.venv/bin/python -m pytest -v
```

### Run Backend with Docker
```bash
cd backend
docker build -t tanvi-portfolio-api .
docker run --rm -p 8000:8000 tanvi-portfolio-api
```

## Deployment Checklist

### 1. Deploy Backend (Render / Railway / Fly.io using `backend/Dockerfile`)
- Root Directory: `backend`
- Environment variables:
  - `CORS_ORIGINS=https://your-portfolio.vercel.app`
  - `SMTP_HOST=smtp.gmail.com`
  - `SMTP_PORT=587`
  - `SMTP_USER=your-gmail@gmail.com`
  - `SMTP_PASSWORD=your-16-char-gmail-app-password`
  - `CONTACT_TO_EMAIL=tanvisingla0906@gmail.com`
- Health check path: `/health`

*(Never paste your normal Gmail password — enable 2-Step Verification and create an App Password in Google Account → Security → App passwords.)*

### 2. Deploy Frontend (Vercel)
- Import `https://github.com/tanvi153/Portfolio`
- Root Directory: `frontend`
- Build Command: `npm run build` · Output Directory: `dist`
- Environment variable: `VITE_API_URL=https://your-backend-url.onrender.com`
- After first deploy, copy the live Vercel URL into the backend’s `CORS_ORIGINS` env var.

## Links
- **GitHub:** https://github.com/tanvi153
- **LinkedIn:** https://www.linkedin.com/in/tanvi153/
- **LeetCode:** https://leetcode.com/u/tanvi153/
