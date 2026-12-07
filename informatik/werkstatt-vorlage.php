<?php if (!defined("CW_OK")) { http_response_code(404); exit; } ?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Code-Werkstatt</title>
<meta name="claude:search" content="Eine Lernumgebung für HTML und CSS mit Live-Editor: links die Aufgabe, in der Mitte der Code, rechts die Vorschau. Enthält einen Crashkurs für eine Doppelstunde und einen vollständigen Kurs mit 13 Lektionen, automatisch geprüften Checklisten und Code-Bausteinen. Funktioniert auch offline als einzelne Datei. Ähnlich wie CodePen oder ein Programmierkurs für die Schule.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<style>
/* VOICE: ruhig, sachlich, für Klasse 6–9 – eine Werkstatt, kein Spielzeug
   IDEA: eine Werkbank – Auftrag links, Werkstück (Code) in der Mitte, Ergebnis rechts
   PICTURE: der Editor selbst mit Live-Vorschau
   COLOUR and TYPE: dunkles Tannengrün, helles Papier, ein warmes Gelb für Bausteine; Atkinson Hyperlegible + JetBrains Mono
   LAYOUT: drei Spalten am Laptop, darunter Umschalter Auftrag/Code/Vorschau */
:root{color-scheme:light dark;--bg:light-dark(#eef3f0,#0d1512);--panel:light-dark(#ffffff,#15201b);--ink:light-dark(#13211b,#e4eee8);--muted:light-dark(#53665c,#9db3a7);--line:light-dark(#d5e0da,#26362e);--green:light-dark(#1d7a52,#4cc48d);--deep:#123528;--gold:#f0b840;--ed:#0f1f18;--edink:#dcefe4}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html,body{height:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Atkinson Hyperlegible",system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:clip;display:flex;flex-direction:column}
code,pre,textarea{font-family:"JetBrains Mono",ui-monospace,Consolas,"Courier New",monospace}
button{font:inherit;cursor:pointer}
:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>

<style>
.top{background:var(--deep);color:#fff;padding:10px max(2vw,14px);display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}
.brand{display:flex;align-items:center;gap:10px;margin-right:auto}
.brand svg{flex:none}
.brand b{font-size:21px;line-height:1.1;display:block}
.brand small{color:#a9d6bf;font-size:13px}
.seg{display:flex;background:#0a241b;border-radius:10px;padding:3px}
.seg button{border:0;background:none;color:#cfe8da;padding:8px 14px;border-radius:8px;min-height:40px}
.seg button[aria-pressed=true]{background:#2a8a5e;color:#fff;font-weight:700}
.prog{display:flex;align-items:center;gap:8px;font-size:14px;color:#cfe8da}
.bar{width:110px;height:8px;background:#0a241b;border-radius:4px;overflow:hidden}
.bar i{display:block;height:100%;background:var(--gold);width:0;transition:width .4s}
.tbtn{border:1px solid #3d6b57;background:none;color:#fff;border-radius:8px;padding:8px 12px;min-height:40px}
</style>
<header class="top">
  <div class="brand">
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true"><rect x="2" y="6" width="34" height="26" rx="5" fill="#2a8a5e"/><rect x="2" y="6" width="34" height="7" rx="3" fill="#1b6345"/><circle cx="7" cy="9.5" r="1.4" fill="#f0b840"/><circle cx="11" cy="9.5" r="1.4" fill="#cfe8da"/><path d="M13 19l-4 4 4 4M25 19l4 4-4 4M21 17l-4 12" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div><b>Code-Werkstatt</b><small>HTML &amp; CSS lernen</small></div>
  </div>
  <div class="seg" role="group" aria-label="Kurs wählen">
    <button id="bCrash" aria-pressed="true">Crashkurs</button>
    <button id="bFull" aria-pressed="false">Vollständiger Kurs</button>
  </div>
  <div class="prog"><span id="progT">0 von 8</span><div class="bar"><i id="progB"></i></div></div>
  <button class="tbtn" id="bTeach">Für Lehrkräfte</button>
</header>

<style>
.tabs{display:none;background:var(--panel);border-bottom:1px solid var(--line);padding:6px max(2vw,10px);gap:6px}
.tabs button{flex:1;border:1px solid var(--line);background:none;color:var(--ink);border-radius:8px;min-height:44px}
.tabs button[aria-selected=true]{background:var(--green);border-color:var(--green);color:#fff;font-weight:700}
.wb{flex:1;display:grid;grid-template-columns:minmax(0,360px) minmax(0,1fr) minmax(0,1fr);gap:12px;padding:12px max(1.2vw,10px);min-height:0}
.pane{background:var(--panel);border:1px solid var(--line);border-radius:12px;display:flex;flex-direction:column;min-height:0;overflow:hidden}
@media (max-width:1100px){html,body{height:auto}.tabs{display:flex;position:sticky;top:0;z-index:5}.wb{flex:none;grid-template-columns:minmax(0,1fr)}.pane{display:none;min-height:75vh}.pane.on{display:flex}#pA{overflow:visible}#pC .edw{min-height:60vh}}
</style>
<nav class="tabs" role="tablist" aria-label="Bereich">
  <button role="tab" data-p="pA" aria-selected="true">Auftrag</button>
  <button role="tab" data-p="pC" aria-selected="false">Code</button>
  <button role="tab" data-p="pV" aria-selected="false">Vorschau</button>
</nav>

<main class="wb">

<style>
#pA{overflow:auto}
.lsel{padding:12px 14px;border-bottom:1px solid var(--line);display:flex;gap:8px;align-items:center}
.lsel select{flex:1;font:inherit;font-size:16px;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);min-height:44px}
.nb{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:8px;width:44px;height:44px;font-size:18px}
.nb:disabled{opacity:.35;cursor:default}
.task{padding:16px 18px 22px}
.kick{color:var(--green);font-weight:700;font-size:14px;margin:0}
.task h2{font-size:26px;line-height:1.1;margin:2px 0 10px;text-wrap:balance}
.ziel{background:light-dark(#e6f3ec,#1b2c24);border-radius:8px;padding:8px 12px;font-size:15px;margin:0 0 12px}
.task p{margin:0 0 10px}
.task code{background:light-dark(#eef1ef,#22302a);padding:1px 5px;border-radius:4px;font-size:.9em}
.task pre{background:var(--ed);color:var(--edink);padding:10px 12px;border-radius:8px;font-size:14px;line-height:1.45;margin:0 0 12px;overflow-x:auto}
.task h3{font-size:17px;margin:16px 0 6px}
.task ol{margin:0;padding-left:22px}
.task ol li{margin-bottom:4px}
.chk{list-style:none;margin:0;padding:0}
.chk li{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px dashed var(--line)}
.chk li::before{content:"";flex:none;width:22px;height:22px;border-radius:6px;border:2px solid var(--muted);margin-top:1px}
.chk li.ok::before{background:var(--green);border-color:var(--green);content:"✓";color:#fff;font-size:15px;line-height:18px;text-align:center;font-weight:700}
.chk li.ok{color:var(--muted)}
.bst{display:flex;flex-wrap:wrap;gap:8px}
.bst button{border:0;background:var(--gold);color:#2a1d00;border-radius:8px;padding:8px 12px;min-height:40px;font-weight:700;font-size:15px}
.bst button span{font-weight:400;opacity:.75;margin-left:4px}
.done{display:none;margin-top:16px;background:var(--green);color:#fff;border-radius:10px;padding:14px 16px}
.done.on{display:block}
.done b{font-size:19px;display:block}
.done button{margin-top:8px;border:0;background:#fff;color:var(--deep);border-radius:8px;padding:9px 14px;font-weight:700;min-height:42px}
.farben{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.farben button{display:flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:8px;padding:6px 8px;min-height:44px;text-align:left;font-size:14px;line-height:1.2}
.farben i{flex:none;width:26px;height:26px;border-radius:6px;border:1px solid rgba(0,0,0,.18)}
.farben code{display:block;font-size:13px;background:none;padding:0;color:var(--muted)}
.bonus{margin-top:14px;border-left:4px solid var(--gold);padding:4px 0 4px 12px;color:var(--muted);font-size:15px}
</style>
<section class="pane on" id="pA" aria-label="Auftrag">
  <div class="lsel">
    <button class="nb" id="prev" aria-label="Vorherige Mission">‹</button>
    <select id="sel" aria-label="Mission wählen"></select>
    <button class="nb" id="next" aria-label="Nächste Mission">›</button>
  </div>
  <div class="task" id="task"></div>
</section>

<style>
.etabs{display:flex;flex-wrap:wrap;align-items:flex-end;gap:4px;background:var(--ed);padding:6px 8px 0}
.etabs button{border:0;background:none;color:#8fb5a1;padding:9px 16px;border-radius:8px 8px 0 0;font-weight:700;min-height:42px}
.etabs button[aria-selected=true]{background:#1a3328;color:#fff}
.etabs .sp{flex:1}
.etabs .pub{background:var(--gold);color:#2a1d00;border-color:var(--gold);font-weight:700}
.etabs .mini{white-space:nowrap;color:#cfe8da;font-weight:400;font-size:14px;padding:6px 10px;border:1px solid #2c4b3d;border-radius:8px;min-height:36px;margin-bottom:6px}
.edw{position:relative;flex:1;background:#1a3328;min-height:0}
.edw textarea{position:absolute;inset:0;width:100%;height:100%;border:0;resize:none;background:#1a3328;color:var(--edink);font-size:15px;line-height:1.6;padding:14px 16px;tab-size:2;outline:none;white-space:pre;overflow:auto}
.edw textarea[hidden]{display:none}
.ehint{background:var(--ed);color:#8fb5a1;font-size:13px;padding:6px 12px}
</style>
<section class="pane" id="pC" aria-label="Code">
  <div class="etabs" role="tablist">
    <button role="tab" id="tH" aria-selected="true">HTML</button>
    <button role="tab" id="tS" aria-selected="false">CSS</button>
    <span class="sp"></span>
    <button class="mini pub" id="bPub" hidden>Veröffentlichen</button>
    <button class="mini" id="bSave">Speichern</button>
    <button class="mini" id="bOpen">Öffnen</button><input type="file" id="fOpen" accept=".html,.htm,text/html" hidden>
    <button class="mini" id="bReset">Neu starten</button>
  </div>
  <div class="edw">
    <textarea id="eH" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="HTML-Code"></textarea>
    <textarea id="eS" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="CSS-Code" hidden></textarea>
  </div>
  <div class="ehint">Die Vorschau aktualisiert sich beim Tippen. Tab-Taste rückt ein.</div>
</section>

<style>
.vhead{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line);font-size:14px;color:var(--muted)}
.dots{display:flex;gap:5px}.dots i{width:10px;height:10px;border-radius:50%;background:var(--line)}
.addr{flex:1;background:var(--bg);border-radius:6px;padding:3px 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vbtn{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:8px;padding:5px 12px;min-height:36px;font-weight:700}
.voll{position:fixed;inset:0;z-index:20;background:#fff;display:none}
.voll.on{display:block}
.voll iframe{width:100%;height:100%;border:0}
.voll button{position:fixed;top:12px;right:12px;z-index:21;border:0;background:var(--deep);color:#fff;border-radius:10px;padding:10px 16px;min-height:44px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.3)}
#pv{flex:1;border:0;background:#fff;width:100%;min-height:300px}
</style>
<section class="pane" id="pV" aria-label="Vorschau">
  <div class="vhead"><span class="dots"><i></i><i></i><i></i></span><span class="addr">meine-website.html</span><button class="vbtn" id="bVoll" type="button">Vollbild</button></div>
  <iframe id="pv" title="Vorschau deiner Webseite" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>
</section>

</main>

<style>
.foot{text-align:center;font-size:13px;color:var(--muted);padding:4px 10px 10px}
.modal{position:fixed;inset:0;background:rgba(5,15,10,.55);display:none;align-items:flex-start;justify-content:center;padding:4vh 12px;z-index:9;overflow:auto}
.modal.on{display:flex}
.box{background:var(--panel);color:var(--ink);border-radius:14px;max-width:760px;width:100%;padding:22px clamp(16px,3vw,30px);box-shadow:0 20px 60px rgba(0,0,0,.35)}
.box h2{font-size:28px;line-height:1.1;margin:0 0 6px}
.box h3{font-size:18px;margin:20px 0 6px;color:var(--green)}
.box table{width:100%;border-collapse:collapse;font-size:15px}
.box td,.box th{text-align:left;padding:7px 8px;border-bottom:1px solid var(--line);vertical-align:top}
.box td:first-child{white-space:nowrap;font-weight:700;width:1%}
.box ul{padding-left:20px;margin:0}
.box li{margin-bottom:4px}
.row{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:18px}
.row button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:8px;padding:10px 16px;min-height:44px}
.row .pri{background:var(--green);border-color:var(--green);color:#fff;font-weight:700}
.row .warn{background:#b8452f;border-color:#b8452f;color:#fff;font-weight:700}
.fl{display:block;font-weight:700;margin:12px 0 0}
.fl input{display:block;width:100%;margin-top:4px;font:inherit;font-size:18px;padding:10px 12px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
#pCode{text-transform:uppercase;letter-spacing:.12em}
.klein{font-size:14px;color:var(--muted);margin:6px 0 0}
.fehler{color:#b8452f;font-weight:700;min-height:1.2em;margin:8px 0 0}
.link{background:var(--bg);border-radius:8px;padding:8px 10px;font-size:14px;overflow-wrap:anywhere}
.codeout{width:100%;height:180px;font-size:13px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);padding:8px}
@media(max-width:600px){.box td:first-child{white-space:normal}}
</style>

<div class="modal" id="mTeach" role="dialog" aria-modal="true" aria-labelledby="tTitle">
  <div class="box">
    <h2 id="tTitle">Für Lehrkräfte</h2>
    <p>Die Code-Werkstatt ist eine einzige Datei. Sie läuft ohne Installation und ohne Internet in jedem aktuellen Browser (Chrome, Edge, Firefox, Safari). Alternativ öffnen die Schüler sie über den Link oder QR-Code aus dem Leuchtturm – mit dem Werkstatt-Code, den du an die Tafel schreibst.</p>

    <h3>Auf die Schülerlaptops bringen</h3>
    <ul>
      <li>Im Leuchtturm unter Informatik → Code-Werkstatt die Datei <b>code-werkstatt.html</b> herunterladen und auf jeden Laptop kopieren (USB-Stick oder Netzlaufwerk), am besten auf den Desktop.</li>
      <li>Doppelklick öffnet sie im Browser. Kein Konto, keine Anmeldung, keine Daten verlassen den Laptop.</li>
      <li>Der Fortschritt wird automatisch im Browser des jeweiligen Laptops gespeichert.</li>
      <li>Teilen sich mehrere Klassen die Laptops: am Stundenende <b>Neu starten → Alles löschen</b>, dann beginnt die nächste Person leer.</li>
      <li><b>Klassen-Galerie:</b> Im Leuchtturm unter Informatik eine Galerie anlegen, den Code an die Tafel schreiben. Die Schüler tippen auf <b>Veröffentlichen</b>, und alle Seiten erscheinen in der Galerie – auch zum Zeigen an der Tafel. Dafür braucht der Laptop Internet.</li>
      <li>Ergebnisse sichern die Schüler außerdem über <b>Seite speichern</b>. Die fertige Webseite landet im Download-Ordner und lässt sich mit jedem Browser öffnen.</li>
    </ul>

    <h3>Crashkurs – Doppelstunde (90 Min.)</h3>
    <table>
      <tr><td>0–10</td><td>Einstieg: „Woraus besteht eine Webseite?“ Kurz sammeln. Dann gemeinsam Mission 1 lesen, Aufbau der Werkstatt erklären (Auftrag – Code – Vorschau).</td></tr>
      <tr><td>10–40</td><td>Missionen 1–4 (HTML): Text, Gliederung, Liste, Link. Jeder arbeitet an einer Seite zu einem selbst gewählten Thema.</td></tr>
      <tr><td>40–45</td><td>Kurze Pause oder Zwischenstopp: „Was ist ein Tag? Was ist ein Attribut?“</td></tr>
      <tr><td>45–75</td><td>Missionen 5–8 (CSS): Farben, Schrift, Kästen, Feinschliff.</td></tr>
      <tr><td>75–90</td><td>Galerie: Alle veröffentlichen ihre Seite, die Klassen-Galerie läuft an der Tafel (ohne Internet: Rundgang an den Laptops). Abschlussfrage: „Was ist der Unterschied zwischen HTML und CSS?“</td></tr>
    </table>
    <p style="margin-top:8px">Schnelle Schüler finden in Mission 8 Bonus-Ideen. Langsamere nutzen die gelben Bausteine: Sie fügen fertigen Code ein, den sie danach nur noch anpassen.</p>

    <h3>Vollständiger Kurs – 13 Lektionen</h3>
    <table>
      <tr><td>1–5</td><td>HTML: Grundgerüst, Texte gliedern, Listen, Links und Bilder, Tabellen (je 1 Stunde)</td></tr>
      <tr><td>6–9</td><td>CSS-Grundlagen: erste Regeln, Schrift, Klassen, Box-Modell (je 1 Stunde)</td></tr>
      <tr><td>10–12</td><td>Gestaltung: Navigation mit Flexbox, Effekte, Handy-Ansicht (je 1 Stunde)</td></tr>
      <tr><td>13</td><td>Abschlussprojekt: eigene Website fertigstellen und vorstellen (2–3 Stunden)</td></tr>
    </table>
    <p style="margin-top:8px">Insgesamt etwa 15 Unterrichtsstunden. Alle Lektionen bauen an <b>einer</b> Website weiter. Die Checkliste prüft automatisch, ob die Aufgabe erfüllt ist. Als Note eignet sich das Abschlussprojekt mit seiner Checkliste.</p>

    <h3>Gut zu wissen</h3>
    <ul>
      <li>Die Checklisten prüfen den Code, nicht die Rechtschreibung im Text.</li>
      <li>Bilder aus dem Internet erscheinen nur mit Internetverbindung. Ohne Internet zeigt der Browser stattdessen den alt-Text, die Aufgabe gilt trotzdem als erfüllt.</li>
      <li>Missionen lassen sich jederzeit über die Auswahl oben wechseln, z. B. wenn die Klasse gemeinsam weitermacht.</li>
    </ul>
    <div class="row"><button class="pri" data-close>Schließen</button></div>
  </div>
</div>

<div class="modal" id="mReset" role="dialog" aria-modal="true" aria-labelledby="rTitle">
  <div class="box">
    <h2 id="rTitle">Neu starten?</h2>
    <p>Dein Code wird gelöscht. Das lässt sich nicht rückgängig machen. Sichere vorher deine Seite, wenn du sie behalten willst.</p>
    <div class="row">
      <button data-close>Abbrechen</button>
      <button class="warn" id="rCourse">Nur diesen Kurs</button>
      <button class="warn" id="rAll">Alles löschen (nächste Person)</button>
    </div>
  </div>
</div>

<div class="voll" id="voll" role="dialog" aria-modal="true" aria-label="Deine Seite im Vollbild"><iframe id="vFrame" title="Deine Seite im Vollbild" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe><button type="button" id="vZu">✕ Schließen</button></div>

<div class="modal" id="mPub" role="dialog" aria-modal="true" aria-labelledby="pTitle">
  <div class="box">
    <h2 id="pTitle">In der Klassen-Galerie veröffentlichen</h2>
    <div id="pForm">
      <p>Deine Lehrkraft nennt dir den Galerie-Code. Danach sehen alle deine Seite in der Galerie – auch an der Tafel.</p>
      <label class="fl">Galerie-Code<input id="pCode" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
      <label class="fl">Dein Vorname oder Kürzel<input id="pName" maxlength="20" autocomplete="off"></label>
      <p class="klein">Bitte keinen Nachnamen eingeben.</p>
      <p class="fehler" id="pFehler" role="alert"></p>
      <div class="row"><button data-close>Abbrechen</button><button class="pri" id="pSend">Veröffentlichen</button></div>
    </div>
    <div id="pOk" hidden>
      <p id="pOkT"></p>
      <p class="link" id="pLink"></p>
      <div class="row"><button id="pNeu">Andere Galerie</button><button id="pAuf">Meine Seite öffnen</button><button class="pri" id="pUpd">Jetzt aktualisieren</button></div>
    </div>
  </div>
</div>

<div class="modal" id="mSave" role="dialog" aria-modal="true" aria-labelledby="sTitle">
  <div class="box">
    <h2 id="sTitle">Seite gespeichert</h2>
    <p id="sMsg">Deine Webseite liegt jetzt im Download-Ordner als <b>meine-website.html</b>. Zu Hause öffnest du sie in der Werkstatt wieder mit <b>Öffnen</b>. Falls nichts heruntergeladen wurde, kopiere den Code hier und speichere ihn in einer Textdatei mit der Endung .html.</p>
    <textarea class="codeout" id="sOut" readonly aria-label="Kompletter Code deiner Seite"></textarea>
    <div class="row"><button id="sCopy">Code kopieren</button><button class="pri" data-close>Fertig</button></div>
  </div>
</div>

<script>
{
const C = {
crash:{name:'Crashkurs', unit:'Mission',
 start:{h:'<h1>Mein Thema</h1>\n<p>Hier steht bald etwas über mein Thema.</p>\n', c:'/* Hier kommt ab Mission 5 dein CSS hin */\n'},
 L:[
 {t:'Text ändern', z:'Du verstehst, wie ein HTML-Tag aufgebaut ist.',
  e:'Webseiten bestehen aus <b>HTML</b>. Jedes Element steht zwischen einem öffnenden und einem schließenden Tag: `<h1>Text</h1>`. `h1` ist die Hauptüberschrift, `p` (von <i>paragraph</i>) ein Absatz. Der Browser liest den Code und zeigt nur das Ergebnis – rechts in der Vorschau.',
  a:['Wähle ein Thema für deine Seite: dein Hobby, ein Spiel, ein Tier, ein Verein, ein Ort.','Ersetze „Mein Thema“ durch dein Thema.','Schreibe in den Absatz ein bis zwei eigene Sätze.'],
  k:[['Die Überschrift zeigt dein Thema',x=>{const t=x.tx('h1');return t.length>2&&t!=='Mein Thema'}],['Der Absatz enthält deinen eigenen Text',x=>{const t=x.tx('p');return t.length>25&&!t.startsWith('Hier steht bald')}]]},
 {t:'Gliedern', z:'Du gliederst Text mit Zwischenüberschriften und hebst Wichtiges hervor.',
  e:'`<h2>` ist eine Zwischenüberschrift, eine Stufe kleiner als `h1`. Mit `<strong>` machst du wichtige Wörter fett. Tags dürfen ineinander stecken – wichtig ist nur, dass sie in umgekehrter Reihenfolge wieder geschlossen werden:',
  x:'<p>Das ist <strong>wichtig</strong>.</p>',
  a:['Schreibe unter deinen Absatz eine Zwischenüberschrift, z. B. „Warum ich das mag“.','Schreibe darunter einen neuen Absatz.','Hebe darin ein Wort mit strong hervor.'],
  b:[['h2 + Absatz','h','<h2>Warum ich das mag</h2>\n<p>Ich mag das, weil <strong>…</strong></p>\n']],
  k:[['Mindestens eine Zwischenüberschrift (h2)',x=>x.n('h2')>=1],['Mindestens zwei Absätze',x=>x.n('p')>=2],['Ein Wort ist mit strong hervorgehoben',x=>x.n('strong')>=1&&x.tx('strong').length>0]]},
 {t:'Liste', z:'Du legst eine Aufzählung an.',
  e:'`<ul>` (<i>unordered list</i>) ist eine Aufzählung mit Punkten. Jeder Eintrag steht in einem eigenen `<li>` (<i>list item</i>). Die `li` stecken also im `ul`.',
  x:'<ul>\n  <li>Erster Punkt</li>\n  <li>Zweiter Punkt</li>\n</ul>',
  a:['Schreibe eine Zwischenüberschrift „3 Fakten“.','Lege darunter eine Liste mit mindestens drei Fakten zu deinem Thema an.'],
  b:[['Liste','h','<h2>3 Fakten</h2>\n<ul>\n  <li></li>\n  <li></li>\n  <li></li>\n</ul>\n']],
  k:[['Eine Liste (ul) ist vorhanden',x=>x.n('ul')>=1],['Die Liste hat mindestens drei Einträge',x=>x.n('ul li')>=3],['Kein Listeneintrag ist leer',x=>x.n('ul li')>=3&&[...x.d.querySelectorAll('ul li')].every(l=>l.textContent.trim())]]},
 {t:'Link', z:'Du verlinkst auf eine andere Webseite.',
  e:'Ein Link entsteht mit `<a>` (<i>anchor</i>). Wohin er führt, steht im <b>Attribut</b> `href`. Attribute stehen immer im öffnenden Tag, der Wert in Anführungszeichen. Der Text zwischen den Tags ist das, was man anklicken kann.',
  x:'<a href="https://de.wikipedia.org">Mehr bei Wikipedia</a>',
  a:['Füge einen Link zu einer Seite ein, die zu deinem Thema passt.','Der Linktext soll sagen, wohin der Link führt.'],
  b:[['Link','h','<p><a href="https://de.wikipedia.org">Mehr bei Wikipedia</a></p>\n']],
  k:[['Ein Link mit einer Internetadresse (https://…)',x=>x.n('a[href^="http"]')>=1],['Der Link hat einen Text',x=>[...x.d.querySelectorAll('a')].some(a=>a.textContent.trim().length>1)]]},
 {t:'Farbe mit CSS', z:'Du schreibst deine ersten CSS-Regeln.',
  e:'Jetzt kommt <b>CSS</b> dazu. HTML legt fest, <i>was</i> auf der Seite steht. CSS legt fest, <i>wie</i> es aussieht. Eine CSS-Regel beginnt mit einem <b>Selektor</b> – welches Element ist gemeint? In geschweiften Klammern folgen Eigenschaft und Wert. Jede Zeile endet mit einem Semikolon.',
  x:'h1 {\n  color: darkgreen;\n}',
  a:['Wechsle im Code-Bereich in den Reiter CSS.','Gib dem body eine Hintergrundfarbe (background-color).','Gib der h1 eine Schriftfarbe (color).','Probiere Farbnamen wie steelblue, tomato, gold oder Farbcodes wie #2a9d8f.'],
  b:[['body-Farbe','c','body {\n  background-color: honeydew;\n}\n'],['h1-Farbe','c','h1 {\n  color: darkgreen;\n}\n']],
  k:[['body hat eine Hintergrundfarbe',x=>x.R(/(^|,\s*)body\b/,'background-color')],['h1 hat eine Schriftfarbe',x=>x.R(/\bh1\b/,'color')]]},
 {t:'Schrift', z:'Du änderst Schriftart und Schriftgröße.',
  e:'`font-family` legt die Schriftart fest, `font-size` die Größe. Größen gibst du meistens in Pixeln an, z. B. `18px`. Stehen mehrere Schriften da, nimmt der Browser die erste, die er kennt.',
  x:'body {\n  font-family: Verdana, sans-serif;\n}\np {\n  font-size: 18px;\n}',
  a:['Lege für den body eine Schriftart fest. Du kannst deine bestehende body-Regel erweitern.','Mache die Absätze (p) etwas größer.'],
  b:[['Schriftart','c','body {\n  font-family: Verdana, sans-serif;\n}\n'],['Absatzgröße','c','p {\n  font-size: 18px;\n}\n']],
  k:[['body hat eine Schriftart',x=>x.R(/(^|,\s*)body\b/,'font-family')],['Absätze haben eine Schriftgröße',x=>x.R(/(^|[\s,>])p($|[\s,:.])/,'font-size')]]},
 {t:'Kästen', z:'Du fasst Inhalte in einem gestalteten Kasten zusammen.',
  e:'Mit `<div>` fasst du mehrere Elemente zu einem Block zusammen. Über das Attribut `class` gibst du dem Block einen Namen. Im CSS sprichst du eine Klasse mit einem Punkt davor an: `.karte`. `padding` ist der Innenabstand, `border-radius` rundet die Ecken ab.',
  x:'<div class="karte">\n  <h2>3 Fakten</h2>\n  <ul>…</ul>\n</div>',
  a:['Setze vor deine Fakten-Überschrift `<div class="karte">` und hinter die Liste `</div>`.','Gib .karte im CSS eine Hintergrundfarbe, padding und border-radius.'],
  b:[['.karte im CSS','c','.karte {\n  background-color: white;\n  padding: 16px;\n  border-radius: 12px;\n}\n']],
  k:[['Ein Element hat class="karte"',x=>x.n('.karte')>=1],['.karte hat eine Hintergrundfarbe',x=>x.R(/\.karte\b/,'background-color')],['.karte hat padding',x=>x.R(/\.karte\b/,'padding-top')],['.karte hat abgerundete Ecken',x=>x.R(/\.karte\b/,'border-top-left-radius')]]},
 {t:'Feinschliff', z:'Du zentrierst die Seite und baust einen Maus-Effekt ein.',
  e:'Mit `max-width` begrenzt du die Breite eines Elements. `margin: 0 auto;` rückt es dann in die Mitte. Der Zusatz `:hover` gilt nur, solange die Maus über dem Element ist.',
  x:'a:hover {\n  color: tomato;\n}',
  a:['Begrenze den body auf eine Breite von z. B. 700px und zentriere ihn.','Lass deinen Link die Farbe wechseln, wenn die Maus darüber ist.'],
  b:[['Zentrieren','c','body {\n  max-width: 700px;\n  margin: 0 auto;\n}\n'],['Hover','c','a:hover {\n  color: tomato;\n}\n']],
  k:[['body hat eine maximale Breite',x=>x.R(/(^|,\s*)body\b/,'max-width')],['body ist zentriert (margin auto)',x=>x.R(/(^|,\s*)body\b/,'margin-left',/auto/)],['Es gibt eine :hover-Regel',x=>x.rules.some(r=>/:hover/.test(r.s)&&r.st.length>0)]],
  bo:'<b>Bonus für Schnelle:</b> Baue eine zweite Karte · Gib .karte einen Schatten mit `box-shadow: 0 4px 12px gray;` · Färbe die h2 passend zu deinem Thema · Gib der Seite oben etwas Abstand mit `padding`.'}
 ]},
full:{name:'Vollständiger Kurs', unit:'Lektion',
 start:{h:'<!-- Lektion 1: Schreibe hier das Grundgerüst deiner Website.\n     Tipp: Der gelbe Baustein hilft dir. -->\n', c:'/* Ab Lektion 6 schreibst du hier dein CSS. */\n'},
 L:[
 {t:'Das Grundgerüst', z:'Du kennst den Aufbau jeder HTML-Seite.',
  e:'Jede Webseite hat dasselbe Gerüst. `<!DOCTYPE html>` sagt dem Browser: Hier kommt HTML. Im `<head>` stehen unsichtbare Infos, z. B. der `<title>` – er erscheint im Browser-Tab. Im `<body>` steht alles, was man auf der Seite sieht. Einrückungen sind für den Browser egal, machen den Code aber lesbar.',
  x:'<!DOCTYPE html>\n<html>\n  <head>\n    <title>Meine Website</title>\n  </head>\n  <body>\n    <h1>…</h1>\n  </body>\n</html>',
  a:['Lösche den grauen Kommentar oder schreibe darunter.','Schreibe das Grundgerüst – selbst oder mit dem Baustein.','Gib deiner Seite einen Titel.','Schreibe in den body eine h1 mit deinem Namen oder deinem Thema.'],
  b:[['Grundgerüst','h','<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="utf-8">\n    <title>Meine Website</title>\n  </head>\n  <body>\n    <h1></h1>\n\n  </body>\n</html>\n']],
  k:[['<!DOCTYPE html> steht am Anfang',x=>/<!doctype html>/i.test(x.raw)],['Es gibt head und body',x=>/<head[\s>]/i.test(x.raw)&&/<body[\s>]/i.test(x.raw)],['Die Seite hat einen Titel',x=>(x.d.title||'').trim().length>1],['Im body steht eine h1 mit Text',x=>x.tx('h1').length>1]]},
 {t:'Texte gliedern', z:'Du strukturierst Text mit Überschriften und Hervorhebungen.',
  e:'Es gibt sechs Überschrift-Stufen von `h1` (am wichtigsten) bis `h6`. Pro Seite gibt es nur eine `h1`. Absätze stehen in `p`. `<strong>` macht Wörter fett und wichtig, `<em>` betont sie (kursiv). Alles, was du ab jetzt schreibst, gehört in den body – zwischen `<body>` und `</body>`.',
  x:'<h2>Über mich</h2>\n<p>Ich bin <strong>13 Jahre</strong> alt und spiele <em>sehr gern</em> Handball.</p>',
  a:['Schreibe unter die h1 eine h2 „Über mich“.','Schreibe einen Absatz mit mindestens zwei Sätzen.','Hebe ein Wort mit strong und eins mit em hervor.'],
  b:[['Über mich','h','<h2>Über mich</h2>\n<p></p>\n']],
  k:[['Eine Zwischenüberschrift (h2)',x=>x.n('h2')>=1],['Ein Absatz mit mindestens zwei Sätzen',x=>[...x.d.querySelectorAll('p')].some(p=>(p.textContent.match(/[.!?](\s|$)/g)||[]).length>=2)],['Ein Wort mit strong',x=>x.n('strong')>=1],['Ein Wort mit em',x=>x.n('em')>=1]]},
 {t:'Listen', z:'Du unterscheidest Aufzählungen und nummerierte Listen.',
  e:'`<ul>` ist eine Aufzählung mit Punkten – die Reihenfolge ist egal. `<ol>` (<i>ordered list</i>) nummeriert automatisch – gut für Ranglisten oder Anleitungen. Die Einträge stehen in beiden Fällen in `<li>`.',
  x:'<ol>\n  <li>Platz 1</li>\n  <li>Platz 2</li>\n</ol>',
  a:['Schreibe eine h2 „Meine Hobbys“ und darunter eine ul mit mindestens drei Einträgen.','Schreibe eine h2 „Meine Top 3“ (Filme, Spiele, Lieder …) und darunter eine ol mit drei Einträgen.'],
  b:[['ul','h','<h2>Meine Hobbys</h2>\n<ul>\n  <li></li>\n  <li></li>\n  <li></li>\n</ul>\n'],['ol','h','<h2>Meine Top 3</h2>\n<ol>\n  <li></li>\n  <li></li>\n  <li></li>\n</ol>\n']],
  k:[['Eine ul mit mindestens drei Einträgen',x=>[...x.d.querySelectorAll('ul')].some(u=>u.querySelectorAll('li').length>=3)],['Eine ol mit mindestens drei Einträgen',x=>[...x.d.querySelectorAll('ol')].some(u=>u.querySelectorAll('li').length>=3)],['Kein Eintrag ist leer',x=>x.n('li')>=6&&[...x.d.querySelectorAll('li')].every(l=>l.textContent.trim())]]},
 {t:'Links und Bilder', z:'Du verlinkst Seiten und bindest Bilder ein.',
  e:'Links baust du mit `<a href="…">`. Mit `target="_blank"` öffnet sich der Link in einem neuen Tab. Bilder bindest du mit `<img>` ein. `img` hat keinen schließenden Tag. `src` ist die Bildadresse, `alt` ein Ersatztext – er wird vorgelesen oder erscheint, wenn das Bild nicht lädt. Ein Bild findest du z. B. auf Wikipedia: Rechtsklick aufs Bild → „Bildadresse kopieren“.',
  x:'<a href="https://de.wikipedia.org" target="_blank">Wikipedia</a>\n<img src="https://…/bild.jpg" alt="Ein Handball im Tor">',
  a:['Füge einen Link zu deiner Lieblings-Webseite ein.','Füge ein Bild ein, das zu dir oder deinem Thema passt.','Beschreibe das Bild im alt-Text.'],
  b:[['Link','h','<p><a href="https://" target="_blank">Linktext</a></p>\n'],['Bild','h','<img src="https://" alt="">\n']],
  k:[['Ein Link mit Internetadresse',x=>x.n('a[href^="http"]')>=1&&[...x.d.querySelectorAll('a[href^="http"]')].some(a=>a.getAttribute('href').length>10)],['Ein Bild mit Bildadresse',x=>[...x.d.querySelectorAll('img')].some(i=>(i.getAttribute('src')||'').length>10)],['Das Bild hat einen alt-Text',x=>[...x.d.querySelectorAll('img')].some(i=>(i.getAttribute('alt')||'').trim().length>2)]]},
 {t:'Tabellen', z:'Du ordnest Daten in einer Tabelle an.',
  e:'Eine Tabelle steht in `<table>`. Jede Zeile ist ein `<tr>` (<i>table row</i>). In der Kopfzeile stehen `<th>`-Zellen (<i>table header</i>), in den übrigen Zeilen `<td>`-Zellen (<i>table data</i>). Ohne CSS hat die Tabelle noch keine Linien – das kommt später.',
  x:'<table>\n  <tr><th>Tag</th><th>Termin</th></tr>\n  <tr><td>Montag</td><td>Training</td></tr>\n</table>',
  a:['Schreibe eine h2 „Meine Woche“.','Lege eine Tabelle mit Kopfzeile an (z. B. Tag und Termin).','Fülle mindestens drei weitere Zeilen.'],
  b:[['Tabelle','h','<h2>Meine Woche</h2>\n<table>\n  <tr><th>Tag</th><th>Termin</th></tr>\n  <tr><td>Montag</td><td></td></tr>\n  <tr><td>Dienstag</td><td></td></tr>\n  <tr><td>Mittwoch</td><td></td></tr>\n</table>\n']],
  k:[['Eine Tabelle ist vorhanden',x=>x.n('table')>=1],['Eine Kopfzeile mit mindestens zwei th',x=>x.n('th')>=2],['Mindestens vier Zeilen insgesamt',x=>x.n('tr')>=4]]},
 {t:'CSS: Die erste Regel', z:'Du verstehst Selektor, Eigenschaft und Wert.',
  e:'Ab jetzt gestaltest du deine Seite im Reiter <b>CSS</b>. Eine Regel besteht aus Selektor, geschweiften Klammern und Paaren aus Eigenschaft und Wert. Farben kannst du als Namen (`tomato`) oder als Hex-Code (`#2a9d8f`) angeben. Ein Hex-Code besteht aus Rot-, Grün- und Blauanteil.',
  x:'h1 {\n  color: #1d6b4f;\n}',
  a:['Gib dem body eine Hintergrundfarbe.','Gib h1 und h2 je eine Schriftfarbe.','Gib der Tabelle Linien: `td, th { border: 1px solid gray; }`'],
  b:[['Farben','c','body {\n  background-color: #f4f1ea;\n}\nh1 {\n  color: #1d6b4f;\n}\nh2 {\n  color: #2a7f9e;\n}\n'],['Tabellenlinien','c','table {\n  border-collapse: collapse;\n}\ntd, th {\n  border: 1px solid gray;\n  padding: 6px 10px;\n}\n']],
  k:[['body hat eine Hintergrundfarbe',x=>x.R(/(^|,\s*)body\b/,'background-color')],['h1 hat eine Schriftfarbe',x=>x.R(/\bh1\b/,'color')],['h2 hat eine Schriftfarbe',x=>x.R(/\bh2\b/,'color')],['Tabellenzellen haben einen Rahmen',x=>x.R(/\b(td|th)\b/,'border-top-style',/solid|dashed|dotted|double/)]]},
 {t:'Schrift und Text', z:'Du gestaltest Schrift und Lesbarkeit.',
  e:'`font-family` wählt die Schriftart, `font-size` die Größe, `line-height` den Zeilenabstand (z. B. `1.5` = anderthalbfach). `text-align: center;` zentriert Text. Gut lesbar ist eine Seite mit 16–18px Schrift und genug Zeilenabstand.',
  x:'body {\n  font-family: Georgia, serif;\n  line-height: 1.6;\n}',
  a:['Lege für den body eine Schriftart und einen Zeilenabstand fest.','Gib den Absätzen eine Schriftgröße.','Zentriere die h1.'],
  b:[['Schrift','c','body {\n  font-family: Verdana, sans-serif;\n  line-height: 1.6;\n}\np {\n  font-size: 17px;\n}\nh1 {\n  text-align: center;\n}\n']],
  k:[['body hat eine Schriftart',x=>x.R(/(^|,\s*)body\b/,'font-family')],['body hat einen Zeilenabstand',x=>x.R(/(^|,\s*)body\b/,'line-height')],['Absätze haben eine Schriftgröße',x=>x.R(/(^|[\s,>])p($|[\s,:.])/,'font-size')],['h1 ist zentriert',x=>x.R(/\bh1\b/,'text-align',/center/)]]},
 {t:'Klassen', z:'Du gestaltest mehrere Elemente gleichzeitig über eine Klasse.',
  e:'Mit `<section>` teilst du deine Seite in Bereiche ein. Gib jedem Bereich `class="bereich"`. Im CSS gilt eine Regel für `.bereich` dann für alle Elemente mit dieser Klasse – du musst sie nur einmal schreiben.',
  x:'<section class="bereich">\n  <h2>Über mich</h2>\n  <p>…</p>\n</section>',
  a:['Umschließe mindestens zwei Teile deiner Seite (z. B. „Über mich“ und „Meine Hobbys“) mit `<section class="bereich">` … `</section>`.','Gib .bereich im CSS eine Hintergrundfarbe.'],
  b:[['section','h','<section class="bereich">\n\n</section>\n'],['.bereich','c','.bereich {\n  background-color: white;\n}\n']],
  k:[['Mindestens zwei Elemente mit class="bereich"',x=>x.n('.bereich')>=2],['.bereich hat eine Hintergrundfarbe',x=>x.R(/\.bereich\b/,'background-color')]]},
 {t:'Das Box-Modell', z:'Du steuerst Abstände und Rahmen.',
  e:'Jedes Element ist eine Box mit vier Schichten: innen der Inhalt, darum `padding` (Innenabstand), dann `border` (Rahmen), außen `margin` (Außenabstand zu anderen Boxen). `border` braucht drei Angaben: Dicke, Art, Farbe – z. B. `2px solid teal`.',
  x:'.bereich {\n  padding: 20px;\n  border: 2px solid teal;\n  border-radius: 12px;\n  margin-bottom: 20px;\n}',
  a:['Gib .bereich einen Innenabstand.','Gib .bereich einen Rahmen und runde die Ecken ab.','Sorge mit margin-bottom für Abstand zwischen den Bereichen.'],
  b:[['Box','c','.bereich {\n  padding: 20px;\n  border: 2px solid teal;\n  border-radius: 12px;\n  margin-bottom: 20px;\n}\n']],
  k:[['.bereich hat padding',x=>x.R(/\.bereich\b/,'padding-top')],['.bereich hat einen Rahmen',x=>x.R(/\.bereich\b/,'border-top-style',/solid|dashed|dotted|double/)],['.bereich hat abgerundete Ecken',x=>x.R(/\.bereich\b/,'border-top-left-radius')],['.bereich hat einen Abstand nach unten',x=>x.R(/\.bereich\b/,'margin-bottom')]]},
 {t:'Navigation mit Flexbox', z:'Du baust ein Menü, das zu den Bereichen springt.',
  e:'Mit dem Attribut `id` bekommt ein Element einen eindeutigen Namen, z. B. `<section class="bereich" id="hobbys">`. Ein Link mit `href="#hobbys"` springt genau dorthin. Das Menü steht in `<nav>`. Normal stehen Links untereinander oder kleben aneinander. Mit `display: flex;` ordnest du sie in einer Reihe an, `gap` sorgt für Abstand.',
  x:'<nav>\n  <a href="#ueber">Über mich</a>\n  <a href="#hobbys">Hobbys</a>\n</nav>',
  a:['Gib deinen Bereichen ids, z. B. ueber, hobbys, woche.','Baue direkt unter der h1 ein nav mit mindestens drei Links zu diesen ids.','Ordne die Links im CSS mit display: flex und gap an.'],
  b:[['nav','h','<nav>\n  <a href="#ueber">Über mich</a>\n  <a href="#hobbys">Hobbys</a>\n  <a href="#woche">Meine Woche</a>\n</nav>\n'],['nav-CSS','c','nav {\n  display: flex;\n  gap: 16px;\n  justify-content: center;\n  margin-bottom: 20px;\n}\n']],
  k:[['Ein nav mit mindestens drei Links',x=>x.n('nav a')>=3],['Mindestens drei Links springen zu einer vorhandenen id',x=>x.anc()>=3],['nav nutzt Flexbox',x=>x.R(/\bnav\b/,'display',/flex/)],['nav hat einen Abstand (gap)',x=>x.R(/\bnav\b/,'column-gap',/[1-9]/)]]},
 {t:'Effekte', z:'Du machst deine Seite lebendig.',
  e:'`:hover` gilt, solange die Maus über einem Element ist. Mit `transition` passiert die Änderung weich statt sprunghaft. `box-shadow` wirft einen Schatten: Versatz nach rechts, nach unten, Unschärfe, Farbe.',
  x:'nav a {\n  transition: 0.3s;\n}\nnav a:hover {\n  background-color: gold;\n}',
  a:['Lass die Menü-Links beim Darüberfahren die Farbe oder den Hintergrund wechseln.','Mache den Wechsel weich mit transition.','Gib .bereich einen Schatten.'],
  b:[['Hover','c','nav a {\n  padding: 6px 12px;\n  border-radius: 8px;\n  transition: 0.3s;\n}\nnav a:hover {\n  background-color: gold;\n}\n'],['Schatten','c','.bereich {\n  box-shadow: 0 4px 12px rgba(0,0,0,0.15);\n}\n']],
  k:[['Eine :hover-Regel für die Menü-Links',x=>x.rules.some(r=>/\ba\b[^,]*:hover|nav[^,]*:hover/.test(r.s)&&r.st.length>0)],['Eine transition mit Dauer',x=>x.R(/./,'transition-duration',/[1-9]/)],['.bereich hat einen Schatten',x=>x.R(/\.bereich\b/,'box-shadow',/\d/)]]},
 {t:'Fürs Handy', z:'Deine Seite sieht auf großen und kleinen Bildschirmen gut aus.',
  e:'Auf breiten Bildschirmen werden Zeilen schnell zu lang. `max-width` mit `margin: 0 auto;` hält den Inhalt schmal und mittig. `img { max-width: 100%; }` verhindert, dass Bilder zu breit werden. Mit einer <b>Media Query</b> gelten Regeln nur bis zu einer bestimmten Bildschirmbreite – z. B. das Menü am Handy untereinander.',
  x:'@media (max-width: 600px) {\n  nav {\n    flex-direction: column;\n  }\n}',
  a:['Begrenze den body auf z. B. 800px und zentriere ihn.','Sorge dafür, dass Bilder nie breiter als der Bildschirm sind.','Schreibe eine Media Query, die am Handy etwas ändert. Teste: Mach das Browserfenster schmal.'],
  b:[['Breite','c','body {\n  max-width: 800px;\n  margin: 0 auto;\n  padding: 16px;\n}\nimg {\n  max-width: 100%;\n}\n'],['Media Query','c','@media (max-width: 600px) {\n  nav {\n    flex-direction: column;\n  }\n}\n']],
  k:[['body hat eine maximale Breite',x=>x.R(/(^|,\s*)(body|main)\b/,'max-width')],['Bilder sind höchstens 100 % breit',x=>x.R(/\bimg\b/,'max-width',/100%/)],['Eine Media Query mit mindestens einer Regel',x=>x.rules.some(r=>r.m&&r.st.length>0)]]},
 {t:'Abschlussprojekt', z:'Du stellst deine eigene Website fertig und präsentierst sie.',
  e:'Jetzt zeigst du alles, was du kannst. Deine Website soll ein Thema haben, gut lesbar sein und auf dem Handy funktionieren. Plane zuerst: Welche Bereiche braucht deine Seite? Danach baust du, testest und verbesserst. Zum Schluss stellst du deine Seite in zwei Minuten vor.',
  a:['Ergänze oder baue um, bis alle Punkte der Checkliste erfüllt sind.','Lies deine Texte noch einmal auf Fehler durch.','Speichere deine Seite über „Seite speichern“.','Bereite eine kurze Vorstellung vor: Was zeigt deine Seite? Worauf bist du stolz?'],
  k:[['Mindestens drei Bereiche (class="bereich")',x=>x.n('.bereich')>=3],['Menü mit mindestens drei funktionierenden Sprunglinks',x=>x.anc()>=3],['Mindestens ein Bild mit alt-Text',x=>[...x.d.querySelectorAll('img')].some(i=>(i.getAttribute('alt')||'').trim().length>2)],['Mindestens eine Liste oder Tabelle',x=>x.n('ul li, ol li, table')>=1],['Eigene Farben und Schrift',x=>x.R(/(^|,\s*)body\b/,'background-color')&&x.R(/(^|,\s*)body\b/,'font-family')],['Ein Hover-Effekt',x=>x.rules.some(r=>/:hover/.test(r.s)&&r.st.length>0)],['Funktioniert am Handy (Media Query)',x=>x.rules.some(r=>r.m&&r.st.length>0)],['Viel eigener Text (mind. 80 Wörter)',x=>(x.d.body.textContent.trim().split(/\s+/).length)>=80]]}
 ]}
};

const FARBEN=[['Weiß','#ffffff'],['Hellgrau','#f2f2f2'],['Grau','#808080'],['Dunkelgrau','#333333'],['Schwarz','#000000'],['Rot','#e63946'],['Dunkelrot','#9d0208'],['Rosa','#ffafcc'],['Orange','#f4a261'],['Gelb','#ffd166'],['Beige','#f5ebe0'],['Braun','#8d5524'],['Hellgrün','#a7c957'],['Grün','#2e7d32'],['Türkis','#2a9d8f'],['Hellblau','#8ecae6'],['Blau','#1d4ed8'],['Dunkelblau','#023047'],['Lila','#7b2cbf'],['Flieder','#cdb4db']];
const CSSAB={crash:4,full:5};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const fmt=s=>s.split('`').map((p,i)=>i%2?'<code>'+esc(p)+'</code>':p).join('');
const KEY='codewerkstatt1';
const fresh=()=>({course:'crash',idx:{crash:0,full:0},code:{crash:{...C.crash.start},full:{...C.full.start}},done:{crash:[],full:[]}});
let S=fresh();
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&r.code)S=Object.assign(fresh(),r)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

const eH=$('#eH'),eS=$('#eS'),pv=$('#pv');
let tab='h';

function ctx(h,c){
  const d=new DOMParser().parseFromString(h,'text/html');const rules=[];
  const walk=(list,m)=>{for(const r of list){if(r.selectorText!==undefined&&r.style){rules.push({s:r.selectorText,st:r.style,m})}else if(r.cssRules){walk(r.cssRules,m||(typeof CSSMediaRule!=='undefined'&&r instanceof CSSMediaRule))}}};
  try{const sh=new CSSStyleSheet();sh.replaceSync(c);walk(sh.cssRules,false)}catch(e){
    try{const doc=document.implementation.createHTMLDocument('');const st=doc.createElement('style');st.textContent=c;doc.head.appendChild(st);walk(st.sheet.cssRules,false)}catch(e2){}}
  return{d,raw:h,rules,
    n:s=>{try{return d.querySelectorAll(s).length}catch(e){return 0}},
    tx:s=>{const el=d.querySelector(s);return el?el.textContent.trim():''},
    R:(sel,prop,val)=>rules.some(r=>{if(!sel.test(r.s))return false;const v=r.st.getPropertyValue(prop).trim();return v&&(!val||val.test(v))}),
    anc:()=>[...d.querySelectorAll('nav a[href^="#"]')].filter(a=>{const id=a.getAttribute('href').slice(1);return id&&d.getElementById(id)}).length};
}

function docOf(h,c){
  const st='<style>\n'+c+'\n</style>';
  if(/<\/head>/i.test(h))return h.replace(/<\/head>/i,st+'\n</head>');
  if(/<html[\s>]/i.test(h))return h.replace(/<html[^>]*>/i,m=>m+'\n'+st);
  return '<!DOCTYPE html>\n<html lang="de">\n<meta charset="utf-8">\n<title>Meine Website</title>\n'+st+'\n<body>\n'+h+'\n</body>\n</html>';
}

const cur=()=>C[S.course];
const L=()=>cur().L[S.idx[S.course]];

function renderTask(){
  const co=cur(),i=S.idx[S.course],l=L();
  $('#sel').innerHTML=co.L.map((x,j)=>`<option value="${j}"${j===i?' selected':''}>${S.done[S.course].includes(j)?'✓ ':''}${co.unit} ${j+1}: ${esc(x.t)}</option>`).join('');
  $('#prev').disabled=i===0;$('#next').disabled=i===co.L.length-1;
  $('#task').innerHTML=`<p class="kick">${co.unit} ${i+1} von ${co.L.length}</p><h2>${esc(l.t)}</h2><p class="ziel"><b>Ziel:</b> ${esc(l.z)}</p>`+
   `<p>${fmt(l.e)}</p>`+(l.x?`<pre>${esc(l.x)}</pre>`:'')+
   `<h3>Deine Aufgabe</h3><ol>${l.a.map(a=>`<li>${fmt(a)}</li>`).join('')}</ol>`+
   (l.b?`<h3>Bausteine</h3><div class="bst">${l.b.map((b,j)=>`<button data-b="${j}">+ ${esc(b[0])}<span>${b[1]==='h'?'HTML':'CSS'}</span></button>`).join('')}</div>`:'')+
   (i>=CSSAB[S.course]?`<h3>Farbcodes</h3><p style="font-size:15px">Ein Farbcode beginnt mit <code>#</code>, danach folgen drei Paare für <b>Rot</b>, <b>Grün</b> und <b>Blau</b> – von <code>00</code> (gar nicht) bis <code>ff</code> (voll). <code>#ff0000</code> ist also reines Rot. Tippe eine Farbe an, um ihren Code in dein CSS einzufügen.</p><div class="farben">${FARBEN.map(f=>`<button data-f="${f[1]}"><i style="background:${f[1]}"></i><span>${f[0]}<code>${f[1]}</code></span></button>`).join('')}</div>`:'')+
   `<h3>Checkliste</h3><ul class="chk" id="chk">${l.k.map(k=>`<li>${esc(k[0])}</li>`).join('')}</ul>`+
   (l.bo?`<p class="bonus">${fmt(l.bo)}</p>`:'')+
   `<div class="done" id="done"><b>Geschafft!</b><span id="doneT"></span><br><button id="goNext">Weiter</button></div>`;
  $('#task').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{setTab('c');const t=eS;t.setRangeText(b.dataset.f,t.selectionStart,t.selectionEnd,'end');t.focus();changed();if(innerWidth<=1100)showPane('pC')});
  $('#task').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>insert(l.b[+b.dataset.b]));
  const gn=$('#goNext');gn.onclick=()=>go(1);
  const last=i===co.L.length-1;gn.hidden=last;$('#doneT').textContent=last?' Du hast den ganzen '+co.name+' abgeschlossen. Speichere deine Seite!':' Alle Punkte erfüllt.';
  check();
}

function renderTop(){
  $('#bCrash').setAttribute('aria-pressed',S.course==='crash');$('#bFull').setAttribute('aria-pressed',S.course==='full');
  const n=cur().L.length,dn=S.done[S.course].length;
  $('#progT').textContent=dn+' von '+n;$('#progB').style.width=(dn/n*100)+'%';
}

function loadCode(){eH.value=S.code[S.course].h;eS.value=S.code[S.course].c;render()}

let tm;
function render(){pv.srcdoc=docOf(eH.value,eS.value)}
function check(){
  const x=ctx(eH.value,eS.value),l=L();let all=true;
  const lis=document.querySelectorAll('#chk li');
  l.k.forEach((k,j)=>{let ok=false;try{ok=!!k[1](x)}catch(e){}lis[j]&&lis[j].classList.toggle('ok',ok);if(!ok)all=false});
  $('#done').classList.toggle('on',all);
  const i=S.idx[S.course],D=S.done[S.course];
  if(all&&!D.includes(i)){D.push(i);save();renderTop();const o=$('#sel').options[i];if(o)o.textContent='✓ '+o.textContent}
}
function changed(){S.code[S.course]={h:eH.value,c:eS.value};save();clearTimeout(tm);tm=setTimeout(()=>{render();check()},300)}
eH.addEventListener('input',changed);eS.addEventListener('input',changed);
[eH,eS].forEach(t=>t.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();t.setRangeText('  ',t.selectionStart,t.selectionEnd,'end');changed()}}));

function setTab(t){tab=t;$('#tH').setAttribute('aria-selected',t==='h');$('#tS').setAttribute('aria-selected',t==='c');eH.hidden=t!=='h';eS.hidden=t!=='c'}
$('#tH').onclick=()=>setTab('h');$('#tS').onclick=()=>setTab('c');

function insert(b){
  setTab(b[1]);const t=b[1]==='h'?eH:eS;
  if(b[1]==='h'){const k=t.value.search(/<\/body>/i);if(k>=0&&(t.selectionStart>k||t.selectionStart===0)){t.setSelectionRange(k,k)}}
  let s=b[2];const pre=t.value.slice(0,t.selectionStart);
  if(pre&&!pre.endsWith('\n'))s='\n'+s;
  t.setRangeText(s,t.selectionStart,t.selectionEnd,'end');t.focus();changed();
  if(innerWidth<=1100)showPane('pC');
}

function go(d){const n=cur().L.length;S.idx[S.course]=Math.max(0,Math.min(n-1,S.idx[S.course]+d));save();renderTask();$('#pA').scrollTop=0;if(innerWidth<=1100)showPane('pA')}
$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
$('#sel').onchange=e=>{S.idx[S.course]=+e.target.value;save();renderTask()};

function setCourse(c){S.course=c;save();renderTop();loadCode();renderTask()}
$('#bCrash').onclick=()=>setCourse('crash');$('#bFull').onclick=()=>setCourse('full');

function showPane(id){document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id===id));document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===id))}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>showPane(b.dataset.p));

const open=id=>{const m=$(id);m.classList.add('on');m.scrollTop=0;const bx=m.querySelector('.box');bx.tabIndex=-1;bx.focus({preventScroll:true})};
const closeAll=()=>document.querySelectorAll('.modal').forEach(m=>m.classList.remove('on'));
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeAll);
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeAll()}));
addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#bTeach').onclick=()=>open('#mTeach');
$('#bReset').onclick=()=>open('#mReset');
$('#rCourse').onclick=()=>{S.code[S.course]={...C[S.course].start};S.done[S.course]=[];S.idx[S.course]=0;save();closeAll();renderTop();loadCode();renderTask()};
$('#rAll').onclick=()=>{try{localStorage.removeItem(KEY);localStorage.removeItem('codewerkstatt-galerie')}catch(e){}S=fresh();closeAll();setTab('h');renderTop();loadCode();renderTask()};

$('#bOpen').onclick=()=>$('#fOpen').click();
$('#fOpen').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  let t='';try{t=await f.text()}catch(err){return}
  const d=new DOMParser().parseFromString(t,'text/html');
  const css=[...d.querySelectorAll('style')].map(x=>x.textContent.replace(/^\n|\n$/g,'')).join('\n');
  let h;
  if(/<title>Meine Website<\/title>\s*<style>/i.test(t)&&!/<head[\s>]/i.test(t)){d.querySelectorAll('style').forEach(x=>x.remove());h=d.body.innerHTML.replace(/^\n+|\n+$/g,'')+'\n'}
  else{h=t.replace(/<style[^>]*>[\s\S]*?<\/style>\s*/gi,'')}
  eH.value=h;eS.value=css?css+'\n':'';changed();render();check();setTab('h');
  if(innerWidth<=1100)showPane('pV');
};
$('#bSave').onclick=()=>{
  const full=docOf(eH.value,eS.value);$('#sOut').value=full;
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([full],{type:'text/html'}));a.download='meine-website.html';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}catch(e){}
  open('#mSave');
};
$('#sCopy').onclick=async()=>{const t=$('#sOut');try{await navigator.clipboard.writeText(t.value);$('#sCopy').textContent='Kopiert ✓'}catch(e){t.select();try{document.execCommand('copy');$('#sCopy').textContent='Kopiert ✓'}catch(e2){$('#sCopy').textContent='Bitte markieren und kopieren'}}setTimeout(()=>$('#sCopy').textContent='Code kopieren',2000)};

/* Vollbild */
const voll=$('#voll');
$('#bVoll').onclick=()=>{$('#vFrame').srcdoc=docOf(eH.value,eS.value);voll.classList.add('on');$('#vZu').focus();try{voll.requestFullscreen&&voll.requestFullscreen().catch(()=>{})}catch(e){}};
const vollZu=()=>{voll.classList.remove('on');try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}};
$('#vZu').onclick=vollZu;
addEventListener('keydown',e=>{if(e.key==='Escape'&&voll.classList.contains('on'))vollZu()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)voll.classList.remove('on')});

/* Klassen-Galerie */
const API=document.body.dataset.api||(/^https?:$/.test(location.protocol)&&/\/informatik\//.test(location.pathname)?new URL('galerie-api.php',location.href).href:'');
const PKEY='codewerkstatt-galerie';
const pubGet=()=>{try{return (JSON.parse(localStorage.getItem(PKEY))||{})[S.course]||null}catch(e){return null}};
const pubSet=v=>{try{const a=JSON.parse(localStorage.getItem(PKEY))||{};if(v)a[S.course]=v;else delete a[S.course];localStorage.setItem(PKEY,JSON.stringify(a))}catch(e){}};
if(API)$('#bPub').hidden=false;
function pubZeigen(){
  const p=pubGet();$('#pFehler').textContent='';
  $('#pForm').hidden=!!p;$('#pOk').hidden=!p;
  if(p){$('#pOkT').textContent='Deine Seite ist in der Galerie „'+p.galerie+'“ als '+p.name+' veröffentlicht. Hast du etwas geändert? Dann tippe auf „Jetzt aktualisieren“.';$('#pLink').textContent=p.link}
  else{try{const any=Object.values(JSON.parse(localStorage.getItem(PKEY)||'{}'))[0];if(any){$('#pCode').value=any.code;$('#pName').value=any.name}}catch(e){}}
  open('#mPub');
}
async function senden(code,name,alt){
  $('#pFehler').textContent='';const b=alt?$('#pUpd'):$('#pSend');const t=b.textContent;b.textContent='Wird gesendet …';b.disabled=true;
  try{
    const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({a:'senden',code,name,html:docOf(eH.value,eS.value),id:alt?alt.id:'',schluessel:alt?alt.schluessel:''})});
    const d=await r.json();
    if(!d.ok){if(alt){pubSet(null);pubZeigen()}$('#pFehler').textContent=d.fehler||'Das hat nicht geklappt.';return}
    pubSet({code,name,id:d.id,schluessel:d.schluessel,galerie:d.galerie,link:d.link});pubZeigen();
    $('#pOkT').textContent=(alt?'Aktualisiert! ':'Geschafft! ')+'Deine Seite ist jetzt in der Galerie „'+d.galerie+'“.';
  }catch(e){$('#pFehler').textContent='Keine Verbindung. Ist der Laptop mit dem Internet verbunden?';if(alt){$('#pForm').hidden=false;$('#pOk').hidden=true}}
  finally{b.textContent=t;b.disabled=false}
}
$('#bPub').onclick=pubZeigen;
$('#pSend').onclick=()=>{const c=$('#pCode').value.replace(/[^a-z0-9]/gi,'').toUpperCase(),n=$('#pName').value.trim();if(c.length<4){$('#pFehler').textContent='Bitte den Galerie-Code eingeben.';return}if(n.length<2){$('#pFehler').textContent='Bitte deinen Vornamen oder dein Kürzel eingeben.';return}senden(c,n,null)};
$('#pUpd').onclick=()=>{const p=pubGet();if(p)senden(p.code,p.name,p)};
$('#pNeu').onclick=()=>{pubSet(null);pubZeigen()};
$('#pAuf').onclick=()=>{const p=pubGet();if(p){const a=document.createElement('a');a.href=p.link;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}};

renderTop();loadCode();renderTask();
}
</script>
</body>
</html>
