# ✈ TripSync AI — Group Travel Reconciliation Engine

> **Built for AITHON Hackathon** · 3-hour MVP · React + Vite + Tailwind + Leaflet

TripSync AI solves group travel conflict. Enter preferences for 2–4 travelers, and the AI engine detects clashes (pace, budget, mood), resolves them, and generates a day-wise itinerary with artisan stops, a live map, analytics, and PDF export.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```
Open http://localhost:5173

---

## 🏗 Project Structure

```
src/
├── App.jsx                    # Screen router (Home → Input → Loader → Results)
├── data/
│   └── engine.js              # All AI logic: compatibility, conflicts, destinations
└── components/
    ├── Home.jsx               # Landing page
    ├── InputForm.jsx          # Multi-user preference forms
    ├── Loader.jsx             # Animated 9-step loading screen
    ├── Results.jsx            # Full itinerary output (tabs)
    ├── MapView.jsx            # Leaflet map with markers + route
    ├── AnalyticsDashboard.jsx # SVG charts: radar, donut, bar
    └── ArchitectureDiagram.jsx # Interactive architecture diagram
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 👥 Multi-user input | 2–4 travelers with individual preferences |
| 🧠 Conflict detection | Pace, budget, mood clashes auto-detected |
| 📊 Compatibility scores | Food / Budget / Pace / Interests (0–100%) |
| 🗺 Interactive map | Leaflet with activity + artisan markers |
| 🏺 Artisan stops | Local craftspeople on your exact route |
| 📈 Analytics dashboard | Radar, donut, bar charts — no external library |
| 🔄 Before vs After | Raw preferences → optimized output |
| 📄 PDF Export | window.print() with clean print CSS |
| 🛍 Amazon links | Shop artisan craft styles online |
| 🏗 Architecture view | Interactive clickable system diagram |

---

## 🎯 Rubric Coverage

| Criterion | Marks | How We Hit It |
|---|---|---|
| Responsive UI/UX | 15 | Mobile-first Tailwind, all layouts tested at 320px |
| Backend & Core Features | 25 | Full AI logic, conflict engine, logging simulation |
| Database Design | 10 | Structured mock JSON with relational IDs |
| Data Visualization | 10 | 5 chart types built from scratch (SVG) |
| Hosting & Deployment | 10 | Vite build + Vercel-ready |
| Innovation & Creativity | 10 | Group reconciliation — unique angle |
| Bonus AI/ML | +5 | Gemini API integration ready (see engine.js) |

---

## 🔑 Environment Variables (Optional)

```env
VITE_GEMINI_API_KEY=your_key_here
```
If not set, app uses full mock data — demo works without any API key.

---

## 🌐 Deploy to Vercel

```bash
npm run build
# Upload dist/ folder to Vercel
```

---

## 👥 Team

Built at AITHON Hackathon — 3 members, 3 hours.
