import { useBrainBoost } from '../hooks/useBrainBoost'
import { NotesInput } from '../components/NotesInput'
import { QuizCard } from '../components/QuizCard'
import { ResultsPanel } from '../components/ResultsPanel'
import { PracticePanel } from '../components/PracticePanel'

const STEPS = ['Notes', 'Quiz', 'Results', 'Practice']
const STEP_INDEX = { input: 0, loading: 0, quiz: 1, evaluating: 1, results: 2, practice: 3, done: 3 }

function StepBar({ step }) {
  const current = STEP_INDEX[step] ?? 0
  return (
    <div className="hidden sm:flex items-center gap-1">
      {STEPS.map((label, i) => (
        <div key={label} className="flex items-center gap-1">
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
            i === current ? 'bg-purple-100 text-purple-700' : i < current ? 'text-gray-400' : 'text-gray-300'
          }`}>
            <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black ${
              i < current ? 'bg-purple-600 text-white' : i === current ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-400'
            }`}>{i < current ? '✓' : i + 1}</span>
            {label}
          </div>
          {i < STEPS.length - 1 && <div className={`w-4 h-px ${i < current ? 'bg-purple-300' : 'bg-gray-200'}`} />}
        </div>
      ))}
    </div>
  )
}

export function Home() {
  const {
    step, notes, setNotes, questions, answers, currentQuestion,
    results, practiceQuestions, practiceAnswers, currentPractice,
    error, handleGenerateQuiz, selectAnswer, handleNextQuestion,
    handleFixWeakness, selectPracticeAnswer, handleNextPractice, reset,
  } = useBrainBoost()

  const isLoading = step === 'loading' || step === 'evaluating'

  return (
    <div className="min-h-screen bg-[#f8f7ff]">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-purple-100 sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={reset} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white text-sm shadow-sm group-hover:shadow-md transition-shadow">🧠</div>
            <span className="font-black text-gray-900 tracking-tight text-lg">BrainBoost <span className="gradient-text">AI</span></span>
          </button>
          {step !== 'input' && <StepBar step={step} />}
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 py-12">

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-red-700 text-sm font-semibold flex items-center gap-3">
            <span className="text-lg">⚠️</span>
            {error}
          </div>
        )}

        {/* Notes input */}
        {step === 'input' && (
          <NotesInput notes={notes} setNotes={setNotes} onGenerate={handleGenerateQuiz} loading={isLoading} />
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-28 gap-8">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full border-4 border-purple-100 animate-pulse-ring" />
              <div className="absolute inset-0 rounded-full border-4 border-purple-200" />
              <div className="absolute inset-0 rounded-full border-4 border-t-purple-600 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center text-2xl">🧠</div>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-gray-900">
                {step === 'loading' ? 'Analyzing your notes...' : 'Evaluating answers...'}
              </p>
              <p className="text-gray-400 mt-2 text-sm">
                {step === 'loading' ? 'AI is reading your material and crafting questions' : 'Calculating your mastery scores'}
              </p>
            </div>
          </div>
        )}

        {/* Quiz */}
        {step === 'quiz' && questions.length > 0 && (
          <QuizCard
            question={questions[currentQuestion].question}
            options={questions[currentQuestion].options}
            selectedIndex={answers[currentQuestion]}
            onSelect={selectAnswer}
            questionNumber={currentQuestion + 1}
            totalQuestions={questions.length}
            onNext={handleNextQuestion}
            isLast={currentQuestion === questions.length - 1}
          />
        )}

        {/* Results */}
        {step === 'results' && results && (
          <ResultsPanel results={results} onFixWeakness={handleFixWeakness} loading={isLoading} />
        )}

        {/* Practice */}
        {step === 'practice' && practiceQuestions.length > 0 && (
          <PracticePanel
            questions={practiceQuestions}
            answers={practiceAnswers}
            currentIndex={currentPractice}
            onSelect={selectPracticeAnswer}
            onNext={handleNextPractice}
          />
        )}

        {/* Done */}
        {step === 'done' && (
          <div className="text-center py-20">
            <div className="text-7xl mb-6 animate-bounce">🎉</div>
            <h2 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">
              Practice <span className="gradient-text">Complete!</span>
            </h2>
            <p className="text-gray-500 text-lg mb-2 max-w-sm mx-auto">
              You tackled your weak spots head-on. That's how mastery is built.
            </p>
            <p className="text-gray-400 text-sm mb-10">Come back tomorrow to reinforce what you learned.</p>
            <button onClick={reset} className="btn-primary text-base py-4 px-12">
              🧠 Start New Session
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      {step === 'input' && (
        <footer className="text-center py-8 text-xs text-gray-300">
          Built with Kiro AI · BrainBoost AI © 2024
        </footer>
      )}
    </div>
  )
}
