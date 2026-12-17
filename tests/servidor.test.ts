import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let base: string;

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health is exact", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1141", porta: 11410 });
});

test("GET /api/demo returns the fictional demo with disclaimer", async () => {
  const r = await fetch(`${base}/api/demo`);
  assert.equal(r.status, 200);
  const body = await r.json() as { situationCount: number; band: string; disclaimer: string };
  assert.equal(body.situationCount, 6);
  assert.equal(body.band, "very_high");
  assert.match(body.disclaimer, /not medical advice/);
});

test("POST /api/guide calculates dose", async () => {
  const r = await fetch(`${base}/api/guide`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ situations: [{ name: "Workshop", db: 88, minutes: 240 }] }),
  });
  assert.equal(r.status, 200);
  const body = await r.json() as { totalDosePct: number; band: string; tips: string[] };
  assert.equal(body.totalDosePct, 100);
  assert.equal(body.band, "high");
  assert.ok(body.tips.includes("ear_protection"));
});

test("POST /api/guide rejects invalid input with 400", async () => {
  for (const payload of ["not json", JSON.stringify([]),
    JSON.stringify([{ name: "A", db: 200, minutes: 10 }])]) {
    const r = await fetch(`${base}/api/guide`, { method: "POST", body: payload });
    assert.equal(r.status, 400, payload);
    const body = await r.json() as { ok: boolean };
    assert.equal(body.ok, false);
  }
});

test("GET / serves the teal equalizer page", async () => {
  const r = await fetch(`${base}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.match(html, /ARA 1141/);
  assert.match(html, /#2dd4bf/);
  assert.match(html, /id="eq"/);
  assert.match(html, /85 dB/);
});

test("unknown route is 404", async () => {
  const r = await fetch(`${base}/nope`);
  assert.equal(r.status, 404);
});
