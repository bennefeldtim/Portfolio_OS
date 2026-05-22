import { useState } from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls.jsx";
import { Trash2 } from "lucide-react";

const INITIAL_ITEMS = [
    { id: 1, label: "jquery-project",  icon: "/images/folder.png", size: "4.2 MB",  type: "folder" },
    { id: 2, label: "spaghetti.js",    icon: "/images/plain.png",  size: "128 KB",  type: "file"   },
    { id: 3, label: "never-again.css", icon: "/images/plain.png",  size: "34 KB",   type: "file"   },
    { id: 4, label: "old-portfolio",   icon: "/images/folder.png", size: "12.7 MB", type: "folder" },
    { id: 5, label: "todo-someday.txt",icon: "/images/txt.png",    size: "2 KB",    type: "file"   },
];

const TrashApp = () => {
    const [items, setItems] = useState(INITIAL_ITEMS);
    const [selected, setSelected] = useState(null);
    const [emptied, setEmptied] = useState(false);

    const handleEmpty = () => {
        setItems([]);
        setSelected(null);
        setEmptied(true);
    };

    const handleDelete = (id) => {
        setItems(prev => prev.filter(i => i.id !== id));
        setSelected(null);
    };

    return (
        <div style={{ fontFamily: "'Georama', sans-serif", width: "560px" }}>

            {/* Window Header */}
            <div id="window-header">
                <WindowControls target="trash" />
                <span style={{
                    flex: 1,
                    textAlign: "center",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#6b7280",
                }}>
                    Trash
                </span>
                {/* Empty Trash Button */}
                <button
                    onClick={handleEmpty}
                    disabled={items.length === 0}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all"
                    style={{
                        background: items.length === 0 ? "transparent" : "#fee2e2",
                        color: items.length === 0 ? "#d1d5db" : "#ef4444",
                        cursor: items.length === 0 ? "default" : "pointer",
                        border: "none",
                    }}
                >
                    <Trash2 size={12} />
                    Empty Trash
                </button>
            </div>

            {/* Toolbar */}
            <div style={{
                background: "#f3f4f6",
                borderBottom: "1px solid #e5e7eb",
                padding: "6px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
            }}>
                <span style={{ fontSize: "11px", color: "#9ca3af" }}>
                    {items.length === 0
                        ? "Trash is empty"
                        : `${items.length} item${items.length !== 1 ? "s" : ""}`}
                </span>
                {selected && (
                    <button
                        onClick={() => handleDelete(selected)}
                        className="text-xs text-red-400 hover:text-red-600 transition-colors"
                    >
                        Delete immediately
                    </button>
                )}
            </div>

            {/* Content */}
            <div style={{ background: "#ffffff", height: "360px", overflowY: "auto" }}>
                {items.length === 0 ? (
                    <div style={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "12px",
                        color: "#d1d5db",
                        userSelect: "none",
                    }}>
                        <span style={{ fontSize: "52px" }}>🗑️</span>
                        <p style={{ fontSize: "14px", fontWeight: 500 }}>
                            {emptied ? "Trash emptied" : "Trash is empty"}
                        </p>
                        <p style={{ fontSize: "12px", color: "#e5e7eb" }}>
                            Items you delete will appear here
                        </p>
                    </div>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                        <thead>
                            <tr style={{
                                borderBottom: "1px solid #f3f4f6",
                                background: "#fafafa",
                            }}>
                                {["Name", "Size", "Kind"].map(h => (
                                    <th key={h} style={{
                                        padding: "6px 16px",
                                        textAlign: "left",
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        color: "#9ca3af",
                                        letterSpacing: "0.05em",
                                    }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr
                                    key={item.id}
                                    onClick={() => setSelected(item.id)}
                                    onDoubleClick={() => handleDelete(item.id)}
                                    style={{
                                        background: selected === item.id ? "#eff6ff" : "transparent",
                                        borderBottom: "1px solid #f9fafb",
                                        cursor: "pointer",
                                        transition: "background 0.1s",
                                    }}
                                >
                                    <td style={{ padding: "8px 16px" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                            <img
                                                src={item.icon}
                                                alt={item.label}
                                                style={{ width: "20px", height: "20px", objectFit: "contain" }}
                                            />
                                            <span style={{
                                                fontWeight: 500,
                                                color: selected === item.id ? "#1d4ed8" : "#374151",
                                            }}>
                                                {item.label}
                                            </span>
                                        </div>
                                    </td>
                                    <td style={{ padding: "8px 16px", color: "#9ca3af" }}>
                                        {item.size}
                                    </td>
                                    <td style={{ padding: "8px 16px", color: "#9ca3af", textTransform: "capitalize" }}>
                                        {item.type}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Status Bar */}
            <div style={{
                background: "#f9fafb",
                borderTop: "1px solid #e5e7eb",
                padding: "5px 16px",
                fontSize: "11px",
                color: "#9ca3af",
                display: "flex",
                justifyContent: "space-between",
            }}>
                <span>
                    {items.reduce((acc, i) => acc, 0) === 0
                        ? "No items"
                        : `${items.length} item${items.length !== 1 ? "s" : ""} in Trash`}
                </span>
                {selected && (
                    <span style={{ color: "#6b7280" }}>
                        {items.find(i => i.id === selected)?.label}
                    </span>
                )}
            </div>
        </div>
    );
};

const TrashWindow = WindowWrapper(TrashApp, "trash");
export default TrashWindow;
