/* ===============================================================
   Leise-Wald · Sammel-Welten & Lautstärke-Ampel
   Drachen-Eier · Pinguin-Rutsche · Blumengarten · Lautstärke-Ampel
   Hängt sich in die Leise-Welten ein (tafel-leise-welten.js).
   Je leiser die Klasse, desto mehr wird gesammelt. Bei Lärm geht es zurück.
   =============================================================== */
(function(){
"use strict";
const LW = window.leiseWelten; if (!LW) return;
const W = LW.WELTEN;

const CSS = `
@keyframes s3Atmen{ 0%,100%{ transform:scale(1,1); } 50%{ transform:scale(1.03,.97); } }
@keyframes s3Wackel{ 0%,100%{ transform:rotate(0); } 25%{ transform:rotate(-5deg); } 75%{ transform:rotate(5deg); } }
@keyframes s3Zittern{ 0%,100%{ transform:translateX(0) rotate(0); } 25%{ transform:translateX(-4px) rotate(-2.5deg); } 75%{ transform:translateX(4px) rotate(2.5deg); } }
@keyframes s3Plopp{ 0%{ transform:scale(0); opacity:0; } 60%{ transform:scale(1.18); opacity:1; } 100%{ transform:scale(1); opacity:1; } }
@keyframes s3Schweben{ 0%,100%{ transform:translate(0,0); } 33%{ transform:translate(14px,-18px); } 66%{ transform:translate(-12px,-6px); } }
@keyframes s3Glimmen{ 0%,100%{ opacity:.25; } 50%{ opacity:1; } }
@keyframes s3Deckel{ 0%{ transform:translate(0,0) rotate(0); opacity:1; } 100%{ transform:translate(150px,-260px) rotate(120deg); opacity:0; } }
@keyframes s3Funken{ 0%{ transform:scale(.2); opacity:1; } 100%{ transform:scale(1.8); opacity:0; } }
@keyframes s3Polar{ 0%,100%{ opacity:.35; transform:translateX(0); } 50%{ opacity:.85; transform:translateX(40px); } }
@keyframes s3Wiegen{ 0%,100%{ transform:rotate(-2.5deg); } 50%{ transform:rotate(2.5deg); } }
@keyframes s3Sturm{ 0%,100%{ transform:rotate(-14deg); } 50%{ transform:rotate(4deg); } }
@keyframes s3Drehen{ to{ transform:rotate(360deg); } }
@keyframes s3Flug{ 0%{ transform:translate(-10vw,10vh) rotate(-8deg); } 30%{ transform:translate(30vw,-6vh) rotate(6deg); } 60%{ transform:translate(62vw,8vh) rotate(-6deg); } 100%{ transform:translate(112vw,-10vh) rotate(4deg); } }

.s3-zaehl{ position:absolute; left:50%; top:66px; transform:translateX(-50%); z-index:16; display:flex; align-items:center; gap:8px; padding:8px 18px; border-radius:999px;
  background:rgba(255,255,255,.18); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); color:#fff; font:900 clamp(15px,2.2vmin,22px) "Nunito",sans-serif; text-shadow:0 1px 4px rgba(0,0,0,.35); box-shadow:inset 0 1px 0 rgba(255,255,255,.35), 0 6px 20px rgba(0,0,0,.15); white-space:nowrap; }
.s3-zaehl b{ font-size:1.25em; font-variant-numeric:tabular-nums; }
.s3-atmen{ transform-box:fill-box; transform-origin:50% 100%; animation:s3Atmen 3.2s ease-in-out infinite; }
.s3-plopp{ transform-box:fill-box; transform-origin:50% 100%; animation:s3Plopp .9s cubic-bezier(.3,1.5,.5,1) both; }
.s3-lauf{ transition:transform 1.8s cubic-bezier(.45,.05,.25,1); }
.s3-glueh{ animation:s3Glimmen 3s ease-in-out infinite; }
.s3-schweb{ animation:s3Schweben 9s ease-in-out infinite; }

/* Drachen */
.w-drachen{ background:#2b2350; }
.w-drachen .ei{ transform-box:fill-box; transform-origin:50% 100%; }
.w-drachen .ei.wackel{ animation:s3Wackel 1.1s ease-in-out infinite; }
.w-drachen.laut .ei{ animation:s3Zittern .16s linear infinite; }
.w-drachen .riss{ stroke-dasharray:1 1; stroke-dashoffset:1; }
.w-drachen .deckel.fliegt{ transform-box:fill-box; transform-origin:50% 50%; animation:s3Deckel 1.1s cubic-bezier(.2,.7,.4,1) forwards; }
.w-drachen .funken.los circle{ transform-box:fill-box; transform-origin:50% 50%; animation:s3Funken 1.3s ease-out forwards; }
.w-drachen.laut .dr .s3-atmen{ animation:s3Zittern .2s linear infinite; }
.w-drachen .s3-wachs{ transform-box:fill-box; transform-origin:50% 100%; animation:s3Wachs 1.4s cubic-bezier(.3,1.4,.5,1); }
@keyframes s3Wachs{ 0%{ transform:scale(.8); } 45%{ transform:scale(1.14); } 70%{ transform:scale(.96); } 100%{ transform:scale(1); } }
.w-drachen .flattert .dr-fl, .w-drachen .startet .dr-fl{ transform-box:fill-box; transform-origin:50% 75%; animation:s3Flap .45s ease-in-out infinite alternate; }
@keyframes s3Flap{ from{ transform:scale(1,1); } to{ transform:scale(1.06,.5); } }
.w-drachen .dr-flamme{ opacity:0; transform-box:fill-box; transform-origin:50% 0; }
.w-drachen .flattert .dr-flamme{ animation:s3Flamme 7s ease-out infinite; }
@keyframes s3Flamme{ 0%,78%{ opacity:0; transform:scale(.2,.2); } 84%{ opacity:1; transform:scale(1.2,1.6); } 94%{ opacity:.9; transform:scale(1,1.3); } 100%{ opacity:0; transform:scale(.6,.8); } }
.w-drachen .dr-himmel ellipse[filter="url(#drWeich)"]{ display:none; }
.w-drachen .flieger{ animation:s3Kreisen 46s linear infinite; }
@keyframes s3Kreisen{ from{ transform:translateX(-320px); } to{ transform:translateX(1920px); } }
.w-drachen .flieger.weg{ transition:opacity 1.5s; opacity:0; }
.w-drachen .startet{ transition:transform 2.4s cubic-bezier(.5,0,.6,1) !important; }

/* Pinguine */
.w-pinguine{ background:#10204a; }
.w-pinguine .polar{ animation:s3Polar 12s ease-in-out infinite; }
.w-pinguine .watschel{ transform-box:fill-box; transform-origin:50% 100%; animation:s3Wackel .42s ease-in-out infinite; }
.w-pinguine.laut .watschel{ animation:s3Zittern .16s linear infinite; }
.w-pinguine .s3-strike{ position:absolute; left:50%; top:30%; z-index:17; transform:translateX(-50%); text-align:center; pointer-events:none; font:900 clamp(44px,11vmin,120px) "Nunito",sans-serif; color:#fff; letter-spacing:.04em; text-shadow:0 6px 0 #2f78d0, 0 10px 30px rgba(0,0,0,.35); animation:s3Strike 2.6s cubic-bezier(.3,1.4,.5,1) forwards; white-space:nowrap; }
.w-pinguine .s3-strike small{ display:block; font-size:.28em; letter-spacing:.02em; text-shadow:0 2px 8px rgba(0,0,0,.4); }
@keyframes s3Strike{ 0%{ transform:translateX(-50%) scale(.2) rotate(-12deg); opacity:0; } 18%{ transform:translateX(-50%) scale(1.12) rotate(3deg); opacity:1; } 28%{ transform:translateX(-50%) scale(1) rotate(0); } 80%{ opacity:1; } 100%{ transform:translateX(-50%) scale(1.05); opacity:0; } }
.w-pinguine .auge-zu, .w-pinguine .fl-ohr{ opacity:0; transition:opacity .15s; }
.w-pinguine .fl, .w-pinguine .auge{ transition:opacity .15s; }
.w-pinguine.laut .pg-ebene .fl, .w-pinguine.laut .pg-ebene .auge{ opacity:0; }
.w-pinguine.laut .pg-ebene .fl-ohr, .w-pinguine.laut .pg-ebene .auge-zu{ opacity:1; }
.w-pinguine.laut .pg-ebene .s3-atmen{ animation:s3Zittern .22s linear infinite; }
.w-pinguine .scholle{ animation:s3Wiegen 6s ease-in-out infinite; transform-box:fill-box; transform-origin:50% 50%; }

/* Garten */
.w-garten{ background:#9fd3f5; }
.w-garten .sonnenstrahlen{ transform-box:fill-box; transform-origin:50% 50%; animation:s3Drehen 90s linear infinite; }
.w-garten .bl-wiegen{ transform-box:fill-box; transform-origin:50% 100%; animation:s3Wiegen 4s ease-in-out infinite; }
.w-garten.laut .bl-wiegen{ animation:s3Sturm .7s ease-in-out infinite; }
.w-garten .falter{ position:absolute; left:0; top:28%; font-size:clamp(28px,5vmin,52px); animation:s3Flug 9s linear 1 forwards; filter:drop-shadow(0 4px 6px rgba(0,0,0,.2)); }

/* Ampel */
.w-ampel{ background:#0d1626; }
.w-ampel .lampe-an, .w-ampel .lampe-glow{ transition:opacity .45s ease; }
.w-ampel .s3-label{ position:absolute; left:50%; bottom:9%; transform:translateX(-50%); z-index:5; text-align:center; font:900 clamp(30px,6.5vmin,72px) "Nunito",sans-serif; white-space:nowrap; transition:color .45s; text-shadow:0 4px 24px rgba(0,0,0,.45); }
.w-ampel .s3-label small{ display:block; font-size:.3em; font-weight:800; letter-spacing:.16em; text-transform:uppercase; color:rgba(255,255,255,.5); margin-bottom:6px; }
@media (max-aspect-ratio: 1/1){ .w-ampel svg.amp{ transform:scale(2.3); transform-origin:50% 38%; } .w-ampel .s3-label{ bottom:12%; }
  .l2-szene.w-drachen svg.mitte, .l2-szene.w-pinguine svg.mitte, .l2-szene.w-garten svg.mitte{ transform:scale(1.7); transform-origin:50% 100%; } }
`;
const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

const richtung = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
const zaehler = (sz, txt) => { const d = document.createElement("div"); d.className = "s3-zaehl"; d.innerHTML = txt(0); sz.appendChild(d); return n => { d.innerHTML = txt(n); }; };
const NS = "http://www.w3.org/2000/svg";
const svgG = html => { const g = document.createElementNS(NS, "g"); g.innerHTML = html; return g; };
const einordnen = (ebene, g, y) => { g.dataset.y = y; const davor = [...ebene.children].find(c => +c.dataset.y > y); ebene.insertBefore(g, davor || null); };
const neuAnimieren = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };

/* =====================================================================
   1) Drachen-Eier
   ===================================================================== */
const DR_FARBEN = [
    ["#8fe0a0", "#3aa15a", "#1f6b39", "#b9f0c4"], ["#ffb08a", "#e2603a", "#9c3518", "#ffd2b8"], ["#9cc8ff", "#3f7fd8", "#1f4f9a", "#cfe3ff"],
    ["#d4b2ff", "#8e5bc7", "#5a2f8f", "#eadbff"], ["#ffe08a", "#e8a91c", "#9a6a00", "#fff0c2"], ["#ffaed0", "#e0568f", "#9a2a5c", "#ffd6e7"], ["#8fe6dc", "#2fb5a8", "#16756c", "#c8f4ef"]];
const EI_FARBEN = [["#fdf3e1", "#e9c99a", "#c98a4a"], ["#e8f3ff", "#b8d6f5", "#5b93d1"], ["#fde8f1", "#f3bcd3", "#d86a9a"], ["#ecf8e6", "#c3e6b2", "#6aaf55"], ["#f3ecfd", "#d6c3f2", "#8a63c9"], ["#fff8dc", "#f3df9a", "#d0a520"]];

function drDefs(){
    return DR_FARBEN.map(([h, m, d, b], i) => `
        <radialGradient id="drK${i}" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="${h}"/><stop offset=".55" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></radialGradient>
        <linearGradient id="drF${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m}" stop-opacity=".95"/><stop offset="1" stop-color="${d}"/></linearGradient>
        <radialGradient id="drB${i}" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join("") + `
        <linearGradient id="drHorn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#e6c98a"/></linearGradient>
        <radialGradient id="drAuge" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#5a4a3a"/><stop offset=".6" stop-color="#231a12"/><stop offset="1" stop-color="#0d0905"/></radialGradient>
        <filter id="drWeich" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
        <filter id="drWange" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
        <linearGradient id="drFeuer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffb02e"/><stop offset="1" stop-color="#e8401c" stop-opacity="0"/></linearGradient>`;
}
/* Drache, Füße bei (0,0). st = Lebensstufe: 0 Baby · 1 Jungdrache · 2 erwachsen
   Mit dem Alter: größere Flügel, längere Hörner, Hals, Kopfkrause, kleinere „Babyaugen“ */
function drache(i, st = 0){
    const k = i % DR_FARBEN.length, d = DR_FARBEN[k][2];
    const W = [1, 1.25, 1.9][st], H = [1, 1.5, 2][st], A = [1, .8, .64][st], HALS = [0, 14, 26][st], S = [1, 1.25, 1.5][st];
    const um = (x, y, f, fy = f) => `translate(${x} ${y}) scale(${f} ${fy}) translate(${-x} ${-y})`;
    return `<ellipse cx="0" cy="2" rx="${56 * (1 + st * .15)}" ry="10" fill="#000" opacity=".3" filter="url(#drWeich)"/>
    <g class="s3-atmen">
      <g transform="${um(26, -20, S)}"><path d="M30 -22 C70 -18 86 -40 78 -62 C92 -52 98 -28 80 -10 C64 4 40 0 26 -8Z" fill="url(#drK${k})"/>
      <path d="M76 -64 L96 -74 L90 -52 Z" fill="${d}"/></g>
      <g transform="${um(0, -62, W)}"><g class="dr-fl">
        <path d="M-34 -70 C-70 -110 -104 -96 -110 -64 C-96 -74 -86 -66 -84 -56 C-74 -66 -62 -60 -60 -48 C-50 -58 -40 -54 -36 -46Z" fill="url(#drF${k})" stroke="${d}" stroke-width="2"/>
        <path d="M34 -70 C70 -110 104 -96 110 -64 C96 -74 86 -66 84 -56 C74 -66 62 -60 60 -48 C50 -58 40 -54 36 -46Z" fill="url(#drF${k})" stroke="${d}" stroke-width="2"/>
        <path d="M-40 -72 L-92 -78 M40 -72 L92 -78" stroke="${d}" stroke-width="2" opacity=".5"/></g></g>
      <ellipse cx="0" cy="-46" rx="44" ry="42" fill="url(#drK${k})"/>
      <ellipse cx="0" cy="-40" rx="27" ry="30" fill="url(#drB${k})"/>
      <path d="M-20 -54 Q0 -48 20 -54 M-24 -40 Q0 -34 24 -40 M-21 -26 Q0 -20 21 -26" stroke="${d}" stroke-width="2" fill="none" opacity=".25"/>
      <ellipse cx="-24" cy="-4" rx="16" ry="9" fill="url(#drK${k})"/><ellipse cx="24" cy="-4" rx="16" ry="9" fill="url(#drK${k})"/>
      <path d="M-34 -1 l-3 5 M-28 1 l-2 5 M-22 1 l0 5 M34 -1 l3 5 M28 1 l2 5 M22 1 l0 5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="-30" cy="-46" rx="9" ry="13" transform="rotate(25 -30 -46)" fill="url(#drK${k})"/><ellipse cx="30" cy="-46" rx="9" ry="13" transform="rotate(-25 30 -46)" fill="url(#drK${k})"/>
      ${st ? `<ellipse cx="0" cy="${-82 - HALS / 2}" rx="${24 - st * 2}" ry="${16 + HALS / 2}" fill="url(#drK${k})"/><ellipse cx="0" cy="${-78 - HALS / 2}" rx="${13 - st}" ry="${10 + HALS / 2}" fill="url(#drB${k})"/>` : ""}
      <g transform="translate(0 ${-HALS})">
        ${st ? `<path d="M-40 -110 L-${62 + st * 8} -${118 + st * 4} L-46 -98 L-${64 + st * 8} -96 L-42 -88Z M40 -110 L${62 + st * 8} -${118 + st * 4} L46 -98 L${64 + st * 8} -96 L42 -88Z" fill="${d}" opacity=".9"/>` : ""}
        <g transform="${um(-16, -132, H)}"><path d="M-24 -128 C-34 -150 -30 -164 -18 -170 C-24 -156 -16 -146 -10 -136Z" fill="url(#drHorn)"/></g>
        <g transform="${um(16, -132, H)}"><path d="M24 -128 C34 -150 30 -164 18 -170 C24 -156 16 -146 10 -136Z" fill="url(#drHorn)"/></g>
        <path d="M-8 -136 L0 ${-152 - st * 8} L8 -136Z M-20 -130 L-16 ${-144 - st * 6} L-8 -132Z M20 -130 L16 ${-144 - st * 6} L8 -132Z" fill="${d}"/>
        <ellipse cx="0" cy="-102" rx="44" ry="38" fill="url(#drK${k})"/>
        <ellipse cx="0" cy="${-86 + st * 2}" rx="${24 + st * 3}" ry="${15 + st * 2}" fill="url(#drB${k})"/>
        <ellipse cx="-7" cy="${-90 + st * 2}" rx="2.6" ry="1.8" fill="${d}"/><ellipse cx="7" cy="${-90 + st * 2}" rx="2.6" ry="1.8" fill="${d}"/>
        <path d="M-${10 + st * 3} ${-80 + st * 3} Q0 ${-73 + st * 3} ${10 + st * 3} ${-80 + st * 3}" stroke="#3a2418" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        ${st === 2 ? `<path d="M7 -76 l3 5 l3 -5Z" fill="#fff"/><path class="dr-flamme" d="M0 -70 C-12 -56 -8 -36 2 -22 C4 -38 14 -40 10 -54 C18 -44 16 -32 22 -26 C30 -44 18 -64 0 -70Z" fill="url(#drFeuer)"/>` : ""}
        <g transform="${um(-16, -108, A)}"><ellipse cx="-16" cy="-108" rx="11" ry="13" fill="#fff"/><ellipse cx="-15" cy="-106" rx="7.5" ry="9" fill="url(#drAuge)"/><circle cx="-12" cy="-110" r="3" fill="#fff"/><circle cx="-17" cy="-102" r="1.4" fill="#fff" opacity=".8"/></g>
        <g transform="${um(16, -108, A)}"><ellipse cx="16" cy="-108" rx="11" ry="13" fill="#fff"/><ellipse cx="15" cy="-106" rx="7.5" ry="9" fill="url(#drAuge)"/><circle cx="18" cy="-110" r="3" fill="#fff"/><circle cx="13" cy="-102" r="1.4" fill="#fff" opacity=".8"/></g>
        ${st ? `<path d="M-28 -124 L-8 -118 M28 -124 L8 -118" stroke="${d}" stroke-width="${st + 2}" stroke-linecap="round"/>` : `<ellipse cx="-30" cy="-90" rx="7" ry="4.5" fill="#ff8fa3" opacity=".6" filter="url(#drWange)"/><ellipse cx="30" cy="-90" rx="7" ry="4.5" fill="#ff8fa3" opacity=".6" filter="url(#drWange)"/>`}
        <path d="M-34 -122 Q-20 -134 -6 -126" stroke="#fff" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/>
      </g>
    </g>`;
}
const DR_PLAETZE = [[540, 812, .78], [1060, 812, .78], [440, 858, .86], [1160, 858, .86], [640, 882, .92], [960, 882, .92], [470, 770, .62], [1130, 770, .62], [560, 748, .54], [1040, 748, .54], [740, 900, .98], [860, 900, .98]];

W.drachen = { titel: "Drachen-Eier", emoji: "🐉", art: "sammeln", stueck: "Drache",
  text: "Bei Stille bekommt das Ei Risse, wackelt – und ein kleiner Drache schlüpft. Dann kommt das nächste Ei. Wird es zu laut, zittert das Ei und es dauert länger.",
  aufbauen(sz){
    const sterne = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 397) % 1600}" cy="${(i * 131) % 330}" r="${1 + i % 3 * .6}" fill="#fff" class="s3-glueh" style="animation-delay:${-i * .37}s;animation-duration:${3 + i % 4}s"/>`).join("");
    const gluehw = Array.from({ length: 18 }, (_, i) => { const x = 150 + (i * 271) % 1300, y = 420 + (i * 97) % 360; return `<g class="s3-schweb" style="animation-delay:${-i * .9}s;animation-duration:${7 + i % 5}s"><circle cx="${x}" cy="${y}" r="10" fill="#ffe9a0" filter="url(#dGlow2)" class="s3-glueh" style="animation-delay:${-i * .5}s"/><circle cx="${x}" cy="${y}" r="2.6" fill="#fffbe0"/></g>`; }).join("");
    sz.innerHTML = `
      <svg class="voll" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="dHimmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1b45"/><stop offset=".38" stop-color="#4a3576"/><stop offset=".62" stop-color="#b8648a"/><stop offset=".8" stop-color="#f29c7a"/><stop offset="1" stop-color="#ffd59a"/></linearGradient>
          <radialGradient id="dSonne" cx=".5" cy=".72" r=".45"><stop offset="0" stop-color="#fff2c2" stop-opacity=".95"/><stop offset=".25" stop-color="#ffc98a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a7a" stop-opacity="0"/></radialGradient>
          <linearGradient id="dBerg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b5f9e"/><stop offset="1" stop-color="#c58aa0"/></linearGradient>
          <linearGradient id="dBerg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f3f78"/><stop offset="1" stop-color="#8a6a92"/></linearGradient>
          <linearGradient id="dHuegel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d8a6a"/><stop offset="1" stop-color="#2f5a48"/></linearGradient>
          <linearGradient id="dWiese" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8a52"/><stop offset="1" stop-color="#1f4a32"/></linearGradient>
          <filter id="dFern" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>
          <filter id="dGlow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
        </defs>
        <rect width="1600" height="900" fill="url(#dHimmel)"/>${sterne}
        <rect width="1600" height="900" fill="url(#dSonne)"/>
        <circle cx="1270" cy="150" r="46" fill="#fff6dc" opacity=".9"/><circle cx="1270" cy="150" r="90" fill="#fff6dc" opacity=".2" filter="url(#dGlow)"/>
        <path d="M-100 600 L120 420 L260 500 L430 340 L600 520 L760 400 L920 530 L1100 360 L1280 500 L1440 400 L1700 560 V900 H-100Z" fill="url(#dBerg1)" filter="url(#dFern)" opacity=".85"/>
        <path d="M430 340 L470 372 L440 378 L405 360Z M1100 360 L1140 392 L1108 396 L1078 380Z" fill="#fff" opacity=".5" filter="url(#dFern)"/>
        <path d="M-100 660 L80 540 L250 610 L420 520 L640 640 L860 560 L1060 650 L1260 540 L1450 620 L1700 580 V900 H-100Z" fill="url(#dBerg2)" filter="url(#dFern)"/>
        <path d="M-100 720 Q300 640 700 700 T1700 690 V900 H-100Z" fill="url(#dHuegel)"/>
        <path d="M-100 790 Q400 740 800 770 T1700 770 V900 H-100Z" fill="url(#dWiese)"/>
      </svg>
      <svg class="voll mitte" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>${drDefs()}
          ${EI_FARBEN.map(([a, b, c], i) => `<radialGradient id="eK${i}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${a}"/><stop offset=".8" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join("")}
          <linearGradient id="dFels" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d8aa6"/><stop offset=".5" stop-color="#5f5a78"/><stop offset="1" stop-color="#36324a"/></linearGradient>
          <linearGradient id="dNest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79358"/><stop offset="1" stop-color="#6b4320"/></linearGradient>
          <filter id="dKorn"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
          <filter id="dSch" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
          <filter id="dGlow2" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
          <radialGradient id="dLicht" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffcf5a" stop-opacity="0"/></radialGradient>
        </defs>
        <g class="dr-himmel"></g>
        <ellipse cx="800" cy="808" rx="230" ry="26" fill="#0d1a12" opacity=".45" filter="url(#dSch)"/>
        <path d="M600 800 C590 740 640 700 720 694 C780 688 840 690 900 696 C960 702 1010 740 1000 800 Z" fill="url(#dFels)"/>
        <path d="M600 800 C590 740 640 700 720 694 C780 688 840 690 900 696 C960 702 1010 740 1000 800 Z" fill="#fff" filter="url(#dKorn)"/>
        <path d="M650 730 C700 712 760 708 800 710" stroke="#fff" stroke-width="5" opacity=".18" fill="none" stroke-linecap="round"/>
        <circle class="ei-licht" cx="800" cy="610" r="160" fill="url(#dLicht)" opacity="0"/>
        <g class="dr-ebene"></g>
        <g class="ei-ganz">
          <g class="ei">
            <ellipse cx="800" cy="700" rx="80" ry="14" fill="#000" opacity=".3" filter="url(#drWeich)"/>
            <path class="ei-form" d="M800 488 C740 488 708 590 708 640 C708 690 748 716 800 716 C852 716 892 690 892 640 C892 590 860 488 800 488Z" fill="url(#eK0)"/>
            <g class="ei-tupfen" opacity=".55"><ellipse cx="770" cy="560" rx="13" ry="10"/><ellipse cx="836" cy="545" rx="8" ry="7"/><ellipse cx="846" cy="628" rx="17" ry="14"/><ellipse cx="760" cy="660" rx="10" ry="9"/><ellipse cx="805" cy="610" rx="7" ry="6"/><ellipse cx="826" cy="684" rx="9" ry="6"/></g>
            <path d="M752 540 C744 566 742 590 746 610" stroke="#fff" stroke-width="10" opacity=".55" fill="none" stroke-linecap="round"/>
            <g fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path class="riss-g" d="M714 612 L736 600 L748 616 L766 598 L782 614 L798 596 L814 614 L832 596 L850 612 L868 598 L886 610" stroke="#ffe27a" stroke-width="9" opacity="0" filter="url(#drWange)"/>
              <path class="riss" pathLength="1" d="M714 612 L736 600 L748 616 L766 598 L782 614" stroke="#4a2e18" stroke-width="4"/>
              <path class="riss" pathLength="1" d="M782 614 L798 596 L814 614 L832 596 L850 612 L868 598 L886 610" stroke="#4a2e18" stroke-width="4"/>
              <path class="riss" pathLength="1" d="M800 490 L792 518 L808 532 L796 556 L806 570" stroke="#4a2e18" stroke-width="3.5"/>
            </g>
          </g>
        </g>
        <g class="schlupf" opacity="0">
          <path class="unten" d="M714 612 L736 600 L748 616 L766 598 L782 614 L798 596 L814 614 L832 596 L850 612 L868 598 L886 610 C892 628 892 634 892 640 C892 690 852 716 800 716 C748 716 708 690 708 640 C708 632 710 622 714 612Z" fill="url(#eK0)"/>
          <g class="deckel"><path d="M714 612 L736 600 L748 616 L766 598 L782 614 L798 596 L814 614 L832 596 L850 612 L868 598 L886 610 C878 560 850 488 800 488 C750 488 722 560 714 612Z" fill="url(#eK0)"/></g>
          <g class="funken">${Array.from({ length: 12 }, (_, i) => `<circle cx="${(800 + Math.cos(i * .52) * 140).toFixed(0)}" cy="${(580 + Math.sin(i * .52) * 120).toFixed(0)}" r="${5 + i % 3 * 3}" fill="${["#fff3b0", "#ffd1e6", "#c8f4ef"][i % 3]}"/>`).join("")}</g>
        </g>
        <g class="nest">
          <path d="M700 702 C690 680 720 664 760 672 C800 662 850 664 880 672 C910 666 914 690 900 702 C880 722 720 722 700 702Z" fill="url(#dNest)"/>
          <path d="M704 690 Q780 712 900 688 M712 700 Q800 676 892 702 M720 680 Q800 700 880 676" stroke="#e2b276" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
          <path d="M708 696 Q760 676 830 704 M770 682 Q840 712 896 692" stroke="#5a3418" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
        </g>
        ${gluehw}
      </svg>`;
    const svg = sz.querySelectorAll("svg")[1], ebene = svg.querySelector(".dr-ebene"), eiG = svg.querySelector(".ei"), ganz = svg.querySelector(".ei-ganz");
    const risse = [...svg.querySelectorAll(".riss")], glut = svg.querySelector(".riss-g"), licht = svg.querySelector(".ei-licht"), schlupf = svg.querySelector(".schlupf");
    const zeig = zaehler(sz, n => `🐉 <b>${n}</b> ${n === 1 ? "Drache" : "Drachen"} geschlüpft`);
    const himmel = svg.querySelector(".dr-himmel");
    const drs = [];   // Drachen am Boden: { g, i, geb, st, pl }
    const GROESSE = [1, 1.15, 1.15];
    const freierPlatz = () => { for (let k = 0; k < DR_PLAETZE.length; k++) if (!drs.some(d => d.pl === k)) return k; return -1; };
    const setzePlatz = d => { const [x, y, sk] = DR_PLAETZE[d.pl]; d.g.style.transform = `translate(${x}px, ${y}px) scale(${sk * GROESSE[d.st]})`; };
    function wachsen(d){ d.st = 1; d.g.innerHTML = `<g class="s3-wachs">${drache(d.i, 1)}</g>`; setzePlatz(d); }
    function abheben(d){
        drs.splice(drs.indexOf(d), 1);
        const [x] = DR_PLAETZE[d.pl], hoehe = 190 + ((d.i * 67) % 170);
        d.g.innerHTML = `<g class="startet">${drache(d.i, 2)}</g>`; d.g.classList.add("startet");
        void d.g.getBoundingClientRect();
        d.g.style.transform = `translate(${x + (x < 800 ? -120 : 120)}px, ${hoehe}px) scale(.5)`;
        setTimeout(() => {
            d.g.remove();
            const dauer = 46, q = Math.max(0, Math.min(1, (x + (x < 800 ? -120 : 120) + 320) / 2240));
            const f = svgG(`<g transform="translate(0 ${hoehe})"><g class="s3-schweb" style="animation-delay:${-d.i * 1.3}s"><g transform="scale(.5)"><g class="flattert">${drache(d.i, 2)}</g></g></g></g>`);
            f.classList.add("flieger"); f.style.animationDelay = `${-q * dauer}s`;
            himmel.appendChild(f);
            const alle = [...himmel.querySelectorAll(".flieger:not(.weg)")];
            if (alle.length > 7){ alle[0].classList.add("weg"); setTimeout(() => alle[0].remove(), 1600); }
        }, 2450);
    }
    const farbeEi = n => { const f = `url(#eK${n % EI_FARBEN.length})`; svg.querySelectorAll(".ei-form, .schlupf path").forEach(x => x.setAttribute("fill", f)); svg.querySelector(".ei-tupfen").setAttribute("fill", EI_FARBEN[n % EI_FARBEN.length][2]); };
    farbeEi(0);
    let warte = 0, neuEi = false;
    return {
      schritt(p, laut, dt){
        sz.classList.toggle("laut", laut && warte <= 0);
        if (warte > 0){
          warte -= dt;
          if (warte < 1.2 && !neuEi){ neuEi = true; schlupf.setAttribute("opacity", 0); ganz.style.display = ""; neuAnimieren(ganz, "s3-plopp"); }
          return;
        }
        [[0, .45], [.25, .7], [.5, .9]].forEach(([a, b], i) => risse[i].style.strokeDashoffset = (1 - Math.max(0, Math.min(1, (p - a) / (b - a)))).toFixed(3));
        glut.setAttribute("opacity", Math.max(0, (p - .8) / .2).toFixed(2));
        licht.setAttribute("opacity", Math.max(0, (p - .7) / .3 * .9).toFixed(2));
        eiG.classList.toggle("wackel", !laut && p > .6);
      },
      geschafft(n){
        const i = n - 1;
        ganz.style.display = "none"; licht.setAttribute("opacity", 0); ganz.classList.remove("s3-plopp");
        schlupf.setAttribute("opacity", 1);
        neuAnimieren(schlupf.querySelector(".deckel"), "fliegt");
        neuAnimieren(schlupf.querySelector(".funken"), "los");
        // Die älteren Drachen werden größer – und die Erwachsenen fliegen los
        let erwachsen = 0;
        drs.slice().forEach(d => { const alter = n - d.geb; if (alter >= 4){ erwachsen++; setTimeout(() => abheben(d), 2600); } else if (alter >= 2 && d.st < 1) setTimeout(() => wachsen(d), 2600); });
        let pl = freierPlatz();
        if (pl < 0){ const alt = drs[0]; pl = alt.pl; drs.shift(); alt.g.remove(); }
        const g = svgG(`<g class="s3-plopp">${drache(i)}</g>`); g.classList.add("dr", "s3-lauf");
        g.style.transform = "translate(800px, 680px) scale(1.15)";
        const neuD = { g, i, geb: n, st: 0, pl };
        drs.push(neuD);
        einordnen(ebene, g, DR_PLAETZE[pl][1]);
        setTimeout(() => setzePlatz(neuD), 2300);
        zeig(n);
        setTimeout(() => farbeEi(n), 2600);
        risse.forEach(r => r.style.strokeDashoffset = 1); glut.setAttribute("opacity", 0); eiG.classList.remove("wackel");
        warte = 3.8; neuEi = false;
        return ["Geschlüpft! 🎉", erwachsen ? `${erwachsen === 1 ? "Ein Drache ist" : erwachsen + " Drachen sind"} jetzt erwachsen und ${erwachsen === 1 ? "fliegt" : "fliegen"} los!` : `${n} ${n === 1 ? "kleiner Drache ist" : "kleine Drachen sind"} schon da.`];
      }
    };
  } };

/* =====================================================================
   2) Pinguin-Rutsche
   ===================================================================== */
const SCHAL = [["#e2453a", "#a81e1e"], ["#2f78d0", "#174a8a"], ["#f5c923", "#c8930c"], ["#3aa15a", "#1f6b39"], ["#8e5bc7", "#5a2f8f"], ["#ff8fab", "#c8507a"], ["#f08a24", "#b85a0c"]];
function pgDefs(){
    return `<radialGradient id="pgK" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#4a5a78"/><stop offset=".5" stop-color="#1e2638"/><stop offset="1" stop-color="#0b0f18"/></radialGradient>
      <radialGradient id="pgB" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#eef3fa"/><stop offset="1" stop-color="#c9d5e6"/></radialGradient>
      <linearGradient id="pgO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset="1" stop-color="#f08a24"/></linearGradient>
      ${SCHAL.map(([a, b], i) => `<linearGradient id="pgS${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join("")}
      <filter id="pgW" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>`;
}
/* Pinguin nach rechts schauend, Füße bei (0,0), etwa 130 hoch */
function pinguin(i, atmen = true){
    const s = i % SCHAL.length;
    return `<ellipse cx="0" cy="2" rx="40" ry="8" fill="#0a1a33" opacity=".35" filter="url(#pgW)"/>
      <g${atmen ? ' class="s3-atmen"' : ""}>
      <ellipse cx="-12" cy="0" rx="13" ry="6" fill="url(#pgO)"/><ellipse cx="14" cy="0" rx="13" ry="6" fill="url(#pgO)"/>
      <path d="M0 -130 C-38 -130 -48 -80 -46 -50 C-44 -16 -26 -2 0 -2 C26 -2 46 -16 46 -50 C48 -80 38 -130 0 -130Z" fill="url(#pgK)"/>
      <path d="M4 -96 C-20 -96 -30 -62 -28 -44 C-26 -18 -12 -8 6 -8 C26 -8 36 -22 36 -46 C36 -70 26 -96 4 -96Z" fill="url(#pgB)"/>
      <g class="fl"><path d="M-40 -78 C-62 -62 -64 -40 -56 -26 C-50 -40 -44 -54 -36 -62Z" fill="url(#pgK)"/>
      <path d="M38 -78 C58 -64 62 -46 58 -34 C50 -46 44 -56 34 -62Z" fill="url(#pgK)"/></g>
      <path d="M-30 -92 C-10 -80 20 -80 36 -92 L38 -80 C18 -68 -10 -68 -32 -80Z" fill="url(#pgS${s})"/>
      <path d="M-24 -82 L-34 -48 L-20 -48 L-14 -78Z" fill="url(#pgS${s})"/><path d="M-32 -60 h12 M-33 -54 h12" stroke="#fff" stroke-width="2" opacity=".7"/>
      <g class="auge"><ellipse cx="10" cy="-110" rx="9" ry="10" fill="#fff"/><ellipse cx="26" cy="-110" rx="8" ry="9.5" fill="#fff"/>
      <circle cx="12" cy="-109" r="5" fill="#0b0f18"/><circle cx="27" cy="-109" r="4.6" fill="#0b0f18"/><circle cx="14" cy="-111" r="1.8" fill="#fff"/><circle cx="29" cy="-111" r="1.6" fill="#fff"/></g>
      <g class="auge-zu" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 -114 L11 -109 L3 -105"/><path d="M33 -114 L25 -109 L33 -105"/></g>
      <path d="M18 -100 L44 -96 L18 -90Z" fill="url(#pgO)"/>
      <ellipse cx="4" cy="-94" rx="5" ry="3" fill="#ff8fa3" opacity=".55" filter="url(#pgW)"/><ellipse cx="36" cy="-90" rx="4" ry="2.6" fill="#ff8fa3" opacity=".55" filter="url(#pgW)"/>
      <path d="M-26 -118 Q-12 -128 2 -124" stroke="#fff" stroke-width="3.5" opacity=".25" fill="none" stroke-linecap="round"/>
      <g class="fl-ohr" fill="url(#pgK)"><path d="M-38 -78 C-56 -92 -54 -118 -40 -126 C-34 -114 -34 -98 -28 -86Z"/><path d="M36 -80 C56 -94 58 -118 46 -128 C40 -114 38 -100 30 -88Z"/></g>
      </g>`;
}
const PG_PLAETZE = [[1070, 790, .66], [1130, 782, .64], [1190, 790, .66], [1010, 826, .74], [1100, 824, .74], [1170, 830, .76], [1040, 860, .82], [1130, 862, .84], [960, 858, .8], [1200, 866, .84], [1080, 892, .9], [990, 892, .88]];

W.pinguine = { titel: "Pinguin-Rutsche", emoji: "🐧", art: "sammeln", stueck: "Pinguin", minuten: .5,
  text: "Bei Stille watschelt ein Pinguin Schritt für Schritt den Eisberg hinauf und rutscht oben auf dem Bauch zu den anderen. Wird es zu laut, rutscht er wieder hinunter.",
  aufbauen(sz){
    const sterne = Array.from({ length: 36 }, (_, i) => `<circle cx="${(i * 433) % 1600}" cy="${(i * 151) % 300}" r="${1 + i % 3 * .5}" fill="#fff" class="s3-glueh" style="animation-delay:${-i * .41}s;animation-duration:${3 + i % 4}s"/>`).join("");
    const flocken = Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 53) % 1600}" cy="0" r="${2 + i % 3}" fill="#fff" opacity=".85" style="animation:l2Fallen ${9 + i % 7}s linear infinite;animation-delay:${-i * .8}s;--dx:30px"/>`).join("");
    sz.innerHTML = `
      <svg class="voll" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="pH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1638"/><stop offset=".45" stop-color="#1d3f74"/><stop offset=".75" stop-color="#4f86b4"/><stop offset="1" stop-color="#f2c7c0"/></linearGradient>
          <linearGradient id="pPolar1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dffc8" stop-opacity="0"/><stop offset=".5" stop-color="#5df0b4" stop-opacity=".65"/><stop offset="1" stop-color="#3fc4e6" stop-opacity="0"/></linearGradient>
          <linearGradient id="pPolar2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b48cff" stop-opacity="0"/><stop offset=".5" stop-color="#9f7dff" stop-opacity=".5"/><stop offset="1" stop-color="#5df0b4" stop-opacity="0"/></linearGradient>
          <linearGradient id="pFern" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f2fb"/><stop offset="1" stop-color="#9fbad6"/></linearGradient>
          <linearGradient id="pMeer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5f8f"/><stop offset="1" stop-color="#0f2a4a"/></linearGradient>
          <filter id="pBlur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
          <filter id="pFernB"><feGaussianBlur stdDeviation="2.5"/></filter>
        </defs>
        <rect width="1600" height="900" fill="url(#pH)"/>${sterne}
        <path class="polar" d="M-100 200 C200 80 420 260 700 140 C980 20 1200 220 1700 110 L1700 260 C1200 380 980 180 700 300 C420 420 200 240 -100 360Z" fill="url(#pPolar1)" filter="url(#pBlur)"/>
        <path class="polar" style="animation-delay:-6s" d="M-100 120 C300 40 500 200 900 90 C1200 10 1400 160 1700 60 L1700 170 C1400 270 1200 120 900 200 C500 310 300 150 -100 230Z" fill="url(#pPolar2)" filter="url(#pBlur)"/>
        <path d="M-100 640 L90 520 L170 560 L300 470 L420 580 L1180 590 L1300 480 L1420 560 L1520 500 L1700 610 V900 H-100Z" fill="url(#pFern)" filter="url(#pFernB)" opacity=".9"/>
        <rect x="-100" y="640" width="1800" height="300" fill="url(#pMeer)"/>
        <path d="M-100 650 H1700" stroke="#9fd0ff" stroke-width="2" opacity=".4"/>
        ${[[120, 700, 90], [1450, 690, 70], [260, 770, 60]].map(([x, y, w], i) => `<g class="scholle" style="animation-delay:${-i * 2}s"><ellipse cx="${x}" cy="${y + 8}" rx="${w}" ry="10" fill="#0a1d36" opacity=".5"/><path d="M${x - w} ${y} Q${x} ${y - 16} ${x + w} ${y} L${x + w - 8} ${y + 10} Q${x} ${y + 16} ${x - w + 8} ${y + 10}Z" fill="#eaf4fd"/></g>`).join("")}
        ${flocken}
      </svg>
      <svg class="voll mitte" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>${pgDefs()}
          <linearGradient id="pEis" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e4f0fb"/><stop offset="1" stop-color="#a9c8e6"/></linearGradient>
          <linearGradient id="pEisS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#bcd6ee" stop-opacity="0"/><stop offset="1" stop-color="#7fa6cc" stop-opacity=".75"/></linearGradient>
          <filter id="pSch" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
          <radialGradient id="pBall" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eaf3fb"/><stop offset="1" stop-color="#a9c6e2"/></radialGradient>
        </defs>
        <ellipse cx="800" cy="846" rx="600" ry="40" fill="#061528" opacity=".5" filter="url(#pSch)"/>
        <path d="M300 850 C340 820 360 720 430 664 C500 606 560 490 640 450 C690 426 720 430 744 452 C790 494 820 560 880 640 C930 706 990 760 1060 790 C1180 760 1300 760 1370 820 L1380 862 L290 862Z" fill="url(#pEis)"/>
        <path d="M744 452 C790 494 820 560 880 640 C930 706 990 760 1060 790 C1000 800 940 790 900 760 C840 700 800 600 744 452Z" fill="url(#pEisS)"/>
        <path d="M420 676 C470 630 520 570 580 516 M640 470 C670 450 700 444 722 452" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>
        <path d="M744 452 C790 494 820 560 880 640 C930 706 990 760 1060 790" stroke="#7fb4e0" stroke-width="18" fill="none" stroke-linecap="round" opacity=".45"/>
        <path d="M744 452 C790 494 820 560 880 640 C930 706 990 760 1060 790" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>
        ${[[520, 580], [470, 720], [650, 610], [980, 830], [700, 770], [380, 810]].map(([x, y], i) => `<path d="M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2}Z" fill="#fff" class="s3-glueh" style="animation-delay:${-i * .7}s"/>`).join("")}
        <path id="pgAuf" d="M300 850 C340 820 360 720 430 664 C500 606 560 490 640 450 C690 426 720 430 744 452" fill="none"/>
        <path id="pgRutsch" d="M744 452 C790 494 820 560 880 640 C930 706 990 760 1060 790" fill="none"/>
        <g class="pg-ebene"></g>
        <g class="pg-aktiv"><g class="pg-dreh"><g class="pg-pop"><g class="watschel"></g></g></g></g>
        <g class="pg-ball" style="display:none"><ellipse class="pg-ball-sch" cx="0" cy="0" rx="1" ry=".2" fill="#0a1a33" opacity=".3"/><g class="pg-ball-k"><circle r="1" fill="url(#pBall)"/>
          <g fill="#c7dbee" opacity=".8"><circle cx="-.4" cy=".2" r=".12"/><circle cx=".3" cy="-.35" r=".09"/><circle cx=".45" cy=".35" r=".1"/><circle cx="-.1" cy="-.55" r=".07"/><circle cx="-.6" cy="-.2" r=".08"/></g>
          <path d="M-.5 -.6 Q-.2 -.85 .2 -.8" stroke="#fff" stroke-width=".1" fill="none" stroke-linecap="round" opacity=".9"/></g></g>
      </svg>`;
    const svg = sz.querySelectorAll("svg")[1], ebene = svg.querySelector(".pg-ebene"), aktiv = svg.querySelector(".pg-aktiv"), dreh = svg.querySelector(".pg-dreh"), pop = svg.querySelector(".pg-pop"), wat = svg.querySelector(".watschel");
    const auf = svg.querySelector("#pgAuf"), ru = svg.querySelector("#pgRutsch"), la = auf.getTotalLength(), lr = ru.getTotalLength();
    const zeig = zaehler(sz, n => `🐧 <b>${n}</b> ${n === 1 ? "Pinguin" : "Pinguine"} gerutscht`);
    const besetzt = [];
    let nr = 0, rutsch = -1, ziel = null, zielI = 0, kegel = -1, getroffen = new Set(), strikeNr = 0;
    const ball = svg.querySelector(".pg-ball"), ballK = svg.querySelector(".pg-ball-k"), ballS = svg.querySelector(".pg-ball-sch");
    const FLACH = 800;   // Strecke, die der Ball nach dem Berg noch weiterrollt
    function ballPunkt(d){ if (d <= lr) return ru.getPointAtLength(d); const e = ru.getPointAtLength(lr), u = (d - lr) / FLACH; return { x: e.x + 800 * u, y: e.y + 90 * u }; }
    function kegeln(dt){
        kegel += dt;
        if (kegel < .45){ ball.style.display = ""; const sk = kegel / .45; const pt = ru.getPointAtLength(0); ballS.setAttribute("transform", `translate(${pt.x} ${pt.y}) scale(${30 * sk} ${30 * sk})`); ballK.setAttribute("transform", `translate(${pt.x} ${pt.y - 28 * sk}) scale(${28 * sk})`); return; }
        const u = Math.min(1, (kegel - .45) / 2.6), e = Math.pow(u, 1.7), d = e * (lr + FLACH), r = 28 + 78 * e, pt = ballPunkt(d);
        ballK.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${(pt.y - r).toFixed(1)}) rotate(${(d / r * 57.3).toFixed(1)}) scale(${r.toFixed(1)})`);
        ballS.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${(pt.y + 4).toFixed(1)}) scale(${(r * 1.05).toFixed(1)} ${(r * 1.05).toFixed(1)})`);
        // Pinguine umkegeln, sobald der Ball sie erreicht
        [...ebene.children].forEach((g, i) => {
            if (getroffen.has(g)) return;
            const px = +g.dataset.x;
            if (pt.x + r * .7 > px && d > lr * .8){
                getroffen.add(g);
                const k = g.querySelector(".s3-atmen") || g.lastElementChild, sch = g.firstElementChild;
                if (sch) sch.animate([{ opacity: .35 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
                const dx = 260 + ((i * 97) % 260), dy = -(220 + ((i * 53) % 180)), rot = (i % 2 ? 1 : -1) * (360 + (i * 131) % 540);
                k.animate([{ transform: "translate(0,0) rotate(0deg)", opacity: 1 }, { transform: `translate(${dx * .5}px, ${dy}px) rotate(${rot * .5}deg)`, opacity: 1, offset: .45 }, { transform: `translate(${dx}px, ${-dy * .6}px) rotate(${rot}deg)`, opacity: 0 }],
                    { duration: 1300 + (i % 4) * 120, easing: "cubic-bezier(.25,.6,.5,1)", fill: "forwards" });
            }
        });
        if (kegel > 2.9 && !strikeNr){
            strikeNr = 1;
            const b = document.createElement("div"); b.className = "s3-strike"; b.innerHTML = "STRIKE! 🎳<small>Alle Pinguine umgekegelt!</small>"; sz.appendChild(b); setTimeout(() => b.remove(), 2700);
        }
        if (kegel > 4.6){
            kegel = -1; strikeNr = 0; getroffen = new Set(); ball.style.display = "none";
            ebene.innerHTML = ""; besetzt.length = 0;
            aktiv.style.display = ""; neuAnimieren(pop, "s3-plopp");
        }
    }
    wat.innerHTML = pinguin(0, false);
    const setze = (pt, winkel, sk) => { aktiv.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${(pt.y + 4).toFixed(1)})`); dreh.setAttribute("transform", `rotate(${winkel.toFixed(1)}) scale(${sk.toFixed(3)})`); };
    return {
      schritt(p, laut, dt){
        sz.classList.toggle("laut", laut && kegel < 0 && rutsch < 0);
        if (kegel >= 0){ kegeln(dt); return; }
        if (rutsch >= 0){
          rutsch += dt;
          if (rutsch < 1.5){ const t = rutsch / 1.5, e = t * t, a = ru.getPointAtLength(e * lr), b = ru.getPointAtLength(Math.min(lr, e * lr + 6)); setze(a, richtung(a, b) + 90 - 8, .8); }
          else if (rutsch < 2.5){ const t = rutsch - 1.5, s = ru.getPointAtLength(lr), q = 1 - Math.pow(1 - t, 2); setze({ x: s.x + (ziel[0] - s.x) * q, y: s.y + (ziel[1] - s.y) * q }, 100 * (1 - q), .8 + (ziel[2] - .8) * q); }
          else {
            const g = svgG(pinguin(zielI)); g.setAttribute("transform", `translate(${ziel[0]} ${ziel[1]}) scale(${ziel[2]})`);
            const alt = besetzt[zielI % 10]; if (alt) alt.remove();
            g.dataset.x = ziel[0]; einordnen(ebene, g, ziel[1]); besetzt[zielI % 10] = g;
            rutsch = -1; wat.innerHTML = pinguin(nr, false); wat.classList.add("watschel");
            setze(auf.getPointAtLength(.22 * la), 0, .8);
            if (nr % 10 === 0){ aktiv.style.display = "none"; kegel = 0; } else neuAnimieren(pop, "s3-plopp");
          }
          return;
        }
        const a = auf.getPointAtLength((.22 + p * .78) * la);
        setze(a, laut ? -14 : 0, .8);
        wat.classList.toggle("watschel", laut || (p > 0 && p < 1));
      },
      geschafft(n){
        zielI = n - 1; nr = n; ziel = PG_PLAETZE[zielI % 10]; rutsch = 0;
        wat.classList.remove("watschel");
        zeig(n);
        if (n % 10 === 0) return ["Wuiii! 🐧", "Zehn Pinguine! Achtung … da oben rollt etwas …", 8.5];
        return ["Wuiii! 🐧", `${n} ${n === 1 ? "Pinguin ist" : "Pinguine sind"} schon gerutscht.`];
      }
    };
  } };

/* =====================================================================
   3) Blumengarten
   ===================================================================== */
const BL_ARTEN = [
    { b: ["#ff8a7a", "#d6342b"], m: ["#ffe27a", "#c89a10"], n: 6, art: "rund" }, { b: ["#ffffff", "#dfe5ef"], m: ["#ffd84a", "#e09a10"], n: 12, art: "lang" },
    { b: ["#ffd1e6", "#e0568f"], m: ["#fff3c4", "#e6b422"], n: 5, art: "herz" }, { b: ["#ffe27a", "#e8a91c"], m: ["#8a5a2b", "#4a2e12"], n: 14, art: "lang" },
    { b: ["#cfe3ff", "#3f7fd8"], m: ["#ffffff", "#cfd8e6"], n: 5, art: "rund" }, { b: ["#e8d4ff", "#8e5bc7"], m: ["#ffe27a", "#c89a10"], n: 8, art: "lang" },
    { b: ["#ffc08a", "#f08a24"], m: ["#5a2a12", "#2a1206"], n: 6, art: "herz" }];
function blDefs(){
    return BL_ARTEN.map((a, i) => `<radialGradient id="blB${i}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="40"><stop offset="0" stop-color="${a.b[1]}"/><stop offset=".85" stop-color="${a.b[0]}"/></radialGradient>
      <radialGradient id="blM${i}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="${a.m[0]}"/><stop offset="1" stop-color="${a.m[1]}"/></radialGradient>`).join("") + `
      <linearGradient id="blStiel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5fae4a"/><stop offset="1" stop-color="#2f7030"/></linearGradient>
      <linearGradient id="blBlatt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ad46a"/><stop offset="1" stop-color="#2f7030"/></linearGradient>
      <radialGradient id="blKnospe" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#b8e39a"/><stop offset="1" stop-color="#3f8a3a"/></radialGradient>
      <filter id="blSch" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>`;
}
function bluete(i){
    const k = i % BL_ARTEN.length, a = BL_ARTEN[k], r = a.art === "lang" ? 36 : 32;
    const blatt = a.art === "lang" ? `<ellipse cx="0" cy="${-r * .6}" rx="${r * .19}" ry="${r * .5}" fill="url(#blB${k})" stroke="${a.b[1]}" stroke-width=".8" stroke-opacity=".4"/>`
        : a.art === "herz" ? `<path d="M0 0 C${-r * .75} ${-r * .3} ${-r * .62} ${-r * 1.02} 0 ${-r * .8} C${r * .62} ${-r * 1.02} ${r * .75} ${-r * .3} 0 0Z" fill="url(#blB${k})"/>`
        : `<circle cx="0" cy="${-r * .55}" r="${r * .48}" fill="url(#blB${k})"/>`;
    return `${Array.from({ length: a.n }, (_, j) => `<g transform="rotate(${(360 / a.n * j).toFixed(1)})">${blatt}</g>`).join("")}
      <circle r="${a.n > 12 ? 16 : 11}" fill="url(#blM${k})"/><circle cx="-3" cy="-4" r="3.2" fill="#fff" opacity=".45"/>`;
}
const BL_PLAETZE = [[480, 836, 200], [800, 840, 230], [1120, 836, 205], [640, 868, 170], [960, 870, 175], [400, 880, 150], [1200, 880, 150], [560, 806, 190], [1040, 806, 195], [720, 892, 140], [880, 894, 140], [470, 900, 120], [1130, 900, 120], [800, 800, 170]];

W.garten = { titel: "Blumengarten", emoji: "🌷", art: "sammeln", stueck: "Blume",
  text: "Bei Stille wächst eine Blume nach der anderen – Stiel, Blätter, Knospe, und dann blüht sie auf. Wird es zu laut, kommt Wind und die Blume geht wieder ein Stück zurück.",
  aufbauen(sz){
    sz.innerHTML = `
      <svg class="voll" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa9e6"/><stop offset=".55" stop-color="#b6e0f7"/><stop offset="1" stop-color="#f4f9e8"/></linearGradient>
          <radialGradient id="gSonne" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffe98a"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></radialGradient>
          <linearGradient id="gH1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8dc9a"/><stop offset="1" stop-color="#86c06a"/></linearGradient>
          <linearGradient id="gH2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc86c"/><stop offset="1" stop-color="#4f9a42"/></linearGradient>
          <linearGradient id="gH3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fa64c"/><stop offset="1" stop-color="#2f6f2e"/></linearGradient>
          <radialGradient id="gWolke" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dbe9f5"/></radialGradient>
          <filter id="gFern"><feGaussianBlur stdDeviation="3"/></filter>
        </defs>
        <rect width="1600" height="900" fill="url(#gH)"/>
        <g transform="translate(1320 150)"><g class="sonnenstrahlen">${Array.from({ length: 12 }, (_, i) => `<path d="M0 -160 L16 -72 L-16 -72Z" fill="#fff3b0" opacity=".35" transform="rotate(${i * 30})"/>`).join("")}</g><circle r="120" fill="url(#gSonne)"/><circle r="58" fill="#fff6c8"/></g>
        ${[[200, 140, 1], [700, 90, .8], [1050, 210, .65]].map(([x, y, s], i) => `<g style="animation:l2Ziehen ${90 + i * 30}s linear infinite;animation-delay:${-i * 35}s"><g transform="translate(${x} ${y}) scale(${s})" opacity=".95"><ellipse cx="0" cy="20" rx="120" ry="34" fill="url(#gWolke)"/><circle cx="-40" cy="0" r="44" fill="url(#gWolke)"/><circle cx="20" cy="-18" r="56" fill="url(#gWolke)"/><circle cx="76" cy="6" r="38" fill="url(#gWolke)"/></g></g>`).join("")}
        <path d="M-100 600 Q250 470 620 560 T1300 520 T1700 560 V900 H-100Z" fill="url(#gH1)" filter="url(#gFern)"/>
        <path d="M-100 690 Q300 600 760 660 T1700 640 V900 H-100Z" fill="url(#gH2)"/>
        ${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 223) % 1600}" cy="${648 + (i * 37) % 60}" r="${4 + i % 3}" fill="${["#fff", "#ffd1e6", "#ffe27a"][i % 3]}" opacity=".85"/>`).join("")}
        <path d="M-100 780 Q400 730 800 760 T1700 750 V900 H-100Z" fill="url(#gH3)"/>
      </svg>
      <svg class="voll mitte" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>${blDefs()}</defs>
        <g class="bl-ebene"></g>
        <g class="bl-aktiv"></g>
        ${Array.from({ length: 80 }, (_, i) => { const x = (i * 97) % 1700 - 50, h = 26 + (i * 13) % 34; return `<path d="M${x} 905 Q${x + 4} ${900 - h / 2} ${x + 10 - (i % 3) * 8} ${900 - h}" stroke="${["#3f8a3a", "#5fae4a", "#2f7030"][i % 3]}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }).join("")}
      </svg>`;
    const svg = sz.querySelectorAll("svg")[1], ebene = svg.querySelector(".bl-ebene"), aktiv = svg.querySelector(".bl-aktiv");
    const zeig = zaehler(sz, n => `🌷 <b>${n}</b> ${n === 1 ? "Blume" : "Blumen"} erblüht`);
    const besetzt = [];
    let nr = 0, teile = null, wachsTimer = 0;
    function neueBlume(){
        const [x, y, h] = BL_PLAETZE[nr % BL_PLAETZE.length], seite = nr % 2 ? -1 : 1, k = nr % BL_ARTEN.length;
        const alt = besetzt[nr % BL_PLAETZE.length]; if (alt){ alt.remove(); besetzt[nr % BL_PLAETZE.length] = null; }
        aktiv.innerHTML = `<g transform="translate(${x} ${y}) scale(1.55)"><g class="bl-wiegen" style="animation-delay:${-nr * .7}s">
            <ellipse cx="0" cy="2" rx="26" ry="6" fill="#1f4a1f" opacity=".35" filter="url(#blSch)"/>
            <g class="bl-stiel"><path d="M0 0 C${seite * 8} ${-h * .35} ${-seite * 6} ${-h * .7} 0 ${-h}" stroke="url(#blStiel)" stroke-width="7" fill="none" stroke-linecap="round"/></g>
            <g class="bl-blatt1"><path d="M0 0 C${seite * 20} -16 ${seite * 48} -14 ${seite * 62} -34 C${seite * 40} -40 ${seite * 14} -26 0 0Z" fill="url(#blBlatt)"/><path d="M0 0 C${seite * 20} -14 ${seite * 40} -20 ${seite * 58} -32" stroke="#2f7030" stroke-width="1.5" fill="none" opacity=".6"/></g>
            <g class="bl-blatt2"><path d="M0 0 C${-seite * 18} -14 ${-seite * 40} -12 ${-seite * 52} -28 C${-seite * 34} -34 ${-seite * 12} -22 0 0Z" fill="url(#blBlatt)"/></g>
            <g class="bl-oben">
              <g class="bl-knospe" ><ellipse cx="0" cy="-10" rx="13" ry="19" fill="${BL_ARTEN[k].b[1]}"/><path d="M-14 -2 C-15 -16 -9 -26 0 -28 C-4 -18 -4 -6 0 4Z M14 -2 C15 -16 9 -26 0 -28 C4 -18 4 -6 0 4Z" fill="url(#blKnospe)"/></g>
              <g class="bl-auf"><g transform="scale(1.35)">${bluete(nr)}</g></g>
            </g></g></g>`;
        teile = { stiel: aktiv.querySelector(".bl-stiel"), b1: aktiv.querySelector(".bl-blatt1"), b2: aktiv.querySelector(".bl-blatt2"), oben: aktiv.querySelector(".bl-oben"), kn: aktiv.querySelector(".bl-knospe"), auf: aktiv.querySelector(".bl-auf"), h, seite };
    }
    neueBlume();
    const sanft = x => Math.max(0, Math.min(1, x)), ease = t => 1 - Math.pow(1 - t, 3);
    return {
      schritt(p, laut, dt){
        sz.classList.toggle("laut", laut && wachsTimer <= 0);
        if (wachsTimer > 0){ wachsTimer -= dt; if (wachsTimer <= 0){ nr++; neueBlume(); } else return; }
        if (!teile) return;
        const s = ease(sanft(p / .45)), b1 = ease(sanft((p - .2) / .25)), b2 = ease(sanft((p - .35) / .25)), kn = ease(sanft((p - .45) / .25)), auf = ease(sanft((p - .72) / .28));
        teile.stiel.setAttribute("transform", `scale(1 ${Math.max(.001, s).toFixed(3)})`);
        teile.b1.setAttribute("transform", `translate(${teile.seite * 2} ${(-teile.h * .32 * s).toFixed(1)}) scale(${b1.toFixed(3)})`);
        teile.b2.setAttribute("transform", `translate(${-teile.seite * 2} ${(-teile.h * .55 * s).toFixed(1)}) scale(${b2.toFixed(3)})`);
        teile.oben.setAttribute("transform", `translate(0 ${(-teile.h * s).toFixed(1)})`);
        teile.kn.setAttribute("transform", `scale(${(kn * (1 - auf * .6)).toFixed(3)})`); teile.kn.setAttribute("opacity", (1 - auf).toFixed(2));
        teile.auf.setAttribute("transform", `rotate(${(-50 * (1 - auf)).toFixed(1)}) scale(${auf.toFixed(3)})`);
      },
      geschafft(n){
        const g = aktiv.firstElementChild, y = BL_PLAETZE[nr % BL_PLAETZE.length][1];
        if (g){ einordnen(ebene, g, y); besetzt[nr % BL_PLAETZE.length] = g; }
        teile = null; aktiv.innerHTML = "";
        const fl = document.createElement("div"); fl.className = "falter"; fl.textContent = n % 2 ? "🦋" : "🐝"; sz.appendChild(fl); setTimeout(() => fl.remove(), 9200);
        wachsTimer = 1.4; zeig(n);
        return ["Aufgeblüht! 🌷", `${n} ${n === 1 ? "Blume blüht" : "Blumen blühen"} schon im Garten.`];
      }
    };
  } };

/* =====================================================================
   4) Lautstärke-Ampel
   ===================================================================== */
W.ampel = { titel: "Lautstärke-Ampel", emoji: "🚦", art: "ampel",
  text: "Grün: schön leise. Gelb: etwas leiser, bitte. Rot: zu laut. Mit „Wie laut darf es sein?“ stellst du ein, ab wann die Ampel rot wird.",
  aufbauen(sz){
    const L = [["rot", "#ff5a4a", "#ffe0d8", "#2a0c0a", "#4a1814"], ["gelb", "#ffc21a", "#fff6d0", "#2a2006", "#4a3a0e"], ["gruen", "#2fd27a", "#d8ffe8", "#08261a", "#103c2a"]];
    sz.innerHTML = `
      <svg class="voll" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="aRaum" cx=".5" cy=".38" r=".8"><stop offset="0" stop-color="#22375a"/><stop offset=".6" stop-color="#111c31"/><stop offset="1" stop-color="#070b15"/></radialGradient>
          <radialGradient id="aSchein" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
          <linearGradient id="aBoden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1424"/><stop offset="1" stop-color="#05080f"/></linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#aRaum)"/>
        <radialGradient id="aScheinG"><stop class="sc" offset="0" stop-color="#5ef0a0" stop-opacity=".28"/><stop class="sc" offset=".55" stop-color="#5ef0a0" stop-opacity=".08"/><stop class="sc" offset="1" stop-color="#5ef0a0" stop-opacity="0"/></radialGradient><ellipse cx="800" cy="360" rx="640" ry="460" fill="url(#aScheinG)"/>
        <rect y="770" width="1600" height="130" fill="url(#aBoden)"/>
        <ellipse class="a-boden" cx="800" cy="790" rx="360" ry="34" fill="#5ef0a0" opacity=".18" style="transition:fill .5s;filter:blur(18px)"/>
      </svg>
      <svg class="voll amp" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <linearGradient id="aGeh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a212c"/><stop offset=".16" stop-color="#3d4859"/><stop offset=".5" stop-color="#252e3b"/><stop offset=".86" stop-color="#151a22"/><stop offset="1" stop-color="#2e3847"/></linearGradient>
          <linearGradient id="aMast" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#232a35"/><stop offset=".4" stop-color="#5a6678"/><stop offset="1" stop-color="#181e26"/></linearGradient>
          <linearGradient id="aBlende" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46526a"/><stop offset="1" stop-color="#0f141b"/></linearGradient>
          ${L.map(([n, c, h, d1, d2]) => `<radialGradient id="aAn_${n}" cx=".42" cy=".38" r=".72"><stop offset="0" stop-color="${h}"/><stop offset=".32" stop-color="${c}"/><stop offset="1" stop-color="${d2}"/></radialGradient>
            <radialGradient id="aAus_${n}" cx=".42" cy=".38" r=".72"><stop offset="0" stop-color="${d2}"/><stop offset="1" stop-color="${d1}"/></radialGradient>`).join("")}
          <filter id="aGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="30"/></filter>
          <filter id="aSch" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
          <pattern id="aWaben" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.8" fill="#fff" opacity=".1"/></pattern>
        </defs>
        <rect x="782" y="620" width="36" height="170" fill="url(#aMast)"/>
        <rect x="702" y="76" width="224" height="560" rx="50" fill="#000" opacity=".5" filter="url(#aSch)"/>
        <rect x="688" y="64" width="224" height="560" rx="50" fill="url(#aGeh)"/>
        <rect x="689.5" y="65.5" width="221" height="557" rx="49" fill="none" stroke="#8090a6" stroke-width="2" opacity=".5"/>
        <rect x="702" y="78" width="196" height="532" rx="38" fill="none" stroke="#000" stroke-width="2" opacity=".35"/>
        ${L.map(([n], i) => { const cy = 164 + i * 180; return `
          <circle cx="800" cy="${cy}" r="76" fill="#05070a"/>
          <circle cx="800" cy="${cy}" r="68" fill="url(#aAus_${n})"/>
          <circle class="lampe-an" cx="800" cy="${cy}" r="68" fill="url(#aAn_${n})" opacity="0"/>
          <circle cx="800" cy="${cy}" r="68" fill="url(#aWaben)"/>
          <ellipse cx="774" cy="${cy - 32}" rx="32" ry="14" fill="#fff" opacity=".16" transform="rotate(-25 774 ${cy - 32})"/>
          <path d="M710 ${cy - 54} Q800 ${cy - 122} 890 ${cy - 54} L898 ${cy - 64} Q800 ${cy - 140} 702 ${cy - 64}Z" fill="url(#aBlende)"/>`; }).join("")}
        <g style="mix-blend-mode:screen">${L.map((l, i) => `<circle class="lampe-glow" cx="800" cy="${164 + i * 180}" r="110" fill="${l[1]}" opacity="0" filter="url(#aGlow)"/>`).join("")}</g>
      </svg>
      <div class="s3-label"><small>Lautstärke</small><span>Schön leise</span></div>`;
    const an = [...sz.querySelectorAll(".lampe-an")], glow = [...sz.querySelectorAll(".lampe-glow")], schein = [...sz.querySelectorAll(".sc")], boden = sz.querySelector(".a-boden"), lab = sz.querySelector(".s3-label span"), labEl = sz.querySelector(".s3-label");
    const TEXT = ["Schön leise", "Etwas leiser, bitte", "Zu laut!"], FARBE = ["#5ef0a0", "#ffd24a", "#ff7262"], LAMPE = [2, 1, 0];
    let stufe = -1, kand = 0, halt = 0;
    const zeige = s => {
        stufe = s;
        an.forEach((l, i) => l.setAttribute("opacity", i === LAMPE[s] ? 1 : 0));
        glow.forEach((l, i) => l.setAttribute("opacity", i === LAMPE[s] ? .9 : 0));
        schein.forEach(x => x.setAttribute("stop-color", FARBE[s])); boden.setAttribute("fill", FARBE[s]);
        lab.textContent = TEXT[s]; labEl.style.color = FARBE[s];
    };
    zeige(0);
    return {
      schritt(p, laut, dt, Wd, Hd, pegel, grenze){
        const s = pegel > grenze ? 2 : pegel > grenze * .72 ? 1 : 0;
        if (s === stufe){ halt = 0; kand = s; return; }
        if (s !== kand){ kand = s; halt = 0; }
        halt += dt;
        // lauter wird sofort gezeigt, leiser erst nach kurzer Ruhe – damit nichts flackert
        if (halt > (s > stufe ? .2 : .9)) zeige(s);
      }
    };
  } };
})();
