export function ProgressBar({ label, percentage }) {
  const color =
    percentage >= 80 ? 'from-green-400 to-emerald-500'
    : percentage >= 60 ? 'from-yellow-400 to-amber-400'
    : 'from-red-400 to-rose-500'

  const textColor =
    percentage >= 80 ? 'text-green-600'
    : percentage >= 60 ? 'text-yellow-600'
    : 'text-red-500'

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-gray-700">{label}</span>
        <span className={`text-sm font-bold ${textColor}`}>{percentage}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
        <div
          className={`h-3 rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
