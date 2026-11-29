const SAMPLE_NOTES = `Photosynthesis is the biological process by which plants, algae, and cyanobacteria convert light energy into chemical energy stored as glucose.

The process occurs in two main stages inside the chloroplast:

Light-dependent reactions (occur in thylakoid membranes):
- Chlorophyll absorbs sunlight and uses it to split water molecules
- Oxygen is released as a byproduct
- ATP and NADPH are produced as energy carriers

Light-independent reactions — Calvin Cycle (occur in stroma):
- CO2 is fixed using ATP and NADPH from the first stage
- Glucose (G3P) is synthesized through carbon fixation
- RuBisCO enzyme catalyzes the first step of carbon fixation

Key factors affecting photosynthesis rate: light intensity, CO2 concentration, temperature, and water availability. Chlorophyll primarily absorbs red and blue wavelengths, reflecting green.`

export function NotesInput({ notes, setNotes, onGenerate, loading }) {
  const charCount = notes.trim().length
  const isReady = charCount >= 50

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="animate-float inline-block text-6xl mb-5">🧠</div>
        <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider">
          ✦ AI-Powered Learning
        </div>
        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-4 leading-[1.1] tracking-tight">
          Study smarter,{' '}
          <span className="gradient-text">not harder</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-lg mx-auto leading-relaxed">
          Paste your notes → get a quiz → discover gaps → master every topic.
        </p>
      </div>

      {/* Main card */}
      <div className="card p-7 mb-5">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-bold text-gray-800 uppercase tracking-wide">
            📄 Your Study Notes
          </label>
          <button
            onClick={() => setNotes(SAMPLE_NOTES)}
            disabled={loading}
            className="text-xs text-purple-600 font-semibold hover:text-purple-800 border border-purple-200 hover:border-purple-400 hover:bg-purple-50 px-3 py-1.5 rounded-lg transition-all"
          >
            Try sample ✦
          </button>
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste your lecture notes, textbook excerpts, or study material here...&#10;&#10;Tip: The more detailed your notes, the better the quiz questions will be."
          className="w-full h-56 p-4 text-gray-800 text-sm leading-relaxed border-2 border-gray-100 rounded-xl resize-none focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-50 transition-all placeholder-gray-300 bg-gray-50"
          disabled={loading}
        />

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full transition-colors ${isReady ? 'bg-green-400' : 'bg-gray-300'}`} />
            <span className={`text-xs font-semibold ${isReady ? 'text-green-600' : 'text-gray-400'}`}>
              {isReady ? 'Ready to generate' : `${charCount} / 50 chars minimum`}
            </span>
          </div>
          <button onClick={onGenerate} disabled={!isReady || loading} className="btn-primary">
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Generating...
              </span>
            ) : '✨ Generate Quiz'}
          </button>
        </div>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: '📝', step: '01', title: 'Paste notes', desc: 'Any subject, any length' },
          { icon: '🎯', step: '02', title: 'Take quiz', desc: '5 AI-crafted questions' },
          { icon: '🚀', step: '03', title: 'Fix gaps', desc: 'Targeted practice' },
        ].map((item) => (
          <div key={item.step} className="card p-5 text-center group hover:border-purple-200">
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{item.icon}</div>
            <div className="text-xs font-bold text-purple-400 mb-1">{item.step}</div>
            <div className="font-bold text-gray-800 text-sm">{item.title}</div>
            <div className="text-xs text-gray-400 mt-1">{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
