import { QuizCard } from './QuizCard'

export function PracticePanel({
  questions,
  answers,
  currentIndex,
  onSelect,
  onNext,
}) {
  const question = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="text-3xl mb-2">🎯</div>
        <h2 className="text-2xl font-bold text-gray-900">Targeted Practice</h2>
        <p className="text-gray-500 mt-1">Fixing your weak spots with focused questions</p>
      </div>

      <QuizCard
        question={question.question}
        options={question.options}
        selectedIndex={answers[currentIndex]}
        onSelect={onSelect}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        onNext={onNext}
        isLast={isLast}
      />
    </div>
  )
}
