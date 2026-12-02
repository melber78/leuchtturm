/* ===============================================================
   Tafelbild: Glücksrad „Wer ist dran?“ (alle Klassen)
   Großes Rad für die digitale Tafel – Platznummern, Namen oder
   eigene Felder (Themen, Gruppen, Aufgaben …). „Jeder nur einmal“
   graut gezogene Felder aus, bis alle dran waren.
   Namen bleiben nur, solange die Seite offen ist (nie gespeichert).
   =============================================================== */
(function(){
"use strict";

const S = { art: "plaetze", anzahl: 12, felder: "Gruppe A\nGruppe B\nGruppe C\nGruppe D", einmal: true, ton: true };
try { Object.assign(S, JSON.parse(localStorage.getItem("tb_gluecksrad") || "{}")); } catch (x) {}
if (!["plaetze", "namen", "eigen"].includes(S.art)) S.art = "plaetze";
function merken(){ try { localStorage.setItem("tb_gluecksrad", JSON.stringify(S)); } catch (x) {} }
let namen = "";                 // nur im Arbeitsspeicher
const dran = new Set();         // schon gezogen (je Feldliste)
let winkel = 0, laeuft = false, letzte = null;

const FARBEN = ["#e0a23a", "#3d7ea6", "#c8553d", "#2e8b57", "#8e5aa8", "#d9822b", "#1f8a9e", "#2c4a6b", "#b5487a", "#5b8c32"];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const zeilen = t => String(t).split(/[\n,;]+/).map(x => x.trim().slice(0, 28)).filter(Boolean).slice(0, 40);

function felder(){
    if (S.art === "namen") { const l = zeilen(namen); return l.length >= 2 ? l : []; }
    if (S.art === "eigen") { const l = zeilen(S.felder); return l.length >= 2 ? l : []; }
    return Array.from({ length: S.anzahl }, (_, i) => String(i + 1));
}
let schluessel = "";
function liste(){
    const l = felder(), k = S.art + "|" + l.join("|");
    if (k !== schluessel) { schluessel = k; dran.clear(); letzte = null; }
    return l;
}

/* ---------- Klang ---------- */
let ac = null;
function klang(f, d = .06, typ = "triangle", laut = .12){
    if (!S.ton) return;
    try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
        o.type = typ; o.frequency.value = f; g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02);
    } catch (x) {}
}
const fanfare = () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => klang(f, .28, "triangle", .14), i * 110));

/* ---------- Aufbau ---------- */
const CSS = `
#gr{ position:fixed; inset:0; display:none; flex-direction:column; z-index:12; background:#14233a; color:#eef2f7; font-family:"Nunito",sans-serif; user-select:none; -webkit-user-select:none; }
#gr.an{ display:flex; }
.gr-leiste{ display:flex; gap:8px; align-items:center; padding:8px 12px; flex-wrap:wrap; }
.gr-titel{ font-weight:900; font-size:19px; color:#f2c46b; white-space:nowrap; }
#gr .tb-k{ background:rgba(255,255,255,.1); color:#eef2f7; }
#gr .tb-k:hover{ background:rgba(255,255,255,.18); }
.gr-art{ display:inline-flex; background:rgba(255,255,255,.08); border-radius:999px; padding:4px; gap:3px; }
.gr-art button{ font:800 15px "Nunito",sans-serif; border:0; background:transparent; color:#cfd8e6; border-radius:999px; padding:0 14px; min-height:40px; cursor:pointer; white-space:nowrap; }
.gr-art button.an{ background:#f2c46b; color:#14233a; }
.gr-haupt{ flex:1; min-height:0; display:flex; gap:2vmin; padding:0 2vmin 2vmin; }
.gr-buehne{ flex:1; min-width:0; min-height:0; position:relative; display:flex; align-items:center; justify-content:center; }
.gr-rad{ position:relative; width:min(100%, 100cqh); aspect-ratio:1; max-height:100%; }
.gr-buehne{ container-type:size; }
.gr-rad canvas{ width:100%; height:100%; display:block; cursor:pointer; border-radius:50%; box-shadow:0 18px 50px rgba(0,0,0,.45); }
.gr-zeiger{ position:absolute; left:50%; top:-1.2%; transform:translateX(-50%); width:9%; aspect-ratio:.8; z-index:2; filter:drop-shadow(0 4px 6px rgba(0,0,0,.45)); pointer-events:none; }
.gr-mitte{ position:absolute; left:50%; top:50%; width:20%; aspect-ratio:1; transform:translate(-50%,-50%); border-radius:50%; border:0; background:#fff; color:#14233a; font:900 clamp(14px,2.6cqh,30px) "Nunito",sans-serif; box-shadow:0 4px 14px rgba(0,0,0,.3); cursor:pointer; }
.gr-mitte:disabled{ cursor:default; color:#9aa6b4; }
.gr-seite{ width:min(360px, 32vw); display:flex; flex-direction:column; gap:12px; overflow:auto; }
.gr-karte{ background:rgba(255,255,255,.07); border-radius:18px; padding:14px 16px; }
.gr-karte h4{ margin:0 0 8px; font-size:13px; letter-spacing:.08em; text-transform:uppercase; color:#93a2b8; }
.gr-ergebnis{ text-align:center; padding:18px 16px; }
.gr-ergebnis b{ display:block; font-size:clamp(40px,7vmin,92px); line-height:1.05; color:#f2c46b; font-weight:900; overflow-wrap:anywhere; }
.gr-ergebnis small{ display:block; color:#93a2b8; font-weight:800; font-size:15px; margin-top:4px; }
.gr-st{ display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,.08); border-radius:999px; padding:4px; }
.gr-st b{ min-width:2em; text-align:center; font-size:22px; }
.gr-st button{ font:900 20px "Nunito",sans-serif; border:0; width:42px; height:42px; border-radius:50%; background:rgba(255,255,255,.14); color:#fff; cursor:pointer; }
.gr-karte textarea{ width:100%; box-sizing:border-box; min-height:150px; resize:vertical; font:700 16px "Nunito",sans-serif; border:2px solid rgba(255,255,255,.16); background:#0e1a2c; color:#fff; border-radius:12px; padding:9px 11px; user-select:text; -webkit-user-select:text; }
.gr-karte p{ margin:6px 0 0; color:#93a2b8; font-size:13px; font-weight:700; line-height:1.35; }
.gr-schalter{ display:flex; align-items:center; gap:10px; font-weight:800; font-size:15px; cursor:pointer; padding:4px 0; }
.gr-schalter input{ width:22px; height:22px; accent-color:#f2c46b; }
.gr-dran{ display:flex; flex-wrap:wrap; gap:6px; }
.gr-dran span{ background:rgba(255,255,255,.12); border-radius:999px; padding:3px 10px; font-weight:800; font-size:14px; }
.gr-knopf{ font:900 18px "Nunito",sans-serif; border:0; border-radius:14px; padding:13px; background:#f2c46b; color:#14233a; cursor:pointer; }
.gr-knopf.hell{ background:rgba(255,255,255,.12); color:#eef2f7; font-size:15px; padding:10px; }
.gr-gross{ position:absolute; inset:0; display:none; align-items:center; justify-content:center; z-index:4; pointer-events:none; }
.gr-gross.an{ display:flex; }
.gr-gross div{ background:#fff; color:#14233a; border-radius:28px; padding:2.5vmin 6vmin; font-weight:900; font-size:clamp(48px,13vmin,180px); line-height:1.05; text-align:center; max-width:90%; overflow-wrap:anywhere;
  box-shadow:0 20px 60px rgba(0,0,0,.5); border:8px solid var(--f, #f2c46b); animation:grPop .45s cubic-bezier(.2,1.6,.4,1); }
@keyframes grPop{ from{ transform:scale(.3); opacity:0; } to{ transform:scale(1); opacity:1; } }
@media (max-width:820px), (max-aspect-ratio:1/1){
  .gr-haupt{ flex-direction:column; overflow:auto; }
  .gr-buehne{ flex:none; height:min(86vw, 58vh); }
  .gr-seite{ width:auto; overflow:visible; }
  .gr-txt{ display:none; }
  .gr-art button{ padding:0 10px; font-size:14px; }
}
`;

let el, cv, cx;
function aufbauen(){
    if (el) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement("div");
    el.id = "gr";
    el.innerHTML = `
        <div class="gr-leiste">
            <button class="tb-k rund" data-a="zu" title="Zurück zur Übersicht"><i class="fa-solid fa-arrow-left"></i></button>
            <span class="gr-titel">🎡 Glücksrad</span>
            <span class="gr-art"><button data-art="plaetze">Plätze</button><button data-art="namen">Namen</button><button data-art="eigen">Eigene Felder</button></span>
            <span style="flex:1"></span>
            <button class="tb-k" data-a="frei" title="Alle wieder frei"><i class="fa-solid fa-rotate-left"></i><span class="gr-txt"> Alle wieder frei</span></button>
            <button class="tb-k rund" data-a="ton" title="Ton an/aus"><i class="fa-solid fa-volume-high"></i></button>
            <button class="tb-k rund" data-a="voll" title="Vollbild"><i class="fa-solid fa-expand"></i></button>
        </div>
        <div class="gr-haupt">
            <div class="gr-buehne">
                <div class="gr-rad">
                    <svg class="gr-zeiger" viewBox="0 0 40 50"><path d="M20 48 L3 6 Q20 -2 37 6 Z" fill="#fff" stroke="#14233a" stroke-width="3" stroke-linejoin="round"/></svg>
                    <canvas data-a="drehen" title="Antippen zum Drehen"></canvas>
                    <button class="gr-mitte" data-a="drehen">Drehen</button>
                </div>
                <div class="gr-gross"><div></div></div>
            </div>
            <div class="gr-seite">
                <div class="gr-karte gr-ergebnis"><b id="grErg">?</b><small id="grErgText">Rad antippen zum Drehen</small></div>
                <div class="gr-karte" id="grEinst"></div>
                <div class="gr-karte">
                    <label class="gr-schalter"><input type="checkbox" id="grEinmal"> Jeder nur einmal</label>
                    <p>Wer dran war, wird grau. Waren alle dran, beginnt automatisch eine neue Runde.</p>
                </div>
                <div class="gr-karte" id="grDranBox" hidden><h4>Schon dran</h4><div class="gr-dran" id="grDran"></div></div>
            </div>
        </div>`;
    document.body.appendChild(el);
    cv = el.querySelector("canvas"); cx = cv.getContext("2d");
    el.addEventListener("click", klick);
    el.querySelector("#grEinmal").addEventListener("change", e => { S.einmal = e.target.checked; merken(); zeichnen(); });
    new ResizeObserver(() => groesse()).observe(el.querySelector(".gr-rad"));
    document.addEventListener("keydown", e => {
        if (!el.classList.contains("an") || e.target.closest("textarea,input")) return;
        if (e.key === " " || e.key === "Enter") { e.preventDefault(); drehen(); }
        if (e.key === "Escape" && !document.fullscreenElement) schliessen();
    });
}

function einstellungen(){
    const b = el.querySelector("#grEinst");
    if (S.art === "plaetze") {
        b.innerHTML = `<h4>Anzahl Plätze</h4><div class="gr-st"><button data-anz="-1">−</button><b>${S.anzahl}</b><button data-anz="1">+</button></div>
            <p>Die Plätze sind durchnummeriert – keine Namen nötig.</p>`;
    } else {
        const namenArt = S.art === "namen";
        b.innerHTML = `<h4>${namenArt ? "Namen" : "Eigene Felder"}</h4>
            <textarea id="grText" placeholder="${namenArt ? "Ein Vorname pro Zeile" : "Ein Feld pro Zeile – z. B. Gruppen, Themen, Aufgaben"}">${esc(namenArt ? namen : S.felder)}</textarea>
            <p>${namenArt ? "Die Namen bleiben nur, solange diese Seite offen ist – sie werden nirgends gespeichert." : "Bleibt auf diesem Gerät gespeichert."} Mindestens 2, höchstens 40.</p>`;
        b.querySelector("#grText").addEventListener("input", e => {
            if (namenArt) namen = e.target.value; else { S.felder = e.target.value; merken(); }
            zeichnen();
        });
    }
}

function groesse(){
    const r = el.querySelector(".gr-rad").getBoundingClientRect();
    const px = Math.round(Math.max(200, Math.min(r.width, r.height)) * Math.min(2, window.devicePixelRatio || 1));
    if (cv.width !== px) { cv.width = cv.height = px; }
    zeichnen();
}

function zeichnen(){
    if (!el) return;
    el.querySelectorAll("[data-art]").forEach(b => b.classList.toggle("an", b.dataset.art === S.art));
    el.querySelector("#grEinmal").checked = S.einmal;
    el.querySelector('[data-a="ton"] i').className = "fa-solid " + (S.ton ? "fa-volume-high" : "fa-volume-xmark");
    const l = liste(), n = l.length, W = cv.width, m = W / 2, r = m - W * .012;
    cx.clearRect(0, 0, W, W);
    el.querySelector(".gr-mitte").disabled = n < 2;
    if (n < 2) {
        cx.beginPath(); cx.arc(m, m, r, 0, Math.PI * 2); cx.fillStyle = "#2a3d58"; cx.fill();
        cx.fillStyle = "#93a2b8"; cx.font = `800 ${W * .04}px Nunito, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle";
        cx.fillText(S.art === "namen" ? "Namen eintragen →" : "Felder eintragen →", m, m - W * .2);
    } else {
        const st = Math.PI * 2 / n;
        const kurzTexte = l.every(t => t.length <= 3);
        const gr = kurzTexte ? Math.min(W * .1, W * 1.25 / n + W * .03) : Math.min(W * .055, W * .9 / n + W * .018);
        for (let k = 0; k < n; k++) {
            const a0 = winkel + k * st - Math.PI / 2, grau = S.einmal && dran.has(k);
            cx.beginPath(); cx.moveTo(m, m); cx.arc(m, m, r, a0, a0 + st); cx.closePath();
            cx.fillStyle = grau ? "#46566b" : FARBEN[k % FARBEN.length]; cx.fill();
            cx.strokeStyle = "#14233a"; cx.lineWidth = W * .004; cx.stroke();
            // Schrift immer lesbar: auf der linken Hälfte gedreht, damit nichts auf dem Kopf steht
            const mitte = a0 + st / 2, links = Math.cos(mitte) < 0;
            cx.save(); cx.translate(m, m); cx.rotate(links ? mitte + Math.PI : mitte);
            cx.fillStyle = grau ? "#7f8da0" : "#fff"; cx.textAlign = links ? "left" : "right"; cx.textBaseline = "middle";
            let t = l[k], f = gr;
            cx.font = `900 ${f}px Nunito, sans-serif`;
            const platz = r * .72;
            while (cx.measureText(t).width > platz && f > W * .018) { f *= .92; cx.font = `900 ${f}px Nunito, sans-serif`; }
            while (cx.measureText(t).width > platz && t.length > 3) t = t.slice(0, -2) + "…";
            cx.fillText(t, links ? -(r - W * .035) : r - W * .035, 0);
            cx.restore();
        }
        cx.beginPath(); cx.arc(m, m, r, 0, Math.PI * 2); cx.strokeStyle = "#fff"; cx.lineWidth = W * .012; cx.stroke();
    }
    const box = el.querySelector("#grDranBox");
    box.hidden = !S.einmal || !dran.size;
    el.querySelector("#grDran").innerHTML = [...dran].map(k => `<span>${esc(l[k] ?? "")}</span>`).join("");
}

function drehen(){
    const l = liste(), n = l.length;
    if (laeuft || n < 2) return;
    let frei = l.map((_, k) => k).filter(k => !(S.einmal && dran.has(k)));
    let neueRunde = false;
    if (!frei.length) { dran.clear(); frei = l.map((_, k) => k); neueRunde = true; }
    laeuft = true;
    el.querySelector(".gr-gross").classList.remove("an");
    el.querySelector("#grErg").textContent = "…";
    el.querySelector("#grErgText").textContent = neueRunde ? "Alle waren dran – neue Runde!" : "Das Rad dreht sich …";
    const st = Math.PI * 2 / n, ziel = frei[Math.floor(Math.random() * frei.length)];
    const zufall = (Math.random() - .5) * st * .7, voll = Math.PI * 2;
    const start = winkel, ende = winkel + voll * (5 + Math.floor(Math.random() * 3)) + ((((-(ziel + .5) * st + zufall) - winkel) % voll) + voll) % voll;
    const dauer = 4600, t0 = performance.now();
    let seg = -1;
    (function schritt(t){
        const p = Math.min(1, (t - t0) / dauer), e = 1 - Math.pow(1 - p, 4);
        winkel = start + (ende - start) * e; zeichnen();
        const s = Math.floor(((((-winkel) % voll) + voll) % voll) / st);
        if (s !== seg) { seg = s; klang(1100, .03, "square", .05); }
        if (p < 1) return requestAnimationFrame(schritt);
        laeuft = false;
        const feld = Math.floor(((((-winkel) % voll) + voll) % voll) / st);
        dran.add(feld); letzte = feld;
        const name = l[feld], farbe = FARBEN[feld % FARBEN.length];
        el.querySelector("#grErg").textContent = name;
        el.querySelector("#grErgText").textContent = S.art === "plaetze" ? "Platz " + name + " ist dran!" : S.art === "namen" ? "ist dran!" : "";
        const g = el.querySelector(".gr-gross"), d = g.querySelector("div");
        d.textContent = S.art === "plaetze" ? "Platz " + name : name; d.style.setProperty("--f", farbe);
        g.classList.add("an");
        setTimeout(() => { if (!laeuft) g.classList.remove("an"); }, 2600);
        fanfare(); zeichnen();
    })(t0);
}

function klick(e){
    const t = e.target.closest("button, canvas");
    if (!t) return;
    if (t.dataset.art) { S.art = t.dataset.art; merken(); einstellungen(); zeichnen(); return; }
    if (t.dataset.anz) { S.anzahl = Math.max(2, Math.min(40, S.anzahl + +t.dataset.anz)); merken(); einstellungen(); zeichnen(); return; }
    const a = t.dataset.a;
    if (a === "drehen") return drehen();
    if (a === "zu") return schliessen();
    if (a === "voll") return (window.vollbild ? window.vollbild() : null);
    if (a === "ton") { S.ton = !S.ton; merken(); return zeichnen(); }
    if (a === "frei") { dran.clear(); letzte = null; el.querySelector("#grErg").textContent = "?"; el.querySelector("#grErgText").textContent = "Alle sind wieder frei"; return zeichnen(); }
}

function oeffnen(art){
    aufbauen();
    if (["plaetze", "namen", "eigen"].includes(art)) { S.art = art; merken(); }
    el.classList.add("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "none";
    history.replaceState(null, "", "#gluecksrad");
    einstellungen();
    requestAnimationFrame(groesse);
}
function schliessen(){
    el.classList.remove("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "";
    history.replaceState(null, "", location.pathname);
}
window.tafelGluecksrad = { oeffnen, schliessen, drehen, _S: S };
document.addEventListener("DOMContentLoaded", () => { if (location.hash === "#gluecksrad") oeffnen(); });
window.addEventListener("hashchange", () => { if (location.hash === "#gluecksrad") oeffnen(); });
})();
