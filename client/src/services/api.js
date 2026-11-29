import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

export async function generateQuiz(notes) {
  const { data } = await api.post('/quiz', { notes })
  return data
}

export async function evaluateQuiz(questions, answers) {
  const { data } = await api.post('/evaluate', { questions, answers })
  return data
}

export async function getPractice(weakTopics, originalNotes) {
  const { data } = await api.post('/practice', { weakTopics, originalNotes })
  return data
}
