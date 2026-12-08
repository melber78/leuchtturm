/* ===============================================================
   Mathe-Tafelbilder höhere Klassen (auf Basis von tafel-erklaer.js)
   Gleichungen (Waage) · Negative Zahlen · Koordinatensystem · Dreisatz · Winkel · Fläche & Umfang
   =============================================================== */
(function(){
"use strict";
const ET = window.ErklaerTafel; if (!ET) return;
const { L, stepper, wahl } = ET;
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nimm = l => l[Math.floor(Math.random() * l.length)];
const grenze = (x, a, b) => Math.max(a, Math.min(b, x));
const vz = x => x < 0 ? `−${-x}` : String(x);           // Minuszeichen typografisch
const kl = x => x < 0 ? `(−${-x})` : String(x);          // negative Zahl in Klammern
const komma = x => (Math.round(x * 100) / 100).toFixed(2).replace(".", ",");

const CSS = `
.ms-spalte{ display:flex; flex-direction:column; align-items:center; gap:12px; width:100%; }
.ms-rueck{ border-radius:14px; padding:10px 14px; font-weight:800; font-size:clamp(15px,2.1vmin,22px); line-height:1.4; width:100%; box-sizing:border-box; max-width:780px; }
.ms-rueck.ok{ background:#e8f5ec; color:#1f5e3a; border-left:6px solid #2e8b57; }
.ms-rueck.nein{ background:#fdecea; color:#7a2a24; border-left:6px solid #d1342b; }
.ms-rueck.info{ background:#fff4d6; color:#5b4a22; border-left:6px solid #d9a23f; }
.ms-knoepfe{ display:flex; flex-wrap:wrap; justify-content:center; gap:8px; }
.ms-knoepfe button{ font:900 clamp(15px,2vmin,20px) "Nunito",sans-serif; border:0; border-radius:999px; padding:10px 18px; background:#2f4a1f; color:white; cursor:pointer; min-height:46px; }
.ms-knoepfe button.hell{ background:#eef2f6; color:#2f4a1f; } .ms-knoepfe button.warn{ background:#fdecea; color:#a5241c; }
.ms-knoepfe button:disabled{ opacity:.35; cursor:default; }
.ek.kreide .ms-knoepfe button{ background:#f3efe3; color:#24403a; } .ek.kreide .ms-knoepfe button.hell{ background:rgba(255,255,255,.12); color:#f3efe3; }
.ms-gl{ font-size:clamp(28px,5.6vmin,72px); font-weight:900; color:#2f4a1f; text-align:center; font-variant-numeric:tabular-nums; }
.ms-gl i{ font-style:italic; color:#1d5fa8; font-family:Georgia,serif; }
.ek.kreide .ms-gl{ color:#fdfaf1; } .ek.kreide .ms-gl i{ color:#9cc8ff; }
.ms-kette{ display:flex; flex-direction:column; gap:2px; font-weight:800; font-size:clamp(15px,2.2vmin,24px); color:#52606b; font-variant-numeric:tabular-nums; }
.ms-kette span b{ color:#d17a1c; margin-left:.6em; }
.ms-wahl{ display:flex; gap:12px; flex-wrap:wrap; justify-content:center; }
.ms-wahl button{ font:900 clamp(22px,4vmin,44px) "Nunito",sans-serif; border:3px solid #c9d6e3; background:white; color:#2f4a1f; border-radius:16px; padding:.1em .7em; cursor:pointer; min-height:56px; }
.ms-wahl button.ok{ border-color:#2e8b57; background:#e8f5ec; } .ms-wahl button.nein{ border-color:#d1342b; background:#fdecea; }
.ms-wahl.text button{ font-size:clamp(16px,2.3vmin,24px); }
.ek.kreide .ms-wahl button{ background:rgba(255,255,255,.08); color:#fdfaf1; border-color:rgba(255,255,255,.3); }
.ms-tab{ border-collapse:separate; border-spacing:0; font-weight:900; font-size:clamp(20px,3.6vmin,42px); font-variant-numeric:tabular-nums; }
.ms-tab th{ font-size:.55em; color:#7c8a96; text-transform:uppercase; letter-spacing:.06em; padding:4px 18px; }
.ms-tab td{ padding:.2em .7em; text-align:center; border-bottom:2px solid #e3e8ee; color:#2f4a1f; }
.ms-tab td.pf{ color:#d17a1c; font-size:.6em; border:0; white-space:nowrap; }
.ek.kreide .ms-tab td{ color:#fdfaf1; border-color:rgba(255,255,255,.2); }
.ms-aufgabe{ font-weight:800; font-size:clamp(18px,2.8vmin,32px); text-align:center; max-width:820px; line-height:1.4; color:#1f2d36; }
.ek.kreide .ms-aufgabe{ color:#fdfaf1; }
.ms-svgbox{ width:100%; display:flex; justify-content:center; }
.ms-svgbox svg{ width:min(100%, 760px); height:auto; touch-action:none; }
.ms-gross{ font-weight:900; font-size:clamp(26px,5vmin,64px); color:#2f4a1f; text-align:center; }
.ek.kreide .ms-gross{ color:#fdfaf1; }
@media (max-width:900px), (orientation:portrait){ .ms-gl{ font-size:clamp(24px,8vw,44px); } }
`;
let cssDa = false;
function css(){ if (cssDa) return; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); cssDa = true; }
const rueck = r => r ? `<div class="ms-rueck ${r.ok === true ? "ok" : r.ok === false ? "nein" : "info"}">${r.text}</div>` : "";

/* =====================================================================
   1) Gleichungen mit der Waage
   ===================================================================== */
const GS = { kap: "waage", waage: { stufe: "mal", L: { x: 2, g: 3 }, R: { x: 0, g: 11 }, wert: 4, kette: [], kipp: null, start: null } };
const GK = {};
const term = s => { const t = []; if (s.x) t.push(`${s.x === 1 ? "" : s.x}<i>x</i>`); if (s.g || !s.x) t.push(String(s.g)); return t.join(" + "); };
function waageSvg(st, kipp){
    const W = 760, H = 330, mx = W / 2, beamY = 110, arm = 270;
    const winkel = kipp ? (kipp > 0 ? 8 : -8) : 0;   // + = links schwerer
    const rad = winkel * Math.PI / 180, dy = Math.sin(rad) * arm;
    const pfanne = (cx, cy, s) => {
        let h = `<line x1="${cx - 95}" y1="${cy}" x2="${cx}" y2="${cy - 70}" class="st" stroke-width="2"/><line x1="${cx + 95}" y1="${cy}" x2="${cx}" y2="${cy - 70}" class="st" stroke-width="2"/>`;
        h += `<path d="M${cx - 110} ${cy} h220 a110 22 0 0 1 -220 0 z" fill="#c9d6e3" stroke="#7c8a96" stroke-width="2"/>`;
        // Inhalt: x-Kisten und Gewichte, von unten gestapelt
        const teile = []; for (let i = 0; i < s.x; i++) teile.push("x"); for (let i = 0; i < s.g; i++) teile.push("g");
        const proReihe = 6, gr = 30;
        teile.forEach((t, i) => {
            const r = Math.floor(i / proReihe), c = i % proReihe, n = Math.min(proReihe, teile.length - r * proReihe);
            const x = cx - n * (gr + 4) / 2 + c * (gr + 4), y = cy - 2 - (r + 1) * (gr + 4);
            h += t === "x" ? `<rect x="${x}" y="${y}" width="${gr}" height="${gr}" rx="5" fill="#1d5fa8"/><text x="${x + gr / 2}" y="${y + gr * .72}" text-anchor="middle" font-size="20" font-weight="900" font-style="italic" fill="#fff" font-family="Georgia,serif">x</text>`
                : `<circle cx="${x + gr / 2}" cy="${y + gr / 2}" r="${gr / 2 - 2}" fill="#d9822b"/><text x="${x + gr / 2}" y="${y + gr * .68}" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">1</text>`;
        });
        return h;
    };
    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="M${mx - 60} ${H - 10} L${mx} ${beamY + 6} L${mx + 60} ${H - 10} z" fill="#8d6e63"/>`;
    svg += `<g><line x1="${mx - arm}" y1="${beamY + dy}" x2="${mx + arm}" y2="${beamY - dy}" stroke="#5d4037" stroke-width="10" stroke-linecap="round"/><circle cx="${mx}" cy="${beamY}" r="10" fill="#5d4037"/></g>`;
    svg += pfanne(mx - arm, beamY + dy + 160, st.L) + pfanne(mx + arm, beamY - dy + 160, st.R);
    if (!kipp) svg += `<text x="${mx}" y="${beamY - 30}" text-anchor="middle" font-size="26" font-weight="900" fill="#2e8b57">= im Gleichgewicht</text>`;
    else svg += `<text x="${mx}" y="${beamY - 30}" text-anchor="middle" font-size="26" font-weight="900" fill="#d1342b">kippt!</text>`;
    return svg + `</svg>`;
}
function waageNeu(){
    const s = GS.waage, w = zuf(2, 9);
    if (s.stufe === "plus"){ s.L = { x: 1, g: zuf(1, 7) }; s.R = { x: 0, g: 0 }; s.R.g = w + s.L.g; }
    else if (s.stufe === "mal"){ const a = zuf(2, 4); s.L = { x: a, g: zuf(1, 6) }; s.R = { x: 0, g: a * w + s.L.g }; }
    else { const a = zuf(2, 4), c = zuf(1, a - 1), b = zuf(0, 5); s.L = { x: a, g: b }; s.R = { x: c, g: (a - c) * w + b }; if (s.R.g > 30){ return waageNeu(); } }
    if (s.R.g > 30 || s.L.x * w + s.L.g > 30) return waageNeu();
    s.wert = w; s.kette = [`${term(s.L)} = ${term(s.R)}`]; s.kipp = null; s.start = JSON.stringify([s.L, s.R]);
}
GK.waage = () => {
    const s = GS.waage; if (!s.start) waageNeu();
    const fertig = s.L.x === 1 && !s.L.g && !s.R.x;
    const kannG = s.L.g > 0 && s.R.g > 0, kannX = s.L.x > 0 && s.R.x > 0;
    const teiler = (!s.L.g && !s.R.x && s.L.x > 1 && s.R.g % s.L.x === 0) ? s.L.x : 0;
    const r = s.kipp ? { ok: false, text: `Die Waage kippt! Du hast nur auf <b>einer</b> Seite weggenommen. Was du links machst, musst du auch rechts machen.` }
        : fertig ? { ok: true, text: `Geschafft ✓ <b><i>x</i> = ${s.R.g}</b>. Probe: Setz ${s.R.g} in die Startgleichung ein – beide Seiten sind gleich.` } : null;
    return { frage: "Mach die Waage einfacher – aber immer auf beiden Seiten gleich! Am Ende soll ein x allein liegen.",
        aufgabe: `<span class="ms-gl">${term(s.L)} = ${term(s.R)}</span>`,
        bild: `<div class="ms-spalte"><div class="ms-svgbox">${waageSvg(s, s.kipp)}</div>
            <div class="ms-knoepfe">
                <button data-a="g1" ${kannG && !s.kipp ? "" : "disabled"}>beide Seiten − 1</button>
                <button data-a="gAlle" ${kannG && !s.kipp ? "" : "disabled"}>beide Seiten − ${Math.min(s.L.g, s.R.g) || "…"}</button>
                ${s.stufe === "beide" ? `<button data-a="x1" ${kannX && !s.kipp ? "" : "disabled"}>beide Seiten − <i style="font-family:Georgia,serif">x</i></button>` : ""}
                <button data-a="teilen" ${teiler && !s.kipp ? "" : "disabled"}>beide Seiten : ${teiler || "…"}</button>
                <button class="warn" data-a="falsch" ${s.L.g && !s.kipp ? "" : "disabled"}>nur links − 1</button>
                <button class="hell" data-a="zurueck">↩ zurück</button>
            </div>${rueck(r)}
            <div class="ms-kette">${s.kette.map(k => `<span>${k}</span>`).join("")}</div></div>`,
        merke: `<b>Merke: Waage-Regel</b>Eine Gleichung ist wie eine Waage im Gleichgewicht. Du darfst auf <b>beiden Seiten das Gleiche</b> tun: gleich viel wegnehmen, dazulegen oder durch dieselbe Zahl teilen. Ziel: <i>x</i> allein auf einer Seite.`,
        regler: wahl("stufe", [["plus", "x + 3 = 7"], ["mal", "2x + 3 = 11"], ["beide", "x auf beiden Seiten"]], s.stufe),
        schritte: [["Lösung", `<i>x</i> = ${s.wert}`], ["Probe", JSON.parse(s.start).map(t => term(t)).join(" = ").replace(/(\d*)<i>x<\/i>/g, (m, a) => `${a ? a + " · " : ""}${s.wert}`)]], schritteTitel: "Zum Aufdecken" };
};
GK.waage.knopf = (a, t, api) => {
    const s = GS.waage, vor = `${term(s.L)} = ${term(s.R)}`;
    if (a === "zurueck"){ if (s.kipp){ s.L.g++; s.kipp = null; } else { const z = s._hist && s._hist.pop(); if (z){ s.L = z[0]; s.R = z[1]; s.kette = z[2]; } } return api.zeichnen(); }
    s._hist = s._hist || []; const merk = () => s._hist.push([Object.assign({}, s.L), Object.assign({}, s.R), s.kette.slice()]);
    const eintrag = op => { s.kette[s.kette.length - 1] = `${vor}  <b>| ${op}</b>`; s.kette.push(`${term(s.L)} = ${term(s.R)}`); };
    if (a === "g1"){ merk(); s.L.g--; s.R.g--; eintrag("− 1"); }
    if (a === "gAlle"){ merk(); const m = Math.min(s.L.g, s.R.g); s.L.g -= m; s.R.g -= m; eintrag(`− ${m}`); }
    if (a === "x1"){ merk(); const m = Math.min(s.L.x, s.R.x); s.L.x -= m; s.R.x -= m; eintrag(`− ${m === 1 ? "" : m}x`); }
    if (a === "teilen"){ merk(); const d = s.L.x; s.L.x = 1; s.R.g /= d; eintrag(`: ${d}`); }
    if (a === "falsch"){ s.L.g--; s.kipp = 1; }
    if (s.L.x === 0 && s.R.x > 0){ const t2 = s.L; s.L = s.R; s.R = t2; s.kette.push(`${term(s.L)} = ${term(s.R)}  <b>(Seiten getauscht)</b>`); }
    api.zeichnen();
};
GK.waage.neu = () => { GS.waage._hist = []; waageNeu(); };
GK.waage.set = () => GK.waage.neu();

const gleichung = ET.neu({ id: "gleichung", titel: "Gleichungen mit der Waage", unter: "Klasse 6–9", hash: "gleichung", speicher: "lt-gleichung",
    kapitel: [["waage", "Waage-Regel"]], K: GK, S: GS, aufgebaut: css });

/* =====================================================================
   2) Negative Zahlen
   ===================================================================== */
const NS = { kap: "thermo", thermo: { t: -3, d: 5 }, strahl: { a: -2, b: 5, op: "+", stufe: "1" }, vergleich: { a: -3, b: 2, wahl: null } };
const NK = {};
NK.thermo = () => {
    const { t, d } = NS.thermo, e = t + d, W = 360, H = 560, X = 180, Y0 = 60, Y1 = 470, pos = v => Y1 - (v + 15) / 30 * (Y1 - Y0);
    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" style="max-height:62vh"><rect x="${X - 16}" y="${Y0 - 20}" width="32" height="${Y1 - Y0 + 30}" rx="16" fill="#fff" stroke="#7c8a96" stroke-width="3"/><circle cx="${X}" cy="${Y1 + 40}" r="32" fill="#d1342b" stroke="#a5241c" stroke-width="3"/>`;
    svg += `<rect x="${X - 8}" y="${pos(t)}" width="16" height="${Y1 + 20 - pos(t)}" fill="#d1342b"/>`;
    for (let v = -15; v <= 15; v++){ const y = pos(v), lang = v % 5 === 0; svg += `<line x1="${X + 18}" y1="${y}" x2="${X + 18 + (lang ? 26 : 12)}" y2="${y}" class="st" stroke-width="${v === 0 ? 4 : 2}"/>`; if (lang) svg += `<text x="${X + 54}" y="${y + 9}" font-size="26" font-weight="900" class="${v < 0 ? "txa" : v > 0 ? "txr" : "tx"}">${vz(v)}</text>`; }
    svg += `<text x="${X - 40}" y="${pos(t) + 9}" text-anchor="end" font-size="24" font-weight="900" class="tx">${vz(t)} °C ▶</text>`;
    svg += `<g data-s="1"><path d="M${X - 60} ${pos(t)} C ${X - 110} ${pos(t)}, ${X - 110} ${pos(e)}, ${X - 60} ${pos(e)}" fill="none" stroke="#d17a1c" stroke-width="5" marker-end="url(#pf)"/><text x="${X - 118}" y="${(pos(t) + pos(e)) / 2 + 8}" text-anchor="end" font-size="24" font-weight="900" class="txb">${d > 0 ? "+" : "−"}${Math.abs(d)}</text></g>`;
    svg += `<g data-s="2"><circle cx="${X}" cy="${pos(e)}" r="11" fill="#2f4a1f"/><text x="${X - 40}" y="${pos(e) + 9}" text-anchor="end" font-size="26" font-weight="900" fill="#2e8b57">${vz(e)} °C ◀</text></g>`;
    svg += `<defs><marker id="pf" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#d17a1c"/></marker></defs></svg>`;
    return { frage: `Es ist ${vz(t)} °C. Dann wird es ${Math.abs(d)} Grad ${d > 0 ? "wärmer" : "kälter"}. Wie warm ist es jetzt?`,
        aufgabe: `${vz(t)} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = ${L(vz(e))}`,
        bild: svg,
        merke: `<b>Merke</b>Unter 0 °C sind die Temperaturen <b>negativ</b> (−3 °C = 3 Grad unter null). <b>Wärmer</b> = nach oben = plus, <b>kälter</b> = nach unten = minus. Über die 0 hinweg: erst bis 0, dann weiter.`,
        regler: stepper("Start", "t", t) + stepper("Änderung", "d", d),
        schritte: [[d > 0 ? "Wärmer – also nach oben" : "Kälter – also nach unten", `${d > 0 ? "+" : "−"}${Math.abs(d)}`], ["Neue Temperatur", `${vz(e)} °C`]], schritteTitel: "Rechenweg" };
};
NK.thermo.st = (k, d) => { const s = NS.thermo; if (k === "t") s.t = grenze(s.t + d, -12, 12); else { s.d = grenze(s.d + d, -12, 12); if (!s.d) s.d = d; } if (Math.abs(s.t + s.d) > 15) s.d = Math.sign(s.d) * (15 - Math.abs(s.t)); };
NK.thermo.neu = () => { const t = zuf(-8, 8); let d; do d = zuf(-9, 9); while (!d || Math.abs(t + d) > 14 || Math.sign(t) === Math.sign(t + d)); NS.thermo = { t, d }; };

NK.strahl = () => {
    const s = NS.strahl, b = s.b, eff = s.op === "+" ? b : -b, e = s.a + eff;
    const W = 1000, X0 = 30, X1 = 970, Y = 160, pos = v => X0 + (v + 10) / 20 * (X1 - X0);
    let svg = `<svg viewBox="0 0 ${W} 250" aria-hidden="true"><line x1="${X0 - 10}" y1="${Y}" x2="${X1 + 10}" y2="${Y}" class="st" stroke-width="4"/>`;
    for (let v = -10; v <= 10; v++){ const x = pos(v); svg += `<line x1="${x}" y1="${Y - (v === 0 ? 20 : 10)}" x2="${x}" y2="${Y + (v === 0 ? 20 : 10)}" class="st" stroke-width="${v === 0 ? 5 : 2}"/><text x="${x}" y="${Y + 46}" text-anchor="middle" font-size="24" font-weight="900" class="${v < 0 ? "txa" : v > 0 ? "txr" : "tx"}">${vz(v)}</text>`; }
    const x1 = pos(s.a), x2 = pos(e), h = Math.max(40, Math.abs(x2 - x1) * .45);
    svg += `<circle cx="${x1}" cy="${Y}" r="10" class="fa"/><g data-s="1"><path d="M${x1} ${Y - 8} Q${(x1 + x2) / 2} ${Y - 8 - h} ${x2} ${Y - 8}" fill="none" class="lb" stroke-width="6" stroke-linecap="round"/><text x="${(x1 + x2) / 2}" y="${Y - 16 - h / 2}" text-anchor="middle" font-size="26" font-weight="900" class="txb">${eff > 0 ? "→ " : "← "}${Math.abs(eff)}</text></g><g data-s="2"><circle cx="${x2}" cy="${Y}" r="12" fill="#2e8b57"/></g></svg>`;
    const aufg = `${vz(s.a)} ${s.op} ${s.stufe === "2" ? kl(b) : vz(b)}`;
    const richt = s.stufe === "2" && b < 0 ? (s.op === "−" ? "Minus eine negative Zahl = plus: nach rechts" : "Plus eine negative Zahl = minus: nach links") : (eff > 0 ? "Plus: nach rechts" : "Minus: nach links");
    return { frage: "Rechne am Zahlenstrahl: In welche Richtung, wie weit?",
        aufgabe: `${aufg} = ${L(vz(e))}`,
        bild: svg,
        merke: s.stufe === "2" ? `<b>Merke: Vorzeichenregeln</b>+ (+3) = +3 → rechts · + (−3) = −3 → links · − (+3) = −3 → links · <b>− (−3) = +3 → rechts</b>. Gleiche Zeichen werden plus, verschiedene werden minus.`
            : `<b>Merke</b>Am Zahlenstrahl: <b>Plus → nach rechts</b>, <b>Minus → nach links</b>. Links von der 0 liegen die negativen Zahlen. Je weiter rechts, desto größer.`,
        regler: wahl("stufe", [["1", "Kl. 6: über die 0"], ["2", "Kl. 7: mit Klammern"]], s.stufe) + stepper("Start", "a", s.a) + wahl("op", [["+", "+"], ["−", "−"]], s.op) + stepper("Zahl", "b", b),
        schritte: [["Richtung", richt], ["Wie weit?", `${Math.abs(eff)} Schritte`], ["Ergebnis", vz(e)]], schritteTitel: "Rechenweg" };
};
function strahlOk(){ const s = NS.strahl; if (s.stufe === "1" && s.b < 0) s.b = -s.b; if (!s.b) s.b = 1; const e = s.a + (s.op === "+" ? s.b : -s.b); if (e < -10 || e > 10){ s.b = s.b > 0 ? s.b - 1 : s.b + 1; return strahlOk(); } }
NK.strahl.st = (k, d) => { const s = NS.strahl; if (k === "a") s.a = grenze(s.a + d, -9, 9); else s.b = grenze(s.b + d, s.stufe === "2" ? -9 : 1, 9); strahlOk(); };
NK.strahl.set = () => strahlOk();
NK.strahl.neu = () => { const s = NS.strahl; s.a = zuf(-8, 8); s.op = nimm(["+", "−"]); s.b = s.stufe === "2" ? nimm([-1, 1]) * zuf(1, 8) : zuf(2, 9); strahlOk(); };

NK.vergleich = () => {
    const { a, b, wahl: w } = NS.vergleich, soll = a < b ? "<" : a > b ? ">" : "=";
    const r = w ? (w === soll ? { ok: true, text: `Richtig ✓ ${vz(a)} ${soll} ${vz(b)} – ${soll === "=" ? "beide gleich" : `${vz(soll === "<" ? b : a)} liegt weiter rechts am Zahlenstrahl`}.` } : { ok: false, text: `Nicht ganz: ${vz(a)} ${soll} ${vz(b)}. Denk an den Zahlenstrahl – oder ans Thermometer: −8 °C ist kälter als −2 °C.` }) : null;
    return { frage: "Welches Zeichen passt? Die Klasse entscheidet – dann antippen.",
        aufgabe: `<span class="ms-gl">${vz(a)} <span style="color:#d1342b">${w || "?"}</span> ${vz(b)}</span>`,
        bild: `<div class="ms-spalte"><div class="ms-wahl">${["<", "=", ">"].map(o => `<button data-x="w:${o}" class="${w ? (o === soll ? "ok" : o === w ? "nein" : "") : ""}">${o}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Am Zahlenstrahl ist die Zahl <b>weiter rechts größer</b>. Bei negativen Zahlen heißt das: −2 ist größer als −8, weil −2 näher an der 0 liegt.`, schritte: [] };
};
NK.vergleich.x = (x, t, api) => { if (NS.vergleich.wahl) return; NS.vergleich.wahl = x.slice(2); api.zeichnen(); };
NK.vergleich.neu = () => { let a, b; do { a = zuf(-12, 9); b = zuf(-12, 9); } while (a >= 0 && b >= 0); if (Math.random() < .08) b = a; NS.vergleich = { a, b, wahl: null }; };

const negativ = ET.neu({ id: "negativ", titel: "Negative Zahlen", unter: "Klasse 6/7", hash: "negativ", speicher: "lt-negativ",
    kapitel: [["thermo", "Thermometer"], ["strahl", "Rechnen am Zahlenstrahl"], ["vergleich", "Vergleichen"]], K: NK, S: NS, aufgebaut: css });

/* =====================================================================
   3) Koordinatensystem
   ===================================================================== */
const KS = { kap: "ablesen", bereich: "1", ablesen: { x: 3, y: 5 }, setzen: { x: 4, y: 2, tipp: null } };
const KK = {};
function koordSvg(punkt, klick, tipp){
    const voll = KS.bereich === "2", min = voll ? -5 : 0, max = voll ? 5 : 10, n = max - min, S = 52, R = 40, W = n * S + 2 * R;
    const px = v => R + (v - min) * S, py = v => R + (max - v) * S;
    let svg = `<svg viewBox="0 0 ${W} ${W}" aria-hidden="true" style="max-height:70vh">`;
    for (let v = min; v <= max; v++){ svg += `<line x1="${px(v)}" y1="${py(min)}" x2="${px(v)}" y2="${py(max)}" stroke="#dbe4ec" stroke-width="2"/><line x1="${px(min)}" y1="${py(v)}" x2="${px(max)}" y2="${py(v)}" stroke="#dbe4ec" stroke-width="2"/>`; }
    const ax0 = voll ? 0 : 0;
    svg += `<line x1="${px(min)}" y1="${py(ax0)}" x2="${px(max) + 14}" y2="${py(ax0)}" class="st" stroke-width="4"/><path d="M${px(max) + 24} ${py(ax0)} l-14 -8 v16 z" fill="#2f4a1f"/><line x1="${px(ax0)}" y1="${py(min)}" x2="${px(ax0)}" y2="${py(max) - 14}" class="st" stroke-width="4"/><path d="M${px(ax0)} ${py(max) - 24} l-8 14 h16 z" fill="#2f4a1f"/>`;
    svg += `<text x="${px(max) + 10}" y="${py(ax0) - 14}" font-size="26" font-weight="900" fill="#1d5fa8" font-style="italic" font-family="Georgia,serif">x</text><text x="${px(ax0) + 14}" y="${py(max) - 4}" font-size="26" font-weight="900" fill="#d1342b" font-style="italic" font-family="Georgia,serif">y</text>`;
    for (let v = min; v <= max; v++){ if (v === 0 && voll) continue; svg += `<text x="${px(v)}" y="${py(ax0) + 26}" text-anchor="middle" font-size="18" font-weight="800" class="txg">${vz(v)}</text>`; if (v) svg += `<text x="${px(ax0) - 10}" y="${py(v) + 6}" text-anchor="end" font-size="18" font-weight="800" class="txg">${vz(v)}</text>`; }
    if (punkt){
        svg += `<g data-s="0"><line x1="${px(punkt.x)}" y1="${py(0)}" x2="${px(punkt.x)}" y2="${py(punkt.y)}" stroke="#d1342b" stroke-width="3" stroke-dasharray="8 6"/><line x1="${px(0)}" y1="${py(0)}" x2="${px(punkt.x)}" y2="${py(0)}" stroke="#1d5fa8" stroke-width="5"/></g>`;
        svg += `<circle cx="${px(punkt.x)}" cy="${py(punkt.y)}" r="11" fill="#2f4a1f"/><text x="${px(punkt.x) + 14}" y="${py(punkt.y) - 12}" font-size="26" font-weight="900" class="tx">P</text>`;
    }
    if (klick){
        for (let x = min; x <= max; x++) for (let y = min; y <= max; y++) svg += `<circle cx="${px(x)}" cy="${py(y)}" r="${S / 2 - 2}" fill="transparent" data-x="p:${x}:${y}" style="cursor:pointer"/>`;
        if (tipp) svg += `<circle cx="${px(tipp.x)}" cy="${py(tipp.y)}" r="12" fill="${tipp.ok ? "#2e8b57" : "#d1342b"}" pointer-events="none"/>`;
        if (tipp && !tipp.ok) svg += `<circle cx="${px(klick.x)}" cy="${py(klick.y)}" r="12" fill="none" stroke="#2e8b57" stroke-width="4" stroke-dasharray="5 4" pointer-events="none"/>`;
    }
    return svg + `</svg>`;
}
const bereichWahl = () => wahl("bereich", [["1", "0 bis 10"], ["2", "−5 bis 5"]], KS.bereich);
KK.ablesen = () => {
    const p = KS.ablesen;
    return { frage: "Welche Koordinaten hat der Punkt P?", aufgabe: `P ( ${L(vz(p.x))} | ${L(vz(p.y))} )`,
        bild: `<div class="ms-svgbox">${koordSvg(p)}</div>`,
        merke: `<b>Merke</b>Erst die <b style="color:#1d5fa8">x-Koordinate</b> (nach rechts/links), dann die <b style="color:#d1342b">y-Koordinate</b> (nach oben/unten). Eselsbrücke: <b>Erst durch den Flur, dann die Treppe hoch.</b> Man schreibt P(x | y).`,
        regler: bereichWahl(),
        schritte: [["Vom Ursprung nach rechts/links", `x = ${vz(p.x)}`], ["Dann nach oben/unten", `y = ${vz(p.y)}`], ["Also", `P(${vz(p.x)} | ${vz(p.y)})`]], schritteTitel: "Rechenweg" };
};
const zufPunkt = () => { const v = KS.bereich === "2"; let x, y; do { x = v ? zuf(-5, 5) : zuf(1, 10); y = v ? zuf(-5, 5) : zuf(1, 10); } while (x === y || (v && (!x || !y))); return { x, y }; };
KK.ablesen.neu = () => { KS.ablesen = zufPunkt(); };
KK.ablesen.set = () => KK.ablesen.neu();
KK.setzen = () => {
    const p = KS.setzen, t = p.tipp;
    const r = !t ? null : t.ok ? { ok: true, text: `Richtig ✓ Erst ${vz(p.x)} nach ${p.x < 0 ? "links" : "rechts"}, dann ${vz(p.y)} nach ${p.y < 0 ? "unten" : "oben"}.` }
        : (t.x === p.y && t.y === p.x) ? { ok: false, text: `Fast – du hast <b>x und y vertauscht</b>. Erst durch den Flur (x), dann die Treppe hoch (y). Der grüne Kreis zeigt die richtige Stelle.` }
        : { ok: false, text: `Das ist (${vz(t.x)} | ${vz(t.y)}). Der grüne Kreis zeigt, wo (${vz(p.x)} | ${vz(p.y)}) liegt.` };
    return { frage: "Setz den Punkt: Tippe auf die richtige Kreuzung.", aufgabe: `Q ( ${vz(p.x)} | ${vz(p.y)} )`,
        bild: `<div class="ms-spalte"><div class="ms-svgbox">${koordSvg(null, p, t)}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Erst <b style="color:#1d5fa8">x</b> auf der waagerechten Achse, dann <b style="color:#d1342b">y</b> nach oben. Negative Zahlen: nach links bzw. nach unten.`,
        regler: bereichWahl(), schritte: [] };
};
KK.setzen.x = (x, t, api) => { const p = KS.setzen; if (p.tipp && p.tipp.ok) return; const [, a, b] = x.split(":").map(Number); p.tipp = { x: a, y: b, ok: a === p.x && b === p.y }; api.zeichnen(); };
KK.setzen.neu = () => { KS.setzen = Object.assign(zufPunkt(), { tipp: null }); };
KK.setzen.set = () => KK.setzen.neu();
const koord = ET.neu({ id: "koord", titel: "Koordinatensystem", unter: "Klasse 5–8", hash: "koord", speicher: "lt-koord",
    kapitel: [["ablesen", "Punkt ablesen"], ["setzen", "Punkt setzen"]], K: KK, S: KS, aufgebaut: css });

/* =====================================================================
   4) Dreisatz & Zuordnungen
   ===================================================================== */
// proportional: [Menge-Einheit, Größe-Einheit, Satz(a, w, b)] – w = Wert für a
const PROP = [
    { e1: "Hefte", e2: "€", geld: true, satz: (a, w, b) => `${a} Hefte kosten ${komma(w)} €. Wie viel kosten ${b} Hefte?` },
    { e1: "Brötchen", e2: "€", geld: true, satz: (a, w, b) => `${a} Brötchen kosten ${komma(w)} €. Wie viel kosten ${b} Brötchen?` },
    { e1: "Liter", e2: "km", geld: false, satz: (a, w, b) => `Mit ${a} Litern Benzin fährt ein Auto ${w} km. Wie weit kommt es mit ${b} Litern?` },
    { e1: "Stunden", e2: "€", geld: true, satz: (a, w, b) => `Für ${a} Stunden Arbeit bekommt man ${komma(w)} €. Wie viel für ${b} Stunden?` },
    { e1: "Kisten", e2: "kg", geld: false, satz: (a, w, b) => `${a} Kisten Äpfel wiegen ${w} kg. Wie viel wiegen ${b} Kisten?` },
];
const ANTI = [
    { e1: "Personen", e2: "Tage", satz: (a, w, b) => `${a} Personen streichen einen Zaun in ${w} Tagen. Wie lange brauchen ${b} Personen?` },
    { e1: "Pumpen", e2: "Stunden", satz: (a, w, b) => `${a} Pumpen leeren ein Becken in ${w} Stunden. Wie lange brauchen ${b} Pumpen?` },
    { e1: "Kinder", e2: "Bonbons", satz: (a, w, b) => `Eine Tüte Bonbons reicht für ${a} Kinder, jedes bekommt ${w}. Wie viele bekommt jedes bei ${b} Kindern?` },
    { e1: "Busse", e2: "Fahrten", satz: (a, w, b) => `Mit ${a} Bussen braucht man ${w} Fahrten. Wie viele Fahrten sind es mit ${b} Bussen?` },
];
const ART = [
    ["Anzahl Hefte → Preis", "prop"], ["Anzahl Arbeiter → Arbeitszeit für eine Mauer", "anti"], ["Alter eines Kindes → Körpergröße", "keine"], ["Liter Wasser → Gewicht", "prop"],
    ["Geschwindigkeit → Fahrzeit für 100 km", "anti"], ["Anzahl Pizzastücke → Größe eines Stücks", "anti"], ["Uhrzeit → Temperatur draußen", "keine"], ["Minuten telefonieren → Kosten (fester Preis pro Minute)", "prop"],
    ["Schuhgröße → Note in Mathe", "keine"], ["Anzahl Kinder → Geld pro Kind (fester Betrag wird geteilt)", "anti"], ["Gefahrene km → verbrauchtes Benzin", "prop"], ["Anzahl Tore → Zuschauer im Stadion", "keine"],
];
const DS = { kap: "prop", prop: null, anti: null, art: { i: 0, wahl: null } };
const DK = {};
function tabelle(e1, e2, z, schritt){
    const [a, w, eins, b, e] = z;
    return `<table class="ms-tab"><tr><th>${e1}</th><th></th><th>${e2}</th><th></th></tr>
        <tr><td>${a}</td><td></td><td>${schritt.f(w)}</td><td></td></tr>
        <tr><td class="pf">${schritt.op1}</td><td></td><td class="pf">${schritt.op2}</td><td></td></tr>
        <tr><td>1</td><td></td><td>${L(schritt.f(eins))}</td><td></td></tr>
        <tr><td class="pf">${schritt.op3}</td><td></td><td class="pf">${schritt.op4}</td><td></td></tr>
        <tr><td>${b}</td><td></td><td>${L(schritt.f(e))}</td><td></td></tr></table>`;
}
DK.prop = () => {
    if (!DS.prop) DK.prop.neu();
    const { t, a, w, b } = DS.prop, eins = w / a, e = eins * b, f = x => t.geld ? komma(x) : String(Math.round(x * 100) / 100).replace(".", ",");
    return { frage: "Proportional: Doppelt so viel → doppelt so viel. Rechne über die 1.",
        bild: `<div class="ms-spalte"><div class="ms-aufgabe">${t.satz(a, w, b)}</div>${tabelle(t.e1, t.e2, [a, w, eins, b, e], { f, op1: `: ${a}`, op2: `: ${a}`, op3: `· ${b}`, op4: `· ${b}` })}</div>`,
        merke: `<b>Merke: Dreisatz (proportional)</b>1. Was weiß ich? 2. Auf <b>1</b> runterrechnen: <b>beide Seiten : ${a}</b>. 3. Auf das Gesuchte hochrechnen: <b>beide Seiten · ${b}</b>. Links und rechts passiert immer <b>das Gleiche</b>.`,
        schritte: [[`Für 1 (: ${a})`, `${f(w)} : ${a} = ${f(eins)}`], [`Für ${b} (· ${b})`, `${f(eins)} · ${b} = ${f(e)}`], ["Antwortsatz", `${b} ${t.e1}: ${f(e)} ${t.e2}`]], schritteTitel: "Rechenweg" };
};
DK.prop.neu = () => { const t = nimm(PROP), a = zuf(2, 6); let b; do b = zuf(2, 9); while (b === a); const eins = t.geld ? zuf(3, 30) * .1 + (Math.random() < .5 ? 0 : .05) : zuf(2, 15) * (t.e2 === "km" ? 6 : 3); DS.prop = { t, a, w: Math.round(eins * a * 100) / 100, b }; };
DK.anti = () => {
    if (!DS.anti) DK.anti.neu();
    const { t, a, w, b } = DS.anti, eins = w * a, e = eins / b, f = x => String(x);
    return { frage: "Antiproportional: Doppelt so viele → halb so viel. Rechne über die 1 – aber umgekehrt!",
        bild: `<div class="ms-spalte"><div class="ms-aufgabe">${t.satz(a, w, b)}</div>${tabelle(t.e1, t.e2, [a, w, eins, b, e], { f, op1: `: ${a}`, op2: `· ${a}`, op3: `· ${b}`, op4: `: ${b}` })}</div>`,
        merke: `<b>Merke: Dreisatz (antiproportional)</b>Weniger ${t.e1} → <b>mehr</b> ${t.e2}. Darum: Links <b>: ${a}</b>, rechts <b>· ${a}</b>. Dann links <b>· ${b}</b>, rechts <b>: ${b}</b>. Immer das <b>Gegenteil</b>.`,
        schritte: [[`Für 1 (· ${a})`, `${w} · ${a} = ${eins}`], [`Für ${b} (: ${b})`, `${eins} : ${b} = ${e}`], ["Antwortsatz", `${b} ${t.e1}: ${e} ${t.e2}`]], schritteTitel: "Rechenweg" };
};
DK.anti.neu = () => { const t = nimm(ANTI); let a, b, w; do { a = zuf(2, 6); b = zuf(2, 8); w = zuf(2, 12); } while (a === b || (a * w) % b); DS.anti = { t, a, w, b }; };
DK.art = () => {
    const s = DS.art, [txt, soll] = ART[s.i];
    const name = { prop: "proportional", anti: "antiproportional", keine: "keins von beiden" };
    const grund = { prop: "Doppelt so viel → doppelt so viel.", anti: "Doppelt so viel → halb so viel.", keine: "Es gibt keine feste Regel – man kann nicht rechnen." };
    const r = s.wahl ? (s.wahl === soll ? { ok: true, text: `Richtig ✓ ${name[soll]}: ${grund[soll]}` } : { ok: false, text: `Nicht ganz – das ist ${name[soll]}. ${grund[soll]}` }) : null;
    return { frage: "Welche Zuordnung ist das? Prüf mit: Was passiert, wenn man das Erste verdoppelt?",
        bild: `<div class="ms-spalte"><div class="ms-gross" style="font-size:clamp(22px,4vmin,48px)">${txt}</div>
            <div class="ms-wahl text">${Object.entries(name).map(([k, t]) => `<button data-x="w:${k}" class="${s.wahl ? (k === soll ? "ok" : k === s.wahl ? "nein" : "") : ""}">${t}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b><b>proportional:</b> doppelt → doppelt (je mehr, desto mehr – gleichmäßig). <b>antiproportional:</b> doppelt → halb (je mehr, desto weniger). Nicht jedes „je mehr, desto mehr“ ist proportional (Alter → Größe)!`, schritte: [] };
};
DK.art.x = (x, t, api) => { if (DS.art.wahl) return; DS.art.wahl = x.slice(2); api.zeichnen(); };
DK.art.neu = () => { let i; do i = zuf(0, ART.length - 1); while (i === DS.art.i); DS.art = { i, wahl: null }; };
const dreisatz = ET.neu({ id: "dreisatz", titel: "Dreisatz & Zuordnungen", unter: "Klasse 6–8", hash: "dreisatz", speicher: "lt-dreisatz",
    kapitel: [["prop", "Proportional"], ["anti", "Antiproportional"], ["art", "Welche Zuordnung?"]], K: DK, S: DS, aufgebaut: css });

/* =====================================================================
   5) Winkel
   ===================================================================== */
const WS = { kap: "arten", arten: { w: 60, grad: "1" }, messen: { w: 125, geo: false } };
const WK = {};
const winkelArt = w => w < 90 ? "spitzer Winkel" : w === 90 ? "rechter Winkel" : w < 180 ? "stumpfer Winkel" : w === 180 ? "gestreckter Winkel" : w < 360 ? "überstumpfer Winkel" : "Vollwinkel";
function winkelSvg(w, opt){
    const W = 700, H = 460, cx = 350, cy = 300, r = 230, rad = w * Math.PI / 180;
    const ex = cx + r * Math.cos(rad), ey = cy - r * Math.sin(rad);
    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" ${opt.zieh ? 'class="winkel-zieh"' : ""}>`;
    if (opt.geo){
        svg += `<g opacity=".9"><path d="M${cx - 270} ${cy} A270 270 0 0 1 ${cx + 270} ${cy} Z" fill="rgba(156,200,255,.25)" stroke="#5a8fd0" stroke-width="2"/>`;
        for (let g = 0; g <= 180; g += 5){ const a = g * Math.PI / 180, l = g % 10 === 0 ? 22 : 11; svg += `<line x1="${cx + 270 * Math.cos(a)}" y1="${cy - 270 * Math.sin(a)}" x2="${cx + (270 - l) * Math.cos(a)}" y2="${cy - (270 - l) * Math.sin(a)}" stroke="#2f5d8a" stroke-width="2"/>`; if (g % 30 === 0) svg += `<text x="${cx + 232 * Math.cos(a)}" y="${cy - 232 * Math.sin(a) + 7}" text-anchor="middle" font-size="18" font-weight="900" fill="#2f5d8a">${g}</text>`; }
        svg += `</g>`;
    }
    const bogenR = 70, large = w > 180 ? 1 : 0;
    svg += w >= 360 ? `<circle cx="${cx}" cy="${cy}" r="${bogenR}" fill="rgba(217,130,43,.25)" stroke="#d9822b" stroke-width="4"/>`
        : w === 90 ? `<path d="M${cx + 42} ${cy} V${cy - 42} H${cx}" fill="rgba(217,130,43,.25)" stroke="#d9822b" stroke-width="4"/><circle cx="${cx + 20}" cy="${cy - 20}" r="5" fill="#d9822b"/>`
        : `<path d="M${cx} ${cy} L${cx + bogenR} ${cy} A${bogenR} ${bogenR} 0 ${large} 0 ${cx + bogenR * Math.cos(rad)} ${cy - bogenR * Math.sin(rad)} Z" fill="rgba(217,130,43,.25)" stroke="#d9822b" stroke-width="4"/>`;
    svg += `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" class="st" stroke-width="6" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="#1d5fa8" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="8" class="fa"/>`;
    if (opt.zieh) svg += `<circle cx="${ex}" cy="${ey}" r="22" fill="#1d5fa8" opacity=".25"/><circle cx="${ex}" cy="${ey}" r="12" fill="#1d5fa8"/>`;
    if (opt.grad) svg += `<text x="${cx + 105 * Math.cos(rad / 2)}" y="${cy - 105 * Math.sin(rad / 2) + 10}" text-anchor="middle" font-size="30" font-weight="900" class="txb">${w}°</text>`;
    return svg + `</svg>`;
}
// Ziehen am blauen Schenkel: Winkel aus der Fingerposition
function winkelZiehen(el, api, setze){
    const svg = el.querySelector(".ek-bild svg.winkel-zieh"); if (!svg) return;
    const ausPunkt = e => { const b = svg.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 700 - 350, y = 300 - (e.clientY - b.top) / b.height * 460; let g = Math.atan2(y, x) * 180 / Math.PI; if (g < 0) g += 360; return Math.round(g / 5) * 5 || 360; };
    let zieht = false;
    svg.addEventListener("pointerdown", e => { zieht = true; svg.setPointerCapture(e.pointerId); setze(ausPunkt(e)); api.zeichnenWinkel(); e.preventDefault(); });
    svg.addEventListener("pointermove", e => { if (!zieht) return; setze(ausPunkt(e)); api.zeichnenWinkel(); });
    svg.addEventListener("pointerup", () => { zieht = false; api.zeichnen(); });
}
WK.arten = () => {
    const s = WS.arten;
    return { frage: "Zieh am blauen Schenkel (oder nutze + und −). Wie heißt der Winkel?",
        aufgabe: `<span class="ms-gross">${s.grad === "1" ? `${s.w}° – ` : ""}${L(winkelArt(s.w))}</span>`,
        bild: `<div class="ms-svgbox">${winkelSvg(s.w, { zieh: true, grad: s.grad === "1" })}</div>`,
        merke: `<b>Merke: Winkelarten</b>spitz: kleiner als 90° · <b>recht: genau 90°</b> (Ecke wie beim Blatt) · stumpf: zwischen 90° und 180° · gestreckt: 180° (gerade Linie) · überstumpf: über 180° · Vollwinkel: 360°`,
        regler: stepper("Winkel", "w", s.w + "°") + wahl("grad", [["1", "Grad zeigen"], ["0", "Grad verdecken"]], s.grad),
        nachher: (el, api) => { api.zeichnenWinkel = () => { const sv = el.querySelector(".ek-bild svg.winkel-zieh"); if (!sv) return; const neu = winkelSvg(WS.arten.w, { zieh: true, grad: WS.arten.grad === "1" }); sv.innerHTML = neu.slice(neu.indexOf(">") + 1, neu.lastIndexOf("</svg>")); }; winkelZiehen(el, api, g => { WS.arten.w = g; }); },
        schritte: [] };
};
WK.arten.st = (k, d) => { const s = WS.arten; s.w = grenze(s.w + d * 5, 5, 360); };
WK.arten.neu = () => { WS.arten.w = nimm([30, 45, 60, 90, 120, 150, 180, 210, 270, 300]); };
WK.messen = () => {
    const s = WS.messen, mess = s.w > 180 ? 360 - s.w : s.w;
    return { frage: "Schätze zuerst: Wie groß ist der Winkel? Dann das Geodreieck anlegen.",
        aufgabe: `<span class="ms-gross">${L(s.w + "°")}</span>`,
        bild: `<div class="ms-spalte"><div class="ms-svgbox">${winkelSvg(s.w, { geo: s.geo && s.w <= 180 })}</div>
            <div class="ms-knoepfe"><button data-a="geo">${s.geo ? "Geodreieck weg" : "📐 Geodreieck anlegen"}</button></div>
            ${s.geo && s.w > 180 ? `<div class="ms-rueck info">Überstumpf: Miss den <b>kleinen</b> Winkel außen (${mess}°) und rechne 360° − ${mess}° = <b>${s.w}°</b>.</div>` : ""}</div>`,
        merke: `<b>Merke: Messen</b>1. Nullpunkt des Geodreiecks auf den <b>Scheitel</b>. 2. Die Null-Linie auf den einen Schenkel. 3. Am anderen Schenkel ablesen – auf der Skala, die bei 0 beginnt. Erst schätzen: spitz, recht oder stumpf?`,
        schritte: [["Winkelart", winkelArt(s.w)], ["Gemessen", s.w + "°"]], schritteTitel: "Auflösung" };
};
WK.messen.knopf = (a, t, api) => { if (a === "geo"){ WS.messen.geo = !WS.messen.geo; api.zeichnen(); } };
WK.messen.neu = () => { let w; do w = zuf(2, 70) * 5; while (w === 90 || w === 180 || w === WS.messen.w); WS.messen = { w, geo: false }; };
const winkel = ET.neu({ id: "winkel", titel: "Winkel", unter: "Klasse 5–7", hash: "winkel", speicher: "lt-winkel",
    kapitel: [["arten", "Winkelarten"], ["messen", "Schätzen & messen"]], K: WK, S: WS, aufgebaut: css });

/* =====================================================================
   6) Fläche & Umfang
   ===================================================================== */
const FS = { kap: "rechteck", rechteck: { a: 6, b: 4, zeig: "" }, form: { a1: 6, b1: 3, a2: 3, b2: 3 }, vergleich: { r1: [6, 2], r2: [4, 3], wahl: null } };
const FK = {};
function rechteckSvg(a, b, zeig, extra){
    const S = Math.min(56, Math.floor(620 / Math.max(a, 1)), Math.floor(380 / Math.max(b, 1))), W = a * S + 140, H = b * S + 110, X = 60, Y = 50;
    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++){
        const n = j * a + i + 1;
        svg += `<rect x="${X + i * S}" y="${Y + j * S}" width="${S}" height="${S}" fill="${zeig === "f" ? (j % 2 ? "#cfe3f1" : "#b9d6ee") : "#fff"}" stroke="#c9d6e3" stroke-width="2"/>`;
        if (zeig === "f") svg += `<text x="${X + i * S + S / 2}" y="${Y + j * S + S * .62}" text-anchor="middle" font-size="${S * .36}" font-weight="900" fill="#1d5fa8">${n}</text>`;
    }
    svg += `<rect x="${X}" y="${Y}" width="${a * S}" height="${b * S}" fill="none" stroke="${zeig === "u" ? "#d1342b" : "#2f4a1f"}" stroke-width="${zeig === "u" ? 7 : 4}"/>`;
    if (zeig === "u"){ // Kanten zählen
        let k = 0; const kante = (x, y) => { k++; svg += `<text x="${x}" y="${y}" text-anchor="middle" font-size="${S * .32}" font-weight="900" fill="#d1342b">${k}</text>`; };
        for (let i = 0; i < a; i++) kante(X + i * S + S / 2, Y - 10);
        for (let j = 0; j < b; j++) kante(X + a * S + 18, Y + j * S + S / 2 + 6);
        for (let i = a - 1; i >= 0; i--) kante(X + i * S + S / 2, Y + b * S + 26);
        for (let j = b - 1; j >= 0; j--) kante(X - 18, Y + j * S + S / 2 + 6);
    }
    svg += `<text x="${X + a * S / 2}" y="${H - 8}" text-anchor="middle" font-size="22" font-weight="900" class="txb">a = ${a} cm</text><text x="${W - 14}" y="${Y + b * S / 2}" text-anchor="middle" font-size="22" font-weight="900" class="txb" transform="rotate(-90 ${W - 14} ${Y + b * S / 2})">b = ${b} cm</text>`;
    return svg + (extra || "") + `</svg>`;
}
FK.rechteck = () => {
    const { a, b, zeig } = FS.rechteck;
    return { frage: "Ein Kästchen ist 1 cm lang. Umfang: Wie lang ist der Rand? Fläche: Wie viele Kästchen passen hinein?",
        bild: `<div class="ms-spalte"><div class="ms-svgbox">${rechteckSvg(a, b, zeig)}</div>
            <div class="ms-knoepfe"><button data-a="u" class="${zeig === "u" ? "" : "hell"}">Umfang zeigen</button><button data-a="f" class="${zeig === "f" ? "" : "hell"}">Fläche zeigen</button></div></div>`,
        merke: `<b>Merke</b><b>Umfang</b> = einmal ganz um den Rand herum: <b>u = 2 · a + 2 · b</b> (in cm). <b>Fläche</b> = wie viele Quadrate hineinpassen: <b>A = a · b</b> (in cm²). Der Umfang ist eine Länge, die Fläche zählt Kästchen!`,
        regler: stepper("a", "a", a) + stepper("b", "b", b),
        schritte: [["Umfang", `u = 2 · ${a} + 2 · ${b} = ${2 * a + 2 * b} cm`], ["Fläche", `A = ${a} · ${b} = ${a * b} cm²`]], schritteTitel: "Rechenweg" };
};
FK.rechteck.st = (k, d) => { FS.rechteck[k] = grenze(FS.rechteck[k] + d, 1, 12); };
FK.rechteck.knopf = (a, t, api) => { if (a === "u" || a === "f"){ FS.rechteck.zeig = FS.rechteck.zeig === a ? "" : a; api.zeichnen(); } };
FK.rechteck.neu = () => { FS.rechteck = { a: zuf(3, 10), b: zuf(2, 7), zeig: "" }; };

FK.form = () => {
    const { a1, b1, a2, b2 } = FS.form, S = 44, X = 50, Y = 40, W = Math.max(a1, a2) * S + 100, H = (b1 + b2) * S + 80;
    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    const feld = (x0, y0, a, b, f) => { for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) svg += `<rect x="${x0 + i * S}" y="${y0 + j * S}" width="${S}" height="${S}" fill="${f}" stroke="#fff" stroke-width="2"/>`; };
    feld(X, Y, a1, b1, "#b9d6ee"); feld(X, Y + b1 * S, a2, b2, "#f7c98a");
    svg += `<path d="M${X} ${Y} h${a1 * S} v${b1 * S} h${(a2 - a1) * S} v${b2 * S} h${-a2 * S} z" fill="none" class="st" stroke-width="4"/>`;
    svg += `<g data-s="0"><line x1="${X}" y1="${Y + b1 * S}" x2="${X + a2 * S}" y2="${Y + b1 * S}" stroke="#d1342b" stroke-width="4" stroke-dasharray="10 6"/></g>`;
    svg += `<text x="${X + a1 * S / 2}" y="${Y - 10}" text-anchor="middle" font-size="20" font-weight="900" class="txa">${a1} cm</text><text x="${X - 10}" y="${Y + b1 * S / 2 + 6}" text-anchor="end" font-size="20" font-weight="900" class="txa">${b1}</text>`;
    svg += `<text x="${X + a2 * S / 2}" y="${Y + (b1 + b2) * S + 26}" text-anchor="middle" font-size="20" font-weight="900" class="txb">${a2} cm</text><text x="${X - 10}" y="${Y + (b1 + b2 / 2) * S + 6}" text-anchor="end" font-size="20" font-weight="900" class="txb">${b2}</text></svg>`;
    const A = a1 * b1 + a2 * b2, u = 2 * Math.max(a1, a2) + 2 * (b1 + b2);
    return { frage: "Zusammengesetzte Fläche: Zerlege sie in zwei Rechtecke.",
        bild: `<div class="ms-svgbox">${svg}</div>`,
        merke: `<b>Merke</b>Zerlege die Figur in <b>Rechtecke</b>, rechne jede Fläche einzeln aus und zähle sie zusammen. Beim Umfang läufst du einmal außen herum – die Trennlinie zählt <b>nicht</b> mit.`,
        schritte: [["Trennlinie ziehen", "zwei Rechtecke"], ["Blaues Rechteck", `${a1} · ${b1} = ${a1 * b1} cm²`], ["Oranges Rechteck", `${a2} · ${b2} = ${a2 * b2} cm²`], ["Zusammen", `A = ${a1 * b1} + ${a2 * b2} = ${A} cm²`], ["Umfang (außen herum)", `u = ${u} cm`]], schritteTitel: "Rechenweg" };
};
FK.form.neu = () => { let a1, a2; do { a1 = zuf(3, 8); a2 = zuf(3, 9); } while (a1 === a2); FS.form = { a1, b1: zuf(2, 4), a2, b2: zuf(2, 3) }; };

FK.vergleich = () => {
    const { r1, r2, wahl: w } = FS.vergleich, u1 = 2 * (r1[0] + r1[1]), u2 = 2 * (r2[0] + r2[1]), A1 = r1[0] * r1[1], A2 = r2[0] * r2[1];
    const soll = u1 > u2 ? "1" : u2 > u1 ? "2" : "=";
    const r = w ? (w === soll ? { ok: true, text: `Richtig ✓ Gleiche Fläche (${A1} cm²) – aber Umfang ${u1} cm und ${u2} cm. Das lange, schmale Rechteck hat mehr Rand.` } : { ok: false, text: `Nicht ganz: Beide haben ${A1} cm² Fläche, aber der Umfang ist ${u1} cm und ${u2} cm.` }) : null;
    const box = (rr, nr) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1;min-width:0"><div class="ms-svgbox">${rechteckSvg(rr[0], rr[1], "f")}</div><b style="font-size:clamp(18px,2.6vmin,28px)">Rechteck ${nr}</b></div>`;
    return { frage: "Beide Rechtecke haben gleich viele Kästchen. Welches hat den größeren Umfang?",
        bild: `<div class="ms-spalte"><div style="display:flex;gap:14px;width:100%;align-items:flex-end;flex-wrap:wrap;justify-content:center">${box(r1, 1)}${box(r2, 2)}</div>
            <div class="ms-wahl text"><button data-x="w:1" class="${w ? (soll === "1" ? "ok" : w === "1" ? "nein" : "") : ""}">Rechteck 1</button><button data-x="w:=" class="${w ? (soll === "=" ? "ok" : w === "=" ? "nein" : "") : ""}">gleich</button><button data-x="w:2" class="${w ? (soll === "2" ? "ok" : w === "2" ? "nein" : "") : ""}">Rechteck 2</button></div>${rueck(r)}</div>`,
        merke: `<b>Merke</b>Gleiche Fläche heißt <b>nicht</b> gleicher Umfang! Je länger und schmaler ein Rechteck, desto größer ist sein Umfang. Das Quadrat hat bei gleicher Fläche den kleinsten Umfang.`,
        schritte: [["Rechteck 1", `A = ${A1} cm², u = ${u1} cm`], ["Rechteck 2", `A = ${A2} cm², u = ${u2} cm`]], schritteTitel: "Rechenweg" };
};
FK.vergleich.x = (x, t, api) => { if (FS.vergleich.wahl) return; FS.vergleich.wahl = x.slice(2); api.zeichnen(); };
FK.vergleich.neu = () => {
    const paare = [[12, [[6, 2], [4, 3], [12, 1]]], [16, [[8, 2], [4, 4]]], [18, [[9, 2], [6, 3]]], [24, [[8, 3], [6, 4], [12, 2]]], [20, [[10, 2], [5, 4]]], [36, [[9, 4], [6, 6], [12, 3]]]];
    const [, l] = nimm(paare); const m = l.slice().sort(() => Math.random() - .5);
    FS.vergleich = { r1: m[0], r2: m[1], wahl: null };
};
const flaeche = ET.neu({ id: "flaeche", titel: "Fläche & Umfang", unter: "Klasse 3–7", hash: "flaeche", speicher: "lt-flaeche",
    kapitel: [["rechteck", "Rechteck"], ["form", "Zusammengesetzte Fläche"], ["vergleich", "Gleiche Fläche – anderer Umfang?"]], K: FK, S: FS, aufgebaut: css });

window.tafelMatheSek = { gleichung, negativ, koord, dreisatz, winkel, flaeche };
})();
