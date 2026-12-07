<?php $LT_GAST_BEREICH = ["code-werkstatt", "informatik"]; require __DIR__ . "/gast-zugang.php";
/* ============================================================
   Leuchtturm – Informatik (eigene Rubrik, wird erweitert)
   Code-Werkstatt (HTML & CSS, Kl. 6–9): Werkzeug liegt in
   informatik/code-werkstatt.html – eine einzelne Datei, läuft offline
   auf den Schülerlaptops und ist ohne Login per Link/QR erreichbar.
   Neue Module: einfach im Array $MODULE unten ergänzen.
   ============================================================ */
$basis = (!empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off" ? "https" : "http") . "://" . ($_SERVER["HTTP_HOST"] ?? "") . rtrim(str_replace("\\", "/", dirname($_SERVER["SCRIPT_NAME"] ?? "/")), "/");
$werkstattLink = $basis . "/informatik/code-werkstatt.html";

// Weitere Informatik-Angebote [Link, Symbol, Titel, Text, Klasse]
$MODULE = [
    ["tafel-informatik.php", "fa-microchip", "Sicher & schlau am Computer", "Doppelstunde ohne Geräte: Passwörter, Echt oder Fake?, Binärcode, Roboter programmieren, Quiz – Team A gegen Team B", "Kl. 7"],
];

$KURS = [
    ["Das Grundgerüst", "DOCTYPE, head, title, body"],
    ["Texte gliedern", "h1–h6, p, strong, em"],
    ["Listen", "ul, ol, li"],
    ["Links und Bilder", "a href, img src und alt"],
    ["Tabellen", "table, tr, th, td"],
    ["CSS: Die erste Regel", "Selektor, Eigenschaft, Wert, Farben"],
    ["Schrift und Text", "font-family, font-size, line-height, text-align"],
    ["Klassen", "section, class, .klasse im CSS"],
    ["Das Box-Modell", "padding, border, border-radius, margin"],
    ["Navigation mit Flexbox", "id, Sprunglinks, nav, display: flex, gap"],
    ["Effekte", ":hover, transition, box-shadow"],
    ["Fürs Handy", "max-width, Bilder anpassen, Media Query"],
    ["Abschlussprojekt", "eigene Website fertigstellen und vorstellen (2–3 Stunden)"],
];
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Informatik · Leuchtturm</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<link rel="stylesheet" href="marke/mewe.css">
<style>
:root{--dunkel:#2f4a1f;--gruen:#557428;--salbei:#b3c69a;--hell:#edf2e3;--creme:#f7f4ec;--honig:#d9a23f;--ink:#1f2b19;--leise:#5d6b55;--linie:#dfe5d4;--code:#13241b}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--creme);color:var(--ink);font:17px/1.55 Nunito,system-ui,sans-serif;overflow-x:clip}
a{color:var(--gruen)}
.knopf{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:10px 18px;border-radius:12px;border:2px solid var(--gruen);background:#fff;color:var(--dunkel);font:800 16px Nunito,sans-serif;text-decoration:none;cursor:pointer}
.knopf.voll{background:var(--gruen);color:#fff}
.knopf:focus-visible{outline:3px solid var(--honig);outline-offset:2px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>

<style>
.leiste{display:flex;align-items:center;gap:14px;padding:12px max(4vw,14px);background:#fff;border-bottom:1px solid var(--linie);position:sticky;top:0;z-index:5}
.leiste .zurueck{text-decoration:none;font-weight:800;color:var(--leise);white-space:nowrap;min-height:44px;display:inline-flex;align-items:center;gap:6px}
.leiste b{font-size:17px}
.wrap{max-width:1180px;margin:0 auto;padding:0 max(4vw,14px)}
.kopf-gross{padding:30px 0 10px}
.kopf-gross h1{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:clamp(34px,5vw,50px);line-height:1.05;margin:0 0 6px;color:var(--dunkel)}
.kopf-gross p{margin:0;color:var(--leise);max-width:62ch}
</style>
<nav class="leiste"><a class="zurueck" href="index.php"><i class="fa-solid fa-arrow-left"></i> Leuchtturm</a><b>Informatik</b></nav>
<div class="wrap kopf-gross">
  <h1>Informatik</h1>
  <p>Unterricht rund um Computer und Internet für die Klassen 5–9 – mit Geräten und ohne.</p>
</div>

<style>
.held{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(18px,3vw,40px);align-items:center;background:var(--dunkel);color:#fff;border-radius:22px;padding:clamp(20px,3.5vw,40px);margin-top:18px}
.held .eti{display:inline-block;background:var(--honig);color:#2a1d00;font-weight:900;font-size:14px;border-radius:99px;padding:3px 12px}
.held h2{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:clamp(30px,4vw,44px);line-height:1.05;margin:10px 0 8px}
.held p{color:#d9e6cc;margin:0 0 18px}
.held .knoepfe{display:flex;flex-wrap:wrap;gap:10px}
.held .knopf{border-color:#fff}
.held .knopf.voll{background:var(--honig);border-color:var(--honig);color:#2a1d00}
.held .knopf.hell{background:transparent;color:#fff}
.bild{background:var(--code);border-radius:16px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.3)}
.bild svg{display:block;width:100%;height:auto}
@media (max-width:820px){.held{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="wrap" id="code-werkstatt">
  <div class="held">
    <div>
      <span class="eti">HTML &amp; CSS · Kl. 6–9</span>
      <h2>Code-Werkstatt</h2>
      <p>Die Schüler bauen ihre eigene Webseite: links der Auftrag, in der Mitte der Code, rechts sofort das Ergebnis. Checklisten haken sich von selbst ab, gelbe Bausteine helfen beim Einstieg. Läuft im Browser, auch ohne Internet.</p>
      <div class="knoepfe">
        <a class="knopf voll" href="informatik/code-werkstatt.html" target="_blank" rel="noopener"><i class="fa-solid fa-play"></i> Werkstatt öffnen</a>
        <a class="knopf hell" href="informatik/code-werkstatt.html" download="code-werkstatt.html"><i class="fa-solid fa-download"></i> Datei für Schülerlaptops</a>
        <button class="knopf hell" id="linkAuf" type="button"><i class="fa-solid fa-qrcode"></i> Link &amp; QR für Schüler</button>
      </div>
    </div>
    <div class="bild" aria-hidden="true">
      <svg viewBox="0 0 480 300">
        <rect width="480" height="34" fill="#0a1a12"/><circle cx="20" cy="17" r="5" fill="#d9a23f"/><circle cx="38" cy="17" r="5" fill="#557428"/><circle cx="56" cy="17" r="5" fill="#3b4d40"/>
        <rect x="0" y="34" width="240" height="266" fill="#13241b"/>
        <g font-family="JetBrains Mono,monospace" font-size="13">
          <text x="18" y="66" fill="#8fb5a1">&lt;h1&gt;<tspan fill="#fff">Mein Verein</tspan>&lt;/h1&gt;</text>
          <text x="18" y="90" fill="#8fb5a1">&lt;div class="karte"&gt;</text>
          <text x="34" y="114" fill="#8fb5a1">&lt;h2&gt;<tspan fill="#fff">3 Fakten</tspan>&lt;/h2&gt;</text>
          <text x="34" y="138" fill="#8fb5a1">&lt;ul&gt;…&lt;/ul&gt;</text>
          <text x="18" y="162" fill="#8fb5a1">&lt;/div&gt;</text>
          <text x="18" y="198" fill="#d9a23f">.karte<tspan fill="#fff"> {</tspan></text>
          <text x="34" y="222" fill="#b3c69a">padding<tspan fill="#fff">: 16px;</tspan></text>
          <text x="34" y="246" fill="#b3c69a">border-radius<tspan fill="#fff">: 12px;</tspan></text>
          <text x="18" y="270" fill="#fff">}</text>
        </g>
        <rect x="240" y="34" width="240" height="266" fill="#f2f6ee"/>
        <text x="262" y="78" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#2f4a1f">Mein Verein</text>
        <rect x="262" y="98" width="196" height="132" rx="12" fill="#fff" stroke="#dfe5d4"/>
        <text x="280" y="128" font-family="Nunito,sans-serif" font-size="16" font-weight="800" fill="#557428">3 Fakten</text>
        <g fill="#9aa894"><circle cx="286" cy="152" r="3"/><circle cx="286" cy="176" r="3"/><circle cx="286" cy="200" r="3"/></g>
        <g fill="#cfd8c4"><rect x="296" y="148" width="120" height="8" rx="4"/><rect x="296" y="172" width="92" height="8" rx="4"/><rect x="296" y="196" width="134" height="8" rx="4"/></g>
        <rect x="262" y="246" width="96" height="30" rx="8" fill="#d9a23f"/><text x="276" y="266" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#2a1d00">✓ Geschafft</text>
      </svg>
    </div>
  </div>
</section>

<style>
.zwei{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:18px;align-items:start}
.karte{background:#fff;border:1px solid var(--linie);border-radius:18px;padding:20px 22px}
.karte h3{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:26px;line-height:1.1;margin:0 0 4px;color:var(--dunkel)}
.karte .zeit{color:var(--gruen);font-weight:900;margin:0 0 10px}
.karte p{margin:0 0 10px}
table{width:100%;border-collapse:collapse;font-size:16px}
td,th{text-align:left;padding:8px 6px;border-bottom:1px solid var(--linie);vertical-align:top}
th{font-size:14px;color:var(--leise)}
td.z{white-space:nowrap;font-weight:900;color:var(--gruen);width:1%}
td code{font-family:"JetBrains Mono",monospace;font-size:14px;color:var(--leise)}
@media (max-width:820px){.zwei{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="wrap zwei">
  <div class="karte">
    <h3>Crashkurs</h3>
    <p class="zeit">Doppelstunde · 90 Min. · 8 Missionen · gut für Vertretung</p>
    <p>Jeder baut eine Seite zu einem selbst gewählten Thema – vom ersten Tag bis zu Farben, Kästen und Maus-Effekt.</p>
    <table>
      <tr><td class="z">0–10</td><td>Einstieg: „Woraus besteht eine Webseite?“ Mission 1 gemeinsam lesen, Aufbau erklären (Auftrag – Code – Vorschau).</td></tr>
      <tr><td class="z">10–40</td><td>Missionen 1–4 (HTML): Text, Gliederung, Liste, Link</td></tr>
      <tr><td class="z">40–45</td><td>Zwischenstopp: „Was ist ein Tag? Was ist ein Attribut?“</td></tr>
      <tr><td class="z">45–75</td><td>Missionen 5–8 (CSS): Farben, Schrift, Kästen, Feinschliff</td></tr>
      <tr><td class="z">75–90</td><td>Galerie-Rundgang an den Laptops, Abschlussfrage: „Was ist der Unterschied zwischen HTML und CSS?“</td></tr>
    </table>
  </div>
  <div class="karte">
    <h3>Vollständiger Kurs</h3>
    <p class="zeit">13 Lektionen · ca. 15 Unterrichtsstunden</p>
    <p>Alle Lektionen bauen an einer persönlichen Website weiter. Das Abschlussprojekt mit seiner Checkliste eignet sich als Leistungsnachweis.</p>
    <table>
      <?php foreach ($KURS as $i => [$t, $inh]): ?>
      <tr><td class="z"><?= $i + 1 ?></td><td><b><?= htmlspecialchars($t) ?></b><br><code><?= htmlspecialchars($inh) ?></code></td></tr>
      <?php endforeach; ?>
    </table>
  </div>
</section>

<style>
.wege{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:18px}
.weg i.fa-solid{font-size:26px;color:var(--gruen);margin-bottom:8px}
.weg h4{margin:0 0 4px;font-size:19px}
.weg p{margin:0;color:var(--leise);font-size:16px}
h2.abschnitt{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:30px;color:var(--dunkel);margin:36px 0 0}
@media (max-width:820px){.wege{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="wrap">
  <h2 class="abschnitt">So kommt die Werkstatt zu den Schülern</h2>
  <div class="wege">
    <div class="karte weg"><i class="fa-solid fa-laptop"></i><h4>Datei auf die Laptops</h4><p>„Datei für Schülerlaptops“ laden, per USB-Stick oder Netzlaufwerk auf jeden Laptop kopieren, per Doppelklick öffnen. Läuft ohne Internet.</p></div>
    <div class="karte weg"><i class="fa-solid fa-link"></i><h4>Link oder QR-Code</h4><p>Mit Internet öffnen die Schüler die Werkstatt direkt – ohne Leuchtturm-Login. Am iPad einfach den QR-Code scannen.</p></div>
    <div class="karte weg"><i class="fa-solid fa-rotate-left"></i><h4>Geteilte Geräte</h4><p>Der Fortschritt bleibt im Browser des Geräts. Am Stundenende „Neu starten → Alles löschen“, dann startet die nächste Klasse leer.</p></div>
  </div>
</section>

<style>
.modul{display:flex;gap:16px;align-items:flex-start;text-decoration:none;color:inherit;margin-top:18px}
.modul:hover{border-color:var(--gruen)}
.modul>i{flex:none;width:52px;height:52px;border-radius:14px;background:var(--hell);color:var(--gruen);display:grid;place-items:center;font-size:24px}
.modul b{font-size:19px}
.modul small{display:block;color:var(--leise);font-size:16px}
.modul .kl{background:var(--hell);color:var(--dunkel);border-radius:99px;padding:1px 10px;font-size:14px;font-weight:900;margin-left:6px}
.fuss{height:60px}
</style>
<section class="wrap">
  <h2 class="abschnitt">Weitere Informatik-Stunden</h2>
  <?php foreach ($MODULE as [$href, $ic, $t, $txt, $kl]): ?>
  <a class="karte modul" href="<?= htmlspecialchars($href) ?>"><i class="fa-solid <?= $ic ?>"></i><span><b><?= htmlspecialchars($t) ?></b><span class="kl"><?= htmlspecialchars($kl) ?></span><small><?= htmlspecialchars($txt) ?></small></span></a>
  <?php endforeach; ?>
</section>
<div class="fuss"></div>

<style>
.modal{position:fixed;inset:0;background:rgba(20,30,15,.55);display:none;align-items:center;justify-content:center;padding:16px;z-index:20}
.modal.an{display:flex}
.modal .karte{max-width:440px;width:100%;text-align:center}
#qr{display:flex;justify-content:center;margin:14px auto;background:#fff;padding:12px;border-radius:12px;width:fit-content}
#qr img,#qr canvas{width:min(240px,60vw)!important;height:auto!important}
.url{font-family:"JetBrains Mono",monospace;font-size:14px;background:var(--hell);border-radius:8px;padding:8px 10px;overflow-wrap:anywhere;margin:0 0 12px}
.modal .knoepfe{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
</style>
<div class="modal" id="linkBox" role="dialog" aria-modal="true" aria-labelledby="lbT">
  <div class="karte">
    <h3 id="lbT">Link für Schüler</h3>
    <p>Scannen oder abtippen – kein Login nötig.</p>
    <div id="qr"></div>
    <p class="url" id="url"><?= htmlspecialchars($werkstattLink) ?></p>
    <div class="knoepfe"><button class="knopf" id="kopier" type="button"><i class="fa-regular fa-copy"></i> Link kopieren</button><button class="knopf voll" id="zu" type="button">Schließen</button></div>
  </div>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<script>
{
const box=document.getElementById("linkBox"), link=<?= json_encode($werkstattLink, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?>;
let qrFertig=false;
document.getElementById("linkAuf").onclick=()=>{
  box.classList.add("an");
  if(!qrFertig&&window.QRCode){new QRCode(document.getElementById("qr"),{text:link,width:480,height:480,correctLevel:QRCode.CorrectLevel.M});qrFertig=true}
  document.getElementById("zu").focus();
};
const zu=()=>box.classList.remove("an");
document.getElementById("zu").onclick=zu;
box.addEventListener("click",e=>{if(e.target===box)zu()});
addEventListener("keydown",e=>{if(e.key==="Escape")zu()});
document.getElementById("kopier").onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(link);b.innerHTML='<i class="fa-solid fa-check"></i> Kopiert'}catch(err){b.textContent="Bitte Link markieren"}};
}
</script>
</body>
</html>
