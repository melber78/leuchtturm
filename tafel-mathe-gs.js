/* ===============================================================
   Mathe-Tafelbilder Grundschule (auf Basis von tafel-erklaer.js)
   Zehnerübergang · Hunderterfeld & Zahlenstrahl · Rechnen mit Geld · Symmetrie
   Antippen an der Tafel – die Klasse sagt zuerst, dann prüfen oder aufdecken.
   =============================================================== */
(function(){
"use strict";
const ET = window.ErklaerTafel; if (!ET) return;
const { L, stepper, wahl } = ET;
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nimm = l => l[Math.floor(Math.random() * l.length)];
const grenze = (x, a, b) => Math.max(a, Math.min(b, x));

const CSS = `
.mg-spalte{ display:flex; flex-direction:column; align-items:center; gap:12px; width:100%; }
.mg-aufg{ font-size:clamp(34px,7vmin,92px); font-weight:900; color:#2f4a1f; text-align:center; line-height:1.1; font-variant-numeric:tabular-nums; }
.ek.kreide .mg-aufg{ color:#fdfaf1; }
.mg-rueck{ border-radius:14px; padding:10px 14px; font-weight:800; font-size:clamp(15px,2.1vmin,22px); line-height:1.4; width:100%; box-sizing:border-box; max-width:760px; }
.mg-rueck.ok{ background:#e8f5ec; color:#1f5e3a; border-left:6px solid #2e8b57; }
.mg-rueck.nein{ background:#fdecea; color:#7a2a24; border-left:6px solid #d1342b; }
.mg-rueck.info{ background:#fff4d6; color:#5b4a22; border-left:6px solid #d9a23f; }
.mg-pruef{ font:900 18px "Nunito",sans-serif; border:0; border-radius:999px; padding:12px 24px; background:#2f4a1f; color:white; cursor:pointer; min-height:48px; }
.ek.kreide .mg-pruef{ background:#f3efe3; color:#24403a; }
.mg-hinweis{ color:#7c8a96; font-weight:800; font-size:clamp(14px,1.9vmin,19px); text-align:center; }
/* Zwanzigerfeld */
.zf20{ display:grid; grid-template-columns:repeat(5,1fr) 10px repeat(5,1fr); gap:6px; padding:10px; background:#f4f7fa; border:3px solid #2f4a1f; border-radius:16px; width:min(100%,720px); box-sizing:border-box; cursor:pointer; }
.zf20 .sp{ background:#2f4a1f; width:3px; justify-self:center; border-radius:2px; }
.zf20 i{ aspect-ratio:1; border-radius:50%; background:#fff; border:2px solid #c9d6e3; display:block; }
.zf20 i.r{ background:#d1342b; border-color:#a5241c; } .zf20 i.b{ background:#1d5fa8; border-color:#144a85; }
.zf20 i.x{ background:#f6d3cf; border-color:#d1342b; position:relative; }
.zf20 i.x::after{ content:""; position:absolute; inset:15%; background:linear-gradient(45deg,transparent 44%,#7a2a24 44% 56%,transparent 56%),linear-gradient(-45deg,transparent 44%,#7a2a24 44% 56%,transparent 56%); }
.ek.kreide .zf20{ background:rgba(255,255,255,.06); border-color:#f3efe3; } .ek.kreide .zf20 i{ background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.25); }
.mg-haus{ display:inline-flex; flex-direction:column; align-items:center; font-weight:900; font-size:clamp(20px,3.6vmin,40px); }
.mg-haus .d{ width:0; height:0; border-left:2.2em solid transparent; border-right:2.2em solid transparent; border-bottom:1.3em solid #2f4a1f; position:relative; }
.mg-haus .d span{ position:absolute; left:50%; transform:translateX(-50%); top:.25em; color:white; font-size:.8em; }
.mg-haus .w{ display:flex; border:3px solid #2f4a1f; border-top:0; }
.mg-haus .w span{ width:2.2em; text-align:center; padding:.1em 0; }
.mg-haus .w span + span{ border-left:3px solid #2f4a1f; }
.ek.kreide .mg-haus .d{ border-bottom-color:#f3efe3; } .ek.kreide .mg-haus .w, .ek.kreide .mg-haus .w span + span{ border-color:#f3efe3; }
/* Hunderterfeld */
.hf100{ display:grid; grid-template-columns:repeat(10,1fr); gap:3px; width:min(100%,560px); aspect-ratio:1; background:#c9d6e3; border:3px solid #2f4a1f; border-radius:10px; overflow:hidden; }
.hf100 div{ background:white; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:clamp(10px,1.8vmin,20px); color:#2f4a1f; cursor:pointer; font-variant-numeric:tabular-nums; }
.hf100 div.z5{ border-right:2px solid #2f4a1f; } .hf100 div.r5{ border-bottom:2px solid #2f4a1f; }
.hf100 div.ok{ background:#2e8b57; color:white; } .hf100 div.nein{ background:#fdecea; color:#d1342b; }
.hf100 div.zeile{ background:#fff4d6; }
.hf100 div.auf{ background:#e8f5ec; color:#22693a; font-weight:900; } .hf100 div.mk.gelb{ background:#ffd54a; } .hf100 div.mk.blau{ background:#7fb3e6; } .hf100 div.mk.rot{ background:#f28b82; }
.ek.kreide .hf100 div{ background:#2c4a43; color:#fdfaf1; }
.mg-nachbar{ display:flex; flex-wrap:wrap; justify-content:center; gap:10px; align-items:center; font-weight:900; font-size:clamp(24px,5vmin,60px); font-variant-numeric:tabular-nums; }
.mg-nachbar .k{ background:#f4f7fa; border-radius:14px; padding:.1em .4em; min-width:1.8em; text-align:center; }
.mg-nachbar .k.m{ background:#2f4a1f; color:white; }
.mg-nachbar small{ display:block; font-size:.35em; color:#7c8a96; text-transform:uppercase; letter-spacing:.06em; }
.ek.kreide .mg-nachbar .k{ background:rgba(255,255,255,.08); }
/* Geld */
.geld-ablage{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:8px; }
.geld-kasse{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:6px; min-height:84px; width:min(100%,760px); background:#f4f7fa; border:3px dashed #c9d6e3; border-radius:18px; padding:8px; box-sizing:border-box; }
.ek.kreide .geld-kasse{ background:rgba(255,255,255,.06); }
.geld{ border:0; cursor:pointer; font:900 Nunito,sans-serif; display:inline-flex; align-items:center; justify-content:center; padding:0; background:none; }
.geld svg{ display:block; height:clamp(46px,7.4vmin,80px); width:auto; }
.geld.schein svg{ height:clamp(50px,8vmin,86px); }
.mg-preis{ display:inline-flex; align-items:center; gap:.3em; background:#fff; border:3px solid #2f4a1f; border-radius:16px; padding:.1em .5em; font-weight:900; font-size:clamp(30px,6.4vmin,80px); color:#2f4a1f; font-variant-numeric:tabular-nums; }
.mg-preis small{ font-size:.4em; color:#7c8a96; }
.ek.kreide .mg-preis{ background:rgba(255,255,255,.08); color:#fdfaf1; border-color:#f3efe3; }
.mg-summe{ font-weight:900; font-size:clamp(18px,2.8vmin,30px); color:#52606b; }
/* Symmetrie */
.sym{ display:grid; gap:2px; background:#c9d6e3; border:3px solid #2f4a1f; border-radius:8px; overflow:hidden; position:relative; width:min(100%,620px); }
.sym div{ background:white; aspect-ratio:1; cursor:pointer; }
.sym div.an{ background:#1d5fa8; } .sym div.vor{ background:#d9822b; cursor:default; }
.sym div.fehlt{ background:#fde0dc; box-shadow:inset 0 0 0 3px #d1342b; } .sym div.zuviel{ background:#d1342b; }
.sym .achse{ position:absolute; background:#d1342b; pointer-events:none; }
.ek.kreide .sym div{ background:#2c4a43; } .ek.kreide .sym div.an{ background:#9cc8ff; }
.mg-wahl{ display:flex; gap:12px; flex-wrap:wrap; justify-content:center; }
.mg-wahl button{ font:900 clamp(20px,3.4vmin,36px) "Nunito",sans-serif; border:3px solid #c9d6e3; background:white; color:#2f4a1f; border-radius:16px; padding:.15em .8em; cursor:pointer; min-height:52px; }
.mg-wahl button.ok{ border-color:#2e8b57; background:#e8f5ec; } .mg-wahl button.nein{ border-color:#d1342b; background:#fdecea; }
@media (max-width:900px), (orientation:portrait){
  .zf20{ gap:4px; padding:6px; } .hf100 div{ font-size:clamp(9px,2.6vw,14px); }
  .mg-aufg{ font-size:clamp(30px,10vw,56px); }
}
`;
let cssDa = false;
function css(){ if (cssDa) return; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); cssDa = true; }
const rueck = r => r ? `<div class="mg-rueck ${r.ok === true ? "ok" : r.ok === false ? "nein" : "info"}">${r.text}</div>` : "";
const pruefKnopf = (a, t) => `<button class="mg-pruef" data-a="${a || "pruefen"}">${t || "Prüfen ✓"}</button>`;
const fz = x => String(x).replace(".", ",");

/* =====================================================================
   1) Zehnerübergang im Zwanzigerfeld
   ===================================================================== */
const ZS = { kap: "plus", plus: { a: 8, b: 5, gelegt: 0 }, minus: { a: 13, b: 5, weg: 0 }, strahl: { a: 8, b: 5, art: "plus" }, blitz: { n: 7, sicht: false } };
const ZK = {};
function feld20(rot, blau, weg){
    let h = `<div class="zf20" data-x="feld">`;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 10; c++){
        if (c === 5) h += `<span class="sp"></span>`;
        const i = r * 10 + c;
        const k = i < rot ? (weg && i >= rot - weg ? "x" : "r") : i < rot + blau ? "b" : "";
        h += `<i class="${k}"></i>`;
    }
    return h + `</div>`;
}
const haus = (dach, l, r) => `<div class="mg-haus"><div class="d"><span>${dach}</span></div><div class="w"><span>${l}</span><span>${r}</span></div></div>`;
ZK.plus = () => {
    const { a, b, gelegt } = ZS.plus, bis10 = 10 - a, rest = b - bis10;
    let r = null;
    if (gelegt === b) r = { ok: true, text: `Fertig gelegt! Die erste Reihe ist voll: <b>10</b> – und in der zweiten Reihe liegen noch <b>${rest}</b>. Also ${a} + ${b} = <b>${a + b}</b>.` };
    else if (gelegt === bis10) r = { ok: null, text: `Stopp! Die erste Reihe ist voll – das ist die <b>10</b>. Wie viele musst du noch legen?` };
    else if (gelegt > b) r = { ok: false, text: `Das sind zu viele. Tippe auf ein blaues Plättchen, um es wegzunehmen.` };
    return { frage: "Tippe ins Feld und lege die blauen Plättchen dazu – erst bis die Reihe voll ist.",
        aufgabe: `${a} + ${b} = ${L(a + b)}`,
        bild: `<div class="mg-spalte">${feld20(a, gelegt)}<button class="mg-pruef" data-a="zurueck" style="background:#eef2f6;color:#2f4a1f">↩ eins zurück</button><div class="mg-hinweis">gelegt: ${gelegt} von ${b}</div>${rueck(r)}</div>`,
        merke: `<b>Merke: Erst bis zur 10</b>Zerlege die zweite Zahl so, dass du erst die <b>10</b> voll machst: ${a} + <b>${bis10}</b> = 10, dann noch <b>${rest}</b> dazu.<br>${haus(b, bis10, rest)}`,
        regler: stepper("erste Zahl", "a", a) + stepper("plus", "b", b),
        schritte: [[`Wie viele fehlen von ${a} bis 10?`, String(bis10)], [`${b} zerlegen`, `${b} = ${bis10} + ${rest}`], ["Erst bis zur 10", `${a} + ${bis10} = 10`], ["Dann den Rest", `10 + ${rest} = ${a + b}`]], schritteTitel: "Rechenweg" };
};
ZK.plus.x = (x, t, api) => { const s = ZS.plus; s.gelegt = s.gelegt < 20 - s.a ? s.gelegt + 1 : s.gelegt; api.zeichnen(); };
ZK.plus.st = (k, d) => { const s = ZS.plus; if (k === "a") s.a = grenze(s.a + d, 2, 9); else s.b = grenze(s.b + d, 2, 9); if (s.a + s.b <= 10) s.b = 11 - s.a; if (s.a + s.b > 20) s.b = 20 - s.a; s.gelegt = 0; };
ZK.plus.neu = () => { const a = zuf(5, 9), b = zuf(11 - a, 9); ZS.plus = { a, b, gelegt: 0 }; };
ZK.plus.knopf = (a, t, api) => { if (a === "zurueck"){ ZS.plus.gelegt = Math.max(0, ZS.plus.gelegt - 1); api.zeichnen(); } };


ZK.minus = () => {
    const { a, b, weg } = ZS.minus, bis10 = a - 10, rest = b - bis10;
    let r = null;
    if (weg === b) r = { ok: true, text: `Fertig! Erst ${bis10} weg – dann bist du bei <b>10</b>. Dann noch ${rest} weg: ${a} − ${b} = <b>${a - b}</b>.` };
    else if (weg === bis10) r = { ok: null, text: `Stopp! Jetzt ist die zweite Reihe leer – du bist bei <b>10</b>. Wie viele musst du noch wegnehmen?` };
    return { frage: "Tippe ins Feld und streiche Plättchen weg – von hinten, erst bis zur 10.",
        aufgabe: `${a} − ${b} = ${L(a - b)}`,
        bild: `<div class="mg-spalte">${feld20(a, 0, weg)}<button class="mg-pruef" data-a="zurueck" style="background:#eef2f6;color:#2f4a1f">↩ eins zurück</button><div class="mg-hinweis">weggenommen: ${weg} von ${b}</div>${rueck(r)}</div>`,
        merke: `<b>Merke: Erst zurück bis zur 10</b>Zerlege die zweite Zahl: erst so viele weg, dass du bei <b>10</b> bist (${a} − <b>${bis10}</b> = 10), dann den Rest (<b>${rest}</b>).<br>${haus(b, bis10, rest)}`,
        regler: stepper("erste Zahl", "a", a) + stepper("minus", "b", b),
        schritte: [[`Wie viele von ${a} zurück bis 10?`, String(bis10)], [`${b} zerlegen`, `${b} = ${bis10} + ${rest}`], ["Erst bis zur 10", `${a} − ${bis10} = 10`], ["Dann den Rest", `10 − ${rest} = ${a - b}`]], schritteTitel: "Rechenweg" };
};
ZK.minus.x = (x, t, api) => { const s = ZS.minus; if (s.weg < s.a) s.weg++; api.zeichnen(); };
ZK.minus.knopf = (a, t, api) => { if (a === "zurueck"){ ZS.minus.weg = Math.max(0, ZS.minus.weg - 1); api.zeichnen(); } };
ZK.minus.st = (k, d) => { const s = ZS.minus; if (k === "a") s.a = grenze(s.a + d, 11, 18); else s.b = grenze(s.b + d, 2, 9); if (s.a - s.b >= 10) s.b = s.a - 9; s.weg = 0; };
ZK.minus.neu = () => { const a = zuf(11, 17), b = zuf(a - 9, 9); ZS.minus = { a, b, weg: 0 }; };

ZK.strahl = () => {
    const { a, b, art } = ZS.strahl, plus = art === "plus", e = plus ? a + b : a - b, teil = plus ? 10 - a : a - 10;
    const W = 1000, X0 = 40, X1 = 960, Y = 170, pos = v => X0 + v / 20 * (X1 - X0);
    let svg = `<svg viewBox="0 0 ${W} 250" aria-hidden="true"><line x1="${X0 - 10}" y1="${Y}" x2="${X1 + 20}" y2="${Y}" class="st" stroke-width="4"/>`;
    for (let v = 0; v <= 20; v++){ const x = pos(v), lang = v % 5 === 0; svg += `<line x1="${x}" y1="${Y - (lang ? 16 : 9)}" x2="${x}" y2="${Y + (lang ? 16 : 9)}" class="st" stroke-width="${v === 10 ? 6 : 3}"/>`; if (lang) svg += `<text x="${x}" y="${Y + 48}" text-anchor="middle" font-size="30" font-weight="900" class="tx">${v}</text>`; }
    const bogen = (v1, v2, cls, txt, s) => { const x1 = pos(v1), x2 = pos(v2), h = Math.max(50, Math.abs(x2 - x1) * .6); return `<g data-s="${s}"><path d="M${x1} ${Y - 8} Q${(x1 + x2) / 2} ${Y - 8 - h} ${x2} ${Y - 8}" fill="none" class="${cls}" stroke-width="6" stroke-linecap="round"/><text x="${(x1 + x2) / 2}" y="${Y - 14 - h / 2}" text-anchor="middle" font-size="30" font-weight="900" class="${cls === "la" ? "txa" : "txb"}">${plus ? "+" : "−"}${txt}</text></g>`; };
    svg += `<circle cx="${pos(a)}" cy="${Y}" r="11" class="fa"/>`;
    svg += bogen(a, 10, "la", teil, 1) + bogen(10, e, "lb", b - teil, 2);
    svg += `<g data-s="3"><circle cx="${pos(e)}" cy="${Y}" r="13" fill="#d1342b"/></g></svg>`;
    return { frage: "Am Zahlenstrahl: Erst bis zur 10 springen, dann weiter.",
        aufgabe: `${a} ${plus ? "+" : "−"} ${b} = ${L(e)}`,
        bild: svg,
        merke: `<b>Merke</b>Die <b>10</b> ist die wichtigste Haltestelle. Spring erst genau bis zur 10, dann den Rest.`,
        regler: wahl("art", [["plus", "Plus"], ["minus", "Minus"]], art) + stepper("Start", "a", a) + stepper(plus ? "plus" : "minus", "b", b),
        schritte: [["Erster Sprung bis zur 10", `${a} ${plus ? "+" : "−"} ${teil} = 10`], ["Zweiter Sprung", `10 ${plus ? "+" : "−"} ${b - teil} = ${e}`], ["Ergebnis", `${a} ${plus ? "+" : "−"} ${b} = ${e}`]], schritteTitel: "Sprünge" };
};
function strahlRichtig(){ const s = ZS.strahl; if (s.art === "plus"){ s.a = grenze(s.a, 2, 9); s.b = grenze(s.b, 11 - s.a, 20 - s.a); s.b = grenze(s.b, 2, 9); } else { s.a = grenze(s.a, 11, 18); s.b = grenze(s.b, s.a - 9, 9); s.b = grenze(s.b, 2, 9); } }
ZK.strahl.st = (k, d) => { const s = ZS.strahl; s[k] += d; strahlRichtig(); };
ZK.strahl.set = () => { const s = ZS.strahl; if (s.art === "plus"){ s.a = zuf(5, 9); s.b = zuf(11 - s.a, 9); } else { s.a = zuf(11, 17); s.b = zuf(s.a - 9, 9); } };
ZK.strahl.neu = () => ZK.strahl.set();

ZK.blitz = () => {
    const { n, sicht } = ZS.blitz;
    return { frage: "Blitzblick: Wie viele Plättchen sind es? Nicht zählen – in Fünfern sehen!",
        bild: `<div class="mg-spalte">${sicht ? feld20(n, 0) : `<div class="zf20" style="opacity:.35">${Array.from({ length: 20 }, (_, i) => (i % 10 === 5 ? `<span class="sp"></span>` : "") + "<i></i>").join("")}</div>`}
            <button class="mg-pruef" data-a="zeigen">👀 Kurz zeigen</button></div>`,
        merke: `<b>Merke: Kraft der Fünf</b>Eine Reihe hat 10 – zwei Fünfer. 5 und 2 sind 7. Eine volle Reihe und 3 dazu sind 13. So siehst du Zahlen auf einen Blick, ohne zu zählen.`,
        regler: wahl("bis", [["10", "bis 10"], ["20", "bis 20"]], ZS.blitz.bis || "20"),
        schritte: [["Wie viele?", String(n)], ["So sieht man es", n > 10 ? `10 und ${n - 10}` : n > 5 ? `5 und ${n - 5}` : String(n)]], schritteTitel: "Auflösung" };
};
ZK.blitz.knopf = (a, t, api) => { if (a !== "zeigen") return; ZS.blitz.sicht = true; api.zeichnen(); clearTimeout(ZK.blitz._t); ZK.blitz._t = setTimeout(() => { ZS.blitz.sicht = false; api.zeichnen(); }, 1800); };
ZK.blitz.neu = () => { const bis = +(ZS.blitz.bis || 20); let n; do n = zuf(3, bis); while (n === ZS.blitz.n); ZS.blitz.n = n; ZS.blitz.sicht = false; };
ZK.blitz.set = () => ZK.blitz.neu();

const zehner = ET.neu({ id: "zehner", titel: "Zehnerübergang", unter: "Klasse 1/2", hash: "zehner", speicher: "lt-zehner",
    kapitel: [["plus", "Plus über die 10"], ["minus", "Minus über die 10"], ["strahl", "Am Zahlenstrahl"], ["blitz", "Blitzblick"]], K: ZK, S: ZS, aufgebaut: css });

/* =====================================================================
   2) Hunderterfeld & Zahlenstrahl bis 100
   ===================================================================== */
const HS = { kap: "frei", frei: { an: {}, art: "zahl", zahlen: "0" }, finden: { ziel: 47, tipp: null, zahlen: "0" }, nachbar: { n: 47 }, strahl: { n: 63, fein: "1" } };
const HK = {};
// Leeres Hunderterfeld ohne vorgegebene Zahl: Felder antippen → Zahl aufdecken oder farbig markieren
HK.frei = () => {
    const s = HS.frei, zeigen = s.zahlen === "1";
    let h = `<div class="hf100">`;
    for (let i = 1; i <= 100; i++){
        const m = s.an[i], k = (i % 10 === 5 ? "z5 " : "") + (i > 40 && i <= 50 ? "r5 " : "") + (m === "zahl" ? "auf" : m ? "mk " + m : "");
        h += `<div class="${k}" data-x="f:${i}">${zeigen || m === "zahl" ? i : ""}</div>`;
    }
    h += `</div>`;
    const anz = Object.keys(s.an).length;
    return { frage: "", aufgabe: "",
        bild: `<div class="mg-spalte">${h}${anz ? `<button class="mg-pruef" data-a="leeren">🧽 Alles wegwischen</button>` : ""}</div>`,
        merke: `<b>So geht's</b>Ein leeres Hunderterfeld zum freien Arbeiten: Sag eine Zahl an, ein Kind tippt das Feld an – die Zahl erscheint. Noch einmal antippen = wieder leer. Mit „Farbe“ markierst du Felder ohne Zahl (z. B. alle Zehnerzahlen, eine Reihe oder Muster).`,
        regler: wahl("art", [["zahl", "Antippen: Zahl aufdecken"], ["gelb", "Farbe gelb"], ["blau", "Farbe blau"], ["rot", "Farbe rot"]], s.art) + wahl("zahlen", [["0", "Zahlen verdeckt"], ["1", "Zahlen zeigen"]], s.zahlen),
        schritte: [] };
};
HK.frei.x = (x, t, api) => { const s = HS.frei, i = +x.slice(2); if (s.an[i] === s.art) delete s.an[i]; else s.an[i] = s.art; api.zeichnen(); };
HK.frei.knopf = (a, t, api) => { if (a === "leeren"){ HS.frei.an = {}; api.zeichnen(); } };

HK.finden = () => {
    const s = HS.finden, zeigen = s.zahlen === "1", z = Math.ceil(s.ziel / 10), sp = (s.ziel - 1) % 10 + 1;
    let h = `<div class="hf100">`;
    for (let i = 1; i <= 100; i++){
        let k = (i % 10 === 5 ? "z5 " : "") + (i > 40 && i <= 50 ? "r5 " : "");
        if (s.tipp != null){ if (i === s.ziel) k += "ok"; else if (i === s.tipp) k += "nein"; else if (s.tipp !== s.ziel && Math.ceil(i / 10) === z) k += "zeile"; }
        h += `<div class="${k}" data-x="z:${i}">${zeigen || (s.tipp != null && (i === s.ziel || i === s.tipp)) ? i : ""}</div>`;
    }
    h += `</div>`;
    const r = s.tipp == null ? null : s.tipp === s.ziel ? { ok: true, text: `Richtig ✓ ${s.ziel} steht in der <b>${z}. Reihe</b> (${(z - 1) * 10 + 1} bis ${z * 10}) an der <b>${sp}. Stelle</b>.` }
        : { ok: false, text: `Das war die ${s.tipp}. Die ${s.ziel} hat <b>${Math.floor(s.ziel / 10)} Zehner</b> und <b>${s.ziel % 10} Einer</b> – sie steht in der gelben Reihe.` };
    return { frage: `Wo steht die Zahl ${s.ziel}? Tippe auf das Feld.`, aufgabe: `<span style="font-size:1.1em">${s.ziel}</span>`,
        bild: `<div class="mg-spalte">${h}${rueck(r)}</div>`,
        merke: `<b>Merke</b>Jede Reihe im Hunderterfeld hat <b>10</b> Felder. Die Zehner sagen dir die Reihe, die Einer den Platz: 47 = 4 Zehner und 7 Einer → nach 4 vollen Reihen in der nächsten Reihe der 7. Platz. Die Zehnerzahlen (10, 20, 30 …) stehen ganz rechts.`,
        regler: wahl("zahlen", [["0", "Zahlen verdeckt"], ["1", "Zahlen zeigen"]], s.zahlen),
        schritte: [["Zehner und Einer", `${Math.floor(s.ziel / 10)} Z und ${s.ziel % 10} E`], ["Welche Reihe?", `${z}. Reihe`]], schritteTitel: "Tipp zum Aufdecken" };
};
HK.finden.x = (x, t, api) => { const s = HS.finden; if (s.tipp === s.ziel) return; s.tipp = +x.slice(2); api.zeichnen(); };
HK.finden.neu = () => { let n; do n = zuf(11, 99); while (n === HS.finden.ziel); HS.finden.ziel = n; HS.finden.tipp = null; };
HK.finden.set = () => { HS.finden.tipp = null; };

HK.nachbar = () => {
    const n = HS.nachbar.n, zU = Math.floor(n / 10) * 10, zO = zU + 10;
    const k = (txt, lbl, m) => `<div class="k ${m ? "m" : ""}"><small>${lbl}</small>${txt}</div>`;
    return { frage: "Nachbarn finden: Die Klasse sagt sie – dann antippen und aufdecken.",
        aufgabe: "",
        bild: `<div class="mg-spalte"><div class="mg-nachbar">${k(L(n - 1), "Vorgänger")}${k(n, "Zahl", true)}${k(L(n + 1), "Nachfolger")}</div>
            <div class="mg-nachbar">${k(L(zU), "Nachbarzehner")}<span>&lt;</span>${k(n, "", true)}<span>&lt;</span>${k(L(zO), "Nachbarzehner")}</div>
            <div class="mg-nachbar" style="font-size:clamp(18px,3.4vmin,40px)">${k(L(`${Math.floor(n / 10)} Z ${n % 10} E`), "Stellenwert")}${k(L(n % 10 >= 5 ? zO : zU), "gerundet")}</div></div>`,
        merke: `<b>Merke</b><b>Vorgänger</b> = 1 weniger, <b>Nachfolger</b> = 1 mehr. <b>Nachbarzehner</b> sind die Zehnerzahlen davor und danach. <b>Runden:</b> Bei 0–4 Einern abrunden, bei 5–9 aufrunden.`,
        regler: stepper("Zahl", "n", n), schritte: [], loesbar: true };
};
HK.nachbar.st = (k, d) => { HS.nachbar.n = grenze(HS.nachbar.n + d, 11, 98); if (HS.nachbar.n % 10 === 0) HS.nachbar.n += d; };
HK.nachbar.neu = () => { let n; do n = zuf(11, 98); while (n % 10 === 0); HS.nachbar.n = n; };

HK.strahl = () => {
    const { n, fein } = HS.strahl, W = 1000, X0 = 30, X1 = 970, Y = 140, pos = v => X0 + v / 100 * (X1 - X0);
    let svg = `<svg viewBox="0 0 ${W} 230" aria-hidden="true"><line x1="${X0}" y1="${Y}" x2="${X1}" y2="${Y}" class="st" stroke-width="4"/>`;
    for (let v = 0; v <= 100; v++){
        const z = v % 10 === 0, f = v % 5 === 0; if (!z && !f && fein !== "1") continue;
        const x = pos(v), h = z ? 22 : f ? 14 : 7;
        svg += `<line x1="${x}" y1="${Y - h}" x2="${x}" y2="${Y + h}" class="st" stroke-width="${z ? 4 : 2}"/>`;
        if (z) svg += `<text x="${x}" y="${Y + 54}" text-anchor="middle" font-size="28" font-weight="900" class="tx">${v}</text>`;
    }
    svg += `<path d="M${pos(n)} ${Y - 30} l-14 -34 h28 z" fill="#d1342b"/></svg>`;
    return { frage: "Auf welche Zahl zeigt der rote Pfeil?", aufgabe: L(n),
        bild: svg,
        merke: `<b>Merke</b>Such erst den <b>Zehner davor</b> (lange Striche), dann zähl die kleinen Schritte weiter. Der mittlere Strich zwischen zwei Zehnern ist die <b>5</b>.`,
        regler: wahl("fein", [["1", "alle Striche"], ["0", "nur 5er und 10er"]], fein),
        schritte: [["Zehner davor", String(Math.floor(n / 10) * 10)], ["Schritte weiter", String(n % 10)], ["Die Zahl", String(n)]], schritteTitel: "Rechenweg" };
};
HK.strahl.neu = () => { let n; do n = zuf(3, 97); while (n % 10 === 0 || n === HS.strahl.n); HS.strahl.n = n; };

const hunderter = ET.neu({ id: "hunderter", titel: "Hunderterfeld & Zahlenstrahl", unter: "Klasse 1/2", hash: "hunderter", speicher: "lt-hunderter",
    kapitel: [["frei", "Leeres Feld"], ["finden", "Zahl finden"], ["nachbar", "Nachbarn & Runden"], ["strahl", "Zahlenstrahl bis 100"]], K: HK, S: HS, aufgebaut: css });

/* =====================================================================
   3) Rechnen mit Geld
   ===================================================================== */
// Werte in Cent
const GELD = [[2000, "schein", "#5a8fd0"], [1000, "schein", "#d0695a"], [500, "schein", "#9aa3ad"], [200, "zwei"], [100, "eins"], [50, "gold"], [20, "gold"], [10, "gold"], [5, "kupfer"], [2, "kupfer"], [1, "kupfer"]];
const gText = c => c >= 100 ? `${c / 100} €` : `${c} ct`;
function geldSvg(c){
    const g = GELD.find(x => x[0] === c);
    if (g[1] === "schein") return `<svg viewBox="0 0 130 68"><rect x="2" y="2" width="126" height="64" rx="8" fill="${g[2]}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><rect x="10" y="10" width="40" height="48" rx="6" fill="rgba(255,255,255,.35)"/><text x="92" y="44" text-anchor="middle" font-size="28" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${c / 100} €</text></svg>`;
    const r = c >= 100 ? 31 : c >= 10 ? 21 + (c / 50) * 6 : 17 + c * 1.2;
    const innen = g[1] === "zwei" ? ["#e8c45c", "#c9cdd3"] : g[1] === "eins" ? ["#c9cdd3", "#e8c45c"] : g[1] === "gold" ? ["#e8c45c", "#e8c45c"] : ["#c98a4b", "#c98a4b"];
    return `<svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="${r}" fill="${innen[0]}" stroke="rgba(0,0,0,.3)" stroke-width="2"/>${c >= 100 ? `<circle cx="35" cy="35" r="${r * .66}" fill="${innen[1]}"/>` : ""}<text x="35" y="${35 + r * .3}" text-anchor="middle" font-size="${r * .82}" font-weight="900" fill="#2f2a1f" font-family="Nunito,sans-serif">${c >= 100 ? c / 100 : c}</text>${c >= 100 ? "" : `<text x="35" y="${35 + r * .72}" text-anchor="middle" font-size="${r * .34}" font-weight="900" fill="#2f2a1f" font-family="Nunito,sans-serif">ct</text>`}</svg>`;
}
const euro = c => (c / 100).toFixed(2).replace(".", ",") + " €";
const GS = { kap: "legen", legen: { stufe: "cent", preis: 340, kasse: [], r: null, summe: "0" }, wechsel: { preis: 340, bezahlt: 500 } };
const GK = {};
function wenigsteMuenzen(c){ let n = 0; for (const [w] of GELD){ while (c >= w){ c -= w; n++; } } return n; }
GK.legen = () => {
    const s = GS.legen, sum = s.kasse.reduce((a, b) => a + b, 0);
    const vorrat = GELD.map(g => g[0]).filter(c => s.stufe === "cent" ? c <= 500 : c >= 100);
    return { frage: "Bezahle genau passend: Tippe Münzen und Scheine an. In der Kasse antippen = zurücklegen.",
        aufgabe: `<span class="mg-preis"><small>Preis</small>${s.stufe === "cent" ? euro(s.preis) : s.preis / 100 + " €"}</span>`,
        bild: `<div class="mg-spalte"><div class="geld-kasse">${s.kasse.map((c, i) => `<button class="geld ${c >= 500 ? "schein" : ""}" data-x="k:${i}" title="zurücklegen">${geldSvg(c)}</button>`).join("") || `<span class="mg-hinweis">Hier wird bezahlt</span>`}</div>
            ${s.summe === "1" ? `<div class="mg-summe">gelegt: ${euro(sum)}</div>` : ""}
            <div class="geld-ablage">${vorrat.map(c => `<button class="geld ${c >= 500 ? "schein" : ""}" data-x="g:${c}" title="${gText(c)}">${geldSvg(c)}</button>`).join("")}</div>
            ${pruefKnopf()}${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>1 € = 100 ct. Leg zuerst die großen Münzen und Scheine, dann die kleinen. Zähl beim Legen mit: 2 €, 3 €, 3,20 €, 3,40 €.`,
        regler: wahl("stufe", [["cent", "mit Cent (bis 10 €)"], ["euro", "nur Euro (bis 50 €)"]], s.stufe) + wahl("summe", [["0", "Summe verdeckt"], ["1", "Summe zeigen"]], s.summe),
        schritte: [["Mit möglichst wenig Geldstücken", `${wenigsteMuenzen(s.preis)} Stück`]], schritteTitel: "Zusatzfrage" };
};
GK.legen.x = (x, t, api) => { const s = GS.legen, [a, w] = x.split(":"); if (a === "g"){ if (s.kasse.length < 24) s.kasse.push(+w); } else s.kasse.splice(+w, 1); s.kasse.sort((p, q) => q - p); s.r = null; api.zeichnen(); };
GK.legen.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = GS.legen, sum = s.kasse.reduce((p, q) => p + q, 0), d = sum - s.preis, min = wenigsteMuenzen(s.preis);
    if (d === 0) s.r = { ok: true, text: `Genau passend ✓ ${euro(sum)}.${s.kasse.length > min ? ` Geht es mit weniger Geldstücken? Mit <b>${min}</b> Stück geht es!` : " Und mit so wenig Geldstücken wie möglich – super!"}` };
    else s.r = { ok: false, text: `Das sind ${euro(sum)} – das ist ${d > 0 ? "zu viel" : "zu wenig"}.` };
    api.zeichnen();
};
GK.legen.neu = () => { const s = GS.legen; s.preis = s.stufe === "cent" ? zuf(12, 99) * 10 + (Math.random() < .3 ? 5 : 0) : zuf(3, 49) * 100; s.kasse = []; s.r = null; };
GK.legen.set = (k) => { if (k === "stufe") GK.legen.neu(); };

GK.wechsel = () => {
    const { preis, bezahlt } = GS.wechsel, rueckg = bezahlt - preis, glatt = Math.ceil(preis / 100) * 100;
    const schritte = glatt === preis ? [["Bis zum Bezahlten", `${euro(preis)} + ${euro(bezahlt - preis)} = ${euro(bezahlt)}`], ["Rückgeld", euro(rueckg)]]
        : [["Erst bis zum vollen Euro", `${euro(preis)} + ${euro(glatt - preis)} = ${euro(glatt)}`], ["Dann bis zum Bezahlten", `${euro(glatt)} + ${euro(bezahlt - glatt)} = ${euro(bezahlt)}`], ["Rückgeld zusammen", `${euro(glatt - preis)} + ${euro(bezahlt - glatt)} = ${euro(rueckg)}`]];
    return { frage: "Wie viel Geld bekommst du zurück? Rechne mit Ergänzen.",
        aufgabe: `<span class="mg-preis"><small>Preis</small>${euro(preis)}</span>`,
        bild: `<div class="mg-spalte"><div class="mg-hinweis">Du bezahlst mit</div><div class="geld-ablage"><span class="geld schein">${geldSvg(bezahlt)}</span></div><div class="mg-aufg" style="font-size:clamp(26px,5vmin,64px)">Rückgeld: ${L(euro(rueckg))}</div></div>`,
        merke: `<b>Merke: Ergänzen</b>Rechne vom Preis aus <b>hoch</b>: erst bis zum nächsten vollen Euro, dann bis zum bezahlten Betrag. Alles, was du dazugezählt hast, ist das Rückgeld.`,
        schritte, schritteTitel: "Rechenweg" };
};
GK.wechsel.neu = () => { const b = nimm([500, 1000, 2000]); GS.wechsel = { bezahlt: b, preis: zuf(20, b / 10 - 2) * 10 - (Math.random() < .3 ? 5 : 0) }; };

const geld = ET.neu({ id: "geld", titel: "Rechnen mit Geld", unter: "Klasse 2–4", hash: "geld", speicher: "lt-geld",
    kapitel: [["legen", "Passend bezahlen"], ["wechsel", "Rückgeld"]], K: GK, S: GS, aufgebaut: css });

/* =====================================================================
   4) Symmetrie
   ===================================================================== */
const SY = { kap: "spiegeln", spiegeln: { achse: "senk", vor: [], an: [], r: null, gross: "8" }, pruefen: { bild: [], sym: true, wahl: null } };
const SYK = {};
function symGroesse(){ const g = +SY.spiegeln.gross; return { sp: g === 8 ? 10 : 12, ze: g }; }
function symMuster(sp, ze, achse){
    // zusammenhängende Form auf einer Hälfte
    const halb = achse === "senk" ? [sp / 2, ze] : [sp, ze / 2], felder = new Set();
    let x = zuf(0, halb[0] - 1), y = zuf(0, halb[1] - 1); const ziel = zuf(5, Math.min(11, Math.floor(halb[0] * halb[1] / 2)));
    if (achse === "senk") x = halb[0] - 1 - zuf(0, 1); else y = halb[1] - 1 - zuf(0, 1);
    while (felder.size < ziel){ felder.add(y * sp + x); const r = zuf(0, 3); x = grenze(x + [1, -1, 0, 0][r], 0, halb[0] - 1); y = grenze(y + [0, 0, 1, -1][r], 0, halb[1] - 1); }
    return [...felder];
}
const spiegel = (i, sp, ze, achse) => { const x = i % sp, y = Math.floor(i / sp); return achse === "senk" ? y * sp + (sp - 1 - x) : (ze - 1 - y) * sp + x; };
function symGitter(sp, ze, klasse, achse, klickbar){
    let h = `<div class="sym" style="grid-template-columns:repeat(${sp},1fr)">`;
    for (let i = 0; i < sp * ze; i++) h += `<div class="${klasse(i)}" ${klickbar && klickbar(i) ? `data-x="f:${i}"` : ""}></div>`;
    if (achse) h += achse === "senk" ? `<span class="achse" style="left:calc(50% - 2px);top:0;bottom:0;width:4px"></span>` : `<span class="achse" style="top:calc(50% - 2px);left:0;right:0;height:4px"></span>`;
    return h + `</div>`;
}
SYK.spiegeln = () => {
    const s = SY.spiegeln, { sp, ze } = symGroesse();
    if (!s.vor.length) SYK.spiegeln.neu();
    const soll = new Set(s.vor.map(i => spiegel(i, sp, ze, s.achse))), pruef = s.r && !s.r.ok;
    const vorSeite = i => s.achse === "senk" ? (i % sp) < sp / 2 : Math.floor(i / sp) < ze / 2;
    const k = i => s.vor.includes(i) ? "vor" : s.an.includes(i) ? (pruef && !soll.has(i) ? "zuviel" : "an") : (pruef && soll.has(i) ? "fehlt" : "");
    return { frage: `Spiegle die Figur an der roten Achse: Tippe die Kästchen auf der anderen Seite an.`,
        bild: `<div class="mg-spalte">${symGitter(sp, ze, k, s.achse, i => !vorSeite(i))}${s.r && s.r.ok ? "" : pruefKnopf()}${rueck(s.r)}</div>`,
        merke: `<b>Merke: Spiegeln</b>Jedes Kästchen hat auf der anderen Seite einen Partner – <b>gleich weit</b> von der Achse entfernt. Zähl die Kästchen bis zur Achse und auf der anderen Seite genauso viele weiter.`,
        regler: wahl("achse", [["senk", "Achse senkrecht"], ["waag", "Achse waagerecht"]], s.achse) + wahl("gross", [["8", "klein"], ["10", "groß"]], s.gross),
        schritte: [] };
};
SYK.spiegeln.x = (x, t, api) => { const s = SY.spiegeln, i = +x.slice(2); if (s.r && s.r.ok) return; s.an = s.an.includes(i) ? s.an.filter(a => a !== i) : s.an.concat(i); s.r = null; api.zeichnen(); };
SYK.spiegeln.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = SY.spiegeln, { sp, ze } = symGroesse(), soll = s.vor.map(i => spiegel(i, sp, ze, s.achse));
    const fehlt = soll.filter(i => !s.an.includes(i)).length, zuviel = s.an.filter(i => !soll.includes(i)).length;
    s.r = !fehlt && !zuviel ? { ok: true, text: "Richtig gespiegelt ✓ Die Figur ist jetzt symmetrisch." } : { ok: false, text: `${fehlt ? `${fehlt} ${fehlt === 1 ? "Kästchen fehlt" : "Kästchen fehlen"} (rot umrandet). ` : ""}${zuviel ? `${zuviel} ${zuviel === 1 ? "Kästchen ist" : "Kästchen sind"} zu viel (rot).` : ""}` };
    api.zeichnen();
};
SYK.spiegeln.neu = () => { const s = SY.spiegeln, { sp, ze } = symGroesse(); s.vor = symMuster(sp, ze, s.achse); s.an = []; s.r = null; };
SYK.spiegeln.set = () => SYK.spiegeln.neu();

SYK.pruefen = () => {
    const s = SY.pruefen, sp = 10, ze = 8;
    if (!s.bild.length) SYK.pruefen.neu();
    const r = s.wahl == null ? null : (s.wahl === String(s.sym) ? { ok: true, text: s.sym ? "Richtig ✓ Die Figur ist symmetrisch – beide Seiten passen genau aufeinander." : "Richtig ✓ Nicht symmetrisch – ein Kästchen hat keinen Partner (rot umrandet)." } : { ok: false, text: s.sym ? "Doch – sie ist symmetrisch. Prüfe jedes Kästchen mit seinem Partner." : "Schau genau: Ein Kästchen hat keinen Partner (rot umrandet)." });
    const fehler = s.wahl != null && !s.sym ? s.fehler : -1;
    return { frage: "Ist die Figur symmetrisch zur roten Achse?",
        bild: `<div class="mg-spalte">${symGitter(sp, ze, i => i === fehler ? "fehlt" : s.bild.includes(i) ? "an" : "", "senk")}
            <div class="mg-wahl"><button data-x="w:true" class="${s.wahl != null ? (s.sym ? "ok" : s.wahl === "true" ? "nein" : "") : ""}">Ja</button><button data-x="w:false" class="${s.wahl != null ? (!s.sym ? "ok" : s.wahl === "false" ? "nein" : "") : ""}">Nein</button></div>${rueck(r)}</div>`,
        merke: `<b>Merke: symmetrisch</b>Eine Figur ist symmetrisch, wenn man sie an der Achse falten kann und <b>beide Hälften genau aufeinanderpassen</b>. Spiegel-Probe: Jedes Kästchen braucht seinen Partner.`,
        schritte: [] };
};
SYK.pruefen.x = (x, t, api) => { if (SY.pruefen.wahl != null) return; SY.pruefen.wahl = x.slice(2); api.zeichnen(); };
SYK.pruefen.neu = () => {
    const sp = 10, ze = 8, links = symMuster(sp, ze, "senk"), bild = links.concat(links.map(i => spiegel(i, sp, ze, "senk")));
    const sym = Math.random() < .5; let fehler = -1;
    if (!sym){
        // ein Kästchen rechts weg oder dazu
        const rechts = bild.filter(i => i % sp >= sp / 2);
        if (Math.random() < .5 && rechts.length > 2){ fehler = nimm(rechts); bild.splice(bild.indexOf(fehler), 1); }
        else { let f; do f = zuf(0, sp * ze - 1); while (f % sp < sp / 2 || bild.includes(f)); bild.push(f); fehler = f; }
    }
    SY.pruefen = { bild, sym, wahl: null, fehler };
};

const symmetrie = ET.neu({ id: "symmetrie", titel: "Symmetrie", unter: "Klasse 2–6", hash: "symmetrie", speicher: "lt-symmetrie",
    kapitel: [["spiegeln", "Spiegeln"], ["pruefen", "Symmetrisch?"]], K: SYK, S: SY, aufgebaut: css });

window.tafelMatheGS = { zehner, hunderter, geld, symmetrie };
})();
