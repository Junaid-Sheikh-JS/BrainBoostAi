const express = require('express')
const router = express.Router()
const mockService = require('../services/mockService')
const geminiService = require('../services/geminiService')

// POST /api/quiz
router.post('/', async (req, res) => {
  const { notes } = req.body

  if (!notes || typeof notes !== 'string' || notes.trim().length < 50) {
    return res.status(400).json({ error: 'Notes must be at least 50 characters.' })
  }

  if (notes.length > 10000) {
    return res.status(400).json({ error: 'Notes exceed maximum length of 10,000 characters.' })
  }

  const useMock = !process.env.GEMINI_API_KEY

  if (useMock) {
    console.log('[MOCK MODE] Returning sample questions')
    const questions = mockService.generateQuiz()
    return res.json({ questions, mode: 'mock' })
  }

  try {
    const questions = await geminiService.generateQuiz(notes.trim())
    return res.json({ questions, mode: 'ai' })
  } catch (err) {
    console.error('[Gemini Error] Falling back to mock:', err.message)
    const questions = mockService.generateQuiz()
    return res.json({ questions, mode: 'mock-fallback' })
  }
})

module.exports = router
