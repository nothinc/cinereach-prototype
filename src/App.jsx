import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Area, AreaChart, ComposedChart, ReferenceLine } from 'recharts';
import { ChevronRight, ChevronLeft, Upload, Sparkles, MapPin, Calendar, Target, CreditCard, Check, Film, Users, TrendingUp, Info, X, Play, Phone, Navigation as NavIcon, Eye, Download, AlertTriangle, Lightbulb, Zap, Menu, ArrowRight } from 'lucide-react';

// ============================================================================
// SHARED DATA
// ============================================================================
const films = [
  { id: 'avatar3', title: 'Avatar: Fire and Ash', genre: 'Sci-Fi / Action', fsk: 12, poster: '🌋', weeklyReach: 285000, tkp: 42, predictedTotal: 1_240_000, confidence: 0.87, confLow: 980_000, confHigh: 1_510_000, openingWeek: 285_000, signals: { trailerViews: 142_000_000, googleTrends: 94, usOpening: 168_000_000, franchise: 'stark' }, decay: [285000, 210000, 165000, 128000, 98000, 76000, 58000, 44000, 33000, 25000, 19000, 14000, 11000, 8000], demo: { '12-17': 18, '18-29': 34, '30-44': 28, '45-59': 14, '60+': 6 }, gender: { male: 58, female: 42 } },
  { id: 'dune3', title: 'Dune: Part Three', genre: 'Sci-Fi / Drama', fsk: 12, poster: '🏜️', weeklyReach: 145000, tkp: 38, predictedTotal: 680_000, confidence: 0.82, confLow: 520_000, confHigh: 840_000, openingWeek: 145_000, signals: { trailerViews: 88_000_000, googleTrends: 78, usOpening: 95_000_000, franchise: 'stark' }, decay: [145000, 118000, 92000, 72000, 56000, 43000, 33000, 25000, 19000, 14000, 10000, 7000, 5000], demo: { '12-17': 12, '18-29': 31, '30-44': 32, '45-59': 19, '60+': 6 }, gender: { male: 62, female: 38 } },
  { id: 'anatomy', title: 'Anatomie eines Sturms', genre: 'Drama / CH-Film', fsk: 12, poster: '🏔️', weeklyReach: 12500, tkp: 58, predictedTotal: 92_000, confidence: 0.71, confLow: 58_000, confHigh: 128_000, openingWeek: 12_500, signals: { trailerViews: 340_000, googleTrends: 22, usOpening: null, franchise: 'keine' }, decay: [12500, 13200, 12100, 10800, 8900, 7200, 5800, 4500, 3400, 2600, 1900, 1400, 1000], demo: { '12-17': 3, '18-29': 14, '30-44': 24, '45-59': 32, '60+': 27 }, gender: { male: 47, female: 53 } },
  { id: 'barbie2', title: 'Barbie: The Next Chapter', genre: 'Komödie', fsk: 6, poster: '💖', weeklyReach: 178000, tkp: 45, predictedTotal: 780_000, confidence: 0.79, confLow: 580_000, confHigh: 980_000, openingWeek: 178_000, signals: { trailerViews: 98_000_000, googleTrends: 86, usOpening: 112_000_000, franchise: 'stark' }, decay: [178000, 142000, 108000, 82000, 62000, 47000, 35000, 26000, 19000, 14000, 10000, 7000], demo: { '12-17': 22, '18-29': 38, '30-44': 24, '45-59': 11, '60+': 5 }, gender: { male: 28, female: 72 } },
  { id: 'wicked2', title: 'Wicked: For Good', genre: 'Musical', fsk: 6, poster: '🧙', weeklyReach: 98000, tkp: 48, predictedTotal: 420_000, confidence: 0.75, confLow: 310_000, confHigh: 540_000, openingWeek: 98000, signals: { trailerViews: 62_000_000, googleTrends: 72, usOpening: 82_000_000, franchise: 'mittel' }, decay: [98000, 78000, 62000, 48000, 37000, 28000, 21000, 16000, 12000, 9000], demo: { '12-17': 14, '18-29': 28, '30-44': 26, '45-59': 22, '60+': 10 }, gender: { male: 34, female: 66 } },
  { id: 'mission9', title: 'Mission: Impossible 9', genre: 'Action', fsk: 12, poster: '💥', weeklyReach: 165000, tkp: 40, predictedTotal: 720_000, confidence: 0.81, confLow: 540_000, confHigh: 910_000, openingWeek: 165000, signals: { trailerViews: 112_000_000, googleTrends: 82, usOpening: 102_000_000, franchise: 'stark' }, decay: [165000, 128000, 98000, 74000, 56000, 42000, 31000, 23000, 17000, 12000], demo: { '12-17': 8, '18-29': 28, '30-44': 34, '45-59': 22, '60+': 8 }, gender: { male: 64, female: 36 } },
];

const regions = [
  { id: 'zh', name: 'Zürich', cinemas: 14, weeklyReach: 89000 },
  { id: 'ge', name: 'Genf / Lausanne', cinemas: 11, weeklyReach: 62000 },
  { id: 'bs', name: 'Basel', cinemas: 6, weeklyReach: 38000 },
  { id: 'be', name: 'Bern', cinemas: 7, weeklyReach: 32000 },
  { id: 'lu', name: 'Luzern / Zentralschweiz', cinemas: 8, weeklyReach: 28000 },
  { id: 'sg', name: 'Ostschweiz', cinemas: 9, weeklyReach: 24000 },
  { id: 'ti', name: 'Tessin', cinemas: 5, weeklyReach: 14000 },
];

const cinemas = [
  { id: 'pathe-zh', name: 'Pathé Sihlcity', city: 'Zürich', seats: 2400, halls: 12, type: 'Multiplex' },
  { id: 'arena-ge', name: 'Arena Cinémas Genève', city: 'Genève', seats: 1800, halls: 8, type: 'Multiplex' },
  { id: 'kitag-bs', name: 'Kitag Küchlin', city: 'Basel', seats: 1650, halls: 7, type: 'Multiplex' },
  { id: 'rex-be', name: 'Kino Rex Bern', city: 'Bern', seats: 380, halls: 2, type: 'Programmkino' },
  { id: 'riff-zh', name: 'Riffraff Zürich', city: 'Zürich', seats: 420, halls: 3, type: 'Programmkino' },
  { id: 'capitole-lsn', name: 'Cinéma Capitole', city: 'Lausanne', seats: 860, halls: 1, type: 'Historisch' },
];

const formatNum = (n) => new Intl.NumberFormat('de-CH').format(Math.round(n));
const formatCHF = (n) => 'CHF ' + formatNum(n);
const formatPct = (n) => (n * 100).toFixed(0) + '%';

// ============================================================================
// MAIN APP
// ============================================================================
const sections = [
  { id: 'intro', label: 'Intro', num: '01' },
  { id: 'predict', label: 'Prediction Engine', num: '02' },
  { id: 'book', label: 'Booking Flow', num: '03' },
  { id: 'yield', label: 'Yield Dashboard', num: '04' },
  { id: 'measure', label: 'Attribution', num: '05' },
  { id: 'business', label: 'Business Case', num: '06' },
];

export default function App() {
  const [section, setSection] = useState('intro');
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (id) => { setSection(id); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div className="min-h-screen bg-[#f4efe6] text-stone-900" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,700;9..144,900&family=JetBrains+Mono:wght@400;500;700&display=swap');
        .mono { font-family: 'JetBrains Mono', monospace; }
        .serif { font-family: 'Fraunces', Georgia, serif; }
        .grain { background-image: radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px); background-size: 3px 3px; }
        .grid-dark { background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 32px 32px; }
        @keyframes pulse-dot { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.85); } }
        .pulse-dot { animation: pulse-dot 1.4s ease-in-out infinite; }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .shimmer { background: linear-gradient(90deg, #e7e2d5 0%, #f4efe6 50%, #e7e2d5 100%); background-size: 200% 100%; animation: shimmer 1.8s infinite; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeInUp 0.5s ease-out both; }
      `}</style>

      {/* Top nav */}
      <header className="border-b-2 border-stone-900 bg-[#f4efe6]/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => go('intro')} className="flex items-baseline gap-3 hover:opacity-70 transition">
            <div className="w-3 h-3 bg-[#8b3a3a] rounded-full pulse-dot"></div>
            <h1 className="text-2xl font-black tracking-tight">CINE<span className="text-[#8b3a3a]">REACH</span></h1>
            <span className="mono text-[10px] text-stone-500 uppercase tracking-widest hidden md:inline">Kinowerbung · neu gedacht</span>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {sections.map(s => (
              <button key={s.id} onClick={() => go(s.id)} className={`px-3 py-1.5 mono text-[10px] uppercase tracking-widest transition ${section === s.id ? 'bg-stone-900 text-[#f4efe6]' : 'hover:bg-stone-200'}`}>
                <span className="opacity-50 mr-1">{s.num}</span>{s.label}
              </button>
            ))}
          </nav>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden">
            <Menu size={24} />
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-stone-300 bg-[#f4efe6]">
            {sections.map(s => (
              <button key={s.id} onClick={() => go(s.id)} className={`w-full text-left px-6 py-3 mono text-xs uppercase tracking-widest border-b border-stone-200 ${section === s.id ? 'bg-stone-900 text-[#f4efe6]' : ''}`}>
                <span className="opacity-50 mr-3">{s.num}</span>{s.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Section indicator bar */}
      <div className="bg-stone-900 text-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="mono text-[10px] uppercase tracking-[0.25em] text-stone-400">
            {sections.find(s => s.id === section)?.num} / {String(sections.length).padStart(2, '0')} — {sections.find(s => s.id === section)?.label}
          </div>
          <div className="flex gap-2">
            <button onClick={() => { const i = sections.findIndex(s => s.id === section); if (i > 0) go(sections[i-1].id); }} className="mono text-[10px] uppercase tracking-widest hover:text-[#8b3a3a] flex items-center gap-1 disabled:opacity-30" disabled={section === sections[0].id}>
              <ChevronLeft size={12} /> Zurück
            </button>
            <span className="text-stone-600">·</span>
            <button onClick={() => { const i = sections.findIndex(s => s.id === section); if (i < sections.length-1) go(sections[i+1].id); }} className="mono text-[10px] uppercase tracking-widest hover:text-[#8b3a3a] flex items-center gap-1 disabled:opacity-30" disabled={section === sections[sections.length-1].id}>
              Weiter <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </div>

      <div className="fade-in" key={section}>
        {section === 'intro' && <IntroSection go={go} />}
        {section === 'predict' && <PredictSection />}
        {section === 'book' && <BookSection />}
        {section === 'yield' && <YieldSection />}
        {section === 'measure' && <MeasureSection />}
        {section === 'business' && <BusinessSection />}
      </div>

      <footer className="bg-stone-900 text-stone-400 mt-16 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div>
              <div className="flex items-baseline gap-2 mb-3">
                <div className="w-2 h-2 bg-[#8b3a3a] rounded-full"></div>
                <h3 className="text-xl font-black text-[#f4efe6]">CINEREACH</h3>
              </div>
              <p className="mono text-[10px] uppercase tracking-widest">Self-Service Kinowerbung für die Schweiz</p>
            </div>
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-[#8b3a3a] mb-2">Produkt</div>
              <p className="text-sm">Prediction Engine · Self-Service Buchung · Yield Dashboard · Attribution & Reporting</p>
            </div>
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-[#8b3a3a] mb-2">Daten</div>
              <p className="text-sm">Show-Level CH · 5+ Jahre Historie · ProCinema · TMDB · Google Trends · Meteo</p>
            </div>
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-[#8b3a3a] mb-2">Status</div>
              <p className="text-sm">Prototyp mit synthetischen Daten · Präsentationsversion · 2026</p>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-6 mono text-[10px] uppercase tracking-widest text-center text-stone-600">
            · Walking Deck · Confidential ·
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// 01 — INTRO
// ============================================================================
function IntroSection({ go }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 grain">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#8b3a3a] mb-6">Ein Prototyp · April 2026</div>
        <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tight mb-6">
          Kinowerbung,<br />
          <span className="italic font-light">wie sie</span> <span className="text-[#8b3a3a]">sein sollte</span>.
        </h1>
        <p className="text-xl md:text-2xl text-stone-700 max-w-3xl leading-snug mb-10">
          Direkt buchbar vom Werbekunden. Prognostiziert mit Show-Level-Präzision. Messbar wie digitales Marketing. Ohne Monopol in der Mitte.
        </p>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => go('predict')} className="flex items-center gap-2 bg-stone-900 text-[#f4efe6] px-6 py-3 mono text-xs uppercase tracking-widest font-bold hover:bg-[#8b3a3a] transition shadow-[4px_4px_0_0_rgba(0,0,0,0.2)]">
            Durch den Prototyp <ArrowRight size={14} />
          </button>
          <button onClick={() => go('business')} className="flex items-center gap-2 border-2 border-stone-900 px-6 py-3 mono text-xs uppercase tracking-widest font-bold hover:bg-stone-900 hover:text-[#f4efe6] transition">
            Business Case
          </button>
        </div>
      </section>

      {/* Problem/Solution Grid */}
      <section className="bg-stone-900 text-[#f4efe6] py-20">
        <div className="max-w-7xl mx-auto px-6 grid-dark">
          <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#d4a574] mb-4">Das Problem</div>
          <h2 className="text-4xl md:text-5xl font-black mb-12 max-w-4xl leading-tight">
            Der Schweizer Kinowerbemarkt ist ein <span className="text-[#8b3a3a]">Monopol</span> — und er verhindert damit, dass lokale Werbekunden ihn nutzen.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <ProblemCard num="01" title="Exklusivverträge" body="Ein Vermarkter hält fast das gesamte Schweizer Inventar. Kinos haben keine Alternative, Kunden keine Wahl." />
            <ProblemCard num="02" title="Hohe Einstiegshürden" body="Mindestbudgets ab 15'000 CHF, Agenturpflicht, wochenlange Freigaben. Der lokale Zahnarzt bucht nie." />
            <ProblemCard num="03" title="Keine Attribution" body="Werbekunden zahlen für Pauschalreichweiten ohne Wirkungsnachweis. Im Digital-Zeitalter inakzeptabel." />
          </div>

          <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#d4a574] mb-4 mt-20">Die Lösung</div>
          <h2 className="text-4xl md:text-5xl font-black mb-12 max-w-4xl leading-tight">
            Eine <span className="text-[#8b3a3a]">Plattform</span>, die Kinos direkt mit Werbekunden verbindet — powered by Show-Level Daten und KI.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <SolutionCard icon="📊" title="Prediction Engine" desc="Show-Level Reichweitenprognosen ersetzen Pauschalpakete." />
            <SolutionCard icon="🎬" title="Self-Service Buchung" desc="Spot hochladen oder KI-generieren, Kinos wählen, in 10 Min live." />
            <SolutionCard icon="📈" title="Yield für Kinos" desc="Kinos gewinnen ein Tool zur Umsatz-Optimierung, nicht nur einen Vermarkter." />
            <SolutionCard icon="🎯" title="Echte Attribution" desc="Geo-Uplift, Business Outcomes, Brand Lift — messbar wie Digital." />
          </div>
        </div>
      </section>

      {/* Market sizing teaser */}
      <section className="max-w-7xl mx-auto px-6 py-20 grain">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-stone-500 mb-4">Marktgrösse Schweiz</div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              Ein <span className="text-[#8b3a3a]">50 Mio. CHF</span> Markt, der auf eine Disruption wartet.
            </h2>
            <p className="text-lg text-stone-700 leading-relaxed mb-8">
              Kinowerbung in der Schweiz macht jährlich 40-60 Mio. CHF Umsatz. 80% läuft über einen einzigen Vermarkter. Die Long-Tail-Kunden — lokale KMU — sind heute komplett ausgeschlossen.
            </p>
            <button onClick={() => go('business')} className="mono text-xs uppercase tracking-widest font-bold underline">
              → Detaillierter Business Case
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <BigStat value="50M" label="CHF Marktvolumen CH" />
            <BigStat value="80%" label="Marktanteil Platzhirsch" accent />
            <BigStat value="15k" label="CHF Mindestbudget heute" />
            <BigStat value="200" label="CHF Minimum mit CineReach" accent />
          </div>
        </div>
      </section>
    </div>
  );
}

function ProblemCard({ num, title, body }) {
  return (
    <div className="border border-stone-700 p-6">
      <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#8b3a3a] mb-3">{num}</div>
      <h3 className="text-xl font-black mb-2">{title}</h3>
      <p className="text-stone-400 text-sm leading-relaxed">{body}</p>
    </div>
  );
}

function SolutionCard({ icon, title, desc }) {
  return (
    <div className="bg-[#f4efe6] text-stone-900 p-5">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-black mb-2">{title}</h3>
      <p className="text-sm text-stone-700 leading-relaxed">{desc}</p>
    </div>
  );
}

function BigStat({ value, label, accent }) {
  return (
    <div className={`p-6 border-2 ${accent ? 'border-[#8b3a3a] bg-[#8b3a3a] text-white' : 'border-stone-900'}`}>
      <div className="text-5xl font-black tracking-tight">{value}</div>
      <div className={`mono text-[10px] uppercase tracking-widest mt-2 ${accent ? 'text-white/80' : 'text-stone-500'}`}>{label}</div>
    </div>
  );
}

// ============================================================================
// 02 — PREDICTION ENGINE
// ============================================================================
function PredictSection() {
  const [filmId, setFilmId] = useState('avatar3');
  const [tab, setTab] = useState('overview');
  const film = films.find(f => f.id === filmId);

  const decayData = film.decay.map((v, i) => ({ week: `W${i+1}`, besucher: v }));
  const demoData = Object.entries(film.demo).map(([age, pct]) => ({ age, pct }));
  const genderData = [{ name: 'M', value: film.gender.male, fill: '#d4a574' }, { name: 'W', value: film.gender.female, fill: '#8b3a3a' }];

  // cinema ranking mock
  const cinemaRanking = useMemo(() => {
    const affinities = { 'Multiplex': 1.2, 'Programmkino': 0.6, 'Historisch': 1.0 };
    const chAffinity = { 'Multiplex': 0.7, 'Programmkino': 1.8, 'Historisch': 1.3 };
    return cinemas.map(c => {
      const isArt = film.genre.includes('CH-Film');
      const mult = isArt ? chAffinity[c.type] : affinities[c.type];
      return { ...c, weeklyReach: Math.round(film.weeklyReach * 0.05 * mult * (c.seats / 1000)) };
    }).sort((a, b) => b.weeklyReach - a.weeklyReach);
  }, [film]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grain">
      <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#8b3a3a] mb-3">02 — Prediction Engine</div>
      <h1 className="text-5xl md:text-6xl font-black leading-[0.95] mb-4">Wer ins Kino geht.<br/><span className="italic font-light">Vor</span> dem Filmstart.</h1>
      <p className="text-lg text-stone-700 max-w-3xl mb-10">Drei hierarchische ML-Modelle prognostizieren Gesamtbesucher, Wochen-Verlauf und einzelne Vorstellungen. Trainiert auf Show-Level-Daten der gesamten Schweiz.</p>

      {/* Film selector */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-8">
        {films.map(f => (
          <button key={f.id} onClick={() => setFilmId(f.id)} className={`p-3 border-2 transition text-left ${filmId === f.id ? 'border-[#8b3a3a] bg-white shadow-[3px_3px_0_0_rgba(139,58,58,1)]' : 'border-stone-900 hover:bg-white'}`}>
            <div className="text-2xl mb-1">{f.poster}</div>
            <div className="font-bold text-xs leading-tight">{f.title}</div>
          </button>
        ))}
      </div>

      {/* Tab nav */}
      <div className="flex border-2 border-stone-900 mb-6 overflow-x-auto">
        {[{ id: 'overview', l: 'Film-Prognose' }, { id: 'ranking', l: 'Kino-Ranking' }, { id: 'audience', l: 'Zielgruppe' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`flex-1 px-4 py-2.5 mono text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition ${tab === t.id ? 'bg-stone-900 text-[#f4efe6]' : 'hover:bg-stone-100'}`}>{t.l}</button>
        ))}
      </div>

      {tab === 'overview' && (
        <>
          <div className="grid grid-cols-12 gap-6 mb-8">
            <div className="col-span-12 md:col-span-7 bg-white border-2 border-stone-900 p-8 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-stone-500">Gesamtprognose Schweiz</div>
              <div className="flex items-baseline gap-2 mt-2">
                <div className="text-6xl md:text-7xl font-black leading-none">{formatNum(film.predictedTotal)}</div>
                <div className="mono text-xs text-stone-500">Besucher</div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-6 pt-6 border-t border-stone-300">
                <div>
                  <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Konfidenz</div>
                  <div className="text-2xl font-bold mt-1">{(film.confidence * 100).toFixed(0)}%</div>
                </div>
                <div>
                  <div className="mono text-[10px] uppercase tracking-widest text-stone-500">80%-Intervall</div>
                  <div className="text-sm font-bold mt-1">{formatNum(film.confLow)} – {formatNum(film.confHigh)}</div>
                </div>
                <div>
                  <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Opening W1</div>
                  <div className="text-2xl font-bold mt-1">{formatNum(film.openingWeek)}</div>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 bg-stone-900 text-[#f4efe6] p-8">
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-stone-400 mb-4">Signale im Modell</div>
              <div className="space-y-3">
                <SignalRow label="Trailer-Views YouTube" value={formatNum(film.signals.trailerViews)} />
                <SignalRow label="Google Trends Score" value={`${film.signals.googleTrends}/100`} />
                <SignalRow label="US Opening Weekend" value={film.signals.usOpening ? `$${formatNum(film.signals.usOpening)}` : '—'} />
                <SignalRow label="Franchise-Stärke" value={film.signals.franchise} />
                <SignalRow label="Genre" value={film.genre} />
                <SignalRow label="FSK" value={film.fsk.toString()} />
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-stone-900 p-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <div className="flex items-baseline justify-between mb-4">
              <h3 className="text-2xl font-black">Besucher-Abklingkurve</h3>
              <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Wöchentlich · über Laufzeit</div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={decayData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="dec" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b3a3a" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#8b3a3a" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" stroke="#c4baa8" />
                <XAxis dataKey="week" stroke="#44403c" style={{ fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                <YAxis stroke="#44403c" style={{ fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip contentStyle={{ background: '#1c1917', border: 'none', color: '#f4efe6', fontFamily: 'JetBrains Mono', fontSize: 11 }} formatter={v => [formatNum(v), 'Besucher']} />
                <Area type="monotone" dataKey="besucher" stroke="#8b3a3a" strokeWidth={2.5} fill="url(#dec)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab === 'ranking' && (
        <div className="space-y-3">
          {cinemaRanking.map((c, i) => {
            const maxReach = cinemaRanking[0].weeklyReach;
            return (
              <div key={c.id} className="bg-white border-2 border-stone-900 p-4">
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <div className="flex items-baseline gap-4">
                    <div className="mono text-xl font-bold text-stone-400 w-6">{String(i+1).padStart(2, '0')}</div>
                    <div>
                      <div className="font-bold text-lg">{c.name}</div>
                      <div className="mono text-xs text-stone-500 uppercase tracking-wider">{c.city} · {c.type} · {c.halls} Säle</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black">{formatNum(c.weeklyReach)}</div>
                    <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Reichweite / Woche</div>
                  </div>
                </div>
                <div className="h-1.5 bg-stone-200 mt-3">
                  <div className="h-full bg-[#8b3a3a]" style={{ width: `${(c.weeklyReach / maxReach) * 100}%` }}></div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'audience' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border-2 border-stone-900 p-6">
            <h3 className="text-xl font-black mb-1">Altersverteilung</h3>
            <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-4">Prognose in %</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={demoData}>
                <CartesianGrid strokeDasharray="2 4" stroke="#c4baa8" vertical={false} />
                <XAxis dataKey="age" stroke="#44403c" style={{ fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                <YAxis stroke="#44403c" style={{ fontSize: 11 }} tickFormatter={v => `${v}%`} />
                <Tooltip contentStyle={{ background: '#1c1917', border: 'none', color: '#f4efe6', fontFamily: 'JetBrains Mono', fontSize: 11 }} formatter={v => `${v}%`} />
                <Bar dataKey="pct" fill="#d4a574" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white border-2 border-stone-900 p-6">
            <h3 className="text-xl font-black mb-1">Geschlecht</h3>
            <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-4">Prognose-Split</div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={genderData} dataKey="value" innerRadius={45} outerRadius={75} paddingAngle={2}>
                  {genderData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                </Pie>
                <Tooltip formatter={v => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mono text-xs space-y-1 mt-2">
              <div className="flex justify-between"><span>Männlich</span><span className="font-bold">{film.gender.male}%</span></div>
              <div className="flex justify-between"><span>Weiblich</span><span className="font-bold">{film.gender.female}%</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SignalRow({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-4 pb-2 border-b border-stone-700">
      <div className="mono text-[11px] uppercase tracking-wider text-stone-400">{label}</div>
      <div className="font-bold text-sm text-right capitalize">{value}</div>
    </div>
  );
}

// ============================================================================
// 03 — BOOKING FLOW
// ============================================================================
const bookingSteps = ['Ziel', 'Spot', 'Umfelder', 'Timing', 'Budget', 'Checkout'];
const goals = [
  { id: 'awareness', label: 'Bekanntheit steigern', desc: 'Maximale Reichweite', icon: '📣' },
  { id: 'local', label: 'Lokale Kundschaft', desc: 'Menschen in der Nähe', icon: '📍' },
  { id: 'launch', label: 'Launch-Kampagne', desc: 'Zeitlich fokussiert', icon: '🚀' },
  { id: 'brand', label: 'Marken-Image', desc: 'Premium-Umfelder', icon: '✨' },
];

function BookSection() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState('local');
  const [spotMode, setSpotMode] = useState('ai');
  const [spotName, setSpotName] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiGenerated, setAiGenerated] = useState(false);
  const [selectedFilms, setSelectedFilms] = useState(['avatar3', 'barbie2']);
  const [selectedRegions, setSelectedRegions] = useState(['zh']);
  const [duration, setDuration] = useState(20);
  const [weeks, setWeeks] = useState(2);
  const [budget, setBudget] = useState(4800);
  const [done, setDone] = useState(false);

  const pricing = useMemo(() => {
    const fs = films.filter(f => selectedFilms.includes(f.id));
    const rs = regions.filter(r => selectedRegions.includes(r.id));
    const nationalShare = rs.reduce((s, r) => s + r.weeklyReach, 0) / regions.reduce((s, r) => s + r.weeklyReach, 0);
    const filmReach = fs.reduce((s, f) => s + f.weeklyReach, 0) * nationalShare;
    const totalReach = Math.round(filmReach * weeks);
    const avgTkp = fs.length ? fs.reduce((s, f) => s + f.tkp, 0) / fs.length : 42;
    const estImpressions = Math.round(totalReach * 0.92);
    const budgetReach = Math.min(estImpressions, Math.round((budget / (avgTkp * (duration/20))) * 1000));
    return { totalReach, estImpressions, avgTkp, budgetReach, films: fs, regs: rs };
  }, [selectedFilms, selectedRegions, weeks, duration, budget]);

  const handleGenerate = () => {
    setAiGenerating(true);
    setTimeout(() => { setAiGenerating(false); setAiGenerated(true); setSpotName('KI: ' + aiPrompt.slice(0, 30)); }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grain">
      <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#8b3a3a] mb-3">03 — Booking Flow</div>
      <h1 className="text-5xl md:text-6xl font-black leading-[0.95] mb-4">Der Zahnarzt, <span className="italic font-light">der heute</span><br/>keine Kinowerbung bucht.</h1>
      <p className="text-lg text-stone-700 max-w-3xl mb-8">Self-Service für KMU: Spot per KI generieren, Zielgruppe wählen, live schalten. Mindestbudget 200 CHF statt 15'000.</p>

      {done ? (
        <div className="bg-white border-2 border-stone-900 p-12 text-center shadow-[6px_6px_0_0_rgba(0,0,0,1)]">
          <div className="w-16 h-16 bg-[#8b3a3a] text-white rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} strokeWidth={3} />
          </div>
          <h2 className="text-3xl font-black mb-2">Kampagne gebucht.</h2>
          <p className="text-stone-600 mb-6">Bestätigung per E-Mail · Freigabe durch Kinos in 24-48h</p>
          <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto">
            <div className="border-2 border-stone-900 p-4">
              <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Order-ID</div>
              <div className="font-bold">KD-2026-0847</div>
            </div>
            <div className="border-2 border-stone-900 p-4">
              <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Kontakte</div>
              <div className="font-bold">{formatNum(pricing.budgetReach)}</div>
            </div>
            <div className="border-2 border-stone-900 p-4">
              <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Kinos</div>
              <div className="font-bold">{pricing.regs.reduce((s, r) => s + r.cinemas, 0)}</div>
            </div>
          </div>
          <button onClick={() => { setStep(0); setDone(false); setAiGenerated(false); setAiPrompt(''); }} className="mt-8 mono text-xs uppercase tracking-widest font-bold underline">Neue Kampagne starten</button>
        </div>
      ) : (
        <>
          {/* Progress */}
          <div className="flex items-center gap-1 mb-8 overflow-x-auto pb-2">
            {bookingSteps.map((s, i) => (
              <React.Fragment key={s}>
                <div className={`flex items-center gap-2 ${i <= step ? '' : 'opacity-40'}`}>
                  <div className={`w-6 h-6 rounded-full border-2 border-stone-900 flex items-center justify-center mono text-[10px] font-bold flex-shrink-0 ${i < step ? 'bg-stone-900 text-[#f4efe6]' : i === step ? 'bg-[#8b3a3a] text-white border-[#8b3a3a]' : 'bg-transparent'}`}>
                    {i < step ? <Check size={12} strokeWidth={3} /> : i+1}
                  </div>
                  <span className="mono text-[10px] uppercase tracking-widest font-bold whitespace-nowrap">{s}</span>
                </div>
                {i < bookingSteps.length - 1 && <div className={`h-px flex-shrink-0 w-4 ${i < step ? 'bg-stone-900' : 'bg-stone-400'}`}></div>}
              </React.Fragment>
            ))}
          </div>

          {/* Step content */}
          <div className="min-h-[400px]">
            {step === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {goals.map(g => (
                  <button key={g.id} onClick={() => setGoal(g.id)} className={`text-left p-6 border-2 transition ${goal === g.id ? 'border-[#8b3a3a] bg-white shadow-[4px_4px_0_0_rgba(139,58,58,1)]' : 'border-stone-900 hover:bg-white'}`}>
                    <div className="text-4xl mb-3">{g.icon}</div>
                    <div className="text-xl font-bold mb-1">{g.label}</div>
                    <div className="text-sm text-stone-600">{g.desc}</div>
                  </button>
                ))}
              </div>
            )}

            {step === 1 && (
              <div>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[{ id: 'upload', i: <Upload size={20} />, l: 'Upload', p: 'Inklusive' }, { id: 'ai', i: <Sparkles size={20} />, l: 'KI generiert', p: 'CHF 290', badge: 'NEU' }, { id: 'template', i: <Film size={20} />, l: 'Template', p: 'CHF 90' }].map(o => (
                    <button key={o.id} onClick={() => setSpotMode(o.id)} className={`p-4 border-2 text-left transition relative ${spotMode === o.id ? 'border-[#8b3a3a] bg-white shadow-[3px_3px_0_0_rgba(139,58,58,1)]' : 'border-stone-900 hover:bg-white'}`}>
                      {o.badge && <div className="absolute top-2 right-2 bg-[#8b3a3a] text-white mono text-[8px] uppercase tracking-widest px-1.5">{o.badge}</div>}
                      <div className="mb-2">{o.i}</div>
                      <div className="font-bold text-sm">{o.l}</div>
                      <div className="mono text-[10px] uppercase tracking-wider text-stone-500 mt-1">{o.p}</div>
                    </button>
                  ))}
                </div>

                {spotMode === 'upload' && (
                  <div className="bg-white border-2 border-stone-900 p-8">
                    <div className="border-2 border-dashed border-stone-400 p-8 text-center">
                      <Upload size={28} className="mx-auto mb-3 text-stone-400" />
                      <div className="font-bold mb-1">Spot hierhin ziehen</div>
                      <div className="mono text-xs text-stone-500 mb-3">MP4, MOV · max 500 MB</div>
                      <button onClick={() => setSpotName('mein_spot_v2.mp4')} className="bg-stone-900 text-[#f4efe6] px-4 py-2 mono text-xs uppercase tracking-widest font-bold">Demo-Datei</button>
                    </div>
                    {spotName && (
                      <div className="mt-4 flex items-center justify-between bg-stone-100 p-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-stone-900 text-[#f4efe6] flex items-center justify-center"><Play size={14} fill="currentColor" /></div>
                          <div>
                            <div className="font-bold text-sm">{spotName}</div>
                            <div className="mono text-[10px] text-stone-500">✓ Transkodiert · 2K · 22 Sek</div>
                          </div>
                        </div>
                        <button onClick={() => setSpotName('')}><X size={16} /></button>
                      </div>
                    )}
                  </div>
                )}

                {spotMode === 'ai' && (
                  <div className="bg-white border-2 border-stone-900 p-6">
                    <label className="mono text-[10px] uppercase tracking-widest text-stone-500 block mb-2">Beschreibe deinen Spot</label>
                    <textarea value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} rows={3} placeholder="Spot für meine Zahnarztpraxis in Winterthur. Freundlich, modern, Fokus auf Angstpatienten. Claim: 'Zahnarzt ohne Angst.'" className="w-full border-2 border-stone-300 focus:border-stone-900 outline-none p-3 text-sm" />
                    <div className="flex items-center justify-between mt-4">
                      <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Szenen · Voice · Musik · automatisch</div>
                      <button onClick={handleGenerate} disabled={!aiPrompt || aiGenerating} className="flex items-center gap-2 bg-[#8b3a3a] text-white px-4 py-2 mono text-[10px] uppercase tracking-widest font-bold disabled:opacity-40 hover:bg-stone-900 transition">
                        <Sparkles size={12} /> {aiGenerating ? 'Generiert…' : aiGenerated ? 'Neu generieren' : 'Generieren'}
                      </button>
                    </div>
                    {aiGenerating && (
                      <div className="mt-6 space-y-3">
                        <div className="h-3 shimmer"></div>
                        <div className="h-3 shimmer w-4/5"></div>
                        <div className="h-3 shimmer w-2/3"></div>
                      </div>
                    )}
                    {aiGenerated && !aiGenerating && (
                      <div className="mt-6 grid grid-cols-4 gap-2">
                        {['🦷', '😊', '🏥', '✨'].map((e, i) => (
                          <div key={i} className="aspect-video bg-stone-900 text-[#f4efe6] flex items-center justify-center text-3xl">{e}</div>
                        ))}
                        <div className="col-span-4 flex items-center justify-between bg-green-50 border-2 border-green-700 p-3">
                          <div className="flex items-center gap-2"><Check size={14} className="text-green-700" strokeWidth={3} /><div className="font-bold text-sm">Spot generiert · 22 Sek · DE</div></div>
                          <button className="mono text-xs uppercase tracking-widest font-bold underline">Vorschau</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {spotMode === 'template' && (
                  <div className="bg-white border-2 border-stone-900 p-6">
                    <div className="grid grid-cols-4 gap-3">
                      {['Retail', 'Gastro', 'Event', 'Service'].map(t => (
                        <button key={t} onClick={() => setSpotName(`Template: ${t}`)} className="aspect-video bg-gradient-to-br from-stone-200 to-stone-300 border-2 border-stone-900 flex items-center justify-center font-bold hover:border-[#8b3a3a]">{t}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-8 space-y-6">
                  <div>
                    <h3 className="font-black text-lg mb-3 flex items-center gap-2"><Film size={16} /> Filme</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {films.map(f => {
                        const sel = selectedFilms.includes(f.id);
                        return (
                          <button key={f.id} onClick={() => setSelectedFilms(p => sel ? p.filter(x => x !== f.id) : [...p, f.id])} className={`flex gap-3 p-3 border-2 text-left transition ${sel ? 'border-[#8b3a3a] bg-white' : 'border-stone-900 hover:bg-white'}`}>
                            <div className="text-2xl">{f.poster}</div>
                            <div className="flex-1 min-w-0">
                              <div className="font-bold text-sm truncate">{f.title}</div>
                              <div className="mono text-[10px] text-stone-500 uppercase tracking-wider">{f.genre}</div>
                              <div className="mono text-[10px] mt-1">{formatNum(f.weeklyReach)}/Wo · TKP {f.tkp}</div>
                            </div>
                            {sel && <Check size={14} className="text-[#8b3a3a] flex-shrink-0" strokeWidth={3} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-black text-lg mb-3 flex items-center gap-2"><MapPin size={16} /> Regionen</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {regions.map(r => {
                        const sel = selectedRegions.includes(r.id);
                        return (
                          <button key={r.id} onClick={() => setSelectedRegions(p => sel ? p.filter(x => x !== r.id) : [...p, r.id])} className={`p-3 border-2 text-left transition ${sel ? 'border-[#8b3a3a] bg-white' : 'border-stone-900 hover:bg-white'}`}>
                            <div className="font-bold text-sm">{r.name}</div>
                            <div className="mono text-[10px] text-stone-500 uppercase tracking-wider mt-1">{r.cinemas} Kinos · {formatNum(r.weeklyReach)}/Wo</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <div className="lg:sticky lg:top-32 bg-stone-900 text-[#f4efe6] p-6">
                    <div className="mono text-[10px] uppercase tracking-[0.25em] text-stone-400 mb-2">Live-Prognose</div>
                    <div className="text-4xl font-black">{formatNum(pricing.totalReach)}</div>
                    <div className="mono text-xs text-stone-400 mt-1">Kontakte · {weeks} Wo</div>
                    <div className="mt-6 pt-6 border-t border-stone-700 space-y-2 text-sm">
                      <div className="flex justify-between"><span className="mono text-[10px] uppercase text-stone-400">Filme</span><span className="font-bold">{pricing.films.length}</span></div>
                      <div className="flex justify-between"><span className="mono text-[10px] uppercase text-stone-400">Regionen</span><span className="font-bold">{pricing.regs.length}</span></div>
                      <div className="flex justify-between"><span className="mono text-[10px] uppercase text-stone-400">Ø TKP</span><span className="font-bold">CHF {pricing.avgTkp.toFixed(0)}</span></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border-2 border-stone-900 p-6">
                  <div className="mono text-[10px] uppercase tracking-widest font-bold mb-3">Dauer</div>
                  <div className="grid grid-cols-4 gap-2">
                    {[1,2,4,8].map(w => (
                      <button key={w} onClick={() => setWeeks(w)} className={`p-3 border-2 font-bold transition ${weeks === w ? 'bg-stone-900 text-[#f4efe6] border-stone-900' : 'border-stone-900'}`}>{w} {w===1?'Wo':'Wo'}</button>
                    ))}
                  </div>
                </div>
                <div className="bg-white border-2 border-stone-900 p-6">
                  <div className="mono text-[10px] uppercase tracking-widest font-bold mb-3">Spot-Länge</div>
                  <div className="grid grid-cols-4 gap-2">
                    {[10,20,30,45].map(d => (
                      <button key={d} onClick={() => setDuration(d)} className={`p-3 border-2 transition ${duration === d ? 'bg-[#8b3a3a] text-white border-[#8b3a3a]' : 'border-stone-900'}`}>
                        <div className="text-xl font-black">{d}</div>
                        <div className="mono text-[10px] uppercase">Sek</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="bg-white border-2 border-stone-900 p-8 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Dein Budget</div>
                    <div className="text-5xl font-black">{formatCHF(budget)}</div>
                  </div>
                  <div className="text-right">
                    <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Erwartete Kontakte</div>
                    <div className="text-3xl font-black text-[#8b3a3a]">{formatNum(pricing.budgetReach)}</div>
                  </div>
                </div>
                <input type="range" min="200" max="50000" step="100" value={budget} onChange={e => setBudget(Number(e.target.value))} className="w-full accent-[#8b3a3a]" />
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-6">
                  {[500, 2000, 5000, 10000, 20000, 40000].map(b => (
                    <button key={b} onClick={() => setBudget(b)} className={`p-2 border-2 mono text-xs font-bold ${budget === b ? 'bg-stone-900 text-[#f4efe6] border-stone-900' : 'border-stone-300 hover:border-stone-900'}`}>{formatCHF(b)}</button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 md:col-span-7 bg-white border-2 border-stone-900 p-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                  <h3 className="text-xl font-black mb-4">Kampagne</h3>
                  <div className="space-y-2">
                    <SummaryRow label="Ziel" value={goals.find(g => g.id === goal)?.label} />
                    <SummaryRow label="Spot" value={spotName || 'Spot pending'} />
                    <SummaryRow label="Länge" value={`${duration} Sek`} />
                    <SummaryRow label="Dauer" value={`${weeks} Wo`} />
                    <SummaryRow label="Filme" value={pricing.films.map(f => f.title).join(', ')} />
                    <SummaryRow label="Regionen" value={pricing.regs.map(r => r.name).join(', ')} />
                    <SummaryRow label="Kontakte" value={formatNum(pricing.budgetReach)} highlight />
                  </div>
                </div>
                <div className="col-span-12 md:col-span-5">
                  <div className="md:sticky md:top-32 bg-stone-900 text-[#f4efe6] p-6">
                    <h3 className="text-xl font-black mb-4">Total</h3>
                    <div className="space-y-2 mono text-sm">
                      <div className="flex justify-between"><span className="text-stone-400">Media</span><span>{formatCHF(budget)}</span></div>
                      <div className="flex justify-between"><span className="text-stone-400">MwSt 8.1%</span><span>{formatCHF(budget * 0.081)}</span></div>
                      <div className="h-px bg-stone-700 my-2"></div>
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold">Total</span>
                        <span className="text-2xl font-black">{formatCHF(budget * 1.081)}</span>
                      </div>
                    </div>
                    <button onClick={() => setDone(true)} className="mt-6 w-full bg-[#8b3a3a] py-3 mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#f4efe6] hover:text-stone-900 transition">
                      <CreditCard size={14} /> Jetzt buchen
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Nav */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t-2 border-stone-900">
            <button onClick={() => setStep(Math.max(0, step-1))} disabled={step === 0} className="flex items-center gap-2 mono text-xs uppercase tracking-widest font-bold disabled:opacity-30"><ChevronLeft size={14} /> Zurück</button>
            {step < bookingSteps.length - 1 && (
              <button onClick={() => setStep(Math.min(bookingSteps.length-1, step+1))} className="flex items-center gap-2 bg-stone-900 text-[#f4efe6] px-5 py-2.5 mono text-xs uppercase tracking-widest font-bold hover:bg-[#8b3a3a] transition">Weiter <ChevronRight size={14} /></button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function SummaryRow({ label, value, highlight }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 pb-2 border-b ${highlight ? 'border-[#8b3a3a] pt-2' : 'border-stone-200'}`}>
      <div className="mono text-[10px] uppercase tracking-wider text-stone-500">{label}</div>
      <div className={`font-bold text-right ${highlight ? 'text-[#8b3a3a] text-lg' : 'text-sm'}`}>{value}</div>
    </div>
  );
}

// ============================================================================
// 04 — YIELD DASHBOARD
// ============================================================================
function YieldSection() {
  const [view, setView] = useState('overview');

  const forecastDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(2026, 4, 5 + i);
    const dow = d.getDay();
    const isWeekend = dow === 5 || dow === 6 || dow === 0;
    const base = isWeekend ? 0.72 : 0.38;
    const noise = (Math.sin(i * 1.3) + Math.cos(i * 0.7)) * 0.08;
    return {
      label: ['So','Mo','Di','Mi','Do','Fr','Sa'][dow] + ' ' + d.getDate() + '.',
      occupancy: Math.max(0.15, Math.min(0.95, base + noise)),
      actualOcc: i < 3 ? Math.max(0.15, Math.min(0.95, base + noise - 0.04 + Math.random() * 0.08)) : null,
      adRevenue: Math.round((isWeekend ? 4200 : 1850) + noise * 800),
    };
  });

  const totals = {
    next14Occ: forecastDays.reduce((s,d) => s + d.occupancy, 0) / forecastDays.length,
    next14Ad: forecastDays.reduce((s,d) => s + d.adRevenue, 0),
    gap: forecastDays.reduce((s,d) => s + d.adRevenue, 0) * 0.18,
  };

  return (
    <div className="bg-[#0f0f0d] text-stone-200 min-h-[600px] py-12 grid-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-emerald-400 mb-3">04 — Yield Dashboard</div>
        <h1 className="text-5xl md:text-6xl font-black leading-[0.95] mb-4 text-[#f4efe6]">Das Kino wird<br/><span className="italic font-light text-emerald-400">Tech-Partner</span>, nicht Lieferant.</h1>
        <p className="text-lg text-stone-400 max-w-3xl mb-10">Kinobetreiber bekommen eine Yield-Management-Lösung als Onboarding-Geschenk: Auslastungsprognose, Programm-Empfehlungen, transparente Werbeumsätze.</p>

        {/* Cinema context */}
        <div className="flex items-baseline justify-between mb-6 flex-wrap gap-3">
          <div>
            <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Kino-Account</div>
            <div className="font-black text-xl">Pathé Sihlcity · Zürich</div>
          </div>
          <div className="flex border border-stone-700">
            {[{id:'overview',l:'Übersicht'},{id:'optimize',l:'Empfehlungen'},{id:'revenue',l:'Werbeumsatz'}].map(v => (
              <button key={v.id} onClick={() => setView(v.id)} className={`px-3 py-1.5 mono text-[10px] uppercase tracking-widest transition ${view === v.id ? 'bg-emerald-400 text-stone-900 font-bold' : 'hover:bg-stone-800'}`}>{v.l}</button>
            ))}
          </div>
        </div>

        {view === 'overview' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <DarkKPI label="Auslastung 14T" value={formatPct(totals.next14Occ)} delta="+4.2%" positive />
              <DarkKPI label="Werbeumsatz 14T" value={formatCHF(totals.next14Ad)} delta="+12.4%" positive />
              <DarkKPI label="Ø Ticket-CHF" value="CHF 18.40" delta="stabil" />
              <DarkKPI label="Ungenutztes Potenzial" value={formatCHF(totals.gap)} delta="hebbar" warning />
            </div>

            <div className="bg-stone-900/60 border border-stone-800 p-6 mb-6">
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xl font-black text-[#f4efe6]">Auslastungsprognose · 14 Tage</h3>
                <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Konfidenz 82%</div>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={forecastDays}>
                  <defs>
                    <linearGradient id="fc2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={0.7} />
                      <stop offset="100%" stopColor="#34d399" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="2 4" stroke="#292524" vertical={false} />
                  <XAxis dataKey="label" stroke="#78716c" style={{ fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                  <YAxis stroke="#78716c" style={{ fontSize: 10 }} tickFormatter={v => `${(v*100).toFixed(0)}%`} domain={[0,1]} />
                  <Tooltip contentStyle={{ background: '#1c1917', border: '1px solid #44403c', fontFamily: 'JetBrains Mono', fontSize: 11 }} formatter={v => formatPct(v)} />
                  <ReferenceLine y={0.5} stroke="#44403c" strokeDasharray="3 3" />
                  <Area type="monotone" dataKey="occupancy" stroke="#34d399" strokeWidth={2} fill="url(#fc2)" />
                  <Line type="monotone" dataKey="actualOcc" stroke="#f4efe6" strokeWidth={2} dot={{ r: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-gradient-to-br from-emerald-900/40 to-stone-900 border border-emerald-700/50 p-8">
              <div className="flex items-start gap-4">
                <Lightbulb size={28} className="text-emerald-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="mono text-[10px] uppercase tracking-[0.25em] text-emerald-400 mb-2">Yield-Empfehlung</div>
                  <h3 className="text-2xl font-black mb-3 text-[#f4efe6]">Verschiebe "Dune 3" von Mi 17:00 auf Mi 20:00</h3>
                  <p className="text-stone-300 mb-4 max-w-3xl">Aktueller Slot nur 12% ausgelastet. Historisch performt Sci-Fi um 20 Uhr mit 58% Auslastung. Der freie Mi 17:00 Slot wird dann für Familien-Programm attraktiv.</p>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Mehr Besucher</div>
                      <div className="text-2xl font-black text-emerald-400">+84</div>
                    </div>
                    <div>
                      <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Ticket-Uplift</div>
                      <div className="text-2xl font-black text-emerald-400">+CHF 1'180</div>
                    </div>
                    <div>
                      <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Werbe-Uplift</div>
                      <div className="text-2xl font-black text-emerald-400">+CHF 420</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {view === 'optimize' && (
          <div className="space-y-3">
            {[
              { p: 'high', t: 'Saal 3 Mi 17:00 umprogrammieren', d: 'Dune 3 aktuell 12% ausgelastet. Familienfilme an diesem Slot historisch 48% — empfiehl Barbie 2.', i: "+CHF 1'600/Wo" },
              { p: 'high', t: 'Zusatzvorstellung Avatar 3 Sa 17:00 IMAX', d: 'Sa 20:00 zu 93% ausgelastet, Warteschlangen. Zusätzliche Show absorbiert 92% der Nachfrage.', i: "+CHF 4'200/Wo" },
              { p: 'mid', t: 'Late-Night Slot Do 22:30 testen', d: 'Mission 9 in Saal 2 underperformt. Competitor-Analyse: Horror/Thriller Do 22:30 starke ZG 18-29 in Zürich.', i: "+CHF 850/Wo" },
              { p: 'mid', t: 'Werbepreise Fr/Sa 20:00 erhöhen', d: 'Slots zu 86-93% ausgelastet. Preiselastizität gering — +15% auf Werbe-TKP durchsetzbar.', i: "+CHF 1'100/Wo" },
            ].map((rec, i) => (
              <div key={i} className="bg-stone-900/60 border border-stone-800 p-5 flex gap-5">
                <div className={`w-1 flex-shrink-0 ${rec.p === 'high' ? 'bg-[#8b3a3a]' : 'bg-amber-400'}`}></div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between flex-wrap gap-2">
                    <div className="font-black text-lg text-[#f4efe6]">{rec.t}</div>
                    <div className="mono text-xs text-emerald-400 font-bold">{rec.i}</div>
                  </div>
                  <p className="text-stone-400 text-sm mt-1">{rec.d}</p>
                  <div className="flex gap-2 mt-3">
                    <button className="mono text-[10px] uppercase tracking-widest font-bold bg-emerald-400 text-stone-950 px-3 py-1.5">Umsetzen</button>
                    <button className="mono text-[10px] uppercase tracking-widest font-bold border border-stone-700 text-stone-300 px-3 py-1.5">Verwerfen</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {view === 'revenue' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
              <DarkKPI label="Ist-Umsatz YTD" value="CHF 1'248'320" delta="+18.4%" positive />
              <DarkKPI label="Plattformgebühr 18%" value="CHF 224'698" delta="" />
              <DarkKPI label="Netto an Kino" value="CHF 1'023'622" delta="+22.1%" positive />
            </div>
            <div className="bg-stone-900/60 border border-stone-800 p-6">
              <h3 className="font-black text-[#f4efe6] mb-4">Top-Filme nach Werbeumsatz</h3>
              <div className="space-y-2">
                <div className="grid grid-cols-12 gap-2 mono text-[10px] uppercase tracking-widest text-stone-500 pb-2 border-b border-stone-800">
                  <div className="col-span-4">Film</div>
                  <div className="col-span-2 text-right">Shows</div>
                  <div className="col-span-3 text-right">Impressions</div>
                  <div className="col-span-3 text-right">Umsatz</div>
                </div>
                {[
                  { t: 'Avatar 3', s: 42, i: 7680, r: 14800 },
                  { t: 'Barbie 2', s: 28, i: 3820, r: 8200 },
                  { t: 'Mission 9', s: 24, i: 2640, r: 5300 },
                  { t: 'Dune 3', s: 21, i: 2150, r: 4800 },
                  { t: 'Anatomie eines Sturms', s: 14, i: 620, r: 2400 },
                ].map((f, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2 py-2 text-sm border-b border-stone-800/50">
                    <div className="col-span-4 font-bold text-[#f4efe6]">{f.t}</div>
                    <div className="col-span-2 text-right mono">{f.s}</div>
                    <div className="col-span-3 text-right mono">{formatNum(f.i)}</div>
                    <div className="col-span-3 text-right mono font-bold text-emerald-400">{formatCHF(f.r)}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function DarkKPI({ label, value, delta, positive, warning }) {
  return (
    <div className="bg-stone-900/60 border border-stone-800 p-4">
      <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-2">{label}</div>
      <div className="text-2xl font-black text-[#f4efe6]">{value}</div>
      <div className={`mono text-[10px] uppercase tracking-widest mt-1 ${positive ? 'text-emerald-400' : warning ? 'text-amber-400' : 'text-stone-500'}`}>{delta}</div>
    </div>
  );
}

// ============================================================================
// 05 — MEASURE (ATTRIBUTION)
// ============================================================================
function MeasureSection() {
  const [tab, setTab] = useState('overview');

  const deliveryData = [
    { date: '15.04', impressions: 1840 }, { date: '16.04', impressions: 1920 }, { date: '17.04', impressions: 3240 },
    { date: '18.04', impressions: 4120 }, { date: '19.04', impressions: 3680 }, { date: '20.04', impressions: 2180 },
    { date: '21.04', impressions: 1760 }, { date: '22.04', impressions: 2040 }, { date: '23.04', impressions: 2380 },
    { date: '24.04', impressions: 4380 }, { date: '25.04', impressions: 4520 }, { date: '26.04', impressions: 2320 },
    { date: '27.04', impressions: 1920 }, { date: '28.04', impressions: 1820 },
  ];

  const geoUplift = [
    { week: 'Pre W-2', exposed: 100, control: 100 },
    { week: 'Pre W-1', exposed: 102, control: 101 },
    { week: 'K W1', exposed: 118, control: 103 },
    { week: 'K W2', exposed: 127, control: 104 },
    { week: 'Post W+1', exposed: 121, control: 102 },
    { week: 'Post W+2', exposed: 115, control: 101 },
  ];

  const outcomes = {
    calls: { b: 42, c: 71, u: 69 },
    dir: { b: 128, c: 198, u: 55 },
    web: { b: 84, c: 142, u: 69 },
    view: { b: 640, c: 1120, u: 75 },
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grain">
      <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#8b3a3a] mb-3">05 — Attribution</div>
      <h1 className="text-5xl md:text-6xl font-black leading-[0.95] mb-4">Kinowerbung.<br /><span className="italic font-light">Messbar</span> wie Digital.</h1>
      <p className="text-lg text-stone-700 max-w-3xl mb-8">Vier Attributionsebenen: Delivery-Metriken, Geo-Uplift via Mobile-Aggregate, Business Outcomes via Google Business Profile, optionale Brand-Lift-Studien.</p>

      <div className="mb-6 flex items-baseline justify-between flex-wrap gap-3">
        <div>
          <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Kampagne</div>
          <div className="font-black text-lg">Dr. Meyer Zahnpraxis · Frühlingskampagne</div>
        </div>
        <div className="flex items-center gap-3 mono text-[10px] uppercase tracking-wider text-stone-500">
          <span>ID KD-2026-0847</span>
          <span>15.04 → 28.04</span>
          <span className="text-[#8b3a3a] font-bold">● LIVE</span>
        </div>
      </div>

      <div className="flex border-2 border-stone-900 mb-6 overflow-x-auto">
        {[{id:'overview',l:'Übersicht'},{id:'geo',l:'Geo-Uplift'},{id:'outcomes',l:'Business Outcomes'},{id:'brand',l:'Brand Lift'}].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`flex-1 px-4 py-2.5 mono text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition ${tab === t.id ? 'bg-stone-900 text-[#f4efe6]' : 'hover:bg-stone-100'}`}>{t.l}</button>
        ))}
      </div>

      {tab === 'overview' && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            <MetricCard label="Impressions" value="39'120" note="Gesamt" />
            <MetricCard label="Netto-Reichweite" value="34'820" note="Ø Frequency 1.12" />
            <MetricCard label="Effektiver TKP" value="CHF 42.80" note="Spot 20 Sek" />
            <MetricCard label="Geo-Uplift" value="+23pt" note="Besuche Einzugsgebiet" accent />
          </div>

          <div className="bg-white border-2 border-stone-900 p-6 mb-8 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <div className="flex items-baseline justify-between mb-4">
              <h3 className="text-xl font-black">Tägliche Delivery</h3>
              <div className="mono text-[10px] uppercase tracking-widest text-stone-500">14 Tage</div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={deliveryData}>
                <defs>
                  <linearGradient id="imp2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b3a3a" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="#8b3a3a" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" stroke="#d6d3d1" vertical={false} />
                <XAxis dataKey="date" stroke="#78716c" style={{ fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                <YAxis stroke="#78716c" style={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ background: '#1c1917', border: 'none', color: '#f4efe6', fontFamily: 'JetBrains Mono', fontSize: 11 }} />
                <Area type="monotone" dataKey="impressions" stroke="#8b3a3a" strokeWidth={2} fill="url(#imp2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-stone-900 text-[#f4efe6] p-8">
            <div className="mono text-[10px] uppercase tracking-[0.25em] text-[#d4a574] mb-3">Hauptergebnis</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">Die Kampagne löst<br />+69% mehr Anrufe aus.</h2>
            <p className="text-stone-300 max-w-2xl">Im Vergleich zu den zwei Wochen vor Kampagnenstart steigen die Anrufe von 42 auf 71/Woche. Wegbeschreibungen +55%, Website-Klicks +69%. Gemessene Werte aus Google Business Profile — nicht geschätzt.</p>
          </div>
        </>
      )}

      {tab === 'geo' && (
        <>
          <div className="bg-white border-2 border-stone-900 p-6 mb-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <div className="flex items-baseline justify-between mb-4">
              <h3 className="text-xl font-black">Besucherfrequenz · Exposed vs. Control</h3>
              <div className="mono text-[10px] uppercase tracking-widest text-stone-500">Index 100 = Baseline</div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={geoUplift}>
                <CartesianGrid strokeDasharray="2 4" stroke="#d6d3d1" />
                <XAxis dataKey="week" stroke="#78716c" style={{ fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                <YAxis stroke="#78716c" style={{ fontSize: 10 }} domain={[95, 135]} />
                <Tooltip contentStyle={{ background: '#1c1917', border: 'none', color: '#f4efe6', fontFamily: 'JetBrains Mono', fontSize: 11 }} />
                <Line type="monotone" dataKey="control" stroke="#78716c" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 4 }} name="Control" />
                <Line type="monotone" dataKey="exposed" stroke="#8b3a3a" strokeWidth={3} dot={{ r: 5 }} name="Exposed" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-stone-900 text-[#f4efe6] p-6">
              <div className="mono text-[10px] uppercase tracking-widest text-[#d4a574] mb-2">Peak-Uplift</div>
              <div className="text-5xl font-black">+23pt</div>
              <div className="mono text-xs text-stone-400 mt-2">Woche 2</div>
            </div>
            <div className="bg-white border-2 border-stone-900 p-6">
              <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-2">Signifikanz</div>
              <div className="text-5xl font-black">p &lt; 0.01</div>
              <div className="mono text-xs text-stone-500 mt-2">n = 18'420 Devices</div>
            </div>
            <div className="bg-white border-2 border-stone-900 p-6">
              <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-2">Halbwertszeit</div>
              <div className="text-5xl font-black">~12d</div>
              <div className="mono text-xs text-stone-500 mt-2">Nach Kampagnenende</div>
            </div>
          </div>
          <div className="bg-amber-50 border-l-4 border-amber-600 p-4 text-sm mt-6">
            <div className="mono text-[10px] uppercase tracking-widest font-bold mb-1">Methodik</div>
            Anonymisierte, aggregierte Mobile-Device-IDs (Opt-In, DSG/DSGVO-konform). Datenpartner CH: Adsquare · Teralytics · Unacast.
          </div>
        </>
      )}

      {tab === 'outcomes' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <OutcomeCard icon={<Phone size={18} />} metric="Anrufe" baseline={outcomes.calls.b} campaign={outcomes.calls.c} uplift={outcomes.calls.u} />
            <OutcomeCard icon={<NavIcon size={18} />} metric="Wegbeschreibungen" baseline={outcomes.dir.b} campaign={outcomes.dir.c} uplift={outcomes.dir.u} />
            <OutcomeCard icon={<TrendingUp size={18} />} metric="Website-Klicks" baseline={outcomes.web.b} campaign={outcomes.web.c} uplift={outcomes.web.u} />
            <OutcomeCard icon={<Eye size={18} />} metric="Profil-Aufrufe" baseline={outcomes.view.b} campaign={outcomes.view.c} uplift={outcomes.view.u} />
          </div>

          <div className="bg-white border-2 border-stone-900 p-6">
            <h3 className="font-black text-xl mb-4">ROAS-Schätzung</h3>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">Media-Spend</div>
                <div className="text-2xl font-black">CHF 4'800</div>
              </div>
              <div>
                <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">Neu-Leads über Baseline</div>
                <div className="text-2xl font-black text-[#8b3a3a]">~127</div>
              </div>
              <div>
                <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">Cost per Lead</div>
                <div className="text-2xl font-black text-[#8b3a3a]">CHF 37.80</div>
                <div className="mono text-[10px] text-stone-500 mt-1">Branche: 60-120</div>
              </div>
            </div>
          </div>
        </>
      )}

      {tab === 'brand' && (
        <div className="bg-white border-2 border-stone-900 p-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
          <h3 className="font-black text-xl mb-1">Post-Kampagnen-Befragung</h3>
          <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-6">n = 412 Kinobesucher in Zürich</div>
          <div className="space-y-5">
            {[
              { m: 'Gestützte Bekanntheit', pre: 24, post: 38, l: 14 },
              { m: 'Ungestützte Bekanntheit', pre: 8, post: 16, l: 8 },
              { m: 'Kaufabsicht', pre: 12, post: 19, l: 7 },
              { m: 'Marken-Sympathie', pre: 46, post: 54, l: 8 },
            ].map((b, i) => (
              <div key={i}>
                <div className="flex items-baseline justify-between mb-2">
                  <div className="font-bold">{b.m}</div>
                  <div className="mono text-xs">
                    <span className="text-stone-500">{b.pre}%</span>
                    <span className="mx-2">→</span>
                    <span className="font-bold">{b.post}%</span>
                    <span className="ml-3 text-[#8b3a3a] font-bold">+{b.l}pt</span>
                  </div>
                </div>
                <div className="relative h-6 bg-stone-100">
                  <div className="absolute inset-y-0 left-0 bg-stone-400" style={{ width: `${b.pre}%` }}></div>
                  <div className="absolute inset-y-0 bg-[#8b3a3a]" style={{ left: `${b.pre}%`, width: `${b.l}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border-l-4 border-amber-600 p-4 text-sm mt-6">
            Brand Lift ist Add-on (ab CHF 2'500). Für Kampagnen unter 15k meist nicht kostendeckend — Geo-Uplift und Business Outcomes sind dort relevanter.
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({ label, value, note, accent }) {
  return (
    <div className={`bg-white border-2 p-5 ${accent ? 'border-[#8b3a3a]' : 'border-stone-900'}`}>
      <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-2">{label}</div>
      <div className={`text-2xl md:text-3xl font-black tracking-tight ${accent ? 'text-[#8b3a3a]' : ''}`}>{value}</div>
      <div className="mono text-[10px] uppercase tracking-wider text-stone-500 mt-1">{note}</div>
    </div>
  );
}

function OutcomeCard({ icon, metric, baseline, campaign, uplift }) {
  return (
    <div className="bg-white border-2 border-stone-900 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 mono text-[10px] uppercase tracking-widest text-stone-500">{icon} {metric}</div>
        <div className="mono text-xs bg-[#8b3a3a] text-white px-2 py-0.5 font-bold">+{uplift}%</div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mono text-[10px] uppercase tracking-widest text-stone-400">Baseline</div>
          <div className="text-2xl font-black text-stone-400">{baseline}</div>
        </div>
        <div>
          <div className="mono text-[10px] uppercase tracking-widest text-[#8b3a3a]">Kampagne</div>
          <div className="text-2xl font-black text-[#8b3a3a]">{campaign}</div>
        </div>
      </div>
      <div className="mt-4 h-2 bg-stone-100 relative">
        <div className="absolute inset-y-0 left-0 bg-stone-400" style={{ width: `${(baseline/campaign)*100}%` }}></div>
        <div className="absolute inset-y-0 right-0 bg-[#8b3a3a]" style={{ width: `${((campaign-baseline)/campaign)*100}%` }}></div>
      </div>
    </div>
  );
}

// ============================================================================
// 06 — BUSINESS CASE
// ============================================================================
function BusinessSection() {
  const roadmap = [
    { q: 'Q2 26', t: 'MVP Launch', items: ['10 Pilot-Kinos (indie)', 'Self-Service Basic', 'Manuelles Playout', 'Erste 50 Kunden'] },
    { q: 'Q4 26', t: 'Scale Phase 1', items: ['40+ Kinos', 'Auto-Playout via TMS', 'KI-Spot-Generator live', 'Geo-Attribution live'] },
    { q: 'Q2 27', t: 'Scale Phase 2', items: ['Kettenverhandlungen', 'Yield als SaaS vermarkten', 'Erste Kette onboarded', 'Break-Even'] },
    { q: 'Q4 27', t: 'Expansion', items: ['Österreich · Süddeutschland', '~CHF 3M ARR', 'Serie A Fundraise'] },
  ];

  const revenue5y = [
    { year: 'Y1', gmv: 0.8, take: 0.14, ebitda: -1.2 },
    { year: 'Y2', gmv: 3.2, take: 0.58, ebitda: -0.4 },
    { year: 'Y3', gmv: 8.5, take: 1.53, ebitda: 0.3 },
    { year: 'Y4', gmv: 16.0, take: 2.88, ebitda: 1.2 },
    { year: 'Y5', gmv: 24.0, take: 4.32, ebitda: 2.8 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grain">
      <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#8b3a3a] mb-3">06 — Business Case</div>
      <h1 className="text-5xl md:text-6xl font-black leading-[0.95] mb-4">Der <span className="italic font-light">Plan</span>,<br/>wie das Ganze Geld verdient.</h1>
      <p className="text-lg text-stone-700 max-w-3xl mb-10">Take Rate 18% auf Buchungsvolumen · Lean Team · Expansion DACH · Serie A in 18 Monaten.</p>

      {/* Unit Economics */}
      <section className="mb-12">
        <h2 className="text-3xl font-black mb-6">Unit Economics</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <BizCard label="Ø Buchungsvolumen" value="CHF 3'200" note="pro KMU-Kunde" />
          <BizCard label="Take Rate" value="18%" note="Plattformgebühr" accent />
          <BizCard label="CAC (Long Tail)" value="CHF 180" note="via SEO + Partner" />
          <BizCard label="LTV / CAC" value="4.2x" note="nach 24 Mo" accent />
        </div>
      </section>

      {/* Revenue Projection */}
      <section className="mb-12">
        <h2 className="text-3xl font-black mb-1">5-Jahres-Projektion</h2>
        <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-6">in Millionen CHF</div>
        <div className="bg-white border-2 border-stone-900 p-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={revenue5y}>
              <CartesianGrid strokeDasharray="2 4" stroke="#c4baa8" vertical={false} />
              <XAxis dataKey="year" stroke="#44403c" style={{ fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <YAxis stroke="#44403c" style={{ fontSize: 11 }} tickFormatter={v => `${v}M`} />
              <Tooltip contentStyle={{ background: '#1c1917', border: 'none', color: '#f4efe6', fontFamily: 'JetBrains Mono', fontSize: 11 }} formatter={v => `CHF ${v}M`} />
              <Bar dataKey="gmv" fill="#d4a574" name="GMV Buchungsvolumen" />
              <Bar dataKey="take" fill="#8b3a3a" name="Net Revenue (Take)" />
              <Line type="monotone" dataKey="ebitda" stroke="#1c1917" strokeWidth={3} dot={{ r: 5, fill: '#1c1917' }} name="EBITDA" />
            </ComposedChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-3 mono text-xs flex-wrap">
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#d4a574]"></span>GMV (Durchlauf)</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#8b3a3a]"></span>Net Revenue</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-stone-900"></span>EBITDA</div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="mb-12">
        <h2 className="text-3xl font-black mb-6">Roadmap · 18 Monate zu Serie A</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {roadmap.map((r, i) => (
            <div key={i} className={`border-2 border-stone-900 p-5 ${i === 0 ? 'bg-[#8b3a3a] text-white' : 'bg-white'}`}>
              <div className={`mono text-[10px] uppercase tracking-widest mb-2 ${i === 0 ? 'text-white/80' : 'text-stone-500'}`}>{r.q}</div>
              <div className="font-black text-lg mb-3">{r.t}</div>
              <ul className={`text-sm space-y-1.5 ${i === 0 ? 'text-white/90' : 'text-stone-700'}`}>
                {r.items.map((it, j) => <li key={j} className="flex items-baseline gap-2"><span className="text-xs mt-0.5">▸</span>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Funding */}
      <section className="mb-12">
        <h2 className="text-3xl font-black mb-6">Finanzierung</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-stone-900 text-[#f4efe6] p-8">
            <div className="mono text-[10px] uppercase tracking-[0.25em] text-[#d4a574] mb-2">Seed-Runde · aktuell</div>
            <div className="text-5xl font-black mb-4">CHF 2.0M</div>
            <p className="text-stone-300 text-sm mb-6">18 Monate Runway bis Serie A · Fokus auf Produkt, Kinoakquise, erste KMU-Wellen</p>
            <div className="space-y-2 text-sm">
              <BreakdownRow label="Tech & Produkt" value="55%" />
              <BreakdownRow label="Kinoakquise / Sales" value="20%" />
              <BreakdownRow label="Marketing / Growth" value="15%" />
              <BreakdownRow label="Operations / Legal" value="10%" />
            </div>
          </div>
          <div className="bg-white border-2 border-stone-900 p-8">
            <div className="mono text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2">Zielinvestoren</div>
            <div className="text-2xl font-black mb-4">DACH-VCs & strategische</div>
            <ul className="text-sm space-y-2 text-stone-700">
              <li className="flex items-baseline gap-2"><span className="text-[#8b3a3a]">▸</span>Redalpine · b-to-v · Creathor (CH Seed-Tier)</li>
              <li className="flex items-baseline gap-2"><span className="text-[#8b3a3a]">▸</span>Earlybird · Cherry (DACH-Expansion-Skills)</li>
              <li className="flex items-baseline gap-2"><span className="text-[#8b3a3a]">▸</span>Strategische: Ringier · TX Group · Goldbach</li>
              <li className="flex items-baseline gap-2"><span className="text-[#8b3a3a]">▸</span>Angels aus AdTech · Cinema · Media</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Risks */}
      <section className="mb-12">
        <h2 className="text-3xl font-black mb-6">Risiken & Gegenmittel</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RiskCard risk="Werbeweischer reagiert aggressiv" mitig="Nicht-Exklusivität als Vertragsprinzip · Kinos können parallel bei beiden arbeiten · keine Kannibalisierung ihres Werbeumsatzes" />
          <RiskCard risk="KMU-Akquise teuer (CAC)" mitig="Partnerschaften mit Gewerbeverbänden, Raiffeisen, Google Business · SEO statt Performance-Ads · Long-Tail-Automatisierung" />
          <RiskCard risk="Kinoketten bleiben exklusiv gebunden" mitig="Indie-Kinos (~35% CH-Markt) reichen für MVP · Kettenverträge laufen aus · kartellrechtliche Prüfung via WEKO als Option" />
          <RiskCard risk="KI-Spot-Qualität unzureichend" mitig="Launch ohne KI-Spot · Templates zuerst · KI als Premium-Add-on wenn Qualität stimmt · menschliches Finishing optional" />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-900 text-[#f4efe6] p-12 text-center">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-[#d4a574] mb-4">Nächster Schritt</div>
        <h2 className="text-4xl md:text-5xl font-black mb-4">Lass uns reden.</h2>
        <p className="text-stone-300 max-w-2xl mx-auto mb-8">Pitch-Deck, Financial Model, technische Deep-Dives auf Anfrage.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button className="bg-[#8b3a3a] px-6 py-3 mono text-xs uppercase tracking-widest font-bold">Deck anfordern</button>
          <button className="border border-stone-600 px-6 py-3 mono text-xs uppercase tracking-widest font-bold">Call buchen</button>
        </div>
      </section>
    </div>
  );
}

function BizCard({ label, value, note, accent }) {
  return (
    <div className={`border-2 p-5 ${accent ? 'border-[#8b3a3a] bg-[#8b3a3a] text-white' : 'border-stone-900 bg-white'}`}>
      <div className={`mono text-[10px] uppercase tracking-widest mb-2 ${accent ? 'text-white/80' : 'text-stone-500'}`}>{label}</div>
      <div className="text-3xl font-black">{value}</div>
      <div className={`mono text-[10px] uppercase tracking-widest mt-1 ${accent ? 'text-white/70' : 'text-stone-500'}`}>{note}</div>
    </div>
  );
}

function BreakdownRow({ label, value }) {
  return (
    <div className="flex items-baseline justify-between pb-2 border-b border-stone-700">
      <span className="text-stone-300">{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}

function RiskCard({ risk, mitig }) {
  return (
    <div className="bg-white border-2 border-stone-900 p-5">
      <div className="flex items-baseline gap-2 mb-2">
        <AlertTriangle size={14} className="text-amber-600 flex-shrink-0" />
        <div className="font-bold">{risk}</div>
      </div>
      <div className="mono text-[10px] uppercase tracking-widest text-stone-500 mb-2 mt-3">Gegenmittel</div>
      <p className="text-sm text-stone-700 leading-relaxed">{mitig}</p>
    </div>
  );
}
