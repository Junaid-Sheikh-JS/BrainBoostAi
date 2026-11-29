# BrainBoost AI — Product

## Pitch
An AI-powered learning companion that transforms study notes into interactive quizzes, identifies knowledge gaps, measures topic mastery, and generates personalized targeted practice.

## Core Differentiator
BrainBoost doesn't just generate questions. It uses student performance to identify weak concepts and recommend targeted practice — closing the loop from passive reading to active mastery.

## Target User
University and college students preparing for exams from lecture notes.

## Core Problem
1. Students don't know what they don't know — they reread notes but can't tell which concepts they're weak on.
2. Making quizzes manually is tedious — students skip active recall because it takes too long.
3. Practice is generic — existing tools don't target each student's specific weak concepts.

## Demo Flow (non-negotiable MVP)
1. Student pastes study notes into the input area.
2. AI analyzes notes and extracts key concepts.
3. AI generates 5 multiple-choice questions (MCQs).
4. Student attempts the interactive quiz.
5. System evaluates answers and scores performance.
6. Knowledge Gap Detector identifies weak topics.
7. Topic mastery is displayed using progress bars per concept.
8. Student clicks "Fix My Weakness".
9. AI generates targeted practice questions for weak topics.

## MVP Features (in scope)
- Notes input page with clean textarea
- AI-powered (or mock) MCQ generation from notes
- Interactive quiz with single-answer MCQ UI
- Answer evaluation and scoring
- Weak topic detection
- Topic mastery visualization (progress bars)
- Targeted practice question generation

## Out of Scope (do not build)
- User authentication or accounts
- Session history or persistence across page refreshes
- Flashcard generator
- Leaderboards or social features
- Disabled placeholder UI elements

## Success Criteria for Demo
- A judge can paste lecture notes, complete a quiz, see their gaps, and receive targeted practice — all in one uninterrupted flow.
- The app works fully without a Gemini API key (mock mode).
- The app looks polished and professional.
