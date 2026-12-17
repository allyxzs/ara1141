# ARA 1141 · Guia de Audição

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1141](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1141" width="96" align="left">

**Audição em linguagem simples — e uma estimativa simples de como o ruído se acumula.**

Um agente local e privado da família ARA 11xx (Pessoas, Cuidado &
Bem-Estar). Seis tópicos curtos em linguagem simples explicam a
audição sem jargão, e um equalizador verde-azulado (teal) transforma
seu dia em barras cuja altura é proporcional ao nível em decibéis de
cada situação, com uma estimativa educacional de dose de ruído.
Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa.

<br clear="left">

> ⚠️ **Limites honestos, logo de cara:** isto é apenas orientação em
> linguagem simples — **não é aconselhamento médico nem diagnóstico**
> e não substitui otorrino, fonoaudiólogo ou audiologista. **Perda
> auditiva súbita: procure atendimento profissional com urgência, no
> mesmo dia.** Zumbido persistente: procure um profissional. A
> calculadora de dose de ruído é uma estimativa educacional, não uma
> medição.

## O que ele faz

- **Seis tópicos em linguagem simples**, completos em inglês,
  português e espanhol: como a audição funciona · ruído e seus
  ouvidos · proteja seus ouvidos · aparelhos auditivos, sem
  complicar · zumbido em linguagem simples · quando procurar ajuda.
- **Calculadora de dose de ruído**: informe situações
  `{name, db, minutes}` e receba, por situação, os minutos
  permitidos e a dose %, além da dose total, uma faixa (`low` <
  50%, `moderate` < 100%, `high` < 200%, `very_high` ≥ 200%), a
  situação mais alta e dicas por código (`keep_distance`,
  `ear_protection`, `take_breaks`, `lower_volume`, `limit_time`).
- **O modelo**: a regra clássica de 85 dB(A) / 8 h com troca de 3 dB
  — `permitido = 480 / 2^((db − 85) / 3)` minutos, ou seja, 85 dB
  permite 480 min, 88 dB permite 240 min, 100 dB permite 15 min. A
  dose % é `minutos / permitido × 100`, somada entre as situações.
- **Página equalizador teal**: dashboard escuro premium, cartões de
  vidro, neon verde-azulado, pílulas e números grandes; adicione
  suas situações e barras, resumo e dicas recalculam. Trilíngue
  EN/PT/ES com seletor visível, inglês padrão e preferência salva no
  `localStorage` (`ara1141-lang`).

## Demo (saída real, situações fictícias)

```console
$ ./bin/ara1141 demo --lang pt
ARA 1141 Guia de Audição — demo (situações fictícias) (2026-12-17)
Tópicos em linguagem simples (6): como a audição funciona · ruído e seus ouvidos · proteja seus ouvidos · aparelhos auditivos, sem complicar · zumbido em linguagem simples · quando procurar ajuda

  Library reading     45 dB   120 min  permitido   >1440 min  dose 0%
  Conversation        60 dB    90 min  permitido   >1440 min  dose 0.1%
  City traffic        78 dB    45 min  permitido   >1440 min  dose 1.9%
  Loud headphones     88 dB    60 min  permitido     240 min  dose 25%
  Power drill         95 dB    20 min  permitido    47.6 min  dose 42%
  Concert            100 dB    45 min  permitido      15 min  dose 300%

Dose total de ruído (estimativa): 368.9% · Faixa: muito alta (very_high)
Situação mais alta: Concert (100 dB) · Tempo total: 380 min
Dicas: keep_distance, ear_protection, take_breaks, lower_volume, limit_time
  - Mantenha distância de fontes muito altas.
  - Use protetores auriculares a partir de 85 dB.
  - Faça pausas em silêncio em períodos longos e altos.
  - Abaixe o volume quando ele estiver sob seu controle.
  - Limite o tempo em níveis altos — a dose se acumula.

Nota: apenas orientação em linguagem simples — não é aconselhamento médico nem diagnóstico e não substitui otorrino, fonoaudiólogo ou audiologista. Perda auditiva súbita: procure atendimento profissional com urgência, no mesmo dia. Zumbido persistente: procure um profissional. A dose é uma estimativa educacional, não uma medição.
```

![Página do ARA 1141](assets/print.png)

![Gráfico equalizador gerado pelo próprio agente](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Zero
dependências — nada para instalar.

```console
./bin/ara1141 demo                              # demo offline (fictícia)
./bin/ara1141 demo --lang pt                    # relatório em português (en|pt|es)
./bin/ara1141 demo --json                       # demo em JSON
./bin/ara1141 guide exemplo/situacoes.json      # estimativa de dose de um arquivo
./bin/ara1141 guia exemplo/situacoes.json --lang pt   # alias + relatório em português
./bin/ara1141 grafico                           # imprime assets/grafico.svg
./bin/ara1141 serve                             # página em http://127.0.0.1:11410/
./bin/ara1141 --version
make test                                       # suíte de testes
make check                                      # testes + diff do gráfico + demo + exemplo
```

O JSON de entrada é uma lista de situações, ou
`{"situations":[...]}`. Cada situação: `name` (não vazio), `db`
(30–140), `minutes` (> 0, ≤ 1440). No máximo 50 situações. Aliases
em português/espanhol (`situacoes`, `nome`, `minutos`) também são
aceitos.

## API (só local, 127.0.0.1:11410)

| Rota | Descrição |
|---|---|
| `GET /` | Página equalizador teal trilíngue (EN padrão, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1141","porta":11410}` |
| `GET /api/demo` | Análise da demo fictícia em JSON |
| `POST /api/guide` | Corpo `{"situations":[...]}` → análise de dose em JSON (alias `/api/guia`) |

Entrada inválida retorna `400` com `{"ok":false,"error":"..."}`.

## Testes

```console
node --test tests/*.test.ts
```

A suíte cobre a fórmula da dose (85→480, 88→240, 91→120, 100→15
minutos permitidos), os limiares das faixas, os códigos de dicas,
os limites de validação, a demo e o gráfico determinísticos, a API
HTTP e a paridade trilíngue: mesmos conjuntos de chaves i18n em
EN/PT/ES, seletor + preferência salva + inglês padrão no HTML
servido, os limites honestos nos três idiomas e os três READMEs se
linkando.

## Privacidade

Local e privado por desenho: o servidor escuta só em
`127.0.0.1:11410`, sem requisições externas, sem CDN, sem contas e
sem telemetria. Suas situações nunca saem da sua máquina; o único
valor guardado é sua preferência de idioma no `localStorage` do
navegador.

## Limites honestos

- Apenas orientação em linguagem simples — **não é aconselhamento
  médico, não é diagnóstico** e não substitui otorrino,
  fonoaudiólogo ou audiologista.
- **Perda auditiva súbita é urgente: procure atendimento
  profissional no mesmo dia.** Zumbido persistente, dor, secreção,
  tontura ou dificuldade para acompanhar conversas também merecem
  um profissional.
- A calculadora de dose é uma **estimativa educacional, não uma
  medição**: ela confia nos valores de dB que você digita, não sabe
  nada sobre seus ouvidos, sua proteção auditiva ou seu histórico,
  e regras diferentes (trabalhistas, nacionais) podem definir
  limites diferentes.
- As situações da demo são fictícias, com data de referência fixa
  (2026-12-17).

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
