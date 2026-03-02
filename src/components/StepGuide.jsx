import { useState } from "react";
import { T } from "../theme";
import { CodeBlock } from "./RichText";

export function StepGuide({ steps, color }) {
    const [idx, setIdx] = useState(0);
    const s = steps[idx];
    return (
        <div style={{ background: T.bgPanel, borderRadius: T.radiusLg, border: `1px solid ${color}33`, overflow: "hidden" }}>
            <div style={{ display: "flex", overflowX: "auto", background: T.bgDeep, padding: "10px 14px", gap: 0, borderBottom: `1px solid ${color}22` }}>
                {steps.map((st, i) => (
                    <div key={i} onClick={() => setIdx(i)} style={{ display: "flex", alignItems: "center", cursor: "pointer", flexShrink: 0 }}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                            <div style={{ width: 28, height: 28, borderRadius: "50%", background: i === idx ? color : i < idx ? color + "55" : T.borderLight, border: `2px solid ${i <= idx ? color : T.borderLight}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: "bold", color: i <= idx ? "white" : T.textDim, transition: "all 0.3s" }}>
                                {i < idx ? "✓" : i + 1}
                            </div>
                            <div style={{ fontSize: 9, color: i === idx ? color : T.textDim, maxWidth: 70, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{st.title}</div>
                        </div>
                        {i < steps.length - 1 && <div style={{ width: 30, height: 2, background: i < idx ? color : T.borderLight, marginBottom: 14, flexShrink: 0 }} />}
                    </div>
                ))}
            </div>
            <div style={{ padding: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <div style={{ width: 26, height: 26, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: "bold", color: "white" }}>{idx + 1}</div>
                    <div style={{ fontSize: 15, fontWeight: "bold", color: T.text }}>{s.title}</div>
                </div>
                <div style={{ fontSize: 13, color: "#BBBBCC", lineHeight: 1.7, marginBottom: 12, whiteSpace: "pre-line" }}>{s.explain}</div>
                {s.code && <CodeBlock code={s.code} color={color} title={`Passo ${idx + 1}`} />}
                {s.note && <div style={{ marginTop: 10, background: `${color}11`, border: `1px solid ${color}33`, borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#CCCCDD" }}>💡 <strong style={{ color }}>{s.note}</strong></div>}
                {s.output && <div style={{ marginTop: 8, background: "#0A0A06", border: "1px solid #2A3A1A", borderRadius: 8, padding: "8px 12px", fontFamily: "monospace", fontSize: 12, color: "#86EFAC", lineHeight: 1.7 }}><div style={{ fontSize: 10, color: T.textDimmer, marginBottom: 4 }}>▶ Console:</div>{s.output}</div>}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 18px", borderTop: `1px solid ${color}22` }}>
                <button onClick={() => setIdx(p => Math.max(0, p - 1))} disabled={idx === 0} style={{ padding: "7px 18px", background: idx === 0 ? "#111" : T.borderLight, color: idx === 0 ? "#333" : T.text, border: "none", borderRadius: 7, cursor: idx === 0 ? "not-allowed" : "pointer", fontSize: 12, fontWeight: "bold" }}>← Anterior</button>
                <span style={{ fontSize: 11, color: T.textDim, alignSelf: "center" }}>{idx + 1}/{steps.length}</span>
                <button onClick={() => setIdx(p => Math.min(steps.length - 1, p + 1))} disabled={idx === steps.length - 1} style={{ padding: "7px 18px", background: idx === steps.length - 1 ? "#111" : color, color: "white", border: "none", borderRadius: 7, cursor: idx === steps.length - 1 ? "not-allowed" : "pointer", fontSize: 12, fontWeight: "bold" }}>Próximo →</button>
            </div>
        </div>
    );
}
