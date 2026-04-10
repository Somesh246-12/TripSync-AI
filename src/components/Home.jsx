import { useEffect, useState } from 'react';

const taglines = [
  "AI that balances group travel preferences",
  "Two travelers. One perfect itinerary.",
  "Smart conflict detection. Smarter planning.",
  "Because compromise shouldn't feel like settling."
];

export default function Home({ onStart }) {
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setTaglineIdx(i => (i+1) % taglines.length); setVisible(true); }, 400);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  const features = [
    { icon: "🤝", title: "Group Reconciliation", desc: "Detects conflicts between traveler preferences and auto-resolves them" },
    { icon: "🧠", title: "Explainable AI", desc: "Every activity tells you exactly why it was chosen for each traveler" },
    { icon: "🏺", title: "Artisan Stops", desc: "Hidden local craftspeople placed along your exact route" },
    { icon: "📊", title: "Compatibility Score", desc: "Visual proof that every traveler's needs are satisfied" },
    { icon: "🗺️", title: "Route Intelligence", desc: "Optimizes order of places to save travel time automatically" },
    { icon: "📄", title: "PDF Export", desc: "Download your complete itinerary to take anywhere" }
  ];

  const destinations = [
    { name: "Jaipur", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&q=80" },
    { name: "Goa", img: "https://images.unsplash.com/photo-1587922546307-776227941871?w=400&q=80" },
    { name: "Manali", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&q=80" },
    { name: "Udaipur", img: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=400&q=80" },
    { name: "Varanasi", img: "https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=400&q=80" },
    { name: "Rishikesh", img: "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?w=400&q=80" }
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Nav */}
      <nav className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✈</span>
          <span className="font-bold text-stone-800 text-xl tracking-tight">TripSync <span className="text-emerald-600">AI</span></span>
        </div>
        <button onClick={onStart} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all">
          Start Planning →
        </button>
      </nav>

      {/* Hero */}
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse inline-block"></span>
          AI-powered group travel reconciliation
        </div>
        <h1 className="text-6xl font-black text-stone-900 leading-tight mb-6 tracking-tight">
          Travel together.<br />
          <span className="text-emerald-600">Disagree less.</span>
        </h1>
        <div className="h-8 mb-8">
          <p className={`text-xl text-stone-500 transition-opacity duration-400 ${visible ? 'opacity-100' : 'opacity-0'}`}>
            {taglines[taglineIdx]}
          </p>
        </div>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button onClick={onStart} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all hover:scale-105 shadow-lg shadow-emerald-200">
            Start Planning ✨
          </button>
          <div className="flex items-center gap-2 text-stone-500 text-sm">
            <span>⚡</span> <span>2 min to your perfect itinerary</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 mt-12 pt-12 border-t border-stone-200">
          {[["5 destinations", "covered"], ["12 artisan spots", "on route"], ["100% conflict", "resolution"], ["PDF export", "included"]].map(([num, label]) => (
            <div key={num} className="text-center">
              <div className="font-bold text-stone-900 text-lg">{num}</div>
              <div className="text-stone-500 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Destination preview */}
      <div className="bg-white py-16 border-y border-stone-200">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-stone-800 mb-2">AI selects your destination</h2>
          <p className="text-stone-500 mb-8 text-sm">Based on group mood, budget and interests — automatically</p>
          <div className="grid grid-cols-6 gap-3">
            {destinations.map(d => (
              <div key={d.name} className="relative rounded-xl overflow-hidden aspect-square group cursor-pointer">
                <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
                  <span className="text-white text-xs font-semibold">{d.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-stone-800 mb-2 text-center">Everything a group trip needs</h2>
        <p className="text-stone-500 text-sm text-center mb-10">Built for hackathon, designed for real use</p>
        <div className="grid grid-cols-3 gap-4">
          {features.map(f => (
            <div key={f.title} className="bg-white border border-stone-200 rounded-2xl p-5 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="text-2xl mb-3">{f.icon}</div>
              <div className="font-semibold text-stone-800 mb-1">{f.title}</div>
              <div className="text-stone-500 text-sm leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-emerald-600 py-16 text-center">
        <h2 className="text-3xl font-black text-white mb-4">Ready to plan smarter?</h2>
        <p className="text-emerald-100 mb-8">Add 2–4 travelers, enter preferences, get your itinerary in seconds</p>
        <button onClick={onStart} className="bg-white text-emerald-700 font-bold px-8 py-4 rounded-2xl text-lg hover:scale-105 transition-all shadow-xl">
          Start Planning Now →
        </button>
      </div>

      <footer className="text-center py-8 text-stone-400 text-sm bg-stone-50 border-t border-stone-200">
        TripSync AI · Built with ❤️ at AITHON Hackathon
      </footer>
    </div>
  );
}
