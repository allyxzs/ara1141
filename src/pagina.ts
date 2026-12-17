// pagina.ts — trilingual teal-equalizer page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Hero component: equalizer bars whose heights are proportional to the
// dB of each demo situation.

export const DICIONARIOS = {
  en: {
    title: "Hearing Guide",
    subtitle: "Hearing in plain language — and a simple estimate of how noise adds up.",
    kicker: "Teal equalizer · local only",
    eqTitle: "Your day as an equalizer",
    eqHint: "Each bar is one situation; its height is proportional to its level in decibels (dB). The dashed line marks 85 dB.",
    topicsTitle: "Hearing, in plain language",
    topicsHint: "Short guides you can read in a minute — no jargon, no diagnosis.",
    t1Title: "How hearing works",
    t1Body: "Sound waves travel into the ear, move the eardrum and three tiny bones, and reach delicate hair cells in the inner ear. Those cells turn vibration into signals your brain reads as sound.",
    t2Title: "Noise and your ears",
    t2Body: "Loud sound over time can tire or damage the delicate inner-ear cells. Ringing or muffled hearing after a loud event is a warning sign that your ears had too much.",
    t3Title: "Protect your ears",
    t3Body: "Turn the volume down, move away from loud sources, take quiet breaks, and use earplugs or earmuffs at loud work or events. Protection only works if it fits and stays on the whole time.",
    t4Title: "Hearing aids, simply",
    t4Body: "A hearing aid makes sounds louder and clearer for your hearing; it does not restore hearing to how it was. A professional fits it to you, and getting used to it takes practice.",
    t5Title: "Tinnitus in plain words",
    t5Body: "Tinnitus is ringing, buzzing or hissing that only you hear. It is common after loud sound. If it stays, is in one ear only, or comes with a hearing change, see a professional.",
    t6Title: "When to get help",
    t6Body: "Sudden hearing loss is urgent — seek professional care the same day. Also get help for ear pain, fluid, dizziness, persistent ringing, or trouble following conversation.",
    calcTitle: "Noise-dose calculator",
    calcHint: "Add situations with an estimated level and time. The estimate uses the 85 dB(A) / 8 h rule with a 3 dB exchange: every +3 dB halves the allowed time.",
    fName: "Situation name", fDb: "Level (dB, 30–140)", fMinutes: "Minutes (up to 1440)",
    add: "Add situation", resetDemo: "Reload demo day",
    situations: "Situations", allowed: "Allowed", dose: "Dose",
    minutesUnit: "min",
    summaryTitle: "Dose summary",
    totalDose: "Total dose (estimate)",
    band: "Band",
    loudest: "Loudest situation",
    totalMinutes: "Total time",
    situationCount: "Situations",
    tipsTitle: "Simple tips",
    noTips: "No specific tips for these situations — keep the volume comfortable.",
    band_low: "Low", band_moderate: "Moderate", band_high: "High", band_very_high: "Very high",
    tip_keep_distance: "Keep your distance from very loud sources.",
    tip_ear_protection: "Use earplugs or earmuffs at 85 dB and above.",
    tip_take_breaks: "Take quiet breaks during long loud stretches.",
    tip_lower_volume: "Lower the volume when you control it.",
    tip_limit_time: "Limit your time at loud levels — dose adds up.",
    error: "Could not calculate. Check the values (dB 30–140, minutes up to 1440) and try again.",
    loading: "Loading the demo day…",
    disclaimerTitle: "Honest limits — please read",
    disclaimer: "Plain-language guidance only — not medical advice or diagnosis, and it does not replace an ENT doctor, audiologist or speech therapist. Sudden hearing loss: seek professional care urgently, the same day. Persistent tinnitus: see a professional. The noise-dose calculator is an educational estimate, not a measurement.",
    footer: "ARA 1141 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Guia de Audição",
    subtitle: "Audição em linguagem simples — e uma estimativa simples de como o ruído se acumula.",
    kicker: "Equalizador verde-azulado · só local",
    eqTitle: "Seu dia como um equalizador",
    eqHint: "Cada barra é uma situação; a altura é proporcional ao nível em decibéis (dB). A linha tracejada marca 85 dB.",
    topicsTitle: "Audição, em linguagem simples",
    topicsHint: "Guias curtos para ler em um minuto — sem jargão, sem diagnóstico.",
    t1Title: "Como a audição funciona",
    t1Body: "As ondas sonoras entram no ouvido, movem o tímpano e três ossinhos, e chegam a células delicadas no ouvido interno. Elas transformam a vibração em sinais que o cérebro lê como som.",
    t2Title: "Ruído e seus ouvidos",
    t2Body: "Som alto por muito tempo pode cansar ou danificar as células delicadas do ouvido interno. Zumbido ou audição abafada depois de um evento alto é sinal de que seus ouvidos receberam demais.",
    t3Title: "Proteja seus ouvidos",
    t3Body: "Abaixe o volume, afaste-se de fontes altas, faça pausas em silêncio e use protetores auriculares em trabalho ou eventos altos. A proteção só funciona se servir bem e ficar o tempo todo.",
    t4Title: "Aparelhos auditivos, sem complicar",
    t4Body: "O aparelho auditivo deixa os sons mais altos e claros para a sua audição; ele não devolve a audição como era. Um profissional ajusta o aparelho para você, e acostumar leva prática.",
    t5Title: "Zumbido em linguagem simples",
    t5Body: "Zumbido é um apito, chiado ou ronco que só você ouve. É comum depois de som alto. Se persistir, for só de um lado ou vier com mudança na audição, procure um profissional.",
    t6Title: "Quando procurar ajuda",
    t6Body: "Perda auditiva súbita é urgente — procure atendimento profissional no mesmo dia. Também procure ajuda em caso de dor, secreção, tontura, zumbido persistente ou dificuldade para acompanhar conversas.",
    calcTitle: "Calculadora de dose de ruído",
    calcHint: "Adicione situações com nível e tempo estimados. A estimativa usa a regra de 85 dB(A) / 8 h com troca de 3 dB: cada +3 dB corta o tempo permitido pela metade.",
    fName: "Nome da situação", fDb: "Nível (dB, 30–140)", fMinutes: "Minutos (até 1440)",
    add: "Adicionar situação", resetDemo: "Recarregar dia da demo",
    situations: "Situações", allowed: "Permitido", dose: "Dose",
    minutesUnit: "min",
    summaryTitle: "Resumo da dose",
    totalDose: "Dose total (estimativa)",
    band: "Faixa",
    loudest: "Situação mais alta",
    totalMinutes: "Tempo total",
    situationCount: "Situações",
    tipsTitle: "Dicas simples",
    noTips: "Sem dicas específicas para estas situações — mantenha o volume confortável.",
    band_low: "Baixa", band_moderate: "Moderada", band_high: "Alta", band_very_high: "Muito alta",
    tip_keep_distance: "Mantenha distância de fontes muito altas.",
    tip_ear_protection: "Use protetores auriculares a partir de 85 dB.",
    tip_take_breaks: "Faça pausas em silêncio em períodos longos e altos.",
    tip_lower_volume: "Abaixe o volume quando ele estiver sob seu controle.",
    tip_limit_time: "Limite o tempo em níveis altos — a dose se acumula.",
    error: "Não foi possível calcular. Confira os valores (dB 30–140, minutos até 1440) e tente de novo.",
    loading: "Carregando o dia da demo…",
    disclaimerTitle: "Limites honestos — leia, por favor",
    disclaimer: "Apenas orientação em linguagem simples — não é aconselhamento médico nem diagnóstico e não substitui otorrino, fonoaudiólogo ou audiologista. Perda auditiva súbita: procure atendimento profissional com urgência, no mesmo dia. Zumbido persistente: procure um profissional. A calculadora de dose de ruído é uma estimativa educacional, não uma medição.",
    footer: "ARA 1141 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Guía de Audición",
    subtitle: "La audición en lenguaje sencillo, y una estimación simple de cómo se acumula el ruido.",
    kicker: "Ecualizador verde azulado · solo local",
    eqTitle: "Tu día como un ecualizador",
    eqHint: "Cada barra es una situación; su altura es proporcional a su nivel en decibeles (dB). La línea discontinua marca 85 dB.",
    topicsTitle: "La audición, en lenguaje sencillo",
    topicsHint: "Guías cortas para leer en un minuto: sin jerga, sin diagnóstico.",
    t1Title: "Cómo funciona la audición",
    t1Body: "Las ondas sonoras entran en el oído, mueven el tímpano y tres huesecillos, y llegan a células delicadas del oído interno. Ellas convierten la vibración en señales que el cerebro lee como sonido.",
    t2Title: "El ruido y tus oídos",
    t2Body: "El sonido alto durante mucho tiempo puede cansar o dañar las células delicadas del oído interno. Un zumbido o la audición apagada tras un evento alto es señal de que tus oídos recibieron demasiado.",
    t3Title: "Protege tus oídos",
    t3Body: "Baja el volumen, aléjate de las fuentes altas, haz pausas en silencio y usa tapones u orejeras en trabajos o eventos ruidosos. La protección solo funciona si ajusta bien y se usa todo el tiempo.",
    t4Title: "Audífonos, sin complicaciones",
    t4Body: "Un audífono hace los sonidos más altos y claros para tu audición; no devuelve la audición a como era. Un profesional lo ajusta para ti, y acostumbrarse lleva práctica.",
    t5Title: "Tinnitus en palabras sencillas",
    t5Body: "El tinnitus es un pitido, zumbido o siseo que solo tú oyes. Es común tras un sonido alto. Si persiste, es de un solo oído o viene con un cambio en la audición, acude a un profesional.",
    t6Title: "Cuándo buscar ayuda",
    t6Body: "La pérdida auditiva súbita es urgente: busca atención profesional el mismo día. También busca ayuda si hay dolor, secreción, mareos, zumbido persistente o dificultad para seguir conversaciones.",
    calcTitle: "Calculadora de dosis de ruido",
    calcHint: "Añade situaciones con nivel y tiempo estimados. La estimación usa la regla de 85 dB(A) / 8 h con intercambio de 3 dB: cada +3 dB reduce el tiempo permitido a la mitad.",
    fName: "Nombre de la situación", fDb: "Nivel (dB, 30–140)", fMinutes: "Minutos (hasta 1440)",
    add: "Añadir situación", resetDemo: "Recargar el día de la demo",
    situations: "Situaciones", allowed: "Permitido", dose: "Dosis",
    minutesUnit: "min",
    summaryTitle: "Resumen de la dosis",
    totalDose: "Dosis total (estimación)",
    band: "Nivel",
    loudest: "Situación más alta",
    totalMinutes: "Tiempo total",
    situationCount: "Situaciones",
    tipsTitle: "Consejos sencillos",
    noTips: "Sin consejos específicos para estas situaciones: mantén un volumen cómodo.",
    band_low: "Bajo", band_moderate: "Moderado", band_high: "Alto", band_very_high: "Muy alto",
    tip_keep_distance: "Mantén la distancia de las fuentes muy altas.",
    tip_ear_protection: "Usa tapones u orejeras desde 85 dB.",
    tip_take_breaks: "Haz pausas en silencio en tramos largos y altos.",
    tip_lower_volume: "Baja el volumen cuando esté bajo tu control.",
    tip_limit_time: "Limita el tiempo en niveles altos: la dosis se acumula.",
    error: "No se pudo calcular. Revisa los valores (dB 30–140, minutos hasta 1440) e inténtalo de nuevo.",
    loading: "Cargando el día de la demo…",
    disclaimerTitle: "Límites honestos: léelo, por favor",
    disclaimer: "Solo orientación en lenguaje sencillo; no es consejo médico ni diagnóstico y no sustituye a un otorrino, audiólogo o logopeda. Pérdida auditiva súbita: busca atención profesional con urgencia, el mismo día. Tinnitus persistente: acude a un profesional. La calculadora de dosis de ruido es una estimación educativa, no una medición.",
    footer: "ARA 1141 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1141 · Hearing Guide</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#e6fff8;
    background:radial-gradient(900px 500px at 85% -10%,rgba(45,212,191,.28),transparent 60%),
               radial-gradient(700px 500px at -10% 60%,rgba(20,184,166,.18),transparent 60%),
               linear-gradient(160deg,#04120f,#071d19 55%,#04100e);min-height:100vh}
  .wrap{max-width:1180px;margin:0 auto;padding:28px 20px 48px}
  header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
  .kicker{display:inline-block;padding:5px 14px;border:1px solid rgba(45,212,191,.55);border-radius:999px;
    color:#5eead4;font-size:.82rem;letter-spacing:.08em;text-transform:uppercase}
  h1{font-size:clamp(2.2rem,6vw,3.6rem);margin:12px 0 6px;line-height:1.02}
  h1 .n{background:linear-gradient(90deg,#2dd4bf,#99f6e4);-webkit-background-clip:text;background-clip:text;color:transparent}
  .sub{color:#a7d8cd;font-size:1.08rem;max-width:640px;margin:0}
  .langs{display:flex;gap:6px;padding:6px;border-radius:999px;background:rgba(13,46,40,.72);
    border:1px solid rgba(45,212,191,.35);backdrop-filter:blur(10px)}
  .langs button{border:0;border-radius:999px;padding:8px 18px;background:transparent;color:#a7d8cd;
    font-weight:700;cursor:pointer;font-size:.95rem}
  .langs button.on{background:linear-gradient(90deg,#14b8a6,#2dd4bf);color:#03211c}
  .card{background:rgba(10,38,33,.66);border:1px solid rgba(45,212,191,.28);border-radius:24px;
    padding:22px;margin-top:22px;backdrop-filter:blur(12px);box-shadow:0 18px 44px rgba(0,0,0,.42)}
  h2{margin:0 0 6px;font-size:1.45rem}
  .hint{color:#a7d8cd;margin:0 0 16px}
  .eq{position:relative;display:flex;align-items:flex-end;gap:clamp(8px,2.4vw,26px);
    height:300px;padding:34px 10px 0;border-bottom:2px solid rgba(45,212,191,.4)}
  .eq .line85{position:absolute;left:0;right:0;bottom:calc((85/140)*266px);border-top:2px dashed rgba(251,191,36,.75)}
  .eq .line85 span{position:absolute;right:4px;top:-22px;color:#fcd34d;font-weight:700;font-size:.85rem}
  .bar{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}
  .bar .fill{width:min(64px,86%);border-radius:12px 12px 4px 4px;
    background:linear-gradient(180deg,#99f6e4,#2dd4bf 45%,#0f766e);
    box-shadow:0 0 22px rgba(45,212,191,.45);transition:height .5s ease}
  .bar.hot .fill{background:linear-gradient(180deg,#fde68a,#f59e0b 55%,#b45309);box-shadow:0 0 22px rgba(245,158,11,.45)}
  .bar .db{font-size:clamp(1rem,2.6vw,1.5rem);font-weight:800;margin-bottom:6px}
  .labels{display:flex;gap:clamp(8px,2.4vw,26px);padding:10px 10px 0}
  .labels div{flex:1 1 0;min-width:0;text-align:center;color:#a7d8cd;font-size:.86rem;overflow-wrap:anywhere}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px}
  .topic{background:rgba(8,30,26,.75);border:1px solid rgba(45,212,191,.24);border-radius:18px;padding:18px}
  .topic .num{display:inline-block;padding:3px 12px;border-radius:999px;background:rgba(45,212,191,.16);
    color:#5eead4;font-weight:800;font-size:.8rem;margin-bottom:10px}
  .topic h3{margin:0 0 8px;font-size:1.12rem}
  .topic p{margin:0;color:#c8ece2;line-height:1.55}
  .stats{display:flex;flex-wrap:wrap;gap:14px}
  .stat{flex:1 1 160px;background:rgba(8,30,26,.75);border:1px solid rgba(45,212,191,.24);
    border-radius:18px;padding:16px}
  .stat .v{font-size:clamp(1.7rem,4.5vw,2.6rem);font-weight:800;line-height:1.05}
  .stat .k{color:#a7d8cd;font-size:.88rem;margin-top:4px}
  .pill{display:inline-block;padding:5px 14px;border-radius:999px;font-weight:700;font-size:.88rem;
    background:rgba(45,212,191,.16);color:#5eead4;border:1px solid rgba(45,212,191,.45)}
  .pill.warn{background:rgba(245,158,11,.16);color:#fcd34d;border-color:rgba(245,158,11,.55)}
  .pill.bad{background:rgba(248,113,113,.16);color:#fca5a5;border-color:rgba(248,113,113,.55)}
  table{width:100%;border-collapse:collapse;margin-top:8px}
  th,td{padding:9px 8px;text-align:left;border-bottom:1px solid rgba(45,212,191,.16);overflow-wrap:anywhere}
  th{color:#5eead4;font-size:.85rem;text-transform:uppercase;letter-spacing:.05em}
  .tips{display:flex;flex-wrap:wrap;gap:10px}
  form{display:flex;flex-wrap:wrap;gap:12px;align-items:end}
  label{display:flex;flex-direction:column;gap:6px;color:#a7d8cd;font-size:.9rem;flex:1 1 170px;min-width:0}
  input{padding:12px 14px;border-radius:14px;border:1px solid rgba(45,212,191,.4);
    background:rgba(4,20,17,.85);color:#e6fff8;font-size:1rem;width:100%}
  .btn{border:0;border-radius:999px;padding:13px 24px;font-weight:800;cursor:pointer;font-size:1rem;
    background:linear-gradient(90deg,#14b8a6,#2dd4bf);color:#03211c}
  .btn.ghost{background:transparent;color:#5eead4;border:1px solid rgba(45,212,191,.55)}
  .err{color:#fca5a5;min-height:1.2em}
  .disclaimer{border-color:rgba(251,191,36,.6);background:rgba(46,32,6,.55)}
  .disclaimer p{color:#fde9c8;line-height:1.6;margin:0}
  footer{color:#7fb3a6;text-align:center;margin-top:30px;font-size:.92rem}
  @media (max-width:640px){.eq{height:230px}.card{padding:16px}th,td{padding:7px 5px;font-size:.92rem}}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="kicker" data-i18n="kicker"></span>
      <h1><span class="n">ARA 1141</span> · <span data-i18n="title"></span></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
    </nav>
  </header>

  <section class="card">
    <h2 data-i18n="eqTitle"></h2>
    <p class="hint" data-i18n="eqHint"></p>
    <div class="eq" id="eq"><div class="line85"><span>85 dB</span></div></div>
    <div class="labels" id="eqLabels"></div>
    <p class="hint" id="loading" data-i18n="loading"></p>
  </section>

  <section class="card">
    <h2 data-i18n="summaryTitle"></h2>
    <div class="stats">
      <div class="stat"><div class="v" id="stDose">—</div><div class="k" data-i18n="totalDose"></div></div>
      <div class="stat"><div class="v" id="stBand">—</div><div class="k" data-i18n="band"></div></div>
      <div class="stat"><div class="v" id="stLoud">—</div><div class="k" data-i18n="loudest"></div></div>
      <div class="stat"><div class="v" id="stTime">—</div><div class="k" data-i18n="totalMinutes"></div></div>
      <div class="stat"><div class="v" id="stCount">—</div><div class="k" data-i18n="situationCount"></div></div>
    </div>
    <h2 style="margin-top:22px" data-i18n="situations"></h2>
    <table><thead><tr>
      <th data-i18n="fName"></th><th>dB</th><th data-i18n="fMinutes"></th>
      <th data-i18n="allowed"></th><th data-i18n="dose"></th>
    </tr></thead><tbody id="rows"></tbody></table>
    <h2 style="margin-top:22px" data-i18n="tipsTitle"></h2>
    <div class="tips" id="tips"></div>
  </section>

  <section class="card">
    <h2 data-i18n="calcTitle"></h2>
    <p class="hint" data-i18n="calcHint"></p>
    <form id="addForm">
      <label><span data-i18n="fName"></span><input id="inName" required maxlength="80"></label>
      <label><span data-i18n="fDb"></span><input id="inDb" type="number" min="30" max="140" step="1" required></label>
      <label><span data-i18n="fMinutes"></span><input id="inMin" type="number" min="1" max="1440" step="1" required></label>
      <button class="btn" type="submit" data-i18n="add"></button>
      <button class="btn ghost" type="button" id="reset" data-i18n="resetDemo"></button>
    </form>
    <p class="err" id="err"></p>
  </section>

  <section class="card">
    <h2 data-i18n="topicsTitle"></h2>
    <p class="hint" data-i18n="topicsHint"></p>
    <div class="grid" id="topics"></div>
  </section>

  <section class="card disclaimer">
    <h2 data-i18n="disclaimerTitle"></h2>
    <p data-i18n="disclaimer"></p>
  </section>

  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
const I18N = JSON.parse(document.getElementById("i18n-data").textContent);
let lang = localStorage.getItem("ara1141-lang") || "en";
if (!I18N[lang]) lang = "en";
let situations = [];
let result = null;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function t(k){ return I18N[lang][k] || k; }

function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1141 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  $("topics").innerHTML = [1,2,3,4,5,6].map((i) =>
    '<article class="topic"><span class="num">0' + i + '</span><h3>' + esc(t("t"+i+"Title")) +
    "</h3><p>" + esc(t("t"+i+"Body")) + "</p></article>").join("");
  if (!result) return;
  $("loading").style.display = "none";
  const eq = $("eq");
  eq.querySelectorAll(".bar").forEach((b) => b.remove());
  for (const s of result.situations) {
    const bar = document.createElement("div");
    bar.className = "bar" + (s.db >= 85 ? " hot" : "");
    const pct = Math.max(4, (s.db / 140) * 100);
    bar.innerHTML = '<div class="db">' + s.db + '</div><div class="fill" style="height:' + pct + '%"></div>';
    eq.appendChild(bar);
  }
  $("eqLabels").innerHTML = result.situations.map((s) =>
    "<div>" + esc(s.name) + "<br>" + s.minutes + " " + esc(t("minutesUnit")) + "</div>").join("");
  $("stDose").textContent = result.totalDosePct + "%";
  const bandCls = result.band === "very_high" ? "pill bad" : result.band === "high" ? "pill warn" : "pill";
  $("stBand").innerHTML = '<span class="' + bandCls + '">' + esc(t("band_" + result.band)) + "</span>";
  $("stLoud").textContent = result.loudest.db + " dB";
  $("stLoud").title = result.loudest.name;
  $("stTime").textContent = result.totalMinutes + " " + t("minutesUnit");
  $("stCount").textContent = result.situationCount;
  $("rows").innerHTML = result.situations.map((s) =>
    "<tr><td>" + esc(s.name) + "</td><td>" + s.db + "</td><td>" + s.minutes + "</td><td>" +
    (s.allowedMinutes > 1440 ? "&gt;1440" : s.allowedMinutes) + " " + esc(t("minutesUnit")) + "</td><td>" + s.dosePct + "%</td></tr>").join("");
  $("tips").innerHTML = result.tips.length
    ? result.tips.map((c) => '<span class="pill">' + esc(t("tip_" + c)) + "</span>").join("")
    : '<span class="pill">' + esc(t("noTips")) + "</span>";
}

async function calculate(){
  const r = await fetch("/api/guide", { method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ situations }) });
  if (!r.ok) throw new Error("bad");
  result = await r.json();
  render();
}
async function loadDemo(){
  const r = await fetch("/api/demo");
  result = await r.json();
  situations = result.situations.map((s) => ({ name: s.name, db: s.db, minutes: s.minutes }));
  render();
}
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  localStorage.setItem("ara1141-lang", lang);
  render();
}));
$("addForm").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  $("err").textContent = "";
  situations = situations.concat([{ name: $("inName").value.trim(),
    db: Number($("inDb").value), minutes: Number($("inMin").value) }]);
  try { await calculate(); $("inName").value = ""; }
  catch { situations.pop(); $("err").textContent = t("error"); }
});
$("reset").addEventListener("click", () => { $("err").textContent = ""; loadDemo(); });
render();
loadDemo().catch(() => { $("err").textContent = t("error"); });
</script>
</body>
</html>
`;
}
