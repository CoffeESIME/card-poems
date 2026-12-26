import { traditions, type Template, type Tradition } from "./model";

const themes: Record<Tradition, string[]> = {
  astronomy: ["Cielo", "Geometría"],
  science: ["Observación", "Geometría"],
  celestial: ["Cielo"],
  sky: ["Cielo", "Paisaje"],
  earth: ["Paisaje", "Observación"],
  numbers: ["Geometría"],
  symbols: ["Geometría", "Escritura"],
  alchemy: ["Símbolos rituales", "Geometría"],
  chinesepoetry: ["Contemplación", "Paisaje"],
  indianpoetry: ["Contemplación", "Escritura"],
  maturelove: ["Vida cotidiana"],
  flowers: ["Botánica"],
  birdlife: ["Fauna", "Observación"],
  wildscapes: ["Paisaje"],
  wildmammals: ["Fauna", "Observación"],
  catsdogs: ["Fauna", "Vida cotidiana"],
  christian: ["Devoción"],
  catholic: ["Devoción", "Símbolos rituales"],
  buddhist: ["Contemplación", "Símbolos rituales"],
  martialarts: ["Movimiento", "Contemplación"],
  war: ["Memoria colectiva"],
  revolt: ["Memoria colectiva"],
  labor: ["Vida cotidiana", "Memoria colectiva"],
  leisure: ["Vida cotidiana"],
  dark: ["Ausencia"],
  death: ["Ausencia", "Símbolos rituales"],
  time: ["Observación", "Contemplación"],
  satire: ["Crítica social", "Vida cotidiana"],
  romantic: ["Paisaje", "Intimidad"],
  mystic: ["Contemplación", "Intimidad"],
  absence: ["Ausencia", "Intimidad"],
  persian: ["Geometría", "Escritura"],
  japanese: ["Contemplación", "Paisaje"],
  mexican: ["Memoria colectiva", "Botánica"],
  zen: ["Contemplación"],
  nature: ["Botánica", "Paisaje"],
  tao: ["Contemplación", "Movimiento"],
  mountain: ["Paisaje"],
  french: ["Escritura"],
  wanderer: ["Paisaje", "Observación"],
};

export function affinity(a: Template, b: Template) {
  const shared = themes[a.tradition].filter((t) =>
    themes[b.tradition].includes(t),
  );
  const same = a.tradition === b.tradition;
  const label = same
    ? traditions.find((t) => t.id === a.tradition)!.label
    : shared.join(" · ");
  return {
    score: (same ? 4 : 0) + shared.length,
    label: label || traditions.find((t) => t.id === b.tradition)!.label,
  };
}
