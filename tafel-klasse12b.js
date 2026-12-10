/* ===============================================================
   Tafelbilder Klasse 1/2 – Teil 2 (auf Basis von tafel-erklaer.js)
   Lesemaler · Wort-Werkstatt · Rechengeschichten · Zahlenmauern · Legespiel · Memory · Klassen-Aquarium
   =============================================================== */
(function(){
"use strict";
const ET = window.ErklaerTafel; if (!ET) return;
const { L, stepper, wahl } = ET;
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nimm = l => l[Math.floor(Math.random() * l.length)];
const misch = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function zieher(liste){ let rest = []; return () => { if (!rest.length) rest = misch(liste); return rest.pop(); }; }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const CSS = `
.ek-bild:has(> .kb){ align-items:flex-start; overflow-y:auto; }
.kb{ margin:auto 0; }
.kb{ display:flex; flex-direction:column; align-items:center; gap:14px; width:100%; }
.kb-rueck{ border-radius:14px; padding:10px 14px; font-weight:800; font-size:clamp(16px,2.2vmin,24px); line-height:1.4; width:100%; box-sizing:border-box; max-width:760px; text-align:center; }
.kb-rueck.ok{ background:#e8f5ec; color:#1f5e3a; } .kb-rueck.nein{ background:#fdecea; color:#7a2a24; }
.kb-k{ font:900 18px "Nunito",sans-serif; border:0; border-radius:999px; padding:11px 22px; background:#2f4a1f; color:#fff; cursor:pointer; min-height:48px; }
.kb-k.hell{ background:#eef2f6; color:#2f4a1f; } .kb-k.gruen{ background:#2e8b57; } .kb-k.lila{ background:#7a5a9e; }
.kb-knoepfe{ display:flex; gap:8px; flex-wrap:wrap; justify-content:center; }
.kb-wort{ font:700 clamp(40px,9vmin,110px) "Andika","Nunito",sans-serif; color:#2f4a1f; letter-spacing:.03em; text-align:center; line-height:1.15; }
.kb-wort b{ color:#d1342b; }
.ek.kreide .kb-wort{ color:#fdfaf1; }
.kb-bild{ font-size:clamp(80px,17vmin,190px); line-height:1; }
.kb-wahl{ display:flex; flex-wrap:wrap; justify-content:center; gap:12px; }
.kb-wahl button{ font:700 clamp(28px,5.4vmin,64px) "Andika","Nunito",sans-serif; min-width:1.8em; min-height:1.4em; border:3px solid #c9d6e3; background:#fff; color:#2f4a1f; border-radius:18px; padding:.05em .45em; cursor:pointer; }
.kb-wahl button.ok{ border-color:#2e8b57; background:#e8f5ec; } .kb-wahl button.nein{ border-color:#d1342b; background:#fdecea; opacity:.75; }
.kb-wahl.text button{ font:900 clamp(18px,3vmin,32px) "Nunito",sans-serif; }
.ek.kreide .kb-wahl button{ background:rgba(255,255,255,.08); color:#fdfaf1; border-color:rgba(255,255,255,.3); }
.kb-satz{ font:700 clamp(24px,4.6vmin,54px) "Andika","Nunito",sans-serif; color:#2f4a1f; text-align:center; line-height:1.35; max-width:980px; }
.ek.kreide .kb-satz{ color:#fdfaf1; }
/* Lesemaler */
.lm{ display:flex; gap:14px; width:100%; align-items:flex-start; flex-wrap:wrap; justify-content:center; }
.lm svg{ flex:2 1 440px; min-width:0; max-width:640px; width:100%; height:auto; background:#f4fbff; border-radius:18px; border:3px solid #c9d6e3; }
.lm svg [data-x]{ cursor:pointer; }
.lm-saetze{ display:flex; flex-direction:column; gap:8px; flex:1 1 220px; max-width:640px; }
.lm-saetze div{ font:700 clamp(18px,3vmin,32px) "Andika","Nunito",sans-serif; background:#fff; border-radius:12px; padding:6px 12px; border-left:8px solid #c9d6e3; color:#1f2d36; }
.lm-saetze div.ok{ border-left-color:#2e8b57; background:#e8f5ec; } .lm-saetze div.nein{ border-left-color:#d1342b; background:#fdecea; }
.lm-farben{ display:flex; gap:8px; flex-wrap:wrap; justify-content:center; }
.lm-farben button{ width:clamp(46px,7vmin,66px); aspect-ratio:1; border-radius:50%; border:4px solid #fff; box-shadow:0 0 0 2px #c9d6e3; cursor:pointer; }
.lm-farben button.an{ box-shadow:0 0 0 5px #2f4a1f; transform:scale(1.08); }
.lm-farben button.radier{ background:#fff !important; font-size:24px; }
/* Puzzle */
.kb-leiste{ display:flex; flex-wrap:wrap; justify-content:center; gap:6px; min-height:clamp(64px,10vmin,110px); border-bottom:4px solid #c9d6e3; padding:6px 12px; min-width:min(100%,420px); }
.kb-kachel{ font:700 clamp(30px,6vmin,70px) "Andika","Nunito",sans-serif; background:#fff4d6; border:3px solid #e6c56a; color:#2f4a1f; border-radius:14px; width:1.35em; height:1.35em; display:inline-flex; align-items:center; justify-content:center; cursor:pointer; }
.kb-kachel.leer{ background:transparent; border-style:dashed; border-color:#c9d6e3; color:transparent; cursor:default; }
/* Rechengeschichten */
.rg-szene{ display:flex; align-items:center; justify-content:center; gap:18px; flex-wrap:wrap; background:#f4fbff; border-radius:18px; padding:14px; width:min(100%,860px); box-sizing:border-box; }
.rg-gruppe{ display:flex; flex-wrap:wrap; gap:6px; max-width:300px; justify-content:center; font-size:clamp(34px,6vmin,64px); line-height:1; }
.rg-gruppe.weg span{ opacity:.35; position:relative; }
.rg-gruppe.weg span::after{ content:"✕"; position:absolute; inset:0; display:flex; align-items:center; justify-content:center; color:#d1342b; font-size:.8em; font-weight:900; }
.rg-pfeil{ font:900 clamp(30px,5vmin,56px) "Nunito",sans-serif; color:#d17a1c; }
.rg-text{ font:700 clamp(20px,3.6vmin,42px) "Andika","Nunito",sans-serif; color:#1f2d36; text-align:center; line-height:1.4; max-width:900px; }
.ek.kreide .rg-text{ color:#fdfaf1; }
/* Zahlenmauer */
.zm{ display:flex; flex-direction:column; align-items:center; gap:6px; }
.zm-reihe{ display:flex; gap:6px; }
.zm-stein{ width:clamp(70px,11vmin,120px); height:clamp(54px,8vmin,86px); border:3px solid #a85b3b; background:#f6d7c3; border-radius:8px; display:flex; align-items:center; justify-content:center; font:900 clamp(26px,4.6vmin,48px) "Nunito",sans-serif; color:#5b2c16; cursor:default; font-variant-numeric:tabular-nums; }
.zm-stein.frei{ background:#fff; border-style:dashed; cursor:pointer; color:#1d5fa8; }
.zm-stein.aktiv{ box-shadow:0 0 0 4px #2f4a1f; }
.zm-stein.falsch{ border-color:#d1342b; background:#fdecea; color:#d1342b; } .zm-stein.richtig{ border-color:#2e8b57; background:#e8f5ec; color:#1f5e3a; }
.kb-tasten{ display:grid; grid-template-columns:repeat(6,1fr); gap:6px; width:min(100%,520px); }
.kb-tasten button{ font:900 clamp(20px,3.4vmin,32px) "Nunito",sans-serif; border:0; border-radius:14px; background:#f1ece2; color:#2f4a1f; min-height:52px; cursor:pointer; }
/* Legespiel */
.lg svg{ width:min(100%,620px); height:auto; max-height:50vh; touch-action:none; }
.lg-teile{ display:flex; gap:10px; flex-wrap:wrap; justify-content:center; }
.lg-teile button{ width:clamp(64px,10vmin,100px); aspect-ratio:1; border:3px solid #c9d6e3; background:#fff; border-radius:14px; cursor:pointer; padding:6px; }
.lg-teile button.an{ border-color:#2f4a1f; box-shadow:0 0 0 3px #2f4a1f; }
.lg-teile button.weg{ opacity:.2; cursor:default; }
.lg-teile svg{ width:100%; height:100%; }
/* Memory */
.mem{ display:grid; gap:10px; width:min(100%,860px); max-width:860px; }
.mem button{ aspect-ratio:1.1; border:0; border-radius:16px; cursor:pointer; background:linear-gradient(135deg,#2f4a1f,#557428); color:#fff; font:900 var(--memF, clamp(22px,4.4vmin,52px)) "Nunito",sans-serif; display:flex; align-items:center; justify-content:center; padding:4px; line-height:1.05; text-align:center; }
.mem button.auf{ background:#fff; color:#2f4a1f; box-shadow:inset 0 0 0 3px #c9d6e3; }
.mem button.weg{ background:#e8f5ec; color:#2e8b57; box-shadow:inset 0 0 0 3px #2e8b57; cursor:default; }
.mem button .pkt{ display:flex; flex-wrap:wrap; gap:3px; justify-content:center; max-width:80%; }
.mem button .pkt i{ width:.38em; height:.38em; border-radius:50%; background:#d1342b; display:block; }
.mem button .wb{ font-family:"Andika","Nunito",sans-serif; font-size:.7em; }
.mem-stand{ display:flex; flex-wrap:wrap; justify-content:center; gap:10px; font:900 clamp(16px,2.4vmin,24px) "Nunito",sans-serif; }
.mem-stand span{ background:#fff; border-radius:999px; padding:6px 16px; box-shadow:0 2px 8px rgba(0,0,0,.08); }
.mem-stand span.dran{ background:#2f4a1f; color:#fff; }
/* Aquarium */
.aq{ position:relative; width:min(100%,900px); aspect-ratio:1.8; border-radius:22px; overflow:hidden; background:linear-gradient(#8fd3f4,#2b7bb9 70%,#1d5a8a); border:6px solid #5b6f84; box-sizing:border-box; }
.aq .sand{ position:absolute; left:0; right:0; bottom:0; height:12%; background:linear-gradient(#f3dca2,#e0c27c); }
.aq .pflanze{ position:absolute; bottom:8%; width:4%; height:34%; background:linear-gradient(90deg,#2e8b57,#4caf6e); border-radius:50% 50% 0 0; transform-origin:bottom; animation:aqWiege 4s ease-in-out infinite alternate; }
@keyframes aqWiege{ from{ transform:rotate(-4deg); } to{ transform:rotate(4deg); } }
.aq .fisch{ position:absolute; width:9%; animation:aqSchwimm linear infinite; }
.aq .fisch svg{ width:100%; height:auto; display:block; }
@keyframes aqSchwimm{ 0%{ transform:translateX(0) scaleX(1); } 49%{ transform:translateX(var(--w)) scaleX(1); } 50%{ transform:translateX(var(--w)) scaleX(-1); } 99%{ transform:translateX(0) scaleX(-1); } 100%{ transform:translateX(0) scaleX(1); } }
.aq .blase{ position:absolute; bottom:10%; width:1.4%; aspect-ratio:1; border-radius:50%; border:2px solid rgba(255,255,255,.8); animation:aqBlase 5s linear infinite; }
@keyframes aqBlase{ from{ transform:translateY(0); opacity:1; } to{ transform:translateY(-900%); opacity:0; } }
.aq .neu{ animation:aqNeu 1.2s ease-out; }
@keyframes aqNeu{ from{ transform:scale(2.4); opacity:0; } }
.aq-zahl{ font:900 clamp(22px,4vmin,44px) "Nunito",sans-serif; color:#2f4a1f; }
.aq-fertig{ position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; background:rgba(255,255,255,.55); font:900 clamp(28px,6vmin,70px) "Nunito",sans-serif; color:#2f4a1f; text-align:center; }
.aq-fertig .schatz{ font-size:2em; animation:aqNeu 1s; }
`;
let cssDa = false;
function css(){ if (cssDa) return; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); cssDa = true; }
const rueck = r => r ? `<div class="kb-rueck ${r.ok ? "ok" : "nein"}">${r.text}</div>` : "";
const wahlKl = (o, w, soll) => w == null ? "" : o === soll ? "ok" : o === w ? "nein" : "";
// Aquarium: jede richtige Antwort in diesen Tafelbildern bringt einen Fisch
function richtig(){ try { const n = +(localStorage.getItem("lt-aquarium") || 0); localStorage.setItem("lt-aquarium", String(n + 1)); localStorage.setItem("lt-aquarium-neu", "1"); } catch (x) {} }
window.LT_AQUARIUM = { richtig };

/* =====================================================================
   1) Lesemaler
   ===================================================================== */
const FARBEN = { rot: "#e2453a", blau: "#2f78d0", gelb: "#f5c923", "grün": "#3aa15a", braun: "#8d5a35", orange: "#f08a24", lila: "#8e5bc7", grau: "#8a97a3" };
// [Ziel-ID, Satz-Vorlage (FARBE = Platzhalter), Stufe]
const LM_SAETZE = [
    ["sonne", "Male die Sonne FARBE an.", 1], ["dach", "Das Dach ist FARBE.", 1], ["tuer", "Die Tür ist FARBE.", 1], ["krone", "Der Baum hat eine FARBE Krone.", 1],
    ["wolke", "Male die Wolke FARBE an.", 1], ["katze", "Die Katze ist FARBE.", 1], ["vogel", "Der Vogel auf dem Dach ist FARBE.", 1], ["tisch", "Male den Tisch FARBE an.", 1],
    ["ball_auf", "Der Ball auf dem Tisch ist FARBE.", 2], ["ball_unter", "Der Ball unter dem Tisch ist FARBE.", 2], ["blume_l", "Die Blume links vom Haus ist FARBE.", 2], ["blume_r", "Die Blume rechts vom Haus ist FARBE.", 2],
    ["fenster", "Male das Fenster neben der Tür FARBE an.", 2], ["stamm", "Der Stamm vom Baum ist FARBE.", 1],
];
const ADJ = { rot: "rote", blau: "blaue", gelb: "gelbe", "grün": "grüne", braun: "braune", orange: "orange", lila: "lila", grau: "graue" };
function lmSatz(v, f){ return v.includes("eine FARBE") ? v.replace("FARBE", ADJ[f]) : v.replace("FARBE", f); }
const LS = { kap: "malen", malen: null, stufe: "1" };
function lmNeu(){
    const pool = LM_SAETZE.filter(s => s[2] <= +LS.stufe);
    let ziele = misch(pool).slice(0, 4);
    if (LS.stufe === "2"){ const pos = misch(LM_SAETZE.filter(s => s[2] === 2)).slice(0, 2); ziele = misch(pos.concat(misch(pool.filter(s => !pos.includes(s))).slice(0, 2))); }
    const farben = misch(Object.keys(FARBEN));
    LS.malen = { saetze: ziele.map((s, i) => ({ id: s[0], text: lmSatz(s[1], farben[i]), farbe: farben[i] })), farbe: farben[0], bemalt: {}, r: null, ergebnis: null };
}
function lmSzene(b){
    const f = id => b[id] ? FARBEN[b[id]] : "#ffffff";
    const g = (id, inner) => `<g data-x="o:${id}">${inner}</g>`;
    const st = `stroke="#2f2a1f" stroke-width="3" stroke-linejoin="round"`;
    return `<svg viewBox="0 0 800 480" aria-hidden="true">
        <rect x="0" y="420" width="800" height="60" fill="#cfe8b5"/>
        ${g("sonne", `<circle cx="90" cy="80" r="46" fill="${f("sonne")}" ${st}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(w => { const r = w * Math.PI / 180; return `<line x1="${90 + 56 * Math.cos(r)}" y1="${80 + 56 * Math.sin(r)}" x2="${90 + 74 * Math.cos(r)}" y2="${80 + 74 * Math.sin(r)}" stroke="#2f2a1f" stroke-width="3"/>`; }).join("")}`)}
        ${g("wolke", `<path d="M300 110 a30 30 0 0 1 40 -34 a40 40 0 0 1 72 6 a28 28 0 0 1 26 28 z" fill="${f("wolke")}" ${st}/>`)}
        ${g("stamm", `<rect x="122" y="280" width="36" height="140" fill="${f("stamm")}" ${st}/>`)}
        ${g("krone", `<circle cx="140" cy="230" r="80" fill="${f("krone")}" ${st}/>`)}
        ${g("katze", `<path d="M215 420 q-4 -44 20 -56 l-6 -22 l16 12 q10 -4 20 0 l16 -12 l-6 22 q24 12 20 56 z" fill="${f("katze")}" ${st}/><circle cx="244" cy="378" r="3" fill="#2f2a1f"/><circle cx="262" cy="378" r="3" fill="#2f2a1f"/><path d="M300 410 q30 -10 20 -40" fill="none" ${st}/>`)}
        ${g("tisch", `<rect x="330" y="318" width="190" height="16" fill="${f("tisch")}" ${st}/><rect x="344" y="334" width="12" height="86" fill="${f("tisch")}" ${st}/><rect x="494" y="334" width="12" height="86" fill="${f("tisch")}" ${st}/>`)}
        ${g("ball_auf", `<circle cx="420" cy="296" r="22" fill="${f("ball_auf")}" ${st}/><path d="M400 290 q20 10 40 0" fill="none" stroke="#2f2a1f" stroke-width="2"/>`)}
        ${g("ball_unter", `<circle cx="425" cy="398" r="22" fill="${f("ball_unter")}" ${st}/><path d="M405 392 q20 10 40 0" fill="none" stroke="#2f2a1f" stroke-width="2"/>`)}
        ${g("blume_l", `<line x1="565" y1="420" x2="565" y2="372" stroke="#3a7a3a" stroke-width="4"/><circle cx="565" cy="360" r="16" fill="${f("blume_l")}" ${st}/><circle cx="565" cy="360" r="5" fill="#f5c923"/>`)}
        ${g("haus", `<rect x="600" y="250" width="150" height="170" fill="#fffdf6" ${st}/>`)}
        ${g("dach", `<path d="M588 252 L675 170 L762 252 Z" fill="${f("dach")}" ${st}/>`)}
        ${g("vogel", `<path d="M660 168 q12 -16 26 -4 q8 -6 14 2 l-8 4 q-4 10 -18 10 q-12 0 -14 -12 z" fill="${f("vogel")}" ${st}/><circle cx="694" cy="164" r="2" fill="#2f2a1f"/>`)}
        ${g("tuer", `<rect x="650" y="340" width="44" height="80" fill="${f("tuer")}" ${st}/><circle cx="686" cy="382" r="3" fill="#2f2a1f"/>`)}
        ${g("fenster", `<rect x="706" y="290" width="34" height="34" fill="${f("fenster")}" ${st}/><line x1="723" y1="290" x2="723" y2="324" stroke="#2f2a1f" stroke-width="2"/>`)}
        <rect x="612" y="290" width="30" height="30" fill="#fff" ${st}/>
        ${g("blume_r", `<line x1="775" y1="420" x2="775" y2="372" stroke="#3a7a3a" stroke-width="4"/><circle cx="775" cy="360" r="16" fill="${f("blume_r")}" ${st}/><circle cx="775" cy="360" r="5" fill="#f5c923"/>`)}
    </svg>`;
}
const LK = {};
LK.malen = () => {
    if (!LS.malen) lmNeu();
    const s = LS.malen, erg = s.ergebnis;
    return { frage: "Lies jeden Satz genau. Wähle die Farbe und tippe ins Bild.",
        bild: `<div class="kb"><div class="lm">${lmSzene(s.bemalt)}
            <div class="lm-saetze">${s.saetze.map((z, i) => `<div class="${erg ? (erg[i] ? "ok" : "nein") : ""}">${i + 1}. ${esc(z.text)}</div>`).join("")}</div></div>
            <div class="lm-farben">${Object.entries(FARBEN).map(([n, c]) => `<button data-x="f:${n}" title="${n}" style="background:${c}" class="${s.farbe === n ? "an" : ""}"></button>`).join("")}<button class="radier ${s.farbe === "" ? "an" : ""}" data-x="f:" title="Radierer">🧽</button></div>
            <div class="kb-knoepfe"><button class="kb-k" data-a="pruefen">Prüfen ✓</button></div>${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Lies den <b>ganzen</b> Satz, bevor du malst. Achte auf kleine Wörter: <b>auf</b>, <b>unter</b>, <b>links</b>, <b>rechts</b>, <b>neben</b> – sie sagen dir, welches Ding gemeint ist.`,
        regler: wahl("stufe", [["1", "leicht"], ["2", "schwer: auf, unter, links, rechts"]], LS.stufe), schritte: [] };
};
LK.malen.x = (x, t, api) => {
    const s = LS.malen, [a, v] = x.split(":");
    if (a === "f") s.farbe = v;
    else if (a === "o" && v !== "haus"){ if (s.farbe) s.bemalt[v] = s.farbe; else delete s.bemalt[v]; s.ergebnis = null; s.r = null; }
    api.zeichnen();
};
LK.malen.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = LS.malen, ziele = s.saetze.map(z => z.id);
    s.ergebnis = s.saetze.map(z => s.bemalt[z.id] === z.farbe);
    const extra = Object.keys(s.bemalt).filter(id => !ziele.includes(id));
    const ok = s.ergebnis.every(Boolean) && !extra.length;
    if (ok) richtig();
    s.r = ok ? { ok: true, text: "Alles richtig gelesen und gemalt ✓" } : { ok: false, text: `${s.ergebnis.filter(x => !x).length ? `${s.ergebnis.filter(x => !x).length} ${s.ergebnis.filter(x => !x).length === 1 ? "Satz stimmt" : "Sätze stimmen"} noch nicht (rot). ` : ""}${extra.length ? "Etwas ist angemalt, das in keinem Satz steht. " : ""}Lies noch einmal genau.` };
    api.zeichnen();
};
LK.malen.neu = () => lmNeu();
LK.malen.set = () => lmNeu();
const lesemaler = ET.neu({ id: "lesemaler", titel: "Lesemaler", unter: "Klasse 1/2 · Lesen", hash: "lesemaler", speicher: "lt-lesemaler",
    kapitel: [["malen", "Lesen und malen"]], K: LK, S: LS, aufgebaut: css });

/* =====================================================================
   2) Wort-Werkstatt: Zauberwörter · Wörter-Puzzle · Quatschwörter · Echt oder Quatsch?
   ===================================================================== */
// Zauberwörter: [Startwort, Zielwort, Bild Ziel, Ablenker-Buchstaben]
const ZAUBER = [
    ["Maus", "Haus", "🏠", ["L", "R"]], ["Haus", "Maus", "🐁", ["L", "K"]], ["Hase", "Nase", "👃", ["V", "R"]], ["Nase", "Vase", "🏺", ["H", "R"]], ["Hund", "Mund", "👄", ["W", "R"]],
    ["Rose", "Hose", "👖", ["D", "L"]], ["Hose", "Dose", "🥫", ["R", "L"]], ["Tanne", "Wanne", "🛁", ["K", "P"]], ["Wanne", "Kanne", "🫖", ["T", "P"]], ["Kamm", "Lamm", "🐑", ["D", "S"]],
    ["Hand", "Sand", "🏖️", ["W", "L"]], ["Kuh", "Schuh", "👟", ["M", "D"]], ["Hahn", "Zahn", "🦷", ["K", "B"]], ["Zahn", "Hahn", "🐓", ["K", "B"]], ["Mund", "Hund", "🐕", ["R", "W"]],
];
// Puzzle-Wörter (kurz) mit Bild
const PUZZLE = [["Ball", "⚽"], ["Haus", "🏠"], ["Hund", "🐕"], ["Maus", "🐁"], ["Baum", "🌳"], ["Mond", "🌙"], ["Auto", "🚗"], ["Eis", "🍦"], ["Fisch", "🐟"], ["Hase", "🐇"],
    ["Kuh", "🐄"], ["Uhr", "🕐"], ["Igel", "🦔"], ["Ente", "🦆"], ["Sonne", "☀️"], ["Apfel", "🍎"], ["Rose", "🌹"], ["Katze", "🐈"], ["Zebra", "🦓"], ["Vogel", "🐦"], ["Tiger", "🐅"], ["Blume", "🌸"]];
const QSILBEN = ["la", "lo", "li", "ma", "mo", "mi", "ra", "ro", "ri", "ta", "to", "ti", "na", "no", "ni", "sa", "so", "pa", "pu", "fe", "fu", "ku", "ke", "bo", "be", "du", "da", "wi", "wa", "ze", "zu"];
const ECHT = ["Mama", "Papa", "Oma", "Rose", "Hose", "Name", "Tomate", "Banane", "Limo", "Sofa", "Rabe", "Nudel", "Kino", "Pirat", "Salat", "Lama", "Rakete", "Melone", "Tafel", "Feder"];
const WS = { kap: "zauber", zauber: { w: null, opts: [], wahl: null }, puzzle: { w: null, karten: [], leiste: [], r: null }, quatsch: { w: "", stufe: "2", pk: 0, pe: 0 }, echt: { w: "", echt: true, wahl: null } };
const WK = {};
const zz = zieher(ZAUBER), zpz = zieher(PUZZLE), zec = zieher(ECHT);
WK.zauber = () => {
    if (!WS.zauber.w) WK.zauber.neu();
    const s = WS.zauber, [start, ziel, bild] = s.w, neuB = ziel.slice(0, ziel.length - start.length + 1);
    const f = s.wahl != null, ok = s.wahl === neuB;
    const r = f ? (ok ? { ok: true, text: `Zauberei ✓ Aus <b>${start}</b> wird <b>${ziel}</b>!` } : { ok: false, text: `Das ergibt „${esc(s.wahl + start.slice(1))}“. Gesucht ist <b>${ziel}</b> – also <b>${neuB}</b>.` }) : null;
    return { frage: "Tausch den ersten Buchstaben – welches Wort passt zum Bild?",
        bild: `<div class="kb"><div class="kb-wort">${f ? `<b>${esc(s.wahl)}</b>${esc(start.slice(1))}` : `<b style="color:#9aa8b4">${esc(start.slice(0, 1))}</b>${esc(start.slice(1))}`}</div>
            <div class="kb-bild">${bild}</div>
            <div class="kb-wahl">${s.opts.map(o => `<button data-x="w:${o}" class="${wahlKl(o, s.wahl, neuB)}">${o}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Schon <b>ein</b> anderer Buchstabe macht ein neues Wort: <b>M</b>aus – <b>H</b>aus – <b>L</b>aus. Darum genau hinhören und genau lesen!`, schritte: [] };
};
WK.zauber.x = (x, t, api) => { const s = WS.zauber; if (s.wahl != null) return; s.wahl = x.slice(2); const [start, ziel] = s.w; if (s.wahl === ziel.slice(0, ziel.length - start.length + 1)) richtig(); api.zeichnen(); };
WK.zauber.neu = () => { const w = zz(), [start, ziel, , abl] = w, neuB = ziel.slice(0, ziel.length - start.length + 1); WS.zauber = { w, opts: misch([neuB].concat(abl.filter(a => a !== neuB))), wahl: null }; };

WK.puzzle = () => {
    if (!WS.puzzle.w) WK.puzzle.neu();
    const s = WS.puzzle, [w, bild] = s.w;
    return { frage: "Was ist auf dem Bild? Bring die Buchstaben in die richtige Reihenfolge.",
        bild: `<div class="kb"><div class="kb-bild">${bild}</div>
            <div class="kb-leiste">${s.leiste.map((k, i) => `<span class="kb-kachel" data-x="l:${i}">${esc(k)}</span>`).join("")}</div>
            <div class="kb-knoepfe" style="gap:10px">${s.karten.map((k, i) => k == null ? `<span class="kb-kachel leer">·</span>` : `<span class="kb-kachel" data-x="k:${i}">${esc(k)}</span>`).join("")}</div>${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Sprich das Wort langsam: Welchen Laut hörst du zuerst? Dann den nächsten … Nomen fangen mit einem <b>großen</b> Buchstaben an.`,
        schritte: [["Das Wort", w]], schritteTitel: "Lösung" };
};
WK.puzzle.x = (x, t, api) => {
    const s = WS.puzzle, [a, i] = x.split(":"); if (s.r && s.r.ok) return;
    if (a === "k"){ const k = s.karten[+i]; if (k == null) return; s.leiste.push(k); s.karten[+i] = null; }
    else { const k = s.leiste.splice(+i, 1)[0]; const fr = s.karten.indexOf(null); s.karten[fr] = k; }
    s.r = null;
    if (s.karten.every(k => k == null)){ const ok = s.leiste.join("") === s.w[0]; if (ok) richtig(); s.r = ok ? { ok: true, text: `Richtig ✓ <b>${s.w[0]}</b>` } : { ok: false, text: "So heißt das Wort noch nicht. Tippe oben einen Buchstaben an, dann wandert er zurück." }; }
    api.zeichnen();
};
WK.puzzle.neu = () => { const w = zpz(), b = [...w[0]]; let k = misch(b); let n = 0; while (k.join("") === w[0] && n++ < 10) k = misch(b); WS.puzzle = { w, karten: k, leiste: [], r: null }; };

function quatschWort(n){ let w = ""; for (let i = 0; i < n; i++) w += nimm(QSILBEN); if (Math.random() < .3) w += nimm(["n", "s", "l", "t"]); return w[0].toUpperCase() + w.slice(1); }
WK.quatsch = () => {
    const s = WS.quatsch; if (!s.w) s.w = quatschWort(+s.stufe);
    const [sa, sb] = window.tbSeiten ? window.tbSeiten() : ["Klasse", "🦉 Ella"];
    return { frage: "Quatschwort! Das gibt es gar nicht – darum muss man genau lesen.",
        bild: `<div class="kb"><div class="kb-wort" style="font-size:clamp(54px,12vmin,150px)">${esc(s.w)}</div>
            <div class="kb-knoepfe"><button class="kb-k gruen" data-a="pk">✓ richtig gelesen – Punkt für ${sa === "Klasse" ? "die Klasse" : sa}</button><button class="kb-k lila" data-a="pe">Punkt für ${sb === "Lehrkraft" ? "die Lehrkraft" : sb}</button></div>
            <div class="mem-stand"><span>${sa} ${s.pk}</span><span>${sb} ${s.pe}</span></div></div>`,
        merke: `<b>Merke</b>Bei Quatschwörtern hilft kein Raten. Lies Silbe für Silbe: <b>${esc(s.w.match(/[^aeiou]*[aeiou]+[nslt]?(?=[^aeiou]|$)|[^aeiou]*[aeiou]+/gi)?.join(" – ") || s.w)}</b>`,
        regler: wahl("stufe", [["2", "2 Silben"], ["3", "3 Silben"], ["4", "4 Silben"]], s.stufe), schritte: [] };
};
WK.quatsch.knopf = (a, t, api) => { const s = WS.quatsch; if (a === "pk"){ s.pk++; richtig(); } else if (a === "pe") s.pe++; else return; s.w = quatschWort(+s.stufe); api.zeichnen(); };
WK.quatsch.neu = () => { WS.quatsch.w = quatschWort(+WS.quatsch.stufe); };
WK.quatsch.set = () => WK.quatsch.neu();

WK.echt = () => {
    const s = WS.echt; if (!s.w) WK.echt.neu();
    const f = s.wahl != null, soll = s.echt ? "echt" : "quatsch";
    const r = f ? (s.wahl === soll ? { ok: true, text: `Richtig ✓ „${esc(s.w)}“ ist ${s.echt ? "ein echtes Wort" : "ein Quatschwort"}.` } : { ok: false, text: `Nicht ganz – „${esc(s.w)}“ ist ${s.echt ? "ein echtes Wort" : "ein Quatschwort"}.` }) : null;
    return { frage: "Echtes Wort oder Quatschwort? Lies genau!",
        bild: `<div class="kb"><div class="kb-wort" style="font-size:clamp(54px,12vmin,150px)">${esc(s.w)}</div>
            <div class="kb-wahl text"><button data-x="e:echt" class="${wahlKl("echt", s.wahl, soll)}">✔ echtes Wort</button><button data-x="e:quatsch" class="${wahlKl("quatsch", s.wahl, soll)}">🤪 Quatschwort</button></div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Erst Silbe für Silbe lesen, dann das ganze Wort. Kennst du es? Dann ist es echt.`, schritte: [] };
};
WK.echt.x = (x, t, api) => { const s = WS.echt; if (s.wahl != null) return; s.wahl = x.slice(2); if (s.wahl === (s.echt ? "echt" : "quatsch")) richtig(); api.zeichnen(); };
WK.echt.neu = () => {
    const echt = Math.random() < .5, v = zec();
    let w = v;
    if (!echt){ // fast ein echtes Wort: ein Selbstlaut ist vertauscht (Tomate → Tomote)
        const pos = [...v].map((c, i) => "aeiou".includes(c.toLowerCase()) ? i : -1).filter(i => i >= 0);
        const i = nimm(pos), alt = v[i].toLowerCase(), neu = nimm("aeiou".split("").filter(c => c !== alt));
        w = v.slice(0, i) + (i === 0 ? neu.toUpperCase() : neu) + v.slice(i + 1);
        if (ECHT.includes(w)) w = quatschWort(2);
    }
    WS.echt = { w, echt, wahl: null };
};
const wortwerkstatt = ET.neu({ id: "wortwerkstatt", titel: "Wort-Werkstatt", unter: "Klasse 1/2 · LRS", hash: "wortwerkstatt", speicher: "lt-wortwerkstatt",
    kapitel: [["zauber", "Zauberwörter"], ["puzzle", "Wörter-Puzzle"], ["quatsch", "Quatschwörter lesen"], ["echt", "Echt oder Quatsch?"]], K: WK, S: WS, aufgebaut: css });

/* =====================================================================
   3) Rechengeschichten
   ===================================================================== */
const GESCH = [
    { b: "🐦", plus: (a, b) => `Auf dem Zaun sitzen ${a} Vögel. ${b} Vögel fliegen dazu.`, minus: (a, b) => `Auf dem Zaun sitzen ${a} Vögel. ${b} Vögel fliegen weg.`, frage: "Wie viele Vögel sitzen jetzt auf dem Zaun?" },
    { b: "🍎", plus: (a, b) => `Im Korb liegen ${a} Äpfel. Mama legt ${b} Äpfel dazu.`, minus: (a, b) => `Im Korb liegen ${a} Äpfel. Die Kinder essen ${b} Äpfel.`, frage: "Wie viele Äpfel sind jetzt im Korb?" },
    { b: "🐟", plus: (a, b) => `Im Teich schwimmen ${a} Fische. ${b} Fische kommen dazu.`, minus: (a, b) => `Im Teich schwimmen ${a} Fische. ${b} Fische verstecken sich unter einem Stein.`, frage: "Wie viele Fische siehst du jetzt?" },
    { b: "🧒", plus: (a, b) => `Im Bus sitzen ${a} Kinder. An der Haltestelle steigen ${b} Kinder ein.`, minus: (a, b) => `Im Bus sitzen ${a} Kinder. An der Haltestelle steigen ${b} Kinder aus.`, frage: "Wie viele Kinder sitzen jetzt im Bus?" },
    { b: "🎈", plus: (a, b) => `Lena hat ${a} Luftballons. Sie bekommt ${b} Luftballons geschenkt.`, minus: (a, b) => `Lena hat ${a} Luftballons. ${b} Luftballons platzen.`, frage: "Wie viele Luftballons hat Lena jetzt?" },
    { b: "🍪", plus: (a, b) => `Auf dem Teller liegen ${a} Kekse. Opa legt ${b} Kekse dazu.`, minus: (a, b) => `Auf dem Teller liegen ${a} Kekse. Paul isst ${b} Kekse.`, frage: "Wie viele Kekse liegen jetzt auf dem Teller?" },
    { b: "🐞", plus: (a, b) => `Auf dem Blatt krabbeln ${a} Marienkäfer. ${b} Marienkäfer krabbeln dazu.`, minus: (a, b) => `Auf dem Blatt krabbeln ${a} Marienkäfer. ${b} Marienkäfer fliegen weg.`, frage: "Wie viele Marienkäfer sind jetzt auf dem Blatt?" },
];
const RS = { kap: "geschichte", bis: "10", geschichte: null };
function rgNeu(){
    const g = nimm(GESCH), op = Math.random() < .5 ? "+" : "−", bis = +RS.bis;
    let a, b; if (op === "+"){ a = zuf(1, bis - 1); b = zuf(1, bis - a); } else { a = zuf(2, bis); b = zuf(1, a - 1); }
    const e = op === "+" ? a + b : a - b;
    const richtigR = `${a} ${op} ${b}`;
    const falsch = new Set([op === "+" ? `${a} − ${b}` : `${a} + ${b}`, `${b} ${op} ${a}`, `${a} ${op} ${e}`]);
    falsch.delete(richtigR); if (op === "−") falsch.delete(`${b} − ${a}`);
    const opts = misch([richtigR].concat(misch([...falsch]).slice(0, 2)));
    RS.geschichte = { g, op, a, b, e, opts, wahl: null, stufe: 0 };
}
const RK = {};
RK.geschichte = () => {
    if (!RS.geschichte) rgNeu();
    const s = RS.geschichte, { g, op, a, b, e } = s, f = s.wahl != null, soll = `${a} ${op} ${b}`;
    const text = op === "+" ? g.plus(a, b) : g.minus(a, b);
    const reihe = n => Array.from({ length: n }, () => `<span>${g.b}</span>`).join("");
    const szene = op === "+" ? `<div class="rg-gruppe">${reihe(a)}</div><div class="rg-pfeil">+</div><div class="rg-gruppe">${reihe(b)}</div>`
        : `<div class="rg-gruppe">${reihe(a - b)}</div><div class="rg-gruppe weg">${reihe(b)}</div>`;
    const r = f ? (s.wahl === soll ? { ok: true, text: `Richtig ✓ ${soll} = <b>${e}</b>. ${g.frage.replace("Wie viele", "Es sind").replace("?", ".").replace(/^Es sind (\S+)/, `Es sind ${e} $1`)}` } : { ok: false, text: `Lies noch einmal: Kommen welche <b>dazu</b> (plus) oder gehen welche <b>weg</b> (minus)? Die Rechnung ist ${soll} = ${e}.` }) : null;
    return { frage: "Lies die Geschichte. Welche Rechnung passt?",
        bild: `<div class="kb"><div class="rg-text">${esc(text)} <b>${esc(g.frage)}</b></div><div class="rg-szene">${szene}</div>
            <div class="kb-wahl text">${s.opts.map(o => `<button data-x="r:${o}" class="${wahlKl(o, s.wahl, soll)}">${o}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Frag dich: Werden es <b>mehr</b> (dazu, kommen, bekommt) → <b>plus</b>. Werden es <b>weniger</b> (weg, essen, aussteigen, platzen) → <b>minus</b>. Zum Schluss: Antwortsatz sagen!`,
        regler: wahl("bis", [["10", "bis 10"], ["20", "bis 20"]], RS.bis),
        schritte: [["Rechnung", `${soll} = ${e}`], ["Antwort", g.frage.replace("Wie viele", `Es sind ${e}`).replace(/ jetzt.*\?$/, " jetzt.").replace("?", ".")]], schritteTitel: "Lösung" };
};
RK.geschichte.x = (x, t, api) => { const s = RS.geschichte; if (s.wahl != null) return; s.wahl = x.slice(2); if (s.wahl === `${s.a} ${s.op} ${s.b}`) richtig(); api.zeichnen(); };
RK.geschichte.neu = () => rgNeu();
RK.geschichte.set = () => rgNeu();
const rechengeschichten = ET.neu({ id: "rechengeschichten", titel: "Rechengeschichten", unter: "Klasse 1/2", hash: "rechengeschichten", speicher: "lt-rechengeschichten",
    kapitel: [["geschichte", "Welche Rechnung passt?"]], K: RK, S: RS, aufgebaut: css });

/* =====================================================================
   4) Zahlenmauern
   ===================================================================== */
const MS = { kap: "mauer", mauer: null, hoehe: "3", bis: "20", art: "unten" };
function mauerNeu(){
    const h = +MS.hoehe, bis = +MS.bis;
    let unten, reihen;
    do {
        unten = Array.from({ length: h }, () => zuf(0, Math.floor(bis / (h === 3 ? 4 : 8))));
        reihen = [unten]; for (let r = 1; r < h; r++){ const p = reihen[r - 1]; reihen.push(p.slice(1).map((v, i) => v + p[i])); }
    } while (reihen[h - 1][0] > bis || reihen[h - 1][0] < 4);
    // welche Steine sind vorgegeben?
    const frei = new Set();
    reihen.forEach((r, ri) => r.forEach((v, i) => frei.add(ri + ":" + i)));
    let vor;
    if (MS.art === "unten") vor = reihen[0].map((v, i) => "0:" + i);
    else { // Knobel: Spitze + einige Steine, so dass es eindeutig lösbar bleibt
        vor = [(h - 1) + ":0"]; if (h === 3) vor.push("0:0", "1:1"); else vor.push("0:0", "0:2", "1:1", "2:1");
    }
    vor.forEach(k => frei.delete(k));
    MS.mauer = { reihen, frei: [...frei], ein: {}, aktiv: [...frei][0] || null, r: null, pruef: false };
}
const MK = {};
MK.mauer = () => {
    if (!MS.mauer) mauerNeu();
    const s = MS.mauer, h = s.reihen.length;
    let html = `<div class="zm">`;
    for (let ri = h - 1; ri >= 0; ri--){
        html += `<div class="zm-reihe">` + s.reihen[ri].map((v, i) => {
            const k = ri + ":" + i, frei = s.frei.includes(k), e = s.ein[k];
            const kl = frei ? `frei ${s.aktiv === k ? "aktiv" : ""} ${s.pruef ? (+e === v ? "richtig" : "falsch") : ""}` : "";
            return `<div class="zm-stein ${kl}" ${frei ? `data-x="s:${k}"` : ""}>${frei ? (e ?? "") : v}</div>`;
        }).join("") + `</div>`;
    }
    html += `</div>`;
    return { frage: "Zahlenmauer: Zwei Steine nebeneinander ergeben zusammen den Stein darüber. Tippe einen leeren Stein an.",
        bild: `<div class="kb">${html}
            <div class="kb-tasten">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(z => `<button data-x="t:${z}">${z}</button>`).join("")}<button data-x="t:weg">⌫</button><button data-x="t:ok" style="background:#2f4a1f;color:#fff">✓</button></div>${rueck(s.r)}</div>`,
        merke: MS.art === "unten" ? `<b>Merke</b>Rechne von unten nach oben: <b>linker Stein + rechter Stein = Stein darüber</b>.` : `<b>Merke: Knobeln</b>Wenn oben und ein Stein unten bekannt sind, rechne <b>minus</b>: Stein darüber − bekannter Stein = fehlender Stein.`,
        regler: wahl("hoehe", [["3", "3 Reihen"], ["4", "4 Reihen"]], MS.hoehe) + wahl("bis", [["10", "bis 10"], ["20", "bis 20"], ["100", "bis 100"]], MS.bis) + wahl("art", [["unten", "unten vorgegeben"], ["knobel", "Knobel-Mauer"]], MS.art),
        schritte: [["Spitze", String(s.reihen[h - 1][0])]], schritteTitel: "Lösung" };
};
MK.mauer.x = (x, t, api) => {
    const s = MS.mauer, [a, v] = [x.slice(0, 1), x.slice(2)];
    if (a === "s"){ s.aktiv = v; }
    else if (s.aktiv){
        if (v === "ok"){
            s.pruef = true;
            const falsch = s.frei.filter(k => { const [ri, i] = k.split(":").map(Number); return +s.ein[k] !== s.reihen[ri][i]; });
            const leer = s.frei.filter(k => s.ein[k] == null || s.ein[k] === "").length;
            if (!falsch.length) richtig();
            s.r = !falsch.length ? { ok: true, text: "Die Mauer steht ✓ Alles richtig gerechnet." } : { ok: false, text: leer ? `Es sind noch ${leer} Steine leer.` : `${falsch.length} ${falsch.length === 1 ? "Stein stimmt" : "Steine stimmen"} noch nicht (rot).` };
        } else {
            s.pruef = false; s.r = null;
            const alt = String(s.ein[s.aktiv] ?? "");
            s.ein[s.aktiv] = v === "weg" ? alt.slice(0, -1) : (alt + v).slice(0, 3);
        }
    }
    api.zeichnen();
};
MK.mauer.neu = () => mauerNeu();
MK.mauer.set = () => mauerNeu();
const zahlenmauer = ET.neu({ id: "zahlenmauer", titel: "Zahlenmauern", unter: "Klasse 1–3", hash: "zahlenmauer", speicher: "lt-zahlenmauer",
    kapitel: [["mauer", "Zahlenmauer"]], K: MK, S: MS, aufgebaut: css });

/* =====================================================================
   5) Legespiel: Formen in eine Figur legen (antippen, drehen, ablegen)
   ===================================================================== */
// Teile auf einem Raster (Einheit 1): Quadrat q, Dreieck d (rechtwinklig, 4 Lagen), Rechteck r (2×1, 2 Lagen), großes Dreieck D (2×2)
function teilPunkte(typ, rot, x, y){
    const P = {
        q: [[0, 0], [1, 0], [1, 1], [0, 1]],
        d: [[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[1, 0], [1, 1], [0, 1]], [[0, 0], [1, 1], [0, 1]]][rot % 4],
        r: rot % 2 ? [[0, 0], [1, 0], [1, 2], [0, 2]] : [[0, 0], [2, 0], [2, 1], [0, 1]],
        D: [[[0, 2], [2, 2], [1, 0]], [[0, 0], [2, 0], [1, 2]], [[0, 0], [0, 2], [2, 1]], [[2, 0], [2, 2], [0, 1]]][rot % 4],
    }[typ];
    return P.map(([a, b]) => [a + x, b + y]);
}
const LAGEN = { q: 1, d: 4, r: 2, D: 4 };
const FIGUREN = {
    haus: { name: "Haus", w: 4, h: 4, teile: [["D", 0, 1, 0], ["q", 0, 1, 2], ["q", 0, 2, 2], ["r", 0, 1, 3]] },
    boot: { name: "Boot", w: 5, h: 3, teile: [["D", 2, 2, 0], ["r", 0, 1, 2], ["q", 0, 3, 2], ["d", 1, 0, 2], ["d", 0, 4, 2]] },
    rakete: { name: "Rakete", w: 4, h: 5, teile: [["D", 0, 1, 0], ["r", 1, 1, 2], ["r", 1, 2, 2], ["d", 2, 0, 3], ["d", 3, 3, 3]] },
    fisch: { name: "Fisch", w: 5, h: 2, teile: [["D", 3, 0, 0], ["q", 0, 2, 0], ["q", 0, 2, 1], ["D", 3, 3, 0]] },
};
const TFARBE = ["#e2453a", "#2f78d0", "#f5c923", "#3aa15a", "#8e5bc7", "#f08a24"];
const GS = { kap: "legen", figur: "haus", legen: null };
function legenNeu(){
    const f = FIGUREN[GS.figur];
    GS.legen = { teile: f.teile.map((t, i) => ({ typ: t[0], rot: zuf(0, LAGEN[t[0]] - 1), farbe: TFARBE[i % 6], ziel: t, liegt: false })), wahl: null, r: null };
}
const GK = {};
GK.legen = () => {
    if (!GS.legen) legenNeu();
    const s = GS.legen, f = FIGUREN[GS.figur], E = 100, R = 20, W = f.w * E + 2 * R, H = f.h * E + 2 * R;
    const poly = (pts, fill, extra) => `<polygon points="${pts.map(([a, b]) => `${R + a * E},${R + b * E}`).join(" ")}" ${fill} ${extra || ""}/>`;
    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    for (let x = 0; x <= f.w; x++) svg += `<line x1="${R + x * E}" y1="${R}" x2="${R + x * E}" y2="${R + f.h * E}" stroke="#e3e9ef" stroke-width="2"/>`;
    for (let y = 0; y <= f.h; y++) svg += `<line x1="${R}" y1="${R + y * E}" x2="${R + f.w * E}" y2="${R + y * E}" stroke="#e3e9ef" stroke-width="2"/>`;
    f.teile.forEach((t, i) => { const p = teilPunkte(t[0], t[1], t[2], t[3]), lieg = s.teile.find(x => x.ziel === t && x.liegt);
        svg += lieg ? poly(p, `fill="${lieg.farbe}" stroke="#2f2a1f" stroke-width="3"`) : poly(p, `fill="#d9dee4" stroke="#9aa8b4" stroke-width="3" stroke-dasharray="8 6"`, `data-x="z:${i}" style="cursor:pointer"`); });
    svg += `</svg>`;
    const teilSvg = t => { const p = teilPunkte(t.typ, t.rot, 0, 0), mx = Math.max(...p.map(q => q[0])), my = Math.max(...p.map(q => q[1])), m = Math.max(mx, my); return `<svg viewBox="-0.1 -0.1 ${m + .2} ${m + .2}"><polygon points="${p.map(q => q.join(",")).join(" ")}" fill="${t.farbe}" stroke="#2f2a1f" stroke-width=".06"/></svg>`; };
    const fertig = s.teile.every(t => t.liegt);
    return { frage: `Lege das ${f.name}: Tippe ein Teil an, dreh es passend und tippe dann auf die graue Stelle.`,
        bild: `<div class="kb lg">${svg}
            <div class="lg-teile">${s.teile.map((t, i) => `<button data-x="t:${i}" class="${t.liegt ? "weg" : ""} ${s.wahl === i ? "an" : ""}">${teilSvg(t)}</button>`).join("")}</div>
            <div class="kb-knoepfe"><button class="kb-k" data-a="drehen" ${s.wahl == null ? "disabled" : ""}>🔄 drehen</button></div>${fertig ? rueck({ ok: true, text: `Geschafft ✓ Das ${f.name} ist fertig!` }) : rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Schau genau: Wie ist die <b>Spitze</b> vom Dreieck gedreht? Liegt das Rechteck <b>quer</b> oder <b>hoch</b>? Erst drehen, dann legen.`,
        regler: wahl("figur", Object.entries(FIGUREN).map(([k, v]) => [k, v.name]), GS.figur), schritte: [] };
};
GK.legen.x = (x, t, api) => {
    const s = GS.legen, [a, v] = x.split(":");
    if (a === "t"){ if (!s.teile[+v].liegt) s.wahl = +v; s.r = null; }
    else if (a === "z" && s.wahl != null){
        const ziel = FIGUREN[GS.figur].teile[+v], t2 = s.teile[s.wahl];
        const gleicheForm = t2.typ === ziel[0], gleicheLage = (t2.rot % LAGEN[t2.typ]) === (ziel[1] % LAGEN[ziel[0]]);
        // jedes passende Teil darf auf jede passende Stelle
        if (gleicheForm && gleicheLage){
            const frei = s.teile.find(x => x.ziel === ziel && x.liegt); if (!frei){ const andere = s.teile.find(x => x !== t2 && x.ziel === ziel); if (andere) andere.ziel = t2.ziel; t2.ziel = ziel; t2.liegt = true; s.wahl = null; s.r = null; if (s.teile.every(q => q.liegt)) richtig(); }
        } else s.r = { ok: false, text: !gleicheForm ? "Diese Form passt hier nicht." : "Fast! Die Form stimmt – dreh sie noch passend." };
    }
    api.zeichnen();
};
GK.legen.knopf = (a, t, api) => { const s = GS.legen; if (a === "drehen" && s.wahl != null){ const t2 = s.teile[s.wahl]; t2.rot = (t2.rot + 1) % 4; s.r = null; api.zeichnen(); } };
GK.legen.neu = () => legenNeu();
GK.legen.set = () => legenNeu();
const legespiel = ET.neu({ id: "legespiel", titel: "Legespiel", unter: "Klasse 1/2", hash: "legespiel", speicher: "lt-legespiel",
    kapitel: [["legen", "Figuren legen"]], K: GK, S: GS, aufgebaut: css });

/* =====================================================================
   6) Memory
   ===================================================================== */
const MEM_WB = [["Hund", "🐕"], ["Maus", "🐁"], ["Haus", "🏠"], ["Ball", "⚽"], ["Baum", "🌳"], ["Mond", "🌙"], ["Fisch", "🐟"], ["Auto", "🚗"], ["Eis", "🍦"], ["Hase", "🐇"], ["Sonne", "☀️"], ["Apfel", "🍎"], ["Uhr", "🕐"], ["Kuh", "🐄"]];
const MEM_BILD = ["🐕", "🐁", "🐄", "🐇", "🐟", "🐸", "🦋", "🐞", "🍎", "🍓", "🍌", "🥕", "⚽", "🚗", "🏠", "🌳", "☀️", "🌙", "⭐", "🎈"];
const MemS = { kap: "spiel", art: "bild", paare: "6", teams: "2", spiel: null };
const MEM_TEAMS = ["🔴 Team Rot", "🔵 Team Blau", "🟢 Team Grün", "🟡 Team Gelb"];
function memSeiten(){ const t = +MemS.teams || 2; return t > 2 ? MEM_TEAMS.slice(0, t) : (window.tbSeiten ? window.tbSeiten() : ["Klasse", "🦉 Ella"]); }
function memNeu(){
    const n = +MemS.paare, karten = [];
    if (MemS.art === "bild"){ misch(MEM_BILD).slice(0, n).forEach((b, i) => { karten.push({ p: i, h: b }, { p: i, h: b }); }); }
    else if (MemS.art === "menge"){ misch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, n).forEach((z, i) => { karten.push({ p: i, h: `${z}` }, { p: i, h: `<span class="pkt">${"<i></i>".repeat(z)}</span>` }); }); }
    else if (MemS.art === "wort"){ misch(MEM_WB).slice(0, n).forEach(([w, b], i) => { karten.push({ p: i, h: `<span class="wb">${w}</span>` }, { p: i, h: b }); }); }
    else { const erg = new Set(), max = n > 8 ? 20 : 10; let i = 0; while (i < n){ const a = zuf(1, max - 1), b = zuf(1, max - a), e = a + b; if (erg.has(e)) continue; erg.add(e); karten.push({ p: i, h: `${a} + ${b}` }, { p: i, h: `${e}` }); i++; } }
    MemS.spiel = { karten: misch(karten), auf: [], weg: [], dran: 0, punkte: memSeiten().map(() => 0), sperre: false };
}
const MemK = {};
MemK.spiel = () => {
    if (!MemS.spiel) memNeu();
    const s = MemS.spiel, n = s.karten.length, sp = n <= 16 ? 4 : 6, zeilen = Math.ceil(n / sp);
    // Karten so groß, dass alle Reihen ohne Scrollen auf die Tafel passen (Kartenformat 1,1 : 1)
    const breite = `min(100%, calc(54vh * ${(sp * 1.1 / zeilen).toFixed(3)}))`, schrift = n > 16 ? "clamp(16px,3.2vmin,38px)" : n > 12 ? "clamp(18px,3.8vmin,46px)" : "";
    const seiten = memSeiten();
    const fertig = s.weg.length === n, best = Math.max(...s.punkte), sieger = seiten.filter((x, i) => s.punkte[i] === best);
    return { frage: "Memory: Deckt abwechselnd zwei Karten auf. Ein Paar? Dann gibt es einen Punkt und ihr dürft noch einmal.",
        bild: `<div class="kb"><div class="mem-stand">${seiten.map((x, i) => `<span class="${s.dran === i ? "dran" : ""}">${x} ${s.punkte[i] || 0}</span>`).join("")}</div>
            <div class="mem" style="grid-template-columns:repeat(${sp},1fr); width:${breite};${n > 12 ? " gap:8px;" : ""}${schrift ? ` --memF:${schrift};` : ""}">${s.karten.map((k, i) => s.weg.includes(i) ? `<button class="weg">${k.h}</button>` : s.auf.includes(i) ? `<button class="auf">${k.h}</button>` : `<button data-x="k:${i}">?</button>`).join("")}</div>
            ${fertig ? rueck({ ok: true, text: sieger.length > 1 ? "Unentschieden: " + sieger.join(" & ") + "!" : `${sieger[0]} gewinnt!` }) : ""}</div>`,
        merke: `<b>Merke</b>Gut aufpassen, wo welche Karte liegt – auch wenn die anderen dran sind!`,
        regler: wahl("art", [["bild", "Gleiche Bilder"], ["menge", "Zahl ↔ Menge"], ["wort", "Wort ↔ Bild"], ["rechnung", "Aufgabe ↔ Ergebnis"]], MemS.art) + wahl("paare", [["6", "6 Paare"], ["8", "8 Paare"], ["12", "12 Paare"]], MemS.paare) + wahl("teams", [["2", "2 Seiten"], ["3", "3 Teams"], ["4", "4 Teams"]], MemS.teams), schritte: [] };
};
MemK.spiel.x = (x, t, api) => {
    const s = MemS.spiel, i = +x.slice(2);
    if (s.sperre || s.auf.includes(i) || s.weg.includes(i)) return;
    s.auf.push(i); api.zeichnen();
    if (s.auf.length === 2){
        const [a, b] = s.auf, paar = s.karten[a].p === s.karten[b].p;
        s.sperre = true;
        setTimeout(() => { if (paar){ s.weg.push(a, b); s.punkte[s.dran]++; if (s.dran === 0 || s.punkte.length > 2) richtig(); } else s.dran = (s.dran + 1) % s.punkte.length; s.auf = []; s.sperre = false; api.zeichnen(); }, paar ? 700 : 1500);
    }
};
MemK.spiel.neu = () => memNeu();
MemK.spiel.set = (k, v) => { MemS[k] = v; memNeu(); };
const memory = ET.neu({ id: "memory", titel: "Memory", unter: "Klasse 1/2", hash: "memory", speicher: "lt-memory",
    kapitel: [["spiel", "Paare finden"]], K: MemK, S: MemS, aufgebaut: css });

/* =====================================================================
   7) Klassen-Aquarium
   ===================================================================== */
const AS = { kap: "aquarium", ziel: "30" };
const fischSvg = (c1, c2) => `<svg viewBox="0 0 100 60"><path d="M10 30 Q40 2 70 30 Q40 58 10 30 Z" fill="${c1}" stroke="#2f2a1f" stroke-width="2"/><path d="M70 30 L95 12 L90 30 L95 48 Z" fill="${c2}" stroke="#2f2a1f" stroke-width="2"/><circle cx="24" cy="26" r="4" fill="#fff"/><circle cx="23" cy="26" r="2" fill="#2f2a1f"/><path d="M38 18 Q44 30 38 42" fill="none" stroke="${c2}" stroke-width="3"/></svg>`;
const FFARBEN = [["#f08a24", "#f5c923"], ["#e2453a", "#f08a24"], ["#2f78d0", "#9cc8ff"], ["#8e5bc7", "#e3c6ff"], ["#3aa15a", "#b5e3a1"], ["#f5c923", "#e2453a"], ["#ff8fab", "#ffd1dc"]];
const AK = {};
const zufZahl = i => { const x = Math.sin(i * 999) * 10000; return x - Math.floor(x); };
AK.aquarium = () => {
    let n = 0, neu = false; try { n = +(localStorage.getItem("lt-aquarium") || 0); neu = localStorage.getItem("lt-aquarium-neu") === "1"; localStorage.removeItem("lt-aquarium-neu"); } catch (x) {}
    const ziel = +AS.ziel, voll = n >= ziel, zeig = Math.min(n, ziel);
    let fische = "";
    for (let i = 0; i < zeig; i++){
        const r = zufZahl(i + 1), r2 = zufZahl(i + 50), r3 = zufZahl(i + 99), [c1, c2] = FFARBEN[i % FFARBEN.length];
        fische += `<div class="fisch ${neu && i === zeig - 1 ? "neu" : ""}" style="left:${3 + r * 30}%;top:${8 + r2 * 62}%;--w:${200 + r3 * 360}%;animation-duration:${10 + r * 14}s;animation-delay:-${r2 * 10}s">${fischSvg(c1, c2)}</div>`;
    }
    const blasen = Array.from({ length: 8 }, (_, i) => `<span class="blase" style="left:${10 + i * 11}%;animation-delay:-${i * .7}s;animation-duration:${4 + i % 3}s"></span>`).join("");
    const pflanzen = [6, 14, 72, 84, 91].map((x, i) => `<span class="pflanze" style="left:${x}%;height:${26 + i * 6}%;animation-delay:-${i}s"></span>`).join("");
    return { frage: "Für jede richtige Antwort in den Lernspielen schwimmt ein neuer Fisch ins Aquarium. Schaffen wir es voll?",
        bild: `<div class="kb"><div class="aq">${pflanzen}${blasen}${fische}<div class="sand"></div>
            ${voll ? `<div class="aq-fertig"><div class="schatz">🏆</div>Das Aquarium ist voll!<br>Super gemacht!</div>` : ""}</div>
            <div class="aq-zahl">${zeig} von ${ziel} Fischen</div>
            <div class="kb-knoepfe"><button class="kb-k" data-a="dazu">🐟 Fisch dazu</button><button class="kb-k hell" data-a="weg">− einer weg</button><button class="kb-k hell" data-a="leeren">↺ neu anfangen</button></div></div>`,
        merke: `<b>So geht's</b>Richtige Antworten in Lesemaler, Wort-Werkstatt, Spielerisch lesen & schreiben, Rechengeschichten, Zahlenmauern, Legespiel und Memory zählen automatisch. Mit „Fisch dazu“ kannst du auch selbst belohnen – z. B. für eine leise Arbeitsphase. Der Stand bleibt auf diesem Gerät gespeichert.`,
        regler: wahl("ziel", [["20", "20 Fische"], ["30", "30 Fische"], ["50", "50 Fische"]], AS.ziel), schritte: [] };
};
AK.aquarium.knopf = (a, t, api) => {
    let n = 0; try { n = +(localStorage.getItem("lt-aquarium") || 0); } catch (x) {}
    if (a === "dazu"){ richtig(); }
    else if (a === "weg"){ try { localStorage.setItem("lt-aquarium", String(Math.max(0, n - 1))); } catch (x) {} }
    else if (a === "leeren"){ if (!confirm("Aquarium leeren und neu anfangen?")) return; try { localStorage.setItem("lt-aquarium", "0"); } catch (x) {} }
    else return;
    api.zeichnen();
};
AK.aquarium.set = (k, v) => { AS[k] = v; };
const aquarium = ET.neu({ id: "aquarium", titel: "Klassen-Aquarium", unter: "Belohnung · Kl. 1–4", hash: "aquarium", speicher: "lt-aquarium-tafel", ohneSilben: false,
    kapitel: [["aquarium", "Aquarium"]], K: AK, S: AS, aufgebaut: css });

window.tafelK12b = { lesemaler, wortwerkstatt, rechengeschichten, zahlenmauer, legespiel, memory, aquarium };
})();
