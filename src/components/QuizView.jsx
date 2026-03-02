import { useState } from "react";
import { T } from "../theme";

export function QuizView({ questions, color }) {
    const [idx, setIdx] = useState(0);
    const [selected, setSelected] = useState(null);
    const [answered, setAnswered] = useState({});
    const q = questions[idx];
    if (!q) return <div style={{ color: T.textDim, padding: 20 }}>Nenhuma questão disponível.</div>;

    const handleAnswer = (i) => {
        if (answered[idx] !== undefined) return;
        setSelected(i);
        setAnswered(p => ({ ...p, [idx]: i }));
    };

    const score = Object.entries(answered).filter(([k, v]) => questions[k]?.correct === v).length;
    const total = questions.length;
    const allDone = Object.keys(answered).length === total;

    return (
        <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ flex: 1, height: 6, background: "#1A1A2E", borderRadius: 3 }}>
                    <div style={{ width: `${(Object.keys(answered).length / total) * 100}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.3s" }} />
                </div>
                <span style={{ fontSize: 12, color: "#888" }}>{Object.keys(answered).length}/{total}</span>
            </div>
            <div style={{ background: T.bgPanel, borderRadius: T.radiusLg, border: `1px solid ${color}33`, padding: 20, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                    <span style={{ fontSize: 11, color, padding: "2px 10px", borderRadius: T.radiusPill, border: `1px solid ${color}44`, background: color + "15" }}>
                        {q.difficulty || "médio"} {q.source ? `· ${q.source}` : ""}
                    </span>
                    <span style={{ fontSize: 12, color: "#666" }}>Questão {idx + 1}/{total}</span>
                </div>
                <p style={{ fontSize: 14, color: T.text, lineHeight: 1.6, marginBottom: 16, whiteSpace: "pre-line" }}>{q.q}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {q.opts.map((opt, i) => {
                        const wasAnswered = answered[idx] !== undefined;
                        const isCorrect = i === q.correct;
                        const isSelected = wasAnswered && answered[idx] === i;
                        let bg = "#1A1A2E", border = "#2A2A4A", textColor = "#CCCCDD";
                        if (wasAnswered) {
                            if (isCorrect) { bg = "#05966922"; border = T.green; textColor = T.greenLight; }
                            else if (isSelected) { bg = "#DC262622"; border = T.red; textColor = "#FCA5A5"; }
                        }
                        return (
                            <button key={i} onClick={() => handleAnswer(i)}
                                style={{ padding: "10px 16px", background: bg, border: `1px solid ${border}`, borderRadius: 8, cursor: wasAnswered ? "default" : "pointer", textAlign: "left", color: textColor, fontSize: 13, lineHeight: 1.5, transition: "all 0.2s", display: "flex", gap: 10, alignItems: "flex-start" }}>
                                <span style={{ fontWeight: "bold", color: wasAnswered && isCorrect ? T.greenLight : color, flexShrink: 0 }}>
                                    {String.fromCharCode(65 + i)})
                                </span>
                                <span>{opt}</span>
                                {wasAnswered && isCorrect && <span style={{ marginLeft: "auto", flexShrink: 0 }}>✅</span>}
                                {wasAnswered && isSelected && !isCorrect && <span style={{ marginLeft: "auto", flexShrink: 0 }}>❌</span>}
                            </button>
                        );
                    })}
                </div>
                {answered[idx] !== undefined && q.exp && (
                    <div style={{ marginTop: 14, background: "#0A0A14", borderRadius: 8, padding: "12px 16px", fontSize: 13, color: "#BBBBCC", lineHeight: 1.6, borderLeft: `3px solid ${answered[idx] === q.correct ? T.green : T.red}` }}>
                        <strong style={{ color: answered[idx] === q.correct ? T.greenLight : "#FCA5A5" }}>
                            {answered[idx] === q.correct ? "✅ Correto!" : "❌ Incorreto."}
                        </strong>
                        <span style={{ marginLeft: 8 }}>{q.exp}</span>
                    </div>
                )}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <button onClick={() => { setIdx(p => Math.max(0, p - 1)); setSelected(null); }} disabled={idx === 0}
                    style={{ padding: "8px 18px", background: idx === 0 ? "#111" : T.borderLight, color: idx === 0 ? "#333" : T.text, border: "none", borderRadius: 8, cursor: idx === 0 ? "not-allowed" : "pointer", fontSize: 12, fontWeight: "bold" }}>
                    ← Anterior
                </button>
                {allDone && <span style={{ fontSize: 14, fontWeight: "bold", color: score / total >= 0.7 ? T.greenLight : T.yellow }}>🏆 {score}/{total} ({Math.round(score / total * 100)}%)</span>}
                <button onClick={() => { setIdx(p => Math.min(total - 1, p + 1)); setSelected(null); }} disabled={idx === total - 1}
                    style={{ padding: "8px 18px", background: idx === total - 1 ? "#111" : color, color: "white", border: "none", borderRadius: 8, cursor: idx === total - 1 ? "not-allowed" : "pointer", fontSize: 12, fontWeight: "bold" }}>
                    Próximo →
                </button>
            </div>
        </div>
    );
}
