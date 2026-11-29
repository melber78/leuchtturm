<?php $LT_GAST_BEREICH = "lernangebot"; require __DIR__ . "/gast-zugang.php"; ?>
<!DOCTYPE html>
<html lang="de">
<head>
<!--
  Leuchtturm – Lernangebot: Übungsstunde an der Tafel
  Eine volle Stunde zu EINEM Lernziel, alles an der Tafel:
  Wiederholen → Verstehen (Ella erklärt) → Üben in 3 Runden (leicht, mittel, knifflig)
  → Ella-Duell → Abschluss. Aufgaben werden jedes Mal neu erzeugt (la-deutsch.js),
  getrennt für Klasse 1, 2, 3, 4 – in gemischten Klassen zwei Aufgaben nebeneinander.
-->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="manifest" href="manifest.php">
<meta name="theme-color" content="#2f4a1f">
<link rel="icon" type="image/png" href="app-icon-192.png">
<title>Übungsstunde · Lernangebot · Leuchtturm</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&family=Andika:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<script src="marke/stimme.js"></script>
<script src="la-deutsch.js?v=<?= @filemtime(__DIR__ . "/la-deutsch.js") ?>"></script>
<style>
@font-face{ font-family:"Playwrite DE Grund"; font-style:normal; font-weight:400; font-display:block; src:url("schriften/playwrite-de-grund-400.woff2") format("woff2"); }
:root{ --grund:#eef2e8; --karte:#ffffff; --tinte:#23312a; --leise:#6c7a70; --gruen:#2f6a3b; --gruen2:#4f8f4c; --honig:#e2a93b; --rot:#c65a4a; --linie:#d5dfcc; --schrift:"Playwrite DE Grund","Andika",sans-serif; }
*{ box-sizing:border-box; }
html,body{ margin:0; min-height:100%; }
body{ font-family:"Nunito",system-ui,sans-serif; color:var(--tinte); background:var(--grund); -webkit-tap-highlight-color:transparent; }
button{ font:inherit; color:inherit; cursor:pointer; }
.k{ font-family:var(--schrift); }

/* Kopf */
.kopf{ display:flex; align-items:center; gap:10px; padding:10px 16px; padding-top:max(10px, env(safe-area-inset-top)); }
.kopf h1{ margin:0; font-size:clamp(1.1rem,2.4vw,1.5rem); font-weight:900; flex:1; line-height:1.1; }
.kopf h1 small{ display:block; font-size:.78rem; font-weight:800; color:var(--leise); }
.mini{ border:2px solid var(--linie); background:#fff; border-radius:12px; padding:7px 11px; font-weight:800; font-size:.9rem; display:inline-flex; gap:6px; align-items:center; text-decoration:none; color:var(--tinte); }
.mini.an{ border-color:var(--gruen); color:var(--gruen); }
:fullscreen .nur-normal{ display:none !important; }

/* Phasen-Leiste */
.phasen{ display:flex; gap:6px; padding:0 16px 10px; overflow-x:auto; scrollbar-width:none; }
.phase{ flex:none; display:flex; align-items:center; gap:6px; padding:6px 12px; border-radius:99px; background:#fff; border:2px solid var(--linie); font-weight:800; font-size:.85rem; color:var(--leise); }
.phase.an{ background:var(--gruen); color:#fff; border-color:var(--gruen); }
.phase.war{ color:var(--gruen); border-color:#b9d0b0; }
.phase i{ font-style:normal; }

/* Fläche */
.flaeche{ max-width:1300px; margin:0 auto; padding:0 16px 30px; }
.tafel{ background:var(--karte); border-radius:28px; box-shadow:0 10px 40px rgba(35,49,42,.08); padding:clamp(18px,3vw,40px); min-height:calc(100vh - 150px); display:flex; flex-direction:column; }
.oben{ display:flex; justify-content:space-between; align-items:center; gap:10px; color:var(--leise); font-weight:800; margin-bottom:12px; flex-wrap:wrap; }
.punkte{ display:flex; gap:6px; } .punkte i{ width:12px; height:12px; border-radius:50%; background:var(--linie); display:block; } .punkte i.an{ background:var(--gruen2); } .punkte i.jetzt{ background:var(--honig); }

/* Start */
.start{ max-width:980px; margin:0 auto; padding:0 16px 40px; }
.start .tafel{ min-height:0; }
.start h2{ margin:0 0 6px; font-size:clamp(1.4rem,3.4vw,2rem); font-weight:900; }
.frage{ margin:20px 0 8px; font-weight:900; }
.chips{ display:flex; flex-wrap:wrap; gap:10px; }
.chip{ border:2.5px solid var(--linie); background:#fff; border-radius:16px; padding:10px 16px; font-weight:800; text-align:left; }
.chip small{ display:block; font-weight:700; color:var(--leise); font-size:.78rem; max-width:24ch; }
.chip.an{ border-color:var(--gruen); background:#eef6ea; box-shadow:inset 0 0 0 1px var(--gruen); }
.hinweis{ color:var(--leise); font-size:.95rem; margin:6px 0 0; }

/* Knöpfe */
.knopf{ border:0; border-radius:18px; padding:14px 24px; font-weight:900; font-size:clamp(1rem,2vw,1.25rem); background:var(--gruen); color:#fff; box-shadow:0 6px 0 #1f4a28; transition:transform .1s; display:inline-flex; gap:10px; align-items:center; }
.knopf:active{ transform:translateY(3px); box-shadow:0 3px 0 #1f4a28; }
.knopf.hell{ background:#fff; color:var(--tinte); box-shadow:0 6px 0 var(--linie); border:2px solid var(--linie); }
.knopf.honig{ background:var(--honig); color:#2c2410; box-shadow:0 6px 0 #a87717; }
.reihe{ display:flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-top:auto; padding-top:20px; }

/* Einleitung / Ella */
.intro{ flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:10px; }
.intro .gross{ font-size:clamp(2rem,6vw,4rem); font-weight:900; line-height:1.05; }
.intro p{ font-size:clamp(1.1rem,2.6vw,1.6rem); max-width:34ch; margin:0; }
.ella{ width:clamp(90px,14vh,150px); height:auto; flex:none; }
.erkl-wrap{ display:grid; gap:20px; flex:1; } .erkl-wrap.zwei{ grid-template-columns:repeat(2,minmax(0,1fr)); }
.erkl{ display:flex; gap:18px; align-items:flex-start; }
.schritte{ flex:1; display:flex; flex-direction:column; gap:12px; }
.schritt{ font-family:var(--schrift); font-size:clamp(1.15rem,2.6vw,2rem); line-height:1.45; background:#f6f9f2; border-left:6px solid var(--gruen2); border-radius:14px; padding:12px 18px; }
.schritt.neu{ animation:rein .35s ease; }
.schritt b{ color:var(--gruen); }
.merke{ font-family:var(--schrift); font-size:clamp(1.15rem,2.6vw,1.9rem); background:#fff6df; border:3px solid var(--honig); border-radius:18px; padding:14px 20px; text-align:center; }
@keyframes rein{ from{ opacity:0; transform:translateY(8px); } }
.klasse-tag{ display:inline-block; background:var(--tinte); color:#fff; font-weight:900; border-radius:99px; padding:3px 14px; font-size:.95rem; margin-bottom:8px; }

/* Aufgaben */
.aufgaben{ flex:1; display:grid; gap:20px; align-content:center; } .aufgaben.zwei{ grid-template-columns:repeat(2,minmax(0,1fr)); }
.aufgabe{ display:flex; flex-direction:column; align-items:center; gap:16px; text-align:center; padding:6px; }
.aufgaben.zwei .aufgabe{ border:2.5px solid var(--linie); border-radius:22px; padding:16px; }
.aufgabe .bild{ font-size:clamp(3.4rem,10vh,6.5rem); line-height:1; }
.aufgabe .f{ font-family:var(--schrift); font-size:clamp(1.4rem,3.6vw,2.8rem); line-height:1.4; max-width:28ch; }
.aufgaben.zwei .aufgabe .f{ font-size:clamp(1.2rem,2.6vw,2.1rem); }
.aufgabe .f b{ color:var(--gruen); }
.optionen{ display:flex; flex-wrap:wrap; gap:14px; justify-content:center; width:100%; }
.opt{ min-width:clamp(90px,14vw,160px); padding:14px 22px; border-radius:20px; border:3px solid var(--linie); background:#fff; font-family:var(--schrift); font-size:clamp(1.4rem,3.4vw,2.6rem); box-shadow:0 5px 0 var(--linie); transition:transform .1s; }
.aufgaben.zwei .opt{ min-width:clamp(70px,9vw,120px); font-size:clamp(1.15rem,2.4vw,2rem); padding:10px 16px; }
.opt:active{ transform:translateY(3px); }
.opt .ob{ display:block; font-size:clamp(2.6rem,7vh,4.4rem); line-height:1.1; }
.opt.nurbild{ font-size:0; } .opt.nurbild .ob{ font-size:clamp(3rem,9vh,5rem); }
.opt.richtig{ border-color:var(--gruen2); background:#e7f4e3; box-shadow:0 5px 0 #8fbf86; }
.opt.falsch{ border-color:var(--rot); background:#fbe8e5; opacity:.55; animation:wackel .4s; }
.opt[disabled]{ cursor:default; }
@keyframes wackel{ 20%,60%{ transform:translateX(-8px); } 40%,80%{ transform:translateX(8px); } }
.satz{ display:flex; flex-wrap:wrap; gap:10px; justify-content:center; }
.wort{ font-family:var(--schrift); font-size:clamp(1.4rem,3.4vw,2.6rem); padding:6px 14px; border-radius:14px; border:3px dashed #c4d2ba; background:#fff; }
.aufgaben.zwei .wort{ font-size:clamp(1.1rem,2.3vw,1.9rem); }
.wort.richtig{ border-style:solid; border-color:var(--gruen2); background:#e7f4e3; }
.wort.falsch{ border-style:solid; border-color:var(--rot); background:#fbe8e5; animation:wackel .4s; }
.loesung{ font-family:var(--schrift); font-size:clamp(1.1rem,2.4vw,1.8rem); background:#eef6ea; border-radius:16px; padding:10px 18px; animation:rein .3s; max-width:34ch; }
.loesung.ella-pkt{ background:#fbe8e5; }
.nochmal{ font-weight:900; color:var(--rot); font-size:1.2rem; }
.tools{ display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }
.tools button{ border:2px solid var(--linie); background:#fff; border-radius:12px; padding:6px 12px; font-weight:800; color:var(--leise); }

/* Duell */
.stand{ display:flex; align-items:center; gap:14px; justify-content:center; font-weight:900; font-size:clamp(1.1rem,2.4vw,1.6rem); }
.stand b{ display:inline-block; min-width:2.2em; text-align:center; background:#fff; border:3px solid var(--linie); border-radius:14px; padding:4px 10px; }
.stand .kl b{ border-color:var(--gruen2); } .stand .el b{ border-color:#9c6b45; }

/* Abschluss */
.daumen{ display:flex; gap:16px; justify-content:center; flex-wrap:wrap; }
.daumen button{ border:3px solid var(--linie); background:#fff; border-radius:22px; padding:14px 22px; font-weight:900; display:flex; flex-direction:column; align-items:center; gap:4px; min-width:130px; }
.daumen button span{ font-size:3rem; line-height:1; }
.daumen button b{ font-size:1.6rem; color:var(--gruen); min-height:1.2em; }

@media (max-width:760px){
    .aufgaben.zwei, .erkl-wrap.zwei{ grid-template-columns:1fr; }
    .tafel{ border-radius:20px; min-height:0; }
    .erkl{ flex-direction:column; align-items:center; }
    .mini span{ display:none; }
}
</style>
</head>
<body>
<div id="app"></div>
<script>
(function(){
"use strict";
const T = window.LA_DEUTSCH || [];
const app = document.getElementById("app");
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const roh = s => String(s || "").replace(/\*\*/g, "").replace(/▢/g, "Lücke");
const lade = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const merke = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const sprich = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(roh(t)); u.lang = "de-DE"; u.rate = .85; speechSynthesis.speak(u); } catch (e) {} };
const ELLA = `<svg class="ella" viewBox="0 0 140 160" aria-hidden="true">
  <path d="M30 40 L22 8 L52 30 Z M110 40 L118 8 L88 30 Z" fill="#7b5236"/><ellipse cx="70" cy="92" rx="52" ry="60" fill="#9c6b45"/><ellipse cx="70" cy="108" rx="34" ry="40" fill="#e9d3b4"/>
  <path d="M50 96 q5 6 10 0 M65 104 q5 6 10 0 M80 96 q5 6 10 0 M58 118 q5 6 10 0 M73 118 q5 6 10 0" fill="none" stroke="#c9a67e" stroke-width="3" stroke-linecap="round"/>
  <path d="M20 86 Q4 110 22 136 Q30 120 32 96 Z M120 86 Q136 110 118 136 Q110 120 108 96 Z" fill="#7b5236"/>
  <circle cx="50" cy="62" r="22" fill="#fffdf5" stroke="#ffe066" stroke-width="5"/><circle cx="90" cy="62" r="22" fill="#fffdf5" stroke="#ffe066" stroke-width="5"/>
  <circle cx="53" cy="64" r="10" fill="#1d2b22"/><circle cx="87" cy="64" r="10" fill="#1d2b22"/><circle cx="56" cy="60" r="3.5" fill="#fff"/><circle cx="90" cy="60" r="3.5" fill="#fff"/>
  <path d="M63 76 L77 76 L70 90 Z" fill="#f4a03a"/><path d="M50 150 l-6 8 M54 150 v9 M58 150 l6 8 M82 150 l-6 8 M86 150 v9 M90 150 l6 8" stroke="#f4a03a" stroke-width="4" stroke-linecap="round"/>
  <path d="M40 30 Q70 14 100 30 L100 36 Q70 22 40 36 Z" fill="#1d4634"/><rect x="62" y="12" width="16" height="8" fill="#1d4634"/></svg>`;

/* ---------- Auswahl ---------- */
const KLASSEN = [["1", "Klasse 1"], ["2", "Klasse 2"], ["12", "Klasse 1/2", "gemischt – zwei Aufgaben"], ["3", "Klasse 3"], ["4", "Klasse 4"], ["34", "Klasse 3/4", "gemischt – zwei Aufgaben"]];
const einzel = k => k.length === 2 ? [k[0], k[1]] : [k];
const PLAN = { 20: { wdh: 3, bsp: 2, r: [4, 4, 0], duell: 3 }, 30: { wdh: 4, bsp: 2, r: [6, 6, 4], duell: 4 }, 40: { wdh: 5, bsp: 3, r: [8, 8, 6], duell: 5 }, 45: { wdh: 5, bsp: 3, r: [9, 9, 8], duell: 6 } };
let wahl = Object.assign({ klasse: "1", zeit: 40, themen: {} }, lade("lt-la-wahl", {}));
let S = null;   // laufende Stunde

function kopf(unter){
    return `<div class="kopf"><h1>Übungsstunde Deutsch<small>${esc(unter)}</small></h1>
        ${S ? `<button class="mini${S.auto ? " an" : ""}" id="auto" title="Aufgaben automatisch vorlesen – an/aus"><i class="fa-solid ${S.auto ? "fa-volume-high" : "fa-volume-xmark"}"></i><span>${S.auto ? "vorlesen an" : "vorlesen aus"}</span></button>` : ""}
        <button class="mini" id="vollbild" title="Vollbild"><i class="fa-solid fa-expand"></i><span>Vollbild</span></button>
        ${S ? `<button class="mini" id="ende" title="Stunde beenden"><i class="fa-solid fa-xmark"></i><span>Beenden</span></button>`
            : `<a class="mini nur-normal" href="sozial-stunden.php?bereich=lernangebot"><i class="fa-solid fa-arrow-left"></i><span>Lernangebot</span></a>`}</div>`;
}
function kopfAktiv(){
    const v = document.getElementById("vollbild"); if (v) v.onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) {} };
    const a = document.getElementById("auto"); if (a) a.onclick = () => { S.auto = !S.auto; merke("lt-la-auto", S.auto); a.classList.toggle("an", S.auto); a.querySelector("span").textContent = S.auto ? "vorlesen an" : "vorlesen aus"; if (!S.auto) { try { speechSynthesis.cancel(); } catch (x) {} } };
    const e = document.getElementById("ende"); if (e) e.onclick = () => { if (confirm("Stunde beenden?")) { S = null; zeigeStart(); } };
}
function zeigeStart(){
    try { speechSynthesis.cancel(); } catch (e) {}
    const ks = einzel(wahl.klasse);
    ks.forEach(k => { if (!T.some(t => t.id === wahl.themen[k] && t.klasse === k)) wahl.themen[k] = (T.find(t => t.klasse === k) || {}).id; });
    app.innerHTML = kopf("Lernangebot · alles an der Tafel") + `<div class="start"><div class="tafel">
        <h2>Welche Stunde heute?</h2>
        <p class="hinweis">Eine volle Stunde zu einem Lernziel: Wiederholen → Ella erklärt → Üben in 3 Runden (leicht, mittel, knifflig) → Ella-Duell → Abschluss. Die Aufgaben sind jedes Mal neu.</p>
        <div class="frage">Klasse</div><div class="chips" data-name="klasse">${KLASSEN.map(([w, t, m]) => `<button class="chip${wahl.klasse === w ? " an" : ""}" data-w="${w}">${t}${m ? `<small>${m}</small>` : ""}</button>`).join("")}</div>
        ${ks.map(k => `<div class="frage">Thema${ks.length > 1 ? " für Klasse " + k : ""}</div><div class="chips" data-thema="${k}">${T.filter(t => t.klasse === k).map(t => `<button class="chip${wahl.themen[k] === t.id ? " an" : ""}" data-w="${t.id}">${esc(t.titel)}<small>${esc(t.ziel)}</small></button>`).join("")}</div>`).join("")}
        <div class="frage">Dauer</div><div class="chips" data-name="zeit">${[20, 30, 40, 45].map(m => `<button class="chip${+wahl.zeit === m ? " an" : ""}" data-w="${m}">${m} Min</button>`).join("")}</div>
        <div class="reihe" style="justify-content:flex-start"><button class="knopf" id="los"><i class="fa-solid fa-play"></i> Stunde starten</button></div>
    </div></div>`;
    kopfAktiv();
    app.querySelectorAll("[data-name]").forEach(c => c.onclick = e => { const b = e.target.closest(".chip"); if (!b) return; wahl[c.dataset.name] = c.dataset.name === "zeit" ? +b.dataset.w : b.dataset.w; merke("lt-la-wahl", wahl); zeigeStart(); });
    app.querySelectorAll("[data-thema]").forEach(c => c.onclick = e => { const b = e.target.closest(".chip"); if (!b) return; wahl.themen[c.dataset.thema] = b.dataset.w; merke("lt-la-wahl", wahl); zeigeStart(); });
    document.getElementById("los").onclick = starten;
}

/* ---------- Stunde zusammenstellen ---------- */
function liste(thema, n, stufe){
    const out = [], schon = new Set();
    for (let v = 0; out.length < n && v < n * 12; v++) {
        const st = typeof stufe === "function" ? stufe(out.length) : stufe;
        const a = thema.aufgabe(st); const k = a.f + "|" + a.opts.join("|");
        if (schon.has(k) && v < n * 8) continue; schon.add(k); out.push(a);
    }
    return out;
}
function starten(){
    const ks = einzel(wahl.klasse), P = PLAN[wahl.zeit] || PLAN[40];
    const thema = k => T.find(t => t.id === wahl.themen[k]);
    const vorher = k => { const id = lade("lt-la-zuletzt-" + k, null); return T.find(t => t.id === id && id !== wahl.themen[k]); };
    const je = (fn) => ks.map(k => fn(k));
    const phasen = [];
    const wdhThemen = je(k => vorher(k) || thema(k));
    phasen.push({ art: "wdh", name: "Wiederholen", sym: "🔁", aufgaben: je(k => liste(wdhThemen[ks.indexOf(k)], P.wdh, i => i < 2 ? 1 : 2)), titel: wdhThemen });
    phasen.push({ art: "erkl", name: "Verstehen", sym: "🦉", aufgaben: je(k => liste(thema(k), P.bsp, 1)) });
    ["leicht", "mittel", "knifflig"].forEach((n, r) => { if (P.r[r]) phasen.push({ art: "runde", name: "Runde " + (r + 1), sym: ["🟢", "🟡", "🔴"][r], stufe: n, aufgaben: je(k => liste(thema(k), P.r[r], r + 1)) }); });
    phasen.push({ art: "duell", name: "Ella-Duell", sym: "⚡", aufgaben: je(k => liste(thema(k), P.duell, i => 1 + (i % 3))) });
    phasen.push({ art: "ende", name: "Abschluss", sym: "⭐", aufgaben: [] });
    S = { ks, themen: je(thema), phasen, p: 0, j: -1, punkte: { klasse: 0, ella: 0 }, auto: lade("lt-la-auto", false), daumen: {} };
    ks.forEach(k => merke("lt-la-zuletzt-" + k, wahl.themen[k]));
    zeige();
}

/* ---------- Anzeige ---------- */
function rahmen(inner, oben){
    const ph = S.phasen;
    return kopf(S.themen.map((t, i) => (S.ks.length > 1 ? "Kl. " + S.ks[i] + ": " : "Klasse " + S.ks[i] + " · ") + t.titel).join(" · ")) +
        `<div class="phasen">${ph.map((p, i) => `<span class="phase${i === S.p ? " an" : i < S.p ? " war" : ""}"><i>${p.sym}</i>${p.name}</span>`).join("")}</div>
        <div class="flaeche"><div class="tafel">${oben ? `<div class="oben">${oben}</div>` : ""}${inner}</div></div>`;
}
function weiter(){ const P = S.phasen[S.p]; const n = P.aufgaben.length ? Math.max(...P.aufgaben.map(a => a.length)) : 0;
    if (S.j < n - 1) { S.j++; } else if (S.p < S.phasen.length - 1) { S.p++; S.j = -1; } zeige(); }
function zurueck(){ if (S.j >= 0) S.j--; else if (S.p > 0) { S.p--; const P = S.phasen[S.p]; S.j = P.aufgaben.length ? Math.max(...P.aufgaben.map(a => a.length)) - 1 : -1; } zeige(); }
function zeige(){
    try { speechSynthesis.cancel(); } catch (e) {}
    const P = S.phasen[S.p];
    if (P.art === "ende") return zeigeEnde();
    if (S.j === -1) return zeigeIntro(P);
    return zeigeAufgabe(P);
}
function zeigeIntro(P){
    const zwei = S.ks.length > 1;
    let inner;
    if (P.art === "erkl") {
        S.schritt = S.schritt || 0;
        inner = `<div class="erkl-wrap${zwei ? " zwei" : ""}">${S.themen.map((t, i) => `<div>${zwei ? `<span class="klasse-tag">Klasse ${S.ks[i]}</span>` : ""}<h2 style="margin:0 0 10px;font-size:clamp(1.3rem,3vw,2.2rem)">${esc(t.titel)}</h2>
            <div class="erkl">${i === 0 ? ELLA : ""}<div class="schritte">${t.erklaer.slice(0, S.schritt + 1).map((s, k) => `<div class="schritt${k === S.schritt ? " neu" : ""}">${md(s)}</div>`).join("")}</div></div></div>`).join("")}</div>
            <div class="reihe">${S.schritt < Math.max(...S.themen.map(t => t.erklaer.length)) - 1 ? `<button class="knopf hell" id="sprichE"><i class="fa-solid fa-volume-high"></i></button><button class="knopf" id="mehr">Weiter erklären <i class="fa-solid fa-arrow-down"></i></button>`
                : `<button class="knopf hell" id="sprichE"><i class="fa-solid fa-volume-high"></i></button><button class="knopf honig" id="los">Jetzt gemeinsam üben <i class="fa-solid fa-arrow-right"></i></button>`}</div>`;
    } else {
        const T0 = { wdh: ["🔁 Wiederholen", "Weißt du noch? " + (P.titel || S.themen).map(t => "„" + t.titel + "“").join(" und ")], runde: [P.sym + " " + P.name + " – " + P.stufe, P.stufe === "leicht" ? "Zum Warmwerden. Jeder darf mal tippen." : P.stufe === "mittel" ? "Jetzt wird es etwas schwerer. Erst überlegen – dann tippen." : "Für Profis! Genau lesen und die Regel anwenden."],
            duell: ["⚡ Ella-Duell", "Klasse gegen Ella! Richtig: Punkt für euch. Daneben: Punkt für Ella."] }[P.art];
        inner = `<div class="intro">${P.art === "duell" ? ELLA : ""}<div class="gross">${esc(T0[0])}</div><p>${esc(T0[1])}</p>
            <p style="color:var(--leise);font-size:1rem">${Math.max(...P.aufgaben.map(a => a.length))} Aufgaben</p></div>
            <div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button><button class="knopf" id="los">Los geht's <i class="fa-solid fa-arrow-right"></i></button></div>`;
    }
    app.innerHTML = rahmen(inner);
    kopfAktiv();
    const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
    on("los", () => { S.schritt = 0; weiter(); }); on("zurueck", zurueck);
    on("mehr", () => { S.schritt++; zeigeIntro(P); });
    on("sprichE", () => sprich(S.themen.map(t => t.erklaer[Math.min(S.schritt, t.erklaer.length - 1)]).join(" ")));
}
function aufgabeHtml(a, k, spalte){
    if (!a) return `<div class="aufgabe"><span class="klasse-tag">Klasse ${k}</span><p class="hinweis">Diese Klasse ist schon fertig – sie hilft beim Kontrollieren.</p></div>`;
    const z = a.zustand || (a.zustand = { falsch: [], geloest: false, gezeigt: false });
    const fertig = z.geloest || z.gezeigt;
    const r = [].concat(a.r);
    let opts;
    if (a.tippen) opts = `<div class="satz">${a.opts.map((w, i) => `<button class="wort${fertig && r.includes(i) ? " richtig" : ""}${z.falsch.includes(i) ? " falsch" : ""}" data-s="${spalte}" data-o="${i}"${fertig ? " disabled" : ""}>${esc(w)}</button>`).join("")}</div>`;
    else opts = `<div class="optionen">${a.opts.map((o, i) => `<button class="opt${a.nurBild ? " nurbild" : ""}${fertig && r.includes(i) ? " richtig" : ""}${z.falsch.includes(i) ? " falsch" : ""}" data-s="${spalte}" data-o="${i}"${fertig || z.falsch.includes(i) ? " disabled" : ""}>${a.bilder && a.bilder[i] ? `<span class="ob">${a.bilder[i]}</span>` : ""}${a.nurBild ? "" : esc(o)}</button>`).join("")}</div>`;
    return `<div class="aufgabe">${S.ks.length > 1 ? `<span class="klasse-tag">Klasse ${k}</span>` : ""}
        ${a.bild ? `<div class="bild">${a.bild}</div>` : ""}<div class="f">${md(a.f)}</div>${opts}
        ${fertig ? `<div class="loesung${z.ellaPunkt ? " ella-pkt" : ""}">${z.ellaPunkt ? "🦉 Punkt für Ella. " : z.geloest && !z.falsch.length ? "🎉 " : "✔ "}${md(a.erkl || "")}</div>` : z.falsch.length && !z.ellaPunkt ? `<div class="nochmal">Nochmal überlegen!</div>` : ""}
        <div class="tools"><button data-sprich="${spalte}" title="Vorlesen"><i class="fa-solid fa-volume-high"></i> vorlesen</button>${fertig ? "" : `<button data-zeig="${spalte}">Lösung zeigen</button>`}</div></div>`;
}
function zeigeAufgabe(P){
    const zwei = S.ks.length > 1, n = Math.max(...P.aufgaben.map(a => a.length));
    const akt = P.aufgaben.map(l => l[S.j]);
    const fertig = akt.every(a => !a || (a.zustand && (a.zustand.geloest || a.zustand.gezeigt)));
    const oben = `<span>${P.sym} ${esc(P.name)}${P.stufe ? " · " + P.stufe : ""} · Aufgabe ${S.j + 1} von ${n}</span>
        <span class="punkte">${Array.from({ length: n }, (_, i) => `<i class="${i < S.j ? "an" : i === S.j ? "jetzt" : ""}"></i>`).join("")}</span>
        ${P.art === "duell" ? `<span class="stand"><span class="kl">🧒 Klasse <b>${S.punkte.klasse}</b></span>:<span class="el"><b>${S.punkte.ella}</b> Ella 🦉</span></span>` : ""}`;
    const inner = `<div class="aufgaben${zwei ? " zwei" : ""}">${akt.map((a, i) => aufgabeHtml(a, S.ks[i], i)).join("")}</div>
        <div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button>
            <button class="knopf${fertig ? "" : " hell"}" id="weiter">${fertig ? "Weiter" : "Überspringen"} <i class="fa-solid fa-arrow-right"></i></button></div>`;
    app.innerHTML = rahmen(inner, oben);
    kopfAktiv();
    if (S.auto && !akt.some(a => a && a.zustand && (a.zustand.falsch.length || a.zustand.geloest))) setTimeout(() => sprich(akt.filter(Boolean).map(a => a.hoer || a.f).join(". ")), 250);
    document.getElementById("zurueck").onclick = zurueck;
    document.getElementById("weiter").onclick = weiter;
    app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
        const a = akt[+b.dataset.s], i = +b.dataset.o, z = a.zustand, r = [].concat(a.r);
        if (z.geloest || z.gezeigt) return;
        if (r.includes(i)) { z.geloest = true; if (P.art === "duell" && !z.falsch.length) S.punkte.klasse++; ton(true); }
        else { z.falsch.push(i); ton(false);
            if (P.art === "duell") { S.punkte.ella++; z.ellaPunkt = true; z.gezeigt = true; } }
        zeigeAufgabe(P);
    });
    app.querySelectorAll("[data-zeig]").forEach(b => b.onclick = () => { const a = akt[+b.dataset.zeig]; a.zustand.gezeigt = true; zeigeAufgabe(P); });
    app.querySelectorAll("[data-sprich]").forEach(b => b.onclick = () => { const a = akt[+b.dataset.sprich]; const z = a.zustand; sprich((a.hoer || a.f) + (z.geloest || z.gezeigt ? ". " + (a.erkl || "") : a.optsVorlesen || a.nurBild ? "" : ". " + a.opts.join(", "))); });
}
let ac;
function ton(gut){ try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = "sine"; o.frequency.setValueAtTime(gut ? 520 : 260, t); o.frequency.exponentialRampToValueAtTime(gut ? 880 : 200, t + .18); g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.0001, t + .25);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26); } catch (e) {} }
function zeigeEnde(){
    const zwei = S.ks.length > 1, P = S.punkte, gespielt = P.klasse + P.ella > 0;
    const inner = `<div class="intro" style="gap:18px">
        ${gespielt ? `<div class="stand"><span class="kl">🧒 Klasse <b>${P.klasse}</b></span>:<span class="el"><b>${P.ella}</b> Ella 🦉</span></div><p>${P.klasse > P.ella ? "Ihr habt Ella geschlagen! 🎉" : P.klasse === P.ella ? "Unentschieden – stark!" : "Diesmal gewinnt Ella – nächstes Mal schafft ihr es!"}</p>` : ""}
        <div class="gross" style="font-size:clamp(1.6rem,4vw,2.6rem)">Das merke ich mir</div>
        ${S.themen.map((t, i) => `<div class="merke">${zwei ? `<span class="klasse-tag">Klasse ${S.ks[i]}</span><br>` : ""}${md(t.merke)}</div>`).join("")}
        <div class="gross" style="font-size:clamp(1.3rem,3vw,2rem);margin-top:8px">Wie gut kannst du das jetzt?</div>
        <div class="daumen">${[["sicher", "👍", "kann ich sicher"], ["bisschen", "👉", "ein bisschen"], ["noch", "👎", "übe ich noch"]].map(([w, e, t]) => `<button data-d="${w}"><span>${e}</span>${t}<b>${S.daumen[w] || ""}</b></button>`).join("")}</div>
        <p class="hinweis">Nächste Stunde wiederholen wir am Anfang: ${S.themen.map(t => "„" + esc(t.titel) + "“").join(" und ")}.</p></div>
        <div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button><button class="knopf" id="neu"><i class="fa-solid fa-rotate"></i> Neue Stunde</button></div>`;
    app.innerHTML = rahmen(inner);
    kopfAktiv();
    app.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { S.daumen[b.dataset.d] = (S.daumen[b.dataset.d] || 0) + 1; b.querySelector("b").textContent = S.daumen[b.dataset.d]; ton(true); });
    document.getElementById("zurueck").onclick = zurueck;
    document.getElementById("neu").onclick = () => { S = null; zeigeStart(); };
}
addEventListener("keydown", e => { if (!S || e.target.closest("input,textarea")) return; if (e.key === "ArrowRight" || e.key === "PageDown") weiter(); if (e.key === "ArrowLeft" || e.key === "PageUp") zurueck(); });

zeigeStart();
})();
</script>
</body>
</html>
