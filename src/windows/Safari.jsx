import { useState } from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls.jsx";
import { Lock, RefreshCw, ChevronLeft, ChevronRight, Plus, Share2, BookOpen, LayoutGrid } from "lucide-react";

// ─── Tabs ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "start",    label: "Startseite",       url: "favoriten",           favicon: null },
  { id: "google",   label: "Google",            url: "www.google.com",      favicon: "https://www.google.com/favicon.ico" },
  { id: "youtube",  label: "YouTube",           url: "www.youtube.com",     favicon: "https://www.youtube.com/favicon.ico" },

];

// ─── Favoriten (Startseite) ───────────────────────────────────────────────────
const FAVORITES = [
  { label: "YouTube",   favicon: "https://www.youtube.com/favicon.ico",   url: "youtube.com" },
  { label: "Vercel",    favicon: "https://vercel.com/favicon.ico",        url: "vercel.com" },
  { label: "Tailwind",  favicon: "https://tailwindcss.com/favicons/favicon-32x32.png", url: "tailwindcss.com" },
  { label: "MDN",       favicon: "https://developer.mozilla.org/favicon-48x48.png",    url: "developer.mozilla.org" },
  { label: "Figma",     favicon: "https://static.figma.com/app/icon/1/favicon.ico",    url: "figma.com" },
  { label: "Coolors",   favicon: "https://coolors.co/assets/img/favicon.png",          url: "coolors.co" },
];

const WITTY_QUOTES = [
  "Kein Meeting kann diesen Tab schließen.",
  "Stack Overflow ist auch nur ein Favorit.",
  "git commit -m 'idk it works now'",
  "Der Produktionsserver läuft. Vorerst.",
  "console.log('warum funktioniert das nicht')",
  "Noch ein Tab. Schadet nicht.",
  "undefined is not a function. Klassiker.",
  "Deployed on Friday. See you Monday.",
];

// ─── Startseite ───────────────────────────────────────────────────────────────
const StartPage = () => {
  const quote = WITTY_QUOTES[Math.floor(Math.random() * WITTY_QUOTES.length)];

  return (
    <div
      className="h-full overflow-y-auto flex flex-col items-center"
      style={{
        background: "linear-gradient(160deg, #e8eaf0 0%, #dde0e8 100%)",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
      }}
    >
      {/* Uhrzeit */}
      <div className="mt-12 mb-8 text-center select-none">
        <p
          className="text-7xl font-thin text-gray-800 mb-1 tracking-tight"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {new Date().getHours().toString().padStart(2, "0")}:
          {new Date().getMinutes().toString().padStart(2, "0")}
        </p>
        <p className="text-sm text-gray-400 font-light">
          {new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}
        </p>
        <p className="mt-3 text-xs text-gray-400 italic">„{quote}"</p>
      </div>

      {/* Suchleiste */}
      <div className="flex items-center gap-2 bg-white/70 backdrop-blur-xl border border-white/80 rounded-2xl px-5 py-3 w-96 shadow-sm mb-10">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input
          className="flex-1 text-sm bg-transparent outline-none text-gray-700 placeholder-gray-400"
          placeholder="Suchen oder Website eingeben"
        />
      </div>

      {/* Favoriten */}
      <div className="w-full max-w-xl px-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 text-center">Favoriten</p>
        <div className="grid grid-cols-4 gap-5 justify-items-center">
          {FAVORITES.map((fav) => (
            <div
              key={fav.label}
              className="flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur shadow-sm border border-white/90 flex items-center justify-center group-hover:scale-105 group-hover:shadow-md transition-all duration-200">
                <img
                  src={fav.favicon}
                  alt={fav.label}
                  className="w-8 h-8 object-contain rounded"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextSibling.style.display = "flex";
                  }}
                />
                <div
                  className="w-8 h-8 rounded-lg bg-gray-200 items-center justify-center text-xs font-bold text-gray-500"
                  style={{ display: "none" }}
                >
                  {fav.label[0]}
                </div>
              </div>
              <span className="text-xs text-gray-500 group-hover:text-gray-800 transition-colors text-center leading-tight max-w-16 truncate">
                {fav.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Datenschutz Footer */}
      <p className="mt-auto mb-4 text-xs text-gray-300 select-none">
        Safari schützt deine Privatsphäre. Angeblich.
      </p>
    </div>
  );
};

// ─── Google ───────────────────────────────────────────────────────────────────
const GooglePage = () => (
  <div className="h-full flex flex-col items-center justify-center bg-white gap-7">
    <svg width="140" viewBox="0 0 272 92" xmlns="http://www.w3.org/2000/svg">
      <path d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#EA4335"/>
      <path d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#FBBC05"/>
      <path d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z" fill="#4285F4"/>
      <path d="M225 3v65h-9.5V3h9.5z" fill="#34A853"/>
      <path d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z" fill="#EA4335"/>
      <path d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z" fill="#4285F4"/>
    </svg>
    <div className="flex items-center gap-2 border border-gray-300 rounded-full px-5 py-3 w-96 hover:shadow-md transition-shadow">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <input className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400" placeholder="Google Suche oder URL eingeben" />
    </div>
    <div className="flex gap-3">
      <button className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-sm text-gray-700 rounded transition-colors">Google Suche</button>
      <button className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-sm text-gray-700 rounded transition-colors">Auf gut Glück!</button>
    </div>
  </div>
);

// ─── YouTube ──────────────────────────────────────────────────────────────────
const YT_VIDEOS = [
  { title: "Next.js 14 Full Course 2025", ch: "Fireship", views: "1.2M", dur: "12:34", bg: "#1e1e2e" },
  { title: "macOS in React – Portfolio Trick", ch: "Kevin Powell", views: "430K", dur: "8:21", bg: "#2e1e1e" },
  { title: "Tailwind CSS v4 – Was ist neu?", ch: "Syntax", views: "890K", dur: "18:05", bg: "#1e2e1e" },
  { title: "Freelance Dev in Germany 2025", ch: "Marc Lou", views: "215K", dur: "6:47", bg: "#1e1e1e" },
  { title: "Framer Motion Crash Course", ch: "Theo – t3.gg", views: "670K", dur: "22:11", bg: "#2e2e1e" },
  { title: "Warum ich aufgehört habe zu coden", ch: "DevTipps DE", views: "98K", dur: "9:59", bg: "#1e1e2e" },
];

const YouTubePage = () => (
  <div className="h-full overflow-y-auto bg-white" style={{ fontFamily: "Roboto, sans-serif" }}>
    <div className="flex items-center gap-4 px-5 py-3 border-b border-gray-200 sticky top-0 bg-white z-10">
      <svg height="18" viewBox="0 0 90 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M27.97 3.12C27.64 1.89 26.68.93 25.45.6 23.22 0 14.28 0 14.28 0S5.35 0 3.12.6C1.89.93.93 1.89.6 3.12 0 5.35 0 10 0 10s0 4.65.6 6.88c.33 1.23 1.29 2.19 2.52 2.52C5.35 20 14.28 20 14.28 20s8.94 0 11.17-.6c1.23-.33 2.19-1.29 2.52-2.52C28.57 14.65 28.57 10 28.57 10s0-4.65-.6-6.88z" fill="#FF0000"/>
        <path d="M11.43 14.29L18.86 10l-7.43-4.29v8.58z" fill="white"/>
        <path d="M34.6 13L31.39 1.42h2.8l1.12 5.25c.29 1.29.49 2.39.61 3.31h.1c.08-.65.28-1.74.61-3.29L37.73 1.42h2.8L37.29 13v5.56H34.6V13z" fill="#282828"/>
      </svg>
      <div className="flex-1 flex items-center bg-gray-100 rounded-full px-4 py-2 gap-2 max-w-md">
        <input className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder-gray-400" placeholder="Suchen" />
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      </div>
    </div>
    <div className="px-5 py-4">
      <div className="grid grid-cols-3 gap-4">
        {YT_VIDEOS.map((v, i) => (
          <div key={i} className="cursor-pointer group">
            <div
              className="w-full h-24 rounded-xl mb-2 flex items-center justify-center relative overflow-hidden"
              style={{ background: v.bg }}
            >
              <div className="w-8 h-8 rounded-full bg-red-600/90 flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="white"><path d="M2 1l7 4-7 4V1z"/></svg>
              </div>
              <span className="absolute bottom-1.5 right-2 text-white text-xs bg-black/70 px-1 rounded">{v.dur}</span>
            </div>
            <p className="text-xs font-medium text-gray-900 leading-tight mb-0.5 line-clamp-2">{v.title}</p>
            <p className="text-xs text-gray-500">{v.ch} · {v.views} Aufrufe</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── Tab Content Map ──────────────────────────────────────────────────────────
const TAB_CONTENT = {
  start:    StartPage,
  google:   GooglePage,
  youtube:  YouTubePage,
};

// ─── Safari Window ────────────────────────────────────────────────────────────
const Safari = () => {
  const [activeTab, setActiveTab] = useState("start");
  const tab = TABS.find((t) => t.id === activeTab);
  const ActiveContent = TAB_CONTENT[activeTab];

  return (
    <div className="flex flex-col h-full">
      {/* Window Header */}
      <div id="window-header">
        <WindowControls target="safari" />
        <div className="flex-1" />
      </div>

      {/* Toolbar */}
      <div
        className="flex items-center gap-2 px-3 py-2 select-none"
        style={{ background: "#ececec", borderBottom: "1px solid #d0d0d0" }}
      >
        {/* Nav */}
        <div className="flex gap-0.5">
          <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-black/10 text-gray-500 transition-colors">
            <ChevronLeft size={16} />
          </button>
          <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-black/10 text-gray-300 transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* URL Bar */}
        <div className="flex-1 flex justify-center">
          <div
            className="flex items-center gap-2 bg-white border rounded-lg px-3 py-1.5 w-2/3"
            style={{ borderColor: "#c8c8c8", boxShadow: "inset 0 1px 2px rgba(0,0,0,0.06)" }}
          >
            <Lock size={11} className="text-gray-400 flex-none" />
            <span className="text-xs text-gray-600 flex-1 text-center select-text truncate">
              {tab?.url}
            </span>
            <RefreshCw size={11} className="text-gray-400 flex-none cursor-pointer hover:text-gray-600" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-0.5">
          <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-black/10 text-gray-500 transition-colors">
            <Share2 size={14} />
          </button>
          <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-black/10 text-gray-500 transition-colors">
            <BookOpen size={14} />
          </button>
          <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-black/10 text-gray-500 transition-colors">
            <LayoutGrid size={14} />
          </button>
        </div>
      </div>

      {/* Tab Bar */}
      <div
        className="flex items-end gap-0.5 px-2 pt-1.5 overflow-x-auto select-none flex-none"
        style={{ background: "#e0e0e0", borderBottom: "1px solid #c8c8c8" }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-md text-xs font-medium flex-none max-w-36 transition-all duration-150 ${
              activeTab === t.id
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500 hover:bg-white/40"
            }`}
          >
            {t.favicon ? (
              <img
                src={t.favicon}
                alt=""
                className="w-3.5 h-3.5 flex-none"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            ) : (
              <span className="text-base leading-none">🧭</span>
            )}
            <span className="truncate">{t.label}</span>
          </button>
        ))}
        <button className="mb-1.5 ml-1 w-6 h-6 flex items-center justify-center text-gray-400 hover:bg-white/50 rounded transition-colors flex-none">
          <Plus size={13} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ActiveContent />
      </div>
    </div>
  );
};

const SafariWindow = WindowWrapper(Safari, "safari");
export default SafariWindow;
