# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1141 Hearing Guide (Guia de Audição / Guía de
  Audición), family 11xx Pessoas, Cuidado & Bem-Estar.
- Six plain-language topics (how hearing works, noise and your ears,
  protecting your ears, hearing aids simply, tinnitus in plain words,
  when to get help) in English, Portuguese and Spanish.
- Educational noise-dose calculator: 85 dB(A)/8 h rule with 3 dB
  exchange, allowed minutes and dose % per situation, total band
  (low/moderate/high/very_high), loudest situation and coded tips.
- CLI: `demo`, `guide <situations.json>` (alias `guia`), `grafico`,
  `serve`, `--version`, `--lang en|pt|es` for reports.
- Local API on 127.0.0.1:11410 (`/api/health`, `/api/demo`,
  `POST /api/guide`) and a trilingual teal-equalizer page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (6 fictional situations, 2026-12-17) and chart.
- Honest limits everywhere: plain-language guidance only, not medical
  advice or diagnosis; sudden hearing loss needs urgent same-day
  professional care; persistent tinnitus needs a professional.
