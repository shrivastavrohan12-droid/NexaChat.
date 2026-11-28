# NexaChat

## Overview
A simple chat application with an Express 5 + MongoDB backend and a React + Vite frontend.

## Prerequisites
- Node.js (>=20)
- npm (comes with Node)
- A MongoDB instance (local or Atlas)

## Setup
1. **Clone the repo** (if not already).
2. **Create environment files**:
   - `Backend/.env.example` and `Frontend/.env.example` already contain placeholder keys. Copy them to `.env` files and fill in the actual values.
   - **Backend `.env`** (example values):
     ```
     PORT=8080
     MONGODB_URI=mongodb://127.0.0.1:27017/nexachat
     JWT_SECRET=your_jwt_secret_here
     JWT_EXPIRES_IN=7d
     GEMINI_API_KEY=your_gemini_api_key
     GEMINI_MODEL=gemini-2.5-flash
     ```
   - **Frontend `.env`** (example):
     ```
     VITE_API_URL=http://localhost:8080
     ```
3. **Install dependencies**:
   ```bash
   cd Backend && npm install
   cd ../Frontend && npm install
   ```
4. **Run locally**:
   - Backend: `cd Backend && npm run dev` (runs on port 8080).
   - Frontend: `cd Frontend && npm run dev` (runs on port 5173).

## Deployment
### Render (Backend)
- **Root Directory**: `Backend`
- Set the start command to `npm start`.
- Add the same environment variables as in your local `.env` (Render will inject them).

### Vercel (Frontend)
- **Root Directory**: `Frontend`
- Vercel automatically detects a Vite project.
- Ensure the `vercel.json` file (already present) rewrites all routes to `index.html` for React Router SPA support.
- Set the environment variable `VITE_API_URL` to your Render backend URL.

## Notes
- CORS is configured to allow any origin (`*`). This is acceptable because authentication uses Bearer tokens.
- In production, the server will abort start‑up if `JWT_SECRET` is missing (see `Backend/src/config/env.js`).
- Linting passes with `npm run lint` in the `Frontend` folder.
