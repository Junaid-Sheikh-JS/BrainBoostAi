const { mockSets, practiceByTopic } = require('../data/mockQuestions')

// Pick a mock question set. Rotates based on the hour so demos feel varied.
function generateQuiz() {
  const sets = Object.values(mockSets)
  const index = Math.floor(Date.now() / 1000 / 60) % sets.length
  return sets[index]
}

// Return targeted practice questions for weak topics.
function generatePractice(weakTopics) {
  const questions = []

  for (const topic of weakTopics) {
    const topicQuestions = practiceByTopic[topic] || practiceByTopic['default']
    questions.push(...topicQuestions)
    if (questions.length >= 6) break
  }

  // If no weak topics matched, return default practice
  if (questions.length === 0) {
    questions.push(...practiceByTopic['default'])
  }

  return questions.slice(0, 6)
}

module.exports = { generateQuiz, generatePractice }
