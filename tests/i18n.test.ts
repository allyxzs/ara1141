import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { DICIONARIOS, paginaHtml } from "../src/pagina.ts";

const root = new URL("..", import.meta.url);

test("en/pt/es dictionaries share the exact same key set, all non-empty", () => {
  const en = Object.keys(DICIONARIOS.en).sort();
  assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(), en);
  assert.deepEqual(Object.keys(DICIONARIOS.es).sort(), en);
  for (const lang of ["en", "pt", "es"] as const) {
    for (const [k, v] of Object.entries(DICIONARIOS[lang])) {
      assert.ok(typeof v === "string" && v.trim().length > 0, `${lang}.${k} empty`);
    }
  }
  // six plain-language topics, title+body, in every language
  for (let i = 1; i <= 6; i++) {
    for (const lang of ["en", "pt", "es"] as const) {
      assert.ok(DICIONARIOS[lang][`t${i}Title` as keyof typeof DICIONARIOS.en]);
      assert.ok(DICIONARIOS[lang][`t${i}Body` as keyof typeof DICIONARIOS.en].length > 60);
    }
  }
});

test("honest health limits are explicit in all 3 languages", () => {
  assert.match(DICIONARIOS.en.disclaimer, /not medical advice or diagnosis/);
  assert.match(DICIONARIOS.en.disclaimer, /Sudden hearing loss/);
  assert.match(DICIONARIOS.en.disclaimer, /same day/);
  assert.match(DICIONARIOS.en.disclaimer, /Persistent tinnitus/);
  assert.match(DICIONARIOS.pt.disclaimer, /não é aconselhamento médico nem diagnóstico/);
  assert.match(DICIONARIOS.pt.disclaimer, /não substitui otorrino, fonoaudiólogo ou audiologista/);
  assert.match(DICIONARIOS.pt.disclaimer, /Perda auditiva súbita/);
  assert.match(DICIONARIOS.pt.disclaimer, /no mesmo dia/);
  assert.match(DICIONARIOS.pt.disclaimer, /Zumbido persistente/);
  assert.match(DICIONARIOS.es.disclaimer, /no es consejo médico ni diagnóstico/);
  assert.match(DICIONARIOS.es.disclaimer, /no sustituye a un otorrino, audiólogo o logopeda/);
  assert.match(DICIONARIOS.es.disclaimer, /Pérdida auditiva súbita/);
  assert.match(DICIONARIOS.es.disclaimer, /el mismo día/);
  assert.match(DICIONARIOS.es.disclaimer, /Tinnitus persistente/);
});

test("served HTML embeds the 3 dictionaries, selector, EN default, localStorage", () => {
  const html = paginaHtml();
  const m = html.match(/<script id="i18n-data" type="application\/json">(.*?)<\/script>/s);
  assert.ok(m, "i18n JSON embedded");
  const data = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(data).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(data.pt).sort(), Object.keys(data.en).sort());
  assert.deepEqual(Object.keys(data.es).sort(), Object.keys(data.en).sort());
  for (const l of ["en", "pt", "es"]) assert.ok(html.includes(`data-lang="${l}"`));
  assert.ok(html.includes('localStorage.getItem("ara1141-lang") || "en"'));
  assert.ok(html.includes('localStorage.setItem("ara1141-lang"'));
  assert.ok(html.includes('<html lang="en">'));
  assert.ok(html.includes("document.documentElement.lang"));
  assert.ok(html.includes("flex-wrap") && html.includes("minmax"), "mobile-safe layout");
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(html), "no external resources/CDN");
});

test("the 3 READMEs exist, link to each other at the top and carry the limits", () => {
  const files = ["README.md", "README.pt-BR.md", "README.es.md"];
  for (const f of files) assert.ok(existsSync(new URL(f, root)), `${f} missing`);
  for (const f of files) {
    const text = readFileSync(new URL(f, root), "utf-8");
    const head = text.slice(0, 1200);
    for (const other of files) {
      if (other !== f) assert.ok(head.includes(other), `${f} must link ${other} at the top`);
    }
    assert.ok(text.includes("assets/demo.gif"), `${f} shows demo.gif`);
    assert.ok(text.includes("127.0.0.1:11410"), `${f} documents the local port`);
  }
  const en = readFileSync(new URL("README.md", root), "utf-8");
  const pt = readFileSync(new URL("README.pt-BR.md", root), "utf-8");
  const es = readFileSync(new URL("README.es.md", root), "utf-8");
  assert.match(en, /not medical advice/i);
  assert.match(en, /[Ss]udden hearing loss/);
  assert.match(pt, /não é aconselhamento médico/);
  assert.match(pt, /[Pp]erda auditiva súbita/);
  assert.match(es, /no es consejo médico/);
  assert.match(es, /[Pp]érdida auditiva súbita/);
});
