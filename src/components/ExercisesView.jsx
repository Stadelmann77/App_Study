import { useState } from "react";
import { T } from "../theme";
import { CodeBlock } from "./RichText";

// ─── KEYWORD MATCHING HELPERS ─────────────────────────────
const normalizeText = (str) =>
    (str || "")
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove accents
        .replace(/[^a-z0-9\s]/g, " ") // keep only alphanumerics
        .replace(/\s+/g, " ")
        .trim();

const checkKeywords = (userAnswer, keywords) => {
    const normalized = normalizeText(userAnswer);
    const found = [];
    const missed = [];

    keywords.forEach(kw => {
        const normalizedKw = normalizeText(kw);
        // Check if keyword (which may be multi-word) appears in the answer
        if (normalized.includes(normalizedKw)) {
            found.push(kw);
        } else {
            // Also check individual words of multi-word keywords
            const kwWords = normalizedKw.split(" ").filter(w => w.length > 2);
            const matchedWords = kwWords.filter(w => normalized.includes(w));
            if (kwWords.length > 0 && matchedWords.length / kwWords.length >= 0.5) {
                found.push(kw);
            } else {
                missed.push(kw);
            }
        }
    });

    const pct = keywords.length > 0 ? Math.round((found.length / keywords.length) * 100) : 0;
    return { found, missed, pct };
};

// Fallback: extract keywords from "code" (solution) field if no keywords array
const extractKeywordsFromCode = (code) => {
    if (!code) return [];
    const words = normalizeText(code).split(" ");
    const stopWords = new Set(["de", "do", "da", "dos", "das", "e", "o", "a", "os", "as", "um", "uma", "para", "por", "com", "em", "no", "na", "nos", "nas", "que", "se", "ao", "ou", "ser", "ter", "como", "mais", "sua", "seu", "isso", "esta", "este", "nao", "tem", "pode", "deve", "cada", "entre", "sobre", "ela", "ele", "pelo", "pela", "ate", "foi", "sao"]);
    const meaningful = words.filter(w => w.length > 3 && !stopWords.has(w));
    // Get unique keywords (top 8)
    return [...new Set(meaningful)].slice(0, 8);
};

export function ExercisesView({ exercises, color }) {
    const [openIdx, setOpenIdx] = useState(null);
    const [showHint, setShowHint] = useState({});
    const [showCode, setShowCode] = useState({});

    // Gamification & Interaction State
    const [userAnswers, setUserAnswers] = useState({});
    const [feedback, setFeedback] = useState({}); // { [idx]: { status, pct, found, missed } | null }
    const [points, setPoints] = useState(0);

    if (!exercises || exercises.length === 0) return <div style={{ color: T.textDim, padding: 20 }}>Nenhum exercício neste módulo.</div>;

    const handleCheckAnswer = (idx, exercise) => {
        const userAnswer = (userAnswers[idx] || "").trim();
        if (userAnswer.length < 3) return; // too short

        // Get keywords from exercise or fallback from code
        const keywords = exercise.keywords && exercise.keywords.length > 0
            ? exercise.keywords
            : extractKeywordsFromCode(exercise.code);

        const result = checkKeywords(userAnswer, keywords);

        let status;
        let pointsEarned = 0;
        if (result.pct >= 70) {
            status = "correct";
            pointsEarned = 10;
        } else if (result.pct >= 40) {
            status = "partial";
            pointsEarned = 5;
        } else {
            status = "incorrect";
        }

        // Only award points if not already answered correctly
        if (!feedback[idx] || feedback[idx].status !== "correct") {
            setPoints(p => p + pointsEarned);
        }

        setFeedback(p => ({ ...p, [idx]: { status, ...result } }));
    };

    const getStatusColor = (status) => {
        if (status === "correct") return T.green || "#22C55E";
        if (status === "partial") return T.yellow || "#EAB308";
        return T.red || "#EF4444";
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "flex-end", padding: "0 10px", marginBottom: 10 }}>
                <div style={{ background: `${T.yellow}22`, color: T.yellow, padding: "8px 16px", borderRadius: T.radiusPill, fontWeight: "bold", fontSize: 14, border: `1px solid ${T.yellow}44`, display: "flex", alignItems: "center", gap: 6 }}>
                    🏆 <span style={{ color: T.text }}>Pontos:</span> {points}
                </div>
            </div>
            {exercises.map((ex, i) => {
                const fb = feedback[i];
                const borderColor = fb ? getStatusColor(fb.status) : color;

                return (
                    <div key={i} style={{ background: T.bgPanel, borderRadius: T.radius, border: `1px solid ${borderColor}33`, overflow: "hidden" }}>
                        <div onClick={() => setOpenIdx(openIdx === i ? null : i)} style={{ padding: "14px 18px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <span style={{ fontSize: 16 }}>🧩</span>
                                <div>
                                    <div style={{ fontWeight: "bold", color: T.text, fontSize: 14 }}>{ex.title}</div>
                                    <span style={{ fontSize: 11, color }}>{ex.difficulty}</span>
                                </div>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                {fb && <span style={{ fontSize: 11, fontWeight: "bold", color: getStatusColor(fb.status) }}>{fb.pct}%</span>}
                                <span style={{ color: T.textDim, fontSize: 16 }}>{openIdx === i ? "▲" : "▼"}</span>
                            </div>
                        </div>
                        {openIdx === i && (
                            <div style={{ padding: "0 18px 16px", borderTop: `1px solid ${color}22` }}>
                                <p style={{ fontSize: 13, color: "#BBBBCC", lineHeight: 1.7, whiteSpace: "pre-line", marginTop: 12 }}>{ex.desc}</p>

                                {/* Interactive Input */}
                                <div style={{ marginTop: 16 }}>
                                    <div style={{ fontSize: 12, fontWeight: "bold", color: T.textDim, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Sua Resposta:</div>
                                    <textarea
                                        value={userAnswers[i] || ""}
                                        onChange={(e) => {
                                            setUserAnswers(p => ({ ...p, [i]: e.target.value }));
                                            if (feedback[i]) setFeedback(p => ({ ...p, [i]: null }));
                                        }}
                                        placeholder="Escreva sua resposta aqui..."
                                        style={{ width: "100%", height: 140, background: "#05050A", color: "#A8D8A8", fontFamily: "'Inter', sans-serif", fontSize: 13, padding: 12, borderRadius: T.radius, border: `1px solid ${fb ? getStatusColor(fb.status) + "66" : T.borderLight}`, outline: "none", resize: "vertical", lineHeight: 1.6 }}
                                    />
                                </div>

                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, flexWrap: "wrap", gap: 10 }}>
                                    <div style={{ display: "flex", gap: 8 }}>
                                        {ex.hint && (
                                            <button onClick={() => setShowHint(p => ({ ...p, [i]: !p[i] }))}
                                                style={{ padding: "6px 14px", background: "#1A1A2E", color: T.yellow, border: `1px solid ${T.yellow}44`, borderRadius: T.radiusSm, cursor: "pointer", fontSize: 12 }}>
                                                {showHint[i] ? "🙈 Esconder Dica" : "💡 Ver Dica"}
                                            </button>
                                        )}
                                        <button onClick={() => setShowCode(p => ({ ...p, [i]: !p[i] }))}
                                            style={{ padding: "6px 14px", background: "#1A1A2E", color: T.greenLight, border: `1px solid ${T.greenLight}44`, borderRadius: T.radiusSm, cursor: "pointer", fontSize: 12 }}>
                                            {showCode[i] ? "🙈 Esconder Solução" : "✅ Ver Solução"}
                                        </button>
                                    </div>

                                    <button onClick={() => handleCheckAnswer(i, ex)}
                                        style={{ padding: "8px 18px", background: fb?.status === "correct" ? (T.green || "#22C55E") : color, color: "white", border: "none", borderRadius: T.radiusSm, cursor: fb?.status === "correct" ? "default" : "pointer", fontSize: 13, fontWeight: "bold", display: "flex", alignItems: "center", gap: 6, opacity: fb?.status === "correct" ? 0.8 : 1 }}>
                                        {fb?.status === "correct" ? "✓ Aprovado (+10 pts)" : fb?.status === "partial" ? "🔄 Verificar Novamente" : "Verificar Resposta"}
                                    </button>
                                </div>

                                {/* KEYWORD-BASED FEEDBACK */}
                                {fb && (
                                    <div style={{ marginTop: 16 }}>
                                        {/* Progress Bar */}
                                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                                            <div style={{ flex: 1, height: 8, background: "#1A1A2E", borderRadius: 4, overflow: "hidden" }}>
                                                <div style={{ width: `${fb.pct}%`, height: "100%", background: getStatusColor(fb.status), borderRadius: 4, transition: "width 0.5s ease" }} />
                                            </div>
                                            <span style={{ fontSize: 14, fontWeight: "bold", color: getStatusColor(fb.status), minWidth: 45 }}>{fb.pct}%</span>
                                        </div>

                                        {/* Status Message */}
                                        <div style={{
                                            padding: "10px 14px", borderRadius: T.radiusSm, fontSize: 13, display: "flex", alignItems: "center", gap: 8,
                                            background: fb.status === "correct" ? `${T.green || "#22C55E"}15` : fb.status === "partial" ? `${T.yellow || "#EAB308"}15` : `${T.red || "#EF4444"}15`,
                                            border: `1px solid ${getStatusColor(fb.status)}44`,
                                            color: getStatusColor(fb.status)
                                        }}>
                                            <span>{fb.status === "correct" ? "✅" : fb.status === "partial" ? "⚠️" : "❌"}</span>
                                            {fb.status === "correct" && `Excelente! Você mencionou ${fb.found.length} de ${fb.found.length + fb.missed.length} conceitos-chave.`}
                                            {fb.status === "partial" && `Bom começo! Você mencionou ${fb.found.length} de ${fb.found.length + fb.missed.length} conceitos-chave. Tente incluir mais termos.`}
                                            {fb.status === "incorrect" && `Você mencionou apenas ${fb.found.length} de ${fb.found.length + fb.missed.length} conceitos-chave. Revise a teoria e tente novamente.`}
                                        </div>

                                        {/* Keywords Detail */}
                                        <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
                                            {fb.found.map((kw, ki) => (
                                                <span key={`f-${ki}`} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: `${T.green || "#22C55E"}22`, color: T.green || "#22C55E", border: `1px solid ${T.green || "#22C55E"}44` }}>
                                                    ✓ {kw}
                                                </span>
                                            ))}
                                            {fb.missed.map((kw, ki) => (
                                                <span key={`m-${ki}`} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: `${T.red || "#EF4444"}11`, color: `${T.red || "#EF4444"}88`, border: `1px solid ${T.red || "#EF4444"}22` }}>
                                                    ✗ {kw}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {showHint[i] && <div style={{ marginTop: 10, background: `${T.yellow}11`, border: `1px solid ${T.yellow}33`, borderRadius: 8, padding: "8px 14px", fontSize: 13, color: T.yellow }}>💡 {ex.hint}</div>}
                                {showCode[i] && <div style={{ marginTop: 16 }}><CodeBlock code={ex.code} color={color} title="Solução Esperada" /></div>}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
