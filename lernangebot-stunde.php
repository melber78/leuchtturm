<?php $LT_GAST_BEREICH = isset($_GET["std"]) ? "lernangebot-neu" : "lernangebot"; require __DIR__ . "/gast-zugang.php"; ?>
<!DOCTYPE html>
<html lang="de">
<head>
<!--
  Leuchtturm – Lernangebot: Übungsstunde an der Tafel
  Eine volle Stunde zu EINEM Lernziel, alles an der Tafel:
  Wiederholen → Verstehen (Ella erklärt) → Üben in 3 Runden (leicht, mittel, knifflig)
  → Ella-Duell → Abschluss. Aufgaben werden jedes Mal neu erzeugt (la-deutsch.js),
  getrennt für Klasse 1, 2, 3, 4 – in gemischten Klassen zwei Aufgaben nebeneinander.
-->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="manifest" href="manifest.php">
<meta name="theme-color" content="#2f4a1f">
<link rel="icon" type="image/png" href="app-icon-192.png">
<title>Übungsstunde · Lernangebot · Leuchtturm</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&family=Andika:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<script src="marke/stimme.js"></script>
<script src="la-deutsch.js?v=<?= @filemtime(__DIR__ . "/la-deutsch.js") ?>"></script>
<script src="la-stunden.js?v=<?= @filemtime(__DIR__ . "/la-stunden.js") ?>"></script>
<style>
@font-face{ font-family:"Playwrite DE Grund"; font-style:normal; font-weight:400; font-display:block; src:url("schriften/playwrite-de-grund-400.woff2") format("woff2"); }
:root{ --grund:#eef2e8; --karte:#ffffff; --tinte:#23312a; --leise:#6c7a70; --gruen:#2f6a3b; --gruen2:#4f8f4c; --honig:#e2a93b; --rot:#c65a4a; --linie:#d5dfcc; --schrift:"Playwrite DE Grund","Andika",sans-serif; }
*{ box-sizing:border-box; }
html,body{ margin:0; min-height:100%; }
body{ font-family:"Nunito",system-ui,sans-serif; color:var(--tinte); background:var(--grund); -webkit-tap-highlight-color:transparent; }
button{ font:inherit; color:inherit; cursor:pointer; }
.k{ font-family:var(--schrift); }

/* Kopf */
.kopf{ display:flex; align-items:center; gap:10px; padding:10px 16px; padding-top:max(10px, env(safe-area-inset-top)); }
.kopf h1{ margin:0; font-size:clamp(1.1rem,2.4vw,1.5rem); font-weight:900; flex:1; line-height:1.1; }
.kopf h1 small{ display:block; font-size:.78rem; font-weight:800; color:var(--leise); }
.mini{ border:2px solid var(--linie); background:#fff; border-radius:12px; padding:7px 11px; font-weight:800; font-size:.9rem; display:inline-flex; gap:6px; align-items:center; text-decoration:none; color:var(--tinte); }
.mini.an{ border-color:var(--gruen); color:var(--gruen); }
:fullscreen .nur-normal{ display:none !important; }

/* Phasen-Leiste */
.phasen{ display:flex; gap:6px; padding:0 16px 10px; overflow-x:auto; scrollbar-width:none; }
.phase{ flex:none; display:flex; align-items:center; gap:6px; padding:6px 12px; border-radius:99px; background:#fff; border:2px solid var(--linie); font-weight:800; font-size:.85rem; color:var(--leise); }
.phase.an{ background:var(--gruen); color:#fff; border-color:var(--gruen); }
.phase.war{ color:var(--gruen); border-color:#b9d0b0; }
.phase i{ font-style:normal; }

/* Fläche */
.flaeche{ max-width:1300px; margin:0 auto; padding:0 16px 30px; }
.sternglas{ flex:none; margin-left:auto; align-self:center; font:900 1rem "Nunito",sans-serif; background:#fff6d6; color:#7a5300; border-radius:99px; padding:5px 12px; box-shadow:0 2px 0 #e7cf86; }
.sternglas.neu{ animation:stern .6s ease; } .sternglas.blitz{ margin-left:6px; background:#e9f1ff; color:#24518a; box-shadow:0 2px 0 #b5c9ea; }
@keyframes stern{ 0%{ transform:scale(1); } 40%{ transform:scale(1.5) rotate(-8deg); } 100%{ transform:scale(1); } }
.ampel-hinweis{ display:inline-block; margin-top:6px; font-size:.9em; background:#fff; border:2px dashed var(--linie); border-radius:10px; padding:4px 10px; }
.ergebnis-reihe{ display:flex; gap:14px; flex-wrap:wrap; justify-content:center; }
.ergebnis{ background:#fff; border:3px solid #f0d27a; border-radius:18px; padding:10px 18px; display:flex; flex-direction:column; align-items:center; font-size:1.6rem; }
.ergebnis b{ font:900 2.2rem "Nunito",sans-serif; } .ergebnis span{ font-size:.9rem; font-weight:800; color:var(--leise); }
.a4 .ab-aufg h2{ display:flex; align-items:flex-start; gap:3mm; }
.a4 .ab-text{ flex:1; }
.a4 .ab-ampel{ display:inline-flex; gap:1.2mm; flex:none; margin-top:1mm; }
.a4 .ab-ampel i{ width:5mm; height:5mm; border-radius:50%; border:.5mm solid #888; }
.a4 .ab-ampel i:nth-child(1){ border-color:#4c9a52; } .a4 .ab-ampel i:nth-child(2){ border-color:#d6a21c; } .a4 .ab-ampel i:nth-child(3){ border-color:#c95a4b; }
.kl-marke{ display:inline-block; font:900 .9rem "Nunito",sans-serif; border-radius:99px; padding:4px 12px; margin:0 auto 4px; color:#fff; background:#d0802a; }
.kl-marke.k2{ background:#7a55b8; } .kl-marke.k3{ background:#2f8a7a; } .kl-marke.k4{ background:#b8455a; }
.tafelaufgabe > .kl-marke{ align-self:center; font-size:1.05rem; }
.misch-runde{ display:grid; grid-template-columns:1fr 1fr; gap:12px; width:100%; max-width:900px; }
.misch-runde > div{ background:#fff; border:2px solid var(--linie); border-radius:16px; padding:12px; display:flex; flex-direction:column; gap:4px; align-items:center; }
.misch-runde b{ font-size:1.2rem; } .misch-runde span{ color:var(--leise); font-weight:700; }
.mini{ font:900 .9rem "Nunito",sans-serif; border:2px solid var(--linie); background:#fff; border-radius:10px; padding:3px 9px; cursor:pointer; }
.mini.an{ background:#fff3c4; border-color:#e2a93b; }
@media (max-width:700px){ .misch-runde{ grid-template-columns:1fr; } }
.ablauf-runden{ display:flex; flex-direction:column; gap:8px; width:100%; max-width:760px; }
.ablauf-runden div{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; background:#fff; border:2px solid var(--linie); border-radius:14px; padding:8px 12px; font-weight:800; }
.ablauf-runden b{ font-size:1.4rem; } .ablauf-runden i{ color:var(--leise); font-style:normal; }
.runde-marke{ font-weight:900; color:var(--gruen); background:#eef6e8; border-radius:99px; padding:6px 14px; }
.blatt-ausschnitte{ display:grid; grid-template-columns:1fr 1fr; gap:14px; width:100%; }
.ausschnitt .stufe{ font-weight:900; margin-bottom:6px; }
.a4.klein{ width:100%; height:auto; margin:0; padding:12px 14px; box-shadow:0 4px 14px rgba(0,0,0,.12); border-radius:10px; --f:.9; }
.a4.klein .ab-aufg{ margin:0; }
.uhr{ font:900 clamp(2rem,6vw,4rem) "Nunito",sans-serif; color:var(--gruen); min-height:1em; }
@media (max-width:700px){ .blatt-ausschnitte{ grid-template-columns:1fr; } }
/* Lernangebot 2.0: Heftseite statt Karte – eigener Look (Deutsch liniert/rot, Mathe kariert/blau) */
body.heft{ --cover:#c8473b; --rand:#e06c5f; --heftlinie:#d3dde6; background:#e9e2d4; background-image:radial-gradient(rgba(120,100,70,.06) 1px, transparent 1px); background-size:6px 6px; }
body.heft.mathe{ --cover:#2f6ea8; }
body.heft .kopf{ background:var(--cover); color:#fff; border-radius:0 0 18px 18px; margin-bottom:10px; }
body.heft .kopf h1, body.heft .kopf h1 small{ color:#fff; }
body.heft .kopf .knopf, body.heft .kopf button{ background:rgba(255,255,255,.18); color:#fff; border-color:transparent; }
body.heft .phasen{ gap:3px; padding-bottom:0; }
body.heft .phase{ border-radius:12px 12px 0 0; border:0; padding:8px 14px 10px; background:#d8cfbd; color:#6f6a60; }
body.heft .phase:nth-child(1){ --reiter:#f3c64f; } body.heft .phase:nth-child(2){ --reiter:#8fc1e8; } body.heft .phase:nth-child(3){ --reiter:#9fd18f; }
body.heft .phase:nth-child(4){ --reiter:#f2a46b; } body.heft .phase:nth-child(5){ --reiter:#c6a6e2; } body.heft .phase:nth-child(6){ --reiter:#f19bb0; }
body.heft .phase.war{ background:color-mix(in srgb, var(--reiter) 45%, #e9e2d4); color:#4b4636; }
body.heft .phase.an{ background:var(--reiter); color:#2b2a33; transform:translateY(2px); }
body.heft .flaeche{ padding-top:0; }
body.heft .tafel{ position:relative; border-radius:4px 18px 18px 18px; background-color:#fffef8; padding-left:clamp(48px,7vw,88px);
  box-shadow:0 2px 0 #cbbfa8, 0 16px 34px rgba(60,40,10,.16);
  background-image:linear-gradient(90deg, transparent clamp(30px,5vw,62px), var(--rand) clamp(30px,5vw,62px), var(--rand) calc(clamp(30px,5vw,62px) + 2px), transparent calc(clamp(30px,5vw,62px) + 2px)), repeating-linear-gradient(#fffef8 0 39px, var(--heftlinie) 39px 40px); }
body.heft.mathe .tafel{ background-image:linear-gradient(90deg, transparent clamp(30px,5vw,62px), var(--rand) clamp(30px,5vw,62px), var(--rand) calc(clamp(30px,5vw,62px) + 2px), transparent calc(clamp(30px,5vw,62px) + 2px)), linear-gradient(var(--heftlinie) 1px, transparent 1px), linear-gradient(90deg, var(--heftlinie) 1px, transparent 1px);
  background-size:100% 100%, 20px 20px, 20px 20px; }
body.heft .tafel::before{ content:""; position:absolute; left:clamp(6px,1.4vw,18px); top:20px; bottom:20px; width:16px; background:radial-gradient(circle, #e9e2d4 5px, #b9ab90 6px, transparent 7px) 0 0/16px 48px repeat-y; }
body.heft .knopf:not(.hell){ background:var(--cover); }
.tafel{ background:var(--karte); border-radius:28px; box-shadow:0 10px 40px rgba(35,49,42,.08); padding:clamp(18px,3vw,40px); min-height:calc(100vh - 150px); display:flex; flex-direction:column; }
.oben{ display:flex; justify-content:space-between; align-items:center; gap:10px; color:var(--leise); font-weight:800; margin-bottom:12px; flex-wrap:wrap; }
.punkte{ display:flex; gap:6px; } .punkte i{ width:12px; height:12px; border-radius:50%; background:var(--linie); display:block; } .punkte i.an{ background:var(--gruen2); } .punkte i.jetzt{ background:var(--honig); }

/* Start */
.start{ max-width:980px; margin:0 auto; padding:0 16px 40px; }
.start .tafel{ min-height:0; }
.start h2{ margin:0 0 6px; font-size:clamp(1.4rem,3.4vw,2rem); font-weight:900; }
.frage{ margin:20px 0 8px; font-weight:900; }
.chips{ display:flex; flex-wrap:wrap; gap:10px; }
.chip{ border:2.5px solid var(--linie); background:#fff; border-radius:16px; padding:10px 16px; font-weight:800; text-align:left; }
.chip small{ display:block; font-weight:700; color:var(--leise); font-size:.78rem; max-width:24ch; }
.chip.an{ border-color:var(--gruen); background:#eef6ea; box-shadow:inset 0 0 0 1px var(--gruen); }
.hinweis{ color:var(--leise); font-size:.95rem; margin:6px 0 0; }

/* Knöpfe */
.knopf{ border:0; border-radius:18px; padding:14px 24px; font-weight:900; font-size:clamp(1rem,2vw,1.25rem); background:var(--gruen); color:#fff; box-shadow:0 6px 0 #1f4a28; transition:transform .1s; display:inline-flex; gap:10px; align-items:center; }
.knopf:active{ transform:translateY(3px); box-shadow:0 3px 0 #1f4a28; }
.knopf.hell{ background:#fff; color:var(--tinte); box-shadow:0 6px 0 var(--linie); border:2px solid var(--linie); }
.knopf.honig{ background:var(--honig); color:#2c2410; box-shadow:0 6px 0 #a87717; }
.reihe{ display:flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-top:auto; padding-top:20px; }

/* Einleitung / Ella */
.intro{ flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:10px; }
.intro .gross{ font-size:clamp(2rem,6vw,4rem); font-weight:900; line-height:1.05; }
.intro p{ font-size:clamp(1.1rem,2.6vw,1.6rem); max-width:34ch; margin:0; }
.ella{ width:clamp(90px,14vh,150px); height:auto; flex:none; }
.erkl-wrap{ display:grid; gap:20px; flex:1; } .erkl-wrap.zwei{ grid-template-columns:repeat(2,minmax(0,1fr)); }
.erkl{ display:flex; gap:18px; align-items:flex-start; }
.schritte{ flex:1; display:flex; flex-direction:column; gap:12px; }
.schritt{ font-family:var(--schrift); font-size:clamp(1.15rem,2.6vw,2rem); line-height:1.45; background:#f6f9f2; border-left:6px solid var(--gruen2); border-radius:14px; padding:12px 18px; }
.schritt.neu{ animation:rein .35s ease; }
.schritt b{ color:var(--gruen); }
.merke{ font-family:var(--schrift); font-size:clamp(1.15rem,2.6vw,1.9rem); background:#fff6df; border:3px solid var(--honig); border-radius:18px; padding:14px 20px; text-align:center; }
@keyframes rein{ from{ opacity:0; transform:translateY(8px); } }
.klasse-tag{ display:inline-block; background:var(--tinte); color:#fff; font-weight:900; border-radius:99px; padding:3px 14px; font-size:.95rem; margin-bottom:8px; }

/* Aufgaben */
.aufgaben{ flex:1; display:grid; gap:20px; align-content:center; } .aufgaben.zwei{ grid-template-columns:repeat(2,minmax(0,1fr)); }
.aufgabe{ display:flex; flex-direction:column; align-items:center; gap:16px; text-align:center; padding:6px; }
.aufgaben.zwei .aufgabe{ border:2.5px solid var(--linie); border-radius:22px; padding:16px; }
.aufgabe .bild{ font-size:clamp(3.4rem,10vh,6.5rem); line-height:1; }
.aufgabe .f{ font-family:var(--schrift); font-size:clamp(1.4rem,3.6vw,2.8rem); line-height:1.4; max-width:28ch; }
.aufgaben.zwei .aufgabe .f{ font-size:clamp(1.2rem,2.6vw,2.1rem); }
.aufgabe .f b{ color:var(--gruen); }
.optionen{ display:flex; flex-wrap:wrap; gap:14px; justify-content:center; width:100%; }
.opt{ min-width:clamp(90px,14vw,160px); padding:14px 22px; border-radius:20px; border:3px solid var(--linie); background:#fff; font-family:var(--schrift); font-size:clamp(1.4rem,3.4vw,2.6rem); box-shadow:0 5px 0 var(--linie); transition:transform .1s; }
.aufgaben.zwei .opt{ min-width:clamp(70px,9vw,120px); font-size:clamp(1.15rem,2.4vw,2rem); padding:10px 16px; }
.opt:active{ transform:translateY(3px); }
.opt .ob{ display:block; font-size:clamp(2.6rem,7vh,4.4rem); line-height:1.1; }
.opt.nurbild{ font-size:0; } .opt.nurbild .ob{ font-size:clamp(3rem,9vh,5rem); }
.opt.richtig{ border-color:var(--gruen2); background:#e7f4e3; box-shadow:0 5px 0 #8fbf86; }
.opt.falsch{ border-color:var(--rot); background:#fbe8e5; opacity:.55; animation:wackel .4s; }
.opt[disabled]{ cursor:default; }
@keyframes wackel{ 20%,60%{ transform:translateX(-8px); } 40%,80%{ transform:translateX(8px); } }
.satz{ display:flex; flex-wrap:wrap; gap:10px; justify-content:center; }
.wort{ font-family:var(--schrift); font-size:clamp(1.4rem,3.4vw,2.6rem); padding:6px 14px; border-radius:14px; border:3px dashed #c4d2ba; background:#fff; }
.aufgaben.zwei .wort{ font-size:clamp(1.1rem,2.3vw,1.9rem); }
.wort.richtig{ border-style:solid; border-color:var(--gruen2); background:#e7f4e3; }
.wort.falsch{ border-style:solid; border-color:var(--rot); background:#fbe8e5; animation:wackel .4s; }
.loesung{ font-family:var(--schrift); font-size:clamp(1.1rem,2.4vw,1.8rem); background:#eef6ea; border-radius:16px; padding:10px 18px; animation:rein .3s; max-width:34ch; }
.loesung.ella-pkt{ background:#fbe8e5; }
.nochmal{ font-weight:900; color:var(--rot); font-size:1.2rem; }
.tools{ display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }
.tools button{ border:2px solid var(--linie); background:#fff; border-radius:12px; padding:6px 12px; font-weight:800; color:var(--leise); }

/* Duell */
.stand{ display:flex; align-items:center; gap:14px; justify-content:center; font-weight:900; font-size:clamp(1.1rem,2.4vw,1.6rem); }
.stand b{ display:inline-block; min-width:2.2em; text-align:center; background:#fff; border:3px solid var(--linie); border-radius:14px; padding:4px 10px; }
.stand .kl b{ border-color:var(--gruen2); } .stand .el b{ border-color:#9c6b45; }

/* Abschluss */
.daumen{ display:flex; gap:16px; justify-content:center; flex-wrap:wrap; }
.daumen button{ border:3px solid var(--linie); background:#fff; border-radius:22px; padding:14px 22px; font-weight:900; display:flex; flex-direction:column; align-items:center; gap:4px; min-width:130px; }
.daumen button span{ font-size:3rem; line-height:1; }
.daumen button b{ font-size:1.6rem; color:var(--gruen); min-height:1.2em; }

/* ---------- Fertige Stunden ---------- */
.std-karte{ display:flex; gap:14px; align-items:center; border:2.5px solid var(--gruen); background:#eef6ea; border-radius:20px; padding:14px 18px; text-align:left; width:100%; margin-top:10px; }
.std-karte b{ font-size:1.15rem; } .std-karte small{ display:block; color:var(--leise); font-weight:700; }
.std-karte .sym{ font-size:2rem; }
.wortbild{ display:flex; flex-direction:column; align-items:center; gap:10px; }
.bildzeile{ font-size:clamp(2.2rem,7vh,4.6rem); line-height:1.15; letter-spacing:.06em; text-align:center; }
.bildtext{ font-family:var(--schrift); font-size:clamp(2rem,6vw,4.4rem); text-align:center; line-height:1.2; }
.opt.emoji{ font-size:clamp(2.2rem,5vw,3.6rem); padding:6px 18px; }
.wortbild .bild{ font-size:clamp(3.4rem,11vh,7rem); line-height:1; }
.silbenwort{ display:flex; gap:clamp(4px,1vw,12px); font-family:var(--schrift); font-size:clamp(2.6rem,8vw,6rem); line-height:1.15; justify-content:center; flex-wrap:wrap; }
.silbe{ position:relative; padding:0 .06em .38em; display:inline-flex; }
.silbe.bogen::after{ content:""; position:absolute; left:4%; right:4%; bottom:.05em; height:.32em; border:4px solid var(--gruen2); border-top:0; border-radius:0 0 999px 999px; animation:rein .4s; }
.buchst{ display:inline-block; border-radius:10px; transition:background .2s, color .2s; }
.buchst.koenig{ color:#c0392b; }
.buchst.tipp{ cursor:pointer; padding:0 .03em; }
.buchst.tipp:hover{ background:#f3f6ee; }
.buchst.gefunden{ color:#c0392b; background:#fde7e3; box-shadow:0 0 0 3px #f0b2a8; border-radius:50%; }
.buchst.falsch{ animation:wackel .4s; background:#eee; }
.luecke{ display:inline-block; min-width:.7em; border-bottom:4px solid var(--tinte); color:var(--gruen); text-align:center; }
.luecke.jetzt{ border-color:var(--honig); background:#fff6df; }
.tafelaufgabe{ flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px; text-align:center; }
.tafelaufgabe .auftrag{ font-size:clamp(1.1rem,2.4vw,1.6rem); font-weight:800; color:var(--leise); max-width:40ch; }
.kontrolle{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; width:100%; }
.kontrolle > div{ border:2.5px solid var(--linie); border-radius:18px; padding:14px; }
.kontrolle h3{ margin:0 0 8px; }
.kontrolle .zeilen{ display:flex; flex-wrap:wrap; gap:8px 18px; font-family:var(--schrift); font-size:clamp(1.1rem,2.2vw,1.7rem); }
.kontrolle .verdeckt{ filter:blur(8px); cursor:pointer; user-select:none; }
/* Druck / Blatt */
#druck{ display:none; }
@page{ size:A4; margin:0; }
@media print{ body > *:not(#druck){ display:none !important; } #druck{ display:block !important; } .a4{ box-shadow:none !important; margin:0 !important; break-after:page; } }
.ueber{ position:fixed; inset:0; z-index:50; background:rgba(30,40,32,.85); overflow:auto; padding:12px 0 40px; }
.ueber .leiste{ position:sticky; top:0; display:flex; gap:10px; justify-content:center; flex-wrap:wrap; padding:8px; z-index:2; }
.a4{ -webkit-print-color-adjust:exact; print-color-adjust:exact; width:210mm; height:297mm; overflow:hidden; background:#fff; color:#222; margin:12px auto; box-shadow:0 6px 30px rgba(0,0,0,.35); padding:13mm 14mm 11mm; display:flex; flex-direction:column; font-family:var(--schrift); --f:1; }
.a4 .ab-kopf{ display:flex; justify-content:space-between; align-items:flex-start; gap:6mm; border-bottom:2px solid #2f6a3b; padding-bottom:2.5mm; margin-bottom:3mm; }
.a4 .ab-kopf h1{ margin:0; font-size:calc(22pt * var(--f)); font-weight:400; color:#2f6a3b; line-height:1.1; }
.a4 .ab-kopf .meta{ font-family:"Nunito",sans-serif; font-size:9pt; font-weight:800; color:#777; text-align:right; }
.a4 .ab-name{ display:flex; gap:5mm; font-size:calc(12pt * var(--f)); margin-bottom:3mm; } .a4 .ab-name span{ flex:1; border-bottom:1.5px solid #666; }
.a4 .ab-inhalt{ flex:1; display:flex; flex-direction:column; gap:3mm; min-height:0; }
.a4 .ab-aufg{ flex:1 1 auto; display:flex; flex-direction:column; min-height:0; }
.a4 .ab-aufg h2{ margin:0 0 2mm; font-size:calc(13pt * var(--f)); font-weight:400; display:flex; gap:3mm; align-items:center; }
.a4 .ab-aufg h2 b{ display:inline-flex; width:7.5mm; height:7.5mm; border-radius:50%; background:#2f6a3b; color:#fff; align-items:center; justify-content:center; font-family:"Nunito",sans-serif; font-size:10pt; flex:none; }
.a4 .ab-raster{ flex:1; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2mm 8mm; align-content:space-evenly; }
.a4 .ab-wort{ display:flex; align-items:center; gap:4mm; font-size:calc(20pt * var(--f)); }
.a4 .ab-wort .em{ font-size:calc(20pt * var(--f)); width:11mm; text-align:center; font-family:"Noto Color Emoji",sans-serif; }
.a4 .ab-raster.eins{ grid-template-columns:1fr; }
.a4 .ab-wahl{ display:flex; align-items:center; gap:4mm; font-size:calc(17pt * var(--f)); border-bottom:.3mm dotted #bbb; padding-bottom:1mm; }
.a4 .ab-wahl .em{ font-size:calc(20pt * var(--f)); font-family:"Noto Color Emoji",sans-serif; }
.a4 .ab-frage{ flex:0 0 46%; }
.a4 .ab-frage.em2{ font-family:"Noto Color Emoji",sans-serif; letter-spacing:.08em; }
.a4 .ab-opts{ flex:1; display:flex; justify-content:space-around; }
.a4 .ab-opts span{ padding:0 3mm; }
.a4 .ab-opts .em{ font-size:calc(26pt * var(--f)); line-height:1.1; font-family:"Noto Color Emoji",sans-serif; }
.a4 .ab-feld{ display:inline-block; width:14mm; height:10mm; border:.5mm solid #555; border-radius:2mm; vertical-align:middle; margin:0 1mm; }
.a4 .ab-wort .bogenplatz{ display:inline-block; padding-bottom:6mm; letter-spacing:.06em; }
.a4 .ab-kasten{ width:10mm; height:10mm; border:2px solid #333; border-radius:2mm; margin-left:auto; flex:none; }
.a4 .ab-luecke{ display:inline-block; width:8mm; border-bottom:2px solid #333; height:1.1em; vertical-align:-.15em; }
.a4 .ab-extra{ font-size:calc(12pt * var(--f)); border:2px dashed #9bb790; border-radius:3mm; padding:2.5mm 4mm; } .a4 .ab-extra i{ display:block; border-bottom:1.5px solid #888; height:9mm; }
.a4 .stern{ color:#e2a93b; }
@media (max-width:760px){
    .kontrolle{ grid-template-columns:1fr; }
    .aufgaben.zwei, .erkl-wrap.zwei{ grid-template-columns:1fr; }
    .tafel{ border-radius:20px; min-height:0; }
    .erkl{ flex-direction:column; align-items:center; }
    .mini span{ display:none; }
}
</style>
</head>
<body>
<div id="app"></div>
<script>
(function(){
"use strict";
const T = window.LA_DEUTSCH || [];
const app = document.getElementById("app");
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const roh = s => String(s || "").replace(/\*\*/g, "").replace(/▢/g, "Lücke");
const lade = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const merke = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const sprich = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(roh(t)); u.lang = "de-DE"; u.rate = .85; speechSynthesis.speak(u); } catch (e) {} };
const ELLA = `<svg class="ella" viewBox="0 0 140 160" aria-hidden="true">
  <path d="M30 40 L22 8 L52 30 Z M110 40 L118 8 L88 30 Z" fill="#7b5236"/><ellipse cx="70" cy="92" rx="52" ry="60" fill="#9c6b45"/><ellipse cx="70" cy="108" rx="34" ry="40" fill="#e9d3b4"/>
  <path d="M50 96 q5 6 10 0 M65 104 q5 6 10 0 M80 96 q5 6 10 0 M58 118 q5 6 10 0 M73 118 q5 6 10 0" fill="none" stroke="#c9a67e" stroke-width="3" stroke-linecap="round"/>
  <path d="M20 86 Q4 110 22 136 Q30 120 32 96 Z M120 86 Q136 110 118 136 Q110 120 108 96 Z" fill="#7b5236"/>
  <circle cx="50" cy="62" r="22" fill="#fffdf5" stroke="#ffe066" stroke-width="5"/><circle cx="90" cy="62" r="22" fill="#fffdf5" stroke="#ffe066" stroke-width="5"/>
  <circle cx="53" cy="64" r="10" fill="#1d2b22"/><circle cx="87" cy="64" r="10" fill="#1d2b22"/><circle cx="56" cy="60" r="3.5" fill="#fff"/><circle cx="90" cy="60" r="3.5" fill="#fff"/>
  <path d="M63 76 L77 76 L70 90 Z" fill="#f4a03a"/><path d="M50 150 l-6 8 M54 150 v9 M58 150 l6 8 M82 150 l-6 8 M86 150 v9 M90 150 l6 8" stroke="#f4a03a" stroke-width="4" stroke-linecap="round"/>
  <path d="M40 30 Q70 14 100 30 L100 36 Q70 22 40 36 Z" fill="#1d4634"/><rect x="62" y="12" width="16" height="8" fill="#1d4634"/></svg>`;

/* ---------- Auswahl ---------- */
const KLASSEN = [["1", "Klasse 1"], ["2", "Klasse 2"], ["12", "Klasse 1/2", "gemischt – zwei Aufgaben"], ["3", "Klasse 3"], ["4", "Klasse 4"], ["34", "Klasse 3/4", "gemischt – zwei Aufgaben"]];
const einzel = k => k.length === 2 ? [k[0], k[1]] : [k];
const PLAN = { 20: { wdh: 3, bsp: 2, r: [4, 4, 0], duell: 3 }, 30: { wdh: 4, bsp: 2, r: [6, 6, 4], duell: 4 }, 40: { wdh: 5, bsp: 3, r: [8, 8, 6], duell: 5 }, 45: { wdh: 5, bsp: 3, r: [9, 9, 8], duell: 6 } };
let wahl = Object.assign({ klasse: "1", zeit: 40, themen: {} }, lade("lt-la-wahl", {}));
let S = null;   // laufende Stunde

function kopf(unter){
    return `<div class="kopf"><h1>${S && S.fertig ? esc((S.std.fach || "Deutsch") + " · Lernangebot") : "Übungsstunde Deutsch"}<small>${esc(unter)}</small></h1>
        ${S ? `<button class="mini${S.auto ? " an" : ""}" id="auto" title="Aufgaben automatisch vorlesen – an/aus"><i class="fa-solid ${S.auto ? "fa-volume-high" : "fa-volume-xmark"}"></i><span>${S.auto ? "vorlesen an" : "vorlesen aus"}</span></button>` : ""}
        <button class="mini" id="vollbild" title="Vollbild"><i class="fa-solid fa-expand"></i><span>Vollbild</span></button>
        ${S ? `<button class="mini" id="ende" title="Stunde beenden"><i class="fa-solid fa-xmark"></i><span>Beenden</span></button>`
            : `<a class="mini nur-normal" href="sozial-stunden.php?bereich=lernangebot"><i class="fa-solid fa-arrow-left"></i><span>Lernangebot</span></a>`}</div>`;
}
function kopfAktiv(){
    const v = document.getElementById("vollbild"); if (v) v.onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) {} };
    const a = document.getElementById("auto"); if (a) a.onclick = () => { S.auto = !S.auto; merke("lt-la-auto", S.auto); a.classList.toggle("an", S.auto); a.querySelector("span").textContent = S.auto ? "vorlesen an" : "vorlesen aus"; if (!S.auto) { try { speechSynthesis.cancel(); } catch (x) {} } };
    const e = document.getElementById("ende"); if (e) e.onclick = () => { if (confirm("Stunde beenden?")) { S = null; zeigeStart(); } };
}
function zeigeStart(){
    try { speechSynthesis.cancel(); } catch (e) {}
    const ks = einzel(wahl.klasse);
    ks.forEach(k => { if (!T.some(t => t.id === wahl.themen[k] && t.klasse === k)) wahl.themen[k] = (T.find(t => t.klasse === k) || {}).id; });
    app.innerHTML = kopf("Lernangebot · alles an der Tafel") + `<div class="start"><div class="tafel">
        <h2>Welche Stunde heute?</h2>
        ${(window.LA_STUNDEN || []).filter(x => einzel(wahl.klasse).includes(x.klasse)).length ? `<div class="frage">Fertige Stunden (Tafel + Arbeitsblatt)</div>${(window.LA_STUNDEN || []).filter(x => einzel(wahl.klasse).includes(x.klasse)).map(x => `<button class="std-karte" data-std="${x.id}"><span class="sym">📘</span><span style="flex:1"><b>Kl. ${x.klasse} · ${esc(x.titel)}</b><small>${esc(x.heft)} · ${x.dauer} Min · ${esc(x.ziel)}</small></span><i class="fa-solid fa-play"></i></button>`).join("")}<div class="frage" style="margin-top:26px;color:var(--leise)">Oder: freie Übungsstunde</div>` : ""}
        <p class="hinweis">Eine volle Stunde zu einem Lernziel: Wiederholen → Ella erklärt → Üben in 3 Runden (leicht, mittel, knifflig) → Ella-Duell → Abschluss. Die Aufgaben sind jedes Mal neu.</p>
        <div class="frage">Klasse</div><div class="chips" data-name="klasse">${KLASSEN.map(([w, t, m]) => `<button class="chip${wahl.klasse === w ? " an" : ""}" data-w="${w}">${t}${m ? `<small>${m}</small>` : ""}</button>`).join("")}</div>
        ${ks.map(k => `<div class="frage">Thema${ks.length > 1 ? " für Klasse " + k : ""}</div><div class="chips" data-thema="${k}">${T.filter(t => t.klasse === k).map(t => `<button class="chip${wahl.themen[k] === t.id ? " an" : ""}" data-w="${t.id}">${esc(t.titel)}<small>${esc(t.ziel)}</small></button>`).join("")}</div>`).join("")}
        <div class="frage">Dauer</div><div class="chips" data-name="zeit">${[20, 30, 40, 45].map(m => `<button class="chip${+wahl.zeit === m ? " an" : ""}" data-w="${m}">${m} Min</button>`).join("")}</div>
        <div class="reihe" style="justify-content:flex-start"><button class="knopf" id="los"><i class="fa-solid fa-play"></i> Stunde starten</button></div>
    </div></div>`;
    kopfAktiv();
    app.querySelectorAll("[data-name]").forEach(c => c.onclick = e => { const b = e.target.closest(".chip"); if (!b) return; wahl[c.dataset.name] = c.dataset.name === "zeit" ? +b.dataset.w : b.dataset.w; merke("lt-la-wahl", wahl); zeigeStart(); });
    app.querySelectorAll("[data-thema]").forEach(c => c.onclick = e => { const b = e.target.closest(".chip"); if (!b) return; wahl.themen[c.dataset.thema] = b.dataset.w; merke("lt-la-wahl", wahl); zeigeStart(); });
    document.getElementById("los").onclick = starten;
    app.querySelectorAll("[data-std]").forEach(b => b.onclick = () => fertigStarten(b.dataset.std));
}

/* ---------- Stunde zusammenstellen ---------- */
// schon: gemeinsames Set für die ganze Stunde – kein Wort kommt zweimal dran
function liste(thema, n, stufe, schon){
    const out = []; schon = schon || new Set();
    for (let v = 0; out.length < n && v < n * 12; v++) {
        const st = typeof stufe === "function" ? stufe(out.length) : stufe;
        const a = thema.aufgabe(st); const k = a.wort ? thema.id + "|" + a.wort : a.f + "|" + a.opts.join("|");
        if (schon.has(k) && v < n * 10) continue; schon.add(k); out.push(a);
    }
    return out;
}
function starten(){
    const ks = einzel(wahl.klasse), P = PLAN[wahl.zeit] || PLAN[40];
    const thema = k => T.find(t => t.id === wahl.themen[k]);
    const vorher = k => { const id = lade("lt-la-zuletzt-" + k, null); return T.find(t => t.id === id && id !== wahl.themen[k]); };
    const je = (fn) => ks.map(k => fn(k));
    const SCHON = {}; ks.forEach(k => SCHON[k] = new Set());
    const phasen = [];
    const wdhThemen = je(k => vorher(k) || thema(k));
    phasen.push({ art: "wdh", name: "Wiederholen", sym: "🔁", aufgaben: je(k => liste(wdhThemen[ks.indexOf(k)], P.wdh, i => i < 2 ? 1 : 2, SCHON[k])), titel: wdhThemen });
    phasen.push({ art: "erkl", name: "Verstehen", sym: "🦉", aufgaben: je(k => liste(thema(k), P.bsp, 1, SCHON[k])) });
    ["leicht", "mittel", "knifflig"].forEach((n, r) => { if (P.r[r]) phasen.push({ art: "runde", name: "Runde " + (r + 1), sym: ["🟢", "🟡", "🔴"][r], stufe: n, aufgaben: je(k => liste(thema(k), P.r[r], r + 1, SCHON[k])) }); });
    phasen.push({ art: "duell", name: "Ella-Duell", sym: "⚡", aufgaben: je(k => liste(thema(k), P.duell, i => 1 + (i % 3), SCHON[k])) });
    phasen.push({ art: "ende", name: "Abschluss", sym: "⭐", aufgaben: [] });
    S = { ks, themen: je(thema), phasen, p: 0, j: -1, punkte: { klasse: 0, ella: 0 }, auto: lade("lt-la-auto", false), daumen: {} };
    ks.forEach(k => merke("lt-la-zuletzt-" + k, wahl.themen[k]));
    zeige();
}

/* ---------- Anzeige ---------- */
function rahmen(inner, oben){
    const ph = S.phasen;
    return kopf(S.themen.map((t, i) => (S.ks.length > 1 ? "Kl. " + S.ks[i] + ": " : "Klasse " + S.ks[i] + " · ") + t.titel).join(" · ")) +
        `<div class="phasen">${ph.map((p, i) => `<span class="phase${i === S.p ? " an" : i < S.p ? " war" : ""}"><i>${p.sym}</i>${p.name}</span>`).join("")}</div>
        <div class="flaeche"><div class="tafel">${oben ? `<div class="oben">${oben}</div>` : ""}${inner}</div></div>`;
}
function weiter(){ if (S && S.fertig) return fWeiter(); const P = S.phasen[S.p]; const n = P.aufgaben.length ? Math.max(...P.aufgaben.map(a => a.length)) : 0;
    if (S.j < n - 1) { S.j++; } else if (S.p < S.phasen.length - 1) { S.p++; S.j = -1; } zeige(); }
function zurueck(){ if (S && S.fertig) return fZurueck(); if (S.j >= 0) S.j--; else if (S.p > 0) { S.p--; const P = S.phasen[S.p]; S.j = P.aufgaben.length ? Math.max(...P.aufgaben.map(a => a.length)) - 1 : -1; } zeige(); }
function zeige(){
    try { speechSynthesis.cancel(); } catch (e) {}
    const P = S.phasen[S.p];
    if (P.art === "ende") return zeigeEnde();
    if (S.j === -1) return zeigeIntro(P);
    return zeigeAufgabe(P);
}
function zeigeIntro(P){
    const zwei = S.ks.length > 1;
    let inner;
    if (P.art === "erkl") {
        S.schritt = S.schritt || 0;
        inner = `<div class="erkl-wrap${zwei ? " zwei" : ""}">${S.themen.map((t, i) => `<div>${zwei ? `<span class="klasse-tag">Klasse ${S.ks[i]}</span>` : ""}<h2 style="margin:0 0 10px;font-size:clamp(1.3rem,3vw,2.2rem)">${esc(t.titel)}</h2>
            <div class="erkl">${i === 0 ? ELLA : ""}<div class="schritte">${t.erklaer.slice(0, S.schritt + 1).map((s, k) => `<div class="schritt${k === S.schritt ? " neu" : ""}">${md(s)}</div>`).join("")}</div></div></div>`).join("")}</div>
            <div class="reihe">${S.schritt < Math.max(...S.themen.map(t => t.erklaer.length)) - 1 ? `<button class="knopf hell" id="sprichE"><i class="fa-solid fa-volume-high"></i></button><button class="knopf" id="mehr">Weiter erklären <i class="fa-solid fa-arrow-down"></i></button>`
                : `<button class="knopf hell" id="sprichE"><i class="fa-solid fa-volume-high"></i></button><button class="knopf honig" id="los">Jetzt gemeinsam üben <i class="fa-solid fa-arrow-right"></i></button>`}</div>`;
    } else {
        const T0 = { wdh: ["🔁 Wiederholen", "Weißt du noch? " + (P.titel || S.themen).map(t => "„" + t.titel + "“").join(" und ")], runde: [P.sym + " " + P.name + " – " + P.stufe, P.stufe === "leicht" ? "Zum Warmwerden. Jeder darf mal tippen." : P.stufe === "mittel" ? "Jetzt wird es etwas schwerer. Erst überlegen – dann tippen." : "Für Profis! Genau lesen und die Regel anwenden."],
            duell: ["⚡ Ella-Duell", "Klasse gegen Ella! Richtig: Punkt für euch. Daneben: Punkt für Ella."] }[P.art];
        inner = `<div class="intro">${P.art === "duell" ? ELLA : ""}<div class="gross">${esc(T0[0])}</div><p>${esc(T0[1])}</p>
            <p style="color:var(--leise);font-size:1rem">${Math.max(...P.aufgaben.map(a => a.length))} Aufgaben</p></div>
            <div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button><button class="knopf" id="los">Los geht's <i class="fa-solid fa-arrow-right"></i></button></div>`;
    }
    app.innerHTML = rahmen(inner);
    kopfAktiv();
    const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
    on("los", () => { S.schritt = 0; weiter(); }); on("zurueck", zurueck);
    on("mehr", () => { S.schritt++; zeigeIntro(P); });
    on("sprichE", () => sprich(S.themen.map(t => t.erklaer[Math.min(S.schritt, t.erklaer.length - 1)]).join(" ")));
}
function aufgabeHtml(a, k, spalte){
    if (!a) return `<div class="aufgabe"><span class="klasse-tag">Klasse ${k}</span><p class="hinweis">Diese Klasse ist schon fertig – sie hilft beim Kontrollieren.</p></div>`;
    const z = a.zustand || (a.zustand = { falsch: [], geloest: false, gezeigt: false });
    const fertig = z.geloest || z.gezeigt;
    const r = [].concat(a.r);
    let opts;
    if (a.tippen) opts = `<div class="satz">${a.opts.map((w, i) => `<button class="wort${fertig && r.includes(i) ? " richtig" : ""}${z.falsch.includes(i) ? " falsch" : ""}" data-s="${spalte}" data-o="${i}"${fertig ? " disabled" : ""}>${esc(w)}</button>`).join("")}</div>`;
    else opts = `<div class="optionen">${a.opts.map((o, i) => `<button class="opt${a.nurBild ? " nurbild" : ""}${fertig && r.includes(i) ? " richtig" : ""}${z.falsch.includes(i) ? " falsch" : ""}" data-s="${spalte}" data-o="${i}"${fertig || z.falsch.includes(i) ? " disabled" : ""}>${a.bilder && a.bilder[i] ? `<span class="ob">${a.bilder[i]}</span>` : ""}${a.nurBild ? "" : esc(o)}</button>`).join("")}</div>`;
    return `<div class="aufgabe">${S.ks.length > 1 ? `<span class="klasse-tag">Klasse ${k}</span>` : ""}
        ${a.bild ? `<div class="bild">${a.bild}</div>` : ""}<div class="f">${md(a.f)}</div>${opts}
        ${fertig ? `<div class="loesung${z.ellaPunkt ? " ella-pkt" : ""}">${z.ellaPunkt ? "🦉 Punkt für Ella. " : z.geloest && !z.falsch.length ? "🎉 " : "✔ "}${md(a.erkl || "")}</div>` : z.falsch.length && !z.ellaPunkt ? `<div class="nochmal">Nochmal überlegen!</div>` : ""}
        <div class="tools"><button data-sprich="${spalte}" title="Vorlesen"><i class="fa-solid fa-volume-high"></i> vorlesen</button>${fertig ? "" : `<button data-zeig="${spalte}">Lösung zeigen</button>`}</div></div>`;
}
function zeigeAufgabe(P){
    const zwei = S.ks.length > 1, n = Math.max(...P.aufgaben.map(a => a.length));
    const akt = P.aufgaben.map(l => l[S.j]);
    const fertig = akt.every(a => !a || (a.zustand && (a.zustand.geloest || a.zustand.gezeigt)));
    const oben = `<span>${P.sym} ${esc(P.name)}${P.stufe ? " · " + P.stufe : ""} · Aufgabe ${S.j + 1} von ${n}</span>
        <span class="punkte">${Array.from({ length: n }, (_, i) => `<i class="${i < S.j ? "an" : i === S.j ? "jetzt" : ""}"></i>`).join("")}</span>
        ${P.art === "duell" ? `<span class="stand"><span class="kl">🧒 Klasse <b>${S.punkte.klasse}</b></span>:<span class="el"><b>${S.punkte.ella}</b> Ella 🦉</span></span>` : ""}`;
    const inner = `<div class="aufgaben${zwei ? " zwei" : ""}">${akt.map((a, i) => aufgabeHtml(a, S.ks[i], i)).join("")}</div>
        <div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button>
            <button class="knopf${fertig ? "" : " hell"}" id="weiter">${fertig ? "Weiter" : "Überspringen"} <i class="fa-solid fa-arrow-right"></i></button></div>`;
    app.innerHTML = rahmen(inner, oben);
    kopfAktiv();
    if (S.auto && !akt.some(a => a && a.zustand && (a.zustand.falsch.length || a.zustand.geloest))) setTimeout(() => sprich(akt.filter(Boolean).map(a => a.hoer || a.f).join(". ")), 250);
    document.getElementById("zurueck").onclick = zurueck;
    document.getElementById("weiter").onclick = weiter;
    app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
        const a = akt[+b.dataset.s], i = +b.dataset.o, z = a.zustand, r = [].concat(a.r);
        if (z.geloest || z.gezeigt) return;
        if (r.includes(i)) { z.geloest = true; if (P.art === "duell" && !z.falsch.length) S.punkte.klasse++; ton(true); }
        else { z.falsch.push(i); ton(false);
            if (P.art === "duell") { S.punkte.ella++; z.ellaPunkt = true; z.gezeigt = true; } }
        zeigeAufgabe(P);
    });
    app.querySelectorAll("[data-zeig]").forEach(b => b.onclick = () => { const a = akt[+b.dataset.zeig]; a.zustand.gezeigt = true; zeigeAufgabe(P); });
    app.querySelectorAll("[data-sprich]").forEach(b => b.onclick = () => { const a = akt[+b.dataset.sprich]; const z = a.zustand; sprich((a.hoer || a.f) + (z.geloest || z.gezeigt ? ". " + (a.erkl || "") : a.optsVorlesen || a.nurBild ? "" : ". " + a.opts.join(", "))); });
}
let ac;
function ton(gut){ try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = "sine"; o.frequency.setValueAtTime(gut ? 520 : 260, t); o.frequency.exponentialRampToValueAtTime(gut ? 880 : 200, t + .18); g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.0001, t + .25);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26); } catch (e) {} }
function zeigeEnde(){
    const zwei = S.ks.length > 1, P = S.punkte, gespielt = P.klasse + P.ella > 0;
    const inner = `<div class="intro" style="gap:18px">
        ${gespielt ? `<div class="stand"><span class="kl">🧒 Klasse <b>${P.klasse}</b></span>:<span class="el"><b>${P.ella}</b> Ella 🦉</span></div><p>${P.klasse > P.ella ? "Ihr habt Ella geschlagen! 🎉" : P.klasse === P.ella ? "Unentschieden – stark!" : "Diesmal gewinnt Ella – nächstes Mal schafft ihr es!"}</p>` : ""}
        <div class="gross" style="font-size:clamp(1.6rem,4vw,2.6rem)">Das merke ich mir</div>
        ${S.themen.map((t, i) => `<div class="merke">${zwei ? `<span class="klasse-tag">Klasse ${S.ks[i]}</span><br>` : ""}${md(t.merke)}</div>`).join("")}
        <div class="gross" style="font-size:clamp(1.3rem,3vw,2rem);margin-top:8px">Wie gut kannst du das jetzt?</div>
        <div class="daumen">${[["sicher", "👍", "kann ich sicher"], ["bisschen", "👉", "ein bisschen"], ["noch", "👎", "übe ich noch"]].map(([w, e, t]) => `<button data-d="${w}"><span>${e}</span>${t}<b>${S.daumen[w] || ""}</b></button>`).join("")}</div>
        <p class="hinweis">Nächste Stunde wiederholen wir am Anfang: ${S.themen.map(t => "„" + esc(t.titel) + "“").join(" und ")}.</p></div>
        <div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button><button class="knopf" id="neu"><i class="fa-solid fa-rotate"></i> Neue Stunde</button></div>`;
    app.innerHTML = rahmen(inner);
    kopfAktiv();
    app.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { S.daumen[b.dataset.d] = (S.daumen[b.dataset.d] || 0) + 1; b.querySelector("b").textContent = S.daumen[b.dataset.d]; ton(true); });
    document.getElementById("zurueck").onclick = zurueck;
    document.getElementById("neu").onclick = () => { S = null; zeigeStart(); };
}
/* ======================= Fertige Stunde ======================= */
const KOENIG = /(äu|au|ei|eu|ie|[aeiouäöü])/i;
const silbenVon = w => String(w).split("-");
const koenigPos = silbe => { const m = KOENIG.exec(silbe); return m ? [m.index, m.index + m[0].length] : [0, 0]; };
// Wort als Silben: opt.boegen, opt.koenige (hervorheben), opt.tippen (Buchstaben antippbar), opt.luecken [Silbennummern], opt.gefuellt
function wortHtml(w, opt){
    opt = opt || {};
    return `<div class="silbenwort">${silbenVon(w).map((sil, si) => {
        const [a, b] = koenigPos(sil), luecke = (opt.luecken || []).includes(si + 1);
        let inner = "";
        if (luecke) { const gef = (opt.gefuellt || {})[si + 1]; inner = esc(sil.slice(0, a)) + `<span class="luecke${opt.jetzt === si + 1 ? " jetzt" : ""}">${gef ? esc(sil.slice(a, b)) : "&nbsp;"}</span>` + esc(sil.slice(b)); }
        else inner = [...sil].map((c, ci) => { const k = ci >= a && ci < b;
            return `<span class="buchst${opt.koenige && k ? " koenig" : ""}${opt.tippen ? " tipp" : ""}${(opt.gefunden || []).includes(si + ":" + ci) ? " gefunden" : ""}" data-b="${si}:${ci}" data-k="${k ? 1 : 0}">${esc(c)}</span>`; }).join("");
        return `<span class="silbe${opt.boegen ? " bogen" : ""}">${inner}</span>`;
    }).join("")}</div>`;
}
// ids: eine Stunde ("k1-silben") oder Mischklasse ("k1-silben,k2-silbenkoenige") – dann laufen beide Klassenstufen gemeinsam:
// gleiches Thema, an der Tafel abwechselnd Aufgaben für Klasse 1 und Klasse 2, jede Klasse hat ihr eigenes Blatt (⭐/⭐⭐).
function fertigStarten(ids){
    const teile = String(ids).split(",").map(id => (window.LA_STUNDEN || []).find(x => x.id === id.trim())).filter(Boolean);
    if (!teile.length) return;
    const misch = teile.length > 1, std = teile[0];
    document.body.classList.add("heft", (std.fach || "Deutsch") === "Mathe" ? "mathe" : "deutsch");
    const runden = Math.min(...teile.map(t => Math.min(t.tafel.length, t.blatt.stufen["1"].length)));
    const phasen = [["🔎", "Einstieg"], ["🦉", "Verstehen"]];
    for (let k = 0; k < runden; k++) phasen.push([["1️⃣", "2️⃣", "3️⃣", "4️⃣"][k] || "▶", "Runde " + (k + 1)]);
    phasen.push(["⭐", "Abschluss"]);
    const pro = misch ? 2 : (std.tafelProRunde || 4);   // Mischklasse: je Klasse 2 Tafel-Aufgaben pro Runde (abwechselnd)
    const folien = [];
    folien.push({ ph: 0, art: "einstieg", teil: 0 });
    teile.forEach((t, ti) => folien.push({ ph: 1, art: "erklaer", teil: ti }));
    folien.push({ ph: 1, art: "blatt" });
    for (let k = 0; k < runden; k++) {
        folien.push({ ph: 2 + k, art: "tafelintro", t: std.tafel[k], runde: k, teil: 0 });
        const reihen = teile.map((t, ti) => t.tafel[k].woerter.slice(0, pro).map((w, wi) => ({ ph: 2 + k, art: "tafel", t: t.tafel[k], w, teil: ti })));
        const alle = []; for (let i = 0; i < pro; i++) reihen.forEach(r => { if (r[i]) alle.push(r[i]); });
        alle.forEach((x, i) => { x.nr = i + 1; x.von = alle.length; folien.push(x); });
        folien.push({ ph: 2 + k, art: "blattaufg", ai: k });
        teile.forEach((t, ti) => folien.push({ ph: 2 + k, art: "kontrolle", ai: k, teil: ti }));
    }
    // ⚡ Ella-Blitz mit Aufgaben, die noch nicht dran waren
    const rest = []; teile.forEach((t, ti) => t.tafel.slice(0, runden).forEach(tt => tt.woerter.slice(pro).forEach(w => rest.push({ t: tt, w, teil: ti }))));
    const blitz = rest.sort(() => Math.random() - .5).slice(0, misch ? 6 : 5);
    if (blitz.length >= 3) { phasen.splice(phasen.length - 1, 0, ["⚡", "Ella-Blitz"]); folien.push({ ph: 2 + runden, art: "blitzintro" }); blitz.forEach((b, k) => folien.push({ ph: 2 + runden, art: "tafel", t: b.t, w: b.w, teil: b.teil, nr: k + 1, von: blitz.length, blitz: true })); }
    folien.push({ ph: phasen.length - 1, art: "ende" });
    S = { fertig: true, std, teile, misch, folien, phasen, sterne: 0, blitz: { klasse: 0, ella: 0 }, i: 0, zst: {}, auto: lade("lt-la-auto", false), daumen: {}, ks: teile.map(t => t.klasse), themen: [{ titel: std.titel }] };
    fZeige();
}
// Blatt einer bestimmten Klassenstufe bauen (S.std kurz umschalten)
function mitTeil(ti, fn){ const alt = S.std; S.std = S.teile[ti] || alt; try { return fn(); } finally { S.std = alt; } }
const klasseMarke = ti => S && S.misch ? `<span class="kl-marke k${S.teile[ti].klasse}">Klasse ${S.teile[ti].klasse}</span>` : "";
const F_PHASEN = [["🔎", "Einstieg"], ["🦉", "Verstehen"], ["🤝", "Gemeinsam üben"], ["✏️", "Arbeitsblatt"], ["✅", "Kontrolle"], ["⭐", "Abschluss"]];
function fRahmen(inner, oben){
    const f = S.folien[S.i];
    return kopf(S.misch ? `Klasse ${S.teile.map(t => t.klasse).join("/")} gemischt · ${S.teile.map(t => t.titel).join(" | ")}` : `Klasse ${S.std.klasse} · ${S.std.titel} · ${S.std.heft}`) +
        `<div class="phasen">${(S.phasen || F_PHASEN).map((p, k) => `<span class="phase${k === f.ph ? " an" : k < f.ph ? " war" : ""}"><i>${p[0]}</i>${p[1]}</span>`).join("")}${S.sterne != null ? `<span class="sternglas${S.neuStern ? " neu" : ""}" title="Sterne der Klasse">⭐ ${S.sterne}</span>` : ""}${f.blitz ? `<span class="sternglas blitz">Klasse ${S.blitz.klasse} : ${S.blitz.ella} 🦉</span>` : ""}</div>
        <div class="flaeche"><div class="tafel">${oben ? `<div class="oben">${oben}</div>` : ""}${inner}</div></div>`;
}
// Sternenglas: jede Tafel-Aufgabe, die die Klasse ohne Fehler und ohne „Lösung zeigen“ schafft, bringt einen Stern.
// Im Ella-Blitz bekommt sonst Ella den Punkt.
function sternPruefen(z, fertig){
    if (!fertig || z.gezaehlt) return; z.gezaehlt = true;
    const f = S.folien[S.i], gut = !z.zeig && !(z.falsch || []).length;
    if (f.blitz) { if (gut) S.blitz.klasse++; else S.blitz.ella++; fZeige(); return; }
    if (gut) { S.sterne++; S.neuStern = true; fZeige(); }
}
function fWeiter(){ const f = S.folien[S.i], z = S.zst[S.i] || {}; if (f.blitz && !z.gezaehlt) { z.gezaehlt = true; S.zst[S.i] = z; S.blitz.ella++; }   // übersprungen: Punkt für Ella
    if (S.i < S.folien.length - 1) { S.i++; fZeige(); } }
function fZurueck(){ if (S.i > 0) { S.i--; fZeige(); } }
const navi = (weiterText) => `<div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button><button class="knopf" id="weiter">${weiterText || "Weiter"} <i class="fa-solid fa-arrow-right"></i></button></div>`;
function fAktiv(){ kopfAktiv(); const w = document.getElementById("weiter"); if (w) w.onclick = fWeiter; const z = document.getElementById("zurueck"); if (z) z.onclick = fZurueck; }
function fZeige(){
    try { speechSynthesis.cancel(); } catch (e) {}
    setTimeout(() => { if (S) S.neuStern = false; }, 50);
    const f = S.folien[S.i], z = S.zst[S.i] = S.zst[S.i] || {};
    if (S.teile) S.std = S.teile[f.teil || 0];
    const std = S.std;
    const on = (id, fn) => { const e = document.getElementById(id); if (e) e.onclick = fn; };
    if (f.art === "einstieg") {
        const e = std.einstieg;
        app.innerHTML = fRahmen(`<div class="tafelaufgabe"><div class="auftrag">${esc(e.frage)}</div>
            ${e.wort ? `<div class="wortbild"><div class="bild">${e.bild}</div>${wortHtml(e.wort, { boegen: z.boegen, koenige: z.koenige })}</div>` : `<div class="wortbild">${e.bild ? `<div class="bild">${e.bild}</div>` : ""}<div class="bildtext">${md(e.text || "")}</div>${z.auf && e.loesung ? `<div class="loesung">${md(e.loesung)}</div>` : ""}</div>`}
            <div class="tools">${e.wort ? `<button id="sp"><i class="fa-solid fa-volume-high"></i> vorlesen</button><button id="b1">${z.boegen ? "✔ " : ""}Silbenbögen zeigen</button>${e.ohneKoenig ? "" : `<button id="b2">${z.koenige ? "✔ " : ""}Silbenkönige zeigen</button>`}` : `<button id="sp"><i class="fa-solid fa-volume-high"></i> vorlesen</button>${e.loesung ? `<button id="auf">${z.auf ? "✔ " : ""}Lösung zeigen</button>` : ""}`}</div></div>` + navi());
        fAktiv(); on("sp", () => sprich(e.wort ? silbenVon(e.wort).join("") : String(e.frage))); on("b1", () => { z.boegen = !z.boegen; fZeige(); }); on("b2", () => { z.koenige = !z.koenige; fZeige(); }); on("auf", () => { z.auf = !z.auf; fZeige(); });
        return;
    }
    if (f.art === "erklaer") {
        z.n = z.n || 0;
        const bsp = std.einstieg.wort;
        app.innerHTML = fRahmen(`${S.misch ? `<div style="text-align:center;margin-bottom:6px">${klasseMarke(f.teil)} <b>${esc(std.titel)}</b></div>` : ""}<div class="erkl">${ELLA}<div class="schritte">${std.erklaer.slice(0, z.n + 1).map((t, k) => `<div class="schritt${k === z.n ? " neu" : ""}">${md(t)}</div>`).join("")}
            ${z.n >= 1 && bsp ? `<div style="margin-top:6px">${wortHtml(bsp, { boegen: true, koenige: z.n >= 2 && !std.einstieg.ohneKoenig })}</div>` : ""}</div></div>
            ${z.n >= std.erklaer.length - 1 ? `<div class="merke" style="margin-top:14px">💡 ${md(std.merke)}</div>` : ""}
            <div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button><button class="knopf hell" id="sp"><i class="fa-solid fa-volume-high"></i></button>
            ${z.n < std.erklaer.length - 1 ? `<button class="knopf" id="mehr">Weiter erklären <i class="fa-solid fa-arrow-down"></i></button>` : `<button class="knopf honig" id="weiter">${S.misch && f.teil < S.teile.length - 1 ? "Jetzt Klasse " + S.teile[f.teil + 1].klasse : "Weiter"} <i class="fa-solid fa-arrow-right"></i></button>`}</div>`);
        fAktiv(); on("mehr", () => { z.n++; fZeige(); }); on("sp", () => sprich(std.erklaer[z.n]));
        return;
    }
    if (f.art === "tafelintro") {
        const rundeTxt = f.runde != null ? `Runde ${f.runde + 1} · erst zusammen an der Tafel, dann auf dem Blatt` : "";
        const sym = f.t.sym || { silben: "👏", koenig: "👑", luecke: "🔤", wahl: "👆", rechnen: "🧮" }[f.t.format];
        app.innerHTML = fRahmen(S.misch ? `<div class="intro"><div class="gross">Runde ${f.runde + 1}</div><div class="misch-runde">${S.teile.map((t, ti) => `<div>${klasseMarke(ti)}<b>${esc(t.tafel[f.runde].titel)}</b><span>${esc(t.tafel[f.runde].auftrag)}</span></div>`).join("")}</div><p class="hinweis">An der Tafel kommen die Klassen abwechselnd dran. Danach löst jede Klasse dieselbe Aufgabe auf ihrem Blatt.</p></div>` + navi("Los geht's") : `<div class="intro"><div class="gross">${sym} ${esc(f.t.titel)}</div><p>${esc(f.t.auftrag)}</p>${rundeTxt ? `<p class="runde-marke">${rundeTxt}</p>` : ""}<p class="hinweis">Genau so steht es gleich auch auf eurem Arbeitsblatt.</p></div>` + navi("Los geht's"));
        fAktiv(); return;
    }
    if (f.art === "tafel") {
        if (f.t.format === "wahl" || f.t.format === "rechnen") return fGenerisch(f, z, on);
        const [w, bild, lueckeDef] = f.w, oben = `<span>🤝 ${esc(f.t.titel)} · ${f.nr} von ${f.von}</span><span class="punkte">${Array.from({ length: f.von }, (_, k) => `<i class="${k < f.nr - 1 ? "an" : k === f.nr - 1 ? "jetzt" : ""}"></i>`).join("")}</span>`;
        const silben = silbenVon(w), n = silben.length, roh = silben.join("");
        let body = "", fertig = false;
        if (f.t.format === "silben") {
            fertig = !!z.ok;
            body = `<div class="wortbild"><div class="bild">${bild}</div>${wortHtml(w, { boegen: fertig, koenige: false })}</div>
                <div class="optionen">${[1, 2, 3, 4].map(k => `<button class="opt${fertig && k === n ? " richtig" : ""}${(z.falsch || []).includes(k) ? " falsch" : ""}" data-zahl="${k}"${fertig ? " disabled" : ""}>${k}</button>`).join("")}</div>
                ${fertig ? `<div class="loesung">🎉 ${esc(silben.join(" – "))} → ${n} ${n === 1 ? "Silbe" : "Silben"}</div>` : (z.falsch || []).length ? `<div class="nochmal">Nochmal schwingen!</div>` : ""}`;
        } else if (f.t.format === "koenig") {
            const alle = []; silben.forEach((sil, si) => { const [a, b] = koenigPos(sil); for (let c = a; c < b; c++) alle.push(si + ":" + c); });
            z.gef = z.gef || []; fertig = z.zeig || alle.every(x => z.gef.includes(x));
            body = `<div class="wortbild"><div class="bild">${bild}</div>${wortHtml(w, { boegen: true, tippen: !fertig, gefunden: fertig ? alle : z.gef })}</div>
                ${fertig ? `<div class="loesung">👑 ${silben.map(sil => { const [a, b] = koenigPos(sil); return esc(sil.slice(0, a)) + "<b style='color:#c0392b'>" + esc(sil.slice(a, b)) + "</b>" + esc(sil.slice(b)); }).join(" – ")}</div>` : `<div class="hinweis">Tippe in jeder Silbe den Silbenkönig an. Noch ${alle.filter(x => !z.gef.includes(x)).length}.</div>`}`;
        } else {
            const luecken = [].concat(lueckeDef || 1); z.gef = z.gef || {}; const jetzt = luecken.find(l => !z.gef[l]);
            fertig = !jetzt || z.zeig;
            body = `<div class="wortbild"><div class="bild">${bild}</div>${wortHtml(w, { luecken, gefuellt: fertig ? Object.fromEntries(luecken.map(l => [l, 1])) : z.gef, jetzt })}</div>
                ${fertig ? `<div class="loesung">🎉 ${esc(roh)}</div>` : `<div class="optionen">${["a", "e", "i", "o", "u"].map(v => `<button class="opt${(z.falsch || []).includes(jetzt + v) ? " falsch" : ""}" data-v="${v}"${(z.falsch || []).includes(jetzt + v) ? " disabled" : ""}>${v}</button>`).join("")}</div>${(z.falsch || []).length && !fertig ? `<div class="nochmal">Hör nochmal genau hin!</div>` : ""}`}`;
        }
        app.innerHTML = fRahmen(`<div class="tafelaufgabe">${klasseMarke(f.teil)}<div class="auftrag">${esc(f.t.auftrag)}</div>${body}
            <div class="tools"><button id="sp"><i class="fa-solid fa-volume-high"></i> Wort vorlesen</button>${fertig ? "" : `<button id="zeig">Lösung zeigen</button>`}</div></div>` + navi(fertig ? "Weiter" : "Überspringen"), oben);
        fAktiv();
        on("sp", () => sprich(roh)); on("zeig", () => { z.zeig = true; z.ok = true; fZeige(); });
        sternPruefen(z, fertig);
        if (S.auto && !z.gesprochen) { z.gesprochen = true; setTimeout(() => sprich(roh), 200); }
        app.querySelectorAll("[data-zahl]").forEach(b => b.onclick = () => { const k = +b.dataset.zahl; if (k === n) { z.ok = true; ton(true); } else { (z.falsch = z.falsch || []).push(k); ton(false); } fZeige(); });
        app.querySelectorAll(".buchst.tipp").forEach(b => b.onclick = () => { if (b.dataset.k === "1") { if (!z.gef.includes(b.dataset.b)) { z.gef.push(b.dataset.b); ton(true); } fZeige(); } else { b.classList.remove("falsch"); void b.offsetWidth; b.classList.add("falsch"); ton(false); } });
        app.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { const luecken = [].concat(lueckeDef || 1), jetzt = luecken.find(l => !z.gef[l]); const sil = silben[jetzt - 1], [a, c] = koenigPos(sil);
            if (sil.slice(a, c).toLowerCase() === b.dataset.v) { z.gef[jetzt] = 1; ton(true); } else { (z.falsch = z.falsch || []).push(jetzt + b.dataset.v); ton(false); } fZeige(); });
        return;
    }
    if (f.art === "blatt") {
        app.innerHTML = fRahmen(`<div class="intro"><div class="gross">📄 Arbeitsblatt austeilen</div>
            <p>${S.misch ? `Jede Klasse hat ihr eigenes Blatt: ${S.teile.map(t => "Klasse " + t.klasse).join(" und ")} – jeweils` : "Jedes Kind bekommt sein Blatt:"} <span class="stern">⭐</span> Grundlage oder <span class="stern">⭐⭐</span> für Profis.</p>
            <div class="ablauf-runden">${S.phasen.filter(p => /^Runde/.test(p[1])).map((p, k) => `<div><b>${p[0]}</b><span>🤝 an der Tafel üben</span><i>→</i><span>✏️ Aufgabe ${k + 1} auf dem Blatt</span><i>→</i><span>✅ vergleichen</span></div>`).join("")}${S.folien.some(x => x.blitz) ? `<div><b>⚡</b><span>Zum Schluss: Ella-Blitz – Klasse gegen Ella</span></div>` : ""}</div>
            <div class="reihe" style="margin-top:6px"><button class="knopf honig" id="druck1"><i class="fa-solid fa-print"></i> ${S.misch ? "Alle Blätter drucken" : "Blätter drucken"}</button>${S.teile.map((t, ti) => `<button class="knopf hell" data-zeig="${ti}:1">📓 ${S.misch ? "Kl. " + t.klasse + " " : "Blatt "}⭐</button><button class="knopf hell" data-zeig="${ti}:2">📓 ${S.misch ? "Kl. " + t.klasse + " " : "Blatt "}⭐⭐</button>`).join("")}</div>
            <p class="hinweis">Kein Drucker? Dann schreiben die Kinder ins Heft. Jede Blatt-Aufgabe erscheint später groß an der Tafel.</p></div>` + navi("Los geht's: Runde 1"));
        fAktiv(); on("druck1", () => blattDrucken(S.teile.flatMap((t, ti) => [ti + ":1", ti + ":2"])));
        app.querySelectorAll("[data-zeig]").forEach(b => b.onclick = () => { const [ti, st] = b.dataset.zeig.split(":"); blattZeigen(st, +ti); });
        return;
    }
    if (f.art === "blitzintro") {
        app.innerHTML = fRahmen(`<div class="intro"><div class="gross">⚡ Ella-Blitz</div><div style="font-size:clamp(3rem,10vh,6rem)">🦉</div>
            <p>Ella fordert euch heraus: ${S.folien.filter(x => x.blitz).length} schnelle Aufgaben.<br>Richtig beim ersten Versuch? <b>Punkt für die Klasse.</b> Sonst bekommt Ella den Punkt.</p></div>` + navi("Wir sind bereit!"));
        fAktiv(); return;
    }
    if (f.art === "blattaufg") {
        const teil = (st, ti) => { const d = document.createElement("div"); d.innerHTML = mitTeil(ti || 0, () => blattHtml(st)); const a = d.querySelectorAll(".ab-aufg")[f.ai]; return a ? a.outerHTML : ""; };
        z.st = z.st || {};
        const letzte = f.ai === Math.min(...S.teile.map(t => t.blatt.stufen["1"].length)) - 1;
        app.innerHTML = fRahmen(`<div class="tafelaufgabe" style="justify-content:flex-start;gap:14px">
            <div class="gross" style="font-size:clamp(1.5rem,3.6vw,2.6rem)">✏️ Jetzt ihr: Aufgabe ${f.ai + 1} auf dem Blatt</div>
            <div class="auftrag">Genau wie eben an der Tafel – jetzt allein. Wer fertig ist, liest seine Lösungen leise noch einmal.${letzte && S.std.blatt.extra ? " Profis machen danach die Extra-Aufgabe unten auf dem Blatt." : ""}${S.misch ? " Jede Klasse arbeitet auf ihrem eigenen Blatt." : ""}</div>
            <div class="blatt-ausschnitte">${S.misch
                ? S.teile.map((t, ti) => { const st = z.st[ti] || "1"; return `<div class="ausschnitt"><div class="stufe">${klasseMarke(ti)} <button class="mini${st === "1" ? " an" : ""}" data-st="${ti}:1">⭐</button><button class="mini${st === "2" ? " an" : ""}" data-st="${ti}:2">⭐⭐</button></div><div class="a4 klein">${teil(st, ti)}</div></div>`; }).join("")
                : ["1", "2"].map(st => `<div class="ausschnitt"><div class="stufe">${st === "1" ? "⭐ Grundlage" : "⭐⭐ Profis"}</div><div class="a4 klein">${teil(st, 0)}</div></div>`).join("")}</div>
            <div class="tools"><button id="uhr">⏱️ ${z.ende ? "läuft …" : "5 Minuten stoppen"}</button></div><div class="uhr" id="uhrAnz"></div></div>` + navi("Vergleichen"), `<span>✏️ Runde ${f.ai + 1} · Arbeitsblatt</span>`);
        fAktiv();
        const anz = () => { const el = document.getElementById("uhrAnz"); if (!el || !z.ende) return; const r = Math.max(0, Math.round((z.ende - Date.now()) / 1000)); el.textContent = r ? `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}` : "⏰ Zeit ist um!"; if (r) setTimeout(anz, 500); else ton(true); };
        on("uhr", () => { z.ende = Date.now() + 5 * 60000; fZeige(); }); anz();
        app.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { const [ti, st] = b.dataset.st.split(":"); z.st[ti] = st; fZeige(); });
        return;
    }
    if (f.art === "kontrolle") {
        z.offen = z.offen || {};
        const loes = (a, w) => { if (a.format === "wahl") return md(String(w[0]).replace(/\n/g, " ")) + " → <b>" + esc(ohneSt(w[1].find(istSt))) + "</b>"; if (a.format === "rechnen") return esc(String(w[0]).replace("?", "▢")) + " → <b>" + esc(w[1]) + "</b>";
            const [wort, , l] = w, sil = silbenVon(wort);
            if (a.format === "silben") return esc(sil.join(" – ")) + ` <b>${sil.length}</b>`;
            const markiert = (nur) => sil.map((x, si) => { const [p, q] = koenigPos(x); return (nur && !nur.includes(si + 1)) ? esc(x) : esc(x.slice(0, p)) + "<b style='color:#c0392b'>" + esc(x.slice(p, q)) + "</b>" + esc(x.slice(q)); }).join(a.format === "luecke" ? "" : " – ");
            return a.format === "luecke" ? markiert([].concat(l || 1)) : markiert(); };
        const a1 = std.blatt.stufen["1"][f.ai], a2 = std.blatt.stufen["2"][f.ai];
        app.innerHTML = fRahmen(`<div class="tafelaufgabe" style="justify-content:flex-start">${klasseMarke(f.teil)}<div class="auftrag">✅ ${S.misch ? "Klasse " + std.klasse + ": v" : "V"}ergleicht Aufgabe ${f.ai + 1} mit eurem Blatt. Tippt auf ein Feld, um die Lösung aufzudecken.<br><span class="ampel-hinweis">Danach malt jedes Kind seinen Kreis neben Aufgabe ${f.ai + 1} an: 🟢 alles richtig · 🟡 fast · 🔴 übe ich noch</span></div>
            <div class="kontrolle">${[["1", a1], ["2", a2]].map(([st, a]) => `<div><h3><span class="stern">${st === "1" ? "⭐" : "⭐⭐"}</span> Aufgabe ${f.ai + 1}: ${esc(a.text)}</h3>
                <div class="zeilen">${a.woerter.map((w, k) => `<span class="${z.offen[st + k] || z.alle ? "" : "verdeckt"}" data-auf="${st + k}">${loes(a, w)}</span>`).join("")}</div></div>`).join("")}</div>
            <div class="tools"><button id="alle">Alle Lösungen zeigen</button></div></div>` + navi(), `<span>✅ Kontrolle · Aufgabe ${f.ai + 1} von ${std.blatt.stufen["1"].length}</span>`);
        fAktiv(); on("alle", () => { z.alle = true; fZeige(); });
        app.querySelectorAll("[data-auf]").forEach(e => e.onclick = () => { z.offen[e.dataset.auf] = true; fZeige(); });
        return;
    }
    // Abschluss
    app.innerHTML = fRahmen(`<div class="intro" style="gap:18px"><div class="ergebnis-reihe"><div class="ergebnis">⭐ <b>${S.sterne}</b><span>Sterne für die Klasse</span></div>${S.folien.some(x => x.blitz) ? `<div class="ergebnis">⚡ <b>${S.blitz.klasse} : ${S.blitz.ella}</b><span>${S.blitz.klasse > S.blitz.ella ? "Ihr habt Ella geschlagen!" : S.blitz.klasse === S.blitz.ella ? "Unentschieden mit Ella!" : "Ella gewinnt – nächstes Mal ihr!"}</span></div>` : ""}</div>
        <div class="gross" style="font-size:clamp(1.6rem,4vw,2.6rem)">Das merke ich mir</div>${S.teile.map((t, ti) => `<div class="merke">${klasseMarke(ti)} 💡 ${md(t.merke)}</div>`).join("")}
        <div class="gross" style="font-size:clamp(1.3rem,3vw,2rem);margin-top:8px">Wie gut kannst du das jetzt?</div>
        <div class="daumen">${[["sicher", "👍", "kann ich sicher"], ["bisschen", "👉", "ein bisschen"], ["noch", "👎", "übe ich noch"]].map(([w, e, t]) => `<button data-d="${w}"><span>${e}</span>${t}<b>${S.daumen[w] || ""}</b></button>`).join("")}</div></div>
        <div class="reihe"><button class="knopf hell" id="zurueck"><i class="fa-solid fa-arrow-left"></i></button>${DIREKT ? `<button class="knopf" id="gehalten"><i class="fa-solid fa-check"></i> Stunde gehalten – zurück zum Heft</button>` : `<button class="knopf" id="neu"><i class="fa-solid fa-house"></i> Zur Auswahl</button>`}</div>`);
    fAktiv();
    on("gehalten", async () => { try { for (const t of S.teile) await fetch("lernangebot2.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ std: t.id, gehalten: true }) }); } catch (e) {}
        location.href = "lernangebot2.php#heft/" + (S.misch ? "12" : std.klasse) + "/" + ((std.fach || "Deutsch") === "Mathe" ? "mathe" : (std.fach === "Lernen lernen" ? "lernen" : "deutsch")); });
    app.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { S.daumen[b.dataset.d] = (S.daumen[b.dataset.d] || 0) + 1; b.querySelector("b").textContent = S.daumen[b.dataset.d]; ton(true); });
    on("neu", () => { if (DIREKT && history.length > 1) history.back(); else { S = null; zeigeStart(); } });
}
/* ---------- allgemeine Formate: wahl (Frage + Antworten, * = richtig) · rechnen (Aufgabe + Ergebnis) ---------- */
const istSt = o => /^\*/.test(String(o)), ohneSt = o => String(o).replace(/^\*/, "");
const nurEmoji = t => /^[\p{Extended_Pictographic}\uFE0F\u200D\s]+$/u.test(String(t));
function fGenerisch(f, z, on){
    const oben = `<span>🤝 ${esc(f.t.titel)} · ${f.nr} von ${f.von}</span><span class="punkte">${Array.from({ length: f.von }, (_, k) => `<i class="${k < f.nr - 1 ? "an" : k === f.nr - 1 ? "jetzt" : ""}"></i>`).join("")}</span>`;
    let frage, opts, richtig, bild;
    if (f.t.format === "wahl") { [frage, opts, bild] = f.w; richtig = ohneSt(opts.find(istSt)); z.opts = z.opts || mischen(opts.map(ohneSt)); }
    else { [frage, richtig, bild] = f.w; richtig = String(richtig); const n = +richtig; z.opts = z.opts || (isNaN(n) ? [richtig] : mischen([n, n + 1, Math.max(0, n - 1) === n ? n + 2 : n - 1].map(String))); }
    const fertig = !!z.ok;
    const frageHtml = String(frage).split("\n").map(t => `<div class="${nurEmoji(t) ? "bildzeile" : "bildtext"}">${md(fertig && f.t.format === "rechnen" ? t.replace("?", "**" + richtig + "**") : t)}</div>`).join("");
    app.innerHTML = fRahmen(`<div class="tafelaufgabe">${klasseMarke(f.teil)}<div class="auftrag">${esc(f.t.auftrag)}</div>
        <div class="wortbild">${bild ? `<div class="bild">${bild}</div>` : ""}${frageHtml}</div>
        <div class="optionen">${z.opts.map(o => `<button class="opt${nurEmoji(o) ? " emoji" : ""}${fertig && o === richtig ? " richtig" : ""}${(z.falsch || []).includes(o) ? " falsch" : ""}" data-o="${esc(o)}"${fertig || (z.falsch || []).includes(o) ? " disabled" : ""}>${esc(o)}</button>`).join("")}</div>
        ${fertig ? `<div class="loesung">🎉 Richtig!</div>` : (z.falsch || []).length ? `<div class="nochmal">Schaut noch einmal genau hin!</div>` : ""}
        <div class="tools"><button id="sp"><i class="fa-solid fa-volume-high"></i> vorlesen</button>${fertig ? "" : `<button id="zeig">Lösung zeigen</button>`}</div></div>` + navi(fertig ? "Weiter" : "Überspringen"), oben);
    fAktiv();
    const vorlesen = () => sprich(String(frage).replace(/\*\*/g, "").replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").replace("?", "wie viel").replace(/−/g, " minus ").replace(/\+/g, " plus ") + (z.opts.every(o => !nurEmoji(o)) && f.t.format === "wahl" ? ". " + z.opts.join(", ") : ""));
    on("sp", vorlesen); on("zeig", () => { z.zeig = true; z.ok = true; fZeige(); });
    sternPruefen(z, fertig);
    if (S.auto && !z.gesprochen) { z.gesprochen = true; setTimeout(vorlesen, 200); }
    app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { const o = b.dataset.o; if (o === richtig) { z.ok = true; ton(true); } else { (z.falsch = z.falsch || []).push(o); ton(false); } fZeige(); });
}
function mischen(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* ---------- Arbeitsblatt (A4, Grundschrift) ---------- */
function blattHtml(stufe){
    const std = S.std, B = std.blatt, aufg = B.stufen[stufe];
    const teil = (a, k) => {
        let raster;
        if (a.format === "silben") raster = a.woerter.map(([w, b]) => `<div class="ab-wort"><span class="em">${b}</span><span class="bogenplatz">${esc(silbenVon(w).join(""))}</span><span class="ab-kasten"></span></div>`).join("");
        else if (a.format === "koenig") raster = a.woerter.map(([w, b]) => `<div class="ab-wort"><span class="em">${b}</span><span>${esc(silbenVon(w).join(" – "))}</span></div>`).join("");
        else if (a.format === "wahl") raster = a.woerter.map(([fr, opts, b]) => `<div class="ab-wahl">${b ? `<span class="em">${b}</span>` : ""}<span class="ab-frage${nurEmoji(String(fr).replace(/\n/g, " ")) ? " em2" : ""}">${md(String(fr).replace(/\n/g, " "))}</span><span class="ab-opts">${opts.map(o => `<span class="${nurEmoji(ohneSt(o)) ? "em" : ""}">${esc(ohneSt(o))}</span>`).join("")}</span></div>`).join("");
        else if (a.format === "rechnen") raster = a.woerter.map(([fr, , b]) => `<div class="ab-wort">${b ? `<span class="em">${b}</span>` : ""}<span>${esc(String(fr)).replace("?", '<span class="ab-feld"></span>')}</span>${/\?/.test(fr) ? "" : '<span class="ab-feld"></span>'}</div>`).join("");
        else raster = a.woerter.map(([w, b, l]) => { const lu = [].concat(l || 1); return `<div class="ab-wort"><span class="em">${b}</span><span>${silbenVon(w).map((sil, si) => { if (!lu.includes(si + 1)) return esc(sil); const [p, q] = koenigPos(sil); return esc(sil.slice(0, p)) + '<span class="ab-luecke"></span>' + esc(sil.slice(q)); }).join("")}</span></div>`; }).join("");
        return `<div class="ab-aufg"><h2><b>${k + 1}</b><span class="ab-text">${esc(a.text)}</span><span class="ab-ampel" title="Nach dem Vergleichen anmalen"><i></i><i></i><i></i></span></h2><div class="ab-raster${a.format === "wahl" ? " eins" : ""}">${raster}</div></div>`;
    };
    return `<div class="a4"><div class="ab-kopf"><h1>${esc(B.titel)}</h1><div class="meta">${esc(std.fach || "Deutsch")} · Klasse ${std.klasse}<br><span class="stern" style="font-size:14pt">${stufe === "1" ? "⭐" : "⭐⭐"}</span></div></div>
        <div class="ab-name"><span>Name:</span><span style="flex:.6">Datum:</span></div>
        <div class="ab-inhalt">${aufg.map(teil).join("")}${stufe === "2" && B.extra ? `<div class="ab-extra">⭐ ${esc(B.extra)}<i></i></div>` : ""}</div></div>`;
}
function passen(wurzel){ wurzel.querySelectorAll(".a4").forEach(a => { let f = 1; a.style.setProperty("--f", f);
    const ueber = () => a.scrollHeight > a.clientHeight + 1 || [...a.querySelectorAll(".ab-aufg")].some(x => x.scrollHeight > x.clientHeight + 2);
    while (ueber() && f > .55) { f = Math.round((f - .05) * 100) / 100; a.style.setProperty("--f", f); } }); }
function blattDrucken(stufen){
    let d = document.getElementById("druck"); if (!d) { d = document.createElement("div"); d.id = "druck"; document.body.appendChild(d); }
    d.innerHTML = stufen.map(x => { const [ti, st] = String(x).includes(":") ? String(x).split(":") : [S.teile ? S.teile.indexOf(S.std) : 0, x]; return S.teile ? mitTeil(+ti, () => blattHtml(st)) : blattHtml(st); }).join("");
    d.style.cssText = "display:block;position:absolute;left:-9999px;top:0"; passen(d); d.style.cssText = "";
    window.print();
}
function blattZeigen(stufe, ti){
    if (ti == null) ti = S.teile ? S.teile.indexOf(S.std) : 0;
    const o = document.createElement("div"); o.className = "ueber";
    o.innerHTML = `<div class="leiste"><button class="knopf hell" data-zu="1">Schließen</button><button class="knopf honig" data-dr="1"><i class="fa-solid fa-print"></i> Drucken</button></div>${S.teile ? mitTeil(ti, () => blattHtml(stufe)) : blattHtml(stufe)}`;
    document.body.appendChild(o);
    passen(o);
    const zf = Math.min(1.6, (innerWidth - 20) / 794); o.querySelectorAll(".a4").forEach(a => a.style.zoom = zf.toFixed(3));
    o.onclick = e => { if (e.target === o || e.target.closest("[data-zu]")) o.remove(); else if (e.target.closest("[data-dr]")) blattDrucken([ti + ":" + stufe]); };
}

window.__laZustand = () => S;   // nur zum Testen
// Direktstart aus Lernangebot 2.0: lernangebot-stunde.php?std=<id>
const DIREKT = new URLSearchParams(location.search).get("std");
addEventListener("keydown", e => { if (!S || e.target.closest("input,textarea")) return; if (e.key === "ArrowRight" || e.key === "PageDown") weiter(); if (e.key === "ArrowLeft" || e.key === "PageUp") zurueck(); });

if (DIREKT && DIREKT.split(",").every(id => (window.LA_STUNDEN || []).some(x => x.id === id))) { fertigStarten(DIREKT); const ph = new URLSearchParams(location.search).get("phase"); if (ph) { const k = S.folien.findIndex(x => x.art === ph); if (k >= 0) { S.i = k; fZeige(); } } } else zeigeStart();
})();
</script>
</body>
</html>
