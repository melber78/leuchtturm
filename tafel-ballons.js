/* ===============================================================
   Ballon-Jagd – Mathespiel für die Tafel (Klasse 1/2 und 3/4)
   Oben steht eine Aufgabe, von unten steigen Ballons mit Zahlen auf.
   Ein Kind tippt den Ballon mit der richtigen Lösung an, bevor er
   davonfliegt. Klasse gegen Eule Ella oder Team Rot gegen Team Blau.
   Jede 4. Aufgabe ist eine Goldrunde (doppelte Punkte, schneller).
   =============================================================== */
(function(){
"use strict";

const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const wahlAus = a => a[Math.floor(Math.random() * a.length)];
const misch = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const zahl = n => n.toLocaleString("de-DE");

/* ------------------------------------------------------------------
   Aufgaben – die falschen Ballons sind typische Fehler, nie „Quatsch“
   ------------------------------------------------------------------ */
function aufg(f, r, kand, n){
    const falsch = [];
    for (const k of misch(kand)){ if (Number.isInteger(k) && k >= 0 && k !== r && !falsch.includes(k)) falsch.push(k); if (falsch.length === n - 1) break; }
    let d = 1; while (falsch.length < n - 1){ for (const k of [r + d, r - d]) if (k >= 0 && k !== r && !falsch.includes(k) && falsch.length < n - 1) falsch.push(k); d++; }
    return { f, r, zahlen: misch([r, ...falsch]) };
}
const ziffernTausch = n => n >= 10 && n < 100 && n % 11 ? (n % 10) * 10 + Math.floor(n / 10) : -1;

const A12 = {
    plus20(){ const a = zuf(4, 9), b = zuf(11 - a, 9), r = a + b; return aufg(`${a} + ${b}`, r, [r - 1, r + 1, r - 10, r + 2, r - 2, r + 10], 4); },
    minus20(){ const a = zuf(11, 18), b = zuf(a % 10 + 1, 9), r = a - b; return aufg(`${a} − ${b}`, r, [r + 1, r - 1, r + 10, r + 2, b - a % 10, r - 2], 4); },
    plus100(){
        const a = zuf(2, 7) * 10 + zuf(1, 9);
        if (Math.random() < .5){ const b = zuf(10 - a % 10 + 1, 9), r = a + b; return aufg(`${a} + ${b}`, r, [r - 10, r + 1, r - 1, r + 10, ziffernTausch(r)], 4); }
        const b = zuf(1, 9 - Math.floor(a / 10)) * 10 + zuf(0, 9 - a % 10), r = a + b; return aufg(`${a} + ${b}`, r, [r + 10, r - 10, r + 1, r - 1, ziffernTausch(r)], 4);
    },
    minus100(){
        const a = zuf(3, 9) * 10 + zuf(0, 8), b = zuf(a % 10 + 1, 9), r = a - b;
        return aufg(`${a} − ${b}`, r, [r + 10, r + 1, r - 1, r - 10, ziffernTausch(r)], 4);
    },
    ergaenzen(){
        if (Math.random() < .4){ const a = zuf(1, 9), r = 10 - a; return aufg(`${a} + ? = 10`, r, [r + 1, r - 1, a, r + 2], 4); }
        const a = zuf(1, 9) * 10 + zuf(1, 9), r = 100 - a; return aufg(`${a} + ? = 100`, r, [r + 10, r - 10, r + 1, r - 1, (10 - Math.floor(a / 10)) * 10 + (10 - a % 10)], 4);
    },
    doppelt(){
        if (Math.random() < .55){ const n = zuf(6, 25), r = 2 * n; return aufg(`Das Doppelte von ${n}`, r, [r + 1, r - 1, r + 10, r - 10, n + 2, r + 2], 4); }
        const r = zuf(6, 25), n = 2 * r; return aufg(`Die Hälfte von ${n}`, r, [r + 1, r - 1, r + 5, r - 5, r + 10, n - 2], 4);
    },
    mal(){ const a = wahlAus([2, 5, 10, 2, 5, 10, 3, 4]), b = zuf(2, 10), r = a * b; return aufg(`${b} · ${a}`, r, [a * (b + 1), a * (b - 1), r + 1, r - 1, r + 10, r - 10].filter(x => x > 0), 4); }
};
const A34 = {
    mal(){ const a = zuf(3, 9), b = zuf(3, 9), r = a * b; return aufg(`${a} · ${b}`, r, [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, r + 1, r - 1, r + 10], 5); },
    geteilt(){ const d = zuf(3, 9), r = zuf(3, 9), n = r * d; return aufg(`${n} : ${d}`, r, [r + 1, r - 1, r + 2, r - 2, Math.round(n / (d + 1)), Math.round(n / (d - 1))], 5); },
    plus1000(){ const a = zuf(12, 79) * 10, b = zuf(11, 99 - Math.floor(a / 10)) * 10; const r = a + b; return aufg(`${a} + ${b}`, r, [r - 100, r + 100, r - 10, r + 10, r + 110, r - 90], 5); },
    minus1000(){ let a, b; do { a = zuf(30, 99) * 10; b = zuf(11, Math.floor(a / 10) - 5) * 10; } while ((a / 10) % 10 >= (b / 10) % 10 && Math.random() < .7); const r = a - b; return aufg(`${a} − ${b}`, r, [r + 100, r - 100, r + 10, r - 10, r + 20], 5); },
    zehner(){
        if (Math.random() < .5){ const a = zuf(2, 9), b = zuf(2, 9) * 10, r = a * b; return aufg(`${a} · ${b}`, r, [r / 10, r * 10, r + b, r - b, r + 10], 5); }
        const d = zuf(2, 9), r = zuf(2, 9) * 10, n = r * d; return aufg(`${n} : ${d}`, r, [r / 10, r * 10, r + 10, r - 10, r + 1], 5);
    },
    doppelt(){
        if (Math.random() < .5){ const n = zuf(13, 49) * 10, r = 2 * n; return aufg(`Das Doppelte von ${n}`, r, [r - 100, r + 100, r + 10, r - 10, r + 20], 5); }
        const r = zuf(13, 49) * 10, n = 2 * r; return aufg(`Die Hälfte von ${n}`, r, [r + 50, r - 50, r + 10, r - 10, r + 100], 5);
    }
};
const THEMEN = {
    "12": [["mix", "Alles gemischt"], ["plusminus20", "Plus & Minus bis 20"], ["plusminus100", "Plus & Minus bis 100"], ["mal", "Einmaleins & Verdoppeln"], ["ergaenzen", "Ergänzen bis 10 und 100"]],
    "34": [["mix", "Alles gemischt"], ["mal", "Einmaleins & Geteilt"], ["plusminus", "Plus & Minus bis 1000"], ["zehner", "Mal & Geteilt mit Zehnern"], ["doppelt", "Verdoppeln & Halbieren"]]
};
const THEMA_GEN = {
    "12": { mix: Object.keys(A12), plusminus20: ["plus20", "minus20"], plusminus100: ["plus100", "minus100"], mal: ["mal", "doppelt"], ergaenzen: ["ergaenzen"] },
    "34": { mix: Object.keys(A34), mal: ["mal", "geteilt"], plusminus: ["plus1000", "minus1000"], zehner: ["zehner"], doppelt: ["doppelt"] }
};
function zieher(liste){ let topf = []; return () => { if (!topf.length) topf = misch(liste); return topf.pop(); }; }

/* ------------------------------------------------------------------
   Einstellungen & Zustand
   ------------------------------------------------------------------ */
const E = Object.assign({ stufe: "12", thema: "mix", modus: "klasse", runden: 10, tempo: "normal" }, (() => { try { return JSON.parse(localStorage.getItem("lt-ballons") || "{}"); } catch (x) { return {}; } })());
const sichern = () => { try { localStorage.setItem("lt-ballons", JSON.stringify(E)); } catch (x) {} };
const TEMPO = { ruhig: 15, normal: 11, schnell: 7.5 };   // Sekunden von unten bis oben
const FARBEN = [["#e5484d", "#ff8a8d", "#9b1c20"], ["#2f80d1", "#7db8f0", "#164e86"], ["#2fa36b", "#78d3a5", "#17633f"], ["#f2a23a", "#ffd08a", "#a8620f"], ["#8e5ac8", "#c39ef0", "#55307f"], ["#14a3a3", "#6fd8d8", "#0b6262"]];
const GOLD = ["#e9b62f", "#fff0a8", "#94690c"];
let el = null, Z = null, raf = 0, laeuft = false, gen = null;

const EULE = `<svg viewBox="0 0 140 160" aria-hidden="true"><path d="M30 40 L22 8 L52 30 Z M110 40 L118 8 L88 30 Z" fill="#7b5236"/><ellipse cx="70" cy="92" rx="52" ry="60" fill="#9c6b45"/><ellipse cx="70" cy="108" rx="34" ry="40" fill="#e9d3b4"/><circle cx="50" cy="62" r="22" fill="#fffdf5" stroke="#ffe066" stroke-width="5"/><circle cx="90" cy="62" r="22" fill="#fffdf5" stroke="#ffe066" stroke-width="5"/><circle cx="53" cy="64" r="10" fill="#1d2b22"/><circle cx="87" cy="64" r="10" fill="#1d2b22"/><path d="M63 76 L77 76 L70 90 Z" fill="#f4a03a"/></svg>`;
const SEITEN = () => E.modus === "klasse" ? [["Klasse", "#2f80d1", "⭐"], ["Eule Ella", "#9c6b45", EULE]] : [["Team Rot", "#e5484d", ""], ["Team Blau", "#2f80d1", ""]];

/* ------------------------------------------------------------------
   Ton (selbst erzeugt, keine Dateien)
   ------------------------------------------------------------------ */
let ac = null;
const tonAn = () => { try { return localStorage.getItem("lt-ballons-ton") !== "0"; } catch (x) { return true; } };
function ctx(){ try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); return ac; } catch (x) { return null; } }
function knall(){
    if (!tonAn()) return; const a = ctx(); if (!a) return;
    const len = a.sampleRate * .18, b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 6);
    const q = a.createBufferSource(); q.buffer = b; const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = .7;
    const g = a.createGain(); g.gain.value = 1.1; q.connect(f); f.connect(g); g.connect(a.destination); q.start();
}
function klang(noten, typ, dauer, laut){
    if (!tonAn()) return; const a = ctx(); if (!a) return;
    noten.forEach((hz, i) => {
        const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * dauer * .8;
        o.type = typ; o.frequency.setValueAtTime(hz, t);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + dauer * 1.6);
        o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dauer * 1.7);
    });
}
function zischen(){
    if (!tonAn()) return; const a = ctx(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime; o.type = "sawtooth";
    o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(90, t + .7);
    g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .75);
    const f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1200;
    o.connect(f); f.connect(g); g.connect(a.destination); o.start(t); o.stop(t + .8);
}
const richtigTon = gold => klang(gold ? [784, 988, 1175, 1568] : [660, 880, 1320], "triangle", .12, .22);
const endeTon = () => klang([523, 659, 784, 1047, 784, 1047], "triangle", .16, .22);

/* ------------------------------------------------------------------
   Aussehen
   ------------------------------------------------------------------ */
const CSS = `
#bj{ position:fixed; inset:0; z-index:9000; display:none; font-family:"Nunito",system-ui,sans-serif; color:#1d3346; overflow:hidden; user-select:none; -webkit-user-select:none; touch-action:manipulation; }
#bj.an{ display:block; }
#bj .bj-himmel{ position:absolute; inset:0; }
#bj .bj-himmel svg{ width:100%; height:100%; display:block; }
#bj .bj-wolke{ animation:bjWolke linear infinite; }
@keyframes bjWolke{ from{ transform:translateX(-30%); } to{ transform:translateX(130%); } }
#bj .bj-leiste{ position:absolute; top:0; left:0; right:0; display:flex; align-items:center; gap:10px; padding:12px 16px; z-index:5; }
#bj .bj-titel{ font-weight:900; font-size:clamp(18px,2.4vmin,28px); color:#fff; text-shadow:0 2px 8px rgba(10,40,70,.35); margin-right:auto; letter-spacing:.01em; }
#bj .bj-rund{ width:clamp(42px,5.4vmin,60px); height:clamp(42px,5.4vmin,60px); border-radius:50%; border:0; background:rgba(255,255,255,.88); color:#1d3346; font-size:clamp(17px,2.4vmin,26px); cursor:pointer; box-shadow:0 4px 14px rgba(10,40,70,.18); display:flex; align-items:center; justify-content:center; }
#bj .bj-aufgabe{ position:absolute; left:50%; top:clamp(64px,9vmin,100px); transform:translateX(-50%); z-index:4; background:rgba(255,255,255,.95); border-radius:28px; padding:clamp(10px,1.6vmin,20px) clamp(22px,3.6vmin,48px); box-shadow:0 14px 40px rgba(10,40,70,.22); text-align:center; min-width:min(80vw,420px); }
#bj .bj-aufgabe small{ display:block; font-weight:800; font-size:clamp(13px,1.8vmin,20px); color:#6b7f90; letter-spacing:.04em; }
#bj .bj-aufgabe b{ display:block; font-size:clamp(34px,8.2vmin,104px); line-height:1.05; font-weight:900; font-variant-numeric:tabular-nums; white-space:nowrap; }
#bj .bj-aufgabe b.txt{ font-size:clamp(26px,5.6vmin,70px); white-space:normal; max-width:86vw; }
#bj .bj-aufgabe b .fr{ display:inline-block; min-width:1.3em; border-bottom:.08em solid #c9d6e3; color:#c9d6e3; margin-left:.15em; }
#bj .bj-aufgabe b .fr.zeig{ color:#1d3346; border-color:#e9b62f; }
#bj .bj-aufgabe b .fr.ok{ color:#2fa36b; border-color:#2fa36b; }
#bj .bj-aufgabe.gold{ background:linear-gradient(135deg,#fff8dc,#ffe9a0); box-shadow:0 0 0 4px #e9b62f, 0 14px 40px rgba(150,110,10,.35); }
#bj .bj-gold-schild{ display:none; position:absolute; top:-16px; left:50%; transform:translateX(-50%); background:#e9b62f; color:#fff; font-weight:900; font-size:clamp(12px,1.6vmin,17px); padding:3px 14px; border-radius:999px; white-space:nowrap; box-shadow:0 4px 10px rgba(150,110,10,.35); }
#bj .bj-aufgabe.gold .bj-gold-schild{ display:block; }
#bj .bj-feld{ position:absolute; inset:0; z-index:3; }
#bj .bj-ballon{ position:absolute; left:0; top:0; will-change:transform; cursor:pointer; -webkit-tap-highlight-color:transparent; }
#bj .bj-ballon svg{ width:100%; height:100%; overflow:visible; display:block; filter:drop-shadow(0 10px 14px rgba(10,40,70,.22)); }
#bj .bj-ballon text{ font-family:"Nunito",sans-serif; font-weight:900; fill:#fff; paint-order:stroke; stroke-linejoin:round; }
#bj .bj-ballon.weg{ pointer-events:none; animation:bjWeg .9s ease-in forwards; }
@keyframes bjWeg{ 0%{ opacity:1; } 30%{ transform:var(--t) rotate(-25deg) scale(.85); } 60%{ transform:var(--t) translate(40px,-60px) rotate(30deg) scale(.6); } 100%{ transform:var(--t) translate(-30px,-260px) rotate(-60deg) scale(.25); opacity:0; } }
#bj .bj-ballon.zeigen svg{ animation:bjZeig .7s ease-in-out infinite alternate; }
@keyframes bjZeig{ from{ filter:drop-shadow(0 0 0 rgba(255,220,80,0)); } to{ filter:drop-shadow(0 0 18px rgba(255,210,60,1)) drop-shadow(0 0 6px #fff); } }
#bj .bj-ballon.platzt{ pointer-events:none; }
#bj .bj-ballon.platzt svg{ animation:bjPlatz .22s ease-out forwards; }
@keyframes bjPlatz{ to{ transform:scale(1.35); opacity:0; } }
#bj .bj-konf{ position:absolute; width:12px; height:16px; border-radius:3px; z-index:6; pointer-events:none; animation:bjKonf 1.3s cubic-bezier(.2,.7,.3,1) forwards; }
@keyframes bjKonf{ to{ transform:translate(var(--x),var(--y)) rotate(var(--r)); opacity:0; } }
#bj .bj-plus{ position:absolute; z-index:7; font-weight:900; font-size:clamp(30px,6vmin,70px); color:#fff; text-shadow:0 3px 12px rgba(0,0,0,.35); pointer-events:none; animation:bjPlus 1.1s ease-out forwards; transform:translate(-50%,-50%); }
@keyframes bjPlus{ to{ transform:translate(-50%,-170%); opacity:0; } }
#bj .bj-stand{ position:absolute; bottom:clamp(10px,2vmin,22px); z-index:5; display:flex; align-items:center; gap:10px; background:rgba(255,255,255,.94); border-radius:22px; padding:8px 18px 8px 10px; box-shadow:0 8px 24px rgba(10,40,70,.2); transition:transform .3s, box-shadow .3s; }
#bj .bj-stand.l{ left:clamp(10px,2vmin,22px); } #bj .bj-stand.r{ right:clamp(10px,2vmin,22px); flex-direction:row-reverse; padding:8px 10px 8px 18px; }
#bj .bj-stand .ic{ width:clamp(38px,5.6vmin,62px); height:clamp(38px,5.6vmin,62px); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:clamp(20px,3.2vmin,34px); color:#fff; }
#bj .bj-stand .ic svg{ width:86%; height:86%; }
#bj .bj-stand .nm{ font-weight:800; font-size:clamp(13px,1.7vmin,19px); color:#5b6f84; }
#bj .bj-stand .pk{ font-weight:900; font-size:clamp(28px,5vmin,56px); line-height:1; font-variant-numeric:tabular-nums; }
#bj .bj-stand.dran{ transform:translateY(-6px) scale(1.06); box-shadow:0 0 0 4px var(--f), 0 12px 30px rgba(10,40,70,.28); }
#bj .bj-stand.hops .pk{ animation:bjHops .5s ease; }
@keyframes bjHops{ 40%{ transform:scale(1.5); } }
#bj .bj-fortschritt{ position:absolute; bottom:clamp(18px,3vmin,34px); left:50%; transform:translateX(-50%); z-index:5; display:flex; gap:6px; flex-wrap:wrap; justify-content:center; max-width:40vw; }
#bj .bj-fortschritt i{ width:clamp(10px,1.5vmin,16px); height:clamp(10px,1.5vmin,16px); border-radius:50%; background:rgba(255,255,255,.55); box-shadow:inset 0 0 0 2px rgba(255,255,255,.9); }
#bj .bj-fortschritt i.g{ background:#e9b62f; } #bj .bj-fortschritt i.ok{ background:#2fa36b; } #bj .bj-fortschritt i.nein{ background:#e5484d; } #bj .bj-fortschritt i.jetzt{ outline:3px solid #fff; outline-offset:2px; }
#bj .bj-meldung{ position:absolute; left:50%; top:calc(clamp(64px,9vmin,100px) + clamp(110px,16vmin,190px)); transform:translateX(-50%); z-index:8; background:rgba(255,255,255,.97); border-radius:26px; padding:clamp(16px,2.6vmin,30px) clamp(22px,3.6vmin,44px); text-align:center; box-shadow:0 20px 50px rgba(10,40,70,.3); max-width:min(88vw,640px); }
#bj .bj-meldung[hidden]{ display:none; }
#bj .bj-meldung h3{ margin:0 0 6px; font-size:clamp(24px,4.4vmin,50px); font-weight:900; }
#bj .bj-meldung p{ margin:0 0 14px; font-size:clamp(17px,2.6vmin,28px); font-weight:700; color:#41566a; }
#bj .bj-knopf{ font:900 clamp(17px,2.6vmin,26px) "Nunito",sans-serif; border:0; border-radius:16px; padding:clamp(10px,1.6vmin,16px) clamp(20px,3vmin,34px); background:#1d3346; color:#fff; cursor:pointer; box-shadow:0 6px 16px rgba(10,40,70,.25); }
#bj .bj-knopf.gruen{ background:#2fa36b; }
#bj .bj-karte{ position:absolute; inset:0; z-index:10; display:flex; align-items:center; justify-content:center; background:rgba(14,38,62,.35); backdrop-filter:blur(3px); padding:16px; }
#bj .bj-karte[hidden]{ display:none; }
#bj .bj-karte > div{ background:#fff; border-radius:28px; padding:clamp(18px,3vmin,34px); max-width:720px; width:100%; max-height:92vh; overflow:auto; box-shadow:0 24px 60px rgba(10,40,70,.35); }
#bj .bj-karte h2{ margin:0 0 4px; font-size:clamp(26px,4.6vmin,46px); font-weight:900; display:flex; align-items:center; gap:12px; }
#bj .bj-karte h2 svg{ width:1.2em; height:1.5em; flex:none; }
#bj .bj-karte p{ margin:0 0 10px; font-size:clamp(15px,2vmin,19px); color:#41566a; font-weight:600; line-height:1.45; }
#bj .bj-karte h4{ margin:14px 0 6px; font-size:14px; letter-spacing:.06em; text-transform:uppercase; color:#8a99a8; font-weight:900; }
#bj .bj-chips{ display:flex; flex-wrap:wrap; gap:8px; }
#bj .bj-chips button{ font:800 clamp(15px,2vmin,18px) "Nunito",sans-serif; border:2px solid #dbe4ec; background:#f6f9fb; color:#1d3346; border-radius:14px; padding:9px 14px; cursor:pointer; }
#bj .bj-chips button.an{ background:#1d3346; border-color:#1d3346; color:#fff; }
#bj .bj-los{ margin-top:20px; width:100%; }
#bj .bj-pokal{ font-size:clamp(46px,9vmin,90px); line-height:1; text-align:center; }
#bj .bj-ende-stand{ display:flex; justify-content:center; gap:clamp(18px,4vmin,50px); margin:12px 0 4px; }
#bj .bj-ende-stand div{ text-align:center; font-weight:800; color:#5b6f84; font-size:clamp(15px,2vmin,20px); }
#bj .bj-ende-stand b{ display:block; font-size:clamp(40px,8vmin,84px); line-height:1.05; font-weight:900; }
@media (orientation:portrait){ #bj .bj-meldung{ top:calc(clamp(110px,14vh,160px) + clamp(120px,15vmin,190px)); } #bj .bj-fortschritt{ bottom:auto; top:clamp(60px,8vmin,90px); left:auto; right:16px; transform:none; max-width:30vw; } #bj .bj-aufgabe{ top:clamp(110px,14vh,160px); } }
`;

function himmel(){
    const wolke = (x, y, s, i) => `<g class="bj-wolke" style="animation-duration:${120 + i * 30}s;animation-delay:${-i * 37}s"><g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".92"><ellipse cx="0" cy="22" rx="130" ry="30"/><circle cx="-50" cy="6" r="42"/><circle cx="10" cy="-10" r="58"/><circle cx="70" cy="10" r="40"/></g></g>`;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
        <linearGradient id="bjH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb3ea"/><stop offset=".55" stop-color="#a9dbf7"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient>
        <radialGradient id="bjS" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#fff1b8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe39a" stop-opacity="0"/></radialGradient>
        <linearGradient id="bjB1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fcf86"/><stop offset="1" stop-color="#7bb565"/></linearGradient>
        <linearGradient id="bjB2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb05a"/><stop offset="1" stop-color="#4f8f43"/></linearGradient>
        <linearGradient id="bjB3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c9445"/><stop offset="1" stop-color="#357032"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#bjH)"/>
        <circle cx="1330" cy="160" r="190" fill="url(#bjS)"/><circle cx="1330" cy="160" r="62" fill="#fff8d8"/>
        ${[[160, 170, 1], [700, 110, .7], [1100, 260, .55], [420, 330, .5]].map(([x, y, s], i) => wolke(x, y, s, i)).join("")}
        <path d="M0 700 Q200 610 420 650 T860 640 T1300 620 T1600 650 V900 H0Z" fill="url(#bjB1)" opacity=".85"/>
        <path d="M0 760 Q260 690 520 730 T1040 720 T1600 700 V900 H0Z" fill="url(#bjB2)"/>
        <g fill="#3d7a37"><path d="M1180 712 l22 -70 l22 70z"/><path d="M1214 716 l18 -56 l18 56z"/><path d="M300 742 l20 -64 l20 64z"/></g>
        <path d="M0 830 Q300 790 640 815 T1300 805 T1600 820 V900 H0Z" fill="url(#bjB3)"/>
    </svg>`;
}

function ballonSvg(zahlTxt, farbe, gold){
    const [f, hell, dunkel] = gold ? GOLD : farbe, id = "b" + Math.random().toString(36).slice(2, 8);
    const lang = String(zahlTxt).length, fs = lang >= 4 ? 50 : lang === 3 ? 62 : 78;
    return `<svg viewBox="0 0 160 260"><defs>
        <radialGradient id="${id}" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="${hell}"/><stop offset=".45" stop-color="${f}"/><stop offset="1" stop-color="${dunkel}"/></radialGradient></defs>
        <path d="M80 178 C 74 200, 90 214, 80 232 S 74 250, 82 260" stroke="#6b7f90" stroke-width="2.4" fill="none" opacity=".8"/>
        <path d="M80 4 C 128 4 152 42 152 86 C 152 132 116 168 84 176 L 80 177 L 76 176 C 44 168 8 132 8 86 C 8 42 32 4 80 4 Z" fill="url(#${id})"/>
        <path d="M72 176 L 88 176 L 92 186 L 68 186 Z" fill="${dunkel}"/>
        <ellipse cx="50" cy="48" rx="16" ry="26" fill="#fff" opacity=".38" transform="rotate(-22 50 48)"/>
        <ellipse cx="44" cy="84" rx="5" ry="9" fill="#fff" opacity=".28" transform="rotate(-18 44 84)"/>
        ${gold ? `<g fill="#fff" opacity=".9"><path d="M118 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/><path d="M30 120 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g>` : ""}
        <text x="80" y="${96 + fs * .35}" text-anchor="middle" font-size="${fs}" stroke="${dunkel}" stroke-width="7">${zahlTxt}</text>
    </svg>`;
}

/* ------------------------------------------------------------------
   Spielablauf
   ------------------------------------------------------------------ */
function rahmen(){
    const S = SEITEN();
    el.innerHTML = `<div class="bj-himmel">${himmel()}</div>
        <div class="bj-leiste"><div class="bj-titel">🎈 Ballon-Jagd</div>
          <button class="bj-rund" data-a="ton" title="Ton an/aus">${tonAn() ? "🔊" : "🔇"}</button>
          <button class="bj-rund" data-a="einst" title="Einstellungen / neues Spiel">⚙️</button>
          <button class="bj-rund" data-a="voll" title="Vollbild">⛶</button>
          <button class="bj-rund" data-a="zu" title="Schließen">✕</button></div>
        <div class="bj-aufgabe"><span class="bj-gold-schild">✨ Goldrunde · doppelte Punkte</span><small></small><b></b></div>
        <div class="bj-feld"></div>
        ${S.map(([n, f, ic], i) => `<div class="bj-stand ${i ? "r" : "l"}" data-s="${i}" style="--f:${f}"><div class="ic" style="background:${i === 1 && E.modus === "klasse" ? "#f3ead9" : f}">${ic}</div><div><div class="nm">${n}</div><div class="pk">0</div></div></div>`).join("")}
        <div class="bj-fortschritt">${Array.from({ length: E.runden }, (_, i) => `<i class="${(i + 1) % 4 === 0 ? "g" : ""}"></i>`).join("")}</div>
        <div class="bj-meldung" hidden></div>
        <div class="bj-karte" hidden><div></div></div>`;
}

function einstellungen(erster){
    stoppen();
    const k = el.querySelector(".bj-karte"); k.hidden = false;
    const chips = (key, liste) => `<div class="bj-chips">${liste.map(([v, t]) => `<button data-e="${key}" data-v="${v}" class="${String(E[key]) === String(v) ? "an" : ""}">${t}</button>`).join("")}</div>`;
    if (!THEMEN[E.stufe].some(t => t[0] === E.thema)) E.thema = "mix";
    k.firstElementChild.innerHTML = `<h2>${ballonSvg("", FARBEN[0])}Ballon-Jagd</h2>
        <p>Oben steht die Aufgabe, von unten steigen Ballons auf. Ein Kind kommt an die Tafel und tippt den Ballon mit der richtigen Lösung an – bevor er davonfliegt! Jede 4. Aufgabe ist eine <b>Goldrunde</b>: schneller, aber doppelte Punkte.</p>
        <h4>Klasse</h4>${chips("stufe", [["12", "Klasse 1/2"], ["34", "Klasse 3/4"]])}
        <h4>Thema</h4><div class="bj-themen">${chips("thema", THEMEN[E.stufe])}</div>
        <h4>Wer spielt?</h4>${chips("modus", [["klasse", "Klasse gegen Eule Ella"], ["teams", "Team Rot gegen Team Blau"]])}
        <h4>Tempo</h4>${chips("tempo", [["ruhig", "gemütlich"], ["normal", "normal"], ["schnell", "schnell"]])}
        <h4>Aufgaben</h4>${chips("runden", [[8, "8"], [12, "12"], [16, "16"]])}
        <button class="bj-knopf gruen bj-los" data-a="los">${erster ? "🎈 Los geht's!" : "🎈 Neues Spiel"}</button>`;
}

function neuesSpiel(){
    el.querySelector(".bj-karte").hidden = true;
    const G = THEMA_GEN[E.stufe][E.thema] || THEMA_GEN[E.stufe].mix, A = E.stufe === "12" ? A12 : A34;
    const z = zieher(G); let letzte = "";
    gen = () => { let q, n = 0; do { q = A[z()](); n++; } while (q.f === letzte && n < 6); letzte = q.f; return q; };
    Z = { punkte: [0, 0], runde: 0, dran: 0, ergebnis: [] };
    rahmen(); naechste();
}

function naechste(){
    stoppen();
    if (Z.runde >= E.runden) return ende();
    const gold = (Z.runde + 1) % 4 === 0;
    Z.q = gen(); Z.gold = gold; Z.aus = false; Z.runde++;
    const auf = el.querySelector(".bj-aufgabe");
    auf.classList.toggle("gold", gold);
    auf.querySelector("small").textContent = E.modus === "teams" ? `${SEITEN()[Z.dran][0]} ist dran · Aufgabe ${Z.runde} von ${E.runden}` : `Aufgabe ${Z.runde} von ${E.runden}`;
    const f = Z.q.f.includes("?") ? Z.q.f.replace("?", `<span class="fr">?</span>`) : `${Z.q.f} =<span class="fr">?</span>`;
    auf.querySelector("b").innerHTML = f; auf.querySelector("b").classList.toggle("txt", /^[A-ZÄÖÜ]/.test(Z.q.f));
    el.querySelectorAll(".bj-stand").forEach((s, i) => s.classList.toggle("dran", E.modus === "teams" && i === Z.dran));
    el.querySelectorAll(".bj-fortschritt i").forEach((p, i) => p.classList.toggle("jetzt", i === Z.runde - 1));
    el.querySelector(".bj-meldung").hidden = true;
    ballonsStarten();
}

function ballonsStarten(){
    const feld = el.querySelector(".bj-feld"); feld.innerHTML = "";
    const W = feld.clientWidth, H = feld.clientHeight, n = Z.q.zahlen.length;
    const bw = Math.min(W / (n + .9), H * .2, 230), bh = bw * 260 / 160;
    const farben = misch(FARBEN), dauer = (TEMPO[E.tempo] || 11) * (Z.gold ? .72 : 1);
    const spalten = misch(Array.from({ length: n }, (_, i) => i));
    Z.ballons = Z.q.zahlen.map((wert, i) => {
        const d = document.createElement("div"); d.className = "bj-ballon"; d.style.width = bw + "px"; d.style.height = bh + "px";
        d.innerHTML = ballonSvg(zahl(wert), farben[i % farben.length], Z.gold);
        d.dataset.w = wert; feld.appendChild(d);
        const sp = spalten[i], x0 = (W - n * bw) / (n + 1) * (sp + 1) + sp * bw;
        return { d, wert, x0, y: H + 20 + Math.random() * bh * .6 + (i % 2) * bh * .35, v: (H + bh * 1.6) / dauer * (0.9 + Math.random() * .2), ph: Math.random() * 6.3, amp: bw * (.08 + Math.random() * .08), weg: false };
    });
    Z.H = H; Z.bh = bh; let t0 = performance.now(), letzt = t0;
    const schritt = jetzt => {
        const dt = Math.min(.05, (jetzt - letzt) / 1000); letzt = jetzt;
        for (const b of Z.ballons){
            if (b.weg) continue;
            b.y -= b.v * dt; const x = b.x0 + Math.sin(jetzt / 900 + b.ph) * b.amp, rot = Math.sin(jetzt / 1100 + b.ph) * 4;
            b.t = `translate(${x}px,${b.y}px)`; b.d.style.transform = `${b.t} rotate(${rot}deg)`; b.d.style.setProperty("--t", b.t);
            if (b.y < -bh * 1.05){ b.weg = true; b.d.remove(); if (b.wert === Z.q.r && !Z.aus) verpasst(); }
        }
        if (laeuft && Z.ballons.some(b => !b.weg)) raf = requestAnimationFrame(schritt);
    };
    raf = requestAnimationFrame(schritt);
}
function stoppen(){ cancelAnimationFrame(raf); raf = 0; }

function tippen(d){
    if (!Z || Z.aus) return;
    const b = Z.ballons.find(x => x.d === d); if (!b || b.weg) return;
    ctx();
    if (b.wert === Z.q.r) return richtig(b);
    falsch(b);
}
function punkt(seite, n){
    Z.punkte[seite] += n;
    const s = el.querySelector(`.bj-stand[data-s="${seite}"]`); s.querySelector(".pk").textContent = Z.punkte[seite];
    s.classList.remove("hops"); void s.offsetWidth; s.classList.add("hops");
}
function loesungZeigen(ok){
    const fr = el.querySelector(".bj-aufgabe .fr"); fr.textContent = zahl(Z.q.r); fr.classList.toggle("ok", ok); fr.classList.toggle("zeig", !ok);
}
function richtig(b){
    Z.aus = true; b.weg = true; knall(); richtigTon(Z.gold);
    const r = b.d.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .33;
    b.d.classList.add("platzt"); setTimeout(() => b.d.remove(), 260);
    konfetti(cx, cy, Z.gold ? 46 : 28, b.d.querySelector("radialGradient stop:nth-child(2)").getAttribute("stop-color"));
    const seite = E.modus === "klasse" ? 0 : Z.dran, n = Z.gold ? 2 : 1;
    plus(cx, cy, `+${n}`);
    punkt(seite, n); loesungZeigen(true);
    Z.ergebnis.push(true); markieren(true);
    // die anderen Ballons fliegen schnell davon
    Z.ballons.forEach(x => { if (!x.weg) x.v *= 3.2; });
    melden(wahlAus(["Super!", "Treffer!", "Klasse!", "Genau!", "Stark!"]), `${Z.q.f.replace("?", zahl(Z.q.r))}${Z.q.f.includes("?") ? "" : " = " + zahl(Z.q.r)}`, true);
}
function falsch(b){
    Z.aus = true; b.weg = true; zischen();
    b.d.classList.add("weg");
    setTimeout(() => b.d.remove(), 950);
    if (E.modus === "klasse") punkt(1, Z.gold ? 2 : 1);
    Z.ergebnis.push(false); markieren(false); richtigeZeigen();
    melden("Leider nicht", `${zahl(b.wert)} passt nicht. Richtig ist <b>${zahl(Z.q.r)}</b>.${E.modus === "klasse" ? " Punkt für Ella." : ""}`, false);
}
function verpasst(){
    Z.aus = true; zischen();
    if (E.modus === "klasse") punkt(1, Z.gold ? 2 : 1);
    Z.ergebnis.push(false); markieren(false); loesungZeigen(false);
    melden("Davongeflogen!", `Die Lösung war <b>${zahl(Z.q.r)}</b>.${E.modus === "klasse" ? " Punkt für Ella." : ""}`, false);
}
function richtigeZeigen(){
    loesungZeigen(false);
    const b = Z.ballons.find(x => x.wert === Z.q.r && !x.weg);
    if (b){ b.d.classList.add("zeigen"); b.v *= .25; }
    Z.ballons.forEach(x => { if (!x.weg && x.wert !== Z.q.r) x.v *= 2.5; });
}
function markieren(ok){ const p = el.querySelectorAll(".bj-fortschritt i")[Z.runde - 1]; if (p){ p.classList.remove("g"); p.classList.add(ok ? "ok" : "nein"); } }
function melden(titel, text, ok){
    const m = el.querySelector(".bj-meldung"); m.hidden = false;
    const letzte = Z.runde >= E.runden;
    m.innerHTML = `<h3 style="color:${ok ? "#2fa36b" : "#c0392b"}">${titel}</h3><p>${text}</p><button class="bj-knopf ${ok ? "gruen" : ""}" data-a="weiter">${letzte ? "Zum Ergebnis ▶" : "Nächster Ballon ▶"}</button>`;
    if (E.modus === "teams") Z.dran = 1 - Z.dran;
}
function konfetti(x, y, n, farbe){
    const fb = [farbe, "#fff", "#ffd54a", "#7db8f0", "#ff8a8d", "#78d3a5"];
    for (let i = 0; i < n; i++){
        const k = document.createElement("i"); k.className = "bj-konf";
        const w = Math.random() * Math.PI * 2, s = 90 + Math.random() * 260;
        k.style.cssText = `left:${x}px;top:${y}px;background:${fb[i % fb.length]};--x:${Math.cos(w) * s}px;--y:${Math.sin(w) * s + 140}px;--r:${zuf(-540, 540)}deg;width:${zuf(8, 14)}px;height:${zuf(10, 18)}px`;
        el.appendChild(k); setTimeout(() => k.remove(), 1400);
    }
}
function plus(x, y, t){ const p = document.createElement("div"); p.className = "bj-plus"; p.style.left = x + "px"; p.style.top = y + "px"; p.textContent = t; el.appendChild(p); setTimeout(() => p.remove(), 1150); }

function ende(){
    stoppen(); endeTon();
    const S = SEITEN(), [a, b] = Z.punkte, richtige = Z.ergebnis.filter(Boolean).length;
    const titel = a === b ? "Unentschieden!" : E.modus === "klasse" ? (a > b ? "Die Klasse gewinnt!" : "Ella gewinnt diesmal") : `${S[a > b ? 0 : 1][0]} gewinnt!`;
    const k = el.querySelector(".bj-karte"); k.hidden = false;
    k.firstElementChild.innerHTML = `<div class="bj-pokal">${a > b || E.modus === "teams" ? "🏆" : "🎈"}</div><h2 style="justify-content:center">${titel}</h2>
        <div class="bj-ende-stand">${S.map(([n, f], i) => `<div><b style="color:${f}">${Z.punkte[i]}</b>${n}</div>`).join("")}</div>
        <p style="text-align:center">${richtige} von ${E.runden} Aufgaben richtig gelöst.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px"><button class="bj-knopf gruen" data-a="los">🎈 Nochmal spielen</button><button class="bj-knopf" data-a="einst">⚙️ Einstellungen</button></div>`;
    if (a > b || E.modus === "teams"){ const r = el.getBoundingClientRect(); for (let i = 0; i < 4; i++) setTimeout(() => konfetti(r.width * (.2 + .2 * i), r.height * .35, 30, "#e9b62f"), i * 220); }
}

function klick(e){
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.e){
        const k = t.dataset.e; E[k] = k === "runden" ? +t.dataset.v : t.dataset.v; sichern();
        if (k === "stufe"){ E.thema = "mix"; sichern(); return einstellungen(!Z || !Z.runde); }
        t.parentElement.querySelectorAll("button").forEach(b => b.classList.toggle("an", b === t)); return;
    }
    const a = t.dataset.a;
    if (a === "los") return neuesSpiel();
    if (a === "weiter") return naechste();
    if (a === "einst") return einstellungen(false);
    if (a === "zu") return schliessen();
    if (a === "ton"){ try { localStorage.setItem("lt-ballons-ton", tonAn() ? "0" : "1"); } catch (x) {} t.textContent = tonAn() ? "🔊" : "🔇"; return; }
    if (a === "voll"){ try { if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen(); } catch (x) {} }
}

function aufbauen(){
    if (el) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement("div"); el.id = "bj"; document.body.appendChild(el);
    el.addEventListener("click", klick);
    el.addEventListener("pointerdown", e => { const d = e.target.closest(".bj-ballon"); if (d){ e.preventDefault(); tippen(d); } });
    document.addEventListener("keydown", e => {
        if (!el.classList.contains("an")) return;
        if (e.key === "Escape") return schliessen();
        const w = el.querySelector('.bj-meldung:not([hidden]) [data-a="weiter"]');
        if (w && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); w.click(); }
    });
}
function oeffnen(){
    aufbauen(); laeuft = true;
    el.classList.add("an"); document.documentElement.style.overflow = "hidden";
    Z = null; rahmen(); einstellungen(true);
    if (location.hash !== "#ballons") history.replaceState(null, "", "#ballons");
}
function schliessen(){
    if (!el) return; laeuft = false; stoppen();
    el.classList.remove("an"); document.documentElement.style.overflow = "";
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (x) {}
    if (location.hash === "#ballons") history.replaceState(null, "", location.pathname + location.search);
}
// Bei Größenänderung (Vollbild, Drehen): aktuelle Runde mit neuen Maßen weiterlaufen lassen
window.addEventListener("resize", () => {
    if (!laeuft || !Z || !Z.ballons || Z.aus) return;
    clearTimeout(window._bjRs); window._bjRs = setTimeout(() => { if (!Z.aus) ballonsStarten(); }, 250);
});
document.addEventListener("DOMContentLoaded", () => { if (location.hash === "#ballons") oeffnen(); });
window.tafelBallons = { oeffnen, schliessen, _A12: A12, _A34: A34 };
})();
