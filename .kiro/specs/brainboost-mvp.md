# BrainBoost AI — MVP Feature Spec

## Overview
A single-session, single-page learning companion. The user pastes notes, takes an AI-generated quiz, sees their knowledge gaps visualized, and receives targeted practice — all in one uninterrupted flow.

---

## Requirements

### R1 — Notes Input
- The app opens to a hero page with a large textarea.
- The textarea accepts up to 5,000 characters of plain text.
- A "Generate Quiz" button is disabled until the textarea has at least 50 characters.
- Clicking "Generate Quiz" triggers a POST to `/api/quiz` with the notes as the body.
- A loading state is shown while the request is in progress.
- If the request fails, an inline error message is shown and the user can retry.

### R2 — Quiz Generation (Backend)
- `POST /api/quiz` accepts `{ notes: string }`.
- The backend extracts key concepts and generates exactly 5 MCQs.
- Each MCQ has: `id`, `question`, `options` (array of 4 strings), `correctIndex` (0–3), `topic` (string label).
- If `GEMINI_API_KEY` is set: call Gemini API with a structured prompt and parse the JSON response.
- If `GEMINI_API_KEY` is not set: return mock questions from `mockService.js`.
- The response always conforms to the same schema regardless of the source.
- Server returns `{ questions: MCQ[] }`.

### R3 — Interactive Quiz UI
- Questions are displayed one at a time.
- A progress indicator shows "Question X of 5".
- Each question shows four answer options as clickable cards.
- The user must select an option before the "Next" button becomes active.
- On the last question, the button label changes to "Submit Quiz".
- Submitting sends `POST /api/evaluate` with all selected answers.

### R4 — Answer Evaluation (Backend)
- `POST /api/evaluate` accepts `{ questions: MCQ[], answers: number[] }`.
- Scores each answer against `correctIndex`.
- Groups questions by `topic`, calculates per-topic score as a percentage.
- Returns `{ score: number, total: number, topicMastery: TopicMastery[], weakTopics: string[] }`.
- `TopicMastery`: `{ topic: string, correct: number, total: number, percentage: number }`.
- `weakTopics`: topics where `percentage < 60`.

### R5 — Results Panel
- Shows a score card: "You got X / 5 correct".
- Shows a mastery section with one progress bar per topic.
- Progress bar color: green (≥80%), yellow (60–79%), red (<60%).
- Shows a "Weak Topics" list with red badges for topics below 60%.
- If all topics are ≥80%, shows a "Great job! No weak areas detected." message instead.
- Shows a "Fix My Weakness" button (disabled if no weak topics).

### R6 — Targeted Practice (Backend)
- `POST /api/practice` accepts `{ weakTopics: string[], originalNotes: string }`.
- Generates 2–3 targeted questions per weak topic (max 6 questions total).
- Same MCQ schema as quiz generation.
- If Gemini: prompt focuses specifically on the weak topics identified.
- If mock: returns pre-written practice questions mapped to those topic names.
- Returns `{ questions: MCQ[] }`.

### R7 — Practice Quiz UI
- Reuses the same quiz card UI from R3.
- Header says "Targeted Practice — fixing your weak spots".
- After answering all practice questions, shows a "Practice Complete" screen with:
  - A brief encouraging message.
  - A "Start Over" button that resets all state to the notes input screen.
- No evaluation or scoring is done for practice (it is formative, not summative).

---

## Data Schemas

### MCQ
```json
{
  "id": "string",
  "question": "string",
  "options": ["string", "string", "string", "string"],
  "correctIndex": 0,
  "topic": "string"
}
```

### EvaluationResult
```json
{
  "score": 3,
  "total": 5,
  "topicMastery": [
    { "topic": "Photosynthesis", "correct": 1, "total": 2, "percentage": 50 }
  ],
  "weakTopics": ["Photosynthesis"]
}
```

---

## API Endpoints Summary

| Method | Path | Request Body | Response |
|--------|------|-------------|----------|
| POST | `/api/quiz` | `{ notes }` | `{ questions: MCQ[] }` |
| POST | `/api/evaluate` | `{ questions, answers }` | `EvaluationResult` |
| POST | `/api/practice` | `{ weakTopics, originalNotes }` | `{ questions: MCQ[] }` |
| GET | `/api/health` | — | `{ status: "ok", mode: "mock"|"ai" }` |

---

## Implementation Tasks

### Task 1 — Project Scaffolding (~10 min)
**Goal:** Both servers start with one command.

Steps:
1. Create root `package.json` with `concurrently` script.
2. Run `npm create vite@latest client -- --template react` in `KiroProject/`.
3. Install Tailwind CSS in `client/`.
4. Create `server/` with `npm init -y`, install `express cors dotenv`.
5. Create `server/index.js` with a basic Express app on port 5000.
6. Add `npm run dev` to root to start both.
7. Add `.gitignore`.

**Done when:** `npm run dev` starts both servers, frontend loads at :5173, backend responds at :5000/api/health.

---

### Task 2 — Backend Mock Data + Route Skeletons (~10 min)
**Goal:** All three API routes exist and return valid mock JSON.

Steps:
1. Create `server/data/mockQuestions.js` with 2 sets of 5 MCQs (different topics).
2. Create `server/services/mockService.js` — `generateQuiz()`, `generatePractice()`.
3. Create `server/routes/quiz.js` — POST `/api/quiz`, returns mock questions.
4. Create `server/routes/evaluate.js` — POST `/api/evaluate`, scores and returns mastery.
5. Create `server/routes/practice.js` — POST `/api/practice`, returns mock practice questions.
6. Register all routes in `server/index.js`.

**Done when:** All three endpoints return valid JSON when tested with the browser or curl.

---

### Task 3 — Notes Input Page (~10 min)
**Goal:** The landing page looks polished and the input works.

Steps:
1. Clear Vite boilerplate from `client/src/`.
2. Set up Tailwind in `index.css`.
3. Load Inter font in `index.html`.
4. Build `NotesInput.jsx` — textarea, character counter, disabled-state button.
5. Build the hero section in `Home.jsx` — logo, tagline, `NotesInput`.
6. Create `client/src/services/api.js` with `generateQuiz(notes)` function.
7. Wire button click to call `api.generateQuiz` and log response.

**Done when:** Page loads, textarea works, button is disabled below 50 chars, clicking logs quiz JSON.

---

### Task 4 — Gemini Integration (~15 min)
**Goal:** Real AI questions when API key is present, mock when not.

Steps:
1. Install `@google/generative-ai` in `server/`.
2. Create `server/services/geminiService.js`.
3. Write a structured prompt that asks Gemini for 5 MCQs in JSON format.
4. Parse and validate Gemini's JSON response; fall back to mock on parse error.
5. Update `server/routes/quiz.js` to use Gemini or mock based on env var.
6. Update `/api/health` to report current mode.
7. Add `GEMINI_API_KEY` to `server/.env` (from `.env.example`).

**Done when:** With key → Gemini questions returned. Without key → mock questions returned. No crash on either path.

---

### Task 5 — Interactive Quiz UI (~15 min)
**Goal:** User can take the full quiz and submit answers.

Steps:
1. Create `useBrainBoost.js` hook — manages state: `step`, `questions`, `answers`, `results`.
2. Create `QuizCard.jsx` — question text, 4 option cards, selection state.
3. Add progress bar and "Question X of 5" counter above the card.
4. Wire "Next" / "Submit Quiz" button — disable until option selected.
5. On submit, call `api.evaluateQuiz(questions, answers)`.
6. Transition to results step on success.

**Done when:** Full quiz can be taken, all 5 questions navigable, submission calls evaluate endpoint.

---

### Task 6 — Answer Evaluation + Gap Detection (~10 min)
**Goal:** Backend correctly scores and identifies weak topics.

Steps:
1. Implement scoring logic in `server/routes/evaluate.js`.
2. Group by topic, calculate per-topic percentage.
3. Flag topics with percentage < 60 as weak.
4. Return full `EvaluationResult` object.
5. Add error handling for malformed request bodies.

**Done when:** Submitting all-wrong answers returns weak topics, all-correct returns no weak topics.

---

### Task 7 — Results Panel + Mastery Chart (~15 min)
**Goal:** Results screen looks impressive and communicates mastery clearly.

Steps:
1. Create `ResultsPanel.jsx` — score card, mastery section, weak topics.
2. Create `ui/ProgressBar.jsx` — topic name, animated fill bar, percentage, color based on score.
3. Create `ui/Badge.jsx` — green/yellow/red variants.
4. Wire "Fix My Weakness" button to call `api.getPractice(weakTopics, notes)`.
5. Transition to practice step on success.
6. Handle "no weak topics" state gracefully.

**Done when:** Results display correctly for mixed, all-correct, and all-wrong answer sets.

---

### Task 8 — Targeted Practice Flow (~15 min)
**Goal:** Complete end-to-end demo flow including targeted practice.

Steps:
1. Create `PracticePanel.jsx` — header, reuses `QuizCard` component.
2. Wire practice questions into the same quiz state flow.
3. After last practice question is answered, show "Practice Complete" screen.
4. Add encouraging message and "Start Over" button.
5. "Start Over" resets all hook state to initial values.
6. Final pass: check all transitions work (notes → quiz → results → practice → start over).

**Done when:** Full demo flow runs start-to-finish without any state bugs or crashes.

---

## Reserved: Final 30 Minutes
- Fix any visual inconsistencies.
- Test on a fresh browser tab (no cached state).
- Prepare sample notes for the demo (copy from a real lecture topic).
- Run through the full demo flow 2–3 times.
- Commit final working state.
- Push to GitHub.
