import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, allowedMinutes, bandForDose, ErroAudicao, TOPIC_IDS } from "../src/hearing.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("allowed minutes follow 85 dB(A)/8h with 3 dB exchange", () => {
  assert.equal(allowedMinutes(85), 480);
  assert.equal(allowedMinutes(88), 240);
  assert.equal(allowedMinutes(91), 120);
  assert.equal(allowedMinutes(82), 960);
  assert.equal(allowedMinutes(100), 15);
});

test("dose per situation and total", () => {
  const a = analisar([
    { name: "Workshop", db: 88, minutes: 120 },
    { name: "Quiet room", db: 45, minutes: 60 },
  ]);
  assert.equal(a.situations[0].allowedMinutes, 240);
  assert.equal(a.situations[0].dosePct, 50);
  assert.ok(a.situations[1].dosePct < 0.1);
  assert.ok(a.totalDosePct >= 50 && a.totalDosePct < 50.2);
  assert.equal(a.band, "moderate");
  assert.deepEqual(a.loudest, { name: "Workshop", db: 88 });
  assert.equal(a.totalMinutes, 180);
  assert.equal(a.situationCount, 2);
});

test("bands at thresholds", () => {
  assert.equal(bandForDose(0), "low");
  assert.equal(bandForDose(49.9), "low");
  assert.equal(bandForDose(50), "moderate");
  assert.equal(bandForDose(99.9), "moderate");
  assert.equal(bandForDose(100), "high");
  assert.equal(bandForDose(199.9), "high");
  assert.equal(bandForDose(200), "very_high");
});

test("tips are derived by code, in fixed order", () => {
  const loud = analisar([{ name: "Concert", db: 100, minutes: 90 }]);
  assert.deepEqual(loud.tips,
    ["keep_distance", "ear_protection", "take_breaks", "lower_volume", "limit_time"]);
  const quiet = analisar([{ name: "Library", db: 45, minutes: 120 }]);
  assert.deepEqual(quiet.tips, []);
  assert.equal(quiet.band, "low");
  const mid = analisar([{ name: "Traffic", db: 80, minutes: 30 }]);
  assert.deepEqual(mid.tips, ["lower_volume"]);
});

test("wrapper objects and PT/ES field aliases are accepted", () => {
  const a = analisar({ situacoes: [{ nome: "Oficina", db: 85, minutos: 480 }] });
  assert.equal(a.totalDosePct, 100);
  assert.equal(a.band, "high");
  const b = analisar({ situations: [{ name: "Office", db: 60, minutes: 60 }] });
  assert.equal(b.situationCount, 1);
});

test("validation rejects bad input", () => {
  const bad: unknown[] = [
    [], {}, null, "x",
    [{ name: "", db: 80, minutes: 10 }],
    [{ name: "  ", db: 80, minutes: 10 }],
    [{ name: "A", db: 29, minutes: 10 }],
    [{ name: "A", db: 141, minutes: 10 }],
    [{ name: "A", db: "80", minutes: 10 }],
    [{ name: "A", db: 80, minutes: 0 }],
    [{ name: "A", db: 80, minutes: -5 }],
    [{ name: "A", db: 80, minutes: 1441 }],
    Array.from({ length: 51 }, (_, i) => ({ name: `S${i}`, db: 60, minutes: 10 })),
  ];
  for (const input of bad)
    assert.throws(() => analisar(input), ErroAudicao, JSON.stringify(input)?.slice(0, 60));
});

test("boundary values are accepted", () => {
  const a = analisar([
    { name: "Whisper room", db: 30, minutes: 1440 },
    { name: "Jet nearby", db: 140, minutes: 1 },
  ]);
  assert.equal(a.situationCount, 2);
  assert.equal(a.loudest.db, 140);
});

test("demo is deterministic, fictional and carries the disclaimer", () => {
  const a = executarDemo();
  assert.deepEqual(a, executarDemo());
  assert.equal(a.referenceDate, "2026-12-17");
  assert.equal(a.situationCount, 6);
  assert.equal(a.loudest.name, "Concert");
  assert.equal(a.band, "very_high");
  assert.match(a.disclaimer, /not medical advice or diagnosis/);
  assert.match(a.disclaimer, /Sudden hearing loss/);
  assert.match(a.disclaimer, /same day/);
  assert.match(a.disclaimer, /Persistent tinnitus/);
  assert.match(a.disclaimer, /educational estimate, not a measurement/);
  assert.equal(TOPIC_IDS.length, 6);
});

test("demo report localizes en/pt/es with honest limits in each", () => {
  assert.match(relatorioDemo(executarDemo(), "en"), /Hearing Guide/);
  assert.match(relatorioDemo(executarDemo(), "pt"), /Guia de Audição/);
  assert.match(relatorioDemo(executarDemo(), "pt"), /não substitui otorrino, fonoaudiólogo ou audiologista/);
  assert.match(relatorioDemo(executarDemo(), "pt"), /Perda auditiva súbita/);
  assert.match(relatorioDemo(executarDemo(), "es"), /Guía de Audición/);
  assert.match(relatorioDemo(executarDemo(), "es"), /no sustituye a un otorrino, audiólogo o logopeda/);
  assert.match(relatorioDemo(executarDemo(), "es"), /Pérdida auditiva súbita/);
});

test("grafico is deterministic teal equalizer with 85 dB line", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.match(svg, /#2dd4bf/);
  assert.match(svg, /85 dB/);
  assert.match(svg, /Concert/);
  assert.match(svg, /100 dB/);
});
