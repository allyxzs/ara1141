// hearing.ts — core of ARA 1141 Hearing Guide (Guia de Audição).
//
// Plain-language guidance about hearing plus an educational noise-dose
// calculator. The dose model is the classic 85 dB(A) / 8 h rule with a
// 3 dB exchange rate: allowedMinutes = 480 / 2^((db - 85) / 3), and
// dose % = minutes / allowedMinutes * 100. It is an educational
// estimate, not a measurement, not medical advice and not a diagnosis.

export class ErroAudicao extends Error {}

export type Band = "low" | "moderate" | "high" | "very_high";
export type TipCode =
  | "keep_distance"
  | "ear_protection"
  | "take_breaks"
  | "lower_volume"
  | "limit_time";

export interface SituacaoEntrada {
  name: string;
  db: number;
  minutes: number;
}

export interface SituacaoResultado extends SituacaoEntrada {
  allowedMinutes: number;
  dosePct: number;
}

export interface AnaliseAudicao {
  referenceDate: string;
  situations: SituacaoResultado[];
  totalDosePct: number;
  band: Band;
  loudest: { name: string; db: number };
  totalMinutes: number;
  situationCount: number;
  tips: TipCode[];
  disclaimer: string;
}

export const DISCLAIMER_EN =
  "Plain-language guidance only — not medical advice or diagnosis, and it " +
  "does not replace an ENT doctor, audiologist or speech therapist. " +
  "Sudden hearing loss: seek professional care urgently, the same day. " +
  "Persistent tinnitus: see a professional. The noise-dose calculator " +
  "is an educational estimate, not a measurement.";

/** Plain-language topic catalogue (ids; texts live in the page i18n). */
export const TOPIC_IDS = [
  "how_hearing_works",
  "noise_and_ears",
  "protect_your_ears",
  "hearing_aids_basics",
  "tinnitus_plain",
  "when_to_get_help",
] as const;

const round1 = (v: number) => Math.round(v * 10) / 10;

/** Minutes allowed at a level, 85 dB(A)/8h with 3 dB exchange. */
export function allowedMinutes(db: number): number {
  return 480 / Math.pow(2, (db - 85) / 3);
}

export function bandForDose(totalDosePct: number): Band {
  if (totalDosePct < 50) return "low";
  if (totalDosePct < 100) return "moderate";
  if (totalDosePct < 200) return "high";
  return "very_high";
}

function asRecord(v: unknown, ctx: string): Record<string, unknown> {
  if (typeof v !== "object" || v === null || Array.isArray(v))
    throw new ErroAudicao(`${ctx} must be an object`);
  return v as Record<string, unknown>;
}

function parseSituacao(raw: unknown, i: number): SituacaoEntrada {
  const r = asRecord(raw, `situations[${i}]`);
  const name = r.name ?? r.nome ?? r.nombre;
  if (typeof name !== "string" || name.trim().length === 0)
    throw new ErroAudicao(`situations[${i}].name must be a non-empty string`);
  const db = r.db;
  if (typeof db !== "number" || !Number.isFinite(db) || db < 30 || db > 140)
    throw new ErroAudicao(`situations[${i}].db must be a number between 30 and 140`);
  const minutes = r.minutes ?? r.minutos;
  if (typeof minutes !== "number" || !Number.isFinite(minutes) || minutes <= 0 || minutes > 1440)
    throw new ErroAudicao(`situations[${i}].minutes must be > 0 and <= 1440`);
  return { name: name.trim(), db, minutes };
}

export function analisar(entrada: unknown, referenceDate = "2026-12-17"): AnaliseAudicao {
  let lista: unknown;
  if (Array.isArray(entrada)) lista = entrada;
  else {
    const r = asRecord(entrada, "input");
    lista = r.situations ?? r.situacoes ?? r.situaciones;
  }
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroAudicao("situations must be a non-empty array");
  if (lista.length > 50)
    throw new ErroAudicao("situations must contain at most 50 items");

  const parsed = lista.map(parseSituacao);
  const situations: SituacaoResultado[] = parsed.map((s) => {
    const allowed = allowedMinutes(s.db);
    return {
      ...s,
      allowedMinutes: round1(allowed),
      dosePct: round1((s.minutes / allowed) * 100),
    };
  });
  const totalRaw = parsed.reduce(
    (sum, s) => sum + (s.minutes / allowedMinutes(s.db)) * 100, 0);
  const totalDosePct = round1(totalRaw);
  const loudest = parsed.reduce((a, b) => (b.db > a.db ? b : a), parsed[0]);

  const tips: TipCode[] = [];
  if (loudest.db >= 90) tips.push("keep_distance");
  if (parsed.some((s) => s.db >= 85)) tips.push("ear_protection");
  if (parsed.some((s) => s.db >= 80 && s.minutes >= 60)) tips.push("take_breaks");
  if (parsed.some((s) => s.db >= 80)) tips.push("lower_volume");
  if (totalRaw >= 100 || situations.some((s) => s.dosePct >= 50)) tips.push("limit_time");

  return {
    referenceDate,
    situations,
    totalDosePct,
    band: bandForDose(totalRaw),
    loudest: { name: loudest.name, db: loudest.db },
    totalMinutes: round1(parsed.reduce((sum, s) => sum + s.minutes, 0)),
    situationCount: parsed.length,
    tips,
    disclaimer: DISCLAIMER_EN,
  };
}
