# BrainBoost AI — Design System

## Visual Identity
BrainBoost looks like a premium AI education SaaS — clean, confident, and modern.
It is NOT a generic dark dashboard. It has a recognizable light identity with bold purple-to-blue gradients as its signature.

## Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| `brand-gradient` | `from-purple-600 to-blue-500` | Hero text, primary buttons, accents |
| `bg-base` | `#ffffff` | Page background |
| `bg-surface` | `#f8f7ff` | Cards, panels, containers |
| `bg-elevated` | `#f0eeff` | Hover states, selected answers |
| `border` | `#e5e0ff` | Card borders, dividers |
| `text-primary` | `#1a1a2e` | Headings, strong text |
| `text-secondary` | `#4a4a6a` | Body text, descriptions |
| `text-muted` | `#9090b0` | Placeholders, timestamps |
| `success` | `#10b981` | Correct answers, strong mastery |
| `warning` | `#f59e0b` | Partial mastery, review needed |
| `danger` | `#ef4444` | Wrong answers, weak topics |
| `purple-600` | `#7c3aed` | Primary brand color |
| `blue-500` | `#3b82f6` | Secondary brand color |

## Typography
- Font family: `Inter` (Google Fonts). Load via `index.html`.
- Heading scale: `text-4xl font-bold` (hero) → `text-2xl font-semibold` (section) → `text-lg font-medium` (card title).
- Body text: `text-base text-secondary leading-relaxed`.
- All headings use `text-primary`. Gradient text uses `bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent`.

## Spacing and Layout
- Page max width: `max-w-3xl` centered with `mx-auto`.
- Generous padding: sections use `py-12 px-6`.
- Card padding: `p-6` or `p-8`.
- Gap between elements: `gap-4` to `gap-6` using flexbox or grid.

## Component Signatures
### Buttons
- Primary: `bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg hover:opacity-90 transition-all`
- Secondary: `border border-purple-200 text-purple-700 font-medium py-2 px-5 rounded-xl hover:bg-purple-50 transition-all`

### Cards
- `bg-white border border-purple-100 rounded-2xl shadow-sm p-6`
- Hover: `hover:shadow-md hover:border-purple-200 transition-all`

### Quiz Answer Options
- Default: `border-2 border-gray-200 rounded-xl p-4 cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all`
- Selected: `border-2 border-purple-500 bg-purple-50`
- Correct: `border-2 border-green-500 bg-green-50`
- Wrong: `border-2 border-red-400 bg-red-50`

### Progress Bars (Mastery)
- Track: `bg-gray-100 rounded-full h-3`
- Fill: gradient `from-purple-500 to-blue-400`, width driven by mastery percentage
- Label: topic name left, percentage right, `text-sm font-medium`

### Badges
- Strong mastery: `bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full`
- Needs review: `bg-yellow-100 text-yellow-700 ...`
- Weak: `bg-red-100 text-red-700 ...`

## Layout Flow (single page, step-based)
The app is a single page. Steps are shown/hidden based on current state:
1. **Hero + Notes Input** — large heading, tagline, textarea, primary CTA button
2. **Loading state** — centered spinner with "Analyzing your notes..." message
3. **Quiz** — question counter, progress bar, MCQ card, next button
4. **Results** — score card, mastery chart, weak topics list, "Fix My Weakness" button
5. **Targeted Practice** — practice quiz with same MCQ UI

## Rules
- No dark mode. The design is light-first.
- No custom CSS files. Tailwind utility classes only.
- Every interactive element has a hover and focus state.
- Animations: use `transition-all duration-200` on interactive elements only.
- Do not use generic gray cards. Every surface has a subtle purple tint.
- Icons: use emoji sparingly for visual anchors (🧠, ✅, ⚠️, 🎯). No icon library needed.
