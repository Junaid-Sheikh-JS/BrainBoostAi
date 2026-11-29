# BrainBoost AI — Project Structure

## Root Layout
```
brainboost-ai/
├── client/                   # React + Vite frontend
├── server/                   # Node.js + Express backend
├── .kiro/                    # Kiro configuration
│   ├── steering/             # Rules read before every response
│   ├── agents/               # Custom agent definitions
│   ├── hooks/                # Automation hooks
│   └── specs/                # Feature specs
├── .env.example              # Environment variable template
├── .gitignore
├── package.json              # Root — runs concurrently
├── README.md
└── PROGRESS.md
```

## Client Structure
```
client/
├── public/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/               # Generic: Button, Card, ProgressBar, Badge
│   │   ├── NotesInput.jsx    # Notes textarea + generate button
│   │   ├── QuizCard.jsx      # Single MCQ question card
│   │   ├── ResultsPanel.jsx  # Score + mastery chart + gap list
│   │   └── PracticePanel.jsx # Targeted practice questions
│   ├── pages/
│   │   └── Home.jsx          # Single-page app — all steps rendered here
│   ├── hooks/
│   │   └── useBrainBoost.js  # Main state machine for the demo flow
│   ├── services/
│   │   └── api.js            # Axios calls to Express backend
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css             # Tailwind directives
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Server Structure
```
server/
├── data/
│   └── mockQuestions.js      # Sample questions for mock/fallback mode
├── routes/
│   ├── quiz.js               # POST /api/quiz — generate questions from notes
│   ├── evaluate.js           # POST /api/evaluate — score answers, detect gaps
│   └── practice.js           # POST /api/practice — targeted practice questions
├── services/
│   ├── geminiService.js      # Gemini API calls + prompt templates
│   └── mockService.js        # Mock question generation logic
├── models/
│   └── Session.js            # Mongoose schema for study sessions
├── middleware/
│   └── errorHandler.js       # Global error handler
├── index.js                  # Express app entry point
├── .env                      # Not committed — see .env.example
└── package.json
```

## Naming Conventions
- React components: PascalCase files and function names.
- Utility functions and hooks: camelCase.
- API route files: lowercase singular (`quiz.js`, not `quizzes.js`).
- CSS: Tailwind utility classes only. No separate CSS modules.
- Environment variables: SCREAMING_SNAKE_CASE.

## Component Rules
- Every component is a named function export, not a default arrow export.
- Keep components under 150 lines. Extract sub-components if longer.
- No inline styles. Use Tailwind classes exclusively.
- Shared UI primitives live in `components/ui/` and are reused everywhere.
