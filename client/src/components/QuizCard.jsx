export function QuizCard({ question, options, selectedIndex, onSelect, questionNumber, totalQuestions, onNext, isLast, showResult, correctIndex }) {
  const optionLabels = ['A', 'B', 'C', 'D']

  function getOptionStyle(index) {
    const base = 'w-full text-left p-4 rounded-xl border-2 transition-all duration-150 cursor-pointer flex items-start gap-3'
    if (showResult) {
      if (index === correctIndex) return `${base} border-green-400 bg-green-50 text-green-800`
      if (index === selectedIndex) return `${base} border-red-400 bg-red-50 text-red-800`
      return `${base} border-gray-100 bg-gray-50 text-gray-400 cursor-default`
    }
    if (index === selectedIndex) return `${base} border-purple-500 bg-purple-50 text-purple-900 shadow-sm shadow-purple-100`
    return `${base} border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:bg-purple-50`
  }

  function getLabelStyle(index) {
    if (showResult) {
      if (index === correctIndex) return 'bg-green-500 text-white'
      if (index === selectedIndex) return 'bg-red-400 text-white'
      return 'bg-gray-200 text-gray-400'
    }
    if (index === selectedIndex) return 'bg-purple-600 text-white'
    return 'bg-gray-100 text-gray-500'
  }

  const progress = (questionNumber / totalQuestions) * 100

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress header */}
      <div className="card p-5 mb-5">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-sm font-bold gradient-text">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-400 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="card p-7 mb-4">
        <p className="text-xl font-bold text-gray-900 leading-relaxed">{question}</p>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-5">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => !showResult && onSelect(index)}
            disabled={showResult}
            className={getOptionStyle(index)}
          >
            <span className={`flex-shrink-0 w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${getLabelStyle(index)}`}>
              {optionLabels[index]}
            </span>
            <span className="text-sm font-medium leading-relaxed pt-0.5">{option}</span>
          </button>
        ))}
      </div>

      {/* Next button */}
      <button
        onClick={onNext}
        disabled={selectedIndex === null || selectedIndex === undefined}
        className="btn-primary w-full text-center py-4 text-base"
      >
        {isLast ? '🎯 Submit Quiz & See Results' : 'Next Question →'}
      </button>
    </div>
  )
}
