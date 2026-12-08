/* ===============================================================
   Deutsch-Tafelbilder: Rechtschreibung (auf Basis von tafel-erklaer.js)
   Silben-Werkstatt · Rechtschreib-Detektiv · Satzzeichen · Wörterbuch
   Alles zum Antippen an der Tafel – die Klasse sagt zuerst, dann prüfen.
   =============================================================== */
(function(){
"use strict";
const ET = window.ErklaerTafel; if (!ET) return;
const { L, wahl } = ET;
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nimm = l => l[Math.floor(Math.random() * l.length)];
const misch = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// nächstes Element aus einer gemischten Liste, ohne gleich zu wiederholen
function zieher(liste){ let rest = []; return () => { if (!rest.length) rest = misch(liste); return rest.pop(); }; }

const CSS = `
.rs-wort{ display:flex; flex-wrap:wrap; justify-content:center; align-items:flex-end; gap:0; font:700 clamp(40px,9vmin,120px) "Andika","Nunito",sans-serif; color:#2f4a1f; line-height:1.15; }
.rs-b{ display:inline-block; padding:0 .02em; }
.rs-luecke{ display:inline-flex; align-items:center; justify-content:center; width:.42em; align-self:stretch; cursor:pointer; position:relative; }
.rs-luecke::before{ content:""; width:.06em; height:70%; border-radius:4px; background:#d6dee6; transition:background .15s; }
.rs-luecke:hover::before{ background:#9aa8b4; }
.rs-luecke.an::before{ background:#d1342b; width:.09em; height:95%; }
.rs-silben{ display:flex; flex-wrap:wrap; justify-content:center; gap:.08em; font:700 clamp(40px,9vmin,120px) "Andika","Nunito",sans-serif; line-height:1.1; }
.rs-silbe{ padding:0 .06em .14em; border-bottom:.08em solid currentColor; border-radius:0 0 50% 50% / 0 0 .45em .45em; }
.rs-silbe.s0{ color:#1d5fa8; } .rs-silbe.s1{ color:#d1342b; }
.ek.kreide .rs-silbe.s0{ color:#9cc8ff; } .ek.kreide .rs-silbe.s1{ color:#ff9b8f; }
.rs-karten{ display:flex; flex-wrap:wrap; justify-content:center; gap:12px; min-height:1.4em; }
.rs-karte{ font:700 clamp(28px,6vmin,72px) "Andika","Nunito",sans-serif; background:#fff4d6; border:3px solid #e6c56a; color:#2f4a1f; border-radius:16px; padding:.08em .4em; cursor:pointer; min-width:1.6em; text-align:center; }
.rs-karte.leer{ background:transparent; border-style:dashed; border-color:#c9d6e3; color:transparent; cursor:default; }
.rs-leiste{ display:flex; flex-wrap:wrap; justify-content:center; gap:6px; min-height:clamp(60px,10vmin,110px); border-bottom:4px solid #c9d6e3; padding:6px 12px; border-radius:6px; }
.ek.kreide .rs-karte{ background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.4); color:#fdfaf1; }
.rs-buchst{ cursor:pointer; border-radius:.12em; padding:0 .03em; }
.rs-buchst.an{ background:#ffe08a; color:#b8460e; }
.ek.kreide .rs-buchst.an{ background:rgba(255,224,138,.35); color:#ffe08a; }
.rs-rueck{ border-radius:14px; padding:10px 14px; font-weight:800; font-size:clamp(15px,2.1vmin,22px); line-height:1.4; width:100%; box-sizing:border-box; }
.rs-rueck.ok{ background:#e8f5ec; color:#1f5e3a; border-left:6px solid #2e8b57; }
.rs-rueck.nein{ background:#fdecea; color:#7a2a24; border-left:6px solid #d1342b; }
.ek.kreide .rs-rueck.ok{ background:rgba(46,139,87,.25); color:#e6f5ea; } .ek.kreide .rs-rueck.nein{ background:rgba(209,52,43,.25); color:#fde3e0; }
.rs-spalte{ display:flex; flex-direction:column; align-items:center; gap:14px; width:100%; }
.rs-pruef{ font:900 18px "Nunito",sans-serif; border:0; border-radius:999px; padding:12px 24px; background:#2f4a1f; color:white; cursor:pointer; min-height:48px; }
.ek.kreide .rs-pruef{ background:#f3efe3; color:#24403a; }
.rs-wahl{ display:flex; flex-wrap:wrap; justify-content:center; gap:12px; }
.rs-wahl button{ font:700 clamp(26px,5.4vmin,60px) "Andika","Nunito",sans-serif; min-width:2.2em; border:3px solid #c9d6e3; background:white; color:#2f4a1f; border-radius:18px; padding:.06em .5em; cursor:pointer; }
.rs-wahl button.ok{ border-color:#2e8b57; background:#e8f5ec; } .rs-wahl button.nein{ border-color:#d1342b; background:#fdecea; }
.ek.kreide .rs-wahl button{ background:rgba(255,255,255,.08); color:#fdfaf1; border-color:rgba(255,255,255,.3); }
.rs-gross{ font:700 clamp(40px,9vmin,120px) "Andika","Nunito",sans-serif; color:#2f4a1f; text-align:center; line-height:1.15; }
.ek.kreide .rs-gross, .ek.kreide .rs-wort{ color:#fdfaf1; }
.rs-gross .gap{ display:inline-block; min-width:1.1em; border-bottom:.07em solid #d1342b; color:#d1342b; text-align:center; }
.rs-satz{ display:flex; flex-wrap:wrap; justify-content:center; align-items:baseline; gap:.32em .3em; font:700 clamp(24px,4.6vmin,58px) "Andika","Nunito",sans-serif; color:#2f4a1f; line-height:1.5; max-width:1100px; }
.ek.kreide .rs-satz{ color:#fdfaf1; }
.rs-satz .w{ cursor:pointer; border-radius:.18em; padding:0 .08em; }
.rs-satz .w.an{ background:#ffe08a; }
.ek.kreide .rs-satz .w.an{ background:rgba(255,224,138,.3); }
.rs-satz .w.falsch{ outline:3px solid #d1342b; } .rs-satz .w.richtig{ outline:3px solid #2e8b57; }
.rs-slot{ display:inline-flex; align-items:center; justify-content:center; min-width:.7em; height:1.15em; border:2px dashed #c9d6e3; border-radius:.2em; cursor:pointer; color:#d1342b; font-weight:900; margin:0 -.08em; }
.rs-slot.voll{ border-color:transparent; background:#fff4d6; }
.rs-slot.falsch{ border:3px solid #d1342b; } .rs-slot.richtig{ border:3px solid #2e8b57; }
.ek.kreide .rs-slot.voll{ background:rgba(255,224,138,.25); }
.rs-abc{ display:flex; flex-wrap:wrap; justify-content:center; gap:10px; }
.rs-abc button{ font:700 clamp(22px,4.4vmin,48px) "Andika","Nunito",sans-serif; border:3px solid #c9d6e3; background:white; color:#2f4a1f; border-radius:16px; padding:.1em .45em; cursor:pointer; }
.rs-abc button.weg{ opacity:.25; cursor:default; }
.ek.kreide .rs-abc button{ background:rgba(255,255,255,.08); color:#fdfaf1; border-color:rgba(255,255,255,.3); }
.rs-reihe{ display:flex; flex-wrap:wrap; justify-content:center; gap:8px; min-height:1.6em; font:700 clamp(20px,3.8vmin,42px) "Andika","Nunito",sans-serif; }
.rs-reihe span{ background:#e8f5ec; border-radius:12px; padding:.05em .4em; color:#1f5e3a; cursor:pointer; }
.rs-reihe span b{ color:#d1342b; }
.rs-seite{ display:grid; grid-template-columns:1fr 1fr; gap:10px; width:min(100%,620px); }
.rs-seite div{ background:#f4f7fa; border-radius:14px; padding:10px; text-align:center; font:700 clamp(20px,3.6vmin,40px) "Andika","Nunito",sans-serif; color:#2f4a1f; }
.rs-seite small{ display:block; font:800 13px "Nunito",sans-serif; color:#7c8a96; text-transform:uppercase; letter-spacing:.06em; }
.rs-hinweis{ color:#7c8a96; font-weight:800; font-size:clamp(14px,1.9vmin,19px); text-align:center; }
@media (max-width:900px), (orientation:portrait){
  .rs-wort, .rs-silben, .rs-gross{ font-size:clamp(32px,11vw,64px); }
  .rs-satz{ font-size:clamp(20px,6vw,32px); }
}
`;
let cssDa = false;
function css(){ if (cssDa) return; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); cssDa = true; }
const rueck = r => r ? `<div class="rs-rueck ${r.ok ? "ok" : "nein"}">${r.text}</div>` : "";
const pruefKnopf = (a, txt) => `<button class="rs-pruef" data-a="${a || "pruefen"}">${txt || "Prüfen ✓"}</button>`;

/* =====================================================================
   1) Silben-Werkstatt
   ===================================================================== */
const SILBEN = {
    "2": ["Ta-fel", "Schu-le", "Ho-se", "Blu-me", "Na-se", "Ro-se", "Ha-se", "Lam-pe", "Kat-ze", "Son-ne", "Tan-ne", "Wol-ke", "Gar-ten", "Mut-ter", "Bru-der", "Va-ter", "Lö-we", "Bir-ne", "Ap-fel", "Kis-sen", "Pup-pe", "Ta-sche", "Win-ter", "Som-mer", "Kä-se", "Be-sen", "Na-del", "Fe-der", "Lei-ter", "Fens-ter", "Ei-mer", "Zie-ge", "Ku-gel", "Mö-we", "Ra-be", "Sä-ge", "Bag-ger", "Rol-ler", "Tel-ler", "Mau-er"],
    "3": ["Ba-na-ne", "To-ma-te", "Ra-ke-te", "Te-le-fon", "Pa-pa-gei", "Schmet-ter-ling", "Ei-sen-bahn", "Kro-ko-dil", "Ka-nin-chen", "Me-lo-ne", "Ka-ka-du", "Hub-schrau-ber", "Pfann-ku-chen", "Ge-burts-tag", "Re-gen-schirm", "Zi-tro-ne", "Ta-pe-te", "Pi-ra-ten", "Ka-rot-te", "Ap-fel-baum", "Weih-nach-ten", "Gar-ten-zaun", "Spiel-plät-ze"],
    "4": ["Scho-ko-la-de", "Mar-me-la-de", "Re-gen-bo-gen", "Kin-der-gar-ten", "Ba-de-wan-ne", "Fe-ri-en-zeit", "Sa-la-man-der", "Ta-schen-lam-pe", "Was-ser-me-lo-ne", "Fahr-rad-hel-me", "Pa-pier-flie-ger", "Lo-ko-mo-ti-ve", "Bil-der-bü-cher", "Erd-bee-ren-eis"],
};
const VOKAL = /[aeiouäöüyAEIOUÄÖÜ]/;
const SZ = { kap: "teilen", stufe: "2", teilen: { wort: "Ra-ke-te", grenzen: [], r: null }, bauen: { wort: "Ra-ke-te", karten: [], leiste: [], r: null }, vokale: { wort: "Ra-ke-te", an: [], r: null } };
const SK = {};
const zieh = { "2": zieher(SILBEN["2"]), "3": zieher(SILBEN["3"]), "4": zieher(SILBEN["4"]) };
const neuesWort = () => zieh[SZ.stufe]();
const ohne = w => w.replace(/-/g, "");
function grenzenVon(w){ const g = []; let pos = 0; w.split("-").forEach((s, i, a) => { pos += s.length; if (i < a.length - 1) g.push(pos - 1); }); return g; }
function silbenBogen(w){ return `<div class="rs-silben">${w.split("-").map((s, i) => `<span class="rs-silbe s${i % 2}">${esc(s)}</span>`).join("")}</div>`; }
function vokaleText(w){ return w.split("-").map(s => s.replace(/(au|ei|eu|äu|ie|[aeiouäöüy])/gi, "<b class=\"rot\">$1</b>")).join(" · "); }
const stufeWahl = () => wahl("stufe", [["2", "2 Silben"], ["3", "3 Silben"], ["4", "4 und mehr"]], SZ.stufe);

SK.teilen = () => {
    const s = SZ.teilen, w = ohne(s.wort), n = s.wort.split("-").length;
    let html = "";
    [...w].forEach((b, i) => { html += `<span class="rs-b">${esc(b)}</span>`; if (i < w.length - 1) html += `<span class="rs-luecke ${s.grenzen.includes(i) ? "an" : ""}" data-x="g:${i}" title="Silbengrenze"></span>`; });
    const fertig = s.r && s.r.ok;
    return { frage: "Wo endet eine Silbe? Tippe zwischen die Buchstaben.",
        bild: `<div class="rs-spalte">${fertig ? silbenBogen(s.wort) : `<div class="rs-wort">${html}</div>`}${fertig ? "" : pruefKnopf()}${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Sprich das Wort langsam und deutlich in Silben. Jede Silbe ist ein <b>Sprechschritt</b> – und in jeder Silbe steckt ein Selbstlaut (a, e, i, o, u, ä, ö, ü) oder ein Zwielaut (au, ei, eu).`,
        regler: stufeWahl(),
        schritte: [["Wie viele Silben hat das Wort?", String(n)], ["So wird es getrennt", s.wort.replace(/-/g, " – ")], ["Die Selbstlaute", vokaleText(s.wort)]], schritteTitel: "Lösung zum Aufdecken" };
};
SK.teilen.x = (x, t, api) => { const s = SZ.teilen, i = +x.slice(2); if (s.r && s.r.ok) return; s.grenzen = s.grenzen.includes(i) ? s.grenzen.filter(g => g !== i) : s.grenzen.concat(i); s.r = null; api.zeichnen(); };
SK.teilen.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = SZ.teilen, soll = grenzenVon(s.wort), ist = s.grenzen.slice().sort((x, y) => x - y);
    const gleich = soll.length === ist.length && soll.every((g, i) => g === ist[i]);
    if (gleich) s.r = { ok: true, text: `Richtig ✓ ${s.wort.split("-").length} Silben: ${esc(s.wort.replace(/-/g, " – "))}` };
    else if (ist.length < soll.length) s.r = { ok: false, text: `Da fehlt noch eine Grenze. Sprich das Wort noch einmal langsam: Wie viele Sprechschritte sind es?` };
    else if (ist.length > soll.length) s.r = { ok: false, text: `Das sind zu viele Grenzen. Achte darauf: In jeder Silbe muss ein Selbstlaut stecken.` };
    else s.r = { ok: false, text: `Die Anzahl stimmt – aber eine Grenze sitzt noch nicht richtig. Sprich langsam mit.` };
    api.zeichnen();
};
SK.teilen.neu = () => { SZ.teilen = { wort: neuesWort(), grenzen: [], r: null }; };
SK.teilen.set = () => SK.teilen.neu();

SK.bauen = () => {
    if (!SZ.bauen.karten.length && !SZ.bauen.leiste.length) SK.bauen.neu();
    const s = SZ.bauen;
    const fertig = s.r && s.r.ok;
    return { frage: "Bring die Silben in die richtige Reihenfolge. Tippe sie nacheinander an.",
        bild: `<div class="rs-spalte"><div class="rs-leiste">${s.leiste.map((k, i) => `<span class="rs-karte" data-x="l:${i}">${esc(k)}</span>`).join("") || `<span class="rs-hinweis" style="align-self:center">Hier entsteht das Wort</span>`}</div>
            <div class="rs-karten">${s.karten.map((k, i) => k == null ? `<span class="rs-karte leer">·</span>` : `<span class="rs-karte" data-x="k:${i}">${esc(k)}</span>`).join("")}</div>
            ${fertig ? silbenBogen(s.wort) : ""}${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Lies jede Silbe einzeln und dann das ganze Wort. Klingt es wie ein echtes Wort? Nomen schreibt man groß – die erste Silbe verrät es.`,
        regler: stufeWahl(),
        schritte: [["Das Wort", ohne(s.wort)]], schritteTitel: "Lösung zum Aufdecken" };
};
SK.bauen.x = (x, t, api) => {
    const s = SZ.bauen, [art, i] = x.split(":");
    if (s.r && s.r.ok) return;
    if (art === "k"){ const k = s.karten[+i]; if (k == null) return; s.leiste.push(k); s.karten[+i] = null; }
    else { const k = s.leiste.splice(+i, 1)[0]; const frei = s.karten.indexOf(null); if (frei >= 0) s.karten[frei] = k; else s.karten.push(k); }
    s.r = null;
    if (s.karten.every(k => k == null)){
        const ok = s.leiste.join("-") === s.wort;
        s.r = ok ? { ok: true, text: `Richtig ✓ <b>${esc(ohne(s.wort))}</b>` } : { ok: false, text: `So heißt das Wort noch nicht. Tippe oben eine Silbe an, dann wandert sie zurück.` };
    }
    api.zeichnen();
};
SK.bauen.neu = () => {
    let w = neuesWort(); const teile = w.split("-");
    let k = misch(teile); let n = 0; while (k.join("-") === w && n++ < 10) k = misch(teile);
    // gleiche Silben (Ka-ka-du) sind egal – Hauptsache, es ergibt das Wort
    SZ.bauen = { wort: w, karten: k, leiste: [], r: null };
};
SK.bauen.set = () => SK.bauen.neu();

SK.vokale = () => {
    const s = SZ.vokale, teile = s.wort.split("-");
    let pos = 0;
    const html = teile.map((t, si) => `<span class="rs-silbe s${si % 2}" style="border-bottom-color:currentColor">${[...t].map(b => { const i = pos++; return `<span class="rs-buchst ${s.an.includes(i) ? "an" : ""}" data-x="b:${i}">${esc(b)}</span>`; }).join("")}</span>`).join("");
    return { frage: "Tippe alle Selbstlaute an. In jeder Silbe muss mindestens einer stecken!",
        bild: `<div class="rs-spalte"><div class="rs-silben">${html}</div>${s.r && s.r.ok ? "" : pruefKnopf()}${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Selbstlaute: <b>a, e, i, o, u</b> – Umlaute: <b>ä, ö, ü</b> – Zwielaute: <b>au, ei, eu, äu</b>. Jede Silbe braucht einen davon. Darum hilft das Silbensprechen beim Schreiben: Kein Selbstlaut vergessen!`,
        regler: stufeWahl(),
        schritte: [["Selbstlaute pro Silbe", vokaleText(s.wort)]], schritteTitel: "Lösung zum Aufdecken" };
};
SK.vokale.x = (x, t, api) => { const s = SZ.vokale, i = +x.slice(2); if (s.r && s.r.ok) return; s.an = s.an.includes(i) ? s.an.filter(a => a !== i) : s.an.concat(i); s.r = null; api.zeichnen(); };
SK.vokale.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = SZ.vokale, w = ohne(s.wort), soll = [...w].map((b, i) => VOKAL.test(b) ? i : -1).filter(i => i >= 0);
    const fehlt = soll.filter(i => !s.an.includes(i)), zuviel = s.an.filter(i => !soll.includes(i));
    if (!fehlt.length && !zuviel.length) s.r = { ok: true, text: `Richtig ✓ Alle ${soll.length} Selbstlaute gefunden.` };
    else s.r = { ok: false, text: `${fehlt.length ? `Es fehlen noch ${fehlt.length === 1 ? "ein Selbstlaut" : fehlt.length + " Selbstlaute"}. ` : ""}${zuviel.length ? `${zuviel.length === 1 ? "Ein markierter Buchstabe ist" : zuviel.length + " markierte Buchstaben sind"} kein Selbstlaut.` : ""}` };
    api.zeichnen();
};
SK.vokale.neu = () => { SZ.vokale = { wort: neuesWort(), an: [], r: null }; };
SK.vokale.set = () => SK.vokale.neu();
SK.teilen.neu(); SK.bauen.neu(); SK.vokale.neu();
// Stufe gilt für alle Reiter
["teilen", "bauen", "vokale"].forEach(k => { const alt = SK[k].set; SK[k].set = (key, v) => { if (key === "stufe"){ SZ.stufe = v; SZ[k].stufe = v; } alt(); }; });

const silben = ET.neu({ ohneSilben: true, id: "silben", titel: "Silben-Werkstatt", unter: "Klasse 1–4 · LRS", hash: "silben", speicher: "lt-silben",
    kapitel: [["teilen", "Silben trennen"], ["bauen", "Silben zusammensetzen"], ["vokale", "Selbstlaute finden"]], K: SK, S: SZ, aufgebaut: css });

/* =====================================================================
   2) Rechtschreib-Detektiv: Verlängern · Ableiten · Kurz oder lang · Groß oder klein
   ===================================================================== */
// [Lücke-Wort, richtige Lösung, falsche Lösung, Beweis]
const VERL = [
    ["Hun_", "d", "t", "Hun-de"], ["Wal_", "d", "t", "Wäl-der"], ["Bil_", "d", "t", "Bil-der"], ["Kin_", "d", "t", "Kin-der"], ["Bro_", "t", "d", "Bro-te"], ["Hu_", "t", "d", "Hü-te"],
    ["Zel_", "t", "d", "Zel-te"], ["Ba_", "d", "t", "Bä-der"], ["Ra_", "d", "t", "Rä-der"], ["Pfer_", "d", "t", "Pfer-de"], ["Lie_", "d", "t", "Lie-der"], ["Freun_", "d", "t", "Freun-de"],
    ["Gel_", "d", "t", "Gel-der"], ["Fel_", "d", "t", "Fel-der"], ["Wor_", "t", "d", "Wör-ter"], ["Gas_", "t", "d", "Gäs-te"], ["Hau_", "t", "d", "Häu-te"], ["Mon_", "d", "t", "Mon-de"],
    ["Kor_", "b", "p", "Kör-be"], ["Die_", "b", "p", "Die-be"], ["Kal_", "b", "p", "Käl-ber"], ["Sie_", "b", "p", "Sie-be"], ["gel_", "b", "p", "gel-be"], ["lie_", "b", "p", "lie-be"], ["Sta_", "b", "p", "Stä-be"],
    ["Zu_", "g", "k", "Zü-ge"], ["Ber_", "g", "k", "Ber-ge"], ["We_", "g", "k", "We-ge"], ["Ta_", "g", "k", "Ta-ge"], ["Flu_", "g", "k", "Flü-ge"], ["Bur_", "g", "k", "Bur-gen"], ["Zwer_", "g", "k", "Zwer-ge"],
    ["Schran_", "k", "g", "Schrän-ke"], ["kran_", "k", "g", "kran-ke"], ["star_", "k", "g", "star-ke"], ["Ban_", "k", "g", "Bän-ke"], ["Wer_", "k", "g", "Wer-ke"], ["Geschen_", "k", "g", "Ge-schen-ke"],
];
const ABL = [
    ["B_me", "äu", "eu", "Baum"], ["H_ser", "äu", "eu", "Haus"], ["Tr_me", "äu", "eu", "Traum"], ["M_se", "äu", "eu", "Maus"], ["L_te", "eu", "äu", ""], ["F_er", "eu", "äu", ""], ["Fr_nde", "eu", "äu", ""], ["R_ber", "äu", "eu", "Raub"],
    ["Bl_tter", "ä", "e", "Blatt"], ["W_lder", "ä", "e", "Wald"], ["L_nder", "ä", "e", "Land"], ["H_nde", "ä", "e", "Hand"], ["K_lte", "ä", "e", "kalt"], ["Gl_ser", "ä", "e", "Glas"], ["N_chte", "ä", "e", "Nacht"], ["F_hrte", "ä", "e", "fahren"],
    ["B_tt", "e", "ä", ""], ["W_tter", "e", "ä", ""], ["St_rne", "e", "ä", ""], ["F_lder", "e", "ä", ""], ["H_rz", "e", "ä", ""], ["f_rtig", "e", "ä", ""], ["K_tte", "e", "ä", ""], ["Z_lt", "e", "ä", ""],
];
// [Wort mit Lücke, richtig, falsch, kurz?]
const LANG = [
    ["So_e", "nn", "n", true], ["Ta_e", "nn", "n", true], ["Ka_", "mm", "m", true], ["Ba_", "ll", "l", true], ["Te_er", "ll", "l", true], ["Mu_er", "tt", "t", true], ["Bu_er", "tt", "t", true],
    ["Pu_e", "pp", "p", true], ["Su_e", "pp", "p", true], ["Schi_", "ff", "f", true], ["Wa_er", "ss", "s", true], ["Ki_en", "ss", "s", true], ["A_e", "ff", "f", true], ["Ro_er", "ll", "l", true], ["Ba_er", "gg", "g", true], ["Ha_er", "mm", "m", true],
    ["Ho_e", "s", "ss", false], ["Na_e", "s", "ss", false], ["Ro_e", "s", "ss", false], ["O_en", "f", "ff", false], ["Ta_el", "f", "ff", false], ["Schu_e", "l", "ll", false], ["Ku_el", "g", "gg", false],
    ["Hu_", "t", "tt", false], ["No_e", "t", "tt", false], ["Ra_e", "b", "bb", false], ["Blu_e", "m", "mm", false], ["Fe_er", "d", "dd", false], ["Sä_e", "g", "gg", false], ["Lö_e", "w", "ww", false], ["Ga_el", "b", "bb", false], ["Bo_en", "d", "dd", false],
];
// Sätze in Kleinschreibung; Großbuchstabe = muss groß
const GROSS = [
    "Der Hund läuft schnell über die Wiese.", "Am Morgen packt Lena ihre Tasche.", "Im Garten blühen viele Blumen.", "Mein Bruder spielt gern mit seinem Ball.", "Die Katze schläft auf dem warmen Sofa.",
    "Nach der Schule essen wir Nudeln.", "Im Winter fällt oft Schnee.", "Paul baut mit Papa ein Vogelhaus.", "Die Kinder lesen ein spannendes Buch.", "Auf dem Tisch steht eine Vase mit Tulpen.",
    "Am Sonntag fahren wir mit dem Zug ans Meer.", "Der Lehrer schreibt das Datum an die Tafel.", "Meine Oma backt einen leckeren Kuchen.", "Im Wald hören wir einen Specht.", "Das Fahrrad hat einen platten Reifen.",
    "Beim Fußball schießt Jonas ein Tor.", "Die Sonne scheint durch das Fenster.", "Wir füttern die Enten am Teich.", "Der Bäcker verkauft frische Brötchen.", "Anna hat heute Geburtstag.",
];
const DS = { kap: "verl", verl: { i: 0, wahl: null }, abl: { i: 0, wahl: null }, lang: { i: 0, wahl: null, laut: null }, gross: { satz: "", an: [], r: null } };
const DK = {};
const zv = zieher(VERL), za = zieher(ABL), zl = zieher(LANG), zg = zieher(GROSS);
let VERL_A = zv(), ABL_A = za(), LANG_A = zl();
function lueckeHtml(w, rein){ return esc(w).replace("_", `<span class="gap">${rein ? esc(rein) : "?"}</span>`); }
function wahlKnoepfe(opts, gewaehlt, richtig){
    return `<div class="rs-wahl">${opts.map(o => `<button data-x="w:${o}" class="${gewaehlt ? (o === richtig ? "ok" : o === gewaehlt ? "nein" : "") : ""}">${esc(o)}</button>`).join("")}</div>`;
}
const ordnung = (a, b) => Math.random() < .5 ? [a, b] : [b, a];
let VERL_O = ordnung(VERL_A[1], VERL_A[2]), ABL_O = ordnung(ABL_A[1], ABL_A[2]), LANG_O = ordnung(LANG_A[1], LANG_A[2]);

DK.verl = () => {
    const [w, ok, , beweis] = VERL_A, s = DS.verl, fertig = !!s.wahl;
    const r = fertig ? (s.wahl === ok ? { ok: true, text: `Richtig ✓ Verlängern: <b>${esc(beweis.replace("-", "-"))}</b> – man hört <b>${ok}</b>.` } : { ok: false, text: `Nicht ganz. Verlängere das Wort: <b>${esc(beweis)}</b> – jetzt hörst du deutlich <b>${ok}</b>.` }) : null;
    return { frage: "Am Wortende klingt es gleich. Welcher Buchstabe gehört in die Lücke?",
        bild: `<div class="rs-spalte"><div class="rs-gross">${lueckeHtml(w, fertig ? ok : "")}</div>${wahlKnoepfe(VERL_O, s.wahl, ok)}${rueck(r)}</div>`,
        merke: `<b>Merke: Verlängern</b>Am Ende klingen <b>d/t</b>, <b>b/p</b> und <b>g/k</b> gleich. Mach das Wort länger – Mehrzahl (Hund → Hun-de) oder ein „e“ dran (gelb → gel-be). Dann hörst du den richtigen Buchstaben.`,
        schritte: [["Verlängere das Wort", esc(beweis)], ["Was hörst du jetzt?", ok]], schritteTitel: "Detektiv-Weg" };
};
DK.verl.x = (x, t, api) => { if (DS.verl.wahl) return; DS.verl.wahl = x.slice(2); api.zeichnen(); };
DK.verl.neu = () => { VERL_A = zv(); VERL_O = ordnung(VERL_A[1], VERL_A[2]); DS.verl.wahl = null; };

DK.abl = () => {
    const [w, ok, , stamm] = ABL_A, s = DS.abl, fertig = !!s.wahl;
    const wort = w.replace("_", ok);
    const beweis = stamm ? `${esc(wort)} kommt von <b>${esc(stamm)}</b> – darum <b>${ok}</b>.` : `Es gibt kein verwandtes Wort mit ${ok === "eu" ? "au" : "a"} – darum <b>${ok}</b>.`;
    const r = fertig ? (s.wahl === ok ? { ok: true, text: `Richtig ✓ ${beweis}` } : { ok: false, text: `Nicht ganz. ${beweis}` }) : null;
    return { frage: "Welcher Laut gehört in die Lücke? Such ein verwandtes Wort!",
        bild: `<div class="rs-spalte"><div class="rs-gross">${lueckeHtml(w, fertig ? ok : "")}</div>${wahlKnoepfe(ABL_O, s.wahl, ok)}${rueck(r)}</div>`,
        merke: `<b>Merke: Ableiten</b><b>ä</b> und <b>äu</b> schreibt man, wenn es ein verwandtes Wort mit <b>a</b> oder <b>au</b> gibt: Bäume ← Baum, Wälder ← Wald. Gibt es keins, schreibt man meist <b>e</b> oder <b>eu</b>.`,
        schritte: [["Gibt es ein verwandtes Wort?", stamm ? esc(stamm) : "nein"], ["Also schreibe ich", ok]], schritteTitel: "Detektiv-Weg" };
};
DK.abl.x = (x, t, api) => { if (DS.abl.wahl) return; DS.abl.wahl = x.slice(2); api.zeichnen(); };
DK.abl.neu = () => { ABL_A = za(); ABL_O = ordnung(ABL_A[1], ABL_A[2]); DS.abl.wahl = null; };

DK.lang = () => {
    const [w, ok, , kurz] = LANG_A, s = DS.lang, fertig = !!s.wahl;
    const wort = w.replace("_", ok);
    const r = fertig ? (s.wahl === ok ? { ok: true, text: `Richtig ✓ <b>${esc(wort)}</b>: Der Selbstlaut ist <b>${kurz ? "kurz (•)" : "lang (–)"}</b> – ${kurz ? "danach kommt ein doppelter Mitlaut" : "danach kommt nur ein Mitlaut"}.` } : { ok: false, text: `Nicht ganz. Sprich <b>${esc(wort)}</b> deutlich: Der Selbstlaut ist ${kurz ? "<b>kurz (•)</b> – darum doppelt" : "<b>lang (–)</b> – darum nur einer"}.` }) : null;
    return { frage: "Sprich das Wort deutlich: Ist der Selbstlaut vor der Lücke kurz oder lang?",
        bild: `<div class="rs-spalte"><div class="rs-gross">${lueckeHtml(w, fertig ? ok : "")}</div>${wahlKnoepfe(LANG_O, s.wahl, ok)}${rueck(r)}</div>`,
        merke: `<b>Merke: kurz oder lang?</b>Nach einem <b>kurzen</b> Selbstlaut (•) folgen meist <b>zwei</b> Mitlaute – oft ein doppelter: So<b>nn</b>e, Ba<b>ll</b>. Nach einem <b>langen</b> Selbstlaut (–) folgt meist nur <b>einer</b>: Ho<b>s</b>e, O<b>f</b>en.`,
        schritte: [["Kurz (•) oder lang (–)?", kurz ? "kurz •" : "lang –"], ["Also", kurz ? `doppelt: ${ok}` : `einfach: ${ok}`], ["Das Wort", esc(wort)]], schritteTitel: "Detektiv-Weg" };
};
DK.lang.x = (x, t, api) => { if (DS.lang.wahl) return; DS.lang.wahl = x.slice(2); api.zeichnen(); };
DK.lang.neu = () => { LANG_A = zl(); LANG_O = ordnung(LANG_A[1], LANG_A[2]); DS.lang.wahl = null; };

DK.gross = () => {
    if (!DS.gross.satz) DK.gross.neu();
    const s = DS.gross;
    const woerter = s.satz.split(" ");
    const pruef = s.r != null;
    const html = woerter.map((w, i) => {
        const roh = w.replace(/[.,!?]$/, ""), zeichen = w.slice(roh.length), soll = /^[A-ZÄÖÜ]/.test(roh), an = s.an.includes(i);
        const zeig = an ? roh.charAt(0).toUpperCase() + roh.slice(1) : roh.charAt(0).toLowerCase() + roh.slice(1);
        const k = pruef && !s.r.ok ? (an !== soll ? "falsch" : "") : (pruef && soll ? "richtig" : "");
        return `<span class="w ${an ? "an" : ""} ${k}" data-x="w:${i}">${esc(zeig)}</span>${esc(zeichen)}`;
    }).join(" ");
    return { frage: "Welche Wörter schreibt man groß? Tippe sie an.",
        bild: `<div class="rs-spalte"><div class="rs-satz">${html}</div>${s.r && s.r.ok ? "" : pruefKnopf()}${rueck(s.r)}</div>`,
        merke: `<b>Merke: Groß schreibt man …</b>1. das <b>erste Wort</b> im Satz. 2. <b>Nomen</b> – Artikelprobe: Passt <b>der, die, das</b> oder <b>ein, eine</b> davor? (der Hund, die Wiese) 3. <b>Namen</b> (Lena, Paul).`,
        schritte: [["Satzanfang", esc(woerter[0])], ["Nomen und Namen", woerter.slice(1).map(w => w.replace(/[.,!?]$/, "")).filter(w => /^[A-ZÄÖÜ]/.test(w)).map(esc).join(", ") || "–"]], schritteTitel: "Lösung zum Aufdecken" };
};
DK.gross.x = (x, t, api) => { const s = DS.gross, i = +x.slice(2); if (s.r && s.r.ok) return; s.an = s.an.includes(i) ? s.an.filter(a => a !== i) : s.an.concat(i); s.r = null; api.zeichnen(); };
DK.gross.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = DS.gross, w = s.satz.split(" ");
    const soll = w.map((x, i) => /^[A-ZÄÖÜ]/.test(x) ? i : -1).filter(i => i >= 0);
    const fehlt = soll.filter(i => !s.an.includes(i)), zuviel = s.an.filter(i => !soll.includes(i));
    s.r = !fehlt.length && !zuviel.length ? { ok: true, text: "Richtig ✓ Alle großen Wörter gefunden." }
        : { ok: false, text: `${fehlt.length ? `${fehlt.length === 1 ? "Ein Wort fehlt" : fehlt.length + " Wörter fehlen"} noch. ` : ""}${zuviel.length ? `${zuviel.length === 1 ? "Ein Wort schreibt" : zuviel.length + " Wörter schreibt"} man klein. ` : ""}Rot umrandet = noch falsch. Mach die Artikelprobe!` };
    api.zeichnen();
};
DK.gross.neu = () => { DS.gross = { satz: zg(), an: [], r: null }; };

const detektiv = ET.neu({ id: "detektiv", titel: "Rechtschreib-Detektiv", unter: "Klasse 2–7 · LRS", hash: "detektiv", speicher: "lt-detektiv",
    kapitel: [["verl", "Verlängern (d/t, b/p, g/k)"], ["abl", "Ableiten (ä/e, äu/eu)"], ["lang", "Kurz oder lang?"], ["gross", "Groß oder klein?"]], K: DK, S: DS, aufgebaut: css });

/* =====================================================================
   3) Satzzeichen: Satzende · Wörtliche Rede · Komma
   ===================================================================== */
// Satzende: [Satz ohne Zeichen, Zeichen]
const ENDE = [
    ["Wann beginnt die Pause", "?"], ["Ich gehe heute ins Schwimmbad", "."], ["Pass auf, das Glas fällt", "!"], ["Hast du deine Hausaufgaben gemacht", "?"], ["Morgen schreiben wir einen Test", "."],
    ["Komm sofort her", "!"], ["Wie heißt dein Hund", "?"], ["Das Buch liegt auf dem Tisch", "."], ["Hilfe, ich falle", "!"], ["Warum ist der Himmel blau", "?"], ["Unsere Klasse fährt ins Museum", "."],
    ["Mach bitte die Tür zu", "!"], ["Wer hat das Fenster aufgemacht", "?"], ["Im Herbst fallen die Blätter", "."], ["Was für ein toller Tag", "!"], ["Kannst du mir helfen", "?"],
];
// Wörtliche Rede: Tokens; "|" = Platz für ein Zeichen mit Lösung in []
const REDE = [
    "Lena sagt[:] [„]Ich komme gleich mit[.][“]", "Paul ruft[:] [„]Schau mal, ein Eichhörnchen[!][“]", "Die Lehrerin fragt[:] [„]Wer kennt die Antwort[?][“]",
    "[„]Ich habe Hunger[“][,] sagt Tim[.]", "[„]Wo ist mein Schlüssel[?][“][,] fragt Mama[.]", "[„]Das ist toll[!][“][,] ruft Anna[.]",
    "Opa erzählt[:] [„]Früher gab es kein Handy[.][“]", "[„]Darf ich mitspielen[?][“][,] fragt Jonas[.]", "Max flüstert[:] [„]Sei leise[!][“]",
];
// Komma: [Text mit [,] an richtigen Stellen; | = mögliche Stelle ohne Komma], Stufe
const KOMMA = [
    ["Ich kaufe Äpfel[,] Birnen[,] Bananen| und Kirschen.", "aufz"], ["Im Zoo sehen wir Affen[,] Löwen| und Elefanten.", "aufz"], ["Lena packt Hefte[,] Stifte[,] einen Block| und ihr Lineal ein.", "aufz"],
    ["Wir spielen Fußball[,] Fangen| oder Verstecken.", "aufz"], ["Mein Lieblingsessen sind Nudeln[,] Pizza| und Pfannkuchen.", "aufz"],
    ["Ich bleibe zu Hause[,] weil ich krank bin.", "neben"], ["Wir gehen raus[,] wenn es nicht mehr regnet.", "neben"], ["Paul weiß[,] dass morgen ein Test ist.", "neben"],
    ["Ich wollte kommen[,] aber der Bus fuhr nicht.", "neben"], ["Sie lacht[,] weil der Witz so lustig ist.", "neben"], ["Er fragt[,] ob er mitspielen darf.", "neben"],
    ["Als es dunkel wurde[,] gingen wir nach Hause.", "neben"], ["Obwohl es kalt war[,] gingen wir schwimmen.", "neben"],
];
const SS = { kap: "ende", ende: { wahl: null }, rede: { eingesetzt: {}, r: null }, komma: { stufe: "aufz", an: [], r: null } };
const SKz = {};
const ze = zieher(ENDE), zr = zieher(REDE);
let ENDE_A = ze(), REDE_A = zr(), KOMMA_A = null;
const zkA = zieher(KOMMA.filter(k => k[1] === "aufz")), zkN = zieher(KOMMA.filter(k => k[1] === "neben"));

SKz.ende = () => {
    const [satz, z] = ENDE_A, s = SS.ende, f = !!s.wahl;
    const art = { ".": "Aussagesatz – er erzählt etwas.", "?": "Fragesatz – er fragt etwas.", "!": "Ausrufesatz – er ruft, bittet oder befiehlt etwas." }[z];
    const r = f ? (s.wahl === z ? { ok: true, text: `Richtig ✓ ${art}` } : { ok: false, text: `Nicht ganz – das ist ein ${art}` }) : null;
    return { frage: "Welches Zeichen gehört ans Satzende? Lies den Satz mit der passenden Stimme.",
        bild: `<div class="rs-spalte"><div class="rs-gross" style="font-size:clamp(28px,6vmin,76px)">${esc(satz)}<span class="gap">${f ? z : "?"}</span></div>
            <div class="rs-wahl">${[".", "?", "!"].map(o => `<button data-x="w:${o}" class="${f ? (o === z ? "ok" : o === s.wahl ? "nein" : "") : ""}">${o}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke</b><b>.</b> Punkt: Aussagesatz (Ich gehe nach Hause.) · <b>?</b> Fragezeichen: Fragesatz (Gehst du nach Hause?) · <b>!</b> Ausrufezeichen: Ausruf, Bitte, Befehl (Geh nach Hause!)`,
        schritte: [["Welche Satzart?", art.split(" –")[0]]], schritteTitel: "Lösung" };
};
SKz.ende.x = (x, t, api) => { if (SS.ende.wahl) return; SS.ende.wahl = x.slice(2); api.zeichnen(); };
SKz.ende.neu = () => { ENDE_A = ze(); SS.ende.wahl = null; };

// Rede-Satz in Teile zerlegen: Text und Plätze (mit Lösung)
function zerlege(vorlage){
    const teile = []; let rest = vorlage, n = 0;
    while (rest.length){
        const m = rest.match(/\[([^\]]*)\]/);
        if (!m){ teile.push({ t: rest }); break; }
        if (m.index) teile.push({ t: rest.slice(0, m.index) });
        teile.push({ platz: n++, loes: m[1] });
        rest = rest.slice(m.index + m[0].length);
    }
    return teile;
}
const REDE_ZEICHEN = ["", "„", "“", ":", ",", ".", "?", "!"];
SKz.rede = () => {
    const s = SS.rede, teile = zerlege(REDE_A), pruef = s.r != null;
    // zusätzliche leere Plätze zwischen Wörtern machen es nicht zu leicht: nur an Wortgrenzen ohne Zeichen
    const html = teile.map(p => {
        if (p.t != null) return `<span>${esc(p.t)}</span>`;
        const v = s.eingesetzt[p.platz] || "";
        const k = pruef && !s.r.ok ? (v === p.loes ? "" : "falsch") : (pruef ? "richtig" : "");
        return `<span class="rs-slot ${v ? "voll" : ""} ${k}" data-x="p:${p.platz}">${esc(v) || "&nbsp;"}</span>`;
    }).join("");
    return { frage: "Setz die Zeichen der wörtlichen Rede ein. Tippe einen Platz so oft an, bis das richtige Zeichen da ist.",
        bild: `<div class="rs-spalte"><div class="rs-satz" style="gap:0">${html}</div><div class="rs-hinweis">Zeichen: „ “ : , . ? ! – leer lassen geht auch</div>${s.r && s.r.ok ? "" : pruefKnopf()}${rueck(s.r)}</div>`,
        merke: `<b>Merke: wörtliche Rede</b>Was jemand sagt, steht in Redezeichen „ … “. <b>Begleitsatz vorn:</b> Lena sagt: „Ich komme.“ <b>Begleitsatz hinten:</b> „Ich komme“, sagt Lena. (Punkt fällt weg, Komma kommt dazu – ? und ! bleiben.)`,
        schritte: [["So ist es richtig", esc(REDE_A.replace(/\[|\]/g, ""))]], schritteTitel: "Lösung zum Aufdecken" };
};
SKz.rede.x = (x, t, api) => {
    const s = SS.rede; if (s.r && s.r.ok) return;
    const i = +x.slice(2), v = s.eingesetzt[i] || "", n = REDE_ZEICHEN[(REDE_ZEICHEN.indexOf(v) + 1) % REDE_ZEICHEN.length];
    s.eingesetzt[i] = n; s.r = null; api.zeichnen();
};
SKz.rede.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = SS.rede, teile = zerlege(REDE_A).filter(p => p.t == null);
    const falsch = teile.filter(p => (s.eingesetzt[p.platz] || "") !== p.loes).length;
    s.r = falsch ? { ok: false, text: `${falsch === 1 ? "Ein Zeichen stimmt" : falsch + " Zeichen stimmen"} noch nicht (rot umrandet). Wo steht der Begleitsatz – vorn oder hinten?` } : { ok: true, text: "Richtig ✓ Alle Zeichen sitzen." };
    api.zeichnen();
};
SKz.rede.neu = () => { REDE_A = zr(); SS.rede = { eingesetzt: {}, r: null }; };

SKz.komma = () => {
    if (!KOMMA_A) SKz.komma.neu();
    const s = SS.komma;
    const [vorlage] = KOMMA_A, pruef = s.r != null;
    // Plätze: [,] = Komma richtig, | = Platz ohne Komma; dazu jede Wortgrenze als möglicher Platz
    const roh = vorlage.replace(/\[,\]/g, "§").replace(/\|/g, "");
    const woerter = roh.split(" ");
    let html = "", platz = 0;
    woerter.forEach((w, i) => {
        const mitKomma = w.endsWith("§"), wort = w.replace("§", "");
        html += `<span>${esc(wort)}</span>`;
        if (i < woerter.length - 1){
            const an = s.an.includes(platz);
            const k = pruef && !s.r.ok ? (an !== mitKomma ? "falsch" : "") : (pruef && mitKomma ? "richtig" : "");
            html += `<span class="rs-slot ${an ? "voll" : ""} ${k}" data-x="k:${platz}" style="min-width:.45em">${an ? "," : "&nbsp;"}</span> `;
            platz++;
        }
    });
    return { frage: "Wo fehlen Kommas? Tippe auf die Lücke zwischen zwei Wörtern.",
        bild: `<div class="rs-spalte"><div class="rs-satz">${html}</div>${s.r && s.r.ok ? "" : pruefKnopf()}${rueck(s.r)}</div>`,
        merke: s.stufe === "aufz" ? `<b>Merke: Aufzählung</b>Zwischen aufgezählten Wörtern steht ein Komma. Vor <b>und</b> und <b>oder</b> steht <b>kein</b> Komma: Äpfel, Birnen und Kirschen.`
            : `<b>Merke: Nebensatz</b>Vor <b>weil, dass, wenn, ob, obwohl</b> und vor <b>aber</b> steht ein Komma. Steht der Nebensatz vorn, kommt das Komma danach: Als es dunkel wurde, gingen wir heim.`,
        regler: wahl("stufe", [["aufz", "Aufzählung (Kl. 3/4)"], ["neben", "weil, dass, aber … (Kl. 5–7)"]], s.stufe),
        schritte: [["So ist es richtig", esc(vorlage.replace(/\[,\]/g, ",").replace(/\|/g, ""))]], schritteTitel: "Lösung zum Aufdecken" };
};
SKz.komma.x = (x, t, api) => { const s = SS.komma, i = +x.slice(2); if (s.r && s.r.ok) return; s.an = s.an.includes(i) ? s.an.filter(a => a !== i) : s.an.concat(i); s.r = null; api.zeichnen(); };
SKz.komma.knopf = (a, t, api) => {
    if (a !== "pruefen") return;
    const s = SS.komma, w = KOMMA_A[0].replace(/\[,\]/g, "§").replace(/\|/g, "").split(" ");
    const soll = w.slice(0, -1).map((x, i) => x.endsWith("§") ? i : -1).filter(i => i >= 0);
    const fehlt = soll.filter(i => !s.an.includes(i)).length, zuviel = s.an.filter(i => !soll.includes(i)).length;
    s.r = !fehlt && !zuviel ? { ok: true, text: "Richtig ✓ Alle Kommas sitzen." } : { ok: false, text: `${fehlt ? `${fehlt === 1 ? "Ein Komma fehlt" : fehlt + " Kommas fehlen"}. ` : ""}${zuviel ? `${zuviel === 1 ? "Ein Komma ist" : zuviel + " Kommas sind"} zu viel. ` : ""}Rot = noch falsch.` };
    api.zeichnen();
};
SKz.komma.neu = () => { KOMMA_A = SS.komma.stufe === "aufz" ? zkA() : zkN(); SS.komma.an = []; SS.komma.r = null; };
SKz.komma.set = () => SKz.komma.neu();

const satzzeichen = ET.neu({ id: "satzzeichen", titel: "Satzzeichen", unter: "Klasse 2–7", hash: "satzzeichen", speicher: "lt-satzzeichen",
    kapitel: [["ende", "Punkt, Frage, Ausruf"], ["rede", "Wörtliche Rede"], ["komma", "Komma"]], K: SKz, S: SS, aufgebaut: css });

/* =====================================================================
   4) Wörterbuch-Training: ABC ordnen · Seite finden · Grundform
   ===================================================================== */
const WB = ["Apfel", "Ameise", "Angst", "Ball", "Banane", "Baum", "Birne", "Blume", "Brot", "Dach", "Dose", "Drache", "Eimer", "Ente", "Esel", "Feder", "Fenster", "Fisch", "Frosch", "Gabel", "Garten", "Glas", "Hase", "Haus", "Hand", "Hund", "Igel", "Insel", "Jacke", "Junge", "Käfer", "Katze", "Kerze", "Kiste", "Lampe", "Leiter", "Löwe", "Maus", "Mond", "Mütze", "Nase", "Nest", "Ofen", "Pferd", "Puppe", "Rabe", "Rose", "Sonne", "Stuhl", "Tafel", "Tasche", "Tisch", "Uhr", "Vogel", "Wolke", "Zahn", "Zebra", "Ziege", "Zug"];
// Grundform: [Wort im Text, Grundform, 2 Ablenker]
const GF = [
    ["lief", "laufen", "liefen", "lauf"], ["Bäume", "Baum", "Bäum", "Baume"], ["größer", "groß", "größ", "großer"], ["ging", "gehen", "gingen", "gang"], ["Häuser", "Haus", "Häus", "Hause"],
    ["sang", "singen", "sangen", "sing"], ["Mäuse", "Maus", "Mäus", "Mause"], ["kälter", "kalt", "kält", "kalter"], ["fuhr", "fahren", "fuhren", "fahr"], ["Bücher", "Buch", "Büch", "Buche"],
    ["schrieb", "schreiben", "schrieben", "schreib"], ["Hände", "Hand", "Händ", "Hande"], ["aß", "essen", "aßen", "ess"], ["Wälder", "Wald", "Wäld", "Walde"], ["las", "lesen", "lasen", "les"],
    ["Füße", "Fuß", "Füß", "Fuße"], ["trank", "trinken", "tranken", "trink"], ["am längsten", "lang", "längst", "lange"], ["nahm", "nehmen", "nahmen", "nimm"], ["Gläser", "Glas", "Gläs", "Glase"],
];
const WS2 = { kap: "abc", abc: { stufe: "1", woerter: [], reihe: [], r: null }, seite: { a: "", b: "", wort: "", wahl: null }, grund: { wahl: null } };
const WK2 = {};
const zgf = zieher(GF);
let GF_A = zgf(), GF_O = misch([GF_A[1], GF_A[2], GF_A[3]]);
const abcVergleich = (a, b) => a.localeCompare(b, "de", { sensitivity: "base" });
function abcNeu(){
    const st = +WS2.abc.stufe; let w = [];
    if (st === 1){ const anf = misch([...new Set(WB.map(x => x[0]))]).slice(0, 5); w = anf.map(a => nimm(WB.filter(x => x[0] === a))); }
    else {
        // gleiche Anfangsbuchstaben – ab Stufe 3 gleiche zwei Buchstaben
        const gruppen = {}; WB.forEach(x => { const k = x.slice(0, st - 1).toLowerCase(); (gruppen[k] = gruppen[k] || []).push(x); });
        const gut = Object.values(gruppen).filter(g => g.length >= 3);
        const g = gut.length ? nimm(gut) : WB; w = misch(g).slice(0, Math.min(5, g.length));
        if (w.length < 4) w = misch(w.concat(misch(WB.filter(x => !w.includes(x))).slice(0, 4 - w.length)));
    }
    WS2.abc.woerter = misch(w); WS2.abc.reihe = []; WS2.abc.r = null;
}
WK2.abc = () => {
    const s = WS2.abc; if (!s.woerter.length) abcNeu();
    const st = +s.stufe, mark = w => `<b>${esc(w.slice(0, st))}</b>${esc(w.slice(st))}`;
    return { frage: "Tippe die Wörter in der Reihenfolge des ABC an.",
        bild: `<div class="rs-spalte"><div class="rs-reihe">${s.reihe.map((w, i) => `<span data-x="r:${i}">${i + 1}. ${mark(w)}</span>`).join("") || `<span style="background:transparent;color:#9aa8b4">1. …</span>`}</div>
            <div class="rs-abc">${s.woerter.map((w, i) => `<button data-x="w:${i}" class="${s.reihe.includes(w) ? "weg" : ""}">${esc(w)}</button>`).join("")}</div>${rueck(s.r)}</div>`,
        merke: `<b>Merke</b>Ordne nach dem <b>ersten</b> Buchstaben. Sind die gleich, schau auf den <b>zweiten</b>, dann auf den dritten. ä wie a, ö wie o, ü wie u.<br><span style="letter-spacing:.08em">a b c d e f g h i j k l m n o p q r s t u v w x y z</span>`,
        regler: wahl("stufe", [["1", "1. Buchstabe"], ["2", "2. Buchstabe"], ["3", "3. Buchstabe"]], s.stufe),
        schritte: [["Richtige Reihenfolge", s.woerter.slice().sort(abcVergleich).map(esc).join(" – ")]], schritteTitel: "Lösung zum Aufdecken" };
};
WK2.abc.x = (x, t, api) => {
    const s = WS2.abc, [art, i] = x.split(":");
    if (s.r && s.r.ok) return;
    if (art === "w"){ const w = s.woerter[+i]; if (!s.reihe.includes(w)) s.reihe.push(w); }
    else s.reihe.splice(+i, 1);
    s.r = null;
    if (s.reihe.length === s.woerter.length){
        const soll = s.woerter.slice().sort(abcVergleich), ok = soll.every((w, k) => w === s.reihe[k]);
        const k = soll.findIndex((w, j) => w !== s.reihe[j]);
        s.r = ok ? { ok: true, text: "Richtig ✓ Alles nach dem ABC." } : { ok: false, text: `Ab Platz ${k + 1} stimmt es nicht. Tippe oben ein Wort an, dann geht es zurück.` };
    }
    api.zeichnen();
};
WK2.abc.neu = () => abcNeu();
WK2.abc.set = () => abcNeu();

function seiteNeu(){
    const sortiert = WB.slice().sort(abcVergleich), i = zuf(2, sortiert.length - 8), a = sortiert[i], b = sortiert[i + zuf(3, 5)];
    const art = zuf(0, 2); // 0 davor, 1 auf der Seite, 2 danach
    let wort;
    if (art === 1) wort = nimm(sortiert.slice(i + 1, sortiert.indexOf(b)));
    else if (art === 0) wort = nimm(sortiert.slice(Math.max(0, i - 4), i));
    else wort = nimm(sortiert.slice(sortiert.indexOf(b) + 1, sortiert.indexOf(b) + 5));
    if (!wort) return seiteNeu();
    WS2.seite = { a, b, wort, wahl: null };
}
WK2.seite = () => {
    if (!WS2.seite.a) seiteNeu();
    const s = WS2.seite;
    const soll = abcVergleich(s.wort, s.a) < 0 ? "vor" : abcVergleich(s.wort, s.b) > 0 ? "nach" : "auf";
    const text = { vor: "weiter vorn (vor dieser Seite)", auf: "auf dieser Seite", nach: "weiter hinten (nach dieser Seite)" };
    const r = s.wahl ? (s.wahl === soll ? { ok: true, text: `Richtig ✓ „${esc(s.wort)}“ steht ${text[soll]}.` } : { ok: false, text: `Nicht ganz: „${esc(s.wort)}“ steht ${text[soll]}. Vergleiche Buchstabe für Buchstabe mit den Leitwörtern.` }) : null;
    return { frage: `Im Wörterbuch stehen oben auf der Seite die Leitwörter. Wo findest du „${esc(s.wort)}“?`,
        bild: `<div class="rs-spalte"><div class="rs-seite"><div><small>erstes Wort der Seite</small>${esc(s.a)}</div><div><small>letztes Wort der Seite</small>${esc(s.b)}</div></div>
            <div class="rs-gross" style="font-size:clamp(34px,7vmin,90px)">${esc(s.wort)}</div>
            <div class="rs-wahl">${[["vor", "⬅ weiter vorn"], ["auf", "auf dieser Seite"], ["nach", "weiter hinten ➡"]].map(([k, t]) => `<button data-x="s:${k}" style="font-size:clamp(17px,2.6vmin,28px);font-family:Nunito,sans-serif;font-weight:900" class="${s.wahl ? (k === soll ? "ok" : k === s.wahl ? "nein" : "") : ""}">${t}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke: Leitwörter</b>Oben auf jeder Wörterbuchseite stehen das <b>erste</b> und das <b>letzte</b> Wort der Seite. Liegt dein Wort im ABC dazwischen, steht es auf dieser Seite.`,
        schritte: [["Lösung", text[soll]]], schritteTitel: "Lösung zum Aufdecken" };
};
WK2.seite.x = (x, t, api) => { if (WS2.seite.wahl) return; WS2.seite.wahl = x.slice(2); api.zeichnen(); };
WK2.seite.neu = () => seiteNeu();

WK2.grund = () => {
    const [w, ok] = GF_A, s = WS2.grund;
    const r = s.wahl ? (s.wahl === ok ? { ok: true, text: `Richtig ✓ Im Wörterbuch steht <b>${esc(ok)}</b>.` } : { ok: false, text: `Nicht ganz – im Wörterbuch steht die Grundform <b>${esc(ok)}</b>.` }) : null;
    return { frage: "So steht das Wort im Text. Unter welchem Wort suchst du im Wörterbuch?",
        bild: `<div class="rs-spalte"><div class="rs-gross">${esc(w)}</div>
            <div class="rs-wahl">${GF_O.map(o => `<button data-x="g:${esc(o)}" style="font-size:clamp(22px,4.4vmin,48px)" class="${s.wahl ? (o === ok ? "ok" : o === s.wahl ? "nein" : "") : ""}">${esc(o)}</button>`).join("")}</div>${rueck(r)}</div>`,
        merke: `<b>Merke: Grundform</b>Im Wörterbuch stehen Wörter in der Grundform. <b>Verben:</b> Wie heißt es mit „wir“ in der Gegenwart? (lief → wir laufen → laufen) · <b>Nomen:</b> Einzahl (Bäume → Baum) · <b>Adjektive:</b> ohne Steigerung (größer → groß).`,
        schritte: [["Grundform", esc(ok)]], schritteTitel: "Lösung zum Aufdecken" };
};
WK2.grund.x = (x, t, api) => { if (WS2.grund.wahl) return; WS2.grund.wahl = x.slice(2); api.zeichnen(); };
WK2.grund.neu = () => { GF_A = zgf(); GF_O = misch([GF_A[1], GF_A[2], GF_A[3]]); WS2.grund.wahl = null; };

const woerterbuch = ET.neu({ id: "woerterbuch", titel: "Wörterbuch-Training", unter: "Klasse 2–7", hash: "woerterbuch", speicher: "lt-woerterbuch",
    kapitel: [["abc", "ABC ordnen"], ["seite", "Leitwörter"], ["grund", "Grundform finden"]], K: WK2, S: WS2, aufgebaut: css });

window.tafelRS = { silben, detektiv, satzzeichen, woerterbuch };
})();
