/* ===============================================================
   Tafelbilder Klasse 1/2 (auf Basis von tafel-erklaer.js)
   Anlaute & erstes Lesen · Zahlen bis 20 · Kalender · Formen, Muster & Lage
   Antippen an der Tafel – die Klasse sagt zuerst, dann antippen.
   =============================================================== */
(function(){
"use strict";
const ET = window.ErklaerTafel; if (!ET) return;
const { L, stepper, wahl } = ET;
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nimm = l => l[Math.floor(Math.random() * l.length)];
const misch = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function zieher(liste){ let rest = []; return () => { if (!rest.length) rest = misch(liste); return rest.pop(); }; }
function sprich(t){ try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; u.rate = .85; speechSynthesis.speak(u); } catch (x) {} }

const CSS = `
.k12{ display:flex; flex-direction:column; align-items:center; gap:14px; width:100%; }
.k12-bild{ font-size:clamp(90px,20vmin,220px); line-height:1; }
.k12-wort{ font:700 clamp(40px,9vmin,110px) "Andika","Nunito",sans-serif; color:#2f4a1f; letter-spacing:.02em; }
.k12-wort b{ color:#d1342b; }
.ek.kreide .k12-wort{ color:#fdfaf1; }
.k12-wahl{ display:flex; flex-wrap:wrap; justify-content:center; gap:12px; }
.k12-wahl button{ font:700 clamp(30px,6vmin,70px) "Andika","Nunito",sans-serif; min-width:1.9em; min-height:1.5em; border:3px solid #c9d6e3; background:white; color:#2f4a1f; border-radius:18px; padding:.05em .4em; cursor:pointer; }
.k12-wahl button.ok{ border-color:#2e8b57; background:#e8f5ec; } .k12-wahl button.nein{ border-color:#d1342b; background:#fdecea; opacity:.7; }
.k12-wahl.bilder button{ font-size:clamp(56px,11vmin,130px); padding:.05em .2em; }
.k12-wahl.text button{ font:900 clamp(18px,3vmin,32px) "Nunito",sans-serif; }
.ek.kreide .k12-wahl button{ background:rgba(255,255,255,.08); color:#fdfaf1; border-color:rgba(255,255,255,.3); }
.k12-rueck{ border-radius:14px; padding:10px 14px; font-weight:800; font-size:clamp(16px,2.2vmin,24px); line-height:1.4; width:100%; box-sizing:border-box; max-width:760px; text-align:center; }
.k12-rueck.ok{ background:#e8f5ec; color:#1f5e3a; } .k12-rueck.nein{ background:#fdecea; color:#7a2a24; }
.k12-hoer{ font:900 18px "Nunito",sans-serif; border:0; border-radius:999px; padding:10px 20px; background:#eef2f6; color:#2f4a1f; cursor:pointer; min-height:46px; }
.k12-hoer.haupt{ background:#2f4a1f; color:#fff; }
.k12-lage{ display:flex; gap:8px; width:min(100%,640px); }
.k12-lage button{ flex:1; font:900 clamp(16px,2.6vmin,28px) "Nunito",sans-serif; border:3px solid #c9d6e3; background:#fff; border-radius:16px; padding:14px 6px; cursor:pointer; color:#2f4a1f; display:flex; flex-direction:column; align-items:center; gap:6px; }
.k12-lage button i{ display:block; width:70%; height:14px; border-radius:7px; background:#e3e9ef; position:relative; }
.k12-lage button i::after{ content:""; position:absolute; top:0; width:30%; height:100%; border-radius:7px; background:#d9822b; }
.k12-lage button.a i::after{ left:0; } .k12-lage button.m i::after{ left:35%; } .k12-lage button.e i::after{ right:0; }
.k12-lage button.ok{ border-color:#2e8b57; background:#e8f5ec; } .k12-lage button.nein{ border-color:#d1342b; background:#fdecea; }
/* Zahlen */
.k12-punkte{ position:relative; width:min(100%,520px); aspect-ratio:1.6; background:#f4f7fa; border-radius:18px; }
.k12-punkte i{ position:absolute; width:8%; aspect-ratio:1; border-radius:50%; background:#d1342b; transform:translate(-50%,-50%); }
.k12-wuerfel{ display:flex; gap:14px; flex-wrap:wrap; justify-content:center; }
.k12-wuerfel span{ width:clamp(90px,16vmin,160px); aspect-ratio:1; background:#fff; border:4px solid #2f4a1f; border-radius:18%; display:grid; grid-template-columns:repeat(3,1fr); grid-template-rows:repeat(3,1fr); padding:8%; box-sizing:border-box; }
.k12-wuerfel span b{ width:70%; aspect-ratio:1; border-radius:50%; background:#2f4a1f; place-self:center; }
.k12-striche{ font:900 clamp(50px,10vmin,110px) "Nunito",sans-serif; color:#2f4a1f; letter-spacing:.04em; display:flex; gap:.5em; flex-wrap:wrap; justify-content:center; }
.k12-striche s{ text-decoration-thickness:.09em; text-decoration-color:#d1342b; }
.k12-finger{ display:flex; gap:24px; flex-wrap:wrap; justify-content:center; font-size:clamp(70px,14vmin,150px); line-height:1; }
.k12-box{ display:flex; width:min(100%,640px); border:4px solid #2f4a1f; border-radius:20px; overflow:hidden; min-height:clamp(120px,22vmin,220px); background:#fff; }
.k12-box > div{ flex:1; display:flex; flex-wrap:wrap; align-content:center; justify-content:center; gap:10px; padding:12px; }
.k12-box > div + div{ border-left:4px dashed #2f4a1f; }
.k12-box i{ width:clamp(26px,4.6vmin,46px); aspect-ratio:1; border-radius:50%; background:#d1342b; display:block; }
.k12-box i.b{ background:#1d5fa8; }
.k12-box.wackel{ animation:k12w .5s; }
@keyframes k12w{ 20%{ transform:rotate(-4deg); } 40%{ transform:rotate(4deg); } 60%{ transform:rotate(-3deg); } 80%{ transform:rotate(2deg); } }
.k12-liste{ display:flex; flex-wrap:wrap; gap:8px; justify-content:center; font:900 clamp(18px,3vmin,32px) "Nunito",sans-serif; }
.k12-liste span{ background:#fff4d6; border-radius:12px; padding:2px 12px; color:#2f4a1f; }
.k12-vgl{ display:flex; align-items:center; gap:16px; width:min(100%,820px); }
.k12-vgl .seite{ flex:1; display:flex; flex-wrap:wrap; gap:8px; justify-content:center; align-content:center; background:#f4f7fa; border-radius:18px; padding:14px; min-height:150px; }
.k12-vgl .seite i{ width:clamp(22px,3.6vmin,38px); aspect-ratio:1; border-radius:50%; background:#1d5fa8; display:block; }
.k12-vgl .seite.r i{ background:#d9822b; }
.k12-vgl .zeichen{ font:900 clamp(50px,10vmin,110px) "Nunito",sans-serif; color:#d1342b; min-width:1em; text-align:center; }
.k12-spiegel{ display:flex; align-items:center; gap:0; }
.k12-spiegel .h{ display:flex; flex-wrap:wrap; gap:8px; width:clamp(120px,22vmin,220px); justify-content:center; padding:10px; }
.k12-spiegel .h i{ width:clamp(24px,4vmin,40px); aspect-ratio:1; border-radius:50%; background:#d1342b; display:block; }
.k12-spiegel .h.sp i{ background:#f0a59e; }
.k12-spiegel .s{ width:10px; align-self:stretch; background:linear-gradient(90deg,#9cc8ff,#e3f0ff,#9cc8ff); border-radius:5px; }
/* Kalender */
.k12-tage{ display:grid; grid-template-columns:repeat(7,1fr); gap:6px; width:min(100%,900px); }
.k12-tage button{ font:900 clamp(13px,2vmin,22px) "Nunito",sans-serif; border:3px solid #c9d6e3; background:#fff; color:#2f4a1f; border-radius:14px; padding:14px 2px; cursor:pointer; min-height:64px; }
.k12-tage button.we{ background:#fff4d6; }
.k12-tage button.heute{ border-color:#2f4a1f; box-shadow:inset 0 0 0 2px #2f4a1f; }
.k12-tage button.ok{ border-color:#2e8b57; background:#e8f5ec; } .k12-tage button.nein{ border-color:#d1342b; background:#fdecea; }
.k12-monate{ display:grid; grid-template-columns:repeat(4,1fr); gap:6px; width:min(100%,820px); }
.k12-monate button{ font:900 clamp(14px,2.2vmin,22px) "Nunito",sans-serif; border:3px solid transparent; color:#2f4a1f; border-radius:14px; padding:12px 2px; cursor:pointer; min-height:56px; }
.k12-monate button.wi{ background:#e3f0ff; } .k12-monate button.fr{ background:#e6f5d9; } .k12-monate button.so{ background:#fff1c9; } .k12-monate button.he{ background:#fde0cc; }
.k12-monate button.ok{ border-color:#2e8b57; } .k12-monate button.nein{ border-color:#d1342b; }
.k12-frage{ font:900 clamp(24px,4.6vmin,56px) "Nunito",sans-serif; color:#2f4a1f; text-align:center; line-height:1.2; }
.ek.kreide .k12-frage{ color:#fdfaf1; }
/* Formen & Muster */
.k12-muster{ display:flex; flex-wrap:wrap; gap:8px; justify-content:center; }
.k12-muster span{ width:clamp(54px,9vmin,96px); aspect-ratio:1; display:flex; align-items:center; justify-content:center; background:#f4f7fa; border-radius:14px; }
.k12-muster span.luecke{ border:3px dashed #9aa8b4; background:#fff; cursor:pointer; }
.k12-muster span.luecke.aktiv{ border-color:#2f4a1f; background:#fff4d6; }
.k12-muster span.falsch{ border:3px solid #d1342b; }
.k12-muster svg, .k12-palette svg{ width:72%; height:72%; }
.k12-palette{ display:flex; gap:10px; flex-wrap:wrap; justify-content:center; }
.k12-palette button{ width:clamp(60px,10vmin,100px); aspect-ratio:1; border:3px solid #c9d6e3; background:#fff; border-radius:16px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
.k12-form svg{ width:min(60vw,300px); height:auto; }
.k12-raster{ display:grid; grid-template-columns:repeat(3,1fr); gap:8px; width:min(100%,460px); }
.k12-raster button{ aspect-ratio:1.2; font-size:clamp(40px,8vmin,84px); border:3px solid #e3e8ee; background:#fff; border-radius:18px; cursor:pointer; }
.k12-raster button.ok{ border-color:#2e8b57; background:#e8f5ec; } .k12-raster button.nein{ border-color:#d1342b; background:#fdecea; }
.k12-tage .kurz{ display:none; }
@media (max-width:700px){ .k12-tage .lang{ display:none; } .k12-tage .kurz{ display:inline; } .k12-tage button{ font-size:18px; padding:12px 0; min-height:56px; } .k12-tage{ gap:4px; } }
`;
let cssDa = false;
function css(){ if (cssDa) return; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); cssDa = true; }
const rueck = r => r ? `<div class="k12-rueck ${r.ok ? "ok" : "nein"}">${r.text}</div>` : "";
const wahlKl = (o, w, soll) => w == null ? "" : o === soll ? "ok" : o === w ? "nein" : "";

/* =====================================================================
   1) Anlaute & erstes Lesen
   ===================================================================== */
// [Wort, Bild, Anlaut]
const WOERTER = [
    ["Apfel", "🍎", "A"], ["Affe", "🐒", "A"], ["Ameise", "🐜", "A"], ["Auto", "🚗", "Au"], ["Ball", "⚽", "B"], ["Banane", "🍌", "B"], ["Baum", "🌳", "B"], ["Biene", "🐝", "B"], ["Brot", "🍞", "B"],
    ["Ente", "🦆", "E"], ["Eis", "🍦", "Ei"], ["Ei", "🥚", "Ei"], ["Eule", "🦉", "Eu"], ["Fisch", "🐟", "F"], ["Fuchs", "🦊", "F"], ["Frosch", "🐸", "F"], ["Giraffe", "🦒", "G"], ["Gurke", "🥒", "G"],
    ["Hase", "🐇", "H"], ["Haus", "🏠", "H"], ["Hund", "🐕", "H"], ["Herz", "❤️", "H"], ["Igel", "🦔", "I"], ["Jacke", "🧥", "J"], ["Käse", "🧀", "K"], ["Katze", "🐈", "K"], ["Kuh", "🐄", "K"],
    ["Löwe", "🦁", "L"], ["Maus", "🐁", "M"], ["Mond", "🌙", "M"], ["Möhre", "🥕", "M"], ["Nase", "👃", "N"], ["Ohr", "👂", "O"], ["Pinguin", "🐧", "P"], ["Pilz", "🍄", "P"], ["Pferd", "🐎", "Pf"],
    ["Rakete", "🚀", "R"], ["Rose", "🌹", "R"], ["Ring", "💍", "R"], ["Sonne", "☀️", "S"], ["Stern", "⭐", "St"], ["Schuh", "👟", "Sch"], ["Schaf", "🐑", "Sch"], ["Tomate", "🍅", "T"], ["Tiger", "🐅", "T"],
    ["Uhr", "🕐", "U"], ["Vogel", "🐦", "V"], ["Wal", "🐋", "W"], ["Wolke", "☁️", "W"], ["Zebra", "🦓", "Z"], ["Zitrone", "🍋", "Z"], ["Zug", "🚆", "Z"],
];
const ANL = ["A", "B", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T", "U", "W", "Z", "Sch", "Ei", "Au"];
// Lautposition: [Wort, Bild, Laut, Stelle a/m/e]
const POS = [
    ["Maus", "🐁", "M", "a"], ["Ameise", "🐜", "M", "m"], ["Baum", "🌳", "M", "e"], ["Löwe", "🦁", "L", "a"], ["Eule", "🦉", "L", "m"], ["Ball", "⚽", "L", "e"],
    ["Rose", "🌹", "R", "a"], ["Birne", "🍐", "R", "m"], ["Tiger", "🐅", "R", "e"], ["Nase", "👃", "N", "a"], ["Banane", "🍌", "N", "m"], ["Zahn", "🦷", "N", "e"],
    ["Tomate", "🍅", "T", "a"], ["Ente", "🦆", "T", "m"], ["Hut", "👒", "T", "e"], ["Fisch", "🐟", "F", "a"], ["Giraffe", "🦒", "F", "m"], ["Schaf", "🐑", "F", "e"],
    ["Sonne", "☀️", "S", "a"], ["Hase", "🐇", "S", "m"], ["Eis", "🍦", "S", "e"], ["Kuh", "🐄", "K", "a"], ["Rakete", "🚀", "K", "m"], ["Pilz", "🍄", "L", "m"],
];
const AS = { kap: "anlaut", anlaut: { w: null, opts: [], wahl: null, zeigWort: "0" }, pos: { w: null, wahl: null }, lesen: { w: null, opts: [], wahl: null } };
const AK = {};
const zw = zieher(WOERTER), zp = zieher(POS);
const anlautMarkiert = (w, a) => `<b>${w.slice(0, a.length)}</b>${w.slice(a.length)}`;
AK.anlaut = () => {
    const s = AS.anlaut; if (!s.w) AK.anlaut.neu();
    const [w, bild, a] = s.w, f = s.wahl != null;
    const r = f ? (s.wahl === a ? { ok: true, text: `Richtig ✓ <b>${a}</b> wie <b>${w}</b>.` } : { ok: false, text: `Hör noch mal genau hin: <b>${w}</b> fängt mit <b>${a}</b> an.` }) : null;
    return { frage: "Was hörst du am Anfang? Sprich das Wort langsam.",
        bild: `<div class="k12"><div class="k12-bild">${bild}</div>
            ${f || s.zeigWort === "1" ? `<div class="k12-wort">${f ? anlautMarkiert(w, a) : w}</div>` : ""}
            <button class="k12-hoer" data-a="hoer">🔊 anhören</button>
            <div class="k12-wahl">${s.opts.map(o => `<button data-x="w:${o}" class="${wahlKl(o, s.wahl, a)}">${o}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Der <b>Anlaut</b> ist der erste Laut, den du hörst. Manchmal sind es zwei oder drei Buchstaben, die zusammen <b>einen</b> Laut machen: <b>Sch</b>-af, <b>Ei</b>-s, <b>Au</b>-to.`,
        regler: wahl("zeigWort", [["0", "Wort verdeckt"], ["1", "Wort zeigen"]], s.zeigWort), schritte: [] };
};
AK.anlaut.x = (x, t, api) => { if (AS.anlaut.wahl != null) return; AS.anlaut.wahl = x.slice(2); api.zeichnen(); };
AK.anlaut.knopf = (a) => { if (a === "hoer") sprich(AS.anlaut.w[0]); };
AK.anlaut.neu = () => { const w = zw(), andere = misch(ANL.filter(x => x !== w[2] && x[0] !== w[2][0])).slice(0, 2); AS.anlaut = Object.assign(AS.anlaut, { w, opts: misch([w[2]].concat(andere)), wahl: null }); };
AK.anlaut.set = () => {};

AK.pos = () => {
    if (!AS.pos.w) AK.pos.neu();
    const s = AS.pos;
    const [w, bild, laut, soll] = s.w, f = s.wahl != null, name = { a: "am Anfang", m: "in der Mitte", e: "am Ende" };
    const r = f ? (s.wahl === soll ? { ok: true, text: `Richtig ✓ Das <b>${laut}</b> hörst du ${name[soll]}.` } : { ok: false, text: `Sprich langsam: Das <b>${laut}</b> hörst du ${name[soll]}.` }) : null;
    const markiert = f ? w.replace(new RegExp(laut === "L" && /ll/.test(w) ? "ll" : laut, "i"), m => `<b>${m}</b>`) : "";
    return { frage: `Wo hörst du das ${laut}? Am Anfang, in der Mitte oder am Ende?`,
        bild: `<div class="k12"><div class="k12-wort" style="font-size:clamp(50px,10vmin,120px)">${laut}</div><div class="k12-bild">${bild}</div>${f ? `<div class="k12-wort">${markiert}</div>` : ""}
            <button class="k12-hoer" data-a="hoer">🔊 anhören</button>
            <div class="k12-lage">${[["a", "Anfang"], ["m", "Mitte"], ["e", "Ende"]].map(([k, t]) => `<button class="${k} ${wahlKl(k, s.wahl, soll)}" data-x="p:${k}"><i></i>${t}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Sprich das Wort ganz langsam und zieh es lang: <b>M-a-u-s</b>. Wann kommt der Laut – gleich am Anfang, irgendwo in der Mitte oder ganz zum Schluss?`, schritte: [] };
};
AK.pos.x = (x, t, api) => { if (AS.pos.wahl != null) return; AS.pos.wahl = x.slice(2); api.zeichnen(); };
AK.pos.knopf = (a) => { if (a === "hoer") sprich(AS.pos.w[0]); };
AK.pos.neu = () => { AS.pos = { w: zp(), wahl: null }; };

AK.lesen = () => {
    if (!AS.lesen.w) AK.lesen.neu();
    const s = AS.lesen;
    const [w, bild] = s.w, f = s.wahl != null;
    const r = f ? (s.wahl === bild ? { ok: true, text: `Richtig gelesen ✓ <b>${w}</b>` } : { ok: false, text: `Lies noch mal langsam, Laut für Laut: <b>${w}</b>.` }) : null;
    return { frage: "Lies das Wort. Welches Bild passt?",
        bild: `<div class="k12"><div class="k12-wort">${w}</div>
            <div class="k12-wahl bilder">${s.opts.map(o => `<button data-x="b:${o}" class="${wahlKl(o, s.wahl, bild)}">${o}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Lies Laut für Laut und zieh die Laute zusammen: <b>M – a – u – s</b> → <b>Maus</b>. Schau auf den Anfang <b>und</b> das Ende – manche Wörter sehen sich ähnlich!`, schritte: [] };
};
AK.lesen.x = (x, t, api) => { if (AS.lesen.wahl != null) return; AS.lesen.wahl = x.slice(2); api.zeichnen(); };
AK.lesen.neu = () => {
    const w = zw();
    // Ablenker: gern mit gleichem Anfangslaut, damit genau gelesen werden muss
    const gleich = misch(WOERTER.filter(x => x !== w && x[2] === w[2])), rest = misch(WOERTER.filter(x => x !== w && x[2] !== w[2]));
    const abl = gleich.concat(rest).slice(0, 2);
    AS.lesen = { w, opts: misch([w[1]].concat(abl.map(x => x[1]))), wahl: null };
};
const anlaute = ET.neu({ id: "anlaute", titel: "Anlaute & erstes Lesen", unter: "Klasse 1/2 · LRS", hash: "anlaute", speicher: "lt-anlaute",
    kapitel: [["anlaut", "Anlaut hören"], ["pos", "Wo hörst du den Laut?"], ["lesen", "Wort und Bild"]], K: AK, S: AS, aufgebaut: css });

/* =====================================================================
   2) Zahlen bis 20
   ===================================================================== */
const ZS = { kap: "wieviel", bis: "10", wieviel: { n: 6, art: "wuerfel", opts: [], wahl: null }, zerlegen: { n: 7, rot: 3, gefunden: [], wackel: false }, vergleich: { a: 5, b: 7, wahl: null }, doppel: { n: 4, art: "doppel" } };
const ZK = {};
const WUERFEL = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
function darstellung(n, art){
    if (art === "wuerfel"){ const teile = []; let r = n; while (r > 0){ const t = Math.min(6, r); teile.push(t); r -= t; } return `<div class="k12-wuerfel">${teile.map(t => `<span>${Array.from({ length: 9 }, (_, i) => WUERFEL[t].includes(i) ? "<b></b>" : "<em></em>").join("")}</span>`).join("")}</div>`; }
    if (art === "fuenfer"){ let h = `<div class="k12-box" style="width:auto;min-height:0;display:grid;grid-template-columns:repeat(5,auto) 14px repeat(5,auto);gap:8px;padding:12px;border-radius:16px">`; for (let i = 0; i < 20; i++){ if (i % 10 === 5) h += "<span></span>"; h += i < n ? "<i></i>" : '<i style="background:#e3e9ef"></i>'; if (+ZS.bis === 10 && i === 9) break; } return h + "</div>"; }
    if (art === "striche"){ const g = []; for (let i = 0; i < Math.floor(n / 5); i++) g.push("<s>||||</s>"); if (n % 5) g.push("|".repeat(n % 5)); return `<div class="k12-striche">${g.map(x => `<span>${x}</span>`).join("")}</div>`; }
    // ungeordnete Punkte – nicht überlappend
    const pts = []; let n2 = 0;
    while (pts.length < n && n2++ < 2000){ const x = zuf(8, 92), y = zuf(10, 90); if (pts.every(([a, b]) => Math.hypot(a - x, (b - y) / 1.6) > 11)) pts.push([x, y]); }
    return `<div class="k12-punkte">${pts.map(([x, y]) => `<i style="left:${x}%;top:${y}%"></i>`).join("")}</div>`;
}
const ARTEN = { wuerfel: "Würfelbild", fuenfer: "Fünferreihen", striche: "Strichliste", punkte: "durcheinander" };
ZK.wieviel = () => {
    const s = ZS.wieviel; if (!s.opts.length) ZK.wieviel.neu();
    const f = s.wahl != null;
    const tipp = { wuerfel: "Würfelbilder erkennt man ohne zu zählen.", fuenfer: "Eine Reihe hat 5 – zwei Reihen sind 10.", striche: "Ein Bündel mit Querstrich sind 5.", punkte: "Tipp: Fass immer 2 oder 5 zusammen." }[s.art];
    const r = f ? (+s.wahl === s.n ? { ok: true, text: `Richtig ✓ Es sind <b>${s.n}</b>. ${tipp}` } : { ok: false, text: `Es sind <b>${s.n}</b>. ${tipp}` }) : null;
    return { frage: "Wie viele sind es? Erst schauen, dann sagen – nicht einzeln zählen!",
        bild: `<div class="k12">${s._html}<div class="k12-wahl">${s.opts.map(o => `<button data-x="z:${o}" class="${wahlKl(String(o), s.wahl, String(s.n))}">${o}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Mit Bündeln geht es schneller: Würfelbilder kennen, eine Fünferreihe = 5, ein Strichbündel = 5, zwei Fünfer = 10.`,
        regler: wahl("bis", [["10", "bis 10"], ["20", "bis 20"]], ZS.bis) + wahl("art", Object.entries(ARTEN), s.art), schritte: [] };
};
ZK.wieviel.x = (x, t, api) => { if (ZS.wieviel.wahl != null) return; ZS.wieviel.wahl = x.slice(2); api.zeichnen(); };
ZK.wieviel.neu = () => {
    const s = ZS.wieviel, bis = +ZS.bis; let n; do n = zuf(2, bis); while (n === s.n);
    s.n = n; s.wahl = null;
    const opts = new Set([n]); while (opts.size < 3){ const d = nimm([-2, -1, 1, 2]); if (n + d >= 1 && n + d <= bis) opts.add(n + d); }
    s.opts = [...opts].sort((a, b) => a - b); s._html = darstellung(n, s.art);
};
ZK.wieviel.set = (k, v) => { if (k === "bis") ZS.bis = v; ZK.wieviel.neu(); };

ZK.zerlegen = () => {
    const s = ZS.zerlegen, blau = s.n - s.rot;
    const linke = Array.from({ length: s.rot }, () => "<i></i>").join(""), rechte = Array.from({ length: blau }, () => '<i class="b"></i>').join("");
    const alle = []; for (let i = 0; i <= s.n; i++) alle.push(i);
    return { frage: "Schüttelbox: Die Plättchen fallen auf beide Seiten. Wie viele sind links, wie viele rechts?",
        aufgabe: `${s.n} = ${L(s.rot)} + ${L(blau)}`,
        bild: `<div class="k12"><div class="k12-box ${s.wackel ? "wackel" : ""}"><div>${linke}</div><div>${rechte}</div></div>
            <button class="k12-hoer haupt" data-a="schuetteln">🫨 Schütteln</button>
            <div class="mg-hinweis" style="font-weight:800;color:#7c8a96">Schon gefunden (${s.gefunden.length} von ${s.n + 1}):</div>
            <div class="k12-liste">${s.gefunden.slice().sort((a, b) => a - b).map(r => `<span>${r} + ${s.n - r}</span>`).join("") || "–"}</div></div>`,
        merke: `<b>Merke</b>Eine Zahl kann man auf viele Arten zerlegen: ${s.n} = ${[0, 1, 2].filter(i => i <= s.n).map(i => `${i} + ${s.n - i}`).join(", ")} … Findet ihr alle ${s.n + 1}? Tipp: Ordnen hilft!`,
        regler: stepper("Zahl", "n", s.n), schritte: [], loesbar: true };
};
ZK.zerlegen.knopf = (a, t, api) => {
    if (a !== "schuetteln") return;
    const s = ZS.zerlegen; let r; do r = zuf(0, s.n); while (r === s.rot && s.n > 1);
    s.rot = r; if (!s.gefunden.includes(r)) s.gefunden.push(r); s.wackel = true; api.zeichnen(); s.wackel = false;
};
ZK.zerlegen.st = (k, d) => { const s = ZS.zerlegen; s.n = Math.max(2, Math.min(10, s.n + d)); s.rot = zuf(0, s.n); s.gefunden = [s.rot]; };
ZK.zerlegen.neu = () => { const s = ZS.zerlegen; s.n = zuf(4, 10); s.rot = zuf(0, s.n); s.gefunden = [s.rot]; };

ZK.vergleich = () => {
    const { a, b, wahl: w } = ZS.vergleich, soll = a < b ? "<" : a > b ? ">" : "=";
    const r = w ? (w === soll ? { ok: true, text: `Richtig ✓ ${a} ${soll} ${b}` } : { ok: false, text: `Zähl noch mal: links ${a}, rechts ${b} – also ${a} ${soll} ${b}.` }) : null;
    const dots = (n, k) => `<div class="seite ${k}">${Array.from({ length: n }, () => "<i></i>").join("")}</div>`;
    return { frage: "Wo sind mehr? Welches Zeichen passt in die Mitte?",
        bild: `<div class="k12"><div class="k12-vgl">${dots(a, "")}<div class="zeichen">${w ? soll : "?"}</div>${dots(b, "r")}</div>
            <div class="k12-wahl">${["<", "=", ">"].map(o => `<button data-x="v:${o}" class="${wahlKl(o, w, soll)}">${o}</button>`).join("")}</div>${w ? `<div class="k12-wort" style="font-size:clamp(36px,7vmin,80px)">${a} ${soll} ${b}</div>` : ""}${rueck(r)}</div>`,
        merke: `<b>Merke</b><b>&lt;</b> heißt „kleiner als“, <b>&gt;</b> heißt „größer als“, <b>=</b> heißt „gleich viel“. Die offene Seite zeigt immer zur <b>größeren</b> Zahl.`, schritte: [] };
};
ZK.vergleich.x = (x, t, api) => { if (ZS.vergleich.wahl) return; ZS.vergleich.wahl = x.slice(2); api.zeichnen(); };
ZK.vergleich.neu = () => { const bis = +ZS.bis; const a = zuf(1, bis); let b = Math.random() < .15 ? a : zuf(1, bis); ZS.vergleich = { a, b, wahl: null }; };

ZK.doppel = () => {
    const { n, art } = ZS.doppel, doppel = art === "doppel", ges = doppel ? 2 * n : n;
    const h = (k, cls) => `<div class="h ${cls || ""}">${Array.from({ length: k }, () => "<i></i>").join("")}</div>`;
    return { frage: doppel ? "Verdoppeln mit dem Spiegel: Wie viele sind es zusammen?" : "Halbieren: Teile gerecht in zwei gleiche Hälften.",
        aufgabe: doppel ? `${n} + ${n} = ${L(2 * n)}` : `Die Hälfte von ${2 * n} ist ${L(n)}`,
        bild: `<div class="k12"><div class="k12-spiegel">${h(n)}<div class="s"></div><div data-s="${doppel ? 0 : 1}">${h(n, doppel ? "sp" : "")}</div></div></div>`,
        merke: doppel ? `<b>Merke: Verdoppeln</b>Verdoppeln heißt: die gleiche Zahl noch einmal dazu. 4 + 4 = 8. Der Spiegel zeigt es.` : `<b>Merke: Halbieren</b>Halbieren heißt: in zwei gleich große Teile teilen. Die Hälfte von 8 ist 4, weil 4 + 4 = 8.`,
        regler: wahl("art", [["doppel", "Verdoppeln"], ["halb", "Halbieren"]], art) + stepper("Zahl", "n", n),
        schritte: [[doppel ? "Zusammen" : "Jede Hälfte", doppel ? `${n} + ${n} = ${2 * n}` : `${n}`]], schritteTitel: "Auflösung" };
};
ZK.doppel.st = (k, d) => { ZS.doppel.n = Math.max(1, Math.min(10, ZS.doppel.n + d)); };
ZK.doppel.neu = () => { ZS.doppel.n = zuf(1, +ZS.bis === 20 ? 10 : 5); };
const zahlen20 = ET.neu({ id: "zahlen20", titel: "Zahlen bis 20", unter: "Klasse 1", hash: "zahlen20", speicher: "lt-zahlen20",
    kapitel: [["wieviel", "Wie viele?"], ["zerlegen", "Schüttelbox"], ["vergleich", "Vergleichen"], ["doppel", "Verdoppeln & Halbieren"]], K: ZK, S: ZS, aufgebaut: css });

/* =====================================================================
   3) Kalender: Wochentage · Monate & Jahreszeiten · gestern, heute, morgen
   ===================================================================== */
const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const ZEIT = m => [11, 0, 1].includes(m) ? ["wi", "Winter"] : m <= 4 ? ["fr", "Frühling"] : m <= 7 ? ["so", "Sommer"] : ["he", "Herbst"];
const KS = { kap: "tage", tage: { frage: null, wahl: null }, monate: { frage: null, wahl: null }, heute: { frage: null, wahl: null } };
const KK = {};
const heuteIdx = () => (new Date().getDay() + 6) % 7;
function tageFrage(){
    const t = zuf(0, 6), art = nimm(["nach", "vor", "nach2"]);
    const soll = art === "nach" ? (t + 1) % 7 : art === "vor" ? (t + 6) % 7 : (t + 2) % 7;
    return { text: art === "nach" ? `Welcher Tag kommt nach <b>${TAGE[t]}</b>?` : art === "vor" ? `Welcher Tag kommt vor <b>${TAGE[t]}</b>?` : `Welcher Tag kommt zwei Tage nach <b>${TAGE[t]}</b>?`, soll, t };
}
KK.tage = () => {
    const s = KS.tage; if (!s.frage) s.frage = tageFrage();
    const f = s.wahl != null, h = heuteIdx();
    const r = f ? (+s.wahl === s.frage.soll ? { ok: true, text: `Richtig ✓ <b>${TAGE[s.frage.soll]}</b>.` } : { ok: false, text: `Nicht ganz – es ist <b>${TAGE[s.frage.soll]}</b>. Fahr mit dem Finger die Reihe entlang.` }) : null;
    return { frage: "Die Woche hat 7 Tage. Die Klasse sagt den Tag – dann antippen.",
        bild: `<div class="k12"><div class="k12-frage">${s.frage.text}</div>
            <div class="k12-tage">${TAGE.map((t, i) => `<button data-x="t:${i}" class="${i >= 5 ? "we" : ""} ${i === h ? "heute" : ""} ${wahlKl(String(i), s.wahl, String(s.frage.soll))}"><span class="lang">${t}</span><span class="kurz">${t.slice(0, 2)}</span></button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Montag, Dienstag, Mittwoch, Donnerstag, Freitag – das sind die <b>Schultage</b>. Samstag und Sonntag sind <b>Wochenende</b> (gelb). Nach Sonntag fängt die Woche wieder mit Montag an. Heute ist <b>${TAGE[h]}</b> (umrandet).`, schritte: [] };
};
KK.tage.x = (x, t, api) => { if (KS.tage.wahl != null) return; KS.tage.wahl = x.slice(2); api.zeichnen(); };
KK.tage.neu = () => { KS.tage = { frage: tageFrage(), wahl: null }; };
function monatFrage(){
    const m = zuf(0, 11), art = nimm(["nach", "vor", "zeit", "zeit"]);
    if (art === "zeit") return { art, text: `In welcher Jahreszeit ist der <b>${MONATE[m]}</b>?`, soll: ZEIT(m)[1], m };
    const soll = art === "nach" ? (m + 1) % 12 : (m + 11) % 12;
    return { art, text: art === "nach" ? `Welcher Monat kommt nach <b>${MONATE[m]}</b>?` : `Welcher Monat kommt vor <b>${MONATE[m]}</b>?`, soll: String(soll), m };
}
KK.monate = () => {
    const s = KS.monate; if (!s.frage) s.frage = monatFrage();
    const q = s.frage, f = s.wahl != null, ok = f && s.wahl === String(q.soll);
    const r = f ? (ok ? { ok: true, text: `Richtig ✓ <b>${q.art === "zeit" ? q.soll : MONATE[+q.soll]}</b>.` } : { ok: false, text: `Nicht ganz – es ist <b>${q.art === "zeit" ? q.soll : MONATE[+q.soll]}</b>.` }) : null;
    const zeitKnoepfe = q.art === "zeit" ? `<div class="k12-wahl text">${["Frühling", "Sommer", "Herbst", "Winter"].map(z => `<button data-x="z:${z}" class="${wahlKl(z, s.wahl, q.soll)}">${{ Frühling: "🌷", Sommer: "☀️", Herbst: "🍂", Winter: "❄️" }[z]} ${z}</button>`).join("")}</div>` : "";
    return { frage: "Das Jahr hat 12 Monate und 4 Jahreszeiten.",
        bild: `<div class="k12"><div class="k12-frage">${q.text}</div>
            <div class="k12-monate">${MONATE.map((n, i) => `<button data-x="m:${i}" class="${f || q.art !== "zeit" ? ZEIT(i)[0] : ZEIT(i)[0]} ${q.art !== "zeit" ? wahlKl(String(i), s.wahl, q.soll) : (i === q.m ? "ok" : "")}">${n}</button>`).join("")}</div>${zeitKnoepfe}${rueck(r)}</div>`,
        merke: `<b>Merke</b>❄️ Winter: Dezember, Januar, Februar · 🌷 Frühling: März, April, Mai · ☀️ Sommer: Juni, Juli, August · 🍂 Herbst: September, Oktober, November. Nach Dezember beginnt ein neues Jahr.`, schritte: [] };
};
KK.monate.x = (x, t, api) => { const s = KS.monate; if (s.wahl != null) return; const [art, v] = x.split(":"); if (s.frage.art === "zeit" && art !== "z") return; if (s.frage.art !== "zeit" && art !== "m") return; s.wahl = v; api.zeichnen(); };
KK.monate.neu = () => { KS.monate = { frage: monatFrage(), wahl: null }; };
function heuteFrage(){
    const h = heuteIdx(), art = nimm(["gestern", "morgen", "übermorgen", "vorgestern"]);
    const d = { gestern: -1, morgen: 1, "übermorgen": 2, vorgestern: -2 }[art];
    return { art, soll: (h + d + 7) % 7, text: `Heute ist <b>${TAGE[h]}</b>. Welcher Tag ist <b>${art}</b>?` };
}
KK.heute = () => {
    const s = KS.heute; if (!s.frage) s.frage = heuteFrage();
    const f = s.wahl != null, h = heuteIdx();
    const r = f ? (+s.wahl === s.frage.soll ? { ok: true, text: `Richtig ✓ ${s.frage.art[0].toUpperCase() + s.frage.art.slice(1)} ${["vorgestern", "gestern"].includes(s.frage.art) ? "war" : "ist"} <b>${TAGE[s.frage.soll]}</b>.` } : { ok: false, text: `Nicht ganz – ${s.frage.art} ${["vorgestern", "gestern"].includes(s.frage.art) ? "war" : "ist"} <b>${TAGE[s.frage.soll]}</b>.` }) : null;
    const d = new Date();
    return { frage: "Gestern, heute, morgen – zeig den Tag.",
        bild: `<div class="k12"><div class="k12-frage" style="font-size:clamp(20px,3.4vmin,40px);color:#7c8a96">Heute ist ${TAGE[h]}, der ${d.getDate()}. ${MONATE[d.getMonth()]} ${d.getFullYear()}</div><div class="k12-frage">${s.frage.text}</div>
            <div class="k12-tage">${TAGE.map((t, i) => `<button data-x="t:${i}" class="${i >= 5 ? "we" : ""} ${i === h ? "heute" : ""} ${wahlKl(String(i), s.wahl, String(s.frage.soll))}"><span class="lang">${t}</span><span class="kurz">${t.slice(0, 2)}</span></button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b><b>vorgestern</b> – <b>gestern</b> – <b>heute</b> – <b>morgen</b> – <b>übermorgen</b>. Gestern ist schon vorbei, morgen kommt noch.`, schritte: [] };
};
KK.heute.x = (x, t, api) => { if (KS.heute.wahl != null) return; KS.heute.wahl = x.slice(2); api.zeichnen(); };
KK.heute.neu = () => { KS.heute = { frage: heuteFrage(), wahl: null }; };
const kalender = ET.neu({ id: "kalender", titel: "Wochentage & Monate", unter: "Klasse 1/2", hash: "kalender", speicher: "lt-kalender",
    kapitel: [["tage", "Wochentage"], ["monate", "Monate & Jahreszeiten"], ["heute", "Gestern, heute, morgen"]], K: KK, S: KS, aufgebaut: css });

/* =====================================================================
   4) Formen, Muster & Lage
   ===================================================================== */
const FORM = {
    kreis: (f) => `<circle cx="50" cy="50" r="40" fill="${f}"/>`,
    dreieck: (f) => `<path d="M50 10 L90 86 H10 Z" fill="${f}"/>`,
    quadrat: (f) => `<rect x="14" y="14" width="72" height="72" fill="${f}"/>`,
    rechteck: (f) => `<rect x="6" y="26" width="88" height="48" fill="${f}"/>`,
    stern: (f) => `<path d="M50 6 L61 38 H95 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 H39 Z" fill="${f}"/>`,
};
const FARBEN = ["#d1342b", "#1d5fa8", "#2e9e5b", "#e6a13a"];
const sym = (form, farbe) => `<svg viewBox="0 0 100 100">${FORM[form](farbe)}</svg>`;
const FS = { kap: "muster", muster: null, formen: { f: "kreis", opts: [], wahl: null }, lage: null };
const FK = {};
function musterNeu(){
    const typ = nimm(["AB", "AAB", "ABC", "ABB", "AABB"]);
    const formen = misch(["kreis", "dreieck", "quadrat", "stern"]), farben = misch(FARBEN);
    const teil = { A: [formen[0], farben[0]], B: [formen[1], farben[1]], C: [formen[2], farben[2]] };
    const folge = []; while (folge.length < 10) for (const c of typ) folge.push(c);
    const reihe = folge.slice(0, 10).map(c => teil[c]);
    const luecken = [7, 8, 9];
    const palette = misch([...new Set(Object.keys(teil).filter(k => typ.includes(k)))].map(k => teil[k]).concat([[formen[3], farben[3]]]));
    FS.muster = { reihe, luecken, ein: {}, aktiv: 7, palette, r: null, typ };
}
FK.muster = () => {
    if (!FS.muster) musterNeu();
    const s = FS.muster;
    const html = s.reihe.map((t, i) => {
        if (!s.luecken.includes(i)) return `<span>${sym(t[0], t[1])}</span>`;
        const e = s.ein[i], falsch = s.r && !s.r.ok && e && (e[0] !== t[0] || e[1] !== t[1]);
        return `<span class="luecke ${s.aktiv === i ? "aktiv" : ""} ${falsch ? "falsch" : ""}" data-x="l:${i}">${e ? sym(e[0], e[1]) : ""}</span>`;
    }).join("");
    return { frage: "Wie geht das Muster weiter? Tippe ein Feld an und dann die passende Form.",
        bild: `<div class="k12"><div class="k12-muster">${html}</div>
            <div class="k12-palette">${s.palette.map((p, i) => `<button data-x="p:${i}">${sym(p[0], p[1])}</button>`).join("")}</div>
            <button class="k12-hoer haupt" data-a="pruefen">Prüfen ✓</button>${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Ein Muster wiederholt sich immer wieder gleich. Such den <b>Teil, der sich wiederholt</b> – sag ihn laut: „Kreis, Dreieck, Kreis, Dreieck …“`,
        schritte: [["Der Teil, der sich wiederholt", s.typ.split("").join(" – ")]], schritteTitel: "Tipp" };
};
FK.muster.x = (x, t, api) => {
    const s = FS.muster, [art, i] = x.split(":");
    if (art === "l") s.aktiv = +i;
    else { s.ein[s.aktiv] = s.palette[+i]; const n = s.luecken.find(l => !s.ein[l]); if (n != null) s.aktiv = n; }
    s.r = null; api.zeichnen();
};
FK.muster.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = FS.muster, ok = s.luecken.every(i => s.ein[i] && s.ein[i][0] === s.reihe[i][0] && s.ein[i][1] === s.reihe[i][1]);
    s.r = ok ? { ok: true, text: "Richtig ✓ Das Muster geht genau so weiter." } : { ok: false, text: s.luecken.some(i => !s.ein[i]) ? "Es sind noch Felder leer." : "Ein Feld passt noch nicht (rot). Sprich das Muster laut mit." };
    api.zeichnen();
};
FK.muster.neu = () => musterNeu();

const FORMNAMEN = { kreis: "Kreis", dreieck: "Dreieck", quadrat: "Quadrat", rechteck: "Rechteck" };
const ECKEN = { kreis: "keine Ecken – ganz rund", dreieck: "3 Ecken und 3 Seiten", quadrat: "4 Ecken und 4 gleich lange Seiten", rechteck: "4 Ecken – 2 lange und 2 kurze Seiten" };
FK.formen = () => {
    if (!FS.formen.opts.length) FK.formen.neu();
    const s = FS.formen;
    const f = s.wahl != null;
    const r = f ? (s.wahl === s.f ? { ok: true, text: `Richtig ✓ Ein <b>${FORMNAMEN[s.f]}</b> hat ${ECKEN[s.f]}.` } : { ok: false, text: `Das ist ein <b>${FORMNAMEN[s.f]}</b>: ${ECKEN[s.f]}.` }) : null;
    return { frage: "Wie heißt die Form? Zählt zuerst die Ecken!",
        bild: `<div class="k12"><div class="k12-form">${sym(s.f, nimm(FARBEN))}</div>
            <div class="k12-wahl text">${s.opts.map(o => `<button data-x="f:${o}" class="${wahlKl(o, s.wahl, s.f)}">${FORMNAMEN[o]}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>⚪ <b>Kreis</b>: keine Ecken · 🔺 <b>Dreieck</b>: 3 Ecken · 🟦 <b>Quadrat</b>: 4 Ecken, alle Seiten gleich lang · ▭ <b>Rechteck</b>: 4 Ecken, 2 lange und 2 kurze Seiten.`,
        schritte: [["Ecken", ECKEN[s.f]]], schritteTitel: "Tipp" };
};
FK.formen.x = (x, t, api) => { if (FS.formen.wahl != null) return; FS.formen.wahl = x.slice(2); api.zeichnen(); };
FK.formen.neu = () => { const alle = Object.keys(FORMNAMEN); let f; do f = nimm(alle); while (f === FS.formen.f && Math.random() < .8); FS.formen = { f, opts: misch(alle), wahl: null }; };

// Lage: 3×3-Raster mit Dingen, Fragen zu links/rechts/oben/unten
const DINGE = ["⚽", "🍎", "🐱", "🚗", "⭐", "🎈", "🐟", "🌸", "📘"];
const DNAME = { "⚽": "dem Ball", "🍎": "dem Apfel", "🐱": "der Katze", "🚗": "dem Auto", "⭐": "dem Stern", "🎈": "dem Luftballon", "🐟": "dem Fisch", "🌸": "der Blume", "📘": "dem Buch" };
function lageNeu(){
    const raster = misch(DINGE);
    // Bezugsfeld mit passendem Nachbarn suchen
    const richt = nimm(["links", "rechts", "über", "unter"]);
    let i; do i = zuf(0, 8); while ((richt === "links" && i % 3 === 0) || (richt === "rechts" && i % 3 === 2) || (richt === "über" && i < 3) || (richt === "unter" && i > 5));
    const soll = richt === "links" ? i - 1 : richt === "rechts" ? i + 1 : richt === "über" ? i - 3 : i + 3;
    FS.lage = { raster, i, richt, soll, wahl: null };
}
FK.lage = () => {
    if (!FS.lage) lageNeu();
    const s = FS.lage, f = s.wahl != null, ref = s.raster[s.i];
    const text = { links: "links neben", rechts: "rechts neben", "über": "über", unter: "unter" }[s.richt];
    const r = f ? (+s.wahl === s.soll ? { ok: true, text: `Richtig ✓ ${s.raster[s.soll]} ist ${text} ${DNAME[ref]}.` } : { ok: false, text: `Nicht ganz. Such zuerst ${DNAME[ref]} ${ref} – dann schau ${s.richt === "links" ? "nach links ⬅" : s.richt === "rechts" ? "nach rechts ➡" : s.richt === "über" ? "nach oben ⬆" : "nach unten ⬇"}.` }) : null;
    return { frage: "Wo liegt was? Erst die Klasse – dann antippen.",
        bild: `<div class="k12"><div class="k12-frage">Was ist <b>${text}</b> ${DNAME[ref]} ${ref}?</div>
            <div class="k12-raster">${s.raster.map((d, k) => `<button data-x="r:${k}" class="${f ? (k === s.soll ? "ok" : k === +s.wahl ? "nein" : "") : ""}">${d}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Tipp für links: Streck beide Hände mit dem Handrücken nach vorn aus und spreiz den Daumen ab – die <b>linke</b> Hand bildet ein <b>L</b>. <b>Über</b> heißt oben drüber, <b>unter</b> heißt unten drunter.`, schritte: [] };
};
FK.lage.x = (x, t, api) => { if (FS.lage.wahl != null) return; FS.lage.wahl = x.slice(2); api.zeichnen(); };
FK.lage.neu = () => lageNeu();
const formen = ET.neu({ id: "formen", titel: "Formen, Muster & Lage", unter: "Klasse 1/2 · LRS", hash: "formen", speicher: "lt-formen",
    kapitel: [["muster", "Muster fortsetzen"], ["formen", "Formen erkennen"], ["lage", "Links, rechts, oben, unten"]], K: FK, S: FS, aufgebaut: css });

window.tafelK12 = { anlaute, zahlen20, kalender, formen };
})();
