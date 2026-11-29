const express = require('express')
const router = express.Router()

// POST /api/evaluate
router.post('/', (req, res) => {
  const { questions, answers } = req.body

  if (!questions || !Array.isArray(questions) || !answers || !Array.isArray(answers)) {
    return res.status(400).json({ error: 'Invalid request body.' })
  }

  if (questions.length !== answers.length) {
    return res.status(400).json({ error: 'Questions and answers arrays must have the same length.' })
  }

  // Score each answer
  let score = 0
  const topicMap = {}

  questions.forEach((question, index) => {
    const isCorrect = answers[index] === question.correctIndex
    if (isCorrect) score++

    const topic = question.topic || 'General'
    if (!topicMap[topic]) {
      topicMap[topic] = { correct: 0, total: 0 }
    }
    topicMap[topic].total++
    if (isCorrect) topicMap[topic].correct++
  })

  // Build topic mastery array
  const topicMastery = Object.entries(topicMap).map(([topic, stats]) => ({
    topic,
    correct: stats.correct,
    total: stats.total,
    percentage: Math.round((stats.correct / stats.total) * 100),
  }))

  // Identify weak topics (below 60%)
  const weakTopics = topicMastery
    .filter((t) => t.percentage < 60)
    .map((t) => t.topic)

  return res.json({
    score,
    total: questions.length,
    topicMastery,
    weakTopics,
  })
})

module.exports = router
