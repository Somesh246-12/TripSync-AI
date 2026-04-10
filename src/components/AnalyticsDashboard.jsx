export default function AnalyticsDashboard({ data }) {
  const { scores, itinerary, moodWeights, satisfactionPerUser, conflicts } = data;

  // Category distribution
  const catCount = {};
  itinerary.forEach(day => day.activities.forEach(act => {
    catCount[act.category] = (catCount[act.category] || 0) + 1;
  }));
  const catData = Object.entries(catCount).map(([name, value]) => ({ name, value }));

  // Daily cost estimate
  const costMap = { Culture: 400, Food: 350, Adventure: 900, Artisan: 300, Nightlife: 600, Relax: 200 };
  const dailyCost = itinerary.map(day => ({
    day: `Day ${day.day}`,
    food: day.activities.filter(a=>a.category==='Food').length * 350,
    entry: day.activities.filter(a=>['Culture','Adventure','Artisan'].includes(a.category)).length * 300,
    transport: 200
  }));

  // Satisfaction per day (mock)
  const dayStats = itinerary.map((day, i) => ({
    day: `Day ${day.day}`,
    person1: Math.round(70 + Math.random() * 20),
    person2: Math.round(68 + Math.random() * 22),
  }));

  const CAT_COLORS = {
    Culture: '#0F6E56', Food: '#d97706', Adventure: '#dc2626',
    Artisan: '#b45309', Nightlife: '#7c3aed', Relax: '#0284c7'
  };

  const totalActivities = itinerary.flatMap(d => d.activities).length;
  const artisanCount = itinerary.flatMap(d => d.activities).filter(a => a.category === 'Artisan').length;
  const totalCost = dailyCost.reduce((s, d) => s + d.food + d.entry + d.transport, 0);

  // Simple bar chart SVG renderer
  function BarChart({ bars, maxVal, height = 120, barW = 40, gap = 16 }) {
    const total = bars.length;
    const svgW = total * (barW + gap) + gap;
    return (
      <svg width="100%" viewBox={`0 0 ${svgW} ${height + 30}`} style={{ overflow: 'visible' }}>
        {bars.map((b, i) => {
          const barH = Math.max(4, (b.value / maxVal) * height);
          const x = gap + i * (barW + gap);
          const y = height - barH;
          return (
            <g key={i}>
              <rect x={x} y={y} width={barW} height={barH} rx="4" fill={b.color || '#0F6E56'} opacity="0.85" />
              <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="10" fill="#374151" fontWeight="600">{b.value}</text>
              <text x={x + barW / 2} y={height + 16} textAnchor="middle" fontSize="9" fill="#6b7280">{b.label}</text>
            </g>
          );
        })}
      </svg>
    );
  }

  // Donut chart SVG
  function DonutChart({ segments, size = 120 }) {
    const r = 40, cx = size / 2, cy = size / 2;
    const circ = 2 * Math.PI * r;
    const total = segments.reduce((s, seg) => s + seg.value, 0);
    let offset = 0;
    return (
      <svg width={size} height={size}>
        {segments.map((seg, i) => {
          const pct = seg.value / total;
          const dash = pct * circ;
          const gap = circ - dash;
          const rot = (offset / total) * 360 - 90;
          offset += seg.value;
          return (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none"
              stroke={seg.color} strokeWidth="18"
              strokeDasharray={`${dash} ${gap}`}
              transform={`rotate(${rot} ${cx} ${cy})`}
              strokeLinecap="butt" />
          );
        })}
        <circle cx={cx} cy={cy} r={28} fill="white" />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1c1917">{total}</text>
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="8" fill="#78716c">activities</text>
      </svg>
    );
  }

  // Radar chart SVG
  function RadarChart({ metrics, size = 160 }) {
    const cx = size / 2, cy = size / 2, r = 55;
    const n = metrics.length;
    const angle = (2 * Math.PI) / n;
    const getPoint = (i, val, radius) => {
      const a = i * angle - Math.PI / 2;
      return [cx + radius * Math.cos(a) * (val / 100), cy + radius * Math.sin(a) * (val / 100)];
    };
    const allPoints = metrics.map((m, i) => getPoint(i, m.value, r));
    const pathD = allPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + ' Z';
    const gridPoints = (pct) => metrics.map((_, i) => {
      const a = i * angle - Math.PI / 2;
      const rv = r * pct;
      return `${cx + rv * Math.cos(a)},${cy + rv * Math.sin(a)}`;
    }).join(' ');
    return (
      <svg width={size} height={size}>
        {[0.25, 0.5, 0.75, 1].map(p => (
          <polygon key={p} points={gridPoints(p)} fill="none" stroke="#e7e5e4" strokeWidth="1" />
        ))}
        {metrics.map((_, i) => {
          const [x, y] = getPoint(i, 100, r);
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e7e5e4" strokeWidth="1" />;
        })}
        <polygon points={allPoints.map(p => p.join(',')).join(' ')} fill="#0F6E56" fillOpacity="0.2" stroke="#0F6E56" strokeWidth="2" />
        {allPoints.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#0F6E56" />)}
        {metrics.map((m, i) => {
          const a = i * angle - Math.PI / 2;
          const lx = cx + (r + 18) * Math.cos(a);
          const ly = cy + (r + 18) * Math.sin(a);
          return <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="#374151" fontWeight="600">{m.label}</text>;
        })}
      </svg>
    );
  }

  return (
    <div className="mt-6 space-y-5">
      {/* Stat metric cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Activities', value: totalActivities, icon: '📋', color: 'bg-emerald-50 border-emerald-200', val: 'text-emerald-700' },
          { label: 'Artisan Stops', value: artisanCount, icon: '🏺', color: 'bg-amber-50 border-amber-200', val: 'text-amber-700' },
          { label: 'Est. Total Cost', value: `₹${totalCost.toLocaleString()}`, icon: '💸', color: 'bg-blue-50 border-blue-200', val: 'text-blue-700' },
          { label: 'Conflicts Resolved', value: conflicts.length, icon: '⚡', color: 'bg-purple-50 border-purple-200', val: 'text-purple-700' }
        ].map(s => (
          <div key={s.label} className={`${s.color} border rounded-2xl p-4`}>
            <div className="text-xl mb-1">{s.icon}</div>
            <div className={`text-2xl font-black ${s.val}`}>{s.value}</div>
            <div className="text-stone-500 text-xs mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Compatibility Radar */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <h4 className="font-bold text-stone-800 mb-1">Compatibility Radar</h4>
          <p className="text-stone-500 text-xs mb-4">Group preference alignment across all dimensions</p>
          <div className="flex items-center justify-center">
            <RadarChart metrics={[
              { label: 'Food', value: scores.food },
              { label: 'Budget', value: scores.budget },
              { label: 'Pace', value: scores.pace },
              { label: 'Culture', value: scores.interests },
              { label: 'Overall', value: scores.overall }
            ]} size={180} />
          </div>
        </div>

        {/* Category Donut */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <h4 className="font-bold text-stone-800 mb-1">Activity Breakdown</h4>
          <p className="text-stone-500 text-xs mb-4">Distribution by category across all days</p>
          <div className="flex items-center gap-6">
            <DonutChart segments={catData.map(c => ({ value: c.value, color: CAT_COLORS[c.name] || '#888' }))} size={130} />
            <div className="space-y-2 flex-1">
              {catData.map(c => (
                <div key={c.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: CAT_COLORS[c.name] || '#888' }}></div>
                  <span className="text-xs text-stone-600 flex-1">{c.name}</span>
                  <span className="text-xs font-bold text-stone-800">{c.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Cost Bar Chart */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <h4 className="font-bold text-stone-800 mb-1">Daily Cost Estimate</h4>
          <p className="text-stone-500 text-xs mb-4">Estimated spend per day (Food + Entry + Transport)</p>
          <BarChart
            bars={dailyCost.map(d => ({
              label: d.day,
              value: d.food + d.entry + d.transport,
              color: '#0F6E56'
            }))}
            maxVal={Math.max(...dailyCost.map(d => d.food + d.entry + d.transport)) * 1.2}
            height={100} barW={44} gap={20}
          />
        </div>

        {/* Satisfaction per day */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5">
          <h4 className="font-bold text-stone-800 mb-1">Traveler Satisfaction / Day</h4>
          <p className="text-stone-500 text-xs mb-4">How balanced the plan is across days</p>
          <div className="space-y-3">
            {dayStats.map((d, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-stone-600 font-medium">{d.day}</span>
                  <div className="flex gap-3">
                    <span className="text-emerald-600 font-bold">{satisfactionPerUser[0]?.name?.slice(0,1)}: {d.person1}%</span>
                    {satisfactionPerUser[1] && <span className="text-blue-600 font-bold">{satisfactionPerUser[1]?.name?.slice(0,1)}: {d.person2}%</span>}
                  </div>
                </div>
                <div className="flex gap-1 h-2">
                  <div className="bg-emerald-400 rounded-l-full" style={{ width: `${d.person1}%`, height: '8px', borderRadius: '4px 0 0 4px' }}></div>
                  <div className="bg-blue-400 rounded-r-full" style={{ width: `${d.person2}%`, height: '8px', borderRadius: '0 4px 4px 0' }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-stone-500"><span className="w-3 h-3 bg-emerald-400 rounded-full inline-block"></span>{satisfactionPerUser[0]?.name}</span>
            {satisfactionPerUser[1] && <span className="flex items-center gap-1.5 text-xs text-stone-500"><span className="w-3 h-3 bg-blue-400 rounded-full inline-block"></span>{satisfactionPerUser[1]?.name}</span>}
          </div>
        </div>
      </div>

      {/* Mood weight breakdown */}
      <div className="bg-white border border-stone-200 rounded-2xl p-5">
        <h4 className="font-bold text-stone-800 mb-1">Mood Composition of Group</h4>
        <p className="text-stone-500 text-xs mb-4">How individual moods were weighted to select the destination</p>
        <div className="space-y-2">
          {Object.entries(moodWeights).map(([mood, pct]) => (
            <div key={mood} className="flex items-center gap-3">
              <span className="text-sm w-24 text-stone-700 font-medium">{mood}</span>
              <div className="flex-1 bg-stone-100 rounded-full h-3 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${Math.round(pct)}%` }}></div>
              </div>
              <span className="text-xs font-bold text-stone-700 w-10 text-right">{Math.round(pct)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
