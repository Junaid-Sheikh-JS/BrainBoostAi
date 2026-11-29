require('dotenv').config()
const express = require('express')
const cors = require('cors')

const quizRouter = require('./routes/quiz')
const evaluateRouter = require('./routes/evaluate')
const practiceRouter = require('./routes/practice')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json({ limit: '50kb' }))

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

// Routes
app.use('/api/quiz', quizRouter)
app.use('/api/evaluate', evaluateRouter)
app.use('/api/practice', practiceRouter)

// Health check
app.get('/api/health', (req, res) => {
  const mode = process.env.GEMINI_API_KEY ? 'ai' : 'mock'
  res.json({ status: 'ok', mode })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err.message)
  res.status(500).json({ error: 'Internal server error.' })
})

// Start
const server = app.listen(PORT, () => {
  console.log(`\n🧠 BrainBoost Server → http://localhost:${PORT}`)
  if (!process.env.GEMINI_API_KEY) {
    console.log('⚠️  [MOCK MODE] GEMINI_API_KEY not set — using sample questions')
  } else {
    console.log('✅ [AI MODE] Gemini API key detected')
  }
  if (!process.env.MONGODB_URI) {
    console.log('ℹ️  [DB] MONGODB_URI not set — running without database (demo mode)')
  }
})

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use. Kill the other process and restart.`)
    process.exit(1)
  } else {
    throw err
  }
})
