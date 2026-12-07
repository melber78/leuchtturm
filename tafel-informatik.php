<?php $LT_GAST_BEREICH = ["informatik"]; require __DIR__ . "/gast-zugang.php"; ?>
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>IT Klasse 7 – Doppelstunde</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
<style>
/* VOICE: ruhige Tafel, klar und erwachsen genug für Klasse 7
   IDEA: eine digitale Schultafel in Dunkelgrün
   PICTURE: jede Folie ist selbst das Werkzeug (Karten, Lampen, Roboter)
   COLOUR+TYPE: Tafelgrün, Kreideweiß, Mint, Kreidegelb · Space Grotesk + Atkinson Hyperlegible
   LAYOUT: Kopfzeile mit Teampunkten, eine Folie pro Bildschirm, Navigation unten */
:root{color-scheme:dark;--bg:#123d2e;--bg2:#174a38;--card:#1d5641;--ink:#f3f7f2;--soft:#b9d4c6;--mint:#b8f5d0;--yel:#ffd76a;--red:#ff8a7a;--line:rgba(255,255,255,.14)}
*{box-sizing:border-box;min-width:0}
html,body{height:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.5 "Atkinson Hyperlegible",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Space Grotesk",system-ui,sans-serif;line-height:1.08;margin:0 0 .4em;text-wrap:balance}
button{font:inherit;color:inherit;cursor:pointer;min-height:44px;border-radius:12px;border:2px solid var(--line);background:var(--card);padding:.4em .9em}
button:focus-visible{outline:3px solid var(--yel);outline-offset:2px}
button.pri{background:var(--mint);color:#0d2e22;border-color:var(--mint);font-weight:700}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<style>
.top{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:10px max(3vw,12px);background:var(--bg);border-bottom:1px solid var(--line)}
.top .back{color:var(--mint);font-weight:700;text-decoration:none;font-size:15px;min-height:44px;display:inline-flex;align-items:center}
.top .ttl{font-family:"Space Grotesk";font-weight:700;font-size:15px;color:var(--soft)}
.teams{display:flex;gap:10px;flex-wrap:wrap}
.team{display:flex;align-items:center;gap:6px;background:var(--bg2);border-radius:14px;padding:4px 6px 4px 12px}
.team b{font-size:15px}.team .pts{font:700 26px "Space Grotesk";min-width:1.6em;text-align:center}
.team button{min-height:38px;min-width:38px;padding:0 .5em}
.ta b{color:var(--mint)}.tb b{color:var(--yel)}
</style>
<header class="top">
  <a href="tafelbilder.php" class="back" aria-label="Zurück zu den Tafelbildern">← Tafelbilder</a><div class="ttl" id="crumb">IT · Klasse 7 · Doppelstunde (2 × 40 Min)</div>
  <div class="teams">
    <div class="team ta"><b>Team A</b><span class="pts" id="pA">0</span><button data-t="A" data-d="-1" aria-label="Team A minus">−</button><button data-t="A" data-d="1" aria-label="Team A plus">+</button></div>
    <div class="team tb"><b>Team B</b><span class="pts" id="pB">0</span><button data-t="B" data-d="-1" aria-label="Team B minus">−</button><button data-t="B" data-d="1" aria-label="Team B plus">+</button></div>
  </div>
</header>

<style>
main{padding:clamp(18px,3vw,44px) max(4vw,14px) 120px;max-width:1240px;margin:0 auto}
.slide{display:none;animation:in .35s ease}
.slide.on{display:block}
@keyframes in{from{opacity:0;transform:translateY(8px)}}
.kick{color:var(--mint);font-weight:700;font-size:16px;margin-bottom:.3em}
.slide h1{font-size:clamp(34px,5.4vw,64px)}
.slide h2{font-size:clamp(28px,4vw,46px)}
.lead{font-size:clamp(19px,2vw,24px);color:var(--soft);max-width:60ch}
.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));margin-top:18px}
.card{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px 18px}
.big{font-size:clamp(20px,2.2vw,26px)}
.tag{display:inline-block;border-radius:99px;padding:2px 12px;font-weight:700;font-size:15px}
.ok{background:var(--mint);color:#0d2e22}.no{background:var(--red);color:#3a0c06}
.hid{visibility:hidden}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:16px}
</style>
<main id="deck">

<!-- 0 Start -->
<section class="slide" data-n="Start">
  <div class="kick">Vertretungsstunde Informatik</div>
  <h1>Sicher &amp; schlau<br>am Computer</h1>
  <p class="lead">Heute geht es darum, wie ihr euch im Netz schützt – und wie ein Computer eigentlich „denkt“.</p>
  <div class="grid">
    <div class="card"><h3>Block 1 · Sicher im Netz</h3><p>Wahr oder falsch? · Passwort-Check · Fake-Nachrichten entlarven</p></div>
    <div class="card"><h3>Block 2 · Wie Computer denken</h3><p>Binärcode · Geheimbotschaft · Roboter programmieren · Abschlussquiz</p></div>
    <div class="card"><h3>So läuft's</h3><p>Zwei Teams. Jedes Team berät kurz und gibt eine gemeinsame Antwort. Richtige Antwort = 1 Punkt.</p></div>
  </div>
</section>

<!-- 1 Wahr/Falsch -->
<section class="slide" data-n="Wahr oder falsch?">
  <div class="kick">Block 1 · Einstieg</div>
  <h2>Wahr oder falsch?</h2>
  <p class="lead">Jedes Team entscheidet: Stimmt die Aussage? Erst dann aufdecken.</p>
  <div class="grid" id="tf"></div>
</section>

<!-- 2 Passwörter -->
<section class="slide" data-n="Passwort-Check">
<style>
.pw{display:grid;gap:10px;margin-top:18px}
.pwr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:14px;align-items:center;background:var(--card);border-radius:14px;padding:12px 16px;border:2px solid var(--line)}
.pwr code{font:700 clamp(18px,2vw,24px) "Space Grotesk";overflow-wrap:anywhere}
.bar{height:16px;border-radius:9px;background:var(--bg);overflow:hidden}
.bar i{display:block;height:100%;width:0;border-radius:9px;transition:width .8s}
.time{font-size:15px;color:var(--soft);margin-top:4px}
@media(max-width:600px){.pwr{grid-template-columns:1fr}}
</style>
  <div class="kick">Block 1 · Passwörter</div>
  <h2>Welches Passwort hält am längsten?</h2>
  <p class="lead">Bringt die sechs Passwörter in eine Reihenfolge: von „sofort geknackt“ bis „fast unknackbar“. Dann auflösen.</p>
  <div class="pw" id="pw"></div>
  <div class="row"><button class="pri" id="pwGo">Auflösen &amp; sortieren</button><button id="pwRe">Zurücksetzen</button><span class="time">Zeiten sind grobe Schätzungen für einen Rechner, der Passwörter durchprobiert.</span></div>
</section>

<!-- 3 Merksatz -->
<section class="slide" data-n="Merksatz-Trick">
<style>
.sent{font:700 clamp(24px,3.4vw,42px)/1.35 "Space Grotesk";margin:20px 0}
.sent span b{color:var(--yel);transition:color .3s}
.sent.dim span{color:rgba(255,255,255,.35)}.sent.dim span b{color:var(--yel)}
.res{font:700 clamp(34px,6vw,72px) "Space Grotesk";color:var(--mint);letter-spacing:.04em;min-height:1.2em}
</style>
  <div class="kick">Block 1 · Der Trick</div>
  <h2>Ein Satz wird zum Passwort</h2>
  <p class="lead">Nehmt von jedem Wort den ersten Buchstaben – Zahlen und Zeichen bleiben stehen.</p>
  <div class="sent" id="sent"></div>
  <div class="res" id="res"></div>
  <div class="row"><button class="pri" id="mkGo">Passwort zeigen</button></div>
  <div class="card" style="margin-top:20px"><h3>Eure Aufgabe (3 Minuten)</h3><p class="big">Denkt euch einen eigenen Merksatz aus und bildet daraus ein Passwort. Schreibt nur den <b>Satz</b> ins Heft – niemals ein echtes Passwort, das ihr benutzt!</p></div>
</section>

<!-- 4 Phishing -->
<section class="slide" data-n="Echt oder Fake?">
<style>
.msg{display:flex;flex-direction:column;gap:10px}
.msg .from{font-size:14px;color:var(--soft)}
.msg .txt{background:var(--ink);color:#1b2a23;border-radius:14px 14px 14px 4px;padding:12px 14px;font-size:18px}
.msg .why{font-size:16px}
</style>
  <div class="kick">Block 1 · Detektivarbeit</div>
  <h2>Echt oder Fake?</h2>
  <p class="lead">Lest jede Nachricht genau. Jedes Team legt sich fest – dann aufdecken. Achtung: Nicht alles ist Betrug.</p>
  <div class="grid" id="ph"></div>
</section>

<!-- 5 Pause -->
<section class="slide" data-n="Block 2">
  <div class="kick">Zwischenstand</div>
  <h1>Block 2:<br>Wie Computer denken</h1>
  <p class="lead">Ein Computer kennt nur zwei Zustände: Strom an oder Strom aus. Daraus macht er Zahlen, Buchstaben, Bilder und Spiele. Wie geht das?</p>
  <div class="grid"><div class="card"><h3>Merkt euch aus Block 1</h3><p>Lange Passwörter aus Merksätzen · Nie Passwörter oder Geld wegen einer Nachricht herausgeben · Im Zweifel: selbst in der App nachsehen, nicht auf Links klicken.</p></div></div>
</section>

<!-- 6 Binär -->
<section class="slide" data-n="Binärcode">
<style>
.lamps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(8px,1.5vw,18px);margin-top:20px;max-width:760px}
.lamp{aspect-ratio:3/4;border-radius:18px;background:var(--card);border:2px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:6px}
.lamp svg{width:70%;height:auto}
.lamp .bulb{fill:#2a6650;transition:fill .25s}
.lamp.on{border-color:var(--yel);box-shadow:0 0 30px rgba(255,215,106,.35)}
.lamp.on .bulb{fill:var(--yel)}
.lamp .v{font:700 clamp(18px,2.4vw,28px) "Space Grotesk"}
.lamp .b{font-size:14px;color:var(--soft)}
.out{display:flex;gap:28px;flex-wrap:wrap;align-items:baseline;margin-top:16px}
.out .n{font:700 clamp(44px,7vw,80px) "Space Grotesk";color:var(--mint)}
.out .bits{font:700 clamp(24px,3vw,36px) "Space Grotesk";letter-spacing:.2em}
.tasks{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.tasks .card{padding:10px 14px}.tasks .card.done{border-color:var(--mint);background:#1f6a4d}
</style>
  <div class="kick">Block 2 · Binärcode</div>
  <h2>Fünf Lampen – wie viele Zahlen?</h2>
  <p class="lead">Jede Lampe hat einen Wert. Leuchtet sie, zählt ihr Wert mit. An = 1, aus = 0. Sagt an, welche Lampen leuchten sollen.</p>
  <div class="lamps" id="lamps"></div>
  <div class="out"><div class="n" id="bn">0</div><div class="bits" id="bb">00000</div></div>
  <div class="tasks" id="btask"></div>
</section>

<!-- 7 Geheimbotschaft -->
<section class="slide" data-n="Geheimbotschaft">
<style>
.code{display:grid;gap:8px;margin-top:16px}
.crow{display:grid;grid-template-columns:auto auto minmax(60px,auto);gap:16px;align-items:center;justify-content:start;background:var(--card);border-radius:14px;padding:8px 14px}
.dots{display:flex;gap:8px}.dots i{width:clamp(22px,3vw,34px);aspect-ratio:1;border-radius:50%;border:3px solid var(--yel)}.dots i.f{background:var(--yel)}
.crow .let{font:700 clamp(26px,3.4vw,40px) "Space Grotesk";color:var(--mint);min-width:1.2em}
.crow button{min-height:40px}
.abc{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px;font-size:15px}
.abc span{background:var(--bg2);border-radius:8px;padding:2px 8px}
.abc b{color:var(--yel)}
</style>
  <div class="kick">Block 2 · Knackt den Code</div>
  <h2>Eine Geheimbotschaft in Binär</h2>
  <p class="lead">Gelber Punkt = Lampe an. Die Werte sind wieder 16 · 8 · 4 · 2 · 1. Rechnet jede Zeile aus und sucht den Buchstaben (A = 1, B = 2 …). Schreibt das Wort ins Heft.</p>
  <div class="code" id="code"></div>
  <div class="abc" id="abc"></div>
</section>

<!-- 8 Roboter -->
<section class="slide" data-n="Roboter">
<style>
.rob{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;margin-top:16px;align-items:start}
.field{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:440px;width:100%;aspect-ratio:1}
.cell{background:var(--card);border-radius:10px;display:flex;align-items:center;justify-content:center;position:relative}
.cell.w{background:#5b3a2e;background-image:repeating-linear-gradient(45deg,transparent 0 8px,rgba(0,0,0,.25) 8px 16px)}
.cell svg{width:72%;height:72%}
.prog{display:flex;flex-wrap:wrap;gap:6px;min-height:52px;background:var(--bg2);border-radius:14px;padding:8px;margin:10px 0}
.prog span{background:var(--card);border-radius:8px;padding:4px 10px;font-weight:700}
.prog span.cur{background:var(--yel);color:#2b2205}
.cmds,.lvls{display:flex;flex-wrap:wrap;gap:8px}
.msgbox{font:700 22px "Space Grotesk";min-height:1.6em;margin-top:10px}
@media(max-width:700px){.rob{grid-template-columns:1fr}}
</style>
  <div class="kick">Block 2 · Algorithmus</div>
  <h2>Programmiert den Roboter</h2>
  <p class="lead">Der Roboter macht nur, was ihr ihm sagt – genau in dieser Reihenfolge. Schreibt erst das Programm ins Heft, dann sagt es an. Ein Fehler im Programm heißt „Bug“.</p>
  <div class="rob">
    <div class="field" id="field"></div>
    <div>
      <div class="lvls" id="lvls"></div>
      <h3 style="margin-top:14px">Programm</h3>
      <div class="prog" id="prog"></div>
      <div class="cmds">
        <button data-c="V">⬆ Vorwärts</button><button data-c="L">↺ Links drehen</button><button data-c="R">↻ Rechts drehen</button>
      </div>
      <div class="row"><button class="pri" id="run">▶ Ausführen</button><button id="undo">Letzten Befehl löschen</button><button id="clr">Alles löschen</button></div>
      <div class="msgbox" id="rmsg"></div>
    </div>
  </div>
</section>

<!-- 9 Quiz -->
<section class="slide" data-n="Abschlussquiz">
<style>
.q{font:700 clamp(24px,3vw,36px)/1.25 "Space Grotesk";margin:14px 0 18px;max-width:30ch}
.opts{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
.opts button{text-align:left;font-size:clamp(18px,2vw,22px);padding:14px 16px;border-radius:16px;display:flex;gap:12px}
.opts button b{color:var(--yel)}
.opts button.r{background:var(--mint);color:#0d2e22;border-color:var(--mint)}.opts button.r b{color:#0d2e22}
.opts button.x{opacity:.45}
.expl{margin-top:14px;font-size:19px;color:var(--soft);min-height:1.5em}
</style>
  <div class="kick">Abschluss</div>
  <h2>Quiz: Was habt ihr behalten?</h2>
  <div class="time" id="qn" style="color:var(--soft)"></div>
  <div class="q" id="qq"></div>
  <div class="opts" id="qo"></div>
  <div class="expl" id="qe"></div>
  <div class="row"><button class="pri" id="qshow">Lösung zeigen</button><button id="qnext">Nächste Frage →</button></div>
</section>

<!-- 10 Ende -->
<section class="slide" data-n="Ende">
  <div class="kick">Geschafft</div>
  <h1 id="win">Wer hat gewonnen?</h1>
  <div class="grid">
    <div class="card"><h3>1 · Lang schlägt kompliziert</h3><p>Ein Merksatz oder mehrere Wörter ergeben starke Passwörter.</p></div>
    <div class="card"><h3>2 · Druck ist ein Warnsignal</h3><p>Wer schnell Geld, Daten oder ein Passwort will, ist verdächtig. Selbst nachprüfen statt klicken.</p></div>
    <div class="card"><h3>3 · Computer zählen mit 0 und 1</h3><p>Und sie tun genau, was im Programm steht – auch wenn es falsch ist.</p></div>
  </div>
</section>
</main>

<style>
.nav{position:fixed;left:0;right:0;bottom:0;z-index:6;display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px max(3vw,12px);background:rgba(18,61,46,.96);border-top:1px solid var(--line)}
.dotsnav{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.dotsnav button{min-height:14px;width:14px;height:14px;padding:0;border-radius:50%;background:var(--card)}
.dotsnav button.on{background:var(--mint)}
.nav .side{display:flex;gap:8px}
.note{position:fixed;right:max(3vw,12px);bottom:78px;z-index:7;max-width:min(460px,calc(100vw - 24px));background:#fdf8e6;color:#2b2a20;border-radius:16px;padding:14px 16px;font-size:16px;box-shadow:0 10px 40px rgba(0,0,0,.4);display:none}
.note.on{display:block}.note b{display:block;margin-bottom:4px}
@media(max-width:600px){.nav .lbl{display:none}}
</style>
<div class="note" id="note"></div>
<nav class="nav">
  <div class="side"><button id="prev" aria-label="Zurück">←<span class="lbl"> Zurück</span></button><button id="nb" aria-label="Hinweis für Lehrkraft">💬<span class="lbl"> Hinweis</span></button></div>
  <div class="dotsnav" id="dn"></div>
  <div class="side"><button id="fs" aria-label="Vollbild">⛶</button><button class="pri" id="next" aria-label="Weiter"><span class="lbl">Weiter </span>→</button></div>
</nav>

<script>
{
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Teams ---------- */
const pts={A:0,B:0};
const showPts=()=>{$('#pA').textContent=pts.A;$('#pB').textContent=pts.B;
  $('#win').textContent=pts.A===pts.B?`Unentschieden – ${pts.A} : ${pts.B}`:`Team ${pts.A>pts.B?'A':'B'} gewinnt – ${Math.max(pts.A,pts.B)} : ${Math.min(pts.A,pts.B)}`;};
document.querySelectorAll('.team button').forEach(b=>b.onclick=()=>{pts[b.dataset.t]=Math.max(0,pts[b.dataset.t]+ +b.dataset.d);showPts();});

/* ---------- Hinweise für die Lehrkraft ---------- */
const notes=[
 "Teams bilden (z. B. Fensterseite gegen Türseite). Punkte oben mit + vergeben. Kurz den Ablauf vorlesen. Dauer: ca. 3 Min.",
 "Aussage vorlesen, jedes Team berät 20 Sekunden und sagt „wahr“ oder „falsch“. Dann Karte antippen. Kurz besprechen. Ca. 8 Min.",
 "Jedes Team nennt seine Reihenfolge (schwächstes zuerst). Dann „Auflösen“. Fragen: Was macht ein Passwort stark? (Länge zählt am meisten, keine Namen/Geburtsjahre.) Ca. 12 Min.",
 "Satz vorlesen, Schüler sagen die Anfangsbuchstaben, dann „Passwort zeigen“. Danach 3 Min. Einzelarbeit im Heft. Wichtig: keine echten Passwörter aufschreiben lassen. Ca. 7 Min.",
 "Je eine Nachricht vorlesen lassen. Teams: echt oder Fake? Dann aufdecken und die Begründung vorlesen. Ca. 10 Min. – danach Ende Block 1.",
 "Übergang zu Block 2. Kurz die drei Merksätze aus Block 1 von Schülern wiederholen lassen.",
 "Erst frei ausprobieren: Schüler sagen, welche Lampen an sollen, Sie tippen. Dann die Aufgaben: Ein Team sagt an – richtig = Punkt, sonst darf das andere Team. Grüne Aufgaben sind gelöst. Frage zum Schluss: Wie viele Zahlen gehen mit 5 Lampen? (0 bis 31, also 32.) Ca. 12 Min.",
 "Einzeln oder zu zweit im Heft entschlüsseln. Wer fertig ist, meldet sich leise. Dann Zeile für Zeile aufdecken. Ca. 7 Min.",
 "Level wählen. Ein Team diktiert das Programm Befehl für Befehl, Sie tippen. Dann „Ausführen“. Klappt es: Punkt. Bug: das andere Team darf verbessern. Der Roboter schaut am Start nach oben. Ca. 12 Min.",
 "Frage vorlesen, Teams entscheiden sich, dann „Lösung zeigen“ und Punkt vergeben. 8 Fragen, ca. 8 Min.",
 "Sieger verkünden, die drei Merksätze vorlesen. Fertig!"
];

/* ---------- Navigation ---------- */
const S=[...document.querySelectorAll('.slide')]; let cur=0;
$('#dn').innerHTML=S.map((s,i)=>`<button aria-label="Folie ${i+1}: ${esc(s.dataset.n)}" data-i="${i}"></button>`).join('');
const go=i=>{cur=Math.max(0,Math.min(S.length-1,i));S.forEach((s,k)=>s.classList.toggle('on',k===cur));
  document.querySelectorAll('#dn button').forEach((b,k)=>b.classList.toggle('on',k===cur));
  $('#note').innerHTML=`<b>Für die Lehrkraft</b>${esc(notes[cur])}`;
  $('#crumb').textContent=`IT · Klasse 7 · ${S[cur].dataset.n} (${cur+1}/${S.length})`;
  scrollTo({top:0});if(cur===S.length-1)showPts();};
$('#dn').onclick=e=>{if(e.target.dataset.i)go(+e.target.dataset.i)};
$('#prev').onclick=()=>go(cur-1);$('#next').onclick=()=>go(cur+1);
$('#nb').onclick=()=>$('#note').classList.toggle('on');
$('#fs').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}};
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;
  if(e.key==='ArrowRight'||e.key==='PageDown')go(cur+1);if(e.key==='ArrowLeft'||e.key==='PageUp')go(cur-1);});

/* ---------- Wahr oder falsch ---------- */
const tf=[
 ["Wenn ich ein Foto in einem Chat lösche, ist es überall weg.",0,"Falsch. Andere können es längst gespeichert oder einen Screenshot gemacht haben. Was einmal verschickt ist, ist nicht mehr in deiner Hand."],
 ["Im privaten Modus des Browsers bin ich im Internet unsichtbar.",0,"Falsch. Der private Modus speichert nur den Verlauf auf diesem Gerät nicht. Webseiten, Schule oder Internetanbieter können trotzdem sehen, was passiert."],
 ["Ein langes Passwort aus vier normalen Wörtern kann sicherer sein als ein kurzes mit Sonderzeichen.",1,"Wahr. Die Länge macht am meisten aus. Jedes zusätzliche Zeichen vervielfacht die Zahl der Möglichkeiten."],
 ["In Deutschland braucht man für viele Apps die Erlaubnis der Eltern, bis man 16 ist.",1,"Wahr. Wenn eine App deine persönlichen Daten nutzen will, müssen unter 16 die Eltern zustimmen (Datenschutz-Grundverordnung)."]
];
$('#tf').innerHTML=tf.map((t,i)=>`<div class="card"><p class="big">${esc(t[0])}</p><button data-i="${i}">Aufdecken</button><div class="sol hid" style="margin-top:10px"><span class="tag ${t[1]?'ok':'no'}">${t[1]?'Wahr':'Falsch'}</span><p>${esc(t[2].replace(/^(Wahr|Falsch)\. /,''))}</p></div></div>`).join('');
$('#tf').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.nextElementSibling.classList.remove('hid');b.remove();};

/* ---------- Passwörter ---------- */
const pw=[["Lukas2013",3,"ein paar Minuten","Name + Geburtsjahr – steht oft schon in Wörterlisten."],
 ["123456",1,"sofort","Das häufigste Passwort der Welt."],
 ["hund-baum-kerze-wolke",6,"viele Jahrhunderte","Vier Wörter, 21 Zeichen – lang schlägt kompliziert."],
 ["F!uss8all",4,"einige Tage","Buchstaben durch Zeichen ersetzen kennen Hacker-Programme schon."],
 ["fussball",2,"unter 1 Sekunde","Ein einzelnes Wort aus dem Wörterbuch."],
 ["IlsdSsM2024!",5,"viele Jahre","Sieht wild aus, ist aber aus einem Merksatz gebaut – gleich mehr dazu."]];
const drawPw=sorted=>{const list=sorted?[...pw].sort((a,b)=>a[1]-b[1]):pw;
 $('#pw').innerHTML=list.map(p=>`<div class="pwr"><code>${esc(p[0])}</code><div>${sorted?`<div class="bar"><i style="background:${p[1]<3?'var(--red)':p[1]<5?'var(--yel)':'var(--mint)'}"></i></div><div class="time"><b>${p[1]}. Platz · ${esc(p[2])}</b> – ${esc(p[3])}</div>`:'<div class="time">?</div>'}</div></div>`).join('');
 if(sorted)requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('#pw .bar i').forEach((b,i)=>b.style.width=[4,10,24,42,72,100][i]+'%')));};
drawPw(false);$('#pwGo').onclick=()=>drawPw(true);$('#pwRe').onclick=()=>drawPw(false);

/* ---------- Merksatz ---------- */
const words=["Ich","lese","samstags","den","Sportteil","seit","Mai","2024!"];
$('#sent').innerHTML=words.map(w=>/^\d/.test(w)?`<span><b>${w}</b></span>`:`<span><b>${w[0]}</b>${w.slice(1)}</span>`).join(' ');
$('#mkGo').onclick=()=>{$('#sent').classList.add('dim');$('#res').textContent=words.map(w=>/^\d/.test(w)?w:w[0]).join('');};

/* ---------- Echt oder Fake ---------- */
const ph=[
 ["SMS · unbekannte Nummer","Ihr Paket konnte nicht zugestellt werden. Bitte zahlen Sie 1,99 € Zollgebühr: paket-zustellung-de.info/xk3",0,"Unerwartete Gebühr, komischer Link, kein Absendername. Paketdienste schicken keine Bezahl-Links per SMS."],
 ["E-Mail · Sekretariat der Schule","Liebe Eltern, am Freitag endet der Unterricht nach der 5. Stunde. Den Elternbrief finden Sie wie gewohnt in der Schul-App.",1,"Kein Link, keine Daten verlangt, kein Druck. Man soll selbst in der bekannten App nachsehen."],
 ["Nachricht im Spiel · „Support-Team“","Glückwunsch! Du hast 5.000 Gratis-Münzen gewonnen. Bestätige jetzt mit deinem Passwort, sonst verfällt der Gewinn heute.",0,"Kein echtes Support-Team fragt nach deinem Passwort. Gewinn + Zeitdruck = klassischer Trick."],
 ["Push-Nachricht · Banking-App","Ihr neuer Kontoauszug ist da. Sie finden ihn nach der Anmeldung in Ihrer App unter „Postfach“.",1,"Kommt aus der eigenen App, enthält keinen Link und verlangt nichts."],
 ["WhatsApp · unbekannte Nummer","Hallo Schatz, das ist meine neue Nummer, mein Handy ist kaputt. Kannst du mir schnell 50 € schicken? Erkläre ich dir später.",0,"Der „Hallo Mama/Papa“-Trick. Immer erst unter der alten Nummer anrufen oder persönlich nachfragen."],
 ["E-Mail · Sicherheitsmeldung deines Kontos","Neue Anmeldung: Windows-PC, Leipzig, heute 07:42 Uhr. Warst du das nicht? Dann ändere dein Passwort direkt in den Kontoeinstellungen.",1,"Solche Warnungen sind echt und sinnvoll – sie schicken dich in deine Einstellungen, nicht auf einen fremden Link."]];
$('#ph').innerHTML=ph.map((m,i)=>`<div class="card msg"><div class="from">${esc(m[0])}</div><div class="txt">${esc(m[1])}</div><button data-i="${i}">Aufdecken</button><div class="why hid"><span class="tag ${m[2]?'ok':'no'}">${m[2]?'Echt':'Fake'}</span> ${esc(m[3])}</div></div>`).join('');
$('#ph').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.nextElementSibling.classList.remove('hid');b.remove();};

/* ---------- Binär ---------- */
const vals=[16,8,4,2,1], on=[0,0,0,0,0];
const bulb='<svg viewBox="0 0 40 56" aria-hidden="true"><path class="bulb" d="M20 2a17 17 0 0 0-10 31c2 2 3 4 3 7h14c0-3 1-5 3-7A17 17 0 0 0 20 2z"/><rect x="13" y="43" width="14" height="5" rx="2" fill="#9fb8ad"/><rect x="15" y="49" width="10" height="5" rx="2" fill="#7d988c"/></svg>';
$('#lamps').innerHTML=vals.map((v,i)=>`<button class="lamp" data-i="${i}" aria-label="Lampe ${v}">${bulb}<span class="v">${v}</span><span class="b">0</span></button>`).join('');
const btask=[["Zeigt die 6",6],["Zeigt die 13",13],["Zeigt die 21",21],["Zeigt die größte Zahl",31]];
const drawB=()=>{const n=on.reduce((s,o,i)=>s+o*vals[i],0);
 document.querySelectorAll('.lamp').forEach((l,i)=>{l.classList.toggle('on',!!on[i]);l.querySelector('.b').textContent=on[i]});
 $('#bn').textContent=n;$('#bb').textContent=on.join('');
 document.querySelectorAll('#btask .card').forEach((c,i)=>{if(btask[i][1]===n)c.classList.add('done')});};
$('#btask').innerHTML=btask.map(t=>`<div class="card">${esc(t[0])}</div>`).join('')+'<button id="b0">Alle aus</button>';
$('#lamps').onclick=e=>{const l=e.target.closest('.lamp');if(!l)return;on[l.dataset.i]^=1;drawB();};
$('#b0').onclick=()=>{on.fill(0);drawB();};drawB();

/* ---------- Geheimbotschaft ---------- */
const word="GENIAL";
$('#code').innerHTML=[...word].map(ch=>{const n=ch.charCodeAt(0)-64;const bits=n.toString(2).padStart(5,'0');
 return `<div class="crow"><div class="dots" aria-label="${bits}">${[...bits].map(b=>`<i class="${b==='1'?'f':''}"></i>`).join('')}</div><button>Aufdecken</button><span class="let hid">${n} = ${ch}</span></div>`}).join('');
$('#code').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.nextElementSibling.classList.remove('hid');b.classList.add('hid');};
$('#abc').innerHTML=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c,i)=>`<span><b>${c}</b> ${i+1}</span>`).join('');

/* ---------- Roboter ---------- */
const levels=[
 {n:"Level 1",s:[0,4],g:[4,0],w:[]},
 {n:"Level 2",s:[0,4],g:[4,0],w:[[0,1],[1,1],[2,1],[2,3],[3,3],[4,3]]},
 {n:"Level 3",s:[0,4],g:[4,4],w:[[1,4],[1,3],[1,2],[3,0],[3,1],[3,2]]}];
let lv=0,prog=[],rob,busy=false;
const D=[[0,-1],[1,0],[0,1],[-1,0]], rot=[0,90,180,270];
const robSvg=d=>`<svg viewBox="0 0 40 40" style="transform:rotate(${rot[d]}deg);transition:transform .3s" aria-label="Roboter"><path d="M20 3 L27 11 H13Z" fill="#ffd76a"/><rect x="8" y="12" width="24" height="22" rx="6" fill="#b8f5d0"/><circle cx="15" cy="21" r="3" fill="#123d2e"/><circle cx="25" cy="21" r="3" fill="#123d2e"/><rect x="14" y="27" width="12" height="3" rx="1.5" fill="#123d2e"/></svg>`;
const star='<svg viewBox="0 0 40 40" aria-label="Ziel"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd76a"/></svg>';
const isW=(x,y)=>levels[lv].w.some(w=>w[0]===x&&w[1]===y);
const drawF=()=>{const L=levels[lv];let h='';for(let y=0;y<5;y++)for(let x=0;x<5;x++){h+=`<div class="cell${isW(x,y)?' w':''}">${rob.x===x&&rob.y===y?robSvg(rob.d):(L.g[0]===x&&L.g[1]===y?star:'')}</div>`;}$('#field').innerHTML=h;};
const names={V:'Vorwärts',L:'Links',R:'Rechts'};
const drawP=(c=-1)=>{$('#prog').innerHTML=prog.length?prog.map((p,i)=>`<span class="${i===c?'cur':''}">${i+1}. ${names[p]}</span>`).join(''):'<span style="background:none;font-weight:400;color:var(--soft)">noch leer</span>';};
const reset=()=>{rob={x:levels[lv].s[0],y:levels[lv].s[1],d:0};drawF();};
const setL=i=>{lv=i;prog=[];$('#rmsg').textContent='';reset();drawP();document.querySelectorAll('#lvls button').forEach((b,k)=>b.classList.toggle('pri',k===i));};
$('#lvls').innerHTML=levels.map((l,i)=>`<button data-i="${i}">${l.n}</button>`).join('');
$('#lvls').onclick=e=>{if(e.target.dataset.i&&!busy)setL(+e.target.dataset.i)};
document.querySelectorAll('.cmds button').forEach(b=>b.onclick=()=>{if(busy)return;prog.push(b.dataset.c);drawP();$('#rmsg').textContent='';});
$('#undo').onclick=()=>{if(busy)return;prog.pop();drawP();};
$('#clr').onclick=()=>{if(busy)return;prog=[];drawP();reset();$('#rmsg').textContent='';};
$('#run').onclick=async()=>{if(busy||!prog.length)return;busy=true;reset();$('#rmsg').textContent='Roboter läuft …';$('#rmsg').style.color='var(--ink)';
 const wait=ms=>new Promise(r=>setTimeout(r,ms));let bug='';
 for(let i=0;i<prog.length;i++){drawP(i);await wait(550);const c=prog[i];
  if(c==='L')rob.d=(rob.d+3)%4;else if(c==='R')rob.d=(rob.d+1)%4;
  else{const nx=rob.x+D[rob.d][0],ny=rob.y+D[rob.d][1];if(nx<0||ny<0||nx>4||ny>4){bug=`Bug bei Befehl ${i+1}: Der Roboter fällt vom Spielfeld!`;}else if(isW(nx,ny)){bug=`Bug bei Befehl ${i+1}: Der Roboter fährt gegen die Mauer!`;}else{rob.x=nx;rob.y=ny;}}
  drawF();if(bug)break;}
 const g=levels[lv].g, done=!bug&&rob.x===g[0]&&rob.y===g[1];
 $('#rmsg').textContent=bug||(done?`Ziel erreicht mit ${prog.length} Befehlen!`:'Programm zu Ende – aber das Ziel ist noch nicht erreicht.');
 $('#rmsg').style.color=done?'var(--mint)':'var(--red)';drawP();busy=false;};
setL(0);

/* ---------- Quiz ---------- */
const qs=[
 ["Woran erkennt man eine Betrugsnachricht am sichersten?",["Sie enthält Rechtschreibfehler","Sie will Geld, Daten oder ein Passwort – und zwar schnell","Sie kommt am Wochenende","Sie hat kein Logo"],1,"Rechtschreibfehler gibt es nicht immer. Das sichere Zeichen ist: Jemand will etwas von dir und macht Druck."],
 ["Welches Passwort ist am sichersten?",["S0nn3nsch31n","Sonne2013!","tisch-regen-gabel-mond","Sonnenschein!"],2,"Am längsten ist die Wortkette – und Länge zählt am meisten."],
 ["Welche Zahl ist 10110 im Binärcode?",["11","26","20","22"],3,"16 + 4 + 2 = 22."],
 ["Was ist ein „Bug“?",["Ein Programm, das Daten stiehlt","Ein Fehler in einem Programm","Ein Teil der Tastatur","Eine Art Update"],1,"Ein Bug ist ein Fehler im Programm – wie beim Roboter, der gegen die Mauer fährt."],
 ["Jemand stellt ohne zu fragen ein Foto von dir in die Klassengruppe. Was gilt?",["Ist erlaubt, wenn die Gruppe klein ist","Ist erlaubt, wenn das Foto lustig ist","Er hätte dich fragen müssen","Ist erlaubt, weil ihr befreundet seid"],2,"Jeder hat das Recht am eigenen Bild. Vor dem Teilen muss man fragen."],
 ["Wie viele verschiedene Zahlen kann man mit 5 Lampen darstellen?",["31","32","25","16"],1,"Von 0 bis 31 – das sind 32 Zahlen, weil die 0 mitzählt."],
 ["Was ist ein Algorithmus?",["Eine Programmiersprache","Eine eindeutige Anleitung aus einzelnen Schritten","Ein Rechenfehler im Computer","Ein Bauteil im Computer"],1,"Euer Roboter-Programm war ein Algorithmus."],
 ["Was macht der private Modus im Browser wirklich?",["Er versteckt dich vor allen Webseiten","Er schützt vor Viren","Er speichert den Verlauf auf diesem Gerät nicht","Er macht das Internet schneller"],2,"Nur das eigene Gerät „vergisst“ – das Internet nicht."]];
let qi=0;
const drawQ=()=>{const q=qs[qi];$('#qn').textContent=`Frage ${qi+1} von ${qs.length}`;$('#qq').textContent=q[0];
 $('#qo').innerHTML=q[1].map((o,i)=>`<button data-i="${i}"><b>${'ABCD'[i]}</b><span>${esc(o)}</span></button>`).join('');$('#qe').textContent='';
 $('#qnext').textContent=qi<qs.length-1?'Nächste Frage →':'Zum Ergebnis →';};
$('#qshow').onclick=()=>{const q=qs[qi];document.querySelectorAll('#qo button').forEach((b,i)=>b.classList.add(i===q[2]?'r':'x'));$('#qe').textContent=q[3];};
$('#qnext').onclick=()=>{if(qi<qs.length-1){qi++;drawQ();}else go(cur+1);};
drawQ();

go(0);showPts();
}
</script>
</body>
</html>
