import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls.jsx";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

const CONTACT_ITEMS = [
    {
        id: "discord",
        label: "Discord",
        value: "devtim16",
        display: "devtim16",
        copyable: true,
        href: null,
        bg: "#5865F2",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
        ),
    },
    {
        id: "github",
        label: "GitHub",
        value: "https://github.com/bennefeldtim",
        display: "bennefeldtim",
        copyable: false,
        href: "https://github.com/bennefeldtim",
        bg: "#1a1a1a",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
        ),
    },
];

const CopyButton = ({ value }) => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <button
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
            title="Kopieren"
        >
            {copied
                ? <Check size={14} className="text-green-500" />
                : <Copy size={14} />
            }
        </button>
    );
};

const Contact = () => (
    <div style={{ fontFamily: "'Georama', sans-serif", width: "360px" }}>

        {/* Window Header */}
        <div
            id="window-header"
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 16px",
                borderRadius: "12px 12px 0 0",
                background: "#f9fafb",
                borderBottom: "1px solid #e5e7eb",
                userSelect: "none",
            }}
        >
            <WindowControls target="contact" />
            <span style={{ fontSize: "13px", fontWeight: 700, color: "#6b7280", flex: 1, textAlign: "center" }}>
                Contact
            </span>
            <div style={{ width: 56 }} />
        </div>

        {/* Body */}
        <div style={{ padding: "28px 24px", background: "#ffffff" }}>

            {/* Greeting */}
            <div style={{ marginBottom: "24px" }}>
                <p style={{
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#9ca3af",
                    fontFamily: "'Roboto Mono', monospace",
                    marginBottom: "6px",
                }}>
                    Get in touch
                </p>
                <h3 style={{ fontSize: "20px", fontWeight: 600, color: "#111827", margin: 0 }}>
                    Let's build something
                </h3>
            </div>

            {/* Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {CONTACT_ITEMS.map((item) => (
                    <div
                        key={item.id}
                        className="hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-md transition-all duration-300"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                            padding: "14px",
                            borderRadius: "12px",
                            border: "1px solid #f3f4f6",
                            background: "#ffffff",
                            transformOrigin: "center",
                        }}
                    >
                        <div style={{
                            width: "44px",
                            height: "44px",
                            borderRadius: "12px",
                            background: item.bg,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                        }}>
                            {item.icon}
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{
                                fontSize: "10px",
                                color: "#9ca3af",
                                fontFamily: "'Roboto Mono', monospace",
                                marginBottom: "2px",
                            }}>
                                {item.label}
                            </p>
                            {item.href ? (
                                <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        fontSize: "14px",
                                        fontWeight: 600,
                                        color: "#111827",
                                        textDecoration: "none",
                                        display: "block",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap",
                                    }}
                                    onMouseOver={e => e.target.style.textDecoration = "underline"}
                                    onMouseOut={e => e.target.style.textDecoration = "none"}
                                >
                                    {item.display}
                                </a>
                            ) : (
                                <p style={{
                                    fontSize: "14px",
                                    fontWeight: 600,
                                    color: "#111827",
                                    fontFamily: "'Roboto Mono', monospace",
                                    margin: 0,
                                }}>
                                    {item.display}
                                </p>
                            )}
                        </div>

                        {item.copyable && <CopyButton value={item.value} />}
                        {item.href && (
                            <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-md hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                                    <polyline points="15 3 21 3 21 9"/>
                                    <line x1="10" y1="14" x2="21" y2="3"/>
                                </svg>
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const ContactWindow = WindowWrapper(Contact, "contact");
export default ContactWindow;
