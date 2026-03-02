import { useState, useEffect } from "react";
import { T, gradientAccent } from "../theme";
import { QuizView } from "./QuizView";

export function SimulationView({ sim, questions, onBack }) {
    const [started, setStarted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(sim.time * 60);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        if (!started || finished) return;
        const t = setInterval(() => {
            setTimeLeft(p => {
                if (p <= 1) { setFinished(true); clearInterval(t); return 0; }
                return p - 1;
            });
        }, 1000);
        return () => clearInterval(t);
    }, [started, finished]);

    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    const pct = timeLeft / (sim.time * 60);

    if (!started) return (
        <div style={{ textAlign: "center", padding: 40 }}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>{sim.icon}</div>
            <h2 style={{ fontSize: 22, color: T.text, marginBottom: 8 }}>{sim.title}</h2>
            <p style={{ color: "#888", marginBottom: 8 }}>{sim.subtitle}</p>
            <p style={{ color: "#666", fontSize: 13, marginBottom: 24 }}>{questions.length} questões · {sim.time} minutos · Cronômetro regressivo</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                <button onClick={onBack} style={{ padding: "10px 24px", background: T.borderLight, color: "#888", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>← Voltar</button>
                <button onClick={() => setStarted(true)} style={{ padding: "10px 30px", background: gradientAccent, color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: "bold", fontSize: 14 }}>▶ Iniciar Simulado</button>
            </div>
        </div>
    );

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, position: "sticky", top: 48, background: T.bg, padding: "10px 0", zIndex: 10 }}>
                <button onClick={onBack} style={{ padding: "6px 14px", background: T.borderLight, color: "#888", border: "none", borderRadius: T.radiusSm, cursor: "pointer", fontSize: 12 }}>← Sair</button>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 120, height: 6, background: "#1A1A2E", borderRadius: 3 }}>
                        <div style={{ width: `${pct * 100}%`, height: "100%", background: pct > 0.3 ? T.accent : pct > 0.1 ? T.yellow : T.red, borderRadius: 3, transition: "width 1s linear" }} />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: "bold", fontFamily: "monospace", color: pct > 0.3 ? T.text : pct > 0.1 ? T.yellow : T.red }}>
                        ⏱ {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
                    </span>
                </div>
            </div>
            <QuizView questions={questions} color={T.accent} />
        </div>
    );
}
