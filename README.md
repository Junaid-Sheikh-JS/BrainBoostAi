# 🧠 BrainBoost AI

An AI-powered learning companion that transforms your study notes into interactive quizzes, identifies knowledge gaps, and generates personalized targeted practice.

## Demo Flow

1. Paste your lecture notes
2. AI generates 5 multiple-choice questions
3. Take the interactive quiz
4. See your topic mastery breakdown
5. Click "Fix My Weakness" for targeted practice on weak topics

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| AI | Google Gemini API (gemini-1.5-flash) |

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- MongoDB (local or Atlas) — optional, app runs without it in demo mode

### 1. Clone the repo
```bash
git clone <repo-url>
cd brainboost-ai
```

### 2. Install all dependencies
```bash
npm run install:all
```

### 3. Configure environment
```bash
cp .env.example server/.env
```
Edit `server/.env` and add your values. The app works fully without a Gemini API key — it runs in mock mode automatically.

### 4. Start the development server
```bash
npm run dev
```

This starts:
- Frontend at http://localhost:5173
- Backend at http://localhost:5000

## Environment Variables

See `.env.example` for all variables. The only required variable for a working demo is none — mock mode is the default.

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | Optional | Enables real AI. Leave empty to use mock mode. |
| `MONGODB_URI` | Optional | MongoDB connection. Leave empty for in-memory session state. |
| `PORT` | Optional | Backend port (default: 5000) |

## Mock Mode

If `GEMINI_API_KEY` is not set, the backend uses pre-written sample questions. The full demo flow — quiz, evaluation, gap detection, mastery chart, and targeted practice — works exactly the same way. The server logs `[MOCK MODE] Using sample questions` to confirm.

## Project Structure

```
brainboost-ai/
├── client/          # React + Vite frontend
├── server/          # Express backend
├── .kiro/           # Kiro steering, agents, hooks, specs
├── .env.example     # Environment variable template
└── PROGRESS.md      # Hackathon task progress
```

## Built With

- [Kiro](https://kiro.dev) — AI-powered development environment
- [Kiro Hackathon Kit](https://github.com/AbdulHadi1010/kiro-hackathon-kit) — Starter workflow

---

Built for a hackathon. Scope is intentionally tight. See `PROGRESS.md` for task status.
