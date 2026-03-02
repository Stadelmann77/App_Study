import { T } from "../theme";

// ─── RICH TEXT (Markdown-like renderer) ─────────────────────
export function RichText({ text, color }) {
    if (!text) return null;
    const lines = text.split("\n");
    return (
        <div style={{ fontSize: 14, color: "#CCCCDD", lineHeight: 1.8 }}>
            {lines.map((line, i) => {
                if (line.startsWith("```")) return null;
                if (line.match(/^\|.*\|$/)) {
                    const cells = line.split("|").filter(Boolean).map(c => c.trim());
                    if (cells.every(c => /^[-:]+$/.test(c))) return null;
                    const isHeader = i < lines.length - 1 && lines[i + 1]?.match(/^\|[-|: ]+\|$/);
                    return (
                        <div key={i} style={{ display: "grid", gridTemplateColumns: `repeat(${cells.length}, 1fr)`, gap: 1, marginBottom: 2, fontSize: 12 }}>
                            {cells.map((c, j) => (
                                <div key={j} style={{ padding: "4px 8px", background: isHeader ? color + "22" : T.bgPanel, fontWeight: isHeader ? "bold" : "normal", borderRadius: 3 }}>
                                    {c.replace(/\*\*/g, "")}
                                </div>
                            ))}
                        </div>
                    );
                }
                const rendered = line
                    .replace(/\*\*(.*?)\*\*/g, `<b style="color:${T.text}">$1</b>`)
                    .replace(/`([^`]+)`/g, `<code style="background:${T.bgPanel};padding:1px 5px;border-radius:3px;font-size:12px;color:#A8E8A8">$1</code>`)
                    .replace(/^(→|•|✅|❌|Ex:)/g, `<span style="color:${color || T.accent}">$1</span>`);
                if (line.trim() === "") return <div key={i} style={{ height: 8 }} />;
                return <div key={i} dangerouslySetInnerHTML={{ __html: rendered }} />;
            })}
        </div>
    );
}

// ─── CODE BLOCK ─────────────────────────────────────────────
export function CodeBlock({ code, color, title }) {
    if (!code) return null;
    const clean = code.replace(/^```java\n?/, "").replace(/\n?```$/, "");
    return (
        <div style={{ background: "#06060F", borderRadius: T.radius, border: `1px solid ${color || "#333"}33`, overflow: "hidden", margin: "10px 0" }}>
            {title && (
                <div style={{ background: "#0A0A14", padding: "6px 14px", fontSize: 11, color: T.textDim, borderBottom: `1px solid ${color || "#333"}22`, display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ color: T.redLight, fontSize: 8 }}>●</span><span style={{ color: T.yellow, fontSize: 8 }}>●</span><span style={{ color: T.greenLight, fontSize: 8 }}>●</span>
                    <span style={{ marginLeft: 4 }}>{title}</span>
                </div>
            )}
            <pre style={{ margin: 0, padding: "12px 16px", fontFamily: T.mono, fontSize: 12.5, color: "#A8D8A8", lineHeight: 1.7, overflowX: "auto", whiteSpace: "pre" }}>{clean}</pre>
        </div>
    );
}
