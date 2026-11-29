# BrainBoost AI — Technology

## Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| AI | Google Gemini API (gemini-1.5-flash) |
| Language | JavaScript throughout (no TypeScript) |
| Dev runner | concurrently (single root `npm run dev`) |

## Repository Structure
Monorepo with two packages: `client/` and `server/`.
Root `package.json` runs both via `concurrently`.

## Ports
- Frontend (Vite): http://localhost:5173
- Backend (Express): http://localhost:5000

## Gemini API Integration Rules
- API key is stored in `server/.env` only, never in `client/`.
- Frontend never calls the Gemini API directly.
- All AI calls go through Express endpoints.
- The backend checks for `GEMINI_API_KEY` at startup.
- If the key is missing or empty, the app runs in **mock mode** automatically.
- Mock mode returns realistic pre-written sample questions — the full demo flow works without any API key.
- When a real key is added to `.env`, mock mode is disabled without any code changes.

## Fallback / Mock Mode
- Triggered when `process.env.GEMINI_API_KEY` is falsy.
- Mock data lives in `server/data/mockQuestions.js`.
- Mock responses cover at least three topic areas so the demo feels varied.
- Mock mode is logged in the server console: `[MOCK MODE] Using sample questions`.

## Database
- MongoDB accessed via Mongoose.
- Used to store study sessions (notes + generated questions + quiz results).
- Connection string in `server/.env` as `MONGODB_URI`.
- If `MONGODB_URI` is missing, in-memory session state is used for the demo (no crash).

## Dependencies — Principles
- Use only what is needed. No utility libraries if native JS handles it.
- Prefer well-known, actively maintained packages.
- Pin exact versions in `package.json` to avoid surprise upgrades during the hackathon.

## Key Backend Packages
- `express`, `cors`, `dotenv`, `mongoose`
- `@google/generative-ai` (Gemini SDK)
- `concurrently` (root dev runner)

## Key Frontend Packages
- `react`, `react-dom`, `vite`
- `@vitejs/plugin-react`
- `tailwindcss`, `postcss`, `autoprefixer`
- `axios` (HTTP client)

## Environment Variables
See `.env.example` at the project root for the full list.
Never commit `.env` files. They are listed in `.gitignore`.
