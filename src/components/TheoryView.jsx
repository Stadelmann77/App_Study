import { T } from "../theme";
import { RichText, CodeBlock } from "./RichText";
import { StepGuide } from "./StepGuide";

export function TheoryView({ mod, theory, steps, DiagComponent, extraDiagrams }) {
    if (!theory) return <div style={{ color: "#666", padding: 30 }}>Conteúdo em breve...</div>;
    return (
        <div>
            {theory.sections.map((s, i) => (
                <div key={i} style={{ marginBottom: 28 }}>
                    <h3 style={{ fontSize: 16, color: mod.color, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ width: 24, height: 24, borderRadius: "50%", background: mod.color + "22", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: mod.color, fontWeight: "bold" }}>{i + 1}</span>
                        {s.title}
                    </h3>
                    {s.content.includes("```") ? (
                        <div>
                            {s.content.split(/(```java[\s\S]*?```)/g).map((part, j) =>
                                part.startsWith("```") ? <CodeBlock key={j} code={part} color={mod.color} title="Java" /> : <RichText key={j} text={part} color={mod.color} />
                            )}
                        </div>
                    ) : <RichText text={s.content} color={mod.color} />}
                    {s.highlight && (
                        <div style={{ marginTop: 10, background: mod.color + "11", border: `1px solid ${mod.color}33`, borderRadius: 8, padding: "10px 14px", fontSize: 13, color: mod.color, lineHeight: 1.6 }}>
                            💡 {s.highlight}
                        </div>
                    )}
                </div>
            ))}
            {DiagComponent && (
                <div style={{ marginTop: 20, marginBottom: 20 }}>
                    <h3 style={{ fontSize: 15, color: "#888", marginBottom: 10 }}>📊 Diagrama UML</h3>
                    <DiagComponent />
                </div>
            )}
            {extraDiagrams && extraDiagrams.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
                    <h3 style={{ fontSize: 15, color: "#888" }}>📊 Diagramas UML</h3>
                    {extraDiagrams.map((D, i) => <D key={i} />)}
                </div>
            )}
            {steps && (
                <div style={{ marginTop: 24 }}>
                    <h3 style={{ fontSize: 15, color: "#888", marginBottom: 12 }}>🚶 Guia Passo a Passo</h3>
                    <StepGuide steps={steps} color={mod.color} />
                </div>
            )}
            {theory.links && theory.links.length > 0 && (
                <div style={{ marginTop: 24, paddingTop: 16, borderTop: `1px solid ${T.borderLight}` }}>
                    <div style={{ fontSize: 12, color: T.textDim, marginBottom: 8 }}>🔗 SABER +</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {theory.links.map((l, i) => (
                            <a key={i} href={l.url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: mod.color, textDecoration: "none", padding: "4px 12px", borderRadius: T.radiusPill, border: `1px solid ${mod.color}44`, background: mod.color + "11" }}>
                                {l.label} ↗
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
