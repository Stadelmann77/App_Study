import { useState, useEffect } from "react";
import { T, gradientAccent, gradientText } from "./theme";
import { TheoryView } from "./components/TheoryView";
import { QuizView } from "./components/QuizView";
import { ExercisesView } from "./components/ExercisesView";
import { SimulationView } from "./components/SimulationView";
import { POO_DATA } from "./data/poo"; // Built-in data

// ─── LOCAL STORAGE KEY ──────────────────────────────────────
const STORAGE_KEY = "study_platform_custom_disciplines";

export default function App() {
  // STATE: Data Management
  const [disciplines, setDisciplines] = useState([POO_DATA]); // Always load POO
  const [showImportModal, setShowImportModal] = useState(false);
  const [importJson, setImportJson] = useState("");
  const [importError, setImportError] = useState("");

  // STATE: Navigation & Selection
  const [activeDisciplineId, setActiveDisciplineId] = useState(null);
  const [view, setView] = useState("home"); // home, module, simulation

  // STATE: Active Module inside Discipline
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [activeTab, setActiveTab] = useState("theory"); // theory, quiz, exercises
  const [activeSim, setActiveSim] = useState(null);

  // Load custom disciplines from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Merge with built-in POO (ensure POO stays first and isn't duplicated)
          const custom = parsed.filter(d => d.id !== "poo");
          setDisciplines([POO_DATA, ...custom]);
        }
      }
    } catch (e) {
      console.error("Erro ao carregar disciplinas customizadas:", e);
    }
  }, []);

  // Save custom disciplines to localStorage
  const saveCustomDisciplines = (newDisciplines) => {
    const custom = newDisciplines.filter(d => d.id !== "poo");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
    setDisciplines(newDisciplines);
  };

  const handleImport = () => {
    try {
      setImportError("");
      const obj = JSON.parse(importJson);

      // Basic validation
      if (!obj.id || !obj.title || !Array.isArray(obj.modules)) {
        throw new Error("JSON inválido. Deve ter 'id', 'title' e array 'modules'.");
      }

      // Check if already exists
      if (disciplines.some(d => d.id === obj.id)) {
        throw new Error("Já existe uma disciplina importada com este ID.");
      }

      saveCustomDisciplines([...disciplines, obj]);
      setShowImportModal(false);
      setImportJson("");
      alert("Disciplina importada com sucesso!");

    } catch (e) {
      // If it's a syntax error, try to give a better message
      if (e instanceof SyntaxError) {
        setImportError("Erro de sintaxe JSON. Verifique se copiou corretamente.");
      } else {
        setImportError(e.message);
      }
    }
  };

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const handleDeleteDiscipline = (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleteConfirmId(id);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      saveCustomDisciplines(disciplines.filter(d => d.id !== deleteConfirmId));
      if (activeDisciplineId === deleteConfirmId) {
        setActiveDisciplineId(null);
        setView("home");
      }
      setDeleteConfirmId(null);
    }
  };

  // Get current active discipline data
  const dData = disciplines.find(d => d.id === activeDisciplineId);
  const am = dData?.modules?.[activeModIdx];

  // ─── RENDERERS ─────────────────────────────────────────────

  if (view === "simulation" && activeSim) {
    // Collect all questions for the simulation
    const simQuestions = [];
    if (activeSim.qIds && dData.modules) {
      activeSim.qIds.forEach(qid => {
        // Find which module has this question
        for (const mod of dData.modules) {
          if (mod.questions) {
            const q = mod.questions.find(quest => quest.id === qid);
            if (q) {
              simQuestions.push(q);
              break;
            }
          }
        }
      });
    }

    return (
      <div style={{ background: T.bg, minHeight: "100vh", fontFamily: T.font, color: T.text, padding: "20px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <SimulationView
            sim={activeSim}
            questions={simQuestions}
            onBack={() => setView("home")}
          />
        </div>
      </div>
    );
  }

  // ─── HOME VIEW (Discipline Selection) ──────────────────────
  if (view === "home" || !dData) {
    return (
      <div style={{ background: T.bg, minHeight: "100vh", fontFamily: T.font, color: T.text, padding: "40px 20px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
            <div>
              <h1 style={{ fontSize: 32, fontWeight: "800", margin: 0 }}>
                Estudo <span style={gradientText}>Adaptativo</span>
              </h1>
              <p style={{ color: T.textDim, marginTop: 5 }}>Selecione a disciplina ou importe um novo pacote.</p>
            </div>
            <button
              onClick={() => setShowImportModal(true)}
              style={{ background: "#2A2A4A", color: "white", border: "none", padding: "10px 20px", borderRadius: T.radius, cursor: "pointer", fontWeight: "bold", display: "flex", alignItems: "center", gap: 8 }}
            >
              <span>+</span> Importar Disciplina
            </button>
          </div>

          <div className="grid-cards" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {disciplines.map(d => (
              <div key={d.id} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {/* CLICKABLE CARD */}
                <div
                  onClick={() => {
                    setActiveDisciplineId(d.id);
                    setActiveModIdx(0);
                    setActiveTab("theory");
                    setView("module");
                  }}
                  style={{ background: T.bgCard, border: `1px solid ${d.color || T.accent}44`, borderRadius: T.radiusLg, padding: 24, cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", flex: 1 }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 10px 20px ${d.color || T.accent}22`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: 40, marginBottom: 16 }}>{d.icon || "📚"}</div>
                  <h3 style={{ fontSize: 18, margin: "0 0 8px 0", color: d.color || T.accent }}>{d.title}</h3>
                  <div style={{ fontSize: 13, color: T.textDim }}>
                    {d.modules?.length || 0} módulos • {d.simulations?.length || 0} simulados
                  </div>
                </div>
                {/* SEPARATE DELETE BUTTON — outside the card */}
                {d.id !== "poo" && (
                  <button
                    onClick={() => setDeleteConfirmId(d.id)}
                    style={{ background: "#1A1A2E", border: "1px solid #DC262644", color: "#F87171", borderRadius: T.radiusSm, padding: "8px 0", cursor: "pointer", fontSize: 12, fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#DC2626"; e.currentTarget.style.color = "white"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "#1A1A2E"; e.currentTarget.style.color = "#F87171"; }}
                  >🗑️ Excluir Disciplina</button>
                )}
              </div>
            ))}
          </div>

          {/* IMPORT MODAL */}
          {showImportModal && (
            <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 20 }}>
              <div className="modal-content" style={{ background: T.bgCard, width: "100%", maxWidth: 600, borderRadius: T.radiusLg, padding: 30, border: `1px solid ${T.borderLight}`, maxHeight: '90vh', overflowY: 'auto' }}>
                <h2 style={{ margin: "0 0 20px 0", fontSize: 20 }}>Importar Disciplina (JSON)</h2>
                <p style={{ fontSize: 13, color: T.textDim, marginBottom: 20 }}>Selecione o arquivo JSON gerado pela IA para a nova disciplina.</p>

                <div style={{ background: "#05050A", padding: 20, borderRadius: T.radius, border: `1px solid ${T.borderLight}`, marginBottom: 20 }}>
                  <input
                    type="file"
                    accept=".json"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (event) => setImportJson(event.target.result);
                      reader.onerror = () => setImportError("Erro ao ler o arquivo selecionado.");
                      reader.readAsText(file);
                    }}
                    style={{ color: "#A8D8A8", fontFamily: "monospace", fontSize: 14, width: '100%' }}
                  />
                  {importJson && !importError && <div style={{ marginTop: 15, fontSize: 12, color: T.greenLight }}>✓ Arquivo carregado pronto para importar</div>}
                </div>

                {importError && <div style={{ color: T.redLight, fontSize: 13, marginTop: 10, padding: 10, background: T.red + "22", borderRadius: T.radiusSm }}>{importError}</div>}

                <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 20 }}>
                  <button onClick={() => { setShowImportModal(false); setImportJson(""); setImportError(""); }} style={{ padding: "10px 20px", background: "transparent", border: `1px solid ${T.borderLight}`, color: T.text, borderRadius: T.radiusSm, cursor: "pointer" }}>Cancelar</button>
                  <button onClick={handleImport} disabled={!importJson} style={{ padding: "10px 20px", background: importJson ? T.green : "#444", border: "none", color: "white", borderRadius: T.radiusSm, cursor: importJson ? "pointer" : "not-allowed", fontWeight: "bold", opacity: importJson ? 1 : 0.5 }}>Importar</button>
                </div>
              </div>
            </div>
          )}

          {/* DELETE CONFIRMATION MODAL */}
          {deleteConfirmId && (
            <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: 20 }}>
              <div style={{ background: T.bgCard, borderRadius: T.radiusLg, padding: 30, border: "1px solid #DC262644", maxWidth: 400, textAlign: "center" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>🗑️</div>
                <h3 style={{ margin: "0 0 12px 0", fontSize: 18 }}>Remover Disciplina?</h3>
                <p style={{ color: T.textDim, fontSize: 13, marginBottom: 24 }}>Esta ação irá remover a disciplina importada do armazenamento local.</p>
                <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                  <button onClick={() => setDeleteConfirmId(null)} style={{ padding: "10px 24px", background: "transparent", border: `1px solid ${T.borderLight}`, color: T.text, borderRadius: T.radiusSm, cursor: "pointer", fontSize: 13 }}>Cancelar</button>
                  <button onClick={confirmDelete} style={{ padding: "10px 24px", background: "#DC2626", border: "none", color: "white", borderRadius: T.radiusSm, cursor: "pointer", fontWeight: "bold", fontSize: 13 }}>Remover</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    );
  }

  // ─── MODULE STUDY VIEW ─────────────────────────────────────
  return (
    <div className="app-container" style={{ background: T.bg, fontFamily: T.font, color: T.text }}>

      {/* SIDEBAR */}
      <div className="sidebar">
        <div style={{ padding: "20px 24px" }}>
          <button
            onClick={() => setView("home")}
            style={{ background: "transparent", border: "none", color: T.textDim, cursor: "pointer", padding: 0, fontSize: 13, marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}
          >
            ← Voltar para Disciplinas
          </button>
          <div style={{ fontSize: 28, marginBottom: 4 }}>{dData.icon}</div>
          <h2 style={{ fontSize: 18, fontWeight: "bold", margin: 0, color: dData.color || T.accent }}>{dData.title}</h2>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "0 12px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 11, fontWeight: "bold", color: T.textDim, padding: "12px 12px 4px", textTransform: "uppercase", letterSpacing: 1 }}>Módulos</div>
          {dData.modules?.map((m, i) => (
            <button key={m.id} onClick={() => { setActiveModIdx(i); setActiveTab("theory"); }}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", border: "none", background: activeModIdx === i ? (m.color || dData.color) + "15" : "transparent", borderRadius: T.radius, cursor: "pointer", textAlign: "left", transition: "all 0.2s" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: activeModIdx === i ? m.color || dData.color : T.bgDeep, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{m.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "600", color: activeModIdx === i ? m.color || dData.color : T.text, fontSize: 13 }}>{m.title}</div>
                <div style={{ fontSize: 11, color: T.textDim }}>Semana {m.week}</div>
              </div>
            </button>
          ))}

          {dData.simulations && dData.simulations.length > 0 && (
            <>
              <div style={{ fontSize: 11, fontWeight: "bold", color: T.textDim, padding: "24px 12px 4px", textTransform: "uppercase", letterSpacing: 1 }}>Simulados</div>
              {dData.simulations.map((sim, i) => (
                <button key={sim.id} onClick={() => { setActiveSim(sim); setView("simulation"); }}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", border: `1px solid ${T.borderLight}`, background: T.bgDeep, borderRadius: T.radius, cursor: "pointer", textAlign: "left", marginBottom: 8, transition: "border-color 0.2s" }}>
                  <div style={{ fontSize: 20, flexShrink: 0 }}>{sim.icon}</div>
                  <div>
                    <div style={{ fontWeight: "600", color: T.textDim, fontSize: 12 }}>{sim.title}</div>
                    <div style={{ fontSize: 10, color: T.textDimmer }}>{sim.time} min</div>
                  </div>
                </button>
              ))}
            </>
          )}
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="main-content">

        {/* Module Header */}
        <div style={{ marginBottom: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: (am.color || dData.color) + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, border: `1px solid ${(am.color || dData.color)}55` }}>
              {am.icon}
            </div>
            <div>
              <div style={{ fontSize: 13, color: am.color || dData.color, fontWeight: "bold", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Módulo {activeModIdx + 1}</div>
              <h1 style={{ fontSize: 28, margin: 0, fontWeight: "800" }}>{am.title}</h1>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 8, borderBottom: `1px solid ${T.borderLight}`, paddingBottom: 16 }}>
            {["theory", "quiz", "exercises"].map(t => {
              if (t === "quiz" && (!am.questions || am.questions.length === 0)) return null;
              if (t === "exercises" && (!am.exercises || am.exercises.length === 0)) return null;

              const labels = { theory: "📖 Teoria", quiz: "🎯 Quiz", exercises: "🧩 Exercícios" };
              const isActive = activeTab === t;
              return (
                <button key={t} onClick={() => setActiveTab(t)}
                  style={{ padding: "8px 20px", background: isActive ? am.color || dData.color : "transparent", color: isActive ? "white" : T.textDim, border: "none", borderRadius: T.radiusPill, fontWeight: "bold", fontSize: 14, cursor: "pointer", transition: "all 0.2s" }}>
                  {labels[t]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div style={{ paddingBottom: 60 }}>
          {activeTab === "theory" && <TheoryView mod={am} theory={am.theory} steps={am.steps} DiagComponent={am.Diagram} extraDiagrams={am.extraDiagrams} />}
          {activeTab === "quiz" && <QuizView questions={am.questions} color={am.color || dData.color} />}
          {activeTab === "exercises" && <ExercisesView exercises={am.exercises} color={am.color || dData.color} />}
        </div>
      </div>
    </div>
  );
}
