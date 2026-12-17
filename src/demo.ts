// demo.ts — deterministic offline demo: fictional situations, fixed date.
// Report headings/labels/tips/disclaimer are localized (en/pt/es).
import { analisar, TOPIC_IDS } from "./hearing.ts";
import type { AnaliseAudicao, SituacaoEntrada } from "./hearing.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Lang = "en" | "pt" | "es";

export const SITUACOES_DEMO: SituacaoEntrada[] = [
  { name: "Library reading", db: 45, minutes: 120 },
  { name: "Conversation", db: 60, minutes: 90 },
  { name: "City traffic", db: 78, minutes: 45 },
  { name: "Loud headphones", db: 88, minutes: 60 },
  { name: "Power drill", db: 95, minutes: 20 },
  { name: "Concert", db: 100, minutes: 45 },
];

export function executarDemo(): AnaliseAudicao {
  return analisar(SITUACOES_DEMO, DATA_REFERENCIA);
}

const TEXTOS: Record<Lang, Record<string, string>> = {
  en: {
    title: "ARA 1141 Hearing Guide",
    demo: "demo (fictional situations)",
    analysis: "analysis",
    topics: "Plain-language topics",
    topicList: "how hearing works · noise and your ears · protect your ears · hearing aids, simply · tinnitus in plain words · when to get help",
    dose: "Total noise dose (estimate)",
    band: "Band",
    loudest: "Loudest situation",
    totalTime: "Total time",
    minutes: "min",
    allowed: "allowed",
    tips: "Tips",
    noTips: "No specific tips for these situations — keep the volume comfortable.",
    band_low: "low", band_moderate: "moderate", band_high: "high", band_very_high: "very high",
    tip_keep_distance: "Keep your distance from very loud sources.",
    tip_ear_protection: "Use earplugs or earmuffs at 85 dB and above.",
    tip_take_breaks: "Take quiet breaks during long loud stretches.",
    tip_lower_volume: "Lower the volume when you control it.",
    tip_limit_time: "Limit your time at loud levels — dose adds up.",
    note: "Note: plain-language guidance only — not medical advice or diagnosis, and it does not replace an ENT doctor, audiologist or speech therapist. Sudden hearing loss: seek professional care urgently, the same day. Persistent tinnitus: see a professional. The dose is an educational estimate, not a measurement.",
  },
  pt: {
    title: "ARA 1141 Guia de Audição",
    demo: "demo (situações fictícias)",
    analysis: "análise",
    topics: "Tópicos em linguagem simples",
    topicList: "como a audição funciona · ruído e seus ouvidos · proteja seus ouvidos · aparelhos auditivos, sem complicar · zumbido em linguagem simples · quando procurar ajuda",
    dose: "Dose total de ruído (estimativa)",
    band: "Faixa",
    loudest: "Situação mais alta",
    totalTime: "Tempo total",
    minutes: "min",
    allowed: "permitido",
    tips: "Dicas",
    noTips: "Sem dicas específicas para estas situações — mantenha o volume confortável.",
    band_low: "baixa", band_moderate: "moderada", band_high: "alta", band_very_high: "muito alta",
    tip_keep_distance: "Mantenha distância de fontes muito altas.",
    tip_ear_protection: "Use protetores auriculares a partir de 85 dB.",
    tip_take_breaks: "Faça pausas em silêncio em períodos longos e altos.",
    tip_lower_volume: "Abaixe o volume quando ele estiver sob seu controle.",
    tip_limit_time: "Limite o tempo em níveis altos — a dose se acumula.",
    note: "Nota: apenas orientação em linguagem simples — não é aconselhamento médico nem diagnóstico e não substitui otorrino, fonoaudiólogo ou audiologista. Perda auditiva súbita: procure atendimento profissional com urgência, no mesmo dia. Zumbido persistente: procure um profissional. A dose é uma estimativa educacional, não uma medição.",
  },
  es: {
    title: "ARA 1141 Guía de Audición",
    demo: "demo (situaciones ficticias)",
    analysis: "análisis",
    topics: "Temas en lenguaje sencillo",
    topicList: "cómo funciona la audición · el ruido y tus oídos · protege tus oídos · audífonos, sin complicaciones · tinnitus en palabras sencillas · cuándo buscar ayuda",
    dose: "Dosis total de ruido (estimación)",
    band: "Nivel",
    loudest: "Situación más alta",
    totalTime: "Tiempo total",
    minutes: "min",
    allowed: "permitido",
    tips: "Consejos",
    noTips: "Sin consejos específicos para estas situaciones: mantén un volumen cómodo.",
    band_low: "bajo", band_moderate: "moderado", band_high: "alto", band_very_high: "muy alto",
    tip_keep_distance: "Mantén la distancia de las fuentes muy altas.",
    tip_ear_protection: "Usa tapones u orejeras desde 85 dB.",
    tip_take_breaks: "Haz pausas en silencio en tramos largos y altos.",
    tip_lower_volume: "Baja el volumen cuando esté bajo tu control.",
    tip_limit_time: "Limita el tiempo en niveles altos: la dosis se acumula.",
    note: "Nota: solo orientación en lenguaje sencillo; no es consejo médico ni diagnóstico y no sustituye a un otorrino, audiólogo o logopeda. Pérdida auditiva súbita: busca atención profesional con urgencia, el mismo día. Tinnitus persistente: acude a un profesional. La dosis es una estimación educativa, no una medición.",
  },
};

export function relatorioDemo(
  a: AnaliseAudicao = executarDemo(),
  lang: Lang = "en",
  titulo?: string,
): string {
  const t = TEXTOS[lang];
  const lines = [
    `${t.title} — ${titulo ?? t.demo} (${a.referenceDate})`,
    `${t.topics} (${TOPIC_IDS.length}): ${t.topicList}`,
    "",
    ...a.situations.map((s) =>
      `  ${s.name.padEnd(18)} ${String(s.db).padStart(3)} dB  ${String(s.minutes).padStart(4)} ${t.minutes}  ` +
      `${t.allowed} ${String(s.allowedMinutes > 1440 ? ">1440" : s.allowedMinutes).padStart(7)} ${t.minutes}  dose ${s.dosePct}%`),
    "",
    `${t.dose}: ${a.totalDosePct}% · ${t.band}: ${t[`band_${a.band}`]} (${a.band})`,
    `${t.loudest}: ${a.loudest.name} (${a.loudest.db} dB) · ${t.totalTime}: ${a.totalMinutes} ${t.minutes}`,
    `${t.tips}: ${a.tips.length ? a.tips.join(", ") : "—"}`,
    ...(a.tips.length
      ? a.tips.map((code) => `  - ${t[`tip_${code}`]}`)
      : [`  - ${t.noTips}`]),
    "",
    t.note,
  ];
  return lines.join("\n") + "\n";
}
