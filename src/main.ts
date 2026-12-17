// main.ts — CLI of ARA 1141 Hearing Guide (Guia de Audição).
//
//   bin/ara1141 demo [--json] [--lang en|pt|es]
//   bin/ara1141 guide exemplo/situacoes.json [--json] [--lang en|pt|es]
//   bin/ara1141 guia exemplo/situacoes.json        (alias)
//   bin/ara1141 grafico [file.svg]
//   bin/ara1141 serve [--porta 11410]
//   bin/ara1141 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroAudicao } from "./hearing.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import type { Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1141 · Hearing Guide ${VERSAO}
Hearing in plain language, with a teal equalizer — local and private.

Plain-language topics (how hearing works, noise and your ears,
protecting your ears, hearing aids simply, tinnitus in plain words,
when to get help) plus an educational noise-dose calculator:
85 dB(A) / 8 h with a 3 dB exchange rate.

Honest limits: plain-language guidance only — not medical advice or
diagnosis, and it does not replace an ENT doctor, audiologist or
speech therapist. Sudden hearing loss: seek professional care
urgently, the same day. Persistent tinnitus: see a professional.
The dose is an educational estimate, not a measurement.

Usage:
  ./bin/ara1141 demo                            offline demo (fictional situations)
  ./bin/ara1141 demo --json                     the same demo as JSON
  ./bin/ara1141 demo --lang pt                  demo report in Portuguese (en|pt|es)
  ./bin/ara1141 guide exemplo/situacoes.json    dose estimate from a JSON file
  ./bin/ara1141 guia exemplo/situacoes.json     alias of guide
  ./bin/ara1141 guide file.json --json          full result as JSON
  ./bin/ara1141 grafico                         print assets/grafico.svg
  ./bin/ara1141 grafico out.svg                 write the chart to out.svg
  ./bin/ara1141 serve                           page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1141 --version                       version
  ./bin/ara1141 help                            this help

Input JSON: an array of situations, or {"situations":[...]}.
Each situation: name (non-empty), db (30-140), minutes (>0, <=1440).
At most 50 situations.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroAudicao("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1141 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, langDe(rest)).trimEnd());
    } else if (cmd === "guide" || cmd === "guia") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroAudicao("usage: ara1141 guide <situations.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroAudicao(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      const titulo = langDe(rest) === "pt" ? `análise de ${file}`
        : langDe(rest) === "es" ? `análisis de ${file}` : `analysis of ${file}`;
      console.log(rest.includes("--json")
        ? JSON.stringify(analise, null, 2)
        : relatorioDemo(analise, langDe(rest), titulo).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroAudicao("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
