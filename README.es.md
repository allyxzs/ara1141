# ARA 1141 · Guía de Audición

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1141](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1141" width="96" align="left">

**La audición en lenguaje sencillo, y una estimación simple de cómo se acumula el ruido.**

Un agente local y privado de la familia ARA 11xx (Personas, Cuidado
y Bienestar). Seis temas cortos en lenguaje sencillo explican la
audición sin jerga, y un ecualizador verde azulado (teal) convierte
tu día en barras cuya altura es proporcional al nivel en decibeles
de cada situación, con una estimación educativa de dosis de ruido.
Todo funciona en tu máquina: sin cuenta, sin telemetría, sin red
externa.

<br clear="left">

> ⚠️ **Límites honestos, desde el inicio:** esto es solo orientación
> en lenguaje sencillo; **no es consejo médico ni diagnóstico** y no
> sustituye a un otorrino, audiólogo o logopeda. **Pérdida auditiva
> súbita: busca atención profesional con urgencia, el mismo día.**
> Tinnitus persistente: acude a un profesional. La calculadora de
> dosis de ruido es una estimación educativa, no una medición.

## Qué hace

- **Seis temas en lenguaje sencillo**, completos en inglés,
  portugués y español: cómo funciona la audición · el ruido y tus
  oídos · protege tus oídos · audífonos, sin complicaciones ·
  tinnitus en palabras sencillas · cuándo buscar ayuda.
- **Calculadora de dosis de ruido**: indica situaciones
  `{name, db, minutes}` y obtén, por situación, los minutos
  permitidos y la dosis %, además de la dosis total, un nivel
  (`low` < 50%, `moderate` < 100%, `high` < 200%, `very_high` ≥
  200%), la situación más alta y consejos por código
  (`keep_distance`, `ear_protection`, `take_breaks`,
  `lower_volume`, `limit_time`).
- **El modelo**: la regla clásica de 85 dB(A) / 8 h con intercambio
  de 3 dB — `permitido = 480 / 2^((db − 85) / 3)` minutos, es
  decir, 85 dB permite 480 min, 88 dB permite 240 min, 100 dB
  permite 15 min. La dosis % es `minutos / permitido × 100`, sumada
  entre las situaciones.
- **Página ecualizador teal**: panel oscuro premium, tarjetas de
  cristal, neón verde azulado, píldoras y números grandes; añade
  tus situaciones y las barras, el resumen y los consejos se
  recalculan. Trilingüe EN/PT/ES con selector visible, inglés por
  defecto y preferencia guardada en `localStorage` (`ara1141-lang`).

## Demo (salida real, situaciones ficticias)

```console
$ ./bin/ara1141 demo --lang es
ARA 1141 Guía de Audición — demo (situaciones ficticias) (2026-12-17)
Temas en lenguaje sencillo (6): cómo funciona la audición · el ruido y tus oídos · protege tus oídos · audífonos, sin complicaciones · tinnitus en palabras sencillas · cuándo buscar ayuda

  Library reading     45 dB   120 min  permitido   >1440 min  dose 0%
  Conversation        60 dB    90 min  permitido   >1440 min  dose 0.1%
  City traffic        78 dB    45 min  permitido   >1440 min  dose 1.9%
  Loud headphones     88 dB    60 min  permitido     240 min  dose 25%
  Power drill         95 dB    20 min  permitido    47.6 min  dose 42%
  Concert            100 dB    45 min  permitido      15 min  dose 300%

Dosis total de ruido (estimación): 368.9% · Nivel: muy alto (very_high)
Situación más alta: Concert (100 dB) · Tiempo total: 380 min
Consejos: keep_distance, ear_protection, take_breaks, lower_volume, limit_time
  - Mantén la distancia de las fuentes muy altas.
  - Usa tapones u orejeras desde 85 dB.
  - Haz pausas en silencio en tramos largos y altos.
  - Baja el volumen cuando esté bajo tu control.
  - Limita el tiempo en niveles altos: la dosis se acumula.

Nota: solo orientación en lenguaje sencillo; no es consejo médico ni diagnóstico y no sustituye a un otorrino, audiólogo o logopeda. Pérdida auditiva súbita: busca atención profesional con urgencia, el mismo día. Tinnitus persistente: acude a un profesional. La dosis es una estimación educativa, no una medición.
```

![Página de ARA 1141](assets/print.png)

![Gráfico ecualizador generado por el propio agente](assets/grafico.svg)

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript). Cero
dependencias: nada que instalar.

```console
./bin/ara1141 demo                              # demo sin conexión (ficticia)
./bin/ara1141 demo --lang es                    # informe en español (en|pt|es)
./bin/ara1141 demo --json                       # demo en JSON
./bin/ara1141 guide exemplo/situacoes.json      # estimación de dosis desde un archivo
./bin/ara1141 guia exemplo/situacoes.json --lang es   # alias + informe en español
./bin/ara1141 grafico                           # imprime assets/grafico.svg
./bin/ara1141 serve                             # página en http://127.0.0.1:11410/
./bin/ara1141 --version
make test                                       # suite de pruebas
make check                                      # pruebas + diff del gráfico + demo + ejemplo
```

El JSON de entrada es una lista de situaciones, o
`{"situations":[...]}`. Cada situación: `name` (no vacío), `db`
(30–140), `minutes` (> 0, ≤ 1440). Máximo 50 situaciones. También
se aceptan alias en portugués/español (`situacoes`, `nome`,
`minutos`).

## API (solo local, 127.0.0.1:11410)

| Ruta | Descripción |
|---|---|
| `GET /` | Página ecualizador teal trilingüe (EN por defecto, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1141","porta":11410}` |
| `GET /api/demo` | Análisis de la demo ficticia en JSON |
| `POST /api/guide` | Cuerpo `{"situations":[...]}` → análisis de dosis en JSON (alias `/api/guia`) |

Una entrada inválida devuelve `400` con `{"ok":false,"error":"..."}`.

## Pruebas

```console
node --test tests/*.test.ts
```

La suite cubre la fórmula de la dosis (85→480, 88→240, 91→120,
100→15 minutos permitidos), los umbrales de nivel, los códigos de
consejos, los límites de validación, la demo y el gráfico
deterministas, la API HTTP y la paridad trilingüe: mismos conjuntos
de claves i18n en EN/PT/ES, selector + preferencia guardada + inglés
por defecto en el HTML servido, los límites honestos en los tres
idiomas y los tres README enlazándose entre sí.

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:11410`, sin peticiones externas, sin CDN, sin cuentas y
sin telemetría. Tus situaciones nunca salen de tu máquina; el único
valor guardado es tu preferencia de idioma en el `localStorage` del
navegador.

## Límites honestos

- Solo orientación en lenguaje sencillo; **no es consejo médico, no
  es diagnóstico** y no sustituye a un otorrino, audiólogo o
  logopeda.
- **La pérdida auditiva súbita es urgente: busca atención
  profesional el mismo día.** El tinnitus persistente, el dolor, la
  secreción, los mareos o la dificultad para seguir conversaciones
  también merecen un profesional.
- La calculadora de dosis es una **estimación educativa, no una
  medición**: confía en los valores de dB que escribes, no sabe nada
  de tus oídos, tu protección auditiva o tu historial, y normas
  distintas (laborales, nacionales) pueden fijar límites distintos.
- Las situaciones de la demo son ficticias, con fecha de referencia
  fija (2026-12-17).

## Licencia

MIT — Copyright (c) 2026 allyxzs. Consulta [LICENSE](LICENSE).
