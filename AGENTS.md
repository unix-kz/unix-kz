## Technology Stack 

- Docker, Docker Compose
- Python 3
- FastAPI
- Next.js
- TypeScript
- UI: Tailwind.css

## Project Map & Conventions (for AI Agents)

- **Backend (`backend/`)**: FastAPI + SQLAlchemy (`SQLite` locally, `PostgreSQL` via `DATABASE_URL` in production).
  - Entrypoint: `backend/app/main.py`
  - Models & Seed: `backend/app/db/models.py`, `backend/app/db/seed.py`
  - Routes: `backend/app/api/routes/` (`services`, `projects`, `estimate`, `leads`, `chat`)
  - Services: `backend/app/services/` (`ai_service.py` hybrid LLM/fallback, `estimator_service.py`, `telegram_service.py`)
  - Run tests: `cd backend && PYTHONPATH=. .venv/bin/pytest -v`
- **Frontend (`frontend/`)**: Next.js App Router + TypeScript + Tailwind CSS.
  - Pages: `frontend/src/app/page.tsx`, `frontend/src/app/projects/[slug]/page.tsx`
  - Bilingual (RU/EN) & Theme (Dark/Light): `frontend/src/components/providers/AppProvider.tsx`, `frontend/src/lib/i18n.ts`
  - API client & fallback data: `frontend/src/lib/api.ts`, `frontend/src/lib/fallbackData.ts`
  - Typecheck & build: `cd frontend && npx tsc --noEmit && npm run build`
- **Important rules**:
  - When updating seeded services or projects, update **both** `backend/app/db/seed.py` and `frontend/src/lib/fallbackData.ts` (and handle existing DB rows if needed).
  - Never commit `.env` or secrets.
  - Pushing to `main` triggers `.github/workflows/ci.yml` (tests + build -> Render deploy hook) and Vercel auto-deploy (`frontend/`).
  - See `README.md` and `MAINTENANCE.md` for full setup, cloud URLs, and Ubuntu VPS instructions.


