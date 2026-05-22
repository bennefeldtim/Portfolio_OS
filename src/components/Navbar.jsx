import dayjs from "dayjs";
import { navIcons } from "#constants";
import { useState, useEffect, useRef } from "react";

// ─── Apple Menu ───────────────────────────────────────────────────────────────
const AppleMenu = ({ onClose }) => {
    const ref = useRef(null);

    useEffect(() => {
        const handler = (e) => { if (!ref.current?.contains(e.target)) onClose(); };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const items = [
        { label: "About this Mac", action: "about", divider: false },
        { label: null, divider: true },
        { label: "System Preferences…", action: "prefs", divider: false },
        { label: null, divider: true },
        { label: "Force Quit…", action: "forcequit", divider: false },
        { label: null, divider: true },
        { label: "Sleep", action: "sleep", divider: false },
        { label: "Restart…", action: "restart", divider: false },
        { label: "Shut Down…", action: "shutdown", divider: false },
    ];

    const handleClick = (action) => {
        if (action === "sleep") document.body.style.filter = "brightness(0)";
        if (action === "restart") window.location.reload();
        if (action === "shutdown") document.body.style.filter = "brightness(0)";
        onClose();
    };

    return (
        <div
            ref={ref}
            style={{
                position: "absolute",
                top: "calc(100% + 4px)",
                left: "8px",
                background: "rgba(240,240,240,0.92)",
                backdropFilter: "blur(20px)",
                borderRadius: "10px",
                border: "1px solid rgba(0,0,0,0.12)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.22)",
                minWidth: "200px",
                padding: "4px 0",
                zIndex: 9999,
                fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
            }}
        >
            {items.map((item, i) =>
                item.divider ? (
                    <div key={i} style={{ height: "1px", background: "rgba(0,0,0,0.1)", margin: "3px 0" }} />
                ) : (
                    <button
                        key={i}
                        onClick={() => handleClick(item.action)}
                        style={{
                            display: "block",
                            width: "100%",
                            padding: "5px 16px",
                            fontSize: "13px",
                            color: "#1a1a1a",
                            background: "transparent",
                            border: "none",
                            textAlign: "left",
                            cursor: "pointer",
                            borderRadius: "6px",
                            margin: "0 4px",
                            width: "calc(100% - 8px)",
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#0063e5"; e.currentTarget.style.color = "white"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1a1a1a"; }}
                    >
                        {item.label}
                    </button>
                )
            )}
        </div>
    );
};

// ─── About This Mac Modal ─────────────────────────────────────────────────────
const AboutModal = ({ onClose }) => (
    <div
        style={{
            position: "fixed", inset: 0, zIndex: 99999,
            background: "rgba(0,0,0,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center",
        }}
        onClick={onClose}
    >
        <div
            style={{
                background: "rgba(240,240,240,0.95)",
                backdropFilter: "blur(20px)",
                borderRadius: "14px",
                border: "1px solid rgba(0,0,0,0.12)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                padding: "32px 40px",
                minWidth: "320px",
                textAlign: "center",
                fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
            }}
            onClick={e => e.stopPropagation()}
        >
            <div style={{ fontSize: "64px", marginBottom: "8px" }}>🍎</div>
            <p style={{ fontSize: "20px", fontWeight: 700, color: "#1a1a1a", marginBottom: "4px" }}>
                Portfolio OS
            </p>
            <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "16px" }}>Version 1.0.0</p>
            <div style={{ borderTop: "1px solid rgba(0,0,0,0.1)", paddingTop: "16px", fontSize: "12px", color: "#6b7280", lineHeight: 1.8 }}>
                <p>Built by <strong style={{ color: "#1a1a1a" }}>Tim</strong></p>
                <p>Next.js 14 · React · Tailwind CSS</p>
                <p>GSAP · Framer Motion · TypeScript</p>
            </div>
            <button
                onClick={onClose}
                style={{
                    marginTop: "20px",
                    padding: "6px 24px",
                    borderRadius: "8px",
                    border: "1px solid rgba(0,0,0,0.15)",
                    background: "rgba(255,255,255,0.8)",
                    fontSize: "13px",
                    cursor: "pointer",
                    color: "#1a1a1a",
                }}
            >
                OK
            </button>
        </div>
    </div>
);

// ─── WiFi Dropdown ────────────────────────────────────────────────────────────
const NETWORKS = [
    { name: "Tim's Network", strength: 3, locked: true },
    { name: "Nachbars WLAN", strength: 2, locked: true },
    { name: "iPhone von Tim", strength: 3, locked: false },
    { name: "GuestNetwork", strength: 1, locked: false },
    { name: "FRITZ!Box 7590", strength: 2, locked: true },
];

const WifiDropdown = ({ onClose }) => {
    const ref = useRef(null);
    const [connected, setConnected] = useState("Tim's Network");

    useEffect(() => {
        const handler = (e) => { if (!ref.current?.contains(e.target)) onClose(); };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const bars = (n) => ["▁","▃","▅","█"].slice(0, n).join("");

    return (
        <div ref={ref} style={{
            position: "absolute", top: "calc(100% + 4px)", right: "60px",
            background: "rgba(240,240,240,0.92)", backdropFilter: "blur(20px)",
            borderRadius: "10px", border: "1px solid rgba(0,0,0,0.12)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.22)", minWidth: "220px",
            padding: "8px 0", zIndex: 9999,
            fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        }}>
            <p style={{ fontSize: "11px", color: "#9ca3af", padding: "2px 16px 6px", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Wi-Fi
            </p>
            {NETWORKS.map((n) => (
                <button key={n.name} onClick={() => { setConnected(n.name); }}
                    style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        width: "calc(100% - 8px)", margin: "0 4px", padding: "6px 12px",
                        fontSize: "13px", border: "none", borderRadius: "6px", cursor: "pointer",
                        background: connected === n.name ? "#0063e5" : "transparent",
                        color: connected === n.name ? "white" : "#1a1a1a",
                    }}
                    onMouseEnter={e => { if (connected !== n.name) { e.currentTarget.style.background = "#0063e5"; e.currentTarget.style.color = "white"; }}}
                    onMouseLeave={e => { if (connected !== n.name) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1a1a1a"; }}}
                >
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        {connected === n.name && <span>✓</span>}
                        {n.name}
                    </span>
                    <span style={{ fontSize: "10px", opacity: 0.6 }}>
                        {n.locked ? "🔒" : ""} {bars(n.strength)}
                    </span>
                </button>
            ))}
        </div>
    );
};

// ─── Spotlight ────────────────────────────────────────────────────────────────
const Spotlight = ({ onClose }) => {
    const [query, setQuery] = useState("");
    const ref = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
        const handler = (e) => {
            if (e.key === "Escape") onClose();
            if (!ref.current?.contains(e.target)) onClose();
        };
        document.addEventListener("keydown", handler);
        document.addEventListener("mousedown", handler);
        return () => { document.removeEventListener("keydown", handler); document.removeEventListener("mousedown", handler); };
    }, []);

    const SUGGESTIONS = ["Projects", "Contact", "Gallery", "Skills", "Resume", "Safari", "Terminal"];
    const filtered = query ? SUGGESTIONS.filter(s => s.toLowerCase().includes(query.toLowerCase())) : SUGGESTIONS;

    return (
        <div style={{
            position: "fixed", inset: 0, zIndex: 99999,
            background: "rgba(0,0,0,0.25)",
            display: "flex", alignItems: "flex-start", justifyContent: "center",
            paddingTop: "15vh",
        }}>
            <div ref={ref} style={{
                background: "rgba(240,240,240,0.92)", backdropFilter: "blur(40px)",
                borderRadius: "14px", border: "1px solid rgba(0,0,0,0.12)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                width: "560px", overflow: "hidden",
                fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderBottom: filtered.length > 0 && query ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
                    <span style={{ fontSize: "18px", opacity: 0.5 }}>🔍</span>
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder="Spotlight Search"
                        style={{
                            flex: 1, background: "transparent", border: "none", outline: "none",
                            fontSize: "20px", color: "#1a1a1a",
                            fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
                        }}
                    />
                    {query && <button onClick={() => setQuery("")} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontSize: "16px" }}>✕</button>}
                </div>
                {query && filtered.length > 0 && (
                    <div style={{ padding: "4px 0" }}>
                        {filtered.map((s, i) => (
                            <div key={i} style={{
                                display: "flex", alignItems: "center", gap: "10px",
                                padding: "8px 16px", cursor: "pointer", fontSize: "13px", color: "#1a1a1a",
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = "#0063e5"}
                                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                            >
                                <span>🗂️</span> {s}
                            </div>
                        ))}
                    </div>
                )}
                {query && filtered.length === 0 && (
                    <p style={{ padding: "16px", fontSize: "13px", color: "#9ca3af", textAlign: "center" }}>No results for "{query}"</p>
                )}
            </div>
        </div>
    );
};

// ─── User Dropdown ────────────────────────────────────────────────────────────
const UserDropdown = ({ onClose }) => {
    const ref = useRef(null);
    useEffect(() => {
        const handler = (e) => { if (!ref.current?.contains(e.target)) onClose(); };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div ref={ref} style={{
            position: "absolute", top: "calc(100% + 4px)", right: "30px",
            background: "rgba(240,240,240,0.92)", backdropFilter: "blur(20px)",
            borderRadius: "10px", border: "1px solid rgba(0,0,0,0.12)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.22)", minWidth: "200px",
            padding: "12px", zIndex: 9999,
            fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", paddingBottom: "10px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
                <div style={{
                    width: "36px", height: "36px", borderRadius: "50%",
                    background: "linear-gradient(135deg, #6366f1, #ec4899)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontWeight: 700, fontSize: "14px",
                }}>T</div>
                <div>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a", margin: 0 }}>Tim</p>
                    <p style={{ fontSize: "11px", color: "#9ca3af", margin: 0 }}>Portfolio OS User</p>
                </div>
            </div>
            {["Profile", "Preferences", "Lock Screen"].map((label) => (
                <button key={label} style={{
                    display: "block", width: "calc(100% - 8px)", margin: "0 4px",
                    padding: "6px 12px", fontSize: "13px", border: "none",
                    borderRadius: "6px", cursor: "pointer", textAlign: "left",
                    background: "transparent", color: "#1a1a1a",
                }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#0063e5"; e.currentTarget.style.color = "white"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1a1a1a"; }}
                >
                    {label}
                </button>
            ))}
        </div>
    );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
    const [appleOpen, setAppleOpen]   = useState(false);
    const [aboutOpen, setAboutOpen]   = useState(false);
    const [wifiOpen, setWifiOpen]     = useState(false);
    const [spotOpen, setSpotOpen]     = useState(false);
    const [userOpen, setUserOpen]     = useState(false);
    const [darkMode, setDarkMode]     = useState(false);

    const handleAppleItem = (action) => {
        setAppleOpen(false);
        if (action === "about") setAboutOpen(true);
    };

    const toggleDark = () => {
        setDarkMode(d => !d);
        document.documentElement.style.filter = darkMode ? "" : "invert(1) hue-rotate(180deg)";
    };

    // Map icon IDs to actions
    const iconActions = {
        1: () => setWifiOpen(o => !o),   // wifi
        2: () => setSpotOpen(true),       // search
        3: () => setUserOpen(o => !o),    // user
        4: toggleDark,                    // mode
    };

    return (
        <>
            <nav style={{ position: "relative", zIndex: 1000 }}>
                <div>
                    {/* Apple Logo */}
                    <button
                        onClick={() => setAppleOpen(o => !o)}
                        style={{ background: "none", border: "none", cursor: "pointer", padding: "2px 4px", borderRadius: "4px", display: "flex", alignItems: "center" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,0.1)"}
                        onMouseLeave={e => e.currentTarget.style.background = "none"}
                    >
                        <img src="/images/logo.svg" alt="Apple" style={{ width: "16px", height: "16px" }} />
                    </button>

                    {appleOpen && (
                        <AppleMenu
                            onClose={() => setAppleOpen(false)}
                            onAction={handleAppleItem}
                        />
                    )}

                    <p className="font-bold">Portfolio OS</p>
                </div>

                <div style={{ position: "relative" }}>
                    <ul>
                        {navIcons.map(({ id, img }) => (
                            <li key={id}>
                                <img
                                    src={img}
                                    alt={`icon-${id}`}
                                    className="icon"
                                    onClick={iconActions[id]}
                                    style={{ cursor: "pointer", opacity: id === 4 && darkMode ? 0.5 : 1 }}
                                />
                            </li>
                        ))}
                    </ul>

                    <time>{dayjs().format("ddd MMM D h:mm A")}</time>

                    {wifiOpen && <WifiDropdown onClose={() => setWifiOpen(false)} />}
                    {userOpen && <UserDropdown onClose={() => setUserOpen(false)} />}
                </div>
            </nav>

            {spotOpen && <Spotlight onClose={() => setSpotOpen(false)} />}
            {aboutOpen && <AboutModal onClose={() => setAboutOpen(false)} />}
        </>
    );
};

export default Navbar;
