import { useState } from 'react';

const INTERESTS = ['History', 'Food', 'Nightlife', 'Nature', 'Shopping', 'Culture', 'Adventure', 'Wellness'];
const MOODS = ['Relaxed', 'Adventurous', 'Cultural', 'Budget', 'Luxury'];
const PACES = ['Slow', 'Moderate', 'Fast'];
const MOOD_ICONS = { Relaxed:'😌', Adventurous:'🧗', Cultural:'🏛️', Budget:'💰', Luxury:'✨' };
const PACE_ICONS = { Slow:'🐢', Moderate:'🚶', Fast:'⚡' };
const INTEREST_ICONS = { History:'🏛️', Food:'🍜', Nightlife:'🌙', Nature:'🌿', Shopping:'🛍️', Culture:'🎭', Adventure:'⛰️', Wellness:'🧘' };

function UserCard({ user, idx, onChange, onRemove, canRemove }) {
  const colors = ['emerald','blue','amber','rose'];
  const col = colors[idx % colors.length];
  const colMap = {
    emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', badge: 'bg-emerald-600', text: 'text-emerald-700', ring: 'ring-emerald-500', btn: 'bg-emerald-600 hover:bg-emerald-700', sel: 'bg-emerald-600 text-white border-emerald-600', unsel: 'border-stone-200 text-stone-600 hover:border-emerald-400 bg-white' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-600', text: 'text-blue-700', ring: 'ring-blue-500', btn: 'bg-blue-600 hover:bg-blue-700', sel: 'bg-blue-600 text-white border-blue-600', unsel: 'border-stone-200 text-stone-600 hover:border-blue-400 bg-white' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-500', text: 'text-amber-700', ring: 'ring-amber-500', btn: 'bg-amber-500 hover:bg-amber-600', sel: 'bg-amber-500 text-white border-amber-500', unsel: 'border-stone-200 text-stone-600 hover:border-amber-400 bg-white' },
    rose: { bg: 'bg-rose-50', border: 'border-rose-200', badge: 'bg-rose-500', text: 'text-rose-700', ring: 'ring-rose-500', btn: 'bg-rose-500 hover:bg-rose-600', sel: 'bg-rose-500 text-white border-rose-500', unsel: 'border-stone-200 text-stone-600 hover:border-rose-400 bg-white' }
  };
  const c = colMap[col];

  const toggleInterest = (interest) => {
    const cur = user.interests || [];
    const updated = cur.includes(interest) ? cur.filter(i=>i!==interest) : [...cur, interest];
    onChange({ ...user, interests: updated });
  };

  return (
    <div className={`bg-white rounded-2xl border ${c.border} shadow-sm overflow-hidden`}>
      <div className={`${c.bg} px-6 py-4 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 ${c.badge} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
            {user.name ? user.name.slice(0,2).toUpperCase() : `T${idx+1}`}
          </div>
          <div>
            <div className={`font-semibold ${c.text} text-sm`}>Traveler {idx+1}</div>
            <div className="text-stone-500 text-xs">Enter preferences below</div>
          </div>
        </div>
        {canRemove && (
          <button onClick={onRemove} className="w-7 h-7 bg-white border border-stone-200 rounded-full flex items-center justify-center text-stone-400 hover:text-rose-500 hover:border-rose-300 transition-all text-sm">×</button>
        )}
      </div>

      <div className="p-6 space-y-5">
        {/* Name */}
        <div>
          <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Name</label>
          <input
            type="text"
            placeholder={`Traveler ${idx+1} name`}
            value={user.name || ''}
            onChange={e => onChange({...user, name: e.target.value})}
            className={`w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-800 text-sm focus:outline-none focus:ring-2 ${c.ring} focus:border-transparent transition-all`}
          />
        </div>

        {/* Interests */}
        <div>
          <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Interests <span className="text-stone-400 font-normal">(pick any)</span></label>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map(i => (
              <button key={i} onClick={() => toggleInterest(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${(user.interests||[]).includes(i) ? c.sel : c.unsel}`}>
                <span>{INTEREST_ICONS[i]}</span>{i}
              </button>
            ))}
          </div>
        </div>

        {/* Mood */}
        <div>
          <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Travel Mood</label>
          <div className="flex gap-2 flex-wrap">
            {MOODS.map(m => (
              <button key={m} onClick={() => onChange({...user, mood: m})}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${user.mood===m ? c.sel : c.unsel}`}>
                {MOOD_ICONS[m]} {m}
              </button>
            ))}
          </div>
        </div>

        {/* Pace */}
        <div>
          <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Pace</label>
          <div className="flex gap-2">
            {PACES.map(p => (
              <button key={p} onClick={() => onChange({...user, pace: p})}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${user.pace===p ? c.sel : c.unsel}`}>
                {PACE_ICONS[p]} {p}
              </button>
            ))}
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
            Daily Budget: <span className={`${c.text} font-bold`}>₹{(user.budget||2000).toLocaleString()}</span>
          </label>
          <input type="range" min="500" max="8000" step="100"
            value={user.budget||2000}
            onChange={e => onChange({...user, budget: Number(e.target.value)})}
            className={`w-full h-2 rounded-full appearance-none cursor-pointer accent-current ${c.text}`}
          />
          <div className="flex justify-between text-xs text-stone-400 mt-1">
            <span>₹500</span><span>₹8,000/day</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InputForm({ onGenerate }) {
  const [users, setUsers] = useState([
    { name: 'Arjun', interests: ['History','Culture'], mood: 'Cultural', pace: 'Slow', budget: 1500 },
    { name: 'Priya', interests: ['Food','Nightlife'], mood: 'Adventurous', pace: 'Fast', budget: 3500 }
  ]);

  const updateUser = (idx, updated) => {
    setUsers(prev => prev.map((u,i) => i===idx ? updated : u));
  };

  const addUser = () => {
    if (users.length < 4) {
      setUsers(prev => [...prev, { name: '', interests: [], mood: 'Cultural', pace: 'Moderate', budget: 2000 }]);
    }
  };

  const removeUser = (idx) => {
    setUsers(prev => prev.filter((_,i) => i!==idx));
  };

  const isValid = users.every(u => u.name && u.interests?.length > 0 && u.mood && u.pace);

  const conflicts = (() => {
    if (users.length < 2) return [];
    const issues = [];
    const paceVals = { Slow:1, Moderate:2, Fast:3 };
    const paces = users.map(u=>paceVals[u.pace]||2);
    if (Math.max(...paces) - Math.min(...paces) >= 2) issues.push({ icon:'🏃', text:'Pace conflict detected' });
    const budgets = users.map(u=>u.budget||2000);
    if (Math.max(...budgets) - Math.min(...budgets) > 1500) issues.push({ icon:'💸', text:'Budget gap detected' });
    const moods = [...new Set(users.map(u=>u.mood))];
    if (moods.length > 1) issues.push({ icon:'🎭', text:`${moods.length} different moods` });
    return issues;
  })();

  return (
    <div className="min-h-screen bg-stone-50">
      <nav className="bg-white border-b border-stone-200 px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">✈</span>
        <span className="font-bold text-stone-800 text-xl">TripSync <span className="text-emerald-600">AI</span></span>
        <span className="text-stone-300 mx-2">|</span>
        <span className="text-stone-500 text-sm">Add Travelers</span>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-stone-900">Add your travelers</h1>
            <p className="text-stone-500 mt-1">Enter preferences for each person — AI reconciles everything</p>
          </div>
          <div className="flex items-center gap-3">
            {users.length < 4 && (
              <button onClick={addUser} className="flex items-center gap-2 border border-stone-300 hover:border-emerald-400 text-stone-600 hover:text-emerald-700 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all bg-white">
                + Add Traveler <span className="text-xs text-stone-400">({users.length}/4)</span>
              </button>
            )}
          </div>
        </div>

        {/* Conflict preview */}
        {conflicts.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
            <span className="text-lg mt-0.5">⚡</span>
            <div>
              <div className="text-amber-800 font-semibold text-sm mb-1">AI conflict detection — live preview</div>
              <div className="flex gap-3 flex-wrap">
                {conflicts.map((c,i) => (
                  <span key={i} className="text-amber-700 text-xs bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
                    {c.icon} {c.text}
                  </span>
                ))}
                <span className="text-amber-600 text-xs">→ AI will auto-resolve these</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {users.map((user, idx) => (
            <UserCard key={idx} user={user} idx={idx} onChange={u=>updateUser(idx,u)} onRemove={()=>removeUser(idx)} canRemove={users.length>2} />
          ))}
        </div>

        <div className="flex items-center justify-between bg-white border border-stone-200 rounded-2xl p-5">
          <div>
            <div className="font-semibold text-stone-800">{users.length} travelers ready</div>
            <div className="text-stone-500 text-sm mt-0.5">
              {isValid ? '✅ All preferences filled — ready to generate' : '⚠️ Please fill all required fields (name, interests, mood, pace)'}
            </div>
          </div>
          <button
            onClick={() => onGenerate(users)}
            disabled={!isValid}
            className={`flex items-center gap-2 font-bold px-7 py-4 rounded-2xl text-base transition-all ${isValid ? 'bg-emerald-600 hover:bg-emerald-700 text-white hover:scale-105 shadow-lg shadow-emerald-200' : 'bg-stone-200 text-stone-400 cursor-not-allowed'}`}>
            Generate Smart Itinerary 🚀
          </button>
        </div>
      </div>
    </div>
  );
}
