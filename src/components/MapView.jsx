import { useEffect, useRef } from 'react';

export default function MapView({ destination, itinerary, artisans }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;
    if (!window.L) return;

    const L = window.L;
    const map = L.map(mapRef.current, { zoomControl: true, scrollWheelZoom: false });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const allPoints = [];
    const catColors = { Culture:'#0F6E56', Food:'#d97706', Adventure:'#dc2626', Artisan:'#b45309', Nightlife:'#7c3aed', Relax:'#0284c7' };

    // Activity markers
    itinerary.forEach((day, di) => {
      day.activities.forEach((act, ai) => {
        if (!act.lat || !act.lng) return;
        allPoints.push([act.lat, act.lng]);
        const color = catColors[act.category] || '#0F6E56';
        const icon = L.divIcon({
          html: `<div style="background:${color};color:white;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;border:2.5px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.25)">D${di+1}</div>`,
          iconSize: [28, 28], iconAnchor: [14, 14], className: ''
        });
        const marker = L.marker([act.lat, act.lng], { icon }).addTo(map);
        marker.bindPopup(`<div style="min-width:180px;font-family:system-ui"><b style="color:${color}">${act.name}</b><br><span style="color:#666;font-size:12px">Day ${di+1} · ${act.time}</span><br><span style="font-size:12px;color:#888">${act.description}</span><br><span style="font-size:11px;background:#f0fdf4;color:#065f46;padding:2px 6px;border-radius:4px;display:inline-block;margin-top:4px">💡 ${act.why_selected}</span></div>`);
      });
    });

    // Artisan markers (golden)
    artisans?.forEach(a => {
      if (!a.lat || !a.lng) return;
      allPoints.push([a.lat, a.lng]);
      const icon = L.divIcon({
        html: `<div style="background:#d97706;color:white;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;border:2.5px solid white;box-shadow:0 2px 10px rgba(217,119,6,0.5)">🏺</div>`,
        iconSize: [30, 30], iconAnchor: [15, 15], className: ''
      });
      const marker = L.marker([a.lat, a.lng], { icon }).addTo(map);
      marker.bindPopup(`<div style="min-width:180px;font-family:system-ui"><b style="color:#b45309">★ ${a.name}</b><br><span style="color:#666;font-size:12px">${a.craft} · ${a.artisan}</span><br><span style="font-size:12px;color:#888">${a.description}</span><br><a href="https://www.amazon.in/s?k=${a.amazon}" target="_blank" style="font-size:11px;color:#f59e0b">🛍 Shop similar on Amazon ↗</a></div>`);
    });

    // Route polyline
    if (allPoints.length > 1) {
      const routePoints = itinerary.flatMap(d => d.activities.filter(a=>a.lat).map(a=>[a.lat,a.lng]));
      if (routePoints.length > 1) {
        L.polyline(routePoints, { color: '#0F6E56', weight: 2, dashArray: '6,8', opacity: 0.7 }).addTo(map);
      }
    }

    // Fit bounds
    if (allPoints.length > 0) {
      map.fitBounds(allPoints, { padding: [40, 40] });
    } else if (destination) {
      map.setView([destination.lat, destination.lng], 12);
    }

    return () => { map.remove(); mapInstanceRef.current = null; };
  }, [destination, itinerary, artisans]);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-bold text-stone-800">Interactive Route Map</h3>
          <p className="text-stone-500 text-xs mt-0.5">All activities + artisan stops plotted on your route</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-600 rounded-full inline-block"></span> Activity</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-amber-500 rounded-full inline-block"></span> Artisan</span>
        </div>
      </div>
      <div ref={mapRef} className="w-full rounded-2xl border border-stone-200 overflow-hidden" style={{ height: '420px' }} />
    </div>
  );
}
