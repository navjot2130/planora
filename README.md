# Planora - AI Productivity Assistant

Production-ready MERN app complete.

## Quick start

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env: MONGO_URI (Atlas), GEMINI_API_KEY, JWT_SECRET
npm run dev
```

### Frontend
```bash
npm install
npm run dev  # http://localhost:3000
```

## Deployment

### Backend (Render)
1. Push to GitHub `backend/`.
2. Render.com → New Web Service → GitHub → Environment: Node.
3. Add env vars from `.env.example`.
4. Build: `npm install` ; Start: `npm start`.

### Frontend (Vercel)
1. `vercel --prod`
2. Add env `VITE_API_URL = your-render-url/api`

## Features Implemented
- JWT Auth (register/login)
- Tasks CRUD / filtering / priority / status
- AI Chat & Planner (Gemini API)
- Dashboard stats
- Responsive UI + routing + state management

## Notes / Debugging
- Dashboard stats fetching is implemented as a plain async fetcher (no React hooks inside Zustand store creators).
- AI planner parsing is hardened to prevent crashes when Gemini output contains extra text.

Run the app:
- Backend: `cd backend && npm run dev`
- Frontend: `npm run dev`


