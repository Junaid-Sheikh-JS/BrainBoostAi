# BrainBoost AI — Hackathon Progress

## Time Budget
| Phase | Allocation |
|-------|-----------|
| Setup + scaffolding | 0:00 – 0:15 |
| Core backend | 0:15 – 0:45 |
| Core frontend | 0:45 – 1:15 |
| Integration + polish | 1:15 – 1:30 |
| **Testing + demo prep** | **1:30 – 2:00 (reserved)** |

---

## Tasks

### Task 1 — Project Scaffolding
**Estimate:** 10–15 min  
**Status:** ⬜ Not started  
- [ ] Initialize root `package.json` with `concurrently`
- [ ] Scaffold `client/` with Vite + React + Tailwind
- [ ] Scaffold `server/` with Express + dotenv + cors
- [ ] Verify `npm run dev` starts both servers
- [ ] Add `.gitignore`

---

### Task 2 — Backend Mock Service + Routes Skeleton
**Estimate:** 10–15 min  
**Status:** ⬜ Not started  
- [ ] Create `server/data/mockQuestions.js` with sample MCQs
- [ ] Create `server/services/mockService.js`
- [ ] Create route skeletons: `/api/quiz`, `/api/evaluate`, `/api/practice`
- [ ] Verify routes return mock JSON

---

### Task 3 — Notes Input Page
**Estimate:** 10 min  
**Status:** ⬜ Not started  
- [ ] Build hero section with BrainBoost branding
- [ ] Notes textarea with placeholder text
- [ ] "Generate Quiz" primary button
- [ ] Loading state while API call is in progress

---

### Task 4 — Quiz Generation Endpoint + Gemini Integration
**Estimate:** 15 min  
**Status:** ⬜ Not started  
- [ ] `POST /api/quiz` — accepts notes, returns 5 MCQs
- [ ] `server/services/geminiService.js` with prompt template
- [ ] Auto-switch: use Gemini if key present, mock if not
- [ ] Parse and validate Gemini JSON response

---

### Task 5 — Interactive Quiz UI
**Estimate:** 15 min  
**Status:** ⬜ Not started  
- [ ] Display questions one at a time with progress indicator
- [ ] MCQ option cards with selection state
- [ ] "Next" / "Submit Quiz" button flow
- [ ] Collect all answers before submitting

---

### Task 6 — Answer Evaluation + Gap Detection
**Estimate:** 10 min  
**Status:** ⬜ Not started  
- [ ] `POST /api/evaluate` — accepts answers, returns score + topic mastery
- [ ] Score each answer against correct option
- [ ] Group questions by topic, calculate per-topic score
- [ ] Return weak topics (score < 60%)

---

### Task 7 — Results Panel + Mastery Chart
**Estimate:** 15 min  
**Status:** ⬜ Not started  
- [ ] Score card (X / 5 correct)
- [ ] Topic mastery progress bars with color coding
- [ ] Weak topics list with badges
- [ ] "Fix My Weakness" primary CTA button

---

### Task 8 — Targeted Practice Flow
**Estimate:** 15 min  
**Status:** ⬜ Not started  
- [ ] `POST /api/practice` — accepts weak topics, returns targeted questions
- [ ] Reuse quiz UI for practice questions
- [ ] Show "Practice Complete" screen with encouragement message
- [ ] "Start Over" button to reset the full flow

---

## Demo Checklist (run at T-30 min)
- [ ] App starts with `npm run dev` from root
- [ ] Notes input page loads at http://localhost:5173
- [ ] Paste sample notes → quiz generates (mock or real)
- [ ] All 5 questions display and are answerable
- [ ] Results show correct score and mastery bars
- [ ] Weak topics are identified
- [ ] "Fix My Weakness" generates practice questions
- [ ] Practice quiz completes and shows final screen
- [ ] No console errors in browser
- [ ] No server crashes in terminal
- [ ] UI looks polished on a 1080p screen

---

## Decisions Log
See `.kiro/steering/` for full details.

| Decision | Choice |
|----------|--------|
| Stack | MERN + Vite + Tailwind + Gemini |
| AI fallback | Mock mode when `GEMINI_API_KEY` missing |
| Dev runner | `concurrently` (single `npm run dev`) |
| Design | White + purple-to-blue gradient |
| Auth | None |
| Testing | Manual only |
