/* ===============================================================
   Spielerisch lesen & schreiben (Klasse 1/2, LRS) – auf Basis von tafel-erklaer.js
   Geheimschrift · Silbenzug · Wortregen · Rätsel-Schatzsuche · Reimpaare
   =============================================================== */
(function(){
"use strict";
const ET = window.ErklaerTafel; if (!ET) return;
const { wahl } = ET;
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nimm = l => l[Math.floor(Math.random() * l.length)];
const misch = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function zieher(liste){ let rest = []; return () => { if (!rest.length) rest = misch(liste); return rest.pop(); }; }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const richtig = () => { if (window.LT_AQUARIUM) window.LT_AQUARIUM.richtig(); };
function sprich(t){ try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; u.rate = .85; speechSynthesis.speak(u); } catch (x) {} }

const CSS = `
.ls{ display:flex; flex-direction:column; align-items:center; gap:14px; width:100%; margin:auto 0; }
.ek-bild:has(> .ls){ align-items:flex-start; overflow-y:auto; }
.ls-rueck{ border-radius:14px; padding:10px 14px; font-weight:800; font-size:clamp(16px,2.2vmin,24px); line-height:1.4; width:100%; box-sizing:border-box; max-width:760px; text-align:center; }
.ls-rueck.ok{ background:#e8f5ec; color:#1f5e3a; } .ls-rueck.nein{ background:#fdecea; color:#7a2a24; }
.ls-k{ font:900 18px "Nunito",sans-serif; border:0; border-radius:999px; padding:11px 22px; background:#2f4a1f; color:#fff; cursor:pointer; min-height:48px; }
.ls-k.hell{ background:#eef2f6; color:#2f4a1f; }
.ls-knoepfe{ display:flex; gap:8px; flex-wrap:wrap; justify-content:center; }
.ls-wort{ font:700 clamp(40px,9vmin,110px) "Andika","Nunito",sans-serif; color:#2f4a1f; letter-spacing:.04em; }
.ek.kreide .ls-wort{ color:#fdfaf1; }
/* Geheimschrift */
.gs-reihe{ display:flex; gap:10px; flex-wrap:wrap; justify-content:center; }
.gs-zeichen{ display:flex; flex-direction:column; align-items:center; gap:6px; }
.gs-zeichen .bild{ font-size:clamp(50px,9vmin,100px); line-height:1; background:#fff; border-radius:16px; padding:6px; box-shadow:0 2px 8px rgba(0,0,0,.08); }
.gs-zeichen .bu{ width:clamp(46px,7vmin,76px); height:clamp(52px,8vmin,84px); border:3px dashed #9aa8b4; border-radius:12px; display:flex; align-items:center; justify-content:center; font:700 clamp(30px,5.4vmin,58px) "Andika","Nunito",sans-serif; color:#d1342b; cursor:pointer; background:#fff; }
.gs-zeichen .bu.auf{ border-style:solid; border-color:#2e8b57; color:#1f6b39; background:#eaf6ee; }
.gs-zeichen input.bu{ text-align:center; padding:0; box-sizing:border-box; text-transform:uppercase; outline:none; caret-color:#2f4a1f; -webkit-appearance:none; appearance:none; }
.gs-zeichen input.bu::placeholder{ color:#d1342b; opacity:1; }
.gs-zeichen input.bu:focus{ border-style:solid; border-color:#2f4a1f; box-shadow:0 0 0 4px rgba(47,74,31,.18); }
.gs-zeichen input.bu:focus::placeholder{ color:transparent; }
.gs-zeichen input.bu.ziel{ border-style:solid; border-color:#e8a91c; background:#fff8dc; transform:scale(1.08); }
.gs-tabelle button.zieh{ touch-action:none; cursor:grab; user-select:none; -webkit-user-select:none; }
.gs-tabelle button.zieh.weg{ opacity:.35; }
.gs-geist{ position:fixed; z-index:99999; pointer-events:none; transform:translate(-50%,-60%) scale(1.15); display:flex; flex-direction:column; align-items:center; gap:2px; padding:6px 12px; border-radius:14px; background:#fff; box-shadow:0 10px 28px rgba(0,0,0,.25); font:800 clamp(18px,3vmin,28px) "Nunito",sans-serif; color:#2f4a1f; }
.gs-geist span{ font-size:1.5em; line-height:1; }
.gs-zeichen input.bu.falsch{ border-style:solid; border-color:#d1342b; background:#fdecea; color:#d1342b; animation:gsWackel .35s; }
@keyframes gsWackel{ 0%,100%{ transform:translateX(0); } 25%{ transform:translateX(-5px); } 75%{ transform:translateX(5px); } }
.gs-tabelle{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; max-width:900px; }
.gs-tabelle button{ display:flex; flex-direction:column; align-items:center; border:2px solid #e3e8ee; background:#fff; border-radius:12px; padding:4px 6px; cursor:pointer; min-width:54px; }
.gs-tabelle button span{ font-size:clamp(26px,4vmin,40px); line-height:1.1; }
.gs-tabelle button b{ font:700 16px "Andika","Nunito",sans-serif; color:#2f4a1f; }
.gs-tabelle.ohne b{ visibility:hidden; }
@media (max-width:700px){
  .gs-reihe{ flex-wrap:nowrap; gap:4px; width:100%; justify-content:center; }
  .gs-zeichen{ flex:0 1 auto; min-width:0; gap:4px; }
  .gs-zeichen .bild{ font-size:min(13vw, calc(84vw / var(--n, 5) - 12px)); padding:3px; border-radius:10px; }
  .gs-zeichen .bu{ width:min(12vw, calc(84vw / var(--n, 5) - 6px)); height:min(14vw, calc(90vw / var(--n, 5))); font-size:min(9vw, calc(60vw / var(--n, 5))); border-width:2px; }
  .gs-tabelle{ display:grid; grid-template-columns:repeat(6,1fr); gap:4px; width:100%; }
  .gs-tabelle button{ min-width:0; padding:2px; border-radius:10px; }
  .gs-tabelle button span{ font-size:24px; } .gs-tabelle button b{ font-size:13px; }
}
/* Silbenzug */
.sz-bahn{ position:relative; width:100%; overflow:hidden; padding:10px 0 26px; }
.sz-zug{ display:flex; align-items:flex-end; gap:6px; justify-content:center; transition:transform 1.6s ease-in; }
.sz-zug.fahrt{ transform:translateX(120%); }
.sz-lok{ font-size:clamp(70px,12vmin,130px); line-height:1; transform:scaleX(-1); }
.sz-wagen{ width:clamp(86px,13vmin,150px); height:clamp(62px,9vmin,100px); border:4px solid #5b6f84; border-radius:10px 10px 6px 6px; background:#fff; display:flex; align-items:center; justify-content:center; font:700 clamp(26px,4.8vmin,54px) "Andika","Nunito",sans-serif; position:relative; cursor:pointer; }
.sz-wagen::after{ content:""; position:absolute; bottom:-18px; left:14%; width:72%; height:14px; background:radial-gradient(circle at 15% 50%,#2f2a1f 6px,transparent 7px),radial-gradient(circle at 85% 50%,#2f2a1f 6px,transparent 7px); }
.sz-wagen.leer{ border-style:dashed; background:#f4f7fa; cursor:default; }
.sz-wagen.s0{ color:#1d5fa8; } .sz-wagen.s1{ color:#d1342b; }
.sz-schiene{ position:absolute; left:0; right:0; bottom:8px; height:6px; background:repeating-linear-gradient(90deg,#8d6e63 0 14px,#5d4037 14px 18px); border-radius:3px; }
.sz-karten{ display:flex; gap:10px; flex-wrap:wrap; justify-content:center; }
.sz-karten button{ font:700 clamp(26px,4.8vmin,54px) "Andika","Nunito",sans-serif; background:#fff4d6; border:3px solid #e6c56a; color:#2f4a1f; border-radius:14px; padding:.05em .45em; cursor:pointer; }
.sz-karten button.weg{ visibility:hidden; }
/* Wortregen */
.wr-feld{ position:relative; width:min(100%,900px); height:clamp(260px,44vh,520px); background:linear-gradient(#e3f2ff,#f7fbff); border-radius:20px; overflow:hidden; border:3px solid #c9d6e3; touch-action:manipulation; }
.wr-b{ position:absolute; top:-70px; width:clamp(54px,8vmin,80px); height:clamp(54px,8vmin,80px); border-radius:50%; background:#fff; border:3px solid #2f78d0; color:#2f4a1f; font:700 clamp(28px,5vmin,48px) "Andika","Nunito",sans-serif; display:flex; align-items:center; justify-content:center; cursor:pointer; animation:wrFall linear forwards; box-shadow:0 4px 10px rgba(0,0,0,.12); user-select:none; }
@keyframes wrFall{ to{ transform:translateY(calc(44vh + 140px)); } }
.wr-b.falsch{ border-color:#d1342b; background:#fdecea; animation-play-state:paused; }
.wr-ziel{ display:flex; gap:8px; justify-content:center; align-items:center; flex-wrap:wrap; }
.wr-ziel span{ width:clamp(50px,7.6vmin,80px); height:clamp(58px,8.6vmin,90px); border-bottom:5px solid #2f4a1f; display:flex; align-items:center; justify-content:center; font:700 clamp(34px,6vmin,64px) "Andika","Nunito",sans-serif; color:#2f4a1f; }
.wr-ziel .bild{ font-size:clamp(60px,10vmin,110px); border:0; width:auto; margin-right:14px; }
/* Schatzsuche */
.sch-weg{ display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:center; }
.sch-weg span{ width:clamp(40px,6vmin,62px); aspect-ratio:1; border-radius:50%; background:#f3dca2; border:3px solid #d6b56a; display:flex; align-items:center; justify-content:center; font-size:clamp(22px,3.6vmin,36px); }
.sch-weg span.da{ background:#2e8b57; border-color:#1f5e3a; }
.sch-weg .ziel{ background:none; border:0; font-size:clamp(40px,7vmin,72px); width:auto; }
.sch-raetsel{ font:700 clamp(24px,4.4vmin,52px) "Andika","Nunito",sans-serif; color:#1f2d36; text-align:center; line-height:1.35; max-width:900px; background:#fff8e1; border-radius:18px; padding:12px 20px; border:3px dashed #e0b84d; }
.ek.kreide .sch-raetsel{ background:rgba(255,255,255,.08); color:#fdfaf1; }
.ls-bilder{ display:flex; gap:14px; flex-wrap:wrap; justify-content:center; }
.ls-bilder button{ font-size:clamp(60px,11vmin,120px); line-height:1; border:4px solid #c9d6e3; background:#fff; border-radius:20px; padding:8px 14px; cursor:pointer; }
.ls-bilder button.ok{ border-color:#2e8b57; background:#e8f5ec; } .ls-bilder button.nein{ border-color:#d1342b; background:#fdecea; opacity:.7; }
.ls-bilder button small{ display:block; font:700 clamp(16px,2.4vmin,24px) "Andika","Nunito",sans-serif; color:#2f4a1f; }
.sch-schatz{ font-size:clamp(90px,18vmin,200px); animation:schAuf 1s ease-out; }
@keyframes schAuf{ from{ transform:scale(.2) rotate(-20deg); opacity:0; } }
`;
let cssDa = false;
function css(){ if (cssDa) return; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); cssDa = true; }
const rueck = r => r ? `<div class="ls-rueck ${r.ok ? "ok" : "nein"}">${r.text}</div>` : "";

/* ---------- Geheimschrift (Anlaut-Bilder) ---------- */
const CODE = { A: ["🍎", "Apfel"], B: ["⚽", "Ball"], D: ["🦖", "Dino"], E: ["🦆", "Ente"], F: ["🐟", "Fisch"], G: ["🥒", "Gurke"], H: ["🐇", "Hase"], I: ["🦔", "Igel"], J: ["🧥", "Jacke"], K: ["🐈", "Katze"],
    L: ["🦁", "Löwe"], M: ["🐁", "Maus"], N: ["👃", "Nase"], O: ["👂", "Ohr"], P: ["🐧", "Pinguin"], R: ["🚀", "Rakete"], S: ["☀️", "Sonne"], T: ["🍅", "Tomate"], U: ["🕐", "Uhr"], V: ["🐦", "Vogel"], W: ["☁️", "Wolke"], Z: ["🦓", "Zebra"] };
const GEHEIM = ["OMA", "OPA", "MAMA", "PAPA", "AUTO", "HUND", "MAUS", "ROSE", "NASE", "SOFA", "LAMPE", "NEST", "ZELT", "TIGER", "SALAT", "BANANE", "PIRAT", "ESEL", "IGEL", "ZUG", "WAL", "KUH", "BIENE", "REGEN", "TOMATE", "MELONE", "BLUME", "WOLKE", "BURG", "SONNE"];
const zg = zieher(GEHEIM);
const GS = { kap: "geheim", geheim: { art: "lesen", wort: "", auf: [], ein: [], r: null, tabelle: "1" }, zug: null, regen: { stufe: "1" }, schatz: null, reim: null };
const K = {};
K.geheim = () => {
    const s = GS.geheim; if (!s.wort) s.wort = zg();
    const lesen = s.art === "lesen", w = s.wort;
    const tabelle = `<div class="gs-tabelle ${s.tabelle === "1" ? "" : "ohne"}">${Object.entries(CODE).map(([b, [bild, n]]) => `<button ${lesen ? `data-zieh="${b}" class="zieh"` : `data-x="c:${b}"`} title="${n}"><span>${bild}</span><b>${b}</b></button>`).join("")}</div>`;
    if (lesen){
        const alle = s.auf.length === w.length;
        return { frage: "Geheimschrift! Jedes Bild steht für seinen Anfangslaut. Wie heißt das geheime Wort? Tippe die Buchstaben ein oder zieh sie von unten in die Kästchen.",
            bild: `<div class="ls"><div class="gs-reihe" style="--n:${w.length}">${[...w].map((b, i) => `<div class="gs-zeichen"><div class="bild">${CODE[b][0]}</div><input class="bu ${s.auf.includes(i) ? "auf" : ""}" data-i="${i}" value="${s.auf.includes(i) ? b : ""}" placeholder="?" maxlength="2" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" enterkeyhint="next" aria-label="Buchstabe ${i + 1}" ${s.auf.includes(i) ? "readonly" : ""}></div>`).join("")}</div>
                ${alle ? `<div class="ls-wort">${w[0] + w.slice(1).toLowerCase()}</div>` : ""}
                <div class="ls-knoepfe"><button class="ls-k hell" data-a="alleauf">alle Buchstaben zeigen</button></div>${tabelle}</div>`,
            nachher: (el, api) => {
                const felder = [...el.querySelectorAll(".gs-reihe input.bu")];
                const naechstes = i => { const f = felder.find(x => +x.dataset.i > i && !x.readOnly) || felder.find(x => !x.readOnly); if (f) f.focus(); };
                const setze = (f, v, fokus) => {
                    const i = +f.dataset.i;
                    f.value = v; f.classList.remove("falsch");
                    if (!v || f.readOnly) return;
                    if (v === w[i]){
                        if (!s.auf.includes(i)) s.auf.push(i);
                        f.readOnly = true; f.classList.add("auf");
                        if (s.auf.length === w.length){ richtig(); api.zeichnen(); }
                        else if (fokus) naechstes(i);
                    } else {
                        void f.offsetWidth; f.classList.add("falsch");
                        setTimeout(() => { if (!f.readOnly){ f.value = ""; f.classList.remove("falsch"); } }, 900);
                    }
                };
                /* Buchstaben aus der Tabelle ziehen oder antippen */
                let zuletzt = null;
                felder.forEach(f => f.addEventListener("focus", () => { zuletzt = f; }));
                const zielFeld = () => (zuletzt && !zuletzt.readOnly ? zuletzt : felder.find(x => !x.readOnly));
                el.querySelectorAll(".gs-tabelle button[data-zieh]").forEach(k => {
                    k.addEventListener("pointerdown", e => {
                        if (e.button > 0) return;
                        e.preventDefault();
                        const b = k.dataset.zieh, x0 = e.clientX, y0 = e.clientY;
                        let geist = null, ueber = null;
                        const weg = ev => {
                            const dx = ev.clientX - x0, dy = ev.clientY - y0;
                            if (!geist && Math.hypot(dx, dy) > 8){
                                geist = document.createElement("div"); geist.className = "gs-geist"; geist.innerHTML = k.innerHTML; document.body.appendChild(geist);
                                k.classList.add("weg");
                            }
                            if (!geist) return;
                            geist.style.left = ev.clientX + "px"; geist.style.top = ev.clientY + "px";
                            const t = document.elementFromPoint(ev.clientX, ev.clientY), f = t && t.closest && t.closest(".gs-reihe input.bu");
                            if (ueber && ueber !== f) ueber.classList.remove("ziel");
                            ueber = f && !f.readOnly ? f : null; if (ueber) ueber.classList.add("ziel");
                        };
                        const los = ev => {
                            window.removeEventListener("pointermove", weg); window.removeEventListener("pointerup", los); window.removeEventListener("pointercancel", los);
                            k.classList.remove("weg");
                            if (geist){ geist.remove(); if (ueber){ ueber.classList.remove("ziel"); setze(ueber, b, false); } }
                            else { const f = zielFeld(); if (f) setze(f, b, true); }
                        };
                        window.addEventListener("pointermove", weg); window.addEventListener("pointerup", los); window.addEventListener("pointercancel", los);
                    });
                });
                felder.forEach(f => {
                    const i = +f.dataset.i;
                    f.addEventListener("input", () => setze(f, (f.value || "").toUpperCase().replace(/[^A-ZÄÖÜ]/g, "").slice(-1), true));
                    f.addEventListener("keydown", e => {
                        if (e.key === "Backspace" && !f.value){ const v = felder.filter(x => +x.dataset.i < i && !x.readOnly).pop(); if (v){ e.preventDefault(); v.focus(); } }
                        if (e.key === "ArrowRight"){ const n = felder[i + 1]; if (n) n.focus(); }
                        if (e.key === "ArrowLeft"){ const n = felder[i - 1]; if (n) n.focus(); }
                    });
                });
            },
            merke: `<b>Merke</b>Sag jedes Bild laut und hör auf den <b>ersten Laut</b>: 🐁 Maus → M, 🍎 Apfel → A … Dann die Laute zusammenziehen!`,
            regler: wahl("art", [["lesen", "Geheimschrift lesen"], ["schreiben", "selbst schreiben"]], s.art) + wahl("tabelle", [["1", "Tabelle mit Buchstaben"], ["0", "Tabelle ohne Buchstaben"]], s.tabelle), schritte: [] };
    }
    return { frage: `Schreib das Wort in Geheimschrift: Tippe die Bilder in der richtigen Reihenfolge an.`,
        bild: `<div class="ls"><div class="ls-wort">${w[0] + w.slice(1).toLowerCase()}</div>
            <div class="gs-reihe" style="--n:${w.length}">${[...w].map((b, i) => `<div class="gs-zeichen"><div class="bild" ${s.ein[i] ? `data-x="e:${i}"` : ""} style="min-width:1.2em;min-height:1.1em;${s.ein[i] ? "" : "background:#f4f7fa;border:3px dashed #9aa8b4"}">${s.ein[i] ? CODE[s.ein[i]][0] : ""}</div></div>`).join("")}</div>
            ${rueck(s.r)}${tabelle}</div>`,
        merke: `<b>Merke</b>Sprich das Wort langsam: Welchen Laut hörst du zuerst? Such das Bild, das genauso anfängt. Dann der nächste Laut …`,
        regler: wahl("art", [["lesen", "Geheimschrift lesen"], ["schreiben", "selbst schreiben"]], s.art) + wahl("tabelle", [["1", "Tabelle mit Buchstaben"], ["0", "Tabelle ohne Buchstaben"]], s.tabelle), schritte: [] };
};
K.geheim.x = (x, t, api) => {
    const s = GS.geheim, [a, v] = x.split(":");
    if (a === "a"){ if (!s.auf.includes(+v)) s.auf.push(+v); if (s.auf.length === s.wort.length) richtig(); }
    if (a === "c" && s.ein.length < s.wort.length && !(s.r && s.r.ok)){
        s.ein.push(v); s.r = null;
        if (s.ein.length === s.wort.length){ const ok = s.ein.join("") === s.wort; if (ok) richtig(); s.r = ok ? { ok: true, text: "Richtig verschlüsselt ✓ Kann die Klasse es zurücklesen?" } : { ok: false, text: `Noch nicht ganz. Tippe ein falsches Bild an, um es wegzunehmen.` }; }
    }
    if (a === "e"){ s.ein.splice(+v); s.r = null; }
    api.zeichnen();
};
K.geheim.knopf = (a, t, api) => { if (a === "alleauf"){ GS.geheim.auf = [...GS.geheim.wort].map((_, i) => i); api.zeichnen(); } };
K.geheim.neu = () => { const s = GS.geheim; s.wort = zg(); s.auf = []; s.ein = []; s.r = null; };
K.geheim.set = () => K.geheim.neu();

/* ---------- Silbenzug ---------- */
const ZUG = ["Ba-na-ne", "To-ma-te", "Ra-ke-te", "Me-lo-ne", "Lo-ko-mo-ti-ve", "Scho-ko-la-de", "Ka-nin-chen", "Pa-pa-gei", "Schmet-ter-ling", "Zi-tro-ne", "Ta-fel", "Ho-se", "Blu-me", "Son-ne", "Kat-ze",
    "Mar-me-la-de", "Ei-sen-bahn", "Kro-ko-dil", "Te-le-fon", "Hub-schrau-ber", "Re-gen-bo-gen", "Ba-de-wan-ne", "Pin-sel", "Ap-fel", "Gi-raf-fe", "Pi-ra-ten-schiff"];
const zz = zieher(ZUG);
function zugNeu(){ const w = zz(), t = w.split("-"); let k = misch(t); let n = 0; while (k.join("-") === w && n++ < 10) k = misch(t); GS.zug = { w, teile: t, karten: k, wagen: [], r: null, fahrt: false }; }
K.zug = () => {
    if (!GS.zug) zugNeu();
    const s = GS.zug;
    const wagen = s.teile.map((_, i) => s.wagen[i] != null ? `<div class="sz-wagen s${i % 2}" data-x="w:${i}">${esc(s.karten[s.wagen[i]])}</div>` : `<div class="sz-wagen leer"></div>`).join("");
    return { frage: "Der Silbenzug fährt erst ab, wenn die Silben in der richtigen Reihenfolge in den Wagen sitzen!",
        bild: `<div class="ls"><div class="sz-bahn"><div class="sz-zug ${s.fahrt ? "fahrt" : ""}">${wagen}<div class="sz-lok">🚂</div></div><div class="sz-schiene"></div></div>
            <div class="sz-karten">${s.karten.map((k, i) => `<button data-x="k:${i}" class="${s.wagen.includes(i) ? "weg" : ""}">${esc(k)}</button>`).join("")}</div>
            <button class="ls-k hell" data-a="vorlesen">🔊 Wort anhören</button>${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Sprich das Wort in Silben und klatsch leise mit: <b>${s.teile.length}</b> Silben – <b>${s.teile.length}</b> Wagen. Welche Silbe kommt zuerst?`, schritte: [] };
};
K.zug.x = (x, t, api) => {
    const s = GS.zug, [a, v] = x.split(":"); if (s.fahrt) return;
    if (a === "k" && !s.wagen.includes(+v)){ const frei = s.teile.findIndex((_, i) => s.wagen[i] == null); if (frei >= 0) s.wagen[frei] = +v; }
    if (a === "w"){ s.wagen[+v] = null; }
    s.r = null;
    if (s.teile.every((_, i) => s.wagen[i] != null)){
        const ok = s.wagen.map(i => s.karten[i]).join("-") === s.w;
        if (ok){ richtig(); s.r = { ok: true, text: `Tschu-tschu ✓ <b>${s.teile.join("")}</b>` }; api.zeichnen(); setTimeout(() => { s.fahrt = true; api.zeichnen(); setTimeout(() => { zugNeu(); api.zeichnen(); }, 1900); }, 400); return; }
        s.r = { ok: false, text: "So fährt der Zug noch nicht los. Tippe einen Wagen an, dann springt die Silbe zurück." };
    }
    api.zeichnen();
};
K.zug.knopf = (a) => { if (a === "vorlesen") sprich(GS.zug.teile.join("")); };
K.zug.neu = () => zugNeu();

/* ---------- Wortregen: fallende Buchstaben fangen ---------- */
const REGEN = [["Ball", "⚽"], ["Haus", "🏠"], ["Hund", "🐕"], ["Maus", "🐁"], ["Baum", "🌳"], ["Mond", "🌙"], ["Auto", "🚗"], ["Eis", "🍦"], ["Fisch", "🐟"], ["Hase", "🐇"], ["Kuh", "🐄"], ["Uhr", "🕐"], ["Igel", "🦔"],
    ["Ente", "🦆"], ["Sonne", "☀️"], ["Apfel", "🍎"], ["Rose", "🌹"], ["Katze", "🐈"], ["Zebra", "🦓"], ["Nase", "👃"], ["Ohr", "👂"], ["Hut", "👒"], ["Zug", "🚆"]];
const zr = zieher(REGEN);
let regenTimer = null;
function regenStop(){ clearInterval(regenTimer); regenTimer = null; }
K.regen = () => {
    const s = GS.regen; if (!s.w) { s.w = zr(); s.pos = 0; }
    const [w, bild] = s.w, fertig = s.pos >= w.length;
    return { frage: "Wortregen! Fang die Buchstaben in der richtigen Reihenfolge – tippe sie an, bevor sie unten sind.",
        bild: `<div class="ls"><div class="wr-ziel"><span class="bild">${bild}</span>${[...w].map((b, i) => `<span>${i < s.pos ? esc(b) : ""}</span>`).join("")}</div>
            <div class="wr-feld" id="wrFeld">${fertig ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:clamp(60px,12vmin,130px)">🎉</div>` : ""}</div>
            ${fertig ? rueck({ ok: true, text: `Gefangen ✓ <b>${w}</b>` }) : ""}</div>`,
        merke: `<b>Merke</b>Sprich das Wort langsam: Welcher Laut kommt als Nächstes? Nur den richtigen Buchstaben fangen! Nomen fangen mit einem <b>großen</b> Buchstaben an.`,
        regler: wahl("stufe", [["1", "langsam"], ["2", "mittel"], ["3", "schnell"]], s.stufe), schritte: [],
        nachher: (el, api) => {
            regenStop(); if (fertig) return;
            const feld = el.querySelector("#wrFeld"); if (!feld) return;
            const tempo = { "1": 7.5, "2": 5.5, "3": 4 }[s.stufe];
            const abc = "ABDEFGHIKLMNOPRSTUWZ";
            const spawn = () => {
                if (!document.body.contains(feld) || feld.offsetParent === null){ regenStop(); return; }
                const soll = w[s.pos];
                const bu = Math.random() < .45 ? soll : (Math.random() < .5 ? nimm(abc) : nimm(abc).toLowerCase());
                const zeichen = s.pos === 0 ? bu.toUpperCase() : (bu === soll ? soll : bu.toLowerCase());
                const d = document.createElement("div"); d.className = "wr-b"; d.textContent = zeichen;
                d.style.left = zuf(4, 88) + "%"; d.style.animationDuration = tempo + "s";
                d.addEventListener("pointerdown", e => {
                    e.preventDefault(); e.stopPropagation();
                    if (d.textContent === w[s.pos]){
                        const box = el.querySelectorAll(".wr-ziel span:not(.bild)")[s.pos]; if (box) box.textContent = d.textContent;
                        s.pos++; d.remove();
                        if (s.pos >= w.length){ richtig(); regenStop(); api.zeichnen(); }
                    }
                    else { d.classList.add("falsch"); setTimeout(() => d.remove(), 500); }
                });
                d.addEventListener("animationend", () => d.remove());
                feld.appendChild(d);
            };
            spawn(); regenTimer = setInterval(spawn, { "1": 1300, "2": 1000, "3": 750 }[s.stufe]);
        } };
};
K.regen.neu = () => { GS.regen.w = zr(); GS.regen.pos = 0; };
K.regen.set = () => {};

/* ---------- Rätsel-Schatzsuche ---------- */
const RAETSEL = [
    ["Ich bin gelb und krumm. Affen essen mich gern.", "🍌", "Banane", ["🍋", "🥕"]], ["Ich bin rund und hüpfe. Man kann mich werfen und fangen.", "⚽", "Ball", ["🍊", "🎈"]],
    ["Ich scheine am Tag hell am Himmel.", "☀️", "Sonne", ["🌙", "⭐"]], ["Ich leuchte in der Nacht. Manchmal bin ich ganz rund.", "🌙", "Mond", ["☀️", "💡"]],
    ["Ich habe lange Ohren und hoppele über die Wiese.", "🐇", "Hase", ["🐈", "🐁"]], ["Ich lebe im Wasser und habe Flossen.", "🐟", "Fisch", ["🦆", "🐸"]],
    ["Ich bin kalt und süß. Im Sommer schlecke ich gern.", "🍦", "Eis", ["🍰", "🧊"]], ["Ich habe Stacheln und rolle mich zusammen.", "🦔", "Igel", ["🐢", "🦊"]],
    ["Ich habe vier Räder und fahre auf der Straße.", "🚗", "Auto", ["🚲", "🚆"]], ["Ich zeige dir, wie spät es ist.", "🕐", "Uhr", ["📅", "🔔"]],
    ["Ich bin weiß und kalt. Ich falle im Winter vom Himmel.", "❄️", "Schnee", ["☁️", "💧"]], ["Ich bin orange und lang. Hasen knabbern mich gern.", "🥕", "Möhre", ["🌽", "🍊"]],
    ["Ich gebe Milch und mache „Muh“.", "🐄", "Kuh", ["🐑", "🐖"]], ["Ich bin rot und rund. Ich wachse am Baum.", "🍎", "Apfel", ["🍅", "🍒"]],
    ["Man zieht mich an die Füße an.", "👟", "Schuh", ["🧦", "🧤"]], ["Ich fliege durch die Luft und singe.", "🐦", "Vogel", ["🦋", "✈️"]],
];
const zra = zieher(RAETSEL), SCHRITTE = 6;
const ART = { Banane: "Die", Sonne: "Die", Uhr: "Die", "Möhre": "Die", Kuh: "Die", Eis: "Das", Auto: "Das" };
function raetselNeu(){ const r = zra(); return { r, opts: misch([r[1]].concat(r[3])), wahl: null }; }
K.schatz = () => {
    if (!GS.schatz) GS.schatz = { stand: 0, q: raetselNeu() };
    const s = GS.schatz, fertig = s.stand >= SCHRITTE, q = s.q, f = q.wahl != null;
    const weg = `<div class="sch-weg">${Array.from({ length: SCHRITTE }, (_, i) => `<span class="${i < s.stand ? "da" : ""}">${i < s.stand ? "👣" : ""}</span>`).join("")}<span class="ziel">${fertig ? "🎁" : "🗝️"}</span></div>`;
    if (fertig) return { frage: "Geschafft! Ihr habt alle Rätsel gelöst.", bild: `<div class="ls">${weg}<div class="sch-schatz">💎</div><div class="ls-wort" style="font-size:clamp(30px,6vmin,70px)">Der Schatz gehört euch!</div><button class="ls-k" data-a="nochmal">Neue Schatzsuche</button></div>`, schritte: [] };
    const ok = f && q.wahl === q.r[1];
    return { frage: "Rätsel-Schatzsuche: Lies das Rätsel. Jede richtige Lösung ist ein Schritt näher am Schatz!",
        bild: `<div class="ls">${weg}<div class="sch-raetsel">${esc(q.r[0])}<br><b>Was bin ich?</b></div>
            <div class="ls-bilder">${q.opts.map(o => `<button data-x="b:${o}" class="${f ? (o === q.r[1] ? "ok" : o === q.wahl ? "nein" : "") : ""}">${o}${f && o === q.r[1] ? `<small>${q.r[2]}</small>` : ""}</button>`).join("")}</div>
            ${f ? `${rueck(ok ? { ok: true, text: `Richtig ✓ ${ART[q.r[2]] || "Der"} ${q.r[2]}!` } : { ok: false, text: `Lies noch einmal genau – es ist ${(ART[q.r[2]] || "der").toLowerCase()} ${q.r[2]}.` })}<button class="ls-k" data-a="naechstes">Nächstes Rätsel ▶</button>` : ""}</div>`,
        merke: `<b>Merke</b>Lies das ganze Rätsel. Jeder Satz verrät etwas: Farbe, Form, was es tut. Erst wenn alles passt, ist es die Lösung.`, schritte: [] };
};
K.schatz.x = (x, t, api) => { const s = GS.schatz; if (s.q.wahl != null) return; s.q.wahl = x.slice(2); if (s.q.wahl === s.q.r[1]){ s.stand++; richtig(); } api.zeichnen(); };
K.schatz.knopf = (a, t, api) => { const s = GS.schatz; if (a === "naechstes"){ s.q = raetselNeu(); api.zeichnen(); } if (a === "nochmal"){ GS.schatz = null; api.zeichnen(); } };
K.schatz.neu = () => { if (GS.schatz) GS.schatz.q = raetselNeu(); };

/* ---------- Reimpaare ---------- */
const REIME = [["Maus", "🐁", "Haus", "🏠"], ["Hase", "🐇", "Nase", "👃"], ["Hund", "🐕", "Mund", "👄"], ["Rose", "🌹", "Hose", "👖"], ["Kuh", "🐄", "Schuh", "👟"], ["Tanne", "🌲", "Kanne", "🫖"],
    ["Bein", "🦵", "Stein", "🪨"], ["Hahn", "🐓", "Zahn", "🦷"], ["Sand", "🏖️", "Hand", "✋"], ["Ziege", "🐐", "Fliege", "🪰"],
    ["Wal", "🐋", "Schal", "🧣"], ["Bär", "🐻", "Meer", "🌊"], ["Igel", "🦔", "Spiegel", "🪞"]];
const zre = zieher(REIME);
function reimNeu(){ const p = zre(), andere = misch(REIME.filter(x => x !== p)).slice(0, 2).map(x => [x[2], x[3]]); return { p, opts: misch([[p[2], p[3]]].concat(andere)), wahl: null }; }
K.reim = () => {
    if (!GS.reim) GS.reim = reimNeu();
    const s = GS.reim, [w, b, rw] = s.p, f = s.wahl != null;
    return { frage: "Was reimt sich? Sprich die Wörter laut – das Ende muss gleich klingen.",
        bild: `<div class="ls"><div class="ls-bilder"><button style="cursor:default">${b}<small>${w}</small></button></div><div class="ls-wort" style="font-size:clamp(28px,5vmin,56px)">reimt sich auf …</div>
            <div class="ls-bilder">${s.opts.map(([o, ob]) => `<button data-x="r:${o}" class="${f ? (o === rw ? "ok" : o === s.wahl ? "nein" : "") : ""}">${ob}<small>${s.wahl != null ? o : ""}</small></button>`).join("")}</div>
            ${f ? rueck(s.wahl === rw ? { ok: true, text: `Richtig ✓ ${w} – ${rw}` } : { ok: false, text: `Hör noch mal: ${w} – ${rw}. Das Ende klingt gleich.` }) : ""}
            <button class="ls-k hell" data-a="hoer">🔊 Wörter anhören</button></div>`,
        merke: `<b>Merke</b>Wörter reimen sich, wenn sie am Ende gleich klingen: M<b>aus</b> – H<b>aus</b>. Nur der Anfang ist anders.`, schritte: [] };
};
K.reim.x = (x, t, api) => { const s = GS.reim; if (s.wahl != null) return; s.wahl = x.slice(2); if (s.wahl === s.p[2]) richtig(); api.zeichnen(); };
K.reim.knopf = (a) => { if (a === "hoer"){ const s = GS.reim; sprich(s.p[0] + "? " + s.opts.map(o => o[0]).join(", ")); } };
K.reim.neu = () => { GS.reim = reimNeu(); };

const lesespiele = ET.neu({ id: "lesespiele", titel: "Spielerisch lesen & schreiben", unter: "Klasse 1/2 · LRS", hash: "lesespiele", speicher: "lt-lesespiele",
    kapitel: [["geheim", "Geheimschrift"], ["zug", "Silbenzug"], ["regen", "Wortregen"], ["schatz", "Rätsel-Schatzsuche"], ["reim", "Reimpaare"]], K, S: GS, aufgebaut: css });
// Regen anhalten, wenn das Tafelbild geschlossen wird
const zu = lesespiele.schliessen; lesespiele.schliessen = () => { regenStop(); zu(); };
window.tafelLesespiele = lesespiele;
})();
