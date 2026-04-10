import React, { useState } from 'react';

export default function ArchitectureDiagram({ onClose }) {
  const nodes = {
    frontend: [
      { id: 'home', label: 'Home Screen', sub: 'Landing + CTA', x: 60, y: 40 },
      { id: 'input', label: 'Input Form', sub: '2–4 Travelers', x: 60, y: 130 },
      { id: 'loader', label: 'AI Loader', sub: 'Animated steps', x: 60, y: 220 },
      { id: 'results', label: 'Results Page', sub: 'Full itinerary UI', x: 60, y: 310 },
    ],
    logic: [
      { id: 'compat', label: 'Compatibility Engine', sub: 'Score 4 metrics', x: 310, y: 60 },
      { id: 'conflict', label: 'Conflict Detector', sub: 'Pace/Budget/Mood', x: 310, y: 150 },
      { id: 'dest', label: 'Destination Selector', sub: 'Mood → City map', x: 310, y: 240 },
      { id: 'route', label: 'Route Optimizer', sub: 'Cluster + reorder', x: 310, y: 330 },
      { id: 'artisan', label: 'Artisan Injector', sub: 'On-path craft stops', x: 310, y: 420 },
    ],
    output: [
      { id: 'map', label: 'Leaflet Map', sub: 'Markers + route', x: 560, y: 80 },
      { id: 'analytics', label: 'Analytics Dashboard', sub: 'Radar/Bar/Donut', x: 560, y: 180 },
      { id: 'pdf', label: 'PDF Export', sub: 'window.print()', x: 560, y: 280 },
      { id: 'amazon', label: 'Amazon Links', sub: 'Artisan shopping', x: 560, y: 370 },
    ],
    data: [
      { id: 'engine', label: 'engine.js', sub: 'All AI logic', x: 800, y: 160 },
      { id: 'itineraries', label: 'Itinerary Data', sub: 'Mock JSON / API', x: 800, y: 280 },
    ]
  };

  const colorMap = {
    frontend: { bg: '#e8f8f3', border: '#0F6E56', text: '#065f46', badge: '#0F6E56' },
    logic: { bg: '#eff6ff', border: '#1d4ed8', text: '#1e3a8a', badge: '#2563eb' },
    output: { bg: '#fef3c7', border: '#d97706', text: '#92400e', badge: '#d97706' },
    data: { bg: '#f3f4f6', border: '#374151', text: '#111827', badge: '#374151' }
  };

  const [activeNode, setActiveNode] = useState(null);

  const nodeInfo = {
    home: 'Landing page with animated taglines, feature highlights and destination preview gallery.',
    input: 'Multi-user form (2–4 travelers). Interests, mood, pace, budget. Live conflict preview as you type.',
    loader: '9-step animated loading screen. Each step reflects a real computation happening in engine.js.',
    results: 'Full results page: destination hero, compatibility scores, map, tabbed content, PDF export.',
    compat: 'Computes food/budget/pace/interest scores by comparing all user profiles pairwise.',
    conflict: 'Detects pace mismatch (±2), budget gap (>₹1500), mood clash. Returns severity + resolution.',
    dest: 'Maps dominant mood to destination list. Selects first match. Falls back to Cultural → Jaipur.',
    route: 'Identifies route savings. Clusters nearby activities. Generates human-readable route messages.',
    artisan: 'Looks up artisan database by destination. Injects artisan stops into matching activity slots.',
    map: 'React-Leaflet map. Activity markers colored by category. Golden artisan markers. Route polyline.',
    analytics: 'Pure SVG charts: radar, donut, bar charts. No external chart library — custom components.',
    pdf: 'window.print() with print CSS. Nav hidden, white background, full layout preserved.',
    amazon: 'Generates amazon.in search URLs: https://www.amazon.in/s?k={craft+keyword}',
    engine: 'Single file with all AI simulation logic: generateItinerary(), scores, conflicts, resolutions.',
    itineraries: 'Hardcoded mock itinerary data for 5 destinations with real lat/lng, costs, artisan IDs.'
  };

  const allNodes = Object.entries(nodes).flatMap(([type, list]) => list.map(n => ({ ...n, type })));

  const active = allNodes.find(n => n.id === activeNode);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setActiveNode(null)}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
          <div>
            <h2 className="font-black text-stone-900 text-xl">System Architecture</h2>
            <p className="text-stone-500 text-xs mt-0.5">TripSync AI — Click any node for details</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center text-stone-500 font-bold transition-all">×</button>
        </div>

        <div className="p-6">
          {/* Legend */}
          <div className="flex gap-4 mb-5 flex-wrap">
            {[['Frontend (React)', '#0F6E56'], ['AI Logic (engine.js)', '#2563eb'], ['Output Components', '#d97706'], ['Data Layer', '#374151']].map(([l, c]) => (
              <span key={l} className="flex items-center gap-1.5 text-xs text-stone-600">
                <span className="w-3 h-3 rounded-full inline-block" style={{ background: c }}></span>{l}
              </span>
            ))}
          </div>

          {/* SVG Architecture Diagram */}
          <div className="overflow-x-auto">
            <svg viewBox="0 0 950 500" width="100%" style={{ minWidth: '700px', fontFamily: 'system-ui' }}>
              {/* Column labels */}
              {[['Frontend', 60], ['AI Engine', 310], ['Output', 560], ['Data', 800]].map(([label, x]) => (
                <text key={label} x={x + 70} y={18} textAnchor="middle" fontSize="11" fontWeight="700" fill="#9ca3af">{label.toUpperCase()}</text>
              ))}

              {/* Connector arrows */}
              {[
                [225, 82, 295, 82], [225, 160, 295, 160], [225, 240, 295, 265], [225, 330, 295, 355],
                [480, 82, 545, 100], [480, 160, 545, 195], [480, 265, 545, 295], [480, 355, 545, 385],
                [735, 195, 785, 195], [735, 195, 785, 295],
              ].map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d1d5db" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arr)" />
              ))}
              <defs>
                <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#9ca3af" />
                </marker>
              </defs>

              {/* Nodes */}
              {allNodes.map(node => {
                const c = colorMap[node.type];
                const isActive = activeNode === node.id;
                return (
                  <g key={node.id} style={{ cursor: 'pointer' }} onClick={() => setActiveNode(node.id)}>
                    <rect x={node.x} y={node.y} width={140} height={52} rx="10"
                      fill={isActive ? c.badge : c.bg}
                      stroke={isActive ? c.badge : c.border}
                      strokeWidth={isActive ? 2 : 1} />
                    <text x={node.x + 70} y={node.y + 20} textAnchor="middle" fontSize="11" fontWeight="700"
                      fill={isActive ? 'white' : c.text}>{node.label}</text>
                    <text x={node.x + 70} y={node.y + 36} textAnchor="middle" fontSize="9"
                      fill={isActive ? 'rgba(255,255,255,0.8)' : '#6b7280'}>{node.sub}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active node info */}
          {active && (
            <div className={`mt-4 border rounded-xl p-4`} style={{ background: colorMap[active.type].bg, borderColor: colorMap[active.type].border }}>
              <div className="font-bold text-stone-800 mb-1">{active.label}</div>
              <div className="text-stone-600 text-sm">{nodeInfo[active.id]}</div>
            </div>
          )}

          {!activeNode && (
            <div className="mt-4 bg-stone-50 border border-stone-200 rounded-xl p-4 text-center text-stone-400 text-sm">
              Click any node above to see implementation details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
