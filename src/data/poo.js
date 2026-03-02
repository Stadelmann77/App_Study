import { POO_MODULES, POO_DIAGRAMS, POO_EXTRA_DIAGRAMS, POO_STEPS } from "./poo-modules";
import { POO_THEORY } from "./poo-theory";
import { POO_QUESTIONS, POO_EXERCISES, POO_SIMULATIONS } from "./poo-questions";

// Assembling the complete POO module data
const assembledModules = POO_MODULES.map(m => {
    const modData = {
        ...m,
        theory: POO_THEORY[m.id],
        questions: POO_QUESTIONS[m.id] || [],
        exercises: POO_EXERCISES[m.id] || [],
    };

    if (POO_STEPS[m.id]) modData.steps = POO_STEPS[m.id];
    if (POO_DIAGRAMS[m.id]) modData.Diagram = POO_DIAGRAMS[m.id];
    if (POO_EXTRA_DIAGRAMS[m.id]) modData.extraDiagrams = POO_EXTRA_DIAGRAMS[m.id];

    return modData;
});

export const POO_DATA = {
    id: "poo",
    title: "Prog. Orientada a Objetos",
    icon: "☕",
    color: "#6C63FF",
    modules: assembledModules,
    simulations: POO_SIMULATIONS
};
