<?php $LT_GAST_BEREICH = ["code-werkstatt", "informatik"]; require __DIR__ . "/gast-zugang.php";
/* ============================================================
   Leuchtturm – Code-Werkstatt: Handouts für zu Hause (je genau 1 A4-Seite)
   1 Zu Hause weiterbauen · 2 HTML-Spickzettel · 3 CSS-Spickzettel · 4 Beispielseite
   ============================================================ */
$schema = (!empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off") ? "https" : "http";
$werkstattLink = $schema . "://" . ($_SERVER["HTTP_HOST"] ?? "") . rtrim(str_replace("\\", "/", dirname($_SERVER["SCRIPT_NAME"] ?? "/")), "/") . "/informatik/code-werkstatt.html";
$h = fn($s) => htmlspecialchars($s, ENT_QUOTES);
$FARBEN = [["Weiß","#ffffff"],["Hellgrau","#f2f2f2"],["Grau","#808080"],["Dunkelgrau","#333333"],["Schwarz","#000000"],["Rot","#e63946"],["Dunkelrot","#9d0208"],["Rosa","#ffafcc"],["Orange","#f4a261"],["Gelb","#ffd166"],["Beige","#f5ebe0"],["Braun","#8d5524"],["Hellgrün","#a7c957"],["Grün","#2e7d32"],["Türkis","#2a9d8f"],["Hellblau","#8ecae6"],["Blau","#1d4ed8"],["Dunkelblau","#023047"],["Lila","#7b2cbf"],["Flieder","#cdb4db"]];
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Handouts · Code-Werkstatt</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<link rel="stylesheet" href="marke/mewe.css">
<style>
:root{--dunkel:#2f4a1f;--gruen:#557428;--hell:#edf2e3;--creme:#f7f4ec;--honig:#d9a23f;--ink:#1d2618;--leise:#5d6b55;--linie:#d9e0cf;--code:#16261c}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--creme);color:var(--ink);font:16px/1.5 Nunito,system-ui,sans-serif}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
.steuer{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid var(--linie);padding:10px max(3vw,12px);display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
.steuer a.zurueck{text-decoration:none;font-weight:800;color:var(--leise);min-height:44px;display:inline-flex;align-items:center;gap:6px}
.steuer b{font-size:17px;margin-right:auto}
.steuer label{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:15px;min-height:40px;cursor:pointer}
.steuer input{width:20px;height:20px;accent-color:var(--gruen)}
.steuer button{min-height:44px;border:0;border-radius:12px;background:var(--gruen);color:#fff;font:800 16px Nunito,sans-serif;padding:8px 18px;cursor:pointer}
.stapel{padding:20px 10px 60px;display:flex;flex-direction:column;align-items:center;gap:22px}
.rahmen{zoom:var(--z,1)}
.aus{opacity:.35}

/* ---------- A4-Seite ---------- */
.seite{width:210mm;height:297mm;background:#fff;box-shadow:0 6px 24px rgba(30,40,20,.16);padding:13mm 15mm 11mm;display:flex;flex-direction:column;overflow:hidden;font-size:10.5pt;line-height:1.42;color:var(--ink)}
.seite header{border-bottom:2.5pt solid var(--dunkel);padding-bottom:3mm;margin-bottom:4mm;display:flex;align-items:flex-end;gap:6mm}
.seite header .kick{font-size:8.5pt;font-weight:900;color:var(--gruen);letter-spacing:.02em}
.seite header h1{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:23pt;line-height:1.05;margin:1mm 0 0;color:var(--dunkel)}
.seite header .nr{margin-left:auto;font-family:Fraunces,Georgia,serif;font-size:30pt;color:var(--hell);-webkit-text-stroke:.6pt var(--gruen);line-height:1}
.seite .inhalt{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:3.4mm;min-height:0}
.seite footer{border-top:.6pt solid var(--linie);margin-top:3mm;padding-top:2mm;font-size:8pt;color:var(--leise);display:flex;justify-content:space-between}
.seite h2{font-size:12.5pt;margin:0 0 1.5mm;color:var(--dunkel);font-weight:900}
.seite p{margin:0}
.lead{font-size:11.5pt}
.kasten{border:.8pt solid var(--linie);border-radius:3mm;padding:3.2mm 4mm}
.kasten.gruen{background:var(--hell);border-color:var(--hell)}
.kasten.warn{border-left:3pt solid var(--honig);border-radius:0 3mm 3mm 0}
.seite ol,.seite ul{margin:0;padding-left:5mm}
.seite li{margin:0 0 .8mm}
.seite code{font-family:"JetBrains Mono",monospace;font-size:8.8pt;background:#f1f4ec;border-radius:1mm;padding:0 1mm}
.seite pre{font-family:"JetBrains Mono",monospace;font-size:8.6pt;line-height:1.45;background:var(--code);color:#e4f1e8;border-radius:2.5mm;padding:3mm 3.5mm;margin:0;white-space:pre;overflow:hidden;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.seite pre .t{color:#9fc7a9}.seite pre .k{color:#f0c05a}.seite pre .v{color:#c9e3a6}.seite pre .m{color:#7f9a88;font-style:italic}
.zwei{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.tab{width:100%;border-collapse:collapse;font-size:9.6pt}
.tab th{text-align:left;font-size:8.3pt;color:var(--leise);font-weight:900;border-bottom:1pt solid var(--dunkel);padding:1mm 1.5mm}
.tab td{border-bottom:.5pt solid var(--linie);padding:1mm 1.5mm;vertical-align:top}
.tab.eng td{white-space:nowrap}
.tab td:first-child{white-space:nowrap}
.tab td code{white-space:nowrap}
.schritt{display:grid;grid-template-columns:7mm 1fr;gap:1mm 2mm;align-items:start}
.schritt b.n{width:6mm;height:6mm;border-radius:50%;background:var(--gruen);color:#fff;display:grid;place-items:center;font-size:9pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.qrz{display:grid;grid-template-columns:30mm 1fr;gap:5mm;align-items:center}
.qr{width:30mm;height:30mm}
.qr img,.qr canvas{width:30mm!important;height:30mm!important;display:block}
.url{font-family:"JetBrains Mono",monospace;font-size:8.6pt;overflow-wrap:anywhere;color:var(--dunkel);font-weight:600}
.farbraster{display:grid;grid-template-columns:repeat(5,1fr);gap:1.6mm}
.farbraster div{display:flex;align-items:center;gap:1.6mm;font-size:8.3pt;line-height:1.15}
.farbraster i{flex:none;width:6mm;height:6mm;border-radius:1.2mm;border:.5pt solid rgba(0,0,0,.25);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.farbraster code{display:block;background:none;padding:0;font-size:7.6pt;color:var(--leise)}
.anatomie{display:flex;justify-content:center;gap:0;font-family:"JetBrains Mono",monospace;font-size:12pt;margin:1mm 0 0}
.anatomie span{display:flex;flex-direction:column;align-items:center;padding:0 .4mm}
.anatomie span b{font-weight:600;border-bottom:1.6pt solid var(--honig);padding:0 .6mm 1mm}
.anatomie span small{font-family:Nunito,sans-serif;font-size:7.8pt;color:var(--leise);margin-top:1mm;white-space:nowrap}
.vorschau{border:.8pt solid var(--linie);border-radius:2.5mm;overflow:hidden;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.vorschau .leiste{background:#e8ece4;height:5mm;display:flex;align-items:center;gap:1.2mm;padding:0 2.5mm}
.vorschau .leiste i{width:1.8mm;height:1.8mm;border-radius:50%;background:#b9c2b2}
.vorschau .sv{background:#f5ebe0;padding:3.5mm 5mm;font-family:Verdana,sans-serif;font-size:8.2pt;line-height:1.4}
.vorschau .sv h3{color:#2e7d32;font-size:13pt;margin:0 0 1.5mm;font-family:Georgia,serif}
.vorschau .sv h4{font-size:10pt;margin:2mm 0 1mm;font-family:Georgia,serif}
.vorschau .sv p{margin:0 0 1.2mm;font-size:9pt}
.vorschau .sv .karte{background:#fff;border-radius:3mm;padding:2.5mm 4mm;margin:2mm 0}
.vorschau .sv ul{margin:0;padding-left:4mm}
.vorschau .sv a{color:#1a0dab}
.klein{font-size:9pt;color:var(--leise)}
.ideen{display:grid;grid-template-columns:repeat(2,1fr);gap:1mm 5mm}

@media print{
  @page{size:A4;margin:0}
  body{background:#fff}
  .steuer{display:none}
  .stapel{padding:0;gap:0;display:block}
  .rahmen{zoom:1!important}
  .rahmen.aus{display:none}
  .seite{box-shadow:none;break-after:page;page-break-after:always}
}
</style>
</head>
<body>
<div class="steuer">
  <a class="zurueck" href="informatik.php#handouts"><i class="fa-solid fa-arrow-left"></i> Informatik</a>
  <b>Handouts für zu Hause</b>
  <label><input type="checkbox" data-h="1" checked> 1 Zu Hause</label>
  <label><input type="checkbox" data-h="2" checked> 2 HTML</label>
  <label><input type="checkbox" data-h="3" checked> 3 CSS</label>
  <label><input type="checkbox" data-h="4" checked> 4 Beispiel</label>
  <button type="button" id="druck"><i class="fa-solid fa-print"></i> Drucken</button>
</div>

<div class="stapel">

<!-- ========== 1 Zu Hause weiterbauen ========== -->
<div class="rahmen" data-h="1"><section class="seite">
  <header><div><div class="kick">Code-Werkstatt · HTML &amp; CSS</div><h1>Deine Webseite zu Hause weiterbauen</h1></div><span class="nr">1</span></header>
  <div class="inhalt">
    <p class="lead">Deine Seite aus der Schule kannst du zu Hause weiterbauen – auf zwei Wegen.</p>

    <div class="kasten gruen">
      <h2>Weg 1: Mit der Code-Werkstatt (Internet nötig)</h2>
      <div class="qrz">
        <div class="qr" id="qr"></div>
        <div>
          <p>QR-Code scannen oder diese Adresse in den Browser eingeben:</p>
          <p class="url"><?= $h($werkstattLink) ?></p>
          <p class="klein" style="margin-top:1mm">Auf jedem Gerät mit Browser, ohne Anmeldung.</p>
        </div>
      </div>
      <div class="schritt" style="margin-top:2.5mm">
        <b class="n">1</b><p><b>In der Schule:</b> Tippe in der Werkstatt auf <b>Speichern</b>. Deine Seite liegt dann als Datei im Download-Ordner.</p>
        <b class="n">2</b><p><b>Datei mitnehmen:</b> auf einen USB-Stick ziehen oder per E-Mail an dich selbst schicken.</p>
        <b class="n">3</b><p><b>Zu Hause:</b> Werkstatt öffnen, auf <b>Öffnen</b> tippen und deine Datei auswählen. Jetzt kannst du weiterbauen.</p>
        <b class="n">4</b><p>Zum Schluss wieder <b>Speichern</b> – sonst ist deine Arbeit beim nächsten Mal weg.</p>
      </div>
    </div>

    <div class="kasten">
      <h2>Weg 2: Ganz ohne Werkstatt – nur mit dem Computer</h2>
      <div class="zwei" style="grid-template-columns:1fr 70mm">
        <div class="schritt">
          <b class="n">1</b><p>Einen Texteditor öffnen: Windows → <b>Editor</b>, Mac → <b>TextEdit</b>, dort <i>Format → In reinen Text umwandeln</i>.</p>
          <b class="n">2</b><p>Das Grundgerüst rechts abtippen. CSS kommt in den <code>style</code>-Teil, Inhalte in den <code>body</code>.</p>
          <b class="n">3</b><p>Speichern unter dem Namen <code>meine-seite.html</code> (Codierung: UTF-8).</p>
          <b class="n">4</b><p>Doppelklick auf die Datei – der Browser zeigt deine Seite.</p>
          <b class="n">5</b><p>Im Editor ändern, speichern, im Browser neu laden (Taste <b>F5</b>).</p>
        </div>
<pre><span class="t">&lt;!DOCTYPE html&gt;</span>
<span class="t">&lt;html&gt;</span>
<span class="t">&lt;head&gt;</span>
  <span class="t">&lt;meta</span> <span class="k">charset</span>=<span class="v">"utf-8"</span><span class="t">&gt;</span>
  <span class="t">&lt;title&gt;</span>Meine Seite<span class="t">&lt;/title&gt;</span>
  <span class="t">&lt;style&gt;</span>
    <span class="k">body</span> {
      background-color: <span class="v">#f2f2f2</span>;
    }
  <span class="t">&lt;/style&gt;</span>
<span class="t">&lt;/head&gt;</span>
<span class="t">&lt;body&gt;</span>
  <span class="t">&lt;h1&gt;</span>Hallo!<span class="t">&lt;/h1&gt;</span>
<span class="t">&lt;/body&gt;</span>
<span class="t">&lt;/html&gt;</span></pre>
      </div>
    </div>

    <div class="zwei">
      <div class="kasten warn">
        <h2>Wenn etwas nicht klappt</h2>
        <ul>
          <li><b>Alles ist plötzlich fett oder groß?</b> Ein Tag wurde nicht geschlossen.</li>
          <li><b>Umlaute sehen komisch aus?</b> <code>&lt;meta charset="utf-8"&gt;</code> fehlt.</li>
          <li><b>Änderung nicht zu sehen?</b> Erst speichern, dann neu laden.</li>
        </ul>
      </div>
      <div class="kasten">
        <h2>Ideen für zu Hause</h2>
        <ul>
          <li>Seite über dein Hobby oder deinen Verein</li>
          <li>Dein Lieblingsrezept mit Zutatenliste</li>
          <li>Steckbrief deines Haustiers</li>
          <li>Rangliste deiner Lieblingsspiele oder -filme</li>
        </ul>
      </div>
    </div>
  </div>
  <footer><span>Code-Werkstatt · Handout 1 von 4</span><span>Zu Hause weiterbauen</span></footer>
</section></div>

<!-- ========== 2 HTML-Spickzettel ========== -->
<div class="rahmen" data-h="2"><section class="seite">
  <header><div><div class="kick">Code-Werkstatt · HTML &amp; CSS</div><h1>HTML-Spickzettel</h1></div><span class="nr">2</span></header>
  <div class="inhalt">
    <p class="lead">HTML legt fest, <b>was</b> auf einer Webseite steht. Fast jedes Element hat einen öffnenden und einen schließenden Tag.</p>
    <div class="anatomie">
      <span><b>&lt;a</b><small>öffnender Tag</small></span>
      <span><b>href="https://…"</b><small>Attribut mit Wert</small></span>
      <span><b>&gt;Mehr lesen</b><small>Inhalt</small></span>
      <span><b>&lt;/a&gt;</b><small>schließender Tag</small></span>
    </div>
    <table class="tab">
      <tr><th>Tag</th><th>Bedeutung</th><th>Beispiel</th></tr>
      <tr><td><code>&lt;h1&gt;</code> … <code>&lt;h6&gt;</code></td><td>Überschriften, h1 ist die wichtigste (nur einmal pro Seite)</td><td><code>&lt;h2&gt;Meine Hobbys&lt;/h2&gt;</code></td></tr>
      <tr><td><code>&lt;p&gt;</code></td><td>Absatz</td><td><code>&lt;p&gt;Ich spiele Handball.&lt;/p&gt;</code></td></tr>
      <tr><td><code>&lt;strong&gt;</code> <code>&lt;em&gt;</code></td><td>wichtig (fett) · betont (kursiv)</td><td><code>&lt;strong&gt;immer&lt;/strong&gt;</code></td></tr>
      <tr><td><code>&lt;br&gt;</code></td><td>Zeilenumbruch – ohne schließenden Tag</td><td><code>Zeile 1&lt;br&gt;Zeile 2</code></td></tr>
      <tr><td><code>&lt;ul&gt;</code> <code>&lt;ol&gt;</code></td><td>Aufzählung · nummerierte Liste</td><td><code>&lt;ul&gt;&lt;li&gt;…&lt;/li&gt;&lt;/ul&gt;</code></td></tr>
      <tr><td><code>&lt;li&gt;</code></td><td>ein Eintrag in einer Liste</td><td><code>&lt;li&gt;Fußball&lt;/li&gt;</code></td></tr>
      <tr><td><code>&lt;a href&gt;</code></td><td>Link; <code>target="_blank"</code> öffnet einen neuen Tab</td><td><code>&lt;a href="https://…"&gt;Text&lt;/a&gt;</code></td></tr>
      <tr><td><code>&lt;img&gt;</code></td><td>Bild mit Adresse (src) und Ersatztext (alt) – ohne schließenden Tag</td><td><code>&lt;img src="…" alt="Ein Hund"&gt;</code></td></tr>
      <tr><td><code>&lt;table&gt;</code></td><td>Tabelle mit Zeilen <code>tr</code>, Kopfzellen <code>th</code> und Zellen <code>td</code></td><td><code>&lt;tr&gt;&lt;td&gt;Mo&lt;/td&gt;&lt;/tr&gt;</code></td></tr>
      <tr><td><code>&lt;div&gt;</code></td><td>Block, der mehrere Elemente zusammenfasst</td><td><code>&lt;div class="karte"&gt;…&lt;/div&gt;</code></td></tr>
      <tr><td><code>&lt;section&gt;</code> <code>&lt;nav&gt;</code></td><td>Bereich der Seite · Menü mit Links</td><td><code>&lt;nav&gt;&lt;a href="#hobbys"&gt;…</code></td></tr>
      <tr><td><code>class</code> <code>id</code></td><td>Name für das CSS: class darf mehrfach vorkommen, id nur einmal</td><td><code>&lt;section id="hobbys"&gt;</code></td></tr>
      <tr><td><code>&lt;!-- --&gt;</code></td><td>Kommentar – der Browser zeigt ihn nicht an</td><td><code>&lt;!-- Menü --&gt;</code></td></tr>
    </table>
    <div class="zwei">
      <div>
        <h2>Das Grundgerüst</h2>
<pre><span class="t">&lt;!DOCTYPE html&gt;</span>
<span class="t">&lt;html&gt;</span>
  <span class="t">&lt;head&gt;</span>
    <span class="m">&lt;!-- unsichtbar: Infos --&gt;</span>
    <span class="t">&lt;meta</span> <span class="k">charset</span>=<span class="v">"utf-8"</span><span class="t">&gt;</span>
    <span class="t">&lt;title&gt;</span>Titel im Tab<span class="t">&lt;/title&gt;</span>
  <span class="t">&lt;/head&gt;</span>
  <span class="t">&lt;body&gt;</span>
    <span class="m">&lt;!-- sichtbar: Inhalt --&gt;</span>
  <span class="t">&lt;/body&gt;</span>
<span class="t">&lt;/html&gt;</span></pre>
      </div>
      <div class="kasten warn">
        <h2>Typische Fehler</h2>
        <ul>
          <li><b>Tag nicht geschlossen:</b> <code>&lt;h1&gt;Titel</code> – es fehlt <code>&lt;/h1&gt;</code>.</li>
          <li><b>Falsch verschachtelt:</b> was zuletzt geöffnet wurde, wird zuerst geschlossen: <code>&lt;p&gt;&lt;strong&gt;…&lt;/strong&gt;&lt;/p&gt;</code></li>
          <li><b>Anführungszeichen vergessen:</b> <code>href="…"</code> braucht beide.</li>
          <li><b>Schrägstrich vergessen:</b> <code>&lt;/p&gt;</code>, nicht <code>&lt;p&gt;</code>.</li>
          <li><b>Einrücken</b> macht den Code lesbar – dem Browser ist es egal.</li>
        </ul>
      </div>
    </div>
  </div>
  <footer><span>Code-Werkstatt · Handout 2 von 4</span><span>HTML</span></footer>
</section></div>

<!-- ========== 3 CSS-Spickzettel ========== -->
<div class="rahmen" data-h="3"><section class="seite">
  <header><div><div class="kick">Code-Werkstatt · HTML &amp; CSS</div><h1>CSS-Spickzettel</h1></div><span class="nr">3</span></header>
  <div class="inhalt">
    <p class="lead">CSS legt fest, <b>wie</b> deine Seite aussieht. Jede Regel sagt: Welches Element? Was soll sich ändern?</p>
    <div class="anatomie">
      <span><b>h1</b><small>Selektor</small></span>
      <span><b>{ color</b><small>Eigenschaft</small></span>
      <span><b>: #2e7d32</b><small>Wert</small></span>
      <span><b>; }</b><small>Semikolon, Klammer zu</small></span>
    </div>
    <div class="zwei" style="grid-template-columns:52mm 1fr;align-items:start">
      <table class="tab">
        <tr><th>Selektor</th><th>meint …</th></tr>
        <tr><td><code>p</code></td><td>alle Absätze</td></tr>
        <tr><td><code>.karte</code></td><td>class="karte"</td></tr>
        <tr><td><code>#hobbys</code></td><td>id="hobbys"</td></tr>
        <tr><td><code>nav a</code></td><td>Links im Menü</td></tr>
        <tr><td><code>a:hover</code></td><td>Link unter der Maus</td></tr>
        <tr><td><code>h1, h2</code></td><td>h1 und h2</td></tr>
      </table>
      <table class="tab eng">
        <tr><th>Eigenschaft</th><th>Beispiel</th><th>macht …</th></tr>
        <tr><td><code>color</code></td><td><code>color: #1d4ed8;</code></td><td>Schriftfarbe</td></tr>
        <tr><td><code>background-color</code></td><td><code>background-color: #f2f2f2;</code></td><td>Hintergrund</td></tr>
        <tr><td><code>font-family</code></td><td><code>font-family: Verdana, sans-serif;</code></td><td>Schriftart</td></tr>
        <tr><td><code>font-size</code></td><td><code>font-size: 18px;</code></td><td>Schriftgröße</td></tr>
        <tr><td><code>text-align</code></td><td><code>text-align: center;</code></td><td>Ausrichtung</td></tr>
        <tr><td><code>padding</code></td><td><code>padding: 16px;</code></td><td>Innenabstand</td></tr>
        <tr><td><code>margin</code></td><td><code>margin: 0 auto;</code></td><td>mittig setzen</td></tr>
        <tr><td><code>border</code></td><td><code>border: 2px solid gray;</code></td><td>Rahmen</td></tr>
        <tr><td><code>border-radius</code></td><td><code>border-radius: 12px;</code></td><td>runde Ecken</td></tr>
        <tr><td><code>box-shadow</code></td><td><code>box-shadow: 0 4px 12px gray;</code></td><td>Schatten</td></tr>
        <tr><td><code>max-width</code></td><td><code>max-width: 700px;</code></td><td>max. Breite</td></tr>
        <tr><td><code>display: flex</code></td><td><code>display: flex; gap: 16px;</code></td><td>nebeneinander</td></tr>
        <tr><td><code>transition</code></td><td><code>transition: 0.3s;</code></td><td>weich wechseln</td></tr>
      </table>
    </div>
    <div class="kasten gruen">
      <h2>Farbcodes</h2>
      <p class="klein" style="margin-bottom:2mm;color:var(--ink)">Ein Farbcode beginnt mit <code>#</code>, danach folgen drei Paare für Rot, Grün und Blau – von <code>00</code> (gar nicht) bis <code>ff</code> (voll). <code>#ff0000</code> ist reines Rot.</p>
      <div class="farbraster">
        <?php foreach ($FARBEN as [$n, $c]): ?><div><i style="background:<?= $c ?>"></i><span><?= $n ?><code><?= $c ?></code></span></div><?php endforeach; ?>
      </div>
    </div>
    <div class="zwei">
      <div>
        <h2>Fürs Handy: Media Query</h2>
<pre><span class="m">/* gilt nur bis 600px Breite */</span>
<span class="k">@media</span> (max-width: <span class="v">600px</span>) {
  <span class="k">nav</span> {
    flex-direction: <span class="v">column</span>;
  }
}</pre>
      </div>
      <div class="kasten warn">
        <h2>Typische Fehler</h2>
        <ul>
          <li><b>Semikolon vergessen</b> – dann wirkt die nächste Zeile nicht.</li>
          <li><b>Punkt vergessen:</b> Klassen immer mit <code>.</code>, also <code>.karte</code></li>
          <li><b>Doppelpunkt statt Gleichheitszeichen:</b> <code>color: red;</code></li>
        </ul>
      </div>
    </div>
  </div>
  <footer><span>Code-Werkstatt · Handout 3 von 4</span><span>CSS</span></footer>
</section></div>

<!-- ========== 4 Beispielseite ========== -->
<div class="rahmen" data-h="4"><section class="seite">
  <header><div><div class="kick">Code-Werkstatt · HTML &amp; CSS</div><h1>Eine fertige Seite zum Nachbauen</h1></div><span class="nr">4</span></header>
  <div class="inhalt">
    <p class="lead">So sieht eine Seite nach dem Crashkurs aus. Tippe sie ab und ersetze dann Thema, Texte und Farben durch deine eigenen.</p>
    <div class="zwei" style="grid-template-columns:1.12fr 1fr">
      <div>
        <h2>HTML</h2>
<pre><span class="t">&lt;h1&gt;</span>Mein Verein: SV Grün-Weiß<span class="t">&lt;/h1&gt;</span>
<span class="t">&lt;p&gt;</span>Ich spiele seit drei Jahren
Handball. Training ist dienstags
und freitags.<span class="t">&lt;/p&gt;</span>

<span class="t">&lt;h2&gt;</span>Warum ich das mag<span class="t">&lt;/h2&gt;</span>
<span class="t">&lt;p&gt;</span>Im Team hält man
<span class="t">&lt;strong&gt;</span>zusammen<span class="t">&lt;/strong&gt;</span>.<span class="t">&lt;/p&gt;</span>

<span class="t">&lt;div</span> <span class="k">class</span>=<span class="v">"karte"</span><span class="t">&gt;</span>
  <span class="t">&lt;h2&gt;</span>3 Fakten<span class="t">&lt;/h2&gt;</span>
  <span class="t">&lt;ul&gt;</span>
    <span class="t">&lt;li&gt;</span>Ein Spiel dauert
    2 × 30 Minuten.<span class="t">&lt;/li&gt;</span>
    <span class="t">&lt;li&gt;</span>Pro Team stehen 7 Spieler
    auf dem Feld.<span class="t">&lt;/li&gt;</span>
    <span class="t">&lt;li&gt;</span>Das Feld ist 40 m lang
    und 20 m breit.<span class="t">&lt;/li&gt;</span>
  <span class="t">&lt;/ul&gt;</span>
<span class="t">&lt;/div&gt;</span>

<span class="t">&lt;p&gt;&lt;a</span> <span class="k">href</span>=<span class="v">"https://de.wikipedia.org</span>
<span class="v">/wiki/Handball"</span><span class="t">&gt;</span>Mehr über
Handball<span class="t">&lt;/a&gt;&lt;/p&gt;</span></pre>
      </div>
      <div style="display:flex;flex-direction:column;gap:3mm">
        <div>
          <h2>CSS</h2>
<pre><span class="k">body</span> {
  background-color: <span class="v">#f5ebe0</span>;
  font-family: <span class="v">Verdana, sans-serif</span>;
  max-width: <span class="v">700px</span>;
  margin: <span class="v">0 auto</span>;
}
<span class="k">h1</span> {
  color: <span class="v">#2e7d32</span>;
}
<span class="k">p</span> {
  font-size: <span class="v">18px</span>;
}
<span class="k">.karte</span> {
  background-color: <span class="v">#ffffff</span>;
  padding: <span class="v">16px</span>;
  border-radius: <span class="v">12px</span>;
}
<span class="k">a:hover</span> {
  color: <span class="v">#e63946</span>;
}</pre>
        </div>
        <div>
          <h2>So sieht es aus</h2>
          <div class="vorschau"><div class="leiste"><i></i><i></i><i></i></div><div class="sv">
            <h3>Mein Verein: SV Grün-Weiß</h3>
            <p>Ich spiele seit drei Jahren Handball. Training ist dienstags und freitags.</p>
            <h4>Warum ich das mag</h4>
            <p>Im Team hält man <b>zusammen</b>.</p>
            <div class="karte"><h4 style="margin-top:0">3 Fakten</h4><ul><li>Ein Spiel dauert 2 × 30 Minuten.</li><li>Pro Team stehen 7 Spieler auf dem Feld.</li><li>Das Feld ist 40 m lang und 20 m breit.</li></ul></div>
            <p style="margin:0"><a>Mehr über Handball</a></p>
          </div></div>
        </div>
      </div>
    </div>
    <div class="kasten gruen">
      <h2>Mach sie zu deiner Seite</h2>
      <div class="ideen">
        <p>☐ eigenes Thema und eigene Texte</p>
        <p>☐ andere Farben aus Handout 3</p>
        <p>☐ eine zweite Karte, z. B. „Meine Termine“</p>
        <p>☐ ein Bild mit <code>&lt;img&gt;</code> und alt-Text</p>
        <p>☐ Schatten für die Karte mit <code>box-shadow</code></p>
        <p>☐ eine Liste mit <code>&lt;ol&gt;</code> statt <code>&lt;ul&gt;</code></p>
      </div>
    </div>
  </div>
  <footer><span>Code-Werkstatt · Handout 4 von 4</span><span>Beispielseite</span></footer>
</section></div>

</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<script>
{
const link=<?= json_encode($werkstattLink, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?>;
try{if(window.QRCode)new QRCode(document.getElementById("qr"),{text:link,width:300,height:300,correctLevel:QRCode.CorrectLevel.M})}catch(e){}
const rahmen=[...document.querySelectorAll(".rahmen")];
const passen=()=>{const z=Math.min(1,(document.documentElement.clientWidth-20)/794);rahmen.forEach(r=>r.style.setProperty("--z",z))};
addEventListener("resize",passen);passen();
document.querySelectorAll(".steuer input[data-h]").forEach(c=>c.onchange=()=>{document.querySelector('.rahmen[data-h="'+c.dataset.h+'"]').classList.toggle("aus",!c.checked)});
document.getElementById("druck").onclick=()=>window.print();
}
</script>
</body>
</html>
