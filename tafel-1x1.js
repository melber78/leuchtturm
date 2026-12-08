/* ===============================================================
   Tafelbild: Einmaleins-Werkstatt
   Verstehen · Kernaufgaben & Nachbarn · Tricks · Geteilt (Division)
   Aufgabenfamilie · Üben (Klasse gegen Ella) · Das große 1 × 1
   Alles schrittweise zum Aufdecken – die Antworten kommen von der Klasse.
   =============================================================== */
(function(){
"use strict";

const CSS = `
#ew{ position:fixed; inset:0; display:none; flex-direction:column; z-index:12; background:linear-gradient(160deg,#fff8e8 0%,#eef6fb 100%); color:#1f2d36; font-family:"Nunito",sans-serif; user-select:none; -webkit-user-select:none; }
#ew.an{ display:flex; }
.ew-leiste{ display:flex; gap:8px; align-items:center; padding:8px 14px 6px; flex-wrap:wrap; }
.ew-titel{ font-weight:900; font-size:19px; color:#7c6a4f; margin-right:4px; }
.ew-punkte{ display:none; gap:8px; font-weight:900; font-size:17px; }
.ew-punkte.an{ display:flex; }
.ew-punkte i{ font-style:normal; }
.ew-punkte span{ background:white; border-radius:999px; padding:5px 13px; color:#2f4a1f; box-shadow:0 3px 10px rgba(47,74,31,.1); }
.ew-tabs{ display:flex; gap:6px; overflow-x:auto; padding:0 14px 10px; scrollbar-width:none; flex:none; }
.ew-tabs::-webkit-scrollbar{ display:none; }
.ew-tab{ font:800 15px "Nunito",sans-serif; border:2px solid #e6dccb; background:white; color:#2f4a1f; border-radius:999px; padding:8px 15px; cursor:pointer; white-space:nowrap; min-height:44px; }
.ew-tab.an{ background:#2f4a1f; border-color:#2f4a1f; color:white; }
.ew-haupt{ flex:1; min-height:0; display:flex; gap:2vmin; padding:0 2vmin 2vmin; }
.ew-buehne{ flex:1.3; min-width:0; background:white; border-radius:22px; box-shadow:0 6px 24px rgba(47,74,31,.08); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:2.2vmin 2.4vmin; gap:1.6vmin; overflow:auto; position:relative; }
.ew-panel{ flex:1; max-width:620px; min-width:300px; background:white; border-radius:22px; box-shadow:0 6px 24px rgba(47,74,31,.08); padding:2.2vmin 2.4vmin; display:flex; flex-direction:column; gap:1.3vmin; overflow:auto; }
.ew-gross{ font-size:clamp(36px,8vmin,110px); font-weight:900; color:#2f4a1f; line-height:1.05; text-align:center; font-variant-numeric:tabular-nums; white-space:nowrap; }
.ew-mittel{ font-size:clamp(22px,4.2vmin,54px); font-weight:900; color:#2f4a1f; text-align:center; line-height:1.2; font-variant-numeric:tabular-nums; }
.ew-rot{ color:#d1342b; }
.ew-zu{ display:inline-block; min-width:1.4em; border-radius:12px; background:#eef2f6; color:transparent !important; cursor:pointer; text-align:center; }
.ew-zu *{ visibility:hidden; }
.ew-h{ font-size:13px; font-weight:900; letter-spacing:.08em; text-transform:uppercase; color:#8a7a60; margin:2px 0 -4px; }
.ew-merke{ background:#fff4d6; border-left:6px solid #d9a23f; border-radius:12px; padding:1.1vmin 1.5vmin; font-size:clamp(15px,2vmin,22px); line-height:1.45; font-weight:700; }
.ew-merke b:first-child{ display:block; font-size:.7em; letter-spacing:.08em; text-transform:uppercase; color:#b7791f; margin-bottom:2px; }
.ew-schritte{ display:flex; flex-direction:column; gap:.9vmin; }
.ew-schritt{ display:flex; gap:10px; align-items:flex-start; background:#f6f8fa; border-radius:14px; padding:.9vmin 1.2vmin; font-size:clamp(16px,2.4vmin,28px); font-weight:800; color:#2f4a1f; cursor:pointer; line-height:1.3; }
.ew-schritt .nr{ flex:none; width:1.6em; height:1.6em; border-radius:50%; background:#2f4a1f; color:white; display:flex; align-items:center; justify-content:center; font-size:.7em; margin-top:.1em; }
.ew-schritt small{ display:block; font-size:.62em; color:#7c8a96; font-weight:800; }
.ew-schritt.zu{ background:#eef2f6; }
.ew-schritt.zu .inhalt{ visibility:hidden; }
.ew-schritt.zu::after{ content:"antippen"; position:absolute; }
.ew-schritt.zu{ position:relative; justify-content:flex-start; }
.ew-schritt.zu::after{ left:3.4em; top:50%; transform:translateY(-50%); color:#9aa8b4; font-size:.7em; }
.ew-knoepfe{ display:flex; gap:8px; flex-wrap:wrap; }
.ew-k{ font:900 clamp(15px,1.9vmin,20px) "Nunito",sans-serif; border:0; border-radius:999px; padding:10px 18px; cursor:pointer; background:#f1ece2; color:#2f4a1f; min-height:44px; }
.ew-k.blau{ background:#2f4a1f; color:white; } .ew-k.gruen{ background:#2e8b57; color:white; } .ew-k.lila{ background:#7a5a9e; color:white; } .ew-k.gold{ background:#d9a23f; color:#2f4a1f; }
.ew-st{ display:inline-flex; align-items:center; gap:4px; background:#f3efe6; border-radius:999px; padding:4px 4px 4px 12px; font-weight:800; font-size:15px; color:#6b5d45; }
.ew-st b{ min-width:1.6em; text-align:center; font-size:22px; color:#2f4a1f; font-variant-numeric:tabular-nums; }
.ew-st button{ font:900 20px "Nunito",sans-serif; border:0; background:white; color:#2f4a1f; width:40px; height:40px; border-radius:50%; cursor:pointer; box-shadow:0 2px 6px rgba(47,74,31,.12); }
.ew-chips{ display:flex; gap:6px; flex-wrap:wrap; }
.ew-chip{ font:900 17px "Nunito",sans-serif; border:2px solid #e6dccb; background:white; color:#2f4a1f; border-radius:12px; min-width:46px; height:44px; padding:0 10px; cursor:pointer; }
.ew-chip.an{ background:#d9a23f; border-color:#d9a23f; }
.ew-feld{ display:inline-flex; flex-direction:column; align-items:center; }
.ew-feld .zr{ display:flex; justify-content:center; }
.ew-feld i{ display:block; border-radius:50%; background:#557428; flex:none; transition:background .3s, transform .3s; }
.ew-feld i.g1{ background:#557428; } .ew-feld i.g2{ background:#e2574c; } .ew-feld i.g3{ background:#3f9a5a; } .ew-feld i.g4{ background:#e6a13a; } .ew-feld i.g5{ background:#8e5bc7; }
.ew-feld i.g6{ background:#00897b; } .ew-feld i.g7{ background:#c0398b; } .ew-feld i.g8{ background:#5b6f84; } .ew-feld i.g9{ background:#8d6e63; } .ew-feld i.g10{ background:#1d5fa8; }
.ew-feld i.rest{ background:#c9d6e3; box-shadow:inset 0 0 0 3px #8fa3b8; }
.ew-feld .zr.mark{ background:#fff4d6; border-radius:999px; }
.ew-liste{ display:grid; grid-template-columns:1fr; gap:.4vmin; width:100%; max-width:640px; }
.ew-liste > div{ display:grid; grid-template-columns:auto 1fr auto; gap:1.4vmin; align-items:center; padding:.5vmin 1.2vmin; border-radius:12px; cursor:pointer; font-size:clamp(17px,3vmin,34px); font-weight:900; color:#2f4a1f; }
.ew-liste > div:nth-child(odd){ background:#f6f8fa; }
.ew-liste > div.kern{ background:#fff4d6; }
.ew-liste .weg{ font-size:.58em; color:#6b7a86; font-weight:800; }
.ew-liste .erg{ color:#d1342b; min-width:2.2em; text-align:right; }
.ew-tricks{ display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:8px; }
.ew-trick{ border:2px solid #e6dccb; background:white; border-radius:14px; padding:10px 12px; text-align:left; cursor:pointer; font-family:"Nunito",sans-serif; color:#2f4a1f; }
.ew-trick b{ display:block; font-size:17px; font-weight:900; } .ew-trick small{ font-size:13px; color:#7c8a96; font-weight:700; }
.ew-trick.an{ border-color:#2f4a1f; background:#eef4fb; }
.ew-haus{ display:flex; flex-direction:column; align-items:center; }
.ew-dach{ width:0; height:0; border-left:min(22vmin,180px) solid transparent; border-right:min(22vmin,180px) solid transparent; border-bottom:min(13vmin,110px) solid #e2574c; position:relative; }
.ew-dach span{ position:absolute; left:50%; transform:translateX(-50%); top:min(5vmin,44px); font-size:clamp(26px,5vmin,60px); font-weight:900; color:white; }
.ew-hauswand{ width:min(44vmin,360px); background:#fff8e8; border:4px solid #e2574c; border-top:0; display:flex; flex-direction:column; }
.ew-hauswand .z{ display:flex; justify-content:center; gap:.3em; font-size:clamp(22px,4.4vmin,54px); font-weight:900; color:#2f4a1f; padding:.4vmin 0; border-bottom:2px dashed #f0d9b8; cursor:pointer; font-variant-numeric:tabular-nums; }
.ew-hauswand .z:last-child{ border-bottom:0; }
.ew-hauswand .kopf{ display:flex; justify-content:space-around; font-size:clamp(24px,5vmin,60px); font-weight:900; color:#1d5fa8; background:#eef4fb; padding:.6vmin 0; }
.ew-blitz{ font-size:clamp(60px,15vmin,190px); font-weight:900; color:#2f4a1f; text-align:center; line-height:1.05; white-space:nowrap; font-variant-numeric:tabular-nums; }
.ew-info{ color:#7c8a96; font-weight:800; font-size:clamp(14px,1.9vmin,20px); text-align:center; }
.ew-tab-gross{ display:grid; gap:2px; background:#c9d6e3; border:3px solid #2f4a1f; border-radius:12px; overflow:hidden; }
.ew-tab-gross > div{ background:white; display:flex; align-items:center; justify-content:center; font-weight:800; color:#2f4a1f; cursor:pointer; font-variant-numeric:tabular-nums; }
.ew-tab-gross > div.kopf{ background:#2f4a1f; color:#ffd77a; font-weight:900; cursor:default; }
.ew-tab-gross > div.ecke{ background:#d9a23f; cursor:default; }
.ew-tab-gross > div.wahl{ background:#d9a23f; box-shadow:inset 0 0 0 3px #2f4a1f; }
.ew-tab-gross > div.zu{ color:transparent; }
.ew-tab-gross > div.zu::after{ content:"?"; color:#c9d6e3; position:absolute; }
.ew-tab-gross > div{ position:relative; }
.ew-finger{ display:flex; align-items:flex-end; gap:min(1vmin,8px); }
.ew-finger span{ width:min(4.2vmin,34px); background:#f5c9a3; border:2px solid #c98b5e; border-radius:999px 999px 10px 10px; display:flex; align-items:flex-start; justify-content:center; font-weight:900; font-size:clamp(12px,1.8vmin,18px); color:#7a4b2a; padding-top:4px; }
.ew-finger span.weg{ background:#d7dee5; border-color:#9aa8b4; color:#5b6f84; }
.ew-finger .luecke{ width:min(3vmin,24px); border:0; background:none; }
.ew-b{ color:#1d5fa8; } .ew-o{ color:#d9822b; }
.ew-gruppen{ display:flex; flex-wrap:wrap; justify-content:center; align-items:flex-start; gap:1.4vmin 2.2vmin; max-width:100%; }
.ew-gruppe{ display:flex; flex-direction:column; align-items:center; gap:.5vmin; width:clamp(86px,min(14vw,22vmin),200px); }
.ew-gruppen.viele{ gap:1vmin 1.4vmin; }
.ew-gruppen.viele .ew-gruppe{ width:clamp(72px,min(10vw,15vmin),150px); }
.ew-gruppe svg{ width:100%; height:auto; display:block; }
.ew-badge{ font-weight:900; border-radius:999px; padding:.05em .7em; font-size:clamp(15px,2.4vmin,28px); line-height:1.3; }
.ew-badge.b{ background:#1d5fa8; color:white; } .ew-badge.o{ background:#f3a93c; color:#3b2a10; }
.ew-summe{ font-weight:900; color:#7c8a96; font-size:clamp(14px,2.2vmin,26px); font-variant-numeric:tabular-nums; }
.ew-gruppe .leer{ visibility:hidden; }
.ew-strahl{ width:100%; max-width:1100px; height:auto; }
.ew-strahl text{ text-anchor:middle; font-family:"Nunito",sans-serif; font-weight:900; }
.ew-strahl .zl{ font-size:30px; fill:#2f4a1f; } .ew-strahl .zl.rot{ fill:#d1342b; }
.ew-strahl .zk{ font-size:20px; fill:#5b6f84; } .ew-strahl .zp{ font-size:22px; }
.ew-feld .zr{ position:relative; }
.ew-feld .zs{ position:absolute; left:100%; top:50%; transform:translateY(-50%); margin-left:.6em; font-weight:900; color:#d9822b; font-size:clamp(13px,1.9vmin,22px); white-space:nowrap; font-style:normal; }
.ew-feld i.weg{ background:transparent; box-shadow:inset 0 0 0 2px #e2574c; opacity:.55; }
.ew-nachbar{ display:flex; flex-direction:column; align-items:center; gap:.8vmin; background:#f6f8fa; border-radius:16px; padding:1.2vmin; }
.ew-vorrat{ display:flex; flex-direction:column; align-items:center; gap:.4vmin; width:100%; }
.ew-vorrat svg{ height:auto; max-height:19vh; }
.ew-vorrat-text{ font-weight:800; color:#7c8a96; font-size:clamp(14px,2vmin,22px); }
.ew-vorrat-text b{ color:#2f4a1f; }
.ew-oben-zwei{ display:flex; gap:1.4vmin; justify-content:center; align-items:stretch; flex-wrap:wrap; width:100%; }
.ew-restkiste{ display:flex; flex-direction:column; align-items:center; gap:.4vmin; background:#fdecea; border:3px dashed #e8a29c; border-radius:18px; padding:1vmin 1.4vmin; min-width:min(40%,220px); touch-action:none; transition:background .15s, box-shadow .15s; }
.ew-restkiste-titel{ font-weight:900; color:#d1342b; font-size:clamp(14px,2vmin,20px); text-transform:uppercase; letter-spacing:.06em; }
.ew-restkiste .ew-vorrat-text{ text-align:center; }
.ew-eigen{ background:#f6f8fa; border-radius:14px; padding:8px 10px; display:flex; flex-direction:column; gap:6px; }
.ew-eigen-titel{ font-size:13px; font-weight:900; letter-spacing:.06em; text-transform:uppercase; color:#8a7a60; }
.ew-eigen-zeile{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.ew-eigen-zeile input{ width:3.2em; font:900 24px "Nunito",sans-serif; text-align:center; border:2px solid #c9d6e3; border-radius:12px; padding:6px 4px; color:#2f4a1f; background:white; min-height:44px; box-sizing:border-box; }
.ew-eigen-zeile input:focus{ outline:none; border-color:#2f4a1f; }
.ew-eigen-zeile b{ font-size:26px; color:#2f4a1f; }
.ew-eigen-fehler{ color:#d1342b; font-weight:800; font-size:15px; line-height:1.35; }
.ew-warum{ background:#fdecea; border-left:6px solid #d1342b; border-radius:12px; padding:1vmin 1.6vmin; font-size:clamp(16px,2.4vmin,28px); font-weight:700; color:#1f2d36; line-height:1.4; max-width:760px; }
.ew-warum b{ color:#d1342b; } .ew-warum.ok{ background:#e8f5ec; border-left-color:#2e8b57; } .ew-warum.ok b{ color:#2e8b57; }
.ew-buehne-unten{ display:flex; flex-direction:column; gap:1vmin; width:100%; max-width:620px; }
.ew-ziehbar{ cursor:grab; touch-action:none; }
.ew-vorrat2{ display:flex; flex-direction:column; align-items:center; gap:.5vmin; background:#fff8e8; border:3px dashed #e6dccb; border-radius:18px; padding:1vmin 1.4vmin; max-width:min(100%,680px); touch-action:none; transition:background .15s, box-shadow .15s; }
.ew-vorrat-items{ display:flex; flex-wrap:wrap; justify-content:center; gap:.2vmin .4vmin; min-height:clamp(34px,5.4vmin,52px); align-items:center; }
.ew-ding svg{ width:clamp(34px,5.4vmin,52px); height:auto; display:block; }
.ew-vorrat-leer{ color:#b8a98d; font-weight:800; }
.ew-zielgruppe{ border-radius:18px; padding:.4vmin; transition:background .15s, box-shadow .15s; }
.ziel-an{ background:#e8f5ec !important; box-shadow:0 0 0 4px #2e8b57; }
.ew-zielgruppe.zuviel .ew-badge.o{ background:#d1342b; color:white; }
.ew-zielgruppe.voll .ew-badge.o{ background:#2e8b57; color:white; }
.ew-geist{ position:fixed; width:64px; height:64px; margin:-32px 0 0 -32px; pointer-events:none; z-index:100; filter:drop-shadow(0 8px 12px rgba(0,0,0,.25)); }
.ew-geist svg{ width:100%; height:100%; }
.ew-k:disabled{ opacity:.45; cursor:default; }
.ew-strahl.eng .zl{ font-size:24px; } .ew-strahl.eng .zk{ font-size:15px; } .ew-strahl.eng .zp{ font-size:19px; }
.ew-eingabe{ display:flex; flex-direction:column; align-items:center; gap:1.2vmin; width:100%; max-width:420px; }
.ew-anzeige{ min-width:3.2em; min-height:1.25em; padding:.05em .4em; border-radius:18px; background:#f6f8fa; border:3px solid #c9d6e3; font-size:clamp(42px,9vmin,96px); font-weight:900; color:#2f4a1f; text-align:center; font-variant-numeric:tabular-nums; line-height:1.2; }
.ew-anzeige.ok{ border-color:#2e8b57; background:#e8f5ec; color:#2e8b57; } .ew-anzeige.falsch{ border-color:#d1342b; background:#fdecea; color:#d1342b; }
.ew-tasten{ display:grid; grid-template-columns:repeat(3,1fr); gap:8px; width:100%; }
.ew-tasten button{ font:900 clamp(22px,3.6vmin,34px) "Nunito",sans-serif; border:0; border-radius:16px; background:#f1ece2; color:#2f4a1f; min-height:clamp(52px,7.5vmin,74px); cursor:pointer; touch-action:manipulation; }
.ew-tasten button.ok{ background:#2e8b57; color:white; } .ew-tasten button.weg{ background:#e6dccb; }
.ew-rueck{ font-weight:900; font-size:clamp(17px,2.6vmin,28px); text-align:center; min-height:1.4em; }
.ew-rueck.ok{ color:#2e8b57; } .ew-rueck.falsch{ color:#d1342b; }
@media (max-width:900px), (orientation:portrait){
  .ew-tricks{ display:flex; overflow-x:auto; gap:8px; padding-bottom:4px; scrollbar-width:none; }
  .ew-trick{ flex:none; min-width:128px; }
  .ew-leiste{ padding:6px 10px 4px; }
  .ew-haupt{ padding:0 8px 10px; gap:10px; }
  .ew-buehne, .ew-panel{ border-radius:18px; padding:14px 12px; }
  .ew-blitz{ font-size:clamp(48px,15vw,110px); }
  #ew{ overflow-y:auto; -webkit-overflow-scrolling:touch; }
  .ew-haupt{ flex-direction:column; flex:none; }
  .ew-panel{ max-width:none; min-width:0; }
  .ew-buehne{ min-height:44vh; }
}
`;

// Tabelle vorn (auch für höhere Klassen); die Bild-Einstiege für die Grundschule hinten
const TABS = [["tabelle", "📋 1 × 1-Tabelle"], ["verstehen", "🔵 Punktefeld"], ["springen", "🐸 Reihen springen"], ["reihe", "⭐ Kernaufgaben & Nachbarn"], ["tricks", "💡 Tricks"], ["geteilt", "➗ Geteilt im Punktefeld"], ["familie", "🏠 Aufgabenfamilie"], ["ueben", "⚡ Üben"], ["gross", "🔢 Das große 1 × 1"], ["einstieg", "🍎 Was ist mal? · GS"], ["teilen", "🍪 Was ist geteilt? · GS"]];
const KERN = [1, 2, 5, 10];
const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const zufall = l => l[Math.floor(Math.random() * l.length)];
let el, S = { tab: "tabelle", zz: null, tl: { modus: "ver", sz: "teller", n: 12, g: 3, rest: false, selbst: true }, ein: { modus: "bild", sz: "teller", a: 3, b: 4, mengen: null, selbst: true }, sp: { n: 4, k: 0, offen: 0, hopp: false }, zeigK: null, a: 3, b: 4, schritt: 0, reihe: 6, trick: "x9", bsp: null, gt: { n: 24, g: 6, art: "auf", rest: false }, fam: null, ue: { art: "mal", reihen: [2, 3, 4, 5, 6, 7, 8, 9], aufgabe: null, zeigen: false, punkte: { k: 0, e: 0 }, n: 0 }, gr: { wahl: null, verdeckt: false, schritt: 0 } };

function aufbauen(){
    if (el) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement("div"); el.id = "ew";
    el.innerHTML = `<div class="ew-leiste">
            <button class="tb-k rund" data-x="zu" title="Zurück zur Übersicht"><i class="fa-solid fa-arrow-left"></i></button>
            <span class="ew-titel">Einmaleins</span>
            <span class="ew-punkte" id="ewPunkte"><span><i id="ewNa">Klasse</i> <b id="ewPk">0</b></span><span><i id="ewNb">🦉 Ella</i> <b id="ewPe">0</b></span></span>
            <span class="tb-luft"></span>
            ${window.LT_SILBEN ? `<button class="tb-k" data-x="silben" title="Silbenfarben (Lesehilfe) ein/aus" style="font-weight:900"><span style="color:#1d5fa8">Sil</span><span style="color:#d1342b">ben</span></button>` : ""}
            <button class="tb-k rund" data-x="voll" title="Vollbild"><i class="fa-solid fa-expand"></i></button>
        </div>
        <div class="ew-tabs">${TABS.map(([k, n]) => `<button class="ew-tab" data-tab="${k}">${n}</button>`).join("")}</div>
        <div class="ew-haupt"><div class="ew-buehne" id="ewB"></div><div class="ew-panel" id="ewP"></div></div>`;
    document.body.appendChild(el);
    el.addEventListener("click", klick);
    el.addEventListener("pointerdown", zzRunter);
    el.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-eig]")){ e.preventDefault(); const k = el.querySelector("[data-eigen]"); if (k) k.click(); } });
    document.addEventListener("keydown", e => {
        if (!el.classList.contains("an") || S.tab !== "ueben" || !S.ue.allein || e.ctrlKey || e.metaKey || e.altKey) return;
        const t = /^\d$/.test(e.key) ? e.key : e.key === "Enter" ? "ok" : e.key === "Backspace" ? "weg" : (e.key === "r" || e.key === "R") ? "R" : null;
        if (t){ e.preventDefault(); ueTaste(t); }
    });
    // Neu zeichnen nur, wenn sich die Breite ändert – die Handy-Tastatur ändert nur die Höhe (sonst verliert das Eingabefeld den Fokus)
    let breiteVorher = window.innerWidth;
    window.addEventListener("resize", () => {
        if (!el.classList.contains("an")) return;
        if (window.innerWidth === breiteVorher || (document.activeElement && document.activeElement.matches && document.activeElement.matches("#ew input"))) return;
        breiteVorher = window.innerWidth; zeichnen();
    });
}

/* ---------- Bausteine ---------- */
// Punktefeld: a Reihen mit je b Punkten; farbe(i, j) → Klasse
function feld(a, b, farbe, maxPx, maxBreite, zeilenText){
    const B = el.querySelector("#ewB"), breite = maxBreite || Math.min(B.clientWidth || 600, 900) * (zeilenText ? 0.72 : 0.9), hoehe = (B.clientHeight || 400) * (maxPx || 0.62);
    const gr = Math.max(7, Math.min(40, Math.floor(Math.min(breite / (b * 1.35 + (b > 5 ? 1 : 0)), hoehe / (a * 1.35 + (a > 5 ? 1 : 0))))));
    const gap = Math.max(3, Math.round(gr * .3)), luecke = Math.round(gr * .8);
    let h = `<div class="ew-feld" style="gap:${gap}px">`;
    for (let i = 0; i < a; i++){
        if (i === 5) h += `<div style="height:${luecke - gap}px"></div>`;
        h += `<div class="zr" style="gap:${gap}px">`;
        for (let j = 0; j < b; j++) h += (j === 5 ? `<span style="width:${luecke - gap}px;flex:none"></span>` : "") + `<i class="${farbe ? farbe(i, j) : ""}" style="width:${gr}px;height:${gr}px"></i>`;
        h += (zeilenText ? `<em class="zs">${zeilenText(i)}</em>` : "") + `</div>`;
    }
    return h + `</div>`;
}
// Schritte zum Aufdecken
function schritte(liste){
    return `<div class="ew-schritte">${liste.map((s, i) => `<div class="ew-schritt ${i < S.schritt ? "" : "zu"}" data-schritt="${i}"><span class="nr">${i + 1}</span><div class="inhalt">${s}</div></div>`).join("")}</div>
        <div class="ew-knoepfe"><button class="ew-k blau" data-x="weiter">Weiter ▶</button><button class="ew-k" data-x="alle">Alles zeigen</button><button class="ew-k" data-x="zurueck">↺ von vorn</button><button class="ew-k gold" data-x="neu">🎲 Neue Aufgabe</button></div>`;
}
// Eigene Aufgabe eintippen (z. B. 17 : 3) – Grenzen prüft eigenSetzen()
function eigenForm(id, a, zeichen, b){
    if (S.eigFehler && S.eigEingabe){ [a, b] = S.eigEingabe; }
    return `<div class="ew-eigen"><span class="ew-eigen-titel">✏️ Eigene Aufgabe</span><div class="ew-eigen-zeile">
        <input data-eig="1" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" value="${a}" aria-label="erste Zahl">
        <b>${zeichen}</b>
        <input data-eig="2" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" value="${b}" aria-label="zweite Zahl">
        <button class="ew-k blau" data-eigen="${id}">Los ▶</button></div>
        ${S.eigFehler ? `<div class="ew-eigen-fehler">${S.eigFehler}</div>` : ""}</div>`;
}
function eigenSetzen(id, a, b){
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || b < 1) return "Bitte zwei Zahlen eintragen.";
    const t = S.tl;
    if (id === "ver"){
        if (b < 2 || b > 6) return "Verteilen geht hier auf 2 bis 6 Gruppen.";
        const max = Math.min(60, b * 10 + b - 1); if (a > max) return `Bei ${b} Gruppen bitte höchstens ${max}.`;
        t.n = a; t.g = b; t.rest = a % b !== 0;
    } else if (id === "auf"){
        if (b > 10) return "Bitte höchstens 10 in eine Gruppe.";
        const max = Math.min(60, b * 8 + b - 1); if (a > max) return `Mit je ${b} bitte höchstens ${max} – sonst werden es zu viele Gruppen.`;
        t.n = a; t.g = b; t.rest = a % b !== 0;
    } else if (id === "frosch"){
        if (b < 2 || b > 10) return "Sprünge von 2 bis 10.";
        if (a % b) return `${a} : ${b} geht nicht ohne Rest – der Frosch muss genau bei 0 landen. Zum Beispiel ${Math.floor(a / b) * b || b * 2} : ${b}.`;
        if (a / b > 10) return "Bitte höchstens 10 Sprünge.";
        t.n = a; t.g = b;
    } else if (id === "ein"){
        if (a > 6) return "Bitte höchstens 6 Gruppen – sonst wird das Bild zu voll.";
        if (b > 10) return "Bitte höchstens 10 in jeder Gruppe.";
        S.ein.a = a; S.ein.b = b;
    } else if (id === "verst"){
        if (a > 10 || b > 10) return "Bitte Zahlen von 1 bis 10.";
        S.a = a; S.b = b;
    } else if (id === "gt"){
        if (b < 2 || b > 10) return "Bitte durch 2 bis 10.";
        if (a > 100) return "Bitte höchstens 100.";
        S.gt.n = a; S.gt.g = b; S.gt.rest = a % b !== 0;
    } else if (id === "fam"){
        if (a > 10 || b > 10) return "Bitte Zahlen von 1 bis 10.";
        S.fam = { a, b };
    }
    S.zz = null; S.schritt = 0;
    return null;
}
function stepper(name, wert, min, max, key){
    return `<span class="ew-st">${name}<button data-st="${key}" data-d="-1">−</button><b>${wert}</b><button data-st="${key}" data-d="1">+</button></span>`;
}
const erg = (x, offen) => offen ? `<span class="ew-rot">${x}</span>` : `<span class="ew-zu" data-x="weiter">${x}</span>`;

/* ---------- 1 · Verstehen: Malaufgabe, Plusaufgabe, Tausch, Geteilt ---------- */
function verstehen(B, P){
    const { a, b } = S, s = S.schritt;
    const tausch = s >= 4;
    B.innerHTML = `<div class="ew-mittel">${tausch ? `${B_(b)} Reihen mit je ${O_(a)} Punkten` : `${B_(a)} Reihen mit je ${O_(b)} Punkten`}</div>
        ${tausch ? feld(b, a, (i) => "g" + ((i % 10) + 1)) : feld(a, b, (i) => s >= 1 ? "g" + ((i % 10) + 1) : "", null, null, s >= 2 ? (i => (i ? "→ " : "") + (i + 1) * b) : null)}
        <div class="ew-gross">${s >= 3 ? (tausch ? `${B_(b)} · ${O_(a)} = <span class="ew-rot">${a * b}</span>` : `${B_(a)} · ${O_(b)} = <span class="ew-rot">${a * b}</span>`) : s >= 2 ? `${B_(a)} · ${O_(b)} = ?` : "?"}</div>`;
    P.innerHTML = `<div class="ew-h">Aufgabe wählen</div><div class="ew-knoepfe">${stepper("Reihen", a, 1, 10, "a")}${stepper("je", b, 1, 10, "b")}</div>${eigenForm("verst", a, "·", b)}
        <div class="ew-merke"><b>Merke</b>Mal heißt: <b>gleich große Gruppen zusammenzählen</b>. ${B_(a)} · ${O_(b)} bedeutet ${B_(a)}-mal die ${O_(b)}: ${B_(a)} Reihen, in jeder ${O_(b)} Punkte.</div>
        ${schritte([
            `Wie viele Punkte sind es? <small>Zähl nicht einzeln – zähl in Reihen! Jede Reihe hat eine Farbe.</small>`,
            `Reihe für Reihe dazuzählen: <span class="ew-rot">${Array(a).fill(b).join(" + ")} = ${a * b}</span> <small>Rechts am Feld steht, wie viele es nach jeder Reihe sind.</small>`,
            `Als Malaufgabe: <b>${B_(a)} · ${O_(b)}</b> <small>${a}-mal die ${b}</small>`,
            `Ergebnis: <b>${a} · ${b} = <span class="ew-rot">${a * b}</span></b>`,
            `Tauschaufgabe: Dreh das Feld! <b>${b} · ${a} = ${a * b}</b> <small>Gleich viele Punkte – nur anders hingestellt.</small>`,
            `Geteiltaufgaben: <b>${a * b} : ${b} = ${a}</b> und <b>${a * b} : ${a} = ${b}</b> <small>Wie viele Reihen mit je ${b}? – ${a}!</small>`,
        ])}`;
}

/* ---------- 2 · Kernaufgaben & Nachbaraufgaben einer Reihe ---------- */
function herleitung(k, n){
    if (KERN.includes(k)) return { weg: k === 1 ? "einmal" : k === 2 ? "verdoppeln" : k === 5 ? "Hälfte von 10 ·" : "Null anhängen", kern: true };
    const w = {
        3: `2 · ${n} + ${n} = ${2 * n} + ${n}`, 4: `2 · ${n} verdoppeln = ${2 * n} + ${2 * n}`, 6: `5 · ${n} + ${n} = ${5 * n} + ${n}`,
        7: `5 · ${n} + 2 · ${n} = ${5 * n} + ${2 * n}`, 8: `10 · ${n} − 2 · ${n} = ${10 * n} − ${2 * n}`, 9: `10 · ${n} − ${n} = ${10 * n} − ${n}`,
    }[k];
    return { weg: w, kern: false };
}
function reihe(B, P){
    const n = S.reihe; S.offen = S.offen || new Set();
    B.innerHTML = `<div class="ew-mittel">Die ${n}er-Reihe</div><div class="ew-liste">${[...Array(10).keys()].map(i => {
        const k = i + 1, h = herleitung(k, n), offen = S.offen.has(k) || (S.kernOffen && h.kern);
        return `<div class="${h.kern ? "kern" : ""}" data-zeile="${k}"><span>${h.kern ? "⭐" : "　"} ${k} · ${n}</span><span class="weg">${offen && S.wegeZeigen ? esc(h.weg) : ""}</span><span class="erg">${offen ? k * n : `<span class="ew-zu">${k * n}</span>`}</span></div>`;
    }).join("")}</div>`;
    P.innerHTML = `<div class="ew-h">Reihe</div><div class="ew-chips">${[...Array(10).keys()].map(i => `<button class="ew-chip ${S.reihe === i + 1 ? "an" : ""}" data-reihe="${i + 1}">${i + 1}</button>`).join("")}</div>
        <div id="ewNachbar"></div>
        <div class="ew-merke"><b>Kernaufgaben ⭐</b>1 ·, 2 ·, 5 · und 10 · sind leicht: <b>einmal</b>, <b>verdoppeln</b>, <b>Hälfte von 10 ·</b>, <b>Null anhängen</b>. Alle anderen Aufgaben sind ihre <b>Nachbarn</b>.</div>
        <div class="ew-merke" style="background:#eef4fb;border-left-color:#557428"><b style="color:#557428">Nachbaraufgaben</b>3 · = 2 · + einmal · 4 · = 2 · verdoppeln · 6 · = 5 · + einmal · 7 · = 5 · + 2 · · 8 · = 10 · − 2 · · 9 · = 10 · − einmal</div>
        <div class="ew-knoepfe"><button class="ew-k blau" data-x="kern">⭐ Kernaufgaben zeigen</button><button class="ew-k" data-x="wege">${S.wegeZeigen ? "Rechenwege aus" : "Rechenwege an"}</button><button class="ew-k" data-x="reiheAlle">Alles zeigen</button><button class="ew-k" data-x="reiheZu">Verdecken</button></div>
        <div class="ew-info" style="text-align:left">Tippe auf eine Zeile: Die Klasse sagt zuerst, wie man von der Kernaufgabe aus rechnet – dann aufdecken. Oben im Punktefeld sieht man, warum es stimmt.</div>`;
    if (S.zeigK && S.offen.has(S.zeigK)) P.querySelector("#ewNachbar").innerHTML = nachbarBild(S.zeigK, n);
}

/* ---------- 3 · Tricks ---------- */
const TRICKS = {
    x2: ["· 2", "verdoppeln", () => { const n = z(3, 10); return { aufgabe: `2 · ${n}`, s: [`2 · ${n} heißt: <b>${n} verdoppeln</b>`, `${n} + ${n} = <span class="ew-rot">${2 * n}</span>`], merke: "Mal 2 ist dasselbe wie verdoppeln." }; }],
    x4: ["· 4", "zweimal verdoppeln", () => { const n = z(3, 10); return { aufgabe: `4 · ${n}`, s: [`Erst verdoppeln: ${n} + ${n} = ${2 * n}`, `Noch einmal verdoppeln: ${2 * n} + ${2 * n} = <span class="ew-rot">${4 * n}</span>`], merke: "Mal 4 = verdoppeln und noch einmal verdoppeln." }; }],
    x8: ["· 8", "dreimal verdoppeln", () => { const n = z(3, 9); return { aufgabe: `8 · ${n}`, s: [`verdoppeln: ${2 * n}`, `verdoppeln: ${4 * n}`, `verdoppeln: <span class="ew-rot">${8 * n}</span>`, `oder: 10 · ${n} − 2 · ${n} = ${10 * n} − ${2 * n} = ${8 * n}`], merke: "Mal 8 = dreimal verdoppeln – oder 10 · minus 2 ·." }; }],
    x5: ["· 5", "Hälfte von · 10", () => { const n = z(3, 10); return { aufgabe: `5 · ${n}`, s: [`Erst 10 · ${n} = ${10 * n}`, `Davon die Hälfte: ${10 * n} : 2 = <span class="ew-rot">${5 * n}</span>`], merke: "Mal 5 ist die Hälfte von mal 10." }; }],
    x10: ["· 10", "Null anhängen", () => { const n = z(2, 10); return { aufgabe: `10 · ${n}`, s: [`Eine Null an die ${n} hängen: <span class="ew-rot">${10 * n}</span>`], merke: "Mal 10: Die Zahl rutscht eine Stelle nach links – hinten kommt eine Null." }; }],
    x9: ["· 9", "10 · minus einmal", () => { const n = z(3, 9); return { aufgabe: `9 · ${n}`, s: [`Erst 10 · ${n} = ${10 * n}`, `Einmal ${n} weg: ${10 * n} − ${n} = <span class="ew-rot">${9 * n}</span>`, `Probe: Quersumme ist immer 9 → ${String(9 * n).split("").join(" + ")} = 9`], merke: "Mal 9 = mal 10 und einmal wieder weg." }; }],
    finger: ["Finger-Trick", "die 9er-Reihe mit Händen", () => { const n = z(2, 9); return { aufgabe: `9 · ${n}`, finger: n, s: [`Beide Hände hinlegen. Den <b>${n}. Finger</b> von links umknicken.`, `Finger <b>links</b> davon = Zehner: <b>${n - 1}</b>`, `Finger <b>rechts</b> davon = Einer: <b>${10 - n}</b>`, `9 · ${n} = <span class="ew-rot">${9 * n}</span>`], merke: "Funktioniert für 9 · 1 bis 9 · 10." }; }],
    x6: ["· 6", "5 · plus einmal", () => { const n = z(3, 9); return { aufgabe: `6 · ${n}`, s: [`Erst 5 · ${n} = ${5 * n}`, `Einmal ${n} dazu: ${5 * n} + ${n} = <span class="ew-rot">${6 * n}</span>`], merke: "Mal 6 = mal 5 und einmal dazu. Tipp: 6 mal eine gerade Zahl endet auf dieselbe Ziffer (6 · 4 = 24)." }; }],
    x7: ["· 7", "5 · plus 2 ·", () => { const n = z(3, 9); return { aufgabe: `7 · ${n}`, s: [`5 · ${n} = ${5 * n}`, `2 · ${n} = ${2 * n}`, `Zusammen: ${5 * n} + ${2 * n} = <span class="ew-rot">${7 * n}</span>`], merke: "Mal 7 = mal 5 plus mal 2." }; }],
    x3: ["· 3", "2 · plus einmal", () => { const n = z(3, 10); return { aufgabe: `3 · ${n}`, s: [`2 · ${n} = ${2 * n}`, `Einmal dazu: ${2 * n} + ${n} = <span class="ew-rot">${3 * n}</span>`], merke: "Mal 3 = verdoppeln und einmal dazu." }; }],
    tausch: ["Tauschen", "spart die Hälfte", () => { let a = z(6, 9), b = z(2, 5); if (Math.random() < .5) b = 5; return { aufgabe: `${a} · ${b}`, s: [`Schwer? Tausch die Zahlen!`, `${b} · ${a} – das ist ${KERN.includes(b) ? "eine Kernaufgabe ⭐" : "leichter"}`, `${b} · ${a} = <span class="ew-rot">${a * b}</span> – also auch ${a} · ${b} = ${a * b}`], merke: "Beim Malnehmen darf man tauschen: 7 · 5 = 5 · 7. So muss man nur noch halb so viele Aufgaben lernen." }; }],
    quadrat: ["Quadratzahlen", "gleiche Zahlen", () => { const n = z(2, 10); return { aufgabe: `${n} · ${n}`, quadrat: n, s: [`Gleiche Zahlen mal sich selbst: Das Punktefeld ist ein <b>Quadrat</b>.`, `${n} · ${n} = <span class="ew-rot">${n * n}</span>`, `Alle Quadratzahlen: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100`], merke: "Quadratzahlen lohnt es sich auswendig zu lernen – sie helfen bei den Nachbarn: 7 · 8 = 7 · 7 + 7 = 56." }; }],
    geteilt: ["Geteilt", "Umkehraufgabe denken", () => { const a = z(3, 9), b = z(3, 9); return { aufgabe: `${a * b} : ${b}`, s: [`Frag dich: <b>Was mal ${b} ergibt ${a * b}?</b>`, `? · ${b} = ${a * b}`, `${a} · ${b} = ${a * b}, also ${a * b} : ${b} = <span class="ew-rot">${a}</span>`], merke: "Geteilt rechnet man mit der Malaufgabe rückwärts." }; }],
    halb: [": 2, : 5, : 10", "halbieren & Null weg", () => { const art = zufall(["2", "5", "10"]), n = z(2, 10), x = n * +art; return { aufgabe: `${x} : ${art}`, s: art === "2" ? [`Durch 2 heißt <b>halbieren</b>.`, `Die Hälfte von ${x} ist <span class="ew-rot">${n}</span>`] : art === "10" ? [`Durch 10: <b>die Null weglassen</b>.`, `${x} : 10 = <span class="ew-rot">${n}</span>`] : [`Durch 5: erst durch 10, dann verdoppeln.`, `${x} : 10 = ${x / 10}`, `${x / 10} · 2 = <span class="ew-rot">${n}</span>`], merke: ": 2 = halbieren · : 10 = Null weg · : 5 = durch 10 und verdoppeln." }; }],
    rest: ["Teilen mit Rest", "was übrig bleibt", () => { const b = z(3, 9), a = z(2, 9), r = z(1, b - 1), x = a * b + r; return { aufgabe: `${x} : ${b}`, rest: [x, b], s: [`Welche Zahl der ${b}er-Reihe ist knapp unter ${x}? → <b>${a * b}</b>`, `${a * b} = ${a} · ${b}, also passt die ${b} <b>${a}-mal</b>`, `Übrig: ${x} − ${a * b} = <b>${r}</b>`, `${x} : ${b} = <span class="ew-rot">${a} Rest ${r}</span>`], merke: "Der Rest muss immer kleiner sein als die Zahl, durch die man teilt." }; }],
};
function fingerBild(n){
    let h = `<div class="ew-finger">`;
    for (let i = 1; i <= 10; i++){ if (i === 6) h += `<span class="luecke"></span>`; const weg = S.schritt >= 1 && i === n; h += `<span class="${weg ? "weg" : ""}" style="height:${weg ? 6 : [12, 15, 17, 16, 10, 10, 16, 17, 15, 12][i - 1]}vmin">${i}</span>`; }
    return h + `</div>${S.schritt >= 2 ? `<div class="ew-mittel">${n - 1} Finger links · ${10 - n} Finger rechts → <span class="ew-rot">${9 * n}</span></div>` : ""}`;
}
function tricks(B, P){
    if (!S.bsp || S.bsp.key !== S.trick) S.bsp = Object.assign({ key: S.trick }, TRICKS[S.trick][2]());
    const x = S.bsp;
    let bild = "";
    if (x.finger) bild = fingerBild(x.finger);
    else if (x.quadrat) bild = feld(x.quadrat, x.quadrat, () => "g2");
    else if (x.rest) bild = restBild(x.rest[0], x.rest[1], S.schritt >= 2);
    const fertig = S.schritt >= x.s.findIndex(t => t.includes("ew-rot")) + 1;
    B.innerHTML = `<div class="ew-gross">${x.aufgabe} = ${fertig ? `<span class="ew-rot">${rechne(x)}</span>` : "?"}</div>${bild}`;
    P.innerHTML = `<div class="ew-tricks">${Object.entries(TRICKS).map(([k, t]) => `<button class="ew-trick ${k === S.trick ? "an" : ""}" data-trick="${k}"><b>${t[0]}</b><small>${t[1]}</small></button>`).join("")}</div>
        <div class="ew-merke"><b>Trick</b>${x.merke}</div>${schritte(x.s)}`;
}
function rechne(x){
    if (x.rest){ const [n, b] = x.rest; return `${Math.floor(n / b)} Rest ${n % b}`; }
    const m = /^(\d+) ([·:]) (\d+)$/.exec(x.aufgabe); if (!m) return "";
    return m[2] === "·" ? +m[1] * +m[3] : +m[1] / +m[3];
}
function restBild(n, b, gruppiert){
    const voll = Math.floor(n / b), reihen = voll + (n % b ? 1 : 0);
    return feld(reihen, b, (i, j) => i * b + j >= n ? "unsichtbar" : !gruppiert ? "g1" : i < voll ? "g" + ((i % 10) + 1) : "rest").replace(/<i class="unsichtbar"/g, '<i style="visibility:hidden"');
}

/* ---------- 4 · Geteilt: aufteilen und verteilen ---------- */
function geteilt(B, P){
    const { n, g, art, rest } = S.gt, voll = Math.floor(n / g), r = n % g, s = S.schritt;
    const auf = art === "auf";
    // aufteilen: Gruppen à g → Anzahl Gruppen; verteilen: auf g Kinder → wie viele pro Kind
    const zeilen = auf ? voll + (r ? 1 : 0) : g, spalten = auf ? g : voll + (r ? 1 : 0);
    let bild;
    if (auf) bild = feld(zeilen, spalten, (i, j) => i * g + j >= n ? "unsichtbar" : s >= 1 ? (i < voll ? "g" + ((i % 10) + 1) : "rest") : "g1");
    else bild = feld(zeilen, spalten, (i, j) => { const nr = j * g + i; return nr >= n ? "unsichtbar" : s >= 1 ? (j < voll ? "g" + ((i % 10) + 1) : "rest") : "g1"; });
    bild = bild.replace(/<i class="unsichtbar"/g, '<i style="visibility:hidden"');
    const ergebnis = r ? `${voll} Rest ${r}` : `${voll}`;
    B.innerHTML = `<div class="ew-mittel">${n} Punkte ${auf ? `– immer <b>${g}</b> in eine Gruppe` : `– gerecht auf <b>${g}</b> Kinder verteilt`}</div>${bild}
        <div class="ew-gross">${n} : ${auf ? O_(g) : B_(g)} = ${s >= 2 ? (auf ? B_(voll) : O_(voll)) + (r ? ` <span class="ew-rot">Rest ${r}</span>` : "") : "?"}</div>`;
    P.innerHTML = `<div class="ew-h">Art</div><div class="ew-chips"><button class="ew-chip ${auf ? "an" : ""}" data-gtart="auf">Aufteilen</button><button class="ew-chip ${!auf ? "an" : ""}" data-gtart="ver">Verteilen</button><button class="ew-chip ${rest ? "an" : ""}" data-gtrest="1">mit Rest</button></div>
        <div class="ew-knoepfe">${stepper("Punkte", n, 2, 100, "n")}${stepper("durch", g, 2, 10, "g")}</div>${eigenForm("gt", n, ":", g)}
        <div class="ew-merke"><b>Merke</b>${auf ? `<b>Aufteilen:</b> Wie oft passt die ${g} in die ${n}? Man bildet Gruppen mit je ${g}.` : `<b>Verteilen:</b> ${n} Dinge gerecht auf ${g} Kinder – jedes bekommt gleich viel.`} Beide Male rechnet man <b>${n} : ${g}</b>.</div>
        ${schritte([
            auf ? `Kreise immer <b>${g}</b> Punkte ein. <small>Jede Farbe ist eine Gruppe.</small>` : `Verteile reihum: jedes Kind bekommt einen, dann noch einen … <small>Jede Farbe ist ein Kind.</small>`,
            auf ? `Zähle die Gruppen: <b>${voll}</b>${r ? ` – und <b>${r}</b> bleiben übrig (grau).` : "."}` : `Jedes Kind bekommt <b>${voll}</b>${r ? ` – <b>${r}</b> bleiben übrig (grau).` : "."}`,
            `${n} : ${g} = <span class="ew-rot">${ergebnis}</span>`,
            `Probe mit der Malaufgabe: <b>${voll} · ${g}${r ? ` + ${r}` : ""} = ${n}</b> ✓`,
        ])}`;
}
function geteiltNeu(){
    const g = z(2, 9), a = z(2, 9), r = S.gt.rest ? z(1, g - 1) : 0;
    S.gt.g = g; S.gt.n = a * g + r;
}

/* ---------- 5 · Aufgabenfamilie (Rechenhaus) ---------- */
function familie(B, P){
    if (!S.fam) famNeu();
    const { a, b } = S.fam, c = a * b, s = S.schritt;
    const zeile = (t, x, i) => `<div class="z" data-x="weiter">${t} = ${s > i ? `<span class="ew-rot">${x}</span>` : `<span class="ew-zu">${x}</span>`}</div>`;
    B.innerHTML = `<div class="ew-haus"><div class="ew-dach"><span>${c}</span></div><div class="ew-hauswand"><div class="kopf"><span>${a}</span><span>${b}</span></div>
        ${zeile(`${a} · ${b}`, c, 0)}${zeile(`${b} · ${a}`, c, 1)}${zeile(`${c} : ${a}`, b, 2)}${zeile(`${c} : ${b}`, a, 3)}</div></div>`;
    P.innerHTML = `<div class="ew-merke"><b>Aufgabenfamilie</b>Drei Zahlen – vier Aufgaben: zwei Malaufgaben (Tauschaufgaben) und zwei Geteiltaufgaben (Umkehraufgaben). Wer eine kennt, kennt alle vier!</div>
        <div class="ew-knoepfe">${stepper("Zahl 1", a, 1, 10, "fa")}${stepper("Zahl 2", b, 1, 10, "fb")}</div>${eigenForm("fam", a, "·", b)}
        <div class="ew-info" style="text-align:left">Die Klasse nennt die Aufgaben – tippe auf eine Zeile im Haus, um aufzudecken.</div>
        <div class="ew-knoepfe"><button class="ew-k blau" data-x="weiter">Weiter ▶</button><button class="ew-k" data-x="alle">Alles zeigen</button><button class="ew-k gold" data-x="neu">🎲 Neues Haus</button></div>
        <div class="ew-merke" style="background:#eef4fb;border-left-color:#557428"><b style="color:#557428">Knobelaufgabe</b>Nur das Dach steht da: <b>${c}</b>. Welche Zahlen können unten stehen?
            <details style="margin-top:6px"><summary style="cursor:pointer;color:#557428">Lösung</summary>${teiler(c).map(([x, y]) => `${x} · ${y}`).join(" · ") || "–"}</details></div>`;
}
function teiler(c){ const l = []; for (let x = 1; x <= 10; x++) if (c % x === 0 && c / x <= 10 && x <= c / x) l.push([x, c / x]); return l; }
function famNeu(){ S.fam = { a: z(2, 9), b: z(2, 9) }; S.schritt = 0; }

/* ---------- 6 · Üben: Klasse gegen Ella ---------- */
const UE_ARTEN = [["mal", "Mal"], ["geteilt", "Geteilt"], ["luecke", "Lücken  ? · 4 = 28"], ["gemischt", "Gemischt"], ["rest", "Mit Rest"], ["gross", "Großes 1 × 1"]];
function ueAufgabe(){
    const u = S.ue, r = zufall(u.reihen.length ? u.reihen : [2, 3, 4, 5, 6, 7, 8, 9]), k = z(1, 10);
    let art = u.art === "gemischt" ? zufall(["mal", "geteilt", "luecke"]) : u.art;
    if (art === "mal") return Math.random() < .5 ? { t: `${k} · ${r}`, e: k * r } : { t: `${r} · ${k}`, e: k * r };
    if (art === "geteilt") return { t: `${k * r} : ${r}`, e: k };
    if (art === "luecke") return Math.random() < .5 ? { t: `<span class="ew-rot">?</span> · ${r} = ${k * r}`, e: k, luecke: true } : { t: `${k * r} : <span class="ew-rot">?</span> = ${k}`, e: r, luecke: true };
    if (art === "rest"){ const g = Math.max(2, r), a = z(2, 9), x = a * g + z(1, g - 1); return { t: `${x} : ${g}`, e: `${a} R ${x - a * g}` }; }
    const a = z(11, 19), b = z(2, 9); return { t: `${a} · ${b}`, e: a * b, gross: [a, b] };
}
/* Allein üben (z. B. zuhause am Handy): Antwort über Zahlentasten eingeben */
const normErg = x => String(x).replace(/\s+/g, "").toUpperCase();
let ueTimer = null;
function ueNaechste(){ const u = S.ue; let n; do n = ueAufgabe(); while (u.aufgabe && n.t === u.aufgabe.t); u.aufgabe = n; u.zeigen = false; u.eingabe = ""; u.status = null; u.versuch = 0; u.n++; }
function ueTaste(t){
    const u = S.ue; if (!u.allein || !u.aufgabe) return;
    if (u.status === "ok") return;
    if (u.status === "loesung"){ if (t === "ok") { ueNaechste(); zeichnen(); } return; }
    if (u.status === "falsch"){ u.status = null; u.eingabe = ""; }
    if (t === "weg") u.eingabe = u.eingabe.slice(0, -1).replace(/ R$/, "");
    else if (t === "R"){ if (u.eingabe && !u.eingabe.includes("R")) u.eingabe += " R "; }
    else if (t === "ok"){
        if (!u.eingabe.trim()) return;
        if (normErg(u.eingabe) === normErg(u.aufgabe.e)){
            u.status = "ok"; u.punkte.k++; clearTimeout(ueTimer);
            ueTimer = setTimeout(() => { if (S.ue.status === "ok"){ ueNaechste(); if (S.tab === "ueben" && el.classList.contains("an")) zeichnen(); } }, 1100);
        } else if (++u.versuch >= 2){ u.status = "loesung"; u.punkte.e++; }
        else u.status = "falsch";
    }
    else if (/^\d$/.test(t) && u.eingabe.replace(/\D/g, "").length < 4) u.eingabe += t;
    zeichnen();
}
function uebenAllein(B, x){
    const u = S.ue, rest = typeof x.e === "string" && x.e.includes("R");
    const anzeige = u.status === "loesung" ? x.e : (u.eingabe || "&nbsp;");
    const rueck = u.status === "ok" ? "Richtig! ✓" : u.status === "falsch" ? "Noch nicht – versuch's noch einmal!" : u.status === "loesung" ? `So ist es richtig: <b>${x.e}</b>` : "";
    const zerlege = x.gross && u.status === "loesung" ? `<div class="ew-mittel" style="font-size:clamp(16px,2.6vmin,28px)">${x.gross[0]} · ${x.gross[1]} = 10 · ${x.gross[1]} + ${x.gross[0] - 10} · ${x.gross[1]} = ${10 * x.gross[1]} + ${(x.gross[0] - 10) * x.gross[1]}</div>` : "";
    const tasten = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(z => `<button data-taste="${z}">${z}</button>`).join("")
        + `<button class="weg" data-taste="weg" aria-label="löschen">⌫</button><button data-taste="0">0</button><button class="ok" data-taste="ok">${u.status === "loesung" ? "▶" : "✓"}</button>`
        + (rest ? `<button style="grid-column:1/-1" data-taste="R">Rest</button>` : "");
    B.innerHTML = `<div class="ew-blitz" style="font-size:clamp(44px,11vmin,140px)">${x.luecke ? x.t : `${x.t} =`}</div>
        <div class="ew-eingabe"><div class="ew-anzeige ${u.status === "ok" ? "ok" : u.status === "falsch" || u.status === "loesung" ? "falsch" : ""}">${anzeige}</div>
        <div class="ew-rueck ${u.status === "ok" ? "ok" : u.status ? "falsch" : ""}">${rueck}</div>${zerlege}
        <div class="ew-tasten">${tasten}</div></div>
        <div class="ew-info">Aufgabe ${u.n + 1} · ✓ ${u.punkte.k} richtig · ✗ ${u.punkte.e} falsch</div>`;
}
function ueben(B, P){
    const u = S.ue;
    if (!u.aufgabe) u.aufgabe = ueAufgabe();
    if (u.allein === undefined) u.allein = !!window.EW_ZUHAUSE;
    const x = u.aufgabe, [sa, sb] = window.tbSeiten ? window.tbSeiten() : ["Klasse", "🦉 Ella"];
    if (u.allein) uebenAllein(B, x); else B.innerHTML = `<div class="ew-blitz">${x.luecke ? x.t : `${x.t} = ${u.zeigen ? `<span class="ew-rot">${x.e}</span>` : `<span class="ew-rot">?</span>`}`}</div>
        ${x.luecke && u.zeigen ? `<div class="ew-gross ew-rot">${x.e}</div>` : ""}
        ${x.gross && u.zeigen ? `<div class="ew-mittel">${x.gross[0]} · ${x.gross[1]} = 10 · ${x.gross[1]} + ${x.gross[0] - 10} · ${x.gross[1]} = ${10 * x.gross[1]} + ${(x.gross[0] - 10) * x.gross[1]}</div>` : ""}
        <div class="ew-knoepfe" style="justify-content:center">${u.zeigen ? `<button class="ew-k gruen" data-ue="k">✓ Punkt für ${sa === "Klasse" ? "die Klasse" : sa}</button><button class="ew-k lila" data-ue="e">Punkt für ${sb === "Lehrkraft" ? "die Lehrkraft" : sb}</button>` : `<button class="ew-k gold" data-ue="zeigen">Lösung zeigen</button>`}<button class="ew-k" data-ue="weiter">Nächste ▶</button></div>
        <div class="ew-info">Aufgabe ${u.n + 1} · ${sa} ${u.punkte.k} : ${u.punkte.e} ${sb}</div>`;
    P.innerHTML = `<div class="ew-h">Was üben?</div><div class="ew-chips">${UE_ARTEN.map(([k, n]) => `<button class="ew-chip ${u.art === k ? "an" : ""}" data-ueart="${k}">${n}</button>`).join("")}</div>
        <div class="ew-h">Reihen</div><div class="ew-chips">${[...Array(10).keys()].map(i => `<button class="ew-chip ${u.reihen.includes(i + 1) ? "an" : ""}" data-uereihe="${i + 1}">${i + 1}</button>`).join("")}</div>
        <div class="ew-knoepfe"><button class="ew-k" data-uealle="1">alle</button><button class="ew-k" data-uealle="schwer">nur schwere (3, 4, 6, 7, 8, 9)</button><button class="ew-k" data-uealle="0">↺ Punkte auf 0</button></div>
        <div class="ew-h">Wer spielt?</div><div class="ew-chips"><button class="ew-chip ${u.allein ? "an" : ""}" data-allein="1">🙋 Allein üben</button>${Object.entries(window.TB_GEGNER || {}).map(([k, v]) => `<button class="ew-chip ${!u.allein && window.tbGegner() === k ? "an" : ""}" data-gegner="${k}">${v[2]}</button>`).join("")}</div>
        <div class="ew-merke"><b>So geht's</b>${u.allein ? "Ergebnis mit den Zahlentasten eintippen und mit ✓ prüfen. Zwei Versuche – dann kommt die Lösung. Am Computer geht auch die Tastatur (Enter = prüfen)." : sb.includes("Ella") ? "Die Aufgabe steht groß an der Tafel. Wer sie zuerst richtig sagt, holt den Punkt – für die Klasse oder für Eule Ella 🦉." : sa === "Team A" ? "Die Klasse ist in zwei Teams geteilt. Abwechselnd ist ein Team dran – richtig gelöst gibt einen Punkt." : "Die Klasse spielt gegen dich: Wer zuerst richtig antwortet, bekommt den Punkt."} Erst dann „Lösung zeigen“.</div>`;
}

/* ---------- 7 · Das große 1 × 1 (11–20 mal 1–10) ---------- */
function grosses(B, P){
    const g = S.gr, Bw = B.clientWidth || 700, Bh = B.clientHeight || 500;
    const zelle = Math.max(26, Math.floor(Math.min((Bw - 60) / 11, (Bh - 70) / 11)));
    let h = `<div class="ew-tab-gross" style="grid-template-columns:repeat(11,${zelle}px);grid-auto-rows:${zelle}px;font-size:${Math.round(zelle * .36)}px"><div class="ecke">·</div>`;
    for (let b = 1; b <= 10; b++) h += `<div class="kopf">${b}</div>`;
    for (let a = 11; a <= 20; a++){ h += `<div class="kopf">${a}</div>`; for (let b = 1; b <= 10; b++) h += `<div class="${g.wahl && g.wahl[0] === a && g.wahl[1] === b ? "wahl" : ""} ${g.verdeckt && !(g.auf || new Set()).has(a + "," + b) ? "zu" : ""}" data-gr="${a},${b}">${a * b}</div>`; }
    B.innerHTML = h + `</div>`;
    if (g.wahl){
        const [a, b] = g.wahl, e = a - 10;
        P.innerHTML = `<div class="ew-gross" style="font-size:clamp(34px,6vmin,80px)">${a} · ${b} = ${g.schritt >= 3 ? `<span class="ew-rot">${a * b}</span>` : "?"}</div>
            <div class="ew-merke"><b>Trick: zerlegen</b>Zerlege die große Zahl in <b>10</b> und den Rest. Rechne beide kleinen Aufgaben und zähle zusammen.</div>
            ${schrittListe([`${a} = 10 + ${e}`, `10 · ${b} = <b>${10 * b}</b> und ${e} · ${b} = <b>${e * b}</b>`, `${10 * b} + ${e * b} = <span class="ew-rot">${a * b}</span>`], g.schritt)}
            ${feld(b, a, (i, j) => j < 10 ? "g1" : "g2", .3)}
            <div class="ew-knoepfe"><button class="ew-k blau" data-gx="weiter">Weiter ▶</button><button class="ew-k" data-gx="alle">Alles zeigen</button><button class="ew-k gold" data-gx="zufall">🎲 Zufällige Aufgabe</button></div>`;
    } else {
        P.innerHTML = `<div class="ew-gross" style="font-size:clamp(30px,5vmin,64px)">Das große 1 × 1</div>
            <div class="ew-merke"><b>Merke</b>Das große Einmaleins sind die Aufgaben von <b>11 · 1 bis 20 · 10</b>. Keiner muss sie auswendig können – mit dem <b>Zerlege-Trick</b> rechnet man sie aus dem kleinen 1 × 1: <b>14 · 6 = 10 · 6 + 4 · 6 = 60 + 24 = 84</b>.</div>
            <div class="ew-merke" style="background:#eef4fb;border-left-color:#557428"><b style="color:#557428">Gut zu wissen</b>Quadratzahlen: 11 · 11 = 121 · 12 · 12 = 144 · 13 · 13 = 169 · 14 · 14 = 196 · 15 · 15 = 225 · 20 · 20 = 400</div>
            <div class="ew-knoepfe"><button class="ew-k gold" data-gx="zufall">🎲 Zufällige Aufgabe</button><button class="ew-k" data-gx="verdecken">${g.verdeckt ? "Alle zeigen" : "Ergebnisse verdecken"}</button></div>
            <div class="ew-info" style="text-align:left">Tippe auf ein Feld der Tabelle: Die Aufgabe wird Schritt für Schritt zerlegt.</div>`;
    }
}
function schrittListe(liste, n){ return `<div class="ew-schritte">${liste.map((s, i) => `<div class="ew-schritt ${i < n ? "" : "zu"}" data-gx="weiter"><span class="nr">${i + 1}</span><div class="inhalt">${s}</div></div>`).join("")}</div>`; }

/* ---------- 0 · Was ist mal? Einstieg mit Bildern aus dem Alltag ---------- */
// Farbcode für alle Reiter: erste Zahl (wie viele Gruppen) blau · zweite Zahl (wie viele in jeder Gruppe) orange
const SZENEN = {
    teller: { g: "Teller", g1: "Teller", d: "Äpfel", d1: "Apfel", c: "teller", i: "apfel", auf: "auf jedem Teller" },
    korb:   { g: "Körbe", g1: "Korb", d: "Eier", d1: "Ei", c: "korb", i: "ei", auf: "in jedem Korb" },
    dose:   { g: "Dosen", g1: "Dose", d: "Kekse", d1: "Keks", c: "dose", i: "keks", auf: "in jeder Dose" },
    heft:   { g: "Hefte", g1: "Heft", d: "Sterne", d1: "Stern", c: "heft", i: "stern", auf: "in jedem Heft" },
};
const SP = { 1: 1, 2: 2, 3: 3, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4, 9: 3, 10: 5 };
function dingSvg(art, x, y, r){
    if (art === "apfel") return `<circle cx="${x}" cy="${y + r * .1}" r="${r}" fill="#e2574c"/><circle cx="${x - r * .35}" cy="${y - r * .2}" r="${r * .22}" fill="#f6a39c"/><path d="M${x} ${y - r * .8} q${r * .1} ${-r * .5} ${r * .35} ${-r * .6}" stroke="#6b4a2b" stroke-width="${r * .18}" fill="none" stroke-linecap="round"/><ellipse cx="${x + r * .45}" cy="${y - r * 1.05}" rx="${r * .35}" ry="${r * .17}" fill="#3f9a5a" transform="rotate(-25 ${x + r * .45} ${y - r * 1.05})"/>`;
    if (art === "ei") return `<ellipse cx="${x}" cy="${y}" rx="${r * .78}" ry="${r}" fill="#fbf1de" stroke="#d8c3a0" stroke-width="${r * .12}"/><ellipse cx="${x - r * .25}" cy="${y - r * .35}" rx="${r * .15}" ry="${r * .25}" fill="white"/>`;
    if (art === "keks") return `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9a066" stroke="#b07a3f" stroke-width="${r * .12}"/><circle cx="${x - r * .35}" cy="${y - r * .3}" r="${r * .14}" fill="#5a3a1e"/><circle cx="${x + r * .35}" cy="${y - r * .1}" r="${r * .14}" fill="#5a3a1e"/><circle cx="${x - r * .05}" cy="${y + r * .4}" r="${r * .14}" fill="#5a3a1e"/>`;
    const p = [...Array(10).keys()].map(k => { const w = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .45 : r * 1.05; return `${(x + rr * Math.cos(w)).toFixed(1)},${(y + rr * Math.sin(w)).toFixed(1)}`; }).join(" ");
    return `<polygon points="${p}" fill="#f2c230" stroke="#d39b12" stroke-width="${r * .1}" stroke-linejoin="round"/>`;
}
function behaelterSvg(art){
    if (art === "teller") return `<ellipse cx="60" cy="54" rx="57" ry="44" fill="#eef2f6" stroke="#c9d6e3" stroke-width="3"/><ellipse cx="60" cy="54" rx="44" ry="33" fill="#f8fafc"/>`;
    if (art === "korb") return `<path d="M6 30 h108 l-12 64 h-84 z" fill="#c8945a" stroke="#9c6b38" stroke-width="3" stroke-linejoin="round"/><path d="M10 50 h100 M13 70 h94" stroke="#9c6b38" stroke-width="2" opacity=".6"/><path d="M14 30 q46 -34 92 0" fill="none" stroke="#9c6b38" stroke-width="4"/>`;
    if (art === "dose") return `<rect x="4" y="12" width="112" height="84" rx="16" fill="#9cc3e4" stroke="#1d5fa8" stroke-width="3"/><rect x="4" y="12" width="112" height="12" rx="6" fill="#1d5fa8"/>`;
    return `<rect x="10" y="6" width="100" height="90" rx="6" fill="#fffdf6" stroke="#9aa8b4" stroke-width="3"/><rect x="10" y="6" width="12" height="90" rx="4" fill="#3f9a5a"/><path d="M28 30 h76 M28 52 h76 M28 74 h76" stroke="#dbe4ec" stroke-width="2"/>`;
}
function gruppeSvg(sz, b){
    const sc = SZENEN[sz], c = SP[Math.min(10, Math.max(1, b))] || 3, rows = Math.ceil(b / c), oben = sc.c === "korb" ? 36 : 22, hoch = sc.c === "korb" ? 52 : 62;
    const cw = 88 / c, ch = hoch / rows, r = Math.min(cw, ch) * .36;
    let h = `<svg viewBox="0 0 120 100" aria-hidden="true">${behaelterSvg(sc.c)}`;
    for (let k = 0; k < b; k++){
        const zr = Math.floor(k / c), inRow = Math.min(c, b - zr * c), sp = k % c;
        const x = 60 + (sp - (inRow - 1) / 2) * cw, y = oben + (zr + .5) * ch + (sc.i === "apfel" ? r * .3 : 0);
        h += dingSvg(sc.i, x, y, r);
    }
    return h + `</svg>`;
}
function gruppenBild(sz, mengen, opt){
    opt = opt || {};
    let summe = 0;
    return `<div class="ew-gruppen ${mengen.length > 4 ? "viele" : ""}">${mengen.map((m, i) => { summe += m; return `<div class="ew-gruppe">
        <span class="ew-badge b ${opt.nr ? "" : "leer"}">${i + 1}</span>${opt.leer ? `<svg viewBox="0 0 120 100" aria-hidden="true">${behaelterSvg(SZENEN[sz].c)}</svg>` : gruppeSvg(sz, m)}
        <span class="ew-badge o ${opt.anzahl ? "" : "leer"}">${m}</span>
        <span class="ew-summe ${opt.summe ? "" : "leer"}">${i ? "→ " : ""}${summe}</span></div>`; }).join("")}</div>`;
}
const B_ = x => `<span class="ew-b">${x}</span>`, O_ = x => `<span class="ew-o">${x}</span>`;
function einstieg(B, P){
    const e = S.ein, sc = SZENEN[e.sz], s = S.schritt, { a, b } = e;
    const modi = `<div class="ew-h">Was machen wir?</div><div class="ew-chips"><button class="ew-chip ${e.modus === "bild" ? "an" : ""}" data-emodus="bild">1 · Bild erklären</button><button class="ew-chip ${e.modus === "maloder" ? "an" : ""}" data-emodus="maloder">2 · Mal oder nicht?</button><button class="ew-chip ${e.modus === "zeig" ? "an" : ""}" data-emodus="zeig">3 · Aufgabe → Bild</button></div>`;
    const szenen = `<div class="ew-h">Bild</div><div class="ew-chips">${Object.entries(SZENEN).map(([k, v]) => `<button class="ew-chip ${e.sz === k ? "an" : ""}" data-szene="${k}">${v.d} ${k === "teller" ? "auf" : "in"} ${v.g === "Teller" ? "Tellern" : v.g === "Körbe" ? "Körben" : v.g === "Dosen" ? "Dosen" : "Heften"}</button>`).join("")}</div>`;
    const farben = `<div class="ew-merke" style="background:#eef4fb;border-left-color:#1d5fa8"><b style="color:#1d5fa8">Merke</b>${B_("Die erste Zahl")} sagt: <b>wie viele Gruppen</b>.<br>${O_("Die zweite Zahl")} sagt: <b>wie viele in jeder Gruppe</b>.<br>Mal geht nur, wenn <b>in jeder Gruppe gleich viele</b> sind.</div>`;

    if (e.modus === "maloder"){
        if (!e.mengen) maloderNeu();
        const gleich = e.mengen.every(m => m === e.mengen[0]), auf = s >= 1;
        if (auf && !gleich){
            const zz = zzStart("gerecht", `ger|${e.mengen.join(",")}|${e.sz}`, { sz: e.sz, mengen: [...e.mengen], vorrat: 0 });
            const jetzt = zz.mengen.every(m => m === zz.mengen[0]), summe = zz.mengen.reduce((x, y) => x + y, 0);
            const warum = jetzt
                ? `<div class="ew-warum ok"><b>✓ Jetzt ist es eine Malaufgabe,</b> weil ${sc.auf} gleich viele ${sc.d} sind: überall ${zz.mengen[0]}.</div>`
                : `<div class="ew-warum"><b>✗ So ist es keine Malaufgabe,</b> weil nicht ${sc.auf} gleich viele ${sc.d} sind (${zz.mengen.join(", ")}). So geht nur Plus.</div>`;
            B.innerHTML = `${warum}<div class="ew-mittel">${jetzt ? "Geschafft!" : "Schieb so, dass überall gleich viele sind!"}</div>${gruppenZiehbar(e.sz, zz.mengen)}
                <div class="ew-gross" style="font-size:clamp(28px,5.5vmin,72px)">${jetzt ? `✓ ${B_(zz.mengen.length)} · ${O_(zz.mengen[0])} = <span class="ew-rot">${summe}</span>` : `${zz.mengen.join(" + ")} = ${summe}`}</div>`;
            P.innerHTML = modi + szenen + `<div class="ew-merke" style="background:#fdecea;border-left-color:#d1342b"><b style="color:#d1342b">Keine Malaufgabe</b>Die ${sc.g} haben nicht gleich viele ${sc.d}.</div>`
                + `<div class="ew-merke" style="background:#f6f8fa;border-left-color:#557428"><b style="color:#557428">Mach eine Malaufgabe daraus</b>Zieh ${sc.d} von einer Gruppe zur anderen, bis ${sc.auf} gleich viele sind.</div>`
                + (jetzt ? `<div class="ew-merke" style="background:#e8f5ec;border-left-color:#2e8b57"><b style="color:#2e8b57">Geschafft ✓</b>Überall ${zz.mengen[0]}: Jetzt ist es eine Malaufgabe – ${B_(zz.mengen.length)} · ${O_(zz.mengen[0])} = ${summe}.</div>` : "")
                + `<div class="ew-knoepfe"><button class="ew-k" data-x="zzNeu">↺ zurück</button><button class="ew-k gold" data-x="neu">🎲 Neues Bild</button></div>` + farben;
            return;
        }
        B.innerHTML = `<div class="ew-mittel">Ist das eine Malaufgabe?</div>${gruppenBild(e.sz, e.mengen, { anzahl: auf, nr: auf })}
            <div class="ew-gross" style="font-size:clamp(28px,5.5vmin,72px)">${!auf ? "Gleich viele?" : gleich
                ? `✓ Ja! ${B_(e.mengen.length)} · ${O_(e.mengen[0])} = <span class="ew-rot">${e.mengen.length * e.mengen[0]}</span>`
                : `✗ Nein! ${e.mengen.join(" + ")} = <span class="ew-rot">${e.mengen.reduce((x, y) => x + y, 0)}</span>`}</div>`;
        P.innerHTML = modi + szenen + `<div class="ew-merke"><b>So geht's</b>Die Kinder schauen genau: Sind ${sc.auf} <b>gleich viele</b> ${sc.d}? Erst sagen lassen – dann auflösen.</div>
            <div class="ew-knoepfe"><button class="ew-k blau" data-x="weiter">${auf ? "✓ aufgelöst" : "Auflösen"}</button><button class="ew-k gold" data-x="neu">🎲 Neues Bild</button></div>
            ${auf ? `<div class="ew-merke" style="background:${gleich ? "#e8f5ec" : "#fdecea"};border-left-color:${gleich ? "#2e8b57" : "#d1342b"}"><b style="color:${gleich ? "#2e8b57" : "#d1342b"}">${gleich ? "Malaufgabe" : "Keine Malaufgabe"}</b>${gleich ? `Überall ${e.mengen[0]} ${sc.d} – das sind ${e.mengen.length}-mal die ${e.mengen[0]}.` : `Die ${sc.g} haben nicht gleich viele ${sc.d}. Dann geht nur Plus.`}</div>` : ""}${farben}`;
        return;
    }
    if (e.modus === "zeig" && e.selbst) return malSelbst(B, P, modi, szenen);
    if (e.modus === "zeig"){
        B.innerHTML = `<div class="ew-blitz" style="font-size:clamp(54px,12vmin,150px)">${B_(a)} · ${O_(b)}</div>
            ${s >= 1 ? gruppenBild(e.sz, Array(a).fill(b), { nr: true, leer: s < 2, anzahl: s >= 2, summe: s >= 3 }) : `<div class="ew-info">Wie sieht das als Bild aus?</div>`}
            ${s >= 3 ? `<div class="ew-gross" style="font-size:clamp(30px,6vmin,80px)">${B_(a)} · ${O_(b)} = <span class="ew-rot">${a * b}</span></div>` : ""}`;
        P.innerHTML = modi + szenen + wieChips(false, "eselbst") + `<div class="ew-knoepfe">${stepper("Gruppen", a, 1, 6, "ea")}${stepper("je", b, 1, 10, "eb")}</div>${eigenForm("ein", a, "·", b)}` + schritte([
            `${B_(a)} heißt: <b>${a} ${a === 1 ? sc.g1 : sc.g}</b> hinstellen <small>Die erste Zahl sagt, wie viele Gruppen.</small>`,
            `${O_(b)} heißt: <b>${b} ${b === 1 ? sc.d1 : sc.d}</b> ${sc.auf} <small>Die zweite Zahl sagt, wie viele in jeder Gruppe.</small>`,
            `Zusammen: ${Array(a).fill(b).join(" + ")} = <span class="ew-rot">${a * b}</span>`,
        ]) + farben;
        return;
    }
    // Bild erklären
    const reihenBild = s >= 6;
    B.innerHTML = (reihenBild
        ? `<div class="ew-mittel">Jede Gruppe wird eine Reihe</div>${feld(a, b, (i) => "g" + ((i % 10) + 1), .5)}`
        : gruppenBild(e.sz, Array(a).fill(b), { nr: s >= 1, anzahl: s >= 2, summe: s >= 3 }))
        + `<div class="ew-gross" style="font-size:clamp(28px,6vmin,84px)">${s === 0 ? "Was siehst du?" : s === 1 ? `${B_(a)} ${a === 1 ? sc.g1 : sc.g}` : s === 2 ? `${B_(a)} ${a === 1 ? sc.g1 : sc.g} mit je ${O_(b)} ${b === 1 ? sc.d1 : sc.d}` : s === 3 ? `${Array(a).fill(O_(b)).join(" + ")} = <span class="ew-rot">${a * b}</span>` : `${B_(a)} · ${O_(b)} = <span class="ew-rot">${a * b}</span>`}</div>`;
    P.innerHTML = modi + szenen + `<div class="ew-knoepfe">${stepper(sc.g, a, 1, 6, "ea")}${stepper("je", b, 1, 10, "eb")}</div>${eigenForm("ein", a, "·", b)}` + schritte([
        `Wie viele ${sc.g}? → ${B_(a)}`,
        `Wie viele ${sc.d} ${sc.auf}? → ${O_(b)} <small>Überall gleich viele!</small>`,
        `Zusammenzählen: ${Array(a).fill(b).join(" + ")} = <span class="ew-rot">${a * b}</span> <small>Das ist lang …</small>`,
        `Kürzer mit mal: ${B_(a)} · ${O_(b)} = <span class="ew-rot">${a * b}</span> <small>Sprich: „${a}-mal die ${b}“</small>`,
        `${B_(a)} = wie viele Gruppen · ${O_(b)} = wie viele in jeder Gruppe`,
        `Als Punktefeld: Jede Gruppe wird eine Reihe. <small>So sieht jede Malaufgabe aus.</small>`,
    ]) + farben;
}
function maloderNeu(){
    const e = S.ein, n = z(2, 5), m = z(3, 6); S.zz = null;
    e.mengen = Array(n).fill(m);
    if (Math.random() < .5){ const i = z(0, n - 1); let j = z(0, n - 2); if (j >= i) j++; const d = z(1, Math.min(2, m - 1)); e.mengen[i] -= d; e.mengen[j] += d; }
    e.sz = zufall(Object.keys(SZENEN)); S.schritt = 0;
}

/* ---------- 2 · Reihen springen am Zahlenstrahl ---------- */
function springen(B, P){
    const p = S.sp, n = p.n, k = p.k, eng = B.clientWidth < 600, W = eng ? 620 : 1000, X0 = eng ? 28 : 50, X1 = W - (eng ? 44 : 50), Y = 175, max = 10 * n;
    const pos = v => X0 + v / max * (X1 - X0);
    const farben = ["#557428", "#e2574c", "#3f9a5a", "#e6a13a", "#8e5bc7", "#00897b", "#c0398b", "#5b6f84", "#8d6e63", "#1d5fa8"];
    const hb = Math.min(115, (X1 - X0) / 10 * .95);
    let svg = `<svg class="ew-strahl ${eng ? "eng" : ""}" viewBox="0 0 ${W} 280" aria-hidden="true"><line x1="${X0 - 20}" y1="${Y}" x2="${X1 + 25}" y2="${Y}" stroke="#2f4a1f" stroke-width="4"/><path d="M${X1 + 25} ${Y - 9} l14 9 l-14 9 z" fill="#2f4a1f"/>`;
    if (max <= 50) for (let v = 0; v <= max; v++) if (v % n) svg += `<line x1="${pos(v)}" y1="${Y - 6}" x2="${pos(v)}" y2="${Y + 6}" stroke="#9aa8b4" stroke-width="2"/>`;
    for (let j = 0; j <= 10; j++){
        const x = pos(j * n);
        svg += `<line x1="${x}" y1="${Y - 14}" x2="${x}" y2="${Y + 14}" stroke="#2f4a1f" stroke-width="4"/>`;
        if (j === 0) svg += `<text x="${x}" y="${Y + 48}" class="zl">0</text>`;
        else if (j <= p.offen) svg += `<text x="${x}" y="${Y + 48}" class="zl rot">${j * n}</text><text x="${x}" y="${Y + 80}" class="zk"><tspan fill="#1d5fa8">${j}</tspan> · <tspan fill="#d9822b">${n}</tspan></text>`;
        else if (j <= k) svg += `<rect x="${x - 26}" y="${Y + 22}" width="52" height="36" rx="10" fill="#eef2f6"/><text x="${x}" y="${Y + 48}" class="zl" fill="#9aa8b4">?</text>`;
    }
    for (let j = 1; j <= k; j++){
        const xa = pos((j - 1) * n), xb = pos(j * n), xm = (xa + xb) / 2, f = farben[(j - 1) % 10];
        svg += `<path d="M${xa} ${Y - 6} Q${xm} ${Y - 6 - hb * 1.3} ${xb} ${Y - 6}" fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round"/><text x="${xm}" y="${Y - 14 - hb * .65}" class="zp" fill="${f}">+${n}</text>`;
    }
    const xf = pos(k * n), frosch = `<ellipse cx="0" cy="0" rx="17" ry="13" fill="#3f9a5a" stroke="#2c6e3f" stroke-width="2.5"/><circle cx="-8" cy="-11" r="6" fill="white" stroke="#2c6e3f" stroke-width="2"/><circle cx="8" cy="-11" r="6" fill="white" stroke="#2c6e3f" stroke-width="2"/><circle cx="-7" cy="-11" r="2.6" fill="#1f2d36"/><circle cx="9" cy="-11" r="2.6" fill="#1f2d36"/><path d="M-8 3 q8 7 16 0" stroke="#1f2d36" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    if (p.hopp && k > 0){
        const xa = pos((k - 1) * n);
        svg += `<g>${frosch}<animateMotion dur="0.6s" begin="0s" fill="freeze" path="M${xa} ${Y - 20} Q${(xa + xf) / 2} ${Y - 20 - hb * 1.6} ${xf} ${Y - 20}"/></g>`;
    } else svg += `<g transform="translate(${xf} ${Y - 20})">${frosch}</g>`;
    p.hopp = false;
    svg += `</svg>`;
    const fertig = k > 0 && p.offen >= k;
    B.innerHTML = `<div class="ew-mittel">${k === 0 ? `Der Frosch springt immer ${O_(n)} weiter.` : `${B_(k)} ${k === 1 ? "Sprung" : "Sprünge"} mit je ${O_(n)}`}</div>${svg}
        <div class="ew-gross" style="font-size:clamp(30px,6.5vmin,90px)">${k === 0 ? "Wo landet er?" : `${B_(k)} · ${O_(n)} = ${fertig ? `<span class="ew-rot">${k * n}</span>` : "?"}`}</div>`;
    const knopf = p.offen < k ? "Zahl aufdecken" : k < 10 ? "🐸 Springen" : "Ziel erreicht ✓";
    P.innerHTML = `<div class="ew-h">Welche Reihe?</div><div class="ew-chips">${[...Array(10).keys()].map(i => `<button class="ew-chip ${n === i + 1 ? "an" : ""}" data-spr="${i + 1}">${i + 1}</button>`).join("")}</div>
        <div class="ew-merke"><b>Merke</b>Die ${n}er-Reihe heißt: <b>immer ${n} weiter</b>. Jeder Sprung ist einmal die ${n} mehr.<br>${B_("Wie viele Sprünge")} · ${O_("wie weit")} = wo der Frosch landet.</div>
        <div class="ew-knoepfe"><button class="ew-k blau" data-x="spWeiter" ${k >= 10 && p.offen >= k ? "disabled" : ""}>${knopf}</button><button class="ew-k" data-x="spAlle">Alle Sprünge</button><button class="ew-k" data-x="spVorn">↺ von vorn</button></div>
        <div class="ew-info" style="text-align:left">Vor jedem Aufdecken sagt die Klasse, wo der Frosch landet. Tipp: Erst mit der 2er-, 5er- und 10er-Reihe springen – die kennen viele schon vom Zählen.</div>
        ${k >= 1 ? `<div class="ew-merke" style="background:#eef4fb;border-left-color:#557428"><b style="color:#557428">Die Reihe bis jetzt</b>${[...Array(Math.min(k, p.offen)).keys()].map(i => (i + 1) * n).join(", ") || "–"}</div>` : ""}`;
}

/* Nachbaraufgabe als Punktefeld: Kern-Teil grün, dazu (rot) oder weg (durchgestrichen) */
function nachbarBild(k, n){
    const plan = { 3: [2, 1], 4: [2, 2], 6: [5, 1], 7: [5, 2], 8: [10, -2], 9: [10, -1] }[k];
    const P = el.querySelector("#ewP"), w = (P && P.clientWidth || 400) - 50;
    if (!plan) return `<div class="ew-nachbar"><div class="ew-mittel" style="font-size:clamp(18px,2.8vmin,32px)">⭐ ${B_(k)} · ${O_(n)} = <span class="ew-rot">${k * n}</span> <small style="font-size:.6em;color:#7c8a96">Kernaufgabe</small></div>${feld(k, n, () => "g3", .3, w)}</div>`;
    const [basis, plus] = plan, reihen = plus > 0 ? basis + plus : basis;
    const text = plus > 0 ? `${B_(k)} · ${O_(n)} = <span style="color:#557428">${basis} · ${n}</span> + <span style="color:#e2574c">${plus} · ${n}</span> = ${basis * n} + ${plus * n} = <span class="ew-rot">${k * n}</span>`
        : `${B_(k)} · ${O_(n)} = <span style="color:#557428">10 · ${n}</span> − <span style="color:#e2574c">${-plus} · ${n}</span> = ${10 * n} − ${-plus * n} = <span class="ew-rot">${k * n}</span>`;
    return `<div class="ew-nachbar"><div class="ew-mittel" style="font-size:clamp(17px,2.6vmin,30px)">${text}</div>${feld(reihen, n, (i) => i < (plus > 0 ? basis : k) ? "g1" : plus > 0 ? "g2" : "weg", .32, w)}<div class="ew-info">${plus > 0 ? `grün: Kernaufgabe ${basis} · ${n} · rot: ${plus} ${plus === 1 ? "Reihe" : "Reihen"} dazu` : `10 Reihen – die ${-plus === 1 ? "letzte Reihe ist" : "letzten 2 Reihen sind"} weg`}</div></div>`;
}

/* ---------- Was ist geteilt? Verteilen · Aufteilen · Frosch springt zurück ---------- */
// Farbcode wie beim Mal: blau = wie viele Gruppen · orange = wie viele in jeder Gruppe
const TL_FORM = { teller: ["auf", "auf einen Teller", "Tellern", "Jeder Teller"], korb: ["in", "in einen Korb", "Körben", "Jeder Korb"], dose: ["in", "in eine Dose", "Dosen", "Jede Dose"], heft: ["in", "in ein Heft", "Heften", "Jedes Heft"] };
function vorratBild(sz, anzahl, gesamt){
    const cols = Math.min(10, Math.max(5, Math.ceil(Math.sqrt(gesamt * 2)))), rows = Math.max(1, Math.ceil(gesamt / cols)), c = 34;
    let h = `<div class="ew-vorrat"><svg viewBox="0 0 ${cols * c + 16} ${rows * c + 16}" style="width:min(100%,${Math.min(cols * 56, 560)}px)" aria-hidden="true"><rect x="2" y="2" width="${cols * c + 12}" height="${rows * c + 12}" rx="14" fill="#fff8e8" stroke="#e6dccb" stroke-width="3" stroke-dasharray="8 6"/>`;
    for (let k = 0; k < anzahl; k++) h += dingSvg(SZENEN[sz].i, 8 + (k % cols + .5) * c, 8 + (Math.floor(k / cols) + .5) * c + (SZENEN[sz].i === "apfel" ? 3 : 0), c * .33);
    return h + `</svg><span class="ew-vorrat-text">${anzahl ? `noch <b>${anzahl}</b> übrig` : "alle verteilt ✓"}</span></div>`;
}
function teilenNeu(){
    const t = S.tl, r = t.rest ? 1 : 0;
    if (t.modus === "ver"){ t.g = z(2, 5); const q = z(2, 6); t.n = q * t.g + (r ? z(1, t.g - 1) : 0); }
    else if (t.modus === "auf"){ t.g = z(2, 5); const q = z(2, 5); t.n = q * t.g + (r ? z(1, t.g - 1) : 0); }
    else { t.g = z(2, 5); t.n = z(2, 6) * t.g; }
    S.schritt = 0;
}
function teilenMax(){
    const t = S.tl, q = Math.floor(t.n / t.g);
    return t.modus === "frosch" ? q + 2 : q + (t.n % t.g ? 1 : 0) + 2;
}
function teilen(B, P){
    const t = S.tl, sc = SZENEN[t.sz], f = TL_FORM[t.sz], s = S.schritt, n = t.n, g = t.g, q = Math.floor(n / g), r = n % g;
    const ver = t.modus === "ver", auf = t.modus === "auf";
    const N = x => `<span style="color:#2f4a1f">${x}</span>`;
    const modi = `<div class="ew-h">Was machen wir?</div><div class="ew-chips"><button class="ew-chip ${ver ? "an" : ""}" data-tmodus="ver">1 · Gerecht verteilen</button><button class="ew-chip ${auf ? "an" : ""}" data-tmodus="auf">2 · Aufteilen</button><button class="ew-chip ${t.modus === "frosch" ? "an" : ""}" data-tmodus="frosch">3 · Frosch springt zurück</button></div>`;
    const szenen = t.modus === "frosch" ? "" : `<div class="ew-h">Bild</div><div class="ew-chips">${Object.entries(SZENEN).map(([k, v]) => `<button class="ew-chip ${t.sz === k ? "an" : ""}" data-tszene="${k}">${v.d} ${TL_FORM[k][0]} ${TL_FORM[k][2]}</button>`).join("")}<button class="ew-chip ${t.rest ? "an" : ""}" data-trest="1">mit Rest</button></div>`;
    const knoepfe = (label) => `<div class="ew-knoepfe"><button class="ew-k blau" data-x="weiter" ${s >= teilenMax() ? "disabled" : ""}>${label}</button><button class="ew-k" data-x="alle">Alles zeigen</button><button class="ew-k" data-x="zurueck">↺ von vorn</button><button class="ew-k gold" data-x="neu">🎲 Neue Aufgabe</button></div>`;
    const ergebnisText = r ? `${q} Rest ${r}` : `${q}`;
    const probe = `Probe mit Mal: ${B_(ver ? g : q)} · ${O_(ver ? q : g)}${r ? ` + ${r}` : ""} = ${n} ✓`;
    const merke = `<div class="ew-merke" style="background:#eef4fb;border-left-color:#1d5fa8"><b style="color:#1d5fa8">Merke</b>Geteilt heißt: <b>gerecht verteilen</b> oder <b>aufteilen</b> – jede Gruppe bekommt <b>gleich viele</b>.<br>Geteilt ist <b>Mal rückwärts</b>: ${B_(ver ? g : q)} · ${O_(ver ? q : g)}${r ? ` + ${r}` : ""} = ${n}, also ${n} : ${ver ? B_(g) : O_(g)} = ${ver ? O_(q) : B_(q)}${r ? ` Rest ${r}` : ""}.${r ? "<br>Was nicht mehr für alle reicht, ist der <b>Rest</b>." : ""}</div>`;

    if (t.selbst && t.modus !== "frosch") return teilenSelbst(B, P, modi, szenen);
    const wie = t.modus === "frosch" ? "" : wieChips(false, "tselbst");
    if (t.modus === "frosch"){
        const eng = B.clientWidth < 600, W = eng ? 620 : 1000, X0 = eng ? 44 : 50, X1 = W - (eng ? 28 : 50), Y = 175, pos = v => X0 + v / n * (X1 - X0), spr = Math.min(q, s), hb = Math.min(115, (X1 - X0) / q * .95);
        let svg = `<svg class="ew-strahl ${eng ? "eng" : ""}" viewBox="0 0 ${W} 260" aria-hidden="true"><line x1="${X0 - 25}" y1="${Y}" x2="${X1 + 20}" y2="${Y}" stroke="#2f4a1f" stroke-width="4"/><path d="M${X0 - 25} ${Y - 9} l-14 9 l14 9 z" fill="#2f4a1f"/>`;
        if (n <= 50) for (let v = 0; v <= n; v++) if (v % g) svg += `<line x1="${pos(v)}" y1="${Y - 6}" x2="${pos(v)}" y2="${Y + 6}" stroke="#9aa8b4" stroke-width="2"/>`;
        for (let j = 0; j <= q; j++){ const v = j * g, x = pos(v); svg += `<line x1="${x}" y1="${Y - 14}" x2="${x}" y2="${Y + 14}" stroke="#2f4a1f" stroke-width="4"/>`; if (v === n || v === 0 || v >= n - spr * g) svg += `<text x="${x}" y="${Y + 48}" class="zl ${v === n ? "" : "rot"}">${v}</text>`; }
        const farben = ["#557428", "#e2574c", "#3f9a5a", "#e6a13a", "#8e5bc7", "#00897b", "#c0398b", "#5b6f84", "#8d6e63", "#1d5fa8"];
        for (let j = 1; j <= spr; j++){
            const xa = pos(n - (j - 1) * g), xb = pos(n - j * g), xm = (xa + xb) / 2, fa = farben[(j - 1) % 10];
            svg += `<path d="M${xa} ${Y - 6} Q${xm} ${Y - 6 - hb * 1.3} ${xb} ${Y - 6}" fill="none" stroke="${fa}" stroke-width="5" stroke-linecap="round"/><circle cx="${xm}" cy="${Y - 6 - hb * .65 - 16}" r="17" fill="#1d5fa8"/><text x="${xm}" y="${Y - 6 - hb * .65 - 8}" class="zp" fill="white">${j}</text>`;
        }
        const xf = pos(n - spr * g);
        svg += `<g transform="translate(${xf} ${Y - 20})"><ellipse cx="0" cy="0" rx="17" ry="13" fill="#3f9a5a" stroke="#2c6e3f" stroke-width="2.5"/><circle cx="-8" cy="-11" r="6" fill="white" stroke="#2c6e3f" stroke-width="2"/><circle cx="8" cy="-11" r="6" fill="white" stroke="#2c6e3f" stroke-width="2"/><circle cx="-9" cy="-11" r="2.6" fill="#1f2d36"/><circle cx="7" cy="-11" r="2.6" fill="#1f2d36"/><path d="M-8 3 q8 7 16 0" stroke="#1f2d36" stroke-width="2.2" fill="none" stroke-linecap="round"/></g></svg>`;
        B.innerHTML = `<div class="ew-mittel">Der Frosch steht auf der ${N(n)}. Er springt immer ${O_(g)} zurück.</div>${svg}
            <div class="ew-gross" style="font-size:clamp(30px,6.5vmin,90px)">${N(n)} : ${O_(g)} = ${s > q ? `${B_(q)}` : "?"}</div>`;
        P.innerHTML = modi + `<div class="ew-knoepfe">${stepper("Start", n, 2, 100, "tn")}${stepper("Sprung", g, 2, 10, "tg")}</div>${eigenForm("frosch", n, ":", g)}`
            + `<div class="ew-merke"><b>Frage</b>Wie oft muss der Frosch springen, bis er bei <b>0</b> ist? Die Klasse zählt die Sprünge mit.</div>`
            + `<div class="ew-merke" style="background:#f6f8fa;border-left-color:#557428"><b style="color:#557428">Jetzt</b>${s === 0 ? `Der Frosch wartet auf der ${n}. Wo landet er nach dem 1. Sprung?` : s <= q ? `Sprung ${s}: ${n - (s - 1) * g} − ${g} = <b>${n - s * g}</b>${n - s * g === 0 ? " – angekommen!" : ""}` : s === q + 1 ? `Er ist ${B_(q)}-mal gesprungen: ${N(n)} : ${O_(g)} = ${B_(q)}` : `Probe mit Mal: ${B_(q)} · ${O_(g)} = ${n} ✓ <small style="display:block;color:#7c8a96">${q} Sprünge mit je ${g} – vorwärts ist das Mal!</small>`}</div>`
            + knoepfe(s < q ? "🐸 Springen" : s === q ? "Wie oft?" : s === q + 1 ? "Probe" : "fertig ✓") + merke;
        return;
    }

    if (ver){
        // Runden: in jeder Runde bekommt jede Gruppe eins
        const runden = Math.min(q, s), restPhase = r ? q + 1 : q, ergebnisPhase = restPhase + 1;
        const vorrat = n - runden * g;
        const mengen = Array(g).fill(runden);
        B.innerHTML = `<div class="ew-mittel">${N(n)} ${sc.d} gerecht ${f[0]} ${B_(g)} ${sc.g} verteilen</div>${vorratBild(t.sz, vorrat, n)}
            ${gruppenBild(t.sz, mengen, { nr: true, anzahl: s >= 1 })}
            <div class="ew-gross" style="font-size:clamp(30px,6vmin,84px)">${N(n)} : ${B_(g)} = ${s >= ergebnisPhase ? `${O_(q)}${r ? ` <span class="ew-rot">Rest ${r}</span>` : ""}` : "?"}</div>`;
        const jetzt = s === 0 ? `Alle ${n} ${sc.d} liegen noch im Vorrat. ${f[3]} soll <b>gleich viele</b> bekommen. Wir verteilen reihum – in jeder Runde bekommt jede Gruppe eins.`
            : s <= q ? `Runde ${s}: ${f[3]} bekommt ${sc.i === "keks" || sc.i === "stern" ? "einen" : "ein"}${sc.i === "apfel" ? "en" : ""} ${sc.d1}. <small style="display:block;color:#7c8a96">${s < q || r ? `Noch ${n - s * g} übrig.` : "Alle verteilt!"}</small>`
            : s === restPhase && r ? `Es sind noch ${r} übrig – zu wenig für eine ganze Runde. Das ist der <span class="ew-rot">Rest</span>.`
            : s === ergebnisPhase ? `Jede Gruppe hat ${O_(q)}: ${N(n)} : ${B_(g)} = ${O_(ergebnisText)}`
            : probe;
        P.innerHTML = modi + szenen + wie + `<div class="ew-knoepfe">${stepper(sc.d, n, 2, 60, "tn")}${stepper(sc.g, g, 2, 6, "tg")}</div>${eigenForm("ver", n, ":", g)}`
            + `<div class="ew-merke" style="background:#f6f8fa;border-left-color:#557428"><b style="color:#557428">Jetzt</b>${jetzt}</div>`
            + knoepfe(s < q ? "Runde verteilen ▶" : s < ergebnisPhase ? "Weiter ▶" : s === ergebnisPhase ? "Probe ▶" : "fertig ✓") + merke;
        return;
    }
    // Aufteilen: immer g in eine neue Gruppe
    const voll = Math.min(q, s), restPhase = r ? q + 1 : q, ergebnisPhase = restPhase + 1, vorrat = n - voll * g;
    B.innerHTML = `<div class="ew-mittel">${N(n)} ${sc.d} – immer ${O_(g)} ${f[1]}</div>${vorratBild(t.sz, vorrat, n)}
        ${voll ? gruppenBild(t.sz, Array(voll).fill(g), { nr: true, anzahl: true }) : `<div class="ew-info">Wie viele ${sc.g} brauchen wir?</div>`}
        <div class="ew-gross" style="font-size:clamp(30px,6vmin,84px)">${N(n)} : ${O_(g)} = ${s >= ergebnisPhase ? `${B_(q)}${r ? ` <span class="ew-rot">Rest ${r}</span>` : ""}` : "?"}</div>`;
    const jetzt = s === 0 ? `Wir packen immer ${O_(g)} ${sc.d} ${f[1]}. Wie oft geht das?`
        : s <= q ? `${sc.g1} Nr. ${B_(s)} ist voll. <small style="display:block;color:#7c8a96">${n - s * g ? `Noch ${n - s * g} übrig.` : "Alle verpackt!"}</small>`
        : s === restPhase && r ? `Es sind noch ${r} übrig – zu wenig für eine ganze Gruppe. Das ist der <span class="ew-rot">Rest</span>.`
        : s === ergebnisPhase ? `Es sind ${B_(q)} ${q === 1 ? sc.g1 : sc.g} geworden: ${N(n)} : ${O_(g)} = ${B_(ergebnisText)}`
        : probe;
    P.innerHTML = modi + szenen + wie + `<div class="ew-knoepfe">${stepper(sc.d, n, 2, 60, "tn")}${stepper("je", g, 2, 10, "tg")}</div>${eigenForm("auf", n, ":", g)}`
        + `<div class="ew-merke" style="background:#f6f8fa;border-left-color:#557428"><b style="color:#557428">Jetzt</b>${jetzt}</div>`
        + knoepfe(s < q ? `${SZENEN[t.sz].g1} packen ▶` : s < ergebnisPhase ? "Weiter ▶" : s === ergebnisPhase ? "Probe ▶" : "fertig ✓") + merke;
}

/* ---------- Selbst schieben: Dinge mit Finger/Maus auf Teller, Körbe … ziehen ---------- */
// S.zz = { art: "ver" | "auf" | "mal" | "gerecht", key, sz, mengen: [...], vorrat, g, n, a, b, geprueft }
function zzStart(art, key, werte){
    if (S.zz && S.zz.key === key) return S.zz;
    S.zz = Object.assign({ art, key, geprueft: false }, werte);
    return S.zz;
}
function vorratZiehbar(sz, anzahl, unendlich){
    const sc = SZENEN[sz], zeigen = unendlich ? 10 : anzahl;
    let h = `<div class="ew-vorrat2" data-ziel="v"><div class="ew-vorrat-items">`;
    for (let k = 0; k < zeigen; k++) h += `<span class="ew-ding ew-ziehbar" data-zieh="v"><svg viewBox="0 0 40 40" aria-hidden="true">${dingSvg(sc.i, 20, sc.i === "apfel" ? 23 : 20, 13)}</svg></span>`;
    return h + `</div><span class="ew-vorrat-text">${unendlich ? `Vorrat – nimm so viele ${sc.d}, wie du brauchst` : anzahl ? `Vorrat: noch <b>${anzahl}</b> ${anzahl === 1 ? sc.d1 : sc.d}` : "Vorrat leer ✓"}</span></div>`;
}
function restKiste(sz, anzahl){
    const sc = SZENEN[sz];
    let h = `<div class="ew-restkiste" data-ziel="r"><span class="ew-restkiste-titel">Rest-Kiste</span><div class="ew-vorrat-items">`;
    for (let k = 0; k < anzahl; k++) h += `<span class="ew-ding ew-ziehbar" data-zieh="r"><svg viewBox="0 0 40 40" aria-hidden="true">${dingSvg(sc.i, 20, sc.i === "apfel" ? 23 : 20, 13)}</svg></span>`;
    return h + `</div><span class="ew-vorrat-text">${anzahl ? `<b>${anzahl}</b> übrig` : "Was nicht mehr reicht, kommt hier hinein"}</span></div>`;
}
function gruppenZiehbar(sz, mengen, opt){
    opt = opt || {};
    return `<div class="ew-gruppen ${mengen.length > 4 ? "viele" : ""}">${mengen.map((m, i) => `<div class="ew-gruppe ew-zielgruppe ${opt.klasse ? opt.klasse(i, m) : ""}" data-ziel="g:${i}">
        <span class="ew-badge b">${opt.nrText ? opt.nrText(i) : i + 1}</span>
        <div class="${m ? "ew-ziehbar" : ""}" ${m ? `data-zieh="g:${i}"` : ""}>${gruppeSvg(sz, m)}</div>
        <span class="ew-badge o">${m}</span></div>`).join("")}</div>`;
}
function zzAblegen(von, nach){
    const z = S.zz; if (!z || von === nach) return;
    const unendlich = z.art === "mal";
    const hat = q => q === "v" ? (unendlich || z.vorrat > 0) : q === "r" ? (z.rest || 0) > 0 : z.mengen[+q.slice(2)] > 0;
    if (!hat(von)) return;
    if (von === "v"){ if (!unendlich) z.vorrat--; } else if (von === "r") z.rest--; else z.mengen[+von.slice(2)]--;
    if (nach === "v"){ if (!unendlich) z.vorrat++; } else if (nach === "r") z.rest = (z.rest || 0) + 1; else z.mengen[+nach.slice(2)]++;
    if (z.art === "auf"){
        // immer ein leerer Teller/Korb am Ende bereit; leere am Ende nicht doppelt
        while (z.mengen.length > 1 && z.mengen[z.mengen.length - 1] === 0 && z.mengen[z.mengen.length - 2] === 0) z.mengen.pop();
        if (z.mengen[z.mengen.length - 1] > 0 && z.mengen.length < 12) z.mengen.push(0);
    }
    z.geprueft = false;
    zeichnen();
}
let zg = null;
function zzRunter(e){
    const q = e.target.closest("[data-zieh]"); if (!q || !el.contains(q)) return;
    e.preventDefault();
    const z = S.zz, sc = SZENEN[z ? z.sz : "teller"];
    const geist = document.createElement("div"); geist.className = "ew-geist";
    geist.innerHTML = `<svg viewBox="0 0 40 40">${dingSvg(sc.i, 20, sc.i === "apfel" ? 23 : 20, 13)}</svg>`;
    document.body.appendChild(geist);
    zg = { von: q.dataset.zieh, geist, ziel: null };
    zzBewegen(e);
    document.addEventListener("pointermove", zzBewegen);
    document.addEventListener("pointerup", zzLoslassen);
    document.addEventListener("pointercancel", zzAbbruch);
}
function zzZielBei(x, y){ const t = document.elementFromPoint(x, y); return t ? t.closest("[data-ziel]") : null; }
function zzBewegen(e){
    if (!zg) return;
    zg.geist.style.left = e.clientX + "px"; zg.geist.style.top = e.clientY + "px";
    const t = zzZielBei(e.clientX, e.clientY);
    if (t !== zg.ziel){ if (zg.ziel) zg.ziel.classList.remove("ziel-an"); zg.ziel = t; if (t) t.classList.add("ziel-an"); }
}
function zzAbbruch(){
    if (!zg) return;
    zg.geist.remove(); if (zg.ziel) zg.ziel.classList.remove("ziel-an");
    document.removeEventListener("pointermove", zzBewegen); document.removeEventListener("pointerup", zzLoslassen); document.removeEventListener("pointercancel", zzAbbruch);
    zg = null;
}
function zzLoslassen(e){
    if (!zg) return;
    const von = zg.von, t = zzZielBei(e.clientX, e.clientY);
    zzAbbruch();
    if (t) zzAblegen(von, t.dataset.ziel);
}

/* Auswertung je Art */
function zzPruefen(){
    const z = S.zz, sc = SZENEN[z.sz], m = z.mengen;
    if (z.art === "ver"){
        const min = Math.min(...m), max = Math.max(...m);
        if (min !== max && z.mitRest && max - min === 1 && z.vorrat === 0) return { ok: false, text: `Noch nicht gerecht: Manche haben ${max}, manche nur ${min}. Es reicht nicht für alle gleich viele – nimm die zusätzlichen wieder weg und leg sie in die <b>Rest-Kiste</b>.` };
        if (min !== max) return { ok: false, text: `Noch nicht gerecht: ${m.map((x, i) => x === max ? `Nr. ${i + 1} hat <b>${x}</b>` : "").filter(Boolean).join(", ")}, ${m.map((x, i) => x === min ? `Nr. ${i + 1} nur <b>${x}</b>` : "").filter(Boolean).join(", ")}.` };
        const uebrig = z.vorrat + (z.rest || 0);
        if (uebrig >= m.length) return { ok: false, text: `Bis jetzt gerecht – aber es sind noch ${uebrig} übrig${z.rest ? " (Vorrat und Rest-Kiste)" : ""}. Das reicht für noch eine Runde!` };
        if (z.mitRest && z.vorrat > 0) return { ok: false, text: `Fast! Für eine ganze Runde reicht es nicht mehr. Leg die übrigen ${z.vorrat} in die <b>Rest-Kiste</b>.` };
        return { ok: true, q: max, r: uebrig };
    }
    if (z.art === "auf"){
        const zuviel = m.findIndex(x => x > z.g);
        if (zuviel >= 0) return { ok: false, text: `In Nr. ${zuviel + 1} sind ${m[zuviel]} – es sollen immer genau <b>${z.g}</b> sein.` };
        const teil = m.filter(x => x > 0 && x < z.g), rest = z.vorrat + (z.rest || 0) + teil.reduce((a, b) => a + b, 0);
        if (rest >= z.g) return { ok: false, text: `Es reicht noch für ${z.g === 1 ? "eine" : "eine volle"} Gruppe mit ${z.g}. Pack weiter!` };
        if (teil.length > 1) return { ok: false, text: `Mehrere Gruppen sind nur halb voll. Pack immer erst eine Gruppe ganz voll.` };
        if (z.mitRest && (teil.length || z.vorrat > 0)) return { ok: false, text: `Fast! ${teil.length ? "Eine Gruppe ist nicht voll – das ist kein ganzer " + SZENEN[z.sz].g1 + ". " : ""}Was nicht mehr für eine volle Gruppe reicht, kommt in die <b>Rest-Kiste</b>.` };
        return { ok: true, q: m.filter(x => x === z.g).length, r: rest };
    }
    if (z.art === "mal"){
        const falsch = m.findIndex(x => x !== z.b);
        if (falsch >= 0) return { ok: false, text: `In Nr. ${falsch + 1} sind ${m[falsch]} ${sc.d}. Es sollen in jeder Gruppe genau <b>${z.b}</b> sein.` };
        return { ok: true };
    }
    const gleich = m.every(x => x === m[0]);
    return gleich ? { ok: true } : { ok: false, text: "Noch nicht überall gleich viele." };
}
function zzKnoepfe(extra){
    return `<div class="ew-knoepfe"><button class="ew-k blau" data-x="zzPruefen">Prüfen ✓</button><button class="ew-k" data-x="zzNeu">↺ alles zurück</button>${extra || ""}</div>`;
}
function rueckBox(erg, okText){
    if (!erg) return "";
    return erg.ok ? `<div class="ew-merke" style="background:#e8f5ec;border-left-color:#2e8b57"><b style="color:#2e8b57">Richtig ✓</b>${okText}</div>`
        : `<div class="ew-merke" style="background:#fdecea;border-left-color:#d1342b"><b style="color:#d1342b">Schau noch mal</b>${erg.text}</div>`;
}
function wieChips(an, attr){
    return `<div class="ew-h">Wie?</div><div class="ew-chips"><button class="ew-chip ${an ? "an" : ""}" data-${attr}="1">✋ Selbst schieben</button><button class="ew-chip ${!an ? "an" : ""}" data-${attr}="0">▶ Vorführen (Schritt für Schritt)</button></div>`;
}
function teilenSelbst(B, P, modi, szenen){
    const t = S.tl, sc = SZENEN[t.sz], f = TL_FORM[t.sz], n = t.n, g = t.g, ver = t.modus === "ver";
    const N = x => `<span style="color:#2f4a1f">${x}</span>`;
    const z = ver ? zzStart("ver", `ver|${n}|${g}|${t.sz}|${t.rest}`, { sz: t.sz, mengen: Array(g).fill(0), vorrat: n, g, n, rest: 0, mitRest: t.rest })
                  : zzStart("auf", `auf|${n}|${g}|${t.sz}|${t.rest}`, { sz: t.sz, mengen: [0], vorrat: n, g, n, rest: 0, mitRest: t.rest });
    const erg = z.geprueft ? z.ergebnis : null, ok = erg && erg.ok;
    const ergebnis = ok ? (ver ? `${O_(erg.q)}` : `${B_(erg.q)}`) + (erg.r ? ` <span class="ew-rot">Rest ${erg.r}</span>` : "") : "?";
    B.innerHTML = `<div class="ew-mittel" style="font-size:clamp(20px,3.6vmin,46px)">${ver ? `${N(n)} ${sc.d} gerecht ${f[0]} ${B_(g)} ${sc.g} verteilen` : `${N(n)} ${sc.d} – immer ${O_(g)} ${f[1]}`}</div>
        ${t.rest ? `<div class="ew-oben-zwei">${vorratZiehbar(t.sz, z.vorrat)}${restKiste(t.sz, z.rest)}</div>` : vorratZiehbar(t.sz, z.vorrat)}
        ${gruppenZiehbar(t.sz, z.mengen, { klasse: ver ? null : (i, m) => m > g ? "zuviel" : m === g ? "voll" : "" })}
        <div class="ew-gross" style="font-size:clamp(28px,5.5vmin,76px)">${N(n)} : ${ver ? B_(g) : O_(g)} = ${ergebnis}</div>
        <div class="ew-buehne-unten">§RUECK§<div class="ew-knoepfe" style="justify-content:center"><button class="ew-k blau" data-x="zzPruefen">Prüfen ✓</button></div></div>`;
    const okText = !ok ? "" : ver
        ? `Gerecht! ${f[3]} hat ${O_(erg.q)}${erg.r ? ` – ${erg.r} ${erg.r === 1 ? "bleibt" : "bleiben"} übrig, das ist der Rest` : ""}.<br>${N(n)} : ${B_(g)} = ${O_(erg.q)}${erg.r ? ` Rest ${erg.r}` : ""} · Probe: ${B_(g)} · ${O_(erg.q)}${erg.r ? ` + ${erg.r}` : ""} = ${n} ✓`
        : `${B_(erg.q)} ${erg.q === 1 ? sc.g1 : sc.g} sind voll${erg.r ? ` – ${erg.r} ${erg.r === 1 ? "bleibt" : "bleiben"} übrig, das ist der Rest` : ""}.<br>${N(n)} : ${O_(g)} = ${B_(erg.q)}${erg.r ? ` Rest ${erg.r}` : ""} · Probe: ${B_(erg.q)} · ${O_(g)}${erg.r ? ` + ${erg.r}` : ""} = ${n} ✓`;
    P.innerHTML = modi + szenen + wieChips(true, "tselbst") + `<div class="ew-knoepfe">${stepper(sc.d, n, 2, 60, "tn")}${stepper(ver ? sc.g : "je", g, 2, ver ? 6 : 10, "tg")}</div>${eigenForm(ver ? "ver" : "auf", n, ":", g)}`
        + `<div class="ew-merke" style="background:#f6f8fa;border-left-color:#557428"><b style="color:#557428">Aufgabe</b>${ver
            ? `Zieh die ${sc.d} aus dem Vorrat ${f[0]} die ${sc.g}. ${f[3]} soll <b>gleich viele</b> bekommen. Tipp: reihum – jede Gruppe eins, dann wieder jede eins.`
            : `Pack immer genau ${O_(g)} ${sc.d} ${f[1]}. Eine leere Gruppe steht immer bereit. Wie viele werden voll?`}${t.rest ? `<br><b>Mit Rest:</b> Was nicht mehr ${ver ? "für eine ganze Runde" : "für eine volle Gruppe"} reicht, kommt in die <b>Rest-Kiste</b>.` : ""}<small style="display:block;color:#7c8a96;margin-top:4px">Falsch hingelegt? Einfach zurück in den Vorrat ziehen.</small></div>`
        + `<div class="ew-knoepfe"><button class="ew-k" data-x="zzNeu">↺ alles zurück</button><button class="ew-k gold" data-x="neu">🎲 Neue Aufgabe</button></div>`
        + `<div class="ew-merke" style="background:#eef4fb;border-left-color:#1d5fa8"><b style="color:#1d5fa8">Merke</b>Geteilt heißt: <b>gerecht verteilen</b> oder <b>aufteilen</b>. Geteilt ist <b>Mal rückwärts</b>.</div>`;
    B.innerHTML = B.innerHTML.replace("§RUECK§", rueckBox(erg, okText));
}
function malSelbst(B, P, modi, szenen){
    const e = S.ein, sc = SZENEN[e.sz], a = e.a, b = e.b;
    const z = zzStart("mal", `mal|${a}|${b}|${e.sz}`, { sz: e.sz, mengen: Array(a).fill(0), vorrat: 0, a, b });
    const erg = z.geprueft ? z.ergebnis : null, ok = erg && erg.ok;
    B.innerHTML = `<div class="ew-blitz" style="font-size:clamp(46px,10vmin,130px)">${B_(a)} · ${O_(b)}${ok ? ` = <span class="ew-rot">${a * b}</span>` : ""}</div>
        ${vorratZiehbar(e.sz, 0, true)}
        ${gruppenZiehbar(e.sz, z.mengen, { klasse: (i, m) => m > b ? "zuviel" : m === b ? "voll" : "" })}
        <div class="ew-buehne-unten">${rueckBox(erg, ok ? `${sc.auf[0].toUpperCase() + sc.auf.slice(1)} sind ${O_(b)}: ${Array(a).fill(b).join(" + ")} = ${a * b}, also ${B_(a)} · ${O_(b)} = <span class="ew-rot">${a * b}</span>` : "")}<div class="ew-knoepfe" style="justify-content:center"><button class="ew-k blau" data-x="zzPruefen">Prüfen ✓</button></div></div>`;
    P.innerHTML = modi + szenen + wieChips(true, "eselbst") + `<div class="ew-knoepfe">${stepper(sc.g, a, 1, 6, "ea")}${stepper("je", b, 1, 10, "eb")}</div>${eigenForm("ein", a, "·", b)}`
        + `<div class="ew-merke" style="background:#f6f8fa;border-left-color:#557428"><b style="color:#557428">Aufgabe</b>Leg das Bild zu ${B_(a)} · ${O_(b)}: Da stehen ${B_(a)} ${a === 1 ? sc.g1 : sc.g}. Zieh ${sc.auf} genau ${O_(b)} ${b === 1 ? sc.d1 : sc.d} hin. Dann: Wie viele sind es zusammen?</div>`
        + `<div class="ew-knoepfe"><button class="ew-k" data-x="zzNeu">↺ alles zurück</button><button class="ew-k gold" data-x="neu">🎲 Neue Aufgabe</button></div>`;
}

/* ---------- Steuerung ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function tabsHtml(){ return TABS.map(([k, n]) => `<button class="ew-tab ${k === S.tab ? "an" : ""}" data-tab="${k}">${n}</button>`).join(""); }
function zeichnen(){
    if (S.tab === "tabelle"){ if (window.tafelEinmaleins) window.tafelEinmaleins.oeffnen({ tabs: tabsHtml() }); return; }
    if (window.tafelEinmaleins) window.tafelEinmaleins.verstecken();
    el.querySelectorAll(".ew-tab").forEach(t => t.classList.toggle("an", t.dataset.tab === S.tab));
    const aktiv = el.querySelector(".ew-tab.an"); if (aktiv && aktiv.scrollIntoView) aktiv.scrollIntoView({ block: "nearest", inline: "nearest" });
    el.querySelector("#ewPunkte").classList.toggle("an", S.tab === "ueben");
    if (S.ue.allein === undefined) S.ue.allein = !!window.EW_ZUHAUSE;
    if (S.ue.allein){ el.querySelector("#ewNa").textContent = "✓"; el.querySelector("#ewNb").textContent = "✗"; }
    else if (window.tbSeiten){ const [sa, sb] = window.tbSeiten(); el.querySelector("#ewNa").textContent = sa; el.querySelector("#ewNb").textContent = sb; }
    el.querySelector("#ewPk").textContent = S.ue.punkte.k; el.querySelector("#ewPe").textContent = S.ue.punkte.e;
    const B = el.querySelector("#ewB"), P = el.querySelector("#ewP");
    ({ einstieg, teilen, springen, verstehen, reihe, tricks, geteilt, familie, ueben, gross: grosses })[S.tab](B, P);
    const sfK = el.querySelector('[data-x="silben"]'); if (sfK) sfK.style.boxShadow = window.LT_SILBEN && LT_SILBEN.an() ? "inset 0 0 0 3px #2f4a1f" : "";
    if (window.LT_SILBEN && LT_SILBEN.an()) LT_SILBEN.faerben([B, P]);
}
function maxSchritte(){
    if (S.tab === "einstieg") return S.ein.modus === "bild" ? 6 : S.ein.modus === "zeig" ? 3 : 1;
    if (S.tab === "teilen") return teilenMax();
    if (S.tab === "verstehen") return 6;
    if (S.tab === "tricks") return S.bsp ? S.bsp.s.length : 0;
    if (S.tab === "geteilt") return 4;
    if (S.tab === "familie") return 4;
    return 0;
}
function klick(e){
    const t = e.target.closest("[data-gegner],[data-x],[data-tab],[data-st],[data-schritt],[data-reihe],[data-zeile],[data-trick],[data-gtart],[data-gtrest],[data-ue],[data-ueart],[data-uereihe],[data-uealle],[data-gr],[data-gx],[data-szene],[data-emodus],[data-spr],[data-tmodus],[data-tszene],[data-trest],[data-allein],[data-taste],[data-tselbst],[data-eselbst],[data-eigen]");
    if (!t) return;
    const d = t.dataset;
    if (!d.eigen) S.eigFehler = null;
    if (d.gegner){ window.tbGegner(d.gegner); S.ue.allein = false; return zeichnen(); }
    if (d.allein){ S.ue.allein = true; S.ue.eingabe = ""; S.ue.status = null; S.ue.versuch = 0; return zeichnen(); }
    if (d.taste) return ueTaste(d.taste);
    if (d.eigen){
        const w = n => +((el.querySelector(`[data-eig="${n}"]`) || {}).value || "").replace(/\D/g, "");
        S.eigEingabe = [w(1) || "", w(2) || ""];
        S.eigFehler = eigenSetzen(d.eigen, w(1), w(2));
        zeichnen();
        if (!S.eigFehler && window.innerWidth < 900){ const B = el.querySelector("#ewB"); if (B) B.scrollIntoView({ behavior: "smooth", block: "start" }); }
        return;
    }
    if (d.tselbst){ S.tl.selbst = d.tselbst === "1"; S.schritt = 0; S.zz = null; return zeichnen(); }
    if (d.eselbst){ S.ein.selbst = d.eselbst === "1"; S.schritt = 0; S.zz = null; return zeichnen(); }
    if (d.tab){ S.tab = d.tab; S.schritt = 0; history.replaceState(null, "", location.pathname + location.search + "#1x1-" + S.tab); return zeichnen(); }
    if (d.szene){ S.ein.sz = d.szene; if (S.ein.modus !== "maloder") S.schritt = 0; return zeichnen(); }
    if (d.emodus){ S.ein.modus = d.emodus; S.schritt = 0; if (d.emodus === "maloder") maloderNeu(); return zeichnen(); }
    if (d.tmodus){ S.tl.modus = d.tmodus; if (d.tmodus === "frosch") S.tl.rest = false; teilenNeu(); return zeichnen(); }
    if (d.tszene){ S.tl.sz = d.tszene; S.schritt = 0; return zeichnen(); }
    if (d.trest){ S.tl.rest = !S.tl.rest; teilenNeu(); return zeichnen(); }
    if (d.spr){ S.sp = { n: +d.spr, k: 0, offen: 0, hopp: false }; return zeichnen(); }
    if (d.st){
        const k = d.st, x = +d.d;
        if (k === "tn" || k === "tg"){
            const t = S.tl;
            if (t.modus === "frosch"){ const q = Math.max(1, Math.round(t.n / t.g)); if (k === "tn") t.n = Math.max(1, Math.min(10, q + x)) * t.g; else { t.g = Math.max(2, Math.min(10, t.g + x)); t.n = q * t.g; } }
            else {
                const maxG = t.modus === "ver" ? 6 : 10, maxQ = t.modus === "ver" ? 10 : 8;
                if (k === "tg") t.g = Math.max(2, Math.min(maxG, t.g + x)); else t.n += x;
                t.n = Math.max(t.g, Math.min(60, t.g * maxQ + t.g - 1, t.n));
            }
        }
        if (k === "ea") S.ein.a = Math.max(1, Math.min(6, S.ein.a + x));
        if (k === "eb") S.ein.b = Math.max(1, Math.min(10, S.ein.b + x));
        if (k === "a") S.a = Math.max(1, Math.min(10, S.a + x));
        if (k === "b") S.b = Math.max(1, Math.min(10, S.b + x));
        if (k === "n") S.gt.n = Math.max(2, Math.min(100, S.gt.n + x));
        if (k === "g") S.gt.g = Math.max(2, Math.min(10, S.gt.g + x));
        if (k === "fa") S.fam.a = Math.max(1, Math.min(10, S.fam.a + x));
        if (k === "fb") S.fam.b = Math.max(1, Math.min(10, S.fam.b + x));
        S.schritt = 0; return zeichnen();
    }
    if (d.schritt !== undefined){ const i = +d.schritt; S.schritt = i < S.schritt ? i : i + 1; return zeichnen(); }
    if (d.reihe){ S.reihe = +d.reihe; S.offen = new Set(); S.kernOffen = false; S.zeigK = null; return zeichnen(); }
    if (d.zeile){ const k = +d.zeile; S.offen = S.offen || new Set(); if (S.offen.has(k)){ S.offen.delete(k); if (S.zeigK === k) S.zeigK = null; } else { S.offen.add(k); S.zeigK = k; } return zeichnen(); }
    if (d.trick){ S.trick = d.trick; S.bsp = null; S.schritt = 0; return zeichnen(); }
    if (d.gtart){ S.gt.art = d.gtart; S.schritt = 0; return zeichnen(); }
    if (d.gtrest){ S.gt.rest = !S.gt.rest; geteiltNeu(); S.schritt = 0; return zeichnen(); }
    if (d.ueart){ S.ue.art = d.ueart; S.ue.aufgabe = null; S.ue.zeigen = false; S.ue.eingabe = ""; S.ue.status = null; S.ue.versuch = 0; return zeichnen(); }
    if (d.uereihe){ const r = +d.uereihe, l = S.ue.reihen; const i = l.indexOf(r); i >= 0 ? l.splice(i, 1) : l.push(r); S.ue.aufgabe = null; S.ue.zeigen = false; S.ue.eingabe = ""; S.ue.status = null; S.ue.versuch = 0; return zeichnen(); }
    if (d.uealle){ if (d.uealle === "1") S.ue.reihen = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; else if (d.uealle === "schwer") S.ue.reihen = [3, 4, 6, 7, 8, 9]; else { S.ue.punkte = { k: 0, e: 0 }; S.ue.n = 0; } S.ue.aufgabe = null; S.ue.zeigen = false; S.ue.eingabe = ""; S.ue.status = null; S.ue.versuch = 0; return zeichnen(); }
    if (d.ue){
        if (d.ue === "zeigen") S.ue.zeigen = true;
        else { if (d.ue === "k") S.ue.punkte.k++; if (d.ue === "e") S.ue.punkte.e++; S.ue.n++; let n; do n = ueAufgabe(); while (S.ue.aufgabe && n.t === S.ue.aufgabe.t); S.ue.aufgabe = n; S.ue.zeigen = false; }
        return zeichnen();
    }
    if (d.gr){ const [a, b] = d.gr.split(",").map(Number); S.gr.auf = S.gr.auf || new Set(); S.gr.auf.add(d.gr); S.gr.wahl = S.gr.wahl && S.gr.wahl[0] === a && S.gr.wahl[1] === b ? null : [a, b]; S.gr.schritt = 0; return zeichnen(); }
    if (d.gx){
        const g = S.gr;
        if (d.gx === "weiter") g.schritt = Math.min(3, g.schritt + 1);
        if (d.gx === "alle") g.schritt = 3;
        if (d.gx === "zufall"){ g.wahl = [z(11, 19), z(2, 9)]; g.schritt = 0; }
        if (d.gx === "verdecken"){ g.verdeckt = !g.verdeckt; g.auf = new Set(); }
        return zeichnen();
    }
    const x = d.x;
    if (x === "zu") return schliessen();
    if (x === "voll") return window.vollbild && window.vollbild();
    if (x === "silben"){ LT_SILBEN.setzen(!LT_SILBEN.an()); return zeichnen(); }
    if (x === "weiter"){ S.schritt = Math.min(maxSchritte(), S.schritt + 1); return zeichnen(); }
    if (x === "alle"){ S.schritt = maxSchritte(); return zeichnen(); }
    if (x === "zurueck"){ S.schritt = 0; return zeichnen(); }
    if (x === "neu"){
        S.schritt = 0;
        if (S.tab === "verstehen"){ S.a = z(2, 9); S.b = z(2, 9); }
        if (S.tab === "teilen") teilenNeu();
        if (S.tab === "einstieg"){ if (S.ein.modus === "maloder") maloderNeu(); else { S.ein.a = z(2, 5); S.ein.b = z(2, 6); } }
        if (S.tab === "tricks") S.bsp = null;
        if (S.tab === "geteilt") geteiltNeu();
        if (S.tab === "familie") famNeu();
        return zeichnen();
    }
    if (x === "spWeiter"){ const p = S.sp; if (p.offen < p.k) p.offen++; else if (p.k < 10){ p.k++; p.hopp = true; } return zeichnen(); }
    if (x === "spAlle"){ S.sp.k = 10; S.sp.offen = 10; return zeichnen(); }
    if (x === "spVorn"){ S.sp.k = 0; S.sp.offen = 0; return zeichnen(); }
    if (x === "zzPruefen"){ if (S.zz){ S.zz.ergebnis = zzPruefen(); S.zz.geprueft = true; } return zeichnen(); }
    if (x === "zzNeu"){ S.zz = null; return zeichnen(); }
    if (x === "kern"){ S.kernOffen = true; return zeichnen(); }
    if (x === "wege"){ S.wegeZeigen = !S.wegeZeigen; return zeichnen(); }
    if (x === "reiheAlle"){ S.offen = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); return zeichnen(); }
    if (x === "reiheZu"){ S.offen = new Set(); S.kernOffen = false; S.zeigK = null; return zeichnen(); }
}
function oeffnen(tab){
    aufbauen();
    if (tab && TABS.some(t => t[0] === tab)) S.tab = tab;
    S.schritt = 0;
    el.classList.add("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "none";
    history.replaceState(null, "", location.pathname + location.search + "#1x1-" + S.tab);
    requestAnimationFrame(zeichnen);
}
function schliessen(){
    el.classList.remove("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "";
    history.replaceState(null, "", location.pathname + location.search);
}
window.tafel1x1 = { oeffnen, schliessen };
document.addEventListener("DOMContentLoaded", () => { const m = /^#1x1-(\w+)$/.exec(location.hash); if (m) oeffnen(m[1]); });
})();
