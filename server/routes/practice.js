const express = require('express')
const router = express.Router()
const mockService = require('../services/mockService')
const geminiService = require('../services/geminiService')

// POST /api/practice
router.post('/', async (req, res) => {
  const { weakTopics, originalNotes } = req.body

  if (!weakTopics || !Array.isArray(weakTopics) || weakTopics.length === 0) {
    return res.status(400).json({ error: 'weakTopics must be a non-empty array.' })
  }

  const useMock = !process.env.GEMINI_API_KEY

  if (useMock) {
    console.log('[MOCK MODE] Returning sample practice questions')
    const questions = mockService.generatePractice(weakTopics)
    return res.json({ questions, mode: 'mock' })
  }

  try {
    const notes = originalNotes || ''
    const questions = await geminiService.generatePractice(weakTopics, notes)
    return res.json({ questions, mode: 'ai' })
  } catch (err) {
    console.error('[Gemini Error] Falling back to mock practice:', err.message)
    const questions = mockService.generatePractice(weakTopics)
    return res.json({ questions, mode: 'mock-fallback' })
  }
})

module.exports = router
