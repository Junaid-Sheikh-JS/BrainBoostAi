const { GoogleGenerativeAI } = require('@google/generative-ai')

let genAI = null

function getClient() {
  if (!genAI) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  }
  return genAI
}

const QUIZ_PROMPT = (notes) => `
You are an expert educator. Read the following study notes and generate exactly 5 multiple-choice questions.

STUDY NOTES:
${notes}

REQUIREMENTS:
- Exactly 5 questions, each testing a distinct concept.
- Each question has exactly 4 answer options.
- Assign a short topic label (2-4 words) to each question.

RESPONSE FORMAT (return ONLY valid JSON, no markdown):
{
  "questions": [
    {
      "id": "q1",
      "question": "Question text?",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "topic": "Topic Label"
    }
  ]
}
`

const PRACTICE_PROMPT = (weakTopics, notes) => `
You are an expert educator. A student is weak in: ${weakTopics.join(', ')}.

Generate 2-3 targeted practice questions per weak topic (max 6 total) using these study notes:

${notes}

Focus exclusively on the weak topics. Each question must have exactly 4 options.

RESPONSE FORMAT (return ONLY valid JSON, no markdown):
{
  "questions": [
    {
      "id": "p1",
      "question": "Question text?",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "topic": "Weak Topic"
    }
  ]
}
`

function parseGeminiJSON(text) {
  const clean = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
  return JSON.parse(clean)
}

async function generateQuiz(notes) {
  const model = getClient().getGenerativeModel({ model: 'gemini-1.5-flash' })
  const result = await model.generateContent(QUIZ_PROMPT(notes))
  const data = parseGeminiJSON(result.response.text())
  if (!data.questions || data.questions.length === 0) throw new Error('Empty response from Gemini')
  return data.questions
}

async function generatePractice(weakTopics, notes) {
  const model = getClient().getGenerativeModel({ model: 'gemini-1.5-flash' })
  const result = await model.generateContent(PRACTICE_PROMPT(weakTopics, notes))
  const data = parseGeminiJSON(result.response.text())
  if (!data.questions || data.questions.length === 0) throw new Error('Empty response from Gemini')
  return data.questions
}

module.exports = { generateQuiz, generatePractice }
