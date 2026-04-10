import { useState, useEffect } from 'react';
import MapView from './MapView';
import AnalyticsDashboard from './AnalyticsDashboard';
import ArchitectureDiagram from './ArchitectureDiagram';

const CAT_COLORS = {
  Culture: 'bg-emerald-100 text-emerald-800',
  Food: 'bg-amber-100 text-amber-800',
  Adventure: 'bg-red-100 text-red-800',
  Artisan: 'bg-yellow-100 text-yellow-900',
  Nightlife: 'bg-purple-100 text-purple-800',
  Relax: 'bg-blue-100 text-blue-800'
};
const CAT_ICONS = { Culture:'🏛️', Food:'🍜', Adventure:'⛰️', Artisan:'🏺', Nightlife:'🌙', Relax:'🌊' };
const SEV_COLORS = { high:'bg-red-100 text-red-700 border-red-200', medium:'bg-amber-100 text-amber-700 border-amber-200', low:'bg-blue-100 text-blue-700 border-blue-200' };

function ScoreRing({ score, label, color = '#0F6E56' }) {
  const r = 28, circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="72" height="72">
        <circle cx="36" cy="36" r={r} fill="none" stroke="#e7e5e4" strokeWidth="5" />
        <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="5"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform="rotate(-90 36 36)" />
        <text x="36" y="36" textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="700" fill="#1c1917">{score}%</text>
      </svg>
      <span className="text-xs text-stone-500 font-medium text-center">{label}</span>
    </div>
  );
}

function ActivityCard({ act, artisans }) {
  const [open, setOpen] = useState(false);
  const artisan = artisans?.find(a => a.id === act.artisan_id);
  const isArtisan = act.category === 'Artisan' || !!artisan;

  return (
    <div className={`rounded-2xl border transition-all ${isArtisan ? 'border-amber-300 bg-amber-50' : 'border-stone-200 bg-white'} overflow-hidden`}>
      <div className="p-4 cursor-pointer" onClick={() => setOpen(o=>!o)}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="bg-emerald-600 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg whitespace-nowrap flex-shrink-0">{act.time}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-stone-800 text-sm">{act.name}</span>
                {isArtisan && <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold">★ Artisan</span>}
              </div>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CAT_COLORS[act.category] || 'bg-stone-100 text-stone-600'}`}>
                  {CAT_ICONS[act.category]} {act.category}
                </span>
                <span className="text-xs text-stone-400">⏱ {act.duration}</span>
                <span className="text-xs text-emerald-600 font-medium">{act.cost}</span>
              </div>
            </div>
          </div>
          <span className={`text-stone-400 text-xs mt-1 transition-transform ${open?'rotate-180':''}`}>▼</span>
        </div>
        <p className="text-stone-500 text-xs mt-2 leading-relaxed pl-14">{act.description}</p>
      </div>

      {open && (
        <div className="border-t border-stone-100 p-4 space-y-3">
          {/* Reason chips */}
          <div>
            <div className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Why AI selected this</div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 leading-relaxed">
              💡 {act.why_selected}
            </div>
          </div>

          {/* Artisan info */}
          {artisan && (
            <div className="bg-white border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <img src={artisan.img} alt={artisan.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" onError={e=>e.target.style.display='none'} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-stone-800 text-sm">{artisan.name}</span>
                    <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">{artisan.craft}</span>
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">by {artisan.artisan}</div>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed italic">"{artisan.story}"</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-emerald-600 font-medium">{artisan.price}</span>
                    <a href={`https://www.amazon.in/s?k=${artisan.amazon}`} target="_blank" rel="noopener noreferrer"
                      className="text-xs bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100 px-3 py-1 rounded-full transition-all">
                      🛍 Shop similar →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Map hint */}
          {act.lat && (
            <div className="flex items-center gap-2 text-xs text-stone-400 bg-stone-50 rounded-lg px-3 py-2">
              <span>📍</span> {act.lat.toFixed(4)}, {act.lng.toFixed(4)} · Shown on map above
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Results({ data, users, onRestart }) {
  const [activeDay, setActiveDay] = useState(0);
  const [activeTab, setActiveTab] = useState('itinerary');
  const [mapLoaded, setMapLoaded] = useState(false);
  const [showArch, setShowArch] = useState(false);

  useEffect(() => {
    // Load Leaflet CSS + JS
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }
    if (!window.L) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => setMapLoaded(true);
      document.head.appendChild(script);
    } else {
      setMapLoaded(true);
    }
  }, []);

  const handlePrint = () => window.print();

  const { destination, scores, conflicts, resolutions, itinerary, artisans, routeSavings, satisfactionPerUser, moodWeights, beforeProfiles, estimatedCost } = data;

  const tabs = [
    { id: 'itinerary', label: '📋 Itinerary' },
    { id: 'analytics', label: '📊 Analytics' },
    { id: 'conflicts', label: '⚡ Conflicts' },
    { id: 'artisans', label: '🏺 Artisans' },
    { id: 'before-after', label: '🔄 Before vs After' },
    { id: 'weather', label: '🌤 Weather' }
  ];

  return (
    <div className="min-h-screen bg-stone-50 print:bg-white">
      {/* Nav */}
      <nav className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between print:hidden">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✈</span>
          <span className="font-bold text-stone-800 text-xl">TripSync <span className="text-emerald-600">AI</span></span>
          <span className="ml-3 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-200">
            ✓ Itinerary Generated
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowArch(true)} className="flex items-center gap-2 border border-stone-200 hover:border-stone-300 text-stone-600 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all bg-white">
            🏗 Architecture
          </button>
          <button onClick={handlePrint} className="flex items-center gap-2 border border-stone-200 hover:border-stone-300 text-stone-600 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all bg-white">
            📄 Export PDF
          </button>
          <button onClick={onRestart} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all">
            New Trip
          </button>
        </div>
      </nav>
      {showArch && <ArchitectureDiagram onClose={() => setShowArch(false)} />}

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Destination Hero */}
        <div className="relative rounded-3xl overflow-hidden mb-8 h-64">
          <img src={destination.img} alt={destination.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-end p-8">
            <div>
              <div className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">AI Selected Destination</div>
              <h1 className="text-4xl font-black text-white mb-1">{destination.name}</h1>
              <p className="text-white/80 text-sm">{destination.state} · {destination.tagline}</p>
              <div className="flex items-center gap-3 mt-3 flex-wrap">
                <span className="bg-white/20 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">{data.totalDays} Days</span>
                <span className="bg-white/20 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">{data.totalActivities} Activities</span>
                <span className="bg-white/20 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">Est. {estimatedCost}</span>
                <span className="bg-emerald-500/80 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">🌤 {destination.weather}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compatibility Scores */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-bold text-stone-800 text-lg">Compatibility Score Card</h2>
              <p className="text-stone-500 text-xs mt-0.5">How well this plan satisfies all travelers</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-emerald-600">{scores.overall}%</div>
              <div className="text-stone-500 text-xs">Overall match</div>
            </div>
          </div>
          <div className="flex items-center justify-around flex-wrap gap-4 mb-6">
            <ScoreRing score={scores.food} label="🍜 Food" color="#d97706" />
            <ScoreRing score={scores.budget} label="💸 Budget" color="#0284c7" />
            <ScoreRing score={scores.pace} label="🚶 Pace" color="#7c3aed" />
            <ScoreRing score={scores.interests} label="🎯 Interests" color="#0F6E56" />
          </div>
          {/* Per-user satisfaction */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 border-t border-stone-100 pt-4">
            {satisfactionPerUser.map((u, i) => {
              const colors = ['emerald','blue','amber','rose'];
              const col = colors[i % colors.length];
              const bgMap = { emerald:'bg-emerald-50 border-emerald-200', blue:'bg-blue-50 border-blue-200', amber:'bg-amber-50 border-amber-200', rose:'bg-rose-50 border-rose-200' };
              const txtMap = { emerald:'text-emerald-700', blue:'text-blue-700', amber:'text-amber-700', rose:'text-rose-700' };
              const dotMap = { emerald:'bg-emerald-500', blue:'bg-blue-500', amber:'bg-amber-500', rose:'bg-rose-500' };
              return (
                <div key={i} className={`${bgMap[col]} border rounded-xl p-3 text-center`}>
                  <div className={`w-8 h-8 ${dotMap[col]} rounded-full flex items-center justify-center text-white text-xs font-bold mx-auto mb-1`}>{u.avatar}</div>
                  <div className={`font-bold ${txtMap[col]} text-lg`}>{u.score}%</div>
                  <div className="text-stone-500 text-xs">{u.name}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Route Intelligence */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <span className="text-xl mt-0.5">🗺️</span>
            <div>
              <div className="font-semibold text-emerald-800 mb-2">Route Intelligence — AI Optimizations</div>
              <div className="space-y-1.5">
                {routeSavings.map((s,i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-emerald-700">
                    <span className="text-emerald-500">✓</span> {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 mb-6">
          {mapLoaded ? (
            <MapView destination={destination} itinerary={itinerary} artisans={artisans} />
          ) : (
            <div className="h-64 bg-stone-100 rounded-xl flex items-center justify-center text-stone-400">
              <div className="text-center">
                <div className="text-3xl mb-2 animate-spin">🗺️</div>
                <div className="text-sm">Loading map…</div>
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-5">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${activeTab===t.id ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-300'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Itinerary Tab */}
        {activeTab === 'itinerary' && (
          <div>
            <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
              {itinerary.map((day, i) => (
                <button key={i} onClick={() => setActiveDay(i)}
                  className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${activeDay===i ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'}`}>
                  Day {day.day}
                  <div className={`text-xs mt-0.5 ${activeDay===i ? 'text-stone-300' : 'text-stone-400'}`}>{day.theme}</div>
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-5">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white font-black text-sm">{itinerary[activeDay]?.day}</div>
                <div>
                  <h3 className="font-bold text-stone-800">{itinerary[activeDay]?.theme}</h3>
                  <div className="text-stone-500 text-xs">{itinerary[activeDay]?.activities?.length} activities · Click any card for details</div>
                </div>
              </div>
              <div className="space-y-3">
                {itinerary[activeDay]?.activities?.map((act, i) => (
                  <ActivityCard key={i} act={act} artisans={artisans} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <AnalyticsDashboard data={data} />
        )}

        {/* Conflicts Tab */}
        {activeTab === 'conflicts' && (
          <div className="space-y-4">
            {conflicts.length === 0 ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-3">✅</div>
                <div className="font-semibold text-emerald-800">No major conflicts detected!</div>
                <div className="text-emerald-600 text-sm mt-1">All travelers have compatible preferences</div>
              </div>
            ) : conflicts.map((c, i) => (
              <div key={i} className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
                <div className="flex items-stretch">
                  <div className="flex-1 p-5">
                    <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border mb-2 ${SEV_COLORS[c.severity]}`}>
                      {c.severity.toUpperCase()} CONFLICT
                    </div>
                    <div className="font-semibold text-stone-800 mb-1">{c.icon} {c.type} Conflict</div>
                    <p className="text-stone-500 text-sm">{c.description}</p>
                  </div>
                  <div className="w-px bg-stone-100"></div>
                  <div className="flex-1 p-5 bg-emerald-50">
                    <div className="text-xs font-bold text-emerald-600 mb-2">✓ AI RESOLUTION</div>
                    <p className="text-emerald-800 text-sm">{resolutions[i]?.solution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Artisans Tab */}
        {activeTab === 'artisans' && (
          <div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4 flex items-start gap-3">
              <span className="text-xl">🏺</span>
              <div>
                <div className="font-semibold text-amber-800 text-sm">Local Artisan Stops — On Your Route</div>
                <div className="text-amber-700 text-xs mt-0.5">These craftspeople are placed along your exact path. Every visit directly supports a local family.</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {artisans.map(a => (
                <div key={a.id} className="bg-white rounded-2xl border border-amber-200 overflow-hidden hover:shadow-md transition-all">
                  <div className="relative h-40">
                    <img src={a.img} alt={a.name} className="w-full h-full object-cover" onError={e=>e.target.style.background='#fef3c7'} />
                    <div className="absolute top-3 left-3">
                      <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">{a.category}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-bold text-stone-800 text-sm">{a.name}</h4>
                      <span className="text-xs text-emerald-600 font-medium whitespace-nowrap">{a.price}</span>
                    </div>
                    <div className="text-xs text-stone-500 mb-2">{a.craft} · by {a.artisan}</div>
                    <p className="text-stone-600 text-xs leading-relaxed mb-3">{a.description}</p>
                    <div className="bg-amber-50 border border-amber-100 rounded-lg p-2.5 mb-3">
                      <div className="text-xs text-amber-800 leading-relaxed italic">"{a.story}"</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-stone-400">📍 On your route</span>
                      <a href={`https://www.amazon.in/s?k=${a.amazon}`} target="_blank" rel="noopener noreferrer"
                        className="ml-auto text-xs bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100 px-3 py-1.5 rounded-full transition-all font-medium">
                        🛍 Shop similar on Amazon →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Before vs After Tab */}
        {activeTab === 'before-after' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">❌</span>
                <h3 className="font-bold text-red-800">Raw Preferences (Conflicting)</h3>
              </div>
              <div className="space-y-3">
                {beforeProfiles.map((u,i) => (
                  <div key={i} className="bg-white border border-red-100 rounded-xl p-3">
                    <div className="font-semibold text-stone-800 text-sm mb-2">{u.name}</div>
                    <div className="space-y-1 text-xs text-stone-500">
                      <div>🎭 Mood: <span className="text-stone-700">{u.mood}</span></div>
                      <div>🏃 Pace: <span className="text-stone-700">{u.pace}</span></div>
                      <div>💸 Budget: <span className="text-stone-700">₹{u.budget?.toLocaleString()}/day</span></div>
                      <div>🎯 Interests: <span className="text-stone-700">{u.interests?.join(', ')}</span></div>
                    </div>
                  </div>
                ))}
                {conflicts.length > 0 && (
                  <div className="bg-red-100 border border-red-200 rounded-xl p-3 mt-3">
                    <div className="text-xs font-bold text-red-700 mb-1">{conflicts.length} conflict(s) detected:</div>
                    {conflicts.map((c,i)=>(
                      <div key={i} className="text-xs text-red-600">• {c.icon} {c.description}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">✅</span>
                <h3 className="font-bold text-emerald-800">AI Optimized Output</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-white border border-emerald-200 rounded-xl p-3">
                  <div className="font-semibold text-stone-800 text-sm mb-2">📍 Destination: {destination.name}</div>
                  <div className="text-xs text-stone-500">{destination.tagline}</div>
                </div>
                <div className="bg-white border border-emerald-200 rounded-xl p-3">
                  <div className="font-semibold text-stone-800 text-sm mb-2">📊 Compatibility: {scores.overall}% overall</div>
                  <div className="space-y-1">
                    {[['Food',scores.food],['Budget',scores.budget],['Pace',scores.pace],['Interests',scores.interests]].map(([k,v])=>(
                      <div key={k} className="flex items-center gap-2 text-xs">
                        <span className="text-stone-500 w-16">{k}</span>
                        <div className="flex-1 bg-stone-100 rounded-full h-1.5 overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{width:`${v}%`}}></div>
                        </div>
                        <span className="text-emerald-600 font-semibold">{v}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white border border-emerald-200 rounded-xl p-3">
                  <div className="font-semibold text-stone-800 text-sm mb-2">✓ Resolutions Applied</div>
                  {resolutions.map((r,i)=>(
                    <div key={i} className="text-xs text-emerald-700 mb-1">• {r.solution}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Weather Tab */}
        {activeTab === 'weather' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-stone-200 rounded-2xl p-6">
              <h3 className="font-bold text-stone-800 mb-4">Weather Forecast</h3>
              <div className="text-center mb-4">
                <div className="text-5xl mb-2">🌤</div>
                <div className="text-3xl font-black text-stone-900">{destination.weather}</div>
                <div className="text-stone-500 text-sm mt-1">{destination.name}, {destination.state}</div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                {[['Mon','⛅','28°'],['Tue','☀️','31°'],['Wed','🌤','29°'],['Thu','⛅','27°'],['Fri','☀️','30°'],['Sat','🌤','28°']].map(([d,w,t])=>(
                  <div key={d} className="text-center bg-stone-50 rounded-xl p-3">
                    <div className="text-xs text-stone-500 mb-1">{d}</div>
                    <div className="text-lg">{w}</div>
                    <div className="text-xs font-bold text-stone-700">{t}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-bold text-blue-800 mb-3">AI Packing Suggestions</h3>
              <div className="space-y-2 text-sm text-blue-700">
                {['Light cotton clothes recommended','Comfortable walking shoes essential','Sunscreen SPF 50+','Reusable water bottle','Small day backpack for artisan stops','Camera for heritage sites'].map(s=>(
                  <div key={s} className="flex items-center gap-2"><span className="text-blue-400">✓</span>{s}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PDF Export bottom bar */}
        <div className="mt-8 bg-stone-900 rounded-2xl p-5 flex items-center justify-between flex-wrap gap-4 print:hidden">
          <div>
            <div className="font-bold text-white">Ready to travel?</div>
            <div className="text-stone-400 text-sm mt-0.5">Export your complete {data.totalDays}-day itinerary as PDF</div>
          </div>
          <div className="flex gap-3">
            <button onClick={onRestart} className="border border-stone-600 text-stone-300 hover:text-white hover:border-stone-400 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all">
              ← Plan Another Trip
            </button>
            <button onClick={handlePrint} className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-6 py-2.5 rounded-xl transition-all">
              📄 Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
