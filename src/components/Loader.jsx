import { useEffect, useState } from 'react';

const STEPS = [
  { msg: "Analyzing traveler preferences…", icon: "👤", pct: 15 },
  { msg: "Detecting preference conflicts…", icon: "⚡", pct: 30 },
  { msg: "Running conflict resolution engine…", icon: "🔧", pct: 48 },
  { msg: "Calculating mood compatibility…", icon: "🎭", pct: 60 },
  { msg: "Selecting optimal destination…", icon: "📍", pct: 72 },
  { msg: "Sourcing local artisan stops…", icon: "🏺", pct: 82 },
  { msg: "Optimizing route intelligence…", icon: "🗺️", pct: 91 },
  { msg: "Generating day-wise itinerary…", icon: "📋", pct: 97 },
  { msg: "Your perfect trip is ready!", icon: "✨", pct: 100 }
];

export default function Loader({ users }) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let s = 0;
    const interval = setInterval(() => {
      if (s < STEPS.length - 1) {
        s++;
        setStep(s);
        setProgress(STEPS[s].pct);
      } else {
        clearInterval(interval);
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center">
      <div className="max-w-md w-full mx-6">
        {/* Animated icon */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-emerald-100 border-2 border-emerald-200 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl animate-bounce">
            {STEPS[step].icon}
          </div>
          <h2 className="text-2xl font-black text-stone-900 mb-1">AI negotiating preferences</h2>
          <p className="text-stone-500 text-sm">{users?.length || 2} travelers · Finding the perfect balance</p>
        </div>

        {/* Progress bar */}
        <div className="bg-stone-200 rounded-full h-2 mb-3 overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-stone-400 mb-8">
          <span>{STEPS[step].msg}</span>
          <span>{progress}%</span>
        </div>

        {/* Step checklist */}
        <div className="space-y-2">
          {STEPS.slice(0, step + 1).map((s, i) => (
            <div key={i} className={`flex items-center gap-3 text-sm transition-all duration-300 ${i === step ? 'opacity-100' : 'opacity-50'}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${i === step ? 'bg-emerald-500 text-white animate-pulse' : 'bg-emerald-100 text-emerald-600'}`}>
                {i === step ? '…' : '✓'}
              </div>
              <span className={i === step ? 'text-stone-800 font-medium' : 'text-stone-400 line-through'}>{s.msg}</span>
            </div>
          ))}
        </div>

        {/* Traveler pills */}
        {users && (
          <div className="mt-8 flex gap-2 flex-wrap justify-center">
            {users.map((u, i) => (
              <span key={i} className="bg-white border border-stone-200 text-stone-600 text-xs px-3 py-1.5 rounded-full font-medium">
                {u.name || `Traveler ${i+1}`} · {u.mood}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
