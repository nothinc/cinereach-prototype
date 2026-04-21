# CineReach — Prototyp

Self-Service Kinowerbung für die Schweiz. Prototyp mit synthetischen Daten.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Öffnet auf http://localhost:5173

## Build

```bash
npm run build
```

## Deployment

Dieses Repo ist für Vercel-Deployment vorkonfiguriert. Bei Import auf vercel.com wird alles automatisch erkannt.

## Stack

- Vite 5
- React 18
- Tailwind CSS 3
- Recharts (Charts)
- Lucide React (Icons)

## Struktur

- `src/App.jsx` — Hauptkomponente mit allen 6 Sektionen (Intro, Prediction, Booking, Yield, Attribution, Business)
- `src/main.jsx` — Entry Point
- `src/index.css` — Tailwind-Direktiven
