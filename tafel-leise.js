/* Leise-Werkstatt – Lautstärke-Tafelbilder mit Mikrofon
   Drachen-Eier · Schneemann bauen · Blumenwiese · Lautstärke-Ampel
   Je leiser die Klasse, desto mehr passiert. Wird es zu laut, geht es zurück.
   Das Mikrofon wird nur im Browser ausgewertet – nichts wird aufgenommen oder gespeichert. */
(function(){
const ET = window.ErklaerTafel; if (!ET) return;
const { wahl } = ET;
const richtig = () => { if (window.LT_AQUARIUM) window.LT_AQUARIUM.richtig(); };

/* ---------- Mikrofon ---------- */
const M = { an: false, fehler: "", ctx: null, ana: null, strom: null, buf: null, pegel: 0, lautZeit: 0 };
async function mikroStart(){
    M.fehler = "";
    try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("kein");
        M.strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
        M.ctx = new (window.AudioContext || window.webkitAudioContext)();
        const q = M.ctx.createMediaStreamSource(M.strom);
        M.ana = M.ctx.createAnalyser(); M.ana.fftSize = 1024; q.connect(M.ana);
        M.buf = new Float32Array(M.ana.fftSize);
        M.an = true;
    } catch (e) {
        M.an = false;
        M.fehler = e && e.name === "NotAllowedError" ? "Das Mikrofon ist nicht erlaubt. Bitte oben in der Adresszeile das Mikrofon für diese Seite freigeben und neu laden." : "Es wurde kein Mikrofon gefunden.";
    }
}
function mikroStopp(){
    try { if (M.strom) M.strom.getTracks().forEach(t => t.stop()); } catch (x) {}
    try { if (M.ctx) M.ctx.close(); } catch (x) {}
    M.an = false; M.strom = M.ctx = M.ana = null; M.pegel = 0;
}
function messen(dt){
    if (!M.an || !M.ana) return 0;
    if (M.ana.getFloatTimeDomainData) M.ana.getFloatTimeDomainData(M.buf);
    let q = 0; for (let i = 0; i < M.buf.length; i++) q += M.buf[i] * M.buf[i];
    const db = 20 * Math.log10(Math.sqrt(q / M.buf.length) + 1e-8);
    const roh = Math.max(0, Math.min(100, (db + 62) * 2)); // ca. -62 dB → 0, -12 dB → 100
    const k = roh > M.pegel ? .35 : .08; // schnell hoch, langsam runter
    M.pegel += (roh - M.pegel) * k;
    if (M.pegel > +S.grenze) M.lautZeit = Math.min(2, M.lautZeit + dt); else M.lautZeit = Math.max(0, M.lautZeit - dt * 2);
    return M.pegel;
}
const istLaut = () => M.lautZeit > .3;

/* ---------- Zustand ---------- */
const S = { kap: "drachen", grenze: "55", zeit: "60",
    drachen: { p: 0, n: 0 }, schnee: { p: 0, n: 0 }, blumen: { p: 0, n: 0 }, ampel: {} };
const DFARBEN = [["#5cb85c", "#2f7d3a"], ["#e2603a", "#a83b1c"], ["#3f8fd8", "#1f5a9a"], ["#9b6bd3", "#6a3fa0"], ["#f0b429", "#c27c0e"], ["#e85d9a", "#a8326a"], ["#2fb5a8", "#1c7a70"]];
const EFARBEN = [["#f6e7c8", "#e3a857"], ["#dcecf9", "#6aa7dc"], ["#fbe0ea", "#e57aa3"], ["#e6f4dc", "#7cbf62"], ["#efe5fa", "#a684d6"], ["#fff3c4", "#e6b422"], ["#e0f5f2", "#45b3a3"]];

/* ---------- Zeichnungen (selbst gezeichnet) ---------- */
function drache(i){
    const [c1, c2] = DFARBEN[i % DFARBEN.length];
    return `<svg viewBox="0 0 120 120" class="le-drache">
        <path d="M84 92 Q112 96 106 70 Q104 84 88 82 Z" fill="${c2}"/>
        <path d="M36 66 Q8 44 14 76 Q22 70 34 80 Z" fill="${c2}"/><path d="M84 66 Q112 44 106 76 Q98 70 86 80 Z" fill="${c2}"/>
        <ellipse cx="60" cy="82" rx="28" ry="27" fill="${c1}"/>
        <ellipse cx="60" cy="88" rx="17" ry="16" fill="#fff1cf"/>
        <path d="M51 82 h18 M50 90 h20 M52 98 h16" stroke="#ecd49c" stroke-width="2"/>
        <ellipse cx="45" cy="107" rx="9" ry="5" fill="${c2}"/><ellipse cx="75" cy="107" rx="9" ry="5" fill="${c2}"/>
        <path d="M42 26 L38 10 L50 22 Z" fill="#ffd36b"/><path d="M78 26 L82 10 L70 22 Z" fill="#ffd36b"/>
        <path d="M54 20 L60 9 L66 20 Z" fill="${c2}"/>
        <circle cx="60" cy="44" r="25" fill="${c1}"/>
        <circle cx="50" cy="42" r="7" fill="#fff"/><circle cx="70" cy="42" r="7" fill="#fff"/>
        <circle cx="51" cy="43" r="4" fill="#2b2b2b"/><circle cx="69" cy="43" r="4" fill="#2b2b2b"/>
        <circle cx="52.5" cy="41.5" r="1.4" fill="#fff"/><circle cx="70.5" cy="41.5" r="1.4" fill="#fff"/>
        <ellipse cx="42" cy="52" rx="4.5" ry="3" fill="#f59aa8" opacity=".7"/><ellipse cx="78" cy="52" rx="4.5" ry="3" fill="#f59aa8" opacity=".7"/>
        <path d="M52 54 Q60 61 68 54" fill="none" stroke="#2b2b2b" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="56" cy="50" r="1.2" fill="#2b2b2b" opacity=".5"/><circle cx="64" cy="50" r="1.2" fill="#2b2b2b" opacity=".5"/>
    </svg>`;
}
function ei(i){
    const [c1, c2] = EFARBEN[i % EFARBEN.length];
    return `<svg viewBox="0 0 120 150" class="le-ei">
        <path d="M60 6 C28 6 10 60 10 92 C10 124 32 144 60 144 C88 144 110 124 110 92 C110 60 92 6 60 6 Z" fill="${c1}" stroke="${c2}" stroke-width="3"/>
        <circle cx="40" cy="60" r="9" fill="${c2}" opacity=".55"/><circle cx="78" cy="48" r="6" fill="${c2}" opacity=".55"/>
        <circle cx="82" cy="100" r="11" fill="${c2}" opacity=".55"/><circle cx="38" cy="112" r="6" fill="${c2}" opacity=".55"/><circle cx="60" cy="84" r="5" fill="${c2}" opacity=".55"/>
        <path d="M34 34 Q28 50 30 64" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>
        <polyline class="riss r1" points="22,78 34,70 42,80 52,68" fill="none" stroke="#5a4630" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        <polyline class="riss r2" points="52,68 62,80 72,66 84,78 98,70" fill="none" stroke="#5a4630" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        <polyline class="riss r3" points="60,6 56,22 66,30 58,44" fill="none" stroke="#5a4630" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>`;
}
const nest = `<svg viewBox="0 0 220 60" class="le-nest"><ellipse cx="110" cy="34" rx="104" ry="22" fill="#8a5a2b"/>
    <path d="M14 30 Q60 46 110 38 Q160 46 206 30 M20 40 Q80 22 140 44 Q180 30 200 42 M30 24 Q100 50 190 26" fill="none" stroke="#c48a4a" stroke-width="5" stroke-linecap="round"/>
    <path d="M24 36 Q70 20 120 40 M100 28 Q150 50 196 34" fill="none" stroke="#6b4320" stroke-width="4" stroke-linecap="round"/></svg>`;

/* Schneemann: Teile in Bau-Reihenfolge */
const SM_TEILE = [
    `<circle cx="150" cy="228" r="56" fill="#fff" stroke="#c9d8ea" stroke-width="3"/>`,
    `<circle cx="150" cy="152" r="41" fill="#fff" stroke="#c9d8ea" stroke-width="3"/>`,
    `<circle cx="150" cy="92" r="29" fill="#fff" stroke="#c9d8ea" stroke-width="3"/>`,
    `<circle cx="140" cy="86" r="4.5" fill="#2b2b2b"/><circle cx="160" cy="86" r="4.5" fill="#2b2b2b"/>`,
    `<path d="M150 94 L178 100 L150 101 Z" fill="#f08a24" stroke="#c96a12" stroke-width="1.5" stroke-linejoin="round"/>`,
    `<g fill="#2b2b2b"><circle cx="138" cy="106" r="2.4"/><circle cx="144" cy="110" r="2.4"/><circle cx="151" cy="111" r="2.4"/><circle cx="158" cy="109" r="2.4"/></g>`,
    `<g fill="#2b2b2b"><circle cx="150" cy="138" r="4.5"/><circle cx="150" cy="156" r="4.5"/><circle cx="150" cy="174" r="4.5"/></g>`,
    `<path d="M112 148 L72 120 M84 128 L76 112 M84 128 L68 132 M188 148 L228 120 M216 128 L224 112 M216 128 L232 132" stroke="#7a5230" stroke-width="5" stroke-linecap="round" fill="none"/>`,
    `<path d="M122 118 Q150 132 178 118 L180 128 Q150 142 120 128 Z" fill="#d1342b"/><path d="M164 126 L170 156 L182 154 L174 124 Z" fill="#d1342b"/><path d="M168 140 h10 M170 148 h10" stroke="#fff" stroke-width="2.5"/>`,
    `<rect x="122" y="60" width="56" height="8" rx="3" fill="#2b2b2b"/><rect x="132" y="30" width="36" height="34" rx="3" fill="#2b2b2b"/><rect x="132" y="52" width="36" height="6" fill="#1f5fa8"/>`
];
const smOrte = [[150, 228], [150, 152], [150, 92], [150, 86], [150, 98], [150, 108], [150, 156], [150, 134], [150, 130], [150, 50]];

/* Blumenwiese */
const BL = [[40, 150, "#e2453a"], [88, 120, "#f5c923"], [136, 160, "#8e5bc7"], [184, 130, "#ff8fab"], [232, 156, "#2f78d0"], [280, 118, "#f08a24"], [328, 148, "#e85d9a"], [372, 126, "#f5c923"]];
function blume(i){
    const [x, h, c] = BL[i];
    const blatt = i % 2 ? `<path d="M${x} 200 Q${x - 22} ${190 - h * .3} ${x - 2} ${196 - h * .45}" fill="#5aa04a"/>` : `<path d="M${x} 200 Q${x + 22} ${190 - h * .3} ${x + 2} ${196 - h * .45}" fill="#5aa04a"/>`;
    const blaetter = Array.from({ length: 6 }, (_, k) => { const w = k * 60 * Math.PI / 180; return `<ellipse cx="${(x + Math.cos(w) * 11).toFixed(1)}" cy="${(200 - h + Math.sin(w) * 11).toFixed(1)}" rx="9" ry="9" fill="${c}"/>`; }).join("");
    return `<g class="le-blume" data-i="${i}" style="transform-origin:${x}px 200px">
        <line x1="${x}" y1="200" x2="${x}" y2="${200 - h}" stroke="#3f8a3a" stroke-width="5" stroke-linecap="round"/>${blatt}
        <g class="kopf" style="transform-origin:${x}px ${200 - h}px">${blaetter}<circle cx="${x}" cy="${200 - h}" r="8" fill="#fff3b0" stroke="#e0a800" stroke-width="2"/></g></g>`;
}

/* ---------- CSS ---------- */
const CSS = `
.le{ display:flex; flex-direction:column; align-items:center; gap:12px; width:100%; max-width:980px; margin:auto; }
.ek-bild:has(> .le){ align-items:flex-start; overflow-y:auto; }
.le-mess{ position:relative; width:100%; max-width:760px; height:30px; border-radius:999px; background:#e6ebf1; overflow:hidden; }
.le-pegel{ position:absolute; inset:0 auto 0 0; width:0; border-radius:999px; background:linear-gradient(90deg,#5cb85c,#9ccc4a); transition:width .08s linear; }
.le-pegel.mittel{ background:linear-gradient(90deg,#5cb85c,#f5c923); } .le-pegel.laut{ background:linear-gradient(90deg,#f5c923,#e2453a); }
.le-strich{ position:absolute; top:-2px; bottom:-2px; width:4px; margin-left:-2px; background:#2f4a1f; border-radius:2px; pointer-events:none; }
.le-strich::after{ content:"zu laut"; position:absolute; left:8px; top:5px; font:800 12px "Nunito",sans-serif; color:#2f4a1f; white-space:nowrap; }
.le-mess input{ position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:ew-resize; margin:0; }
.le-hinweis{ font:700 13px "Nunito",sans-serif; color:#6b7684; margin-top:-6px; text-align:center; }
.le-szene{ position:relative; width:100%; max-width:760px; aspect-ratio:16/10; border-radius:22px; overflow:hidden; box-shadow:0 8px 24px rgba(0,0,0,.12); }
.le-start{ position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; background:rgba(255,255,255,.55); backdrop-filter:blur(2px); text-align:center; padding:16px; box-sizing:border-box; z-index:5; }
.le-start p{ margin:0; font:800 clamp(15px,2.2vmin,20px) "Nunito",sans-serif; color:#2f4a1f; max-width:460px; }
.le-k{ font:900 clamp(16px,2.2vmin,22px) "Nunito",sans-serif; border:0; border-radius:999px; padding:12px 24px; background:#2f4a1f; color:#fff; cursor:pointer; min-height:50px; }
.le-k.hell{ background:#e8eef3; color:#2f4a1f; }
.le-info{ display:flex; gap:10px; flex-wrap:wrap; justify-content:center; font:900 clamp(15px,2.3vmin,24px) "Nunito",sans-serif; color:#2f4a1f; }
.le-info span{ background:#fff; border-radius:999px; padding:7px 16px; box-shadow:0 2px 8px rgba(0,0,0,.08); }
.le-info .laut{ background:#fdecea; color:#a8261d; }
/* Drachen */
.le-tag{ background:linear-gradient(#bfe3f7,#e9f6fd 60%,#cfe9c3 60%,#a9d58f); }
.le-huegel{ position:absolute; left:-10%; right:-10%; bottom:-30%; height:62%; background:#8cc775; border-radius:50% 50% 0 0; }
.le-wolke{ position:absolute; width:16%; height:9%; background:#fff; border-radius:999px; opacity:.9; animation:leWolke 40s linear infinite; }
.le-wolke::before{ content:""; position:absolute; width:55%; height:140%; left:18%; bottom:30%; background:#fff; border-radius:50%; }
@keyframes leWolke{ from{ transform:translateX(-30vw); } to{ transform:translateX(110vw); } }
.le-mitte{ position:absolute; left:50%; bottom:10%; width:34%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; }
.le-mitte .le-ei{ width:62%; margin-bottom:-12%; position:relative; z-index:1; transform-origin:50% 90%; transition:transform .2s; }
.le-nest{ width:100%; position:relative; z-index:2; }
.le-ei .riss{ opacity:0; transition:opacity .4s; }
.le-ei.r1 .r1, .le-ei.r2 .r1, .le-ei.r2 .r2, .le-ei.r3 .riss{ opacity:1; }
.le-ei.wackel{ animation:leWackel .5s ease-in-out infinite; }
.le-ei.zittert{ animation:leZittern .14s linear infinite; }
@keyframes leWackel{ 0%,100%{ transform:rotate(0); } 25%{ transform:rotate(-6deg); } 75%{ transform:rotate(6deg); } }
@keyframes leZittern{ 0%,100%{ transform:translateX(0) rotate(0); } 25%{ transform:translateX(-3px) rotate(-3deg); } 75%{ transform:translateX(3px) rotate(3deg); } }
.le-geschluepft{ position:absolute; left:3%; right:3%; top:4%; display:flex; flex-wrap:wrap; gap:1%; justify-content:center; }
.le-geschluepft .le-drache{ width:9%; min-width:34px; animation:leHuepf 2.4s ease-in-out infinite; }
.le-geschluepft .le-drache:nth-child(2n){ animation-delay:-.8s; } .le-geschluepft .le-drache:nth-child(3n){ animation-delay:-1.5s; }
@keyframes leHuepf{ 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-8%); } }
.le-neu{ position:absolute; left:50%; bottom:16%; width:26%; transform:translateX(-50%); z-index:3; animation:leSchluepf 1.2s ease-out both; }
@keyframes leSchluepf{ 0%{ transform:translateX(-50%) scale(.2); opacity:0; } 60%{ transform:translateX(-50%) scale(1.15); opacity:1; } 100%{ transform:translateX(-50%) scale(1); } }
.le-balken{ position:absolute; left:50%; bottom:3.5%; width:40%; height:4%; transform:translateX(-50%); background:rgba(255,255,255,.7); border-radius:999px; overflow:hidden; z-index:3; }
.le-balken i{ display:block; height:100%; width:0; background:#f0b429; border-radius:999px; }
/* Schnee */
.le-nacht{ background:linear-gradient(#1f3a63,#4f76a8 70%); }
.le-boden{ position:absolute; left:0; right:0; bottom:0; height:16%; background:#f4f8fc; border-radius:50% 50% 0 0 / 30% 30% 0 0; }
.le-flocke{ position:absolute; top:-5%; width:7px; height:7px; border-radius:50%; background:#fff; opacity:.85; animation:leFall linear infinite; }
@keyframes leFall{ to{ transform:translateY(115cqh) translateX(20px); } }
.le-szene{ container-type:size; }
.le-sm{ position:absolute; left:50%; bottom:3%; height:92%; transform:translateX(-50%); }
.le-sm g.teil{ transition:opacity .3s, transform .3s; }
.le-sonne{ position:absolute; right:6%; top:8%; width:18%; aspect-ratio:1; border-radius:50%; background:radial-gradient(#ffe66b,#f5b52a); box-shadow:0 0 40px 14px rgba(255,214,80,.7); opacity:0; transform:scale(.4); transition:opacity .4s, transform .4s; }
.le-sonne.an{ opacity:1; transform:scale(1); }
.le-zaehl{ position:absolute; left:4%; bottom:4%; display:flex; gap:4px; z-index:2; }
.le-zaehl svg{ width:28px; }
/* Blumen */
.le-wiese{ background:linear-gradient(#cdeafc,#f2fbff 55%,#a8d98a 55%,#7fc267); }
.le-wiese svg.feld{ position:absolute; left:0; right:0; bottom:0; width:100%; height:100%; }
.le-blume{ transition:transform .3s; }
.le-wiese.wind .le-blume{ animation:leWind .6s ease-in-out infinite; }
@keyframes leWind{ 0%,100%{ transform:rotate(-7deg); } 50%{ transform:rotate(7deg); } }
.le-biene{ position:absolute; font-size:clamp(22px,5cqw,44px); animation:leFlug 7s ease-in-out infinite; }
@keyframes leFlug{ 0%{ left:10%; top:18%; } 25%{ left:60%; top:10%; } 50%{ left:82%; top:28%; } 75%{ left:35%; top:30%; } 100%{ left:10%; top:18%; } }
/* Ampel */
.le-ampel{ display:flex; align-items:center; justify-content:center; background:#f6f8fb; }
.le-gesicht{ width:min(46%,300px); aspect-ratio:1; }
.le-gesicht circle.kreis{ transition:fill .3s; }
.le-text{ position:absolute; bottom:6%; left:0; right:0; text-align:center; font:900 clamp(22px,4cqw,44px) "Nunito",sans-serif; color:#2f4a1f; }
.le-fertig{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font:900 clamp(22px,5cqw,48px) "Nunito",sans-serif; color:#2f4a1f; text-shadow:0 2px 0 #fff; z-index:4; animation:leSchluepfT 1s ease-out both; pointer-events:none; text-align:center; }
@keyframes leSchluepfT{ from{ transform:scale(.4); opacity:0; } to{ transform:scale(1); opacity:1; } }
@media (max-width:700px){
  .le-szene{ aspect-ratio:4/3.4; border-radius:16px; }
  .le-mitte{ width:52%; } .le-neu{ width:40%; } .le-balken{ width:60%; }
  .le-geschluepft .le-drache{ width:13%; }
}`;
let cssDa = false;
function css(){ if (cssDa) return; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); cssDa = true; }

/* ---------- gemeinsame Teile ---------- */
const mess = () => `<div class="le-mess"><div class="le-pegel"></div><div class="le-strich" style="left:${S.grenze}%"></div><input type="range" min="15" max="95" value="${S.grenze}" aria-label="Grenze für zu laut"></div>
    <div class="le-hinweis">${M.an ? "Grenze verschieben: Strich nach links = strenger, nach rechts = lockerer" : "Lautstärke-Anzeige"}</div>`;
const start = () => M.an ? "" : `<div class="le-start">${M.fehler ? `<p>⚠️ ${M.fehler}</p>` : `<p>Das Mikrofon hört nur zu, wie laut es ist. Nichts wird aufgenommen oder gespeichert.</p>`}
    <button class="le-k" data-a="mikro">🎤 Mikrofon starten</button></div>`;
const zeitText = s => { s = Math.max(0, Math.ceil(s)); return s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} min` : `${s} s`; };
const tempo = () => wahl("zeit", [["30", "30 s"], ["60", "1 min"], ["120", "2 min"], ["300", "5 min"]], S.zeit);
const merkeAllg = `<b>So geht's</b>Mikrofon starten und das Gerät vorne hinlegen. Ist es zu streng oder zu locker, den Strich auf der Anzeige verschieben. Bei „Zeit“ stellst du ein, wie lange die Klasse leise sein muss.`;

const K = {};
/* Drachen-Eier */
K.drachen = () => {
    const s = S.drachen, neu = s.frisch;
    return { frage: "Psst … Je leiser ihr seid, desto schneller schlüpft der kleine Drache. Wird es zu laut, dauert es länger!",
        bild: `<div class="le">${mess()}
            <div class="le-szene le-tag"><div class="le-wolke" style="top:8%;animation-delay:-5s"></div><div class="le-wolke" style="top:20%;animation-delay:-24s;animation-duration:55s"></div>
                <div class="le-huegel"></div>
                <div class="le-geschluepft">${Array.from({ length: Math.min(s.n, 20) }, (_, i) => drache(i)).join("")}</div>
                ${neu ? `<div class="le-neu">${drache(s.n - 1)}</div><div class="le-fertig" style="align-items:flex-start;padding-top:18%">Geschlüpft! 🎉</div>` : `<div class="le-mitte">${ei(s.n)}${nest}</div>`}
                <div class="le-balken"><i></i></div>${start()}</div>
            <div class="le-info"><span>🐉 ${s.n} ${s.n === 1 ? "Drache" : "Drachen"} geschlüpft</span><span class="le-rest"></span></div></div>`,
        merke: merkeAllg, regler: tempo(), schritte: [] };
};
K.drachen.tick = (dt, laut, el, api) => {
    const s = S.drachen, z = +S.zeit;
    if (s.frisch){ s.frischZeit -= dt; if (s.frischZeit <= 0){ s.frisch = false; api.zeichnen(); } return; }
    s.p = Math.max(0, Math.min(1, s.p + (laut ? -2 * dt / z : dt / z)));
    const e = el.querySelector(".le-ei");
    if (e){ e.classList.toggle("r1", s.p > .3); e.classList.toggle("r2", s.p > .6); e.classList.toggle("r3", s.p > .85); e.classList.toggle("zittert", laut); e.classList.toggle("wackel", !laut && s.p > .75); }
    const b = el.querySelector(".le-balken i"); if (b) b.style.width = (s.p * 100) + "%";
    const r = el.querySelector(".le-rest"); if (r){ r.textContent = laut ? "Zu laut – das Ei braucht länger!" : `Noch ${zeitText((1 - s.p) * z)} leise sein`; r.className = "le-rest" + (laut ? " laut" : ""); }
    if (s.p >= 1){ s.p = 0; s.n++; s.frisch = true; s.frischZeit = 3.5; richtig(); api.zeichnen(); }
};

/* Schneemann bauen */
K.schnee = () => {
    const s = S.schnee;
    const flocken = Array.from({ length: 22 }, (_, i) => `<span class="le-flocke" style="left:${(i * 37) % 100}%;animation-duration:${6 + (i * 7) % 6}s;animation-delay:-${(i * 13) % 9}s;width:${4 + i % 4}px;height:${4 + i % 4}px"></span>`).join("");
    const mini = `<svg viewBox="0 0 40 60"><circle cx="20" cy="44" r="14" fill="#fff"/><circle cx="20" cy="22" r="10" fill="#fff"/><rect x="12" y="6" width="16" height="7" fill="#2b2b2b"/></svg>`;
    return { frage: "Psst … Seid ihr leise, wird der Schneemann Stück für Stück gebaut. Wird es zu laut, kommt die Sonne – und er schmilzt!",
        bild: `<div class="le">${mess()}
            <div class="le-szene le-nacht">${flocken}<div class="le-sonne"></div><div class="le-boden"></div>
                <svg class="le-sm" viewBox="0 0 300 300">${SM_TEILE.map((t, i) => `<g class="teil" data-i="${i}" style="opacity:0;transform-origin:${smOrte[i][0]}px ${smOrte[i][1]}px">${t}</g>`).join("")}</svg>
                <div class="le-zaehl">${Array.from({ length: Math.min(s.n, 12) }, () => mini).join("")}</div>
                ${s.frisch ? `<div class="le-fertig">Fertig gebaut! ⛄</div>` : ""}${start()}</div>
            <div class="le-info"><span>⛄ ${s.n} ${s.n === 1 ? "Schneemann" : "Schneemänner"}</span><span class="le-rest"></span></div></div>`,
        merke: merkeAllg, regler: tempo(), schritte: [] };
};
K.schnee.tick = (dt, laut, el, api) => {
    const s = S.schnee, z = +S.zeit, n = SM_TEILE.length;
    if (s.frisch){ s.frischZeit -= dt; if (s.frischZeit <= 0){ s.frisch = false; s.p = 0; api.zeichnen(); } }
    else s.p = Math.max(0, Math.min(1, s.p + (laut ? -1.5 * dt / z : dt / z)));
    const teile = s.frisch ? n : s.p * n;
    el.querySelectorAll(".le-sm g.teil").forEach((g, i) => { const f = Math.max(0, Math.min(1, teile - i)); g.style.opacity = f; g.style.transform = `scale(${.3 + .7 * f})`; });
    const so = el.querySelector(".le-sonne"); if (so) so.classList.toggle("an", laut && !s.frisch);
    const r = el.querySelector(".le-rest"); if (r && !s.frisch){ r.textContent = laut ? "Zu laut – die Sonne kommt!" : `Noch ${zeitText((1 - s.p) * z)} leise sein`; r.className = "le-rest" + (laut ? " laut" : ""); }
    if (!s.frisch && s.p >= 1){ s.n++; s.frisch = true; s.frischZeit = 4; richtig(); api.zeichnen(); }
};

/* Blumenwiese */
K.blumen = () => {
    const s = S.blumen;
    return { frage: "Psst … Bei Stille wachsen die Blumen. Wird es zu laut, kommt der Wind und knickt sie wieder um!",
        bild: `<div class="le">${mess()}
            <div class="le-szene le-wiese"><svg class="feld" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet">${BL.map((_, i) => blume(i)).join("")}</svg>
                ${s.frisch ? `<div class="le-biene">🐝</div><div class="le-biene" style="animation-delay:-3s">🦋</div><div class="le-fertig">Die Wiese blüht! 🌼</div>` : ""}${start()}</div>
            <div class="le-info"><span>🌼 ${s.n} ${s.n === 1 ? "Wiese" : "Wiesen"} zum Blühen gebracht</span><span class="le-rest"></span></div></div>`,
        merke: merkeAllg, regler: tempo(), schritte: [] };
};
K.blumen.tick = (dt, laut, el, api) => {
    const s = S.blumen, z = +S.zeit, n = BL.length;
    if (s.frisch){ s.frischZeit -= dt; if (s.frischZeit <= 0){ s.frisch = false; s.p = 0; api.zeichnen(); } }
    else s.p = Math.max(0, Math.min(1, s.p + (laut ? -1.5 * dt / z : dt / z)));
    const g = s.frisch ? n : s.p * n;
    el.querySelectorAll(".le-blume").forEach((b, i) => { const f = Math.max(0, Math.min(1, g - i)); b.style.transform = `scaleY(${f})`; const k = b.querySelector(".kopf"); if (k) k.style.transform = `scale(${Math.max(0, f * 2 - 1)}, ${f > 0 ? 1 / Math.max(f, .05) * Math.max(0, f * 2 - 1) : 0})`; });
    const w = el.querySelector(".le-wiese"); if (w) w.classList.toggle("wind", laut && !s.frisch);
    const r = el.querySelector(".le-rest"); if (r && !s.frisch){ r.textContent = laut ? "Zu laut – der Wind kommt!" : `Noch ${zeitText((1 - s.p) * z)} leise sein`; r.className = "le-rest" + (laut ? " laut" : ""); }
    if (!s.frisch && s.p >= 1){ s.n++; s.frisch = true; s.frischZeit = 5; richtig(); api.zeichnen(); }
};

/* Lautstärke-Ampel */
K.ampel = () => ({ frage: "Wie laut ist es gerade in der Klasse?",
    bild: `<div class="le">${mess()}
        <div class="le-szene le-ampel"><svg class="le-gesicht" viewBox="0 0 200 200"><circle class="kreis" cx="100" cy="100" r="92" fill="#5cb85c"/>
            <circle cx="70" cy="80" r="11" fill="#fff"/><circle cx="130" cy="80" r="11" fill="#fff"/><circle cx="70" cy="82" r="6" fill="#2b2b2b"/><circle cx="130" cy="82" r="6" fill="#2b2b2b"/>
            <path class="mund" d="M60 130 Q100 165 140 130" fill="none" stroke="#2b2b2b" stroke-width="8" stroke-linecap="round"/></svg>
            <div class="le-text">Schön leise</div>${start()}</div></div>`,
    merke: `<b>So geht's</b>Grün = schön leise, Gelb = etwas leiser bitte, Rot = zu laut. Die Grenze für Rot stellst du mit dem Strich auf der Anzeige ein.`, schritte: [] });
K.ampel.tick = (dt, laut, el) => {
    const g = +S.grenze, p = M.pegel, stufe = laut ? 2 : p > g * .75 ? 1 : 0;
    const k = el.querySelector(".le-gesicht .kreis"), m = el.querySelector(".le-gesicht .mund"), t = el.querySelector(".le-text");
    if (k) k.setAttribute("fill", ["#5cb85c", "#f5c923", "#e2453a"][stufe]);
    if (m) m.setAttribute("d", ["M60 130 Q100 165 140 130", "M62 138 L138 138", "M62 150 Q100 115 138 150"][stufe]);
    if (t) t.textContent = ["Schön leise", "Etwas leiser bitte", "Zu laut!"][stufe];
};

/* ---------- Schleife ---------- */
let api0 = null, el0 = null, raf = 0, letzte = 0;
function schleife(t){
    raf = 0;
    if (!el0 || !document.body.contains(el0) || !el0.classList.contains("an")){ return; }
    const dt = letzte ? Math.min(.25, (t - letzte) / 1000) : 0; letzte = t;
    if (M.an){
        const p = messen(dt), laut = istLaut();
        const b = el0.querySelector(".le-pegel"); if (b){ b.style.width = p + "%"; b.className = "le-pegel" + (laut ? " laut" : p > +S.grenze * .75 ? " mittel" : ""); }
        if (K[S.kap].tick) K[S.kap].tick(dt, laut, el0, api0);
    }
    raf = requestAnimationFrame(schleife);
}
function nachher(el, api){
    api0 = api; el0 = el;
    const r = el.querySelector(".le-mess input");
    if (r) r.addEventListener("input", () => { S.grenze = r.value; const st = el.querySelector(".le-strich"); if (st) st.style.left = r.value + "%"; try { localStorage.setItem("lt-leise-grenze", r.value); } catch (x) {} });
    if (!raf){ letzte = 0; raf = requestAnimationFrame(schleife); }
}
try { const g = localStorage.getItem("lt-leise-grenze"); if (g) S.grenze = g; } catch (x) {}
Object.keys(K).forEach(k => {
    const f = K[k];
    const neuF = function(){ const d = f(); d.nachher = nachher; return d; };
    Object.assign(neuF, f);
    neuF.knopf = async (a, t, api) => { if (a === "mikro"){ await mikroStart(); api.zeichnen(); } };
    neuF.set = (k2, v) => { S[k2] = v; };
    K[k] = neuF;
});

const leise = ET.neu({ id: "leisewerkstatt", titel: "Leise-Wald", unter: "Sammeln & Lautstärke-Ampel", hash: "stille", speicher: "lt-leise", ohneSilben: true,
    kapitel: [["drachen", "Drachen-Eier"], ["schnee", "Schneemann bauen"], ["blumen", "Blumenwiese"], ["ampel", "Lautstärke-Ampel"]], K, S, aufgebaut: css });
const zu = leise.schliessen; leise.schliessen = () => { mikroStopp(); if (raf) cancelAnimationFrame(raf); raf = 0; zu(); };
leise.kapitel = k => { if (K[k]) S.kap = k; leise.oeffnen(); };
window.tafelLeise = leise;
})();
