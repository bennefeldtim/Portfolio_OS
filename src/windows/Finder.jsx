import { useState } from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls.jsx";
import { ChevronLeft, ChevronRight, LayoutGrid, List } from "lucide-react";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const SIDEBAR = [
    {
        section: "Favorites",
        items: [
            { id: "projects",  label: "Projects",   icon: "💼" },
            { id: "about",     label: "About Me",   icon: "👤" },
            { id: "stack",     label: "Tech Stack", icon: "🛠️" },
        ],
    },
    {
        section: "Locations",
        items: [
            { id: "archive",   label: "Archive",    icon: "🗂️" },
            { id: "trash",     label: "Trash",      icon: "🗑️" },
        ],
    },
];

// ─── Folder Contents ──────────────────────────────────────────────────────────
const FOLDERS = {
    projects: [
        { id: 1, label: "Getränketester",        icon: "/images/folder.png", type: "folder" },
        { id: 2, label: "macOS Portfolio",       icon: "/images/folder.png", type: "folder" },
        { id: 3, label: "Coaching",              icon: "/images/folder.png", type: "folder" },
        { id: 4, label: "Vending Machine Site",  icon: "/images/folder.png", type: "folder" },
        { id: 5, label: "Health Insurance LP",   icon: "/images/folder.png", type: "folder" },
    ],
    about: [
        { id: 1, label: "me.png",          icon: "/images/image.png",  type: "img" },
        { id: 2, label: "about-me.txt",    icon: "/images/txt.png",    type: "txt" },
        { id: 3, label: "Resume.pdf",      icon: "/images/pdf.png",    type: "pdf" },
    ],
    stack: [
        { id: 1, label: "frontend.txt",    icon: "/images/txt.png",    type: "txt" },
        { id: 2, label: "backend.txt",     icon: "/images/txt.png",    type: "txt" },
        { id: 3, label: "tools.txt",       icon: "/images/txt.png",    type: "txt" },
    ],
    archive: [
        { id: 1, label: "old-portfolio",   icon: "/images/folder.png", type: "folder" },
        { id: 2, label: "drafts",          icon: "/images/folder.png", type: "folder" },
    ],
    trash: [
        { id: 1, label: "jquery-project", icon: "/images/folder.png", type: "folder" },
        { id: 2, label: "spaghetti.js",   icon: "/images/plain.png",  type: "file" },
        { id: 3, label: "never-again.css",icon: "/images/plain.png",  type: "file" },
    ],
};

// Icon positions for grid layout in .content
const POSITIONS = [
    "top-6 left-6",
    "top-6 left-40",
    "top-6 left-72",
    "top-36 left-6",
    "top-36 left-40",
    "top-36 left-72",
    "top-64 left-6",
    "top-64 left-40",
];

// ─── Finder Component ─────────────────────────────────────────────────────────
const Finder = () => {
    const [activeId, setActiveId]   = useState("projects");
    const [selected, setSelected]   = useState(null);
    const [history, setHistory]     = useState(["projects"]);
    const [historyIdx, setHistoryIdx] = useState(0);

    const navigate = (id) => {
        const newHistory = [...history.slice(0, historyIdx + 1), id];
        setHistory(newHistory);
        setHistoryIdx(newHistory.length - 1);
        setActiveId(id);
        setSelected(null);
    };

    const goBack = () => {
        if (historyIdx === 0) return;
        const idx = historyIdx - 1;
        setHistoryIdx(idx);
        setActiveId(history[idx]);
        setSelected(null);
    };

    const goForward = () => {
        if (historyIdx >= history.length - 1) return;
        const idx = historyIdx + 1;
        setHistoryIdx(idx);
        setActiveId(history[idx]);
        setSelected(null);
    };

    const items = FOLDERS[activeId] ?? [];
    const activeLabel = SIDEBAR.flatMap(s => s.items).find(i => i.id === activeId)?.label ?? activeId;

    return (
        <div style={{ fontFamily: "'Georama', sans-serif" }}>

            {/* Window Header */}
            <div id="window-header">
                <WindowControls target="finder" />
                {/* Nav arrows */}
                <div className="flex items-center gap-1 ml-3">
                    <button
                        onClick={goBack}
                        disabled={historyIdx === 0}
                        className="p-1 rounded hover:bg-gray-200 transition-colors disabled:opacity-30"
                    >
                        <ChevronLeft size={15} />
                    </button>
                    <button
                        onClick={goForward}
                        disabled={historyIdx >= history.length - 1}
                        className="p-1 rounded hover:bg-gray-200 transition-colors disabled:opacity-30"
                    >
                        <ChevronRight size={15} />
                    </button>
                </div>
                {/* Title */}
                <span className="flex-1 text-center text-sm font-semibold text-gray-600 select-none">
                    {activeLabel}
                </span>
                {/* View toggle (decorative) */}
                <div className="flex items-center gap-1">
                    <button className="p-1 rounded hover:bg-gray-200 transition-colors text-gray-400">
                        <LayoutGrid size={14} />
                    </button>
                    <button className="p-1 rounded hover:bg-gray-200 transition-colors text-gray-400">
                        <List size={14} />
                    </button>
                </div>
            </div>

            {/* Body */}
            <div className="flex" style={{ height: "420px" }}>

                {/* Sidebar */}
                <div className="sidebar">
                    {SIDEBAR.map((section) => (
                        <div key={section.section}>
                            <h3>{section.section}</h3>
                            <ul>
                                {section.items.map((item) => (
                                    <li
                                        key={item.id}
                                        className={activeId === item.id ? "active" : "not-active"}
                                        onClick={() => navigate(item.id)}
                                    >
                                        <span style={{ fontSize: "15px" }}>{item.icon}</span>
                                        <span className="text-sm font-medium">{item.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Content */}
                <div className="content" style={{ height: "100%", overflowY: "auto" }}>
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-300 select-none gap-2">
                            <span style={{ fontSize: "40px" }}>🗂️</span>
                            <p className="text-sm">Empty</p>
                        </div>
                    ) : (
                        <ul style={{ position: "relative", minHeight: "340px" }}>
                            {items.map((item, i) => (
                                <li
                                    key={item.id}
                                    className={`group cursor-pointer ${POSITIONS[i] ?? ""}`}
                                    onClick={() => setSelected(item.id)}
                                    onDoubleClick={() => {}}
                                    style={{
                                        userSelect: "none",
                                    }}
                                >
                                    <div
                                        className="p-2 rounded-lg transition-colors"
                                        style={{
                                            background: selected === item.id ? "rgba(59,130,246,0.12)" : "transparent",
                                        }}
                                    >
                                        <img
                                            src={item.icon}
                                            alt={item.label}
                                            className="group-hover:scale-105 transition-transform duration-150"
                                        />
                                    </div>
                                    <p
                                        className="truncate"
                                        style={{
                                            background: selected === item.id ? "#3b82f6" : "transparent",
                                            color: selected === item.id ? "white" : "#374151",
                                            borderRadius: "4px",
                                            padding: "1px 6px",
                                        }}
                                    >
                                        {item.label}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            {/* Status Bar */}
            <div
                className="flex items-center justify-between px-4 py-1.5 border-t border-gray-200 select-none"
                style={{ background: "#f9fafb", fontSize: "11px", color: "#9ca3af" }}
            >
                <span>{items.length} item{items.length !== 1 ? "s" : ""}</span>
                {selected && (
                    <span>
                        {items.find(i => i.id === selected)?.label}
                    </span>
                )}
            </div>
        </div>
    );
};

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;
