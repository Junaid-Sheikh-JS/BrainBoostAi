import { ProgressBar } from './ui/ProgressBar'

export function ResultsPanel({ results, onFixWeakness, loading }) {
  const { score, total, topicMastery, weakTopics } = results
  const pct = Math.round((score / total) * 100)
  const hasWeak = weakTopics && weakTopics.length > 0

  const scoreConfig =
    pct === 100 ? { emoji: '🏆', label: 'Perfect Score!', color: 'text-green-600', bg: 'from-green-50 to-emerald-50', border: 'border-green-200' }
    : pct >= 80  ? { emoji: '💪', label: 'Great Work!', color: 'text-blue-600', bg: 'from-blue-50 to-sky-50', border: 'border-blue-200' }
    : pct >= 60  ? { emoji: '📚', label: 'Good Effort!', color: 'text-yellow-600', bg: 'from-yellow-50 to-amber-50', border: 'border-yellow-200' }
    : { emoji: '🔥', label: "Keep Grinding!", color: 'text-red-500', bg: 'from-red-50 to-rose-50', border: 'border-red-200' }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5">
      {/* Score hero */}
      <div className={`card p-8 text-center bg-gradient-to-br ${scoreConfig.bg} border-2 ${scoreConfig.border}`}>
        <div className="text-5xl mb-3">{scoreConfig.emoji}</div>
        <div className="text-7xl font-black text-gray-900 mb-1">
          {score}<span className="text-3xl text-gray-400 font-normal"> / {total}</span>
        </div>
        <p className={`text-xl font-bold ${scoreConfig.color}`}>{scoreConfig.label}</p>
        <p className="text-sm text-gray-500 mt-1">{pct}% correct across all topics</p>
      </div>

      {/* Mastery chart */}
      <div className="card p-7">
        <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
          <span className="text-lg">📊</span>
          <span>Topic Mastery</span>
        </h2>
        <div className="space-y-5">
          {topicMastery.map((t) => (
            <ProgressBar key={t.topic} label={t.topic} percentage={t.percentage} />
          ))}
        </div>
      </div>

      {/* Weak topics / CTA */}
      {hasWeak ? (
        <div className="card p-7 border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-red-50">
          <div className="flex items-start gap-4 mb-5">
            <div className="text-3xl">⚡</div>
            <div>
              <h2 className="font-bold text-gray-900 text-lg">Weak Areas Detected</h2>
              <p className="text-sm text-gray-500 mt-1">
                You scored below 60% on {weakTopics.length} topic{weakTopics.length > 1 ? 's' : ''}. Let's fix that now.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-5">
            {weakTopics.map((t) => (
              <span key={t} className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full border border-red-200">
                {t}
              </span>
            ))}
          </div>
          <button
            onClick={onFixWeakness}
            disabled={loading}
            className="btn-primary w-full py-4 text-base"
          >
            {loading ? '⏳ Loading practice...' : '🎯 Fix My Weakness'}
          </button>
        </div>
      ) : (
        <div className="card p-7 border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 text-center">
          <div className="text-4xl mb-3">🌟</div>
          <p className="font-bold text-green-700 text-lg">No weak areas — you nailed it!</p>
          <p className="text-sm text-gray-500 mt-2">You scored 60% or above on every topic.</p>
        </div>
      )}
    </div>
  )
}
