import { useState } from 'react'
import { generateQuiz, evaluateQuiz, getPractice } from '../services/api'

// Steps: 'input' | 'loading' | 'quiz' | 'evaluating' | 'results' | 'practice' | 'done'
export function useBrainBoost() {
  const [step, setStep] = useState('input')
  const [notes, setNotes] = useState('')
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [results, setResults] = useState(null)
  const [practiceQuestions, setPracticeQuestions] = useState([])
  const [practiceAnswers, setPracticeAnswers] = useState([])
  const [currentPractice, setCurrentPractice] = useState(0)
  const [error, setError] = useState(null)

  function reset() {
    setStep('input')
    setNotes('')
    setQuestions([])
    setAnswers([])
    setCurrentQuestion(0)
    setResults(null)
    setPracticeQuestions([])
    setPracticeAnswers([])
    setCurrentPractice(0)
    setError(null)
  }

  async function handleGenerateQuiz() {
    if (notes.trim().length < 50) return
    setError(null)
    setStep('loading')
    try {
      const data = await generateQuiz(notes)
      setQuestions(data.questions)
      setAnswers(new Array(data.questions.length).fill(null))
      setCurrentQuestion(0)
      setStep('quiz')
    } catch (err) {
      setError('Failed to generate quiz. Please try again.')
      setStep('input')
    }
  }

  function selectAnswer(index) {
    setAnswers((prev) => {
      const updated = [...prev]
      updated[currentQuestion] = index
      return updated
    })
  }

  async function handleNextQuestion() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      setStep('evaluating')
      try {
        const data = await evaluateQuiz(questions, answers)
        setResults(data)
        setStep('results')
      } catch (err) {
        setError('Failed to evaluate quiz. Please try again.')
        setStep('quiz')
      }
    }
  }

  async function handleFixWeakness() {
    if (!results?.weakTopics?.length) return
    setStep('loading')
    try {
      const data = await getPractice(results.weakTopics, notes)
      setPracticeQuestions(data.questions)
      setPracticeAnswers(new Array(data.questions.length).fill(null))
      setCurrentPractice(0)
      setStep('practice')
    } catch (err) {
      setError('Failed to load practice questions. Please try again.')
      setStep('results')
    }
  }

  function selectPracticeAnswer(index) {
    setPracticeAnswers((prev) => {
      const updated = [...prev]
      updated[currentPractice] = index
      return updated
    })
  }

  function handleNextPractice() {
    if (currentPractice < practiceQuestions.length - 1) {
      setCurrentPractice((prev) => prev + 1)
    } else {
      setStep('done')
    }
  }

  return {
    step,
    notes,
    setNotes,
    questions,
    answers,
    currentQuestion,
    results,
    practiceQuestions,
    practiceAnswers,
    currentPractice,
    error,
    handleGenerateQuiz,
    selectAnswer,
    handleNextQuestion,
    handleFixWeakness,
    selectPracticeAnswer,
    handleNextPractice,
    reset,
  }
}
