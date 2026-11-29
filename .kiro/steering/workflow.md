# BrainBoost AI — Workflow Rules

## Hackathon Context
- Total time: 2 hours.
- Building time: ~90 minutes (last 30 min reserved for testing, polish, and demo prep).
- Developer: solo.
- Priority: a working end-to-end demo over any extra feature.

## Development Rules
1. **One feature per task.** Never implement multiple unrelated features in a single request.
2. **The app must run after every task.** No task should leave the app broken.
3. **Commit after every task that works.** `git add . && git commit -m "task: <name>"`.
4. **Mock mode first.** Build and verify the full flow with mock data before connecting Gemini.
5. **No premature optimization.** Make it work, then make it look good, never the reverse.
6. **No scope creep.** Ask before adding any feature not listed in product.md.
7. **No code without reading first.** Always read relevant existing files before editing them.

## Task Execution Order
Follow the task order in the spec exactly. Do not skip tasks or reorder them.

## When Stuck
- If the same approach fails twice, stop, diagnose the root cause, and try a fundamentally different approach.
- Explain the deviation before switching strategies.
- Never silently change the agreed stack.

## Terminal Commands
- Kiro executes terminal commands directly (Autopilot mode).
- All commands run in PowerShell on Windows.
- Use `;` not `&&` for command chaining in PowerShell.

## Testing
- Manual testing only. No automated test suite.
- After each task, verify: does the app start? does the new feature work end-to-end?

## Git Safety
- Never force push.
- Never commit `.env` files.
- Never reset --hard without user confirmation.
- Prefer `git add <specific-files>` over `git add .` when possible.

## Security Rules
- API keys live in `server/.env` only.
- `.env` is in `.gitignore`.
- Frontend code never references `GEMINI_API_KEY` or any secret.
- Never log API keys or secrets to the console.
- Validate and sanitize all user input on the backend before sending to Gemini.

## Kiro Autonomy
- Mode: Autopilot.
- Kiro works end-to-end on each task without asking for per-file approval.
- User reviews and confirms before starting each task batch.
- User gives explicit "begin" before any implementation starts.

## Explanation Style
- Short and focused. Build fast.
- Explain only decisions that have tradeoffs.
- Do not narrate steps the user can see in the diff.
