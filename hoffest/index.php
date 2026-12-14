<?php
/* Hoffest-Planer (Lernwerkstatt) – Bereich im Leuchtturm.
   Lehrkraft: angemeldet im Leuchtturm oder Gast mit Freigabe „hoffest“ → darf alles.
   Schüler: mit dem Hoffest-Code (Kurzlink …/h?CODE) → abhaken, Namen eintragen, Neues hinzufügen. */
require __DIR__ . "/lib.php";
header("Cache-Control: no-store");
header("X-Robots-Tag: noindex");
$fehler = false;
$eingabe = $_GET["c"] ?? ($_POST["code"] ?? null);
if ($eingabe !== null && hash_equals(hf_lehrerCode(), hf_codeNorm($eingabe))) { hf_lehrerMerken(); header("Location: ./"); exit; }
if ($eingabe !== null && !hf_lehrkraft()) {
    if (hash_equals(hf_code(), hf_codeNorm($eingabe))) { $_SESSION["hf_code"] = hf_code(); hf_codeMerken(); header("Location: ./"); exit; }
    usleep(700000); $fehler = true;
}
$lehrkraft = hf_lehrkraft();
if ($lehrkraft) hf_lkSetzen();
if (!$lehrkraft && !hf_schueler()):
$g = lt_gast();
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Hoffest-Planer</title>
<meta name="theme-color" content="#2f4a1f">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="manifest" href="manifest.php">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Hoffest">
<script>if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{scope:"./"}).catch(()=>{}));</script>
<link rel="stylesheet" href="../marke/mewe.css">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#2f4a1f;color:#fff;font:17px/1.5 "Nunito",system-ui,sans-serif;padding:20px}
.box{width:100%;max-width:400px;text-align:center}
h1{font-family:"Fraunces",Georgia,serif;font-weight:600;font-size:34px;line-height:1.1;margin:10px 0 6px}
p{color:#d3e0c2;margin:0 0 18px;font-weight:700}
input{width:100%;font:800 30px "Nunito",sans-serif;text-align:center;letter-spacing:.2em;text-transform:uppercase;padding:12px;border-radius:14px;border:2px solid #557428;background:#fff;color:#2f4a1f}
input:focus{outline:3px solid #d9a23f;outline-offset:2px}
button{width:100%;margin-top:12px;min-height:52px;border:0;border-radius:14px;background:#d9a23f;color:#2a1d00;font:900 18px "Nunito",sans-serif;cursor:pointer}
.fehler{color:#ffc9b8;font-weight:800;margin:12px 0 0}
.info{background:rgba(255,255,255,.12);border-radius:12px;padding:10px 12px;color:#fff;font-weight:600;font-size:15px;text-align:left}
.lk{display:block;margin-top:22px;color:#d3e0c2;font-weight:700;font-size:15px}
</style>
</head>
<body>
<form class="box" method="post">
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#d9a23f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21V6"/><path d="M12 9c-2-.3-3.2-1.8-3.2-3.8 2 .2 3.2 1.6 3.2 3.8zM12 9c2-.3 3.2-1.8 3.2-3.8-2 .2-3.2 1.6-3.2 3.8zM12 13c-2-.3-3.2-1.8-3.2-3.8 2 .2 3.2 1.6 3.2 3.8zM12 13c2-.3 3.2-1.8 3.2-3.8-2 .2-3.2 1.6-3.2 3.8zM12 17c-2-.3-3.2-1.8-3.2-3.8 2 .2 3.2 1.6 3.2 3.8zM12 17c2-.3 3.2-1.8 3.2-3.8-2 .2-3.2 1.6-3.2 3.8z"/></svg>
  <h1>Hoffest-Planer</h1>
  <p>Gib den Code ein, der an der Tafel steht.<br><span style="font-weight:600;font-size:15px">Lehrkräfte: euren Lehrer-Code eingeben.</span></p>
  <?php if ($g): ?><p class="info">Du bist mit deinem Leuchtturm-Zugang angemeldet, aber der Hoffest-Planer ist dafür noch nicht freigegeben. Melanie schaltet ihn unter <b>Zugänge</b> mit dem Haken „Hoffest-Planer“ frei – danach geht es ohne Code.</p><?php endif; ?>
  <input name="code" maxlength="10" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Hoffest-Code" required autofocus>
  <button type="submit">Planer öffnen</button>
  <?php if ($fehler): ?><p class="fehler" role="alert">Der Code stimmt nicht. Schau noch einmal an die Tafel.</p><?php endif; ?>
  <?php if (!$g): ?><a class="lk" href="../gast.php">Lehrkraft? Mit dem Leuchtturm-Zugang anmelden</a><?php endif; ?>
</form>
</body>
</html>
<?php exit; endif;
$HF = ["lehrer" => $lehrkraft, "owner" => hf_owner(), "lcode" => $lehrkraft ? hf_lehrerCode() : "", "code" => $lehrkraft ? hf_code() : "", "kurz" => hf_basisUrl() . "/h", "leuchtturm" => !empty($_SESSION["leuchtturm_eingeloggt"]) ? "../index.php" : ($lehrkraft ? "../gast.php" : "")];
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Hoffest 2027 · Planung</title>
<meta name="theme-color" content="#2f4a1f">
<meta name="robots" content="noindex">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="manifest" href="manifest.php">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Hoffest">
<script>if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{scope:"./"}).catch(()=>{}));</script>
<link rel="stylesheet" href="../marke/mewe.css">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<style>
:root{
  --gruen:#557428; --tief:#2f4a1f; --blatt:#7a9a4a; --hell:#edf2e3;
  --papier:#f7f4ec; --karte:#fffdf8; --linie:#e3dccb; --text:#26302a; --grau:#6c7468;
  --stroh:#d9a23f; --erde:#8a6a4b; --rot:#b4473a; --rot-hell:#f6e1dc;
  --r:18px; --schatten:0 1px 2px rgba(40,50,30,.06),0 6px 22px rgba(40,50,30,.07);
  --serif:"Fraunces",Georgia,serif; --sans:"Nunito",system-ui,-apple-system,"Segoe UI",sans-serif;
}
*{box-sizing:border-box}
html,body{margin:0}
body{font-family:var(--sans);color:var(--text);background:var(--papier);font-size:17px;line-height:1.45;-webkit-font-smoothing:antialiased}
body::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.5;z-index:-1;
  background:radial-gradient(1200px 500px at 10% -10%,#e6eedc 0,transparent 60%),radial-gradient(900px 400px at 110% 0,#f3e6c8 0,transparent 55%)}
button{font:inherit;color:inherit;cursor:pointer}
input,select,textarea{font:inherit;color:inherit}
svg.i{width:1.15em;height:1.15em;vertical-align:-.2em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}

/* Kopf */
header.top{position:sticky;top:0;z-index:20;background:rgba(246,242,232,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--linie)}
.top-in{max-width:1500px;margin:0 auto;padding:10px 20px 0;display:flex;flex-direction:column;gap:8px}
.top-row{display:flex;align-items:center;gap:12px}
.brand{display:flex;align-items:center;gap:10px;font-family:var(--serif);font-weight:650;font-size:1.25rem;color:var(--tief);letter-spacing:-.01em}
.brand .mark{width:34px;height:34px;border-radius:10px;background:var(--gruen);display:grid;place-items:center;color:#fff}
.brand small{display:block;font-family:var(--sans);font-weight:600;font-size:.72rem;color:var(--grau);letter-spacing:.06em;text-transform:uppercase}
.top-actions{margin-left:auto;display:flex;gap:6px;align-items:center}
.ibtn{border:1px solid var(--linie);background:var(--karte);border-radius:12px;height:40px;padding:0 12px;display:inline-flex;align-items:center;gap:7px;font-weight:650;font-size:.9rem}
.ibtn:hover{border-color:#cfc6b1}
a.ibtn{color:var(--tief);text-decoration:none}
.ibtn.on{background:var(--tief);color:#fff;border-color:var(--tief)}
.sync{font-size:.78rem;color:var(--grau);display:flex;align-items:center;gap:6px;white-space:nowrap}
.sync i{width:8px;height:8px;border-radius:50%;background:var(--blatt);display:inline-block}
.sync.local i{background:var(--stroh)} .sync.err i{background:var(--rot)}
nav.tabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;margin:0 -4px}
nav.tabs::-webkit-scrollbar{display:none}
nav.tabs button{border:0;background:none;padding:10px 14px 12px;font-weight:700;font-size:.95rem;color:var(--grau);border-bottom:3px solid transparent;white-space:nowrap;display:flex;align-items:center;gap:7px}
nav.tabs button.on{color:var(--tief);border-bottom-color:var(--stroh)}
main{max-width:1500px;margin:0 auto;padding:22px 20px 40px}

/* Karten */
.card{background:var(--karte);border:1px solid var(--linie);border-radius:var(--r);box-shadow:var(--schatten);padding:20px}
.card h2{font-family:var(--serif);font-weight:620;font-size:1.3rem;margin:0 0 14px;color:var(--tief);display:flex;align-items:center;gap:10px;letter-spacing:-.01em}
.card h2 .sp{margin-left:auto}
.hint{color:var(--grau);font-size:.88rem}
.grid{display:grid;gap:18px}
.g-start{grid-template-columns:1.25fr 1fr 1fr}
@media(max-width:1100px){.g-start{grid-template-columns:1fr 1fr}}
@media(max-width:720px){.g-start{grid-template-columns:1fr}}

/* Hero */
.hero{display:grid;grid-template-columns:1fr auto auto;gap:22px;align-items:center;padding:24px 26px;margin-bottom:18px;
  background:linear-gradient(135deg,#2f4a1f 0%,#46622a 55%,#557428 100%);color:#fff;border:0;position:relative;overflow:hidden}
.hero .eyebrow{font-size:.78rem;font-weight:750;letter-spacing:.12em;text-transform:uppercase;color:#cfe3c6}
.hero h1{font-family:var(--serif);font-weight:640;font-size:clamp(2rem,4.2vw,3.2rem);margin:2px 0 4px;letter-spacing:-.02em;line-height:1.05}
.hero p{margin:0;color:#e4efdd;font-size:1.05rem}
.hero .scene{position:absolute;right:-10px;bottom:-6px;width:420px;opacity:.13;pointer-events:none}
.count{text-align:center;position:relative}
.count b{display:block;font-family:var(--serif);font-size:clamp(2.4rem,5vw,3.6rem);font-weight:650;line-height:1;font-variant-numeric:tabular-nums}
.count span{font-size:.85rem;color:#d7e8cf;font-weight:650}
.ring{position:relative;width:118px;height:118px}
.ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.ring .lbl{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font-weight:800;font-size:1.5rem;line-height:1}
.ring .lbl small{display:block;font-size:.7rem;font-weight:650;color:#d7e8cf;margin-top:3px}
@media(max-width:720px){.hero{grid-template-columns:1fr 1fr;padding:20px}.hero>div:first-child{grid-column:1/-1}.ring{width:96px;height:96px;justify-self:end}}

/* Fahrplan */
.fahrplan{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(230px,1fr);gap:12px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory}
.monat{scroll-snap-align:start;background:#faf7ef;border:1px solid var(--linie);border-radius:14px;padding:12px;min-height:120px;display:flex;flex-direction:column;gap:6px}
.monat.jetzt{background:#fff8e6;border-color:#e8cf95;box-shadow:inset 0 3px 0 var(--stroh)}
.monat.fest{background:var(--hell);border-color:#c5d8bd}
.monat h3{margin:0 0 4px;font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;color:var(--grau);display:flex;justify-content:space-between;align-items:baseline}
.monat h3 b{font-family:var(--serif);text-transform:none;letter-spacing:0;font-size:1.15rem;color:var(--tief)}
.fahrplan{align-items:start;grid-auto-columns:minmax(255px,1fr)}
.fahrplan .task{padding:7px 4px;gap:9px}
.fahrplan .task .tx{font-size:.93rem;font-weight:650;line-height:1.35;hyphens:auto;-webkit-hyphens:auto}
.fahrplan .chk{width:23px;height:23px;border-radius:7px}
.fahrplan .meta{gap:4px}.fahrplan .pill{font-size:.74rem;padding:1px 8px}
.g-kacheln{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin-bottom:18px}
.kachel{border:1px solid var(--linie);background:var(--karte);border-radius:16px;box-shadow:var(--schatten);padding:14px;text-align:left;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto auto;column-gap:12px;row-gap:3px;align-items:center;transition:.15s;min-width:0}
.kachel:hover{transform:translateY(-2px);border-color:#d5ccb4}
.kachel .bico{grid-row:1/3}
.kachel .kn{font-weight:800;line-height:1.2;color:var(--tief)}
.kachel .kz{font-size:.82rem;color:var(--grau);font-weight:650}.kachel .kz b{color:var(--text)}
.kachel .bar{grid-column:1/-1;margin-top:8px}
.g-todo{grid-template-columns:2.4fr 1fr;margin-bottom:18px}
@media(max-width:900px){.g-todo{grid-template-columns:1fr}}
.todo-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));column-gap:14px}
.todo-karte{background:linear-gradient(180deg,#fff6df 0%,#fffdf8 140px);border:2px solid #e6c77f;box-shadow:0 2px 4px rgba(120,90,20,.08),0 12px 34px rgba(120,90,20,.14)}
.todo-karte h2{font-size:clamp(1.5rem,2.6vw,2rem);align-items:center;flex-wrap:wrap;margin-bottom:16px}
.todo-karte h2 small{display:block;font:800 .72rem var(--sans);letter-spacing:.1em;text-transform:uppercase;color:#9a6f12;margin-bottom:2px}
.todo-ico{width:52px;height:52px;border-radius:15px;background:var(--stroh);color:#fff;display:grid;place-items:center;flex:none}.todo-ico svg{width:28px;height:28px}
.todo-zahl{font:800 .85rem var(--sans);background:#fff;border:1px solid #e6c77f;color:#86621b;border-radius:999px;padding:4px 12px}
.todo-karte .task{background:#fff;border:1px solid #eee3c6;border-radius:14px;padding:12px;margin-bottom:10px}
.todo-karte .task .tx{font-size:1.08rem}
.todo-karte .chk{width:30px;height:30px;border-radius:9px}
.todo-karte .todo-l{column-gap:12px}
.mnav{display:inline-flex;gap:4px}.mnav button{width:36px;height:36px;border-radius:10px;border:1px solid var(--linie);background:var(--karte);font-size:1.2rem;font-weight:800;color:var(--tief)}
.mnav button:disabled{opacity:.35;cursor:default}
.card h2 .btn{padding:8px 12px;font-family:var(--sans);font-size:.92rem;letter-spacing:0}
@media(max-width:520px){.g-kacheln{grid-template-columns:1fr 1fr;gap:8px}.kachel{padding:11px;grid-template-columns:1fr;column-gap:0}.kachel .bico{grid-row:auto;width:34px;height:34px;margin-bottom:4px}.kachel .kn{font-size:.92rem}.todo-l{grid-template-columns:1fr}.card h2 .btn .lt{display:none}}
.g-plan{grid-template-columns:minmax(0,2.2fr) minmax(0,1fr)}
@media(max-width:1000px){.g-plan{grid-template-columns:1fr}}
.karte-platz,.karte{height:min(68vh,720px);border-radius:14px;overflow:hidden;background:#dfe3d6}
.karte-platz{position:relative}.karte{height:100%}
.karte-card.vollbild{position:fixed;inset:0;z-index:45;border-radius:0;display:flex;flex-direction:column}
.karte-card.vollbild .karte-platz{flex:1;height:auto}
.sp-suche{display:flex;gap:8px;margin-bottom:10px}.sp-suche input{flex:1;min-width:0;border:1.5px solid var(--linie);border-radius:12px;padding:10px 12px;font-size:1rem}
.sp-chips{display:flex;flex-wrap:wrap;gap:6px}.sp-chips .chip{font-size:.84rem;padding:6px 11px}
.griff{width:26px;height:26px;border-radius:50%;background:#fff;border:4px solid #d9a23f;box-shadow:0 2px 8px rgba(0,0,0,.45);cursor:move}
.mk{display:flex;flex-direction:column;align-items:center;width:34px;cursor:grab}
.mk-i{width:34px;height:34px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.45)}
.mk-i svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.mk-i b{font-size:.62rem;letter-spacing:.02em}
.mk-l{margin-top:3px;white-space:nowrap;background:rgba(255,255,255,.94);color:#1f2a1f;font:800 12px/1.2 var(--sans);padding:2px 7px;border-radius:7px;box-shadow:0 1px 4px rgba(0,0,0,.3);max-width:180px;overflow:hidden;text-overflow:ellipsis}
.leaflet-container{font-family:var(--sans)}.leaflet-control-layers{border-radius:10px!important}
@media(max-width:720px){.karte-platz,.karte{height:62vh}}
.g-kontakte{grid-template-columns:repeat(auto-fill,minmax(310px,1fr))}
.kontakt h3{margin:0;font-family:var(--serif);font-weight:620;font-size:1.2rem;color:var(--tief);overflow-wrap:anywhere}
.kdaten{display:flex;flex-direction:column;gap:6px;margin:12px 0;font-size:.95rem}
.kdaten>div{display:flex;gap:8px;align-items:flex-start;min-width:0}.kdaten svg{color:var(--grau);margin-top:3px}
.kdaten a{color:var(--gruen);font-weight:700;overflow-wrap:anywhere}
.knotiz{background:#faf7ef;border-radius:10px;padding:8px 10px;color:var(--grau);font-size:.9rem;white-space:pre-wrap}
.kfuss{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;border-top:1px solid #efe9db;padding-top:10px}
.leer{color:#a8ab9f;font-size:.85rem;font-style:italic;padding:4px 2px}

/* Aufgabenzeile */
.task{display:flex;gap:10px;align-items:flex-start;padding:8px 8px;border-radius:12px;position:relative}
.task:hover{background:rgba(0,0,0,.025)}
.chk{flex:none;width:26px;height:26px;border-radius:8px;border:2px solid #b9b39f;background:#fff;display:grid;place-items:center;padding:0;margin-top:1px;transition:.15s}
.chk svg{width:16px;height:16px;stroke:#fff;stroke-width:3;opacity:0}
.chk.ok{background:var(--gruen);border-color:var(--gruen)}
.chk.ok svg{opacity:1}
.task .t{flex:1;min-width:0}
.task .t .tx{font-weight:650;overflow-wrap:anywhere}
.task.done .tx{color:#8d927f;text-decoration:line-through;text-decoration-color:#b6b29f}
.meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;font-size:.8rem}
.pill{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:2px 9px;background:#f0ece0;color:#5d6457;font-weight:700;border:0;font-size:.8rem;line-height:1.5}
.pill.due{background:#eef3ea;color:var(--tief)}
.pill.spaet{background:var(--rot-hell);color:var(--rot)}
.pill.bald{background:#fbefd2;color:#86621b}
.pill.wer{background:#fff;border:1px dashed #c9c2ad;color:var(--grau)}
.pill.wer.set{border-style:solid;border-color:#d8d1bd;color:var(--text)}
.pill.by{background:var(--hell);color:var(--tief)}
.dot{width:9px;height:9px;border-radius:50%;flex:none;display:inline-block}
.edit{border:0;background:none;color:#a09a86;padding:4px;border-radius:8px;display:none}
.lehrer .edit{display:inline-flex}
.edit:hover{color:var(--tief);background:#eee8d8}

/* Bereiche */
.bereich-k{display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;border:0;background:none;width:100%;text-align:left}
.bereich-k:hover{background:#f6f2e6}
.bico{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;flex:none}
.bereich-k .n{font-weight:750}
.bar{height:8px;background:#eee8d9;border-radius:99px;overflow:hidden;margin-top:6px}
.bar i{display:block;height:100%;border-radius:99px;background:var(--gruen);transition:width .4s}
.num{font-variant-numeric:tabular-nums;font-weight:800;color:var(--tief);font-size:.9rem;white-space:nowrap}

/* Klassen */
.g-klassen{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}
.klasse h3{margin:0;font-family:var(--serif);font-size:1.35rem;font-weight:620;color:var(--tief);letter-spacing:-.01em}
.klasse .kkopf{display:flex;align-items:flex-start;gap:10px;margin-bottom:4px}
.kl-badge{flex:none;background:var(--tief);color:#fff;border-radius:10px;padding:4px 9px;font-weight:800;font-size:.85rem;letter-spacing:.02em}
.kl-badge.gs{background:var(--erde)}
.klasse .lehr{color:var(--grau);font-weight:650;font-size:.9rem}
.klasse .mat{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 12px}
.schritte{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.schritt{min-width:0;overflow:hidden;display:flex;align-items:center;gap:8px;border:1px solid var(--linie);background:#fbf9f3;border-radius:11px;padding:7px 9px;font-weight:650;font-size:.88rem;text-align:left}
.schritt .chk{width:22px;height:22px;border-radius:7px}
.schritt .chk svg{width:13px;height:13px}
.schritt.ok{background:var(--hell);border-color:#c6d9be}
.schritt.na{opacity:.45;cursor:default;text-decoration:line-through}

/* Listen */
.zeile{display:flex;align-items:center;gap:10px;padding:9px 6px;border-bottom:1px solid #efe9db}
.zeile:last-child{border-bottom:0}
.zeile .grow{flex:1;min-width:0;font-weight:650;hyphens:auto;-webkit-hyphens:auto}
.anz{width:150px;flex:none;border:1.5px dashed #c9c2ad;background:#fff;border-radius:10px;padding:6px 10px;font-weight:800;font-size:.88rem;text-align:center;color:var(--tief);outline:none}
.anz.set{border-style:solid;border-color:#d8d1bd}
.anz:focus{border-color:var(--blatt);border-style:solid}
.anz::placeholder{color:#9a9a8c;font-weight:700}
.zeile .menge{color:var(--grau);font-weight:700;font-size:.9rem;white-space:nowrap}
.gruppe-t{font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;font-weight:800;color:var(--erde);margin:18px 0 4px}
.gruppe-t:first-child{margin-top:0}
.seg{display:inline-flex;background:#f0ebde;border-radius:10px;padding:3px;gap:2px;flex:none}
.seg button{border:0;background:none;border-radius:8px;padding:5px 10px;font-size:.8rem;font-weight:750;color:var(--grau)}
.seg button.on{background:#fff;color:var(--tief);box-shadow:0 1px 3px rgba(0,0,0,.1)}
.seg button.on.s2{background:var(--gruen);color:#fff}
.seg button.on.s1{background:#fbefd2;color:#86621b}
.seg button.on.s3{background:var(--rot-hell);color:var(--rot)}
.weg .grow{text-decoration:line-through;color:#a5a08f}
.g-2{grid-template-columns:1fr 1fr}
@media(max-width:860px){.g-2{grid-template-columns:1fr}}
.menu-l{list-style:none;margin:0;padding:0}
.menu-l li{padding:10px 0;border-bottom:1px solid #efe9db;font-weight:650;display:flex;gap:10px}
.menu-l li:last-child{border:0}
.menu-l li::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--stroh);margin-top:9px;flex:none}

/* Filter */
.filter{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:16px}
.chip{border:1px solid var(--linie);background:var(--karte);border-radius:999px;padding:7px 14px;font-weight:700;font-size:.88rem;display:inline-flex;align-items:center;gap:7px}
.chip.on{background:var(--tief);color:#fff;border-color:var(--tief)}
.btn{border:0;border-radius:12px;padding:10px 16px;font-weight:750;display:inline-flex;align-items:center;gap:8px;background:var(--gruen);color:#fff}
.btn:hover{background:var(--tief)}
.btn.sek{background:#efe9da;color:var(--text)}
.btn.sek:hover{background:#e5dec9}
.btn.rot{background:var(--rot-hell);color:var(--rot)}
.ml{margin-left:auto}

/* Personen */
.g-pers{grid-template-columns:repeat(auto-fill,minmax(270px,1fr))}
.avatar{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:#fff;flex:none;font-size:1rem}
.pkopf{display:flex;gap:12px;align-items:center;margin-bottom:10px}
.pkopf b{font-size:1.1rem}
.mini{display:flex;gap:8px;align-items:flex-start;font-size:.9rem;padding:4px 0}
.mini .d{width:18px;height:18px;border-radius:6px;border:2px solid #c3bca7;flex:none;margin-top:2px;display:grid;place-items:center}
.mini .d.ok{background:var(--gruen);border-color:var(--gruen)}
.mini .d.ok svg{width:11px;height:11px;stroke:#fff;stroke-width:3.4}
.mini.ok span{color:#8d927f}

/* Zuletzt */
.feed .mini{padding:7px 0;border-bottom:1px solid #f0eadc}
.feed .mini:last-child{border:0}

/* Dialog */
.ov{position:fixed;inset:0;background:rgba(25,35,25,.42);z-index:50;display:grid;place-items:center;padding:16px;animation:fade .15s}
@keyframes fade{from{opacity:0}}
.dlg{background:var(--karte);border-radius:20px;padding:22px;width:min(480px,100%);box-shadow:0 20px 60px rgba(0,0,0,.25);max-height:90vh;overflow:auto}
.dlg h3{font-family:var(--serif);font-size:1.35rem;margin:0 0 4px;color:var(--tief);font-weight:620}
.dlg p.sub{margin:0 0 14px;color:var(--grau);font-size:.92rem}
.feld{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
.feld label{font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--grau)}
.feld input,.feld select,.feld textarea{border:1.5px solid var(--linie);background:#fff;border-radius:12px;padding:11px 12px;font-size:1rem;outline:none;width:100%}
.feld input:focus,.feld select:focus,.feld textarea:focus{border-color:var(--blatt)}
.reihe{display:flex;gap:10px}
.reihe>*{flex:1}
.dlg .knoepfe{display:flex;gap:8px;justify-content:flex-end;margin-top:6px;flex-wrap:wrap}
.schnell{display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 12px}
.schnell button{border:1px solid var(--linie);background:#faf7ef;border-radius:999px;padding:4px 11px;font-size:.85rem;font-weight:700}
#qr{display:grid;place-items:center;padding:12px;background:#fff;border-radius:14px}
#qr img,#qr canvas{width:240px!important;height:240px!important}

.toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--tief);color:#fff;border-radius:12px;padding:11px 18px;font-weight:700;z-index:60;box-shadow:0 8px 30px rgba(0,0,0,.25);animation:fade .2s;max-width:90vw}
.banner{background:#fbefd2;color:#6d5014;border:1px solid #ecd59c;border-radius:14px;padding:10px 14px;font-size:.9rem;margin-bottom:16px;display:flex;gap:10px;align-items:center}
footer{max-width:1500px;margin:0 auto;padding:10px 20px 30px;color:#9a9a8c;font-size:.8rem;text-align:center}

/* Tafel: großer Bildschirm */
@media(min-width:1600px){body{font-size:19px}}
@media(max-width:720px){
  main{padding:16px 12px 34px}.top-in{padding:8px 12px 0}
  .card{padding:16px;border-radius:16px}
  .ibtn .lt{display:none}.sync span{display:none}
  .fahrplan{grid-auto-columns:82%}
  .schritte{grid-template-columns:1fr}
  .zeile{flex-wrap:wrap;row-gap:6px}.zeile .grow{flex:1 1 calc(100% - 90px)}.zeile>.edit{order:1}.zeile>.pill,.zeile>.seg,.zeile>.anz{order:2}
  .zeile>.pill,.zeile>.seg,.zeile>.anz{margin-left:36px}.zeile>.pill+.pill,.zeile>.pill+.seg,.zeile>.anz+.pill{margin-left:0}
}
</style>
</head>
<body>
<header class="top">
  <div class="top-in">
    <div class="top-row">
      <div class="brand"><div class="mark" id="markIco"></div><div>Hoffest-Planer<small><?= $lehrkraft ? "Lernwerkstatt · Lehrkraft" : "Lernwerkstatt" ?></small></div></div>
      <div class="top-actions">
        <div class="sync" id="sync"><i></i><span>verbunden</span></div>
        <button class="ibtn" id="btnInstall" hidden title="Als App auf diesem Gerät installieren"><span id="instIco"></span><span class="lt">Als App installieren</span></button>
        <?php if (!hf_owner()): ?><a class="ibtn" href="abmelden.php" title="Auf diesem Gerät abmelden"><svg class="i" viewBox="0 0 24 24"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/></svg><span class="lt">Abmelden</span></a><?php endif; ?>
        <?php if ($lehrkraft): ?><button class="ibtn" id="btnQr" title="Code und QR-Code für die Schüler"><span id="qrIco"></span><span class="lt">Zugänge</span></button><?php endif; ?>
      </div>
    </div>
    <nav class="tabs" id="tabs"></nav>
  </div>
</header>
<main id="main"></main>

<script>
const HF=<?= json_encode($HF, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) ?>;
/* =================== Icons =================== */
const IC={
 telefon:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
 adressbuch:'<rect x="5" y="3" width="15" height="18" rx="2.5"/><circle cx="12.5" cy="10" r="2.6"/><path d="M8.5 16.5c.7-2 2.2-3 4-3s3.3 1 4 3M3 7h3M3 12h3M3 17h3"/>',
 zelt:'<path d="M3 19L12 5l9 14z"/><path d="M12 5v14M8.5 19l3.5-6 3.5 6"/>',
 karte:'<path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4L15 6.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
 stern:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/>',
 ziel:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
 gross:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 klein:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
 suche:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 unlock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
 qr:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18v2M18 14h2"/>',
 home:'<path d="M4 11l8-6.5 8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
 klasse:'<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11.5V16c0 1.5 2.5 3 5 3s5-1.5 5-3v-4.5"/>',
 topf:'<path d="M4 10h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M2 10h2M20 10h2M9 4.5c0 1.5 1 1.5 1 3M14 4.5c0 1.5 1 1.5 1 3"/>',
 blume:'<circle cx="12" cy="9" r="2.4"/><path d="M12 6.6c0-2.6 3.6-2.6 3.6 0 2.6 0 2.6 3.6 0 3.6 0 2.6-3.6 2.6-3.6 0-2.6 0-2.6-3.6 0-3.6"/><path d="M12 13v8M12 18c-2.5 0-4-1.5-4.5-3.5M12 17c2 0 3.5-1 4-2.5"/>',
 tier:'<circle cx="7" cy="9" r="1.7"/><circle cx="11" cy="6" r="1.7"/><circle cx="15.5" cy="6.5" r="1.7"/><circle cx="18.5" cy="10.5" r="1.7"/><path d="M12.5 12c-2.8 0-5 3-5 5.2 0 1.6 1.3 2.3 2.6 2.3 1.1 0 1.6-.6 2.6-.6s1.6.6 2.7.6c1.3 0 2.5-.8 2.5-2.3 0-2.2-2.3-5.2-5.4-5.2z"/>',
 leute:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.2c2.4.2 4 1.7 4.5 4.3"/>',
 stand:'<path d="M3 10l9-5.5 9 5.5"/><path d="M3 10h18M5 10v10M19 10v10M9 20v-5h6v5"/>',
 buehne:'<path d="M3 20h18M4 20v-8h16v8"/><path d="M4 12l1.5-5h13l1.5 5"/><path d="M9 7v5M15 7v5"/>',
 schild:'<path d="M12 3v18M9 21h6"/><path d="M5 6h10l2.5 2.5L15 11H5z"/><path d="M19 13H9l-2.5 2.5L9 18h10z"/>',
 einkauf:'<path d="M3 5h2l2.2 10.5h10.5L20 8H6.4"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
 zeitung:'<path d="M4 5h13v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v9a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12.5h7M7 16h4"/>',
 ordner:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 10h18"/>',
 werbung:'<path d="M3 10v4h3l7 4.5v-13L6 10z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
 kalender:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
 aehre:'<path d="M12 21V6"/><path d="M12 9c-2-.3-3.2-1.8-3.2-3.8 2 .2 3.2 1.6 3.2 3.8zM12 9c2-.3 3.2-1.8 3.2-3.8-2 .2-3.2 1.6-3.2 3.8zM12 13c-2-.3-3.2-1.8-3.2-3.8 2 .2 3.2 1.6 3.2 3.8zM12 13c2-.3 3.2-1.8 3.2-3.8-2 .2-3.2 1.6-3.2 3.8zM12 17c-2-.3-3.2-1.8-3.2-3.8 2 .2 3.2 1.6 3.2 3.8zM12 17c2-.3 3.2-1.8 3.2-3.8-2 .2-3.2 1.6-3.2 3.8zM12 5V2.5"/>'
};
const ico=(n,c='i')=>`<svg class="${c}" viewBox="0 0 24 24">${IC[n]||''}</svg>`;

/* =================== Startdaten (aus den Planungsblättern) =================== */
function startDaten(){
 let n=0; const id=p=>p+(++n);
 const B=[
  {id:'stand',name:'Themeninseln & Stände',farbe:'#3f7d4a',icon:'stand'},
  {id:'buehne',name:'Bühne',farbe:'#b5652e',icon:'buehne'},
  {id:'weg',name:'Lotsen & Beschilderung',farbe:'#b88a1e',icon:'schild'},
  {id:'essen',name:'Essen & Einkauf',farbe:'#a0453a',icon:'topf'},
  {id:'tiere',name:'Tiere & Aussteller',farbe:'#6d5a3c',icon:'tier'},
  {id:'zeitung',name:'Schülerzeitung',farbe:'#3d6680',icon:'zeitung'},
  {id:'doku',name:'Dokumentation',farbe:'#6a669c',icon:'ordner'},
  {id:'werbung',name:'Einladung & Werbung',farbe:'#7d7a2a',icon:'werbung'}
 ];
 const T=(b,text,due,wer='',done=false)=>({id:id('t'),b,text,due,wer,done,doneBy:done?'Planungsteam':'',doneAt:done?'2026-12-14':''});
 const tasks=[
  T('stand','Stellplan erstellen'),
  T('stand','Mitmachangebote der Klassen festlegen (GS 1, GS 2, GS 3 & 4, SK 1, SK 3 & 4)',''),
  T('stand','Deko-Liste auf die Klassen verteilen',''),
  T('stand','Pavillons verteilen (8 Pavillons, 1 großer) und Tische zählen',''),
  T('stand','Betreuung der Stände klären (Klassenlehrer)',''),
  T('stand','Deko für die Stände fertig basteln',''),
  T('stand','Stände aufbauen und ausgestalten',''),
  T('buehne','Position festlegen: Sportplatz'),
  T('buehne','Bühnenprogramm planen (wer tritt wann auf?)',''),
  T('buehne','Technik klären: Strom, Mikrofon, Lautsprecher',''),
  T('buehne','Bühne ausgestalten',''),
  T('weg','Entscheiden: Schülerlotsen (Jungbauern) oder Beschilderung',''),
  T('weg','Rundweg über das Gelände planen',''),
  T('weg','Positionen der Lotsen festlegen',''),
  T('weg','Vertrauenswürdige Schülerinnen und Schüler als Lotsen auswählen',''),
  T('weg','Schilder für Themeninseln und Wegzeiger beschriften',''),
  T('weg','Wegzeiger und Schilder aufstellen',''),
  T('essen','Essen festlegen: Bauerntopf ohne Fleisch, Grill'),
  T('essen','Anzahl der Portionen festlegen',''),
  T('essen','Einkaufsliste mit Mengen fertigstellen',''),
  T('essen','Grill, Kohle und großen Topf organisieren',''),
  T('essen','Einkauf haltbare Zutaten',''),
  T('essen','Einkauf frische Zutaten',''),
  T('tiere','Ideen sammeln: Welche Tiere sollen kommen?',''),
  T('tiere','Höfe und Tierhalter anfragen',''),
  T('tiere','Aussteller anfragen',''),
  T('tiere','Zusagen einholen und eintragen',''),
  T('tiere','Ablauf am Festtag absprechen (Ankunft, Platz, Wasser)',''),
  T('zeitung','Redaktionsteam für die Sonderausgabe bilden',''),
  T('zeitung','Themen und Artikel verteilen',''),
  T('zeitung','Artikel schreiben und Fotos machen',''),
  T('zeitung','Layout fertigstellen und Verkaufspreis festlegen',''),
  T('zeitung','Sonderausgabe drucken',''),
  T('doku','Jede Klasse führt einen Projekthefter',''),
  T('doku','Hefter an den Ständen auslegen',''),
  T('doku','Fotos am Festtag machen',''),
  T('werbung','Plakat gestalten',''),
  T('werbung','Einladung an Eltern und Gäste verteilen','')
 ];
 const S=()=>({thema:false,mitmach:false,deko:false,platz:false,doku:false,aufbau:false});
 const K=(kl,lehrer,thema,platz,mitmach)=>({id:id('k'),kl,lehrer,thema,platz,mitmach,steps:S()});
 const klassen=[
  K('GS 1','Frau Panse','Bauernhof entdecken','',true),
  K('GS 2','Herr Hortig','Vom Samen zur Pflanze','1 Pavillon (vielleicht)',true),
  K('GS 3','Frau Hofmeister','Tiere auf dem Bauernhof','ca. 8 Tische, vielleicht 1 Pavillon',true),
  K('GS 4','Herr Krantz','Vom Korn zum Brot','',true),
  K('SK 1','Herr Jedras','Boden & Forschung','1 Pavillon',true),
  K('SK 2','Herr Walter','Nachhaltigkeit','',false),
  K('SK 3','Frau Moritz (7)','Landwirtschaft früher & heute','1 Pavillon',true),
  K('SK 4','Frau Mayer (7)','Landwirtschaft früher & heute','Schulgarten, 1 Pavillon',true),
  K('SK 5','Frau Schmidt','Produkte & Wirtschaft','1 Pavillon',false),
  K('SK 6','Frau Just','Projektmanagement','–',false)
 ];
 const E=(gruppe,artikel,menge='')=>({id:id('e'),gruppe,artikel,menge,wer:'',done:false});
 const einkauf=[
  E('Bauerntopf','Kartoffeln','50 kg'),
  E('Grill','Bratwürste'),E('Grill','Brötchen'),E('Grill','Senf'),E('Grill','Ketchup'),
  E('Grill','Maiskolben'),E('Grill','Salz'),E('Grill','Butter'),
  E('Grill','Grillkohle'),
  ...GESCHIRR.map(x=>({...x}))
 ];
 const dekoN=['Wimpelketten','Lichterketten','Lampionketten','Papierlaternen','Strohkränze','Blumenampeln','Trockenblumen-Bündel','Sonnenblumen-Girlanden','Bauernhof-Girlanden','Holzschilder zum Aufhängen','Windspiele','Dekorative Milchkannen zum Aufhängen','Jute-Girlanden','Wagenrad-Dekoration','Emaille-Schilder','Hängende Weidenkränze','Maiskolben-Dekoration','Kleine Vogelscheuchen','Bauernhof-Windräder','Heuballen-Dekoration mit Bändern'];
 const weg=['Lichterketten','Windspiele','Kleine Vogelscheuchen'];
 const deko=dekoN.map(name=>({id:id('d'),name,aus:weg.includes(name),wer:'',status:0}));
 return {v:1,meta:{titel:'Hoffest',untertitel:'Rund um den Bauernhof',datum:'2027-06-23',
   menu:['Bauerntopf ohne Fleisch','Bratwurst mit Brötchen (Senf & Ketchup)','Gegrillter Mais (Salz & Butter)'],portionen:''},
   bereiche:B,tasks,klassen,einkauf,deko,kontakte:[],stellplan:[]};
}
const ALT_TERMINE={"Stellplan erstellen": "2026-12-18", "Mitmachangebote der Klassen festlegen (GS 1, GS 2, GS 3 & 4, SK 1, SK 3 & 4)": "2027-02-26", "Deko-Liste auf die Klassen verteilen": "2027-03-19", "Pavillons verteilen (8 Pavillons, 1 großer) und Tische zählen": "2027-04-30", "Betreuung der Stände klären (Klassenlehrer)": "2027-04-30", "Deko für die Stände fertig basteln": "2027-06-11", "Stände aufbauen und ausgestalten": "2027-06-22", "Position festlegen: Sportplatz": "2026-12-18", "Bühnenprogramm planen (wer tritt wann auf?)": "2027-04-16", "Technik klären: Strom, Mikrofon, Lautsprecher": "2027-05-21", "Bühne ausgestalten": "2027-06-18", "Entscheiden: Schülerlotsen (Jungbauern) oder Beschilderung": "2027-01-29", "Rundweg über das Gelände planen": "2027-03-19", "Positionen der Lotsen festlegen": "2027-03-19", "Vertrauenswürdige Schülerinnen und Schüler als Lotsen auswählen": "2027-04-30", "Schilder für Themeninseln und Wegzeiger beschriften": "2027-05-28", "Wegzeiger und Schilder aufstellen": "2027-06-22", "Essen festlegen: Bauerntopf ohne Fleisch, Grill": "2026-12-18", "Anzahl der Portionen festlegen": "2027-03-19", "Einkaufsliste mit Mengen fertigstellen": "2027-05-21", "Grill, Kohle und großen Topf organisieren": "2027-05-28", "Einkauf haltbare Zutaten": "2027-06-11", "Einkauf frische Zutaten": "2027-06-21", "Ideen sammeln: Welche Tiere sollen kommen?": "2027-01-29", "Höfe und Tierhalter anfragen": "2027-02-26", "Aussteller anfragen": "2027-02-26", "Zusagen einholen und eintragen": "2027-04-30", "Ablauf am Festtag absprechen (Ankunft, Platz, Wasser)": "2027-05-28", "Redaktionsteam für die Sonderausgabe bilden": "2027-01-29", "Themen und Artikel verteilen": "2027-02-26", "Artikel schreiben und Fotos machen": "2027-04-30", "Layout fertigstellen und Verkaufspreis festlegen": "2027-05-28", "Sonderausgabe drucken": "2027-06-11", "Jede Klasse führt einen Projekthefter": "2027-06-11", "Hefter an den Ständen auslegen": "2027-06-23", "Fotos am Festtag machen": "2027-06-23", "Plakat gestalten": "2027-04-30", "Einladung an Eltern und Gäste verteilen": "2027-05-21"};
const GESCHIRR=[['e-gt-teller','Teller'],['e-gt-schalen','Suppenschalen für den Bauerntopf'],['e-gt-loeffel','Löffel'],['e-gt-gabeln','Gabeln'],['e-gt-messer','Messer'],['e-gt-becher','Becher'],['e-gt-servietten','Servietten'],['e-gt-decken','Karierte Tischdecken']]
 .map(([id,artikel])=>({id,gruppe:'Geschirr & Tisch',artikel,menge:'',wer:'',done:false}));
const SCHRITTE=[['thema','Thema steht'],['mitmach','Mitmachangebot'],['deko','Deko'],['platz','Platz & Pavillon'],['doku','Projekthefter'],['aufbau','Stand aufgebaut']];
const STAT_K=['Idee','angefragt','zugesagt','abgesagt'];

/* =================== Zustand & Speicher =================== */
let monatVersatz=0, ohneAlle=false;
let doc=null, lehrer=!!HF.lehrer;
let ansicht=(()=>{try{return localStorage.getItem('hf_tab')||'start'}catch(e){return 'start'}})(), filt={st:'offen',b:'alle'};
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);
const heute=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const tageBis=iso=>{const a=new Date();a.setHours(0,0,0,0);return Math.round((new Date(iso+'T00:00')-a)/864e5)};
const fmt=iso=>iso?new Date(iso+'T12:00').toLocaleDateString('de-DE',{day:'numeric',month:'short'}):'';
const PROT=['text','artikel','name','thema','lehrer','kl','platz','aus','mitmach','b','gruppe'];

function anwenden(d,o){
 if(o.op==='init') return d||o.doc;
 if(o.op==='reset') return o.doc;
 if(!d) return d;
 if(o.op==='meta') Object.assign(d.meta,o.f);
 const L=d[o.coll];
 if(o.op==='add'){ if(Array.isArray(L)) L.push(o.item); else d[o.coll]=[o.item]; }
 if(o.op==='set'&&L){const it=L.find(x=>x.id===o.id); if(it) Object.assign(it,o.f);}
 if(o.op==='del'&&L) d[o.coll]=L.filter(x=>x.id!==o.id);
 d.v=(d.v||0)+1; return d;
}
async function nachruesten(){
 if(!doc||nachruesten.lief) return; nachruesten.lief=true;
 for(const it of GESCHIRR) if(!doc.einkauf.some(e=>e.id===it.id)) await senden({op:'add',coll:'einkauf',item:{...it}});
 for(const t of doc.tasks.slice()) if(t.due&&ALT_TERMINE[t.text]===t.due&&!t.dueGeprueft) await senden({op:'set',coll:'tasks',id:t.id,f:{due:'',dueGeprueft:true}});
 for(const t of doc.tasks.slice()) if(t.done&&t.doneBy==='Planungsteam'&&!t.doneGeprueft) await senden({op:'set',coll:'tasks',id:t.id,f:{done:false,doneBy:'',doneAt:'',doneGeprueft:true}});
 for(const k of doc.klassen.slice()) if(!k.stepsGeprueft&&k.steps&&k.steps.thema&&!['mitmach','deko','platz','doku','aufbau'].some(x=>k.steps[x])) await senden({op:'set',coll:'klassen',id:k.id,f:{steps:{...k.steps,thema:false},stepsGeprueft:true}});
 for(const t of doc.tasks.slice()) if(t.wer==='Tymmeck, Herr Schneider'&&!t.werGeprueft) await senden({op:'set',coll:'tasks',id:t.id,f:{wer:'',werGeprueft:true}});
}
const tippt=()=>{const a=document.activeElement;return a&&a.matches&&a.matches('#main input,#main textarea')};
function syncAnzeige(z){const s=$('#sync');s.className='sync'+(z==='err'?' err':'');
 s.querySelector('span').textContent=z==='err'?'keine Verbindung':'gespeichert';}

async function laden(still){
 try{
  const r=await fetch('api.php?_='+Date.now(),{cache:'no-store',credentials:'same-origin'});
  if(r.status===401){location.reload();return}
  if(!r.ok) throw 0; const j=await r.json(); if(!('doc' in j)) throw 0;
  if(!j.doc){ await senden({op:'init',doc:startDaten()}); return; }
  if(!doc||j.doc.v!==doc.v){ doc=j.doc; if(!dialogOffen()&&!tippt()&&!ziehen) render(); }
  nachruesten();
  syncAnzeige('ok');
 }catch(e){
  syncAnzeige('err');
  if(!doc) $('#main').innerHTML='<div class="banner">Der Planer konnte nicht geladen werden. Bitte die Seite neu laden.</div>';
 }
}
async function senden(o){
 const geschuetzt=['del','meta','reset'].includes(o.op)||(o.op==='set'&&Object.keys(o.f||{}).some(k=>PROT.includes(k)));
 if(geschuetzt&&!lehrer){toast('Das darf nur die Lehrkraft ändern.');return;}
 doc=anwenden(doc?JSON.parse(JSON.stringify(doc)):null,o); render();
 try{
  const r=await fetch('api.php',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify(o)});
  const j=await r.json();
  if(!r.ok){toast(j.fehler||'Nicht gespeichert.'); await laden(); return;}
  if(j.doc){doc=j.doc; render();} syncAnzeige('ok');
 }catch(e){syncAnzeige('err');toast('Nicht gespeichert – keine Verbindung.');}
}
setInterval(()=>{if(document.visibilityState==='visible'&&!dialogOffen())laden(true)},8000);

/* =================== Hilfen =================== */
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}
const bereich=id=>doc.bereiche.find(b=>b.id===id)||{name:id,farbe:'#888',icon:'list'};
const offen=t=>!t.done;
function duePill(t){
 if(!t.due) return t.done?'':`<button class="pill wer" data-a="due" data-id="${t.id}">${ico('kalender')}Bis wann?</button>`;
 if(t.done) return `<span class="pill due">${ico('kalender')}${fmt(t.due)}</span>`;
 const d=tageBis(t.due);
 const cls=d<0?'spaet':d<=14?'bald':'due';
 const z=d<0?`überfällig seit ${fmt(t.due)}`:d===0?'heute':d===1?'morgen':`bis ${fmt(t.due)}`;
 return `<button class="pill ${cls}" data-a="due" data-id="${t.id}">${ico('kalender')}${z}</button>`;
}
function namenListe(){
 const s=new Set();
 const add=v=>String(v||'').split(/,|&|\bund\b|\//).map(x=>x.trim()).filter(x=>x&&x!=='–'&&x!=='Planungsteam').forEach(x=>s.add(x));
 doc.tasks.forEach(t=>{add(t.wer);add(t.doneBy)});doc.einkauf.forEach(e=>add(e.wer));doc.deko.forEach(e=>add(e.wer));doc.kontakte.forEach(e=>add(e.wer));
 doc.klassen.forEach(k=>s.add(k.kl));
 return [...s].sort((a,b)=>a.localeCompare(b,'de'));
}
function farbe(n){let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;const p=['#3f7d4a','#a0453a','#3d6680','#b5652e','#6a669c','#6d5a3c','#7d7a2a','#2f6b6b'];return p[h%p.length]}
function initialen(n){return n.replace(/^(Herr|Frau)\s+/,'').split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase()}

/* =================== Aufgabe darstellen =================== */
function taskHTML(t,opt={}){
 const b=bereich(t.b);
 return `<div class="task ${t.done?'done':''}">
  <button class="chk ${t.done?'ok':''}" data-a="tgl" data-id="${t.id}" aria-label="abhaken">${ico('check','')}</button>
  <div class="t"><div class="tx">${esc(t.text)}</div>
   <div class="meta">
    ${opt.bereich?`<span class="pill"><i class="dot" style="background:${b.farbe}"></i>${esc(b.name)}</span>`:''}
    ${opt.ohneDatum?'':duePill(t)}
    ${t.done?`<span class="pill by">${ico('check')}${esc(t.doneBy||'erledigt')}</span>`
      :`<button class="pill wer ${t.wer?'set':''}" data-a="wer" data-c="tasks" data-id="${t.id}">${ico('leute')}${esc(t.wer||'Wer übernimmt?')}</button>`}
   </div></div>
  <button class="edit" data-a="editTask" data-id="${t.id}" aria-label="bearbeiten">${ico('edit')}</button>
 </div>`;
}


/* =================== Stellplan (Karte) =================== */
const TYPEN={
 stand:['Stand / Themeninsel','#3f7d4a','stand'], pavillon:['Pavillon','#2f4a1f','zelt'], buehne:['Bühne','#b5652e','buehne'],
 essen:['Essen & Grill','#a0453a','topf'], tiere:['Tiere','#6d5a3c','tier'], aussteller:['Aussteller','#3d6680','einkauf'],
 lotse:['Lotse / Wegzeiger','#b88a1e','schild'], info:['Info','#6a669c','info'], wc:['Toiletten','#5b6b73','wc'], sonst:['Sonstiges','#7d7a2a','stern']
};
let karte=null, karteEl=null, marker={}, ziehen=false, vollbild=false, gelaendeSig='', maske=null, rahmen=null, festlegen=null;
const START_KARTE={lat:51.1989,lng:11.9690,zoom:16};
const SCHUL_ADRESSE={street:'Südring 129',city:'Weißenfels',postalcode:'06667',country:'Deutschland'};
async function schuleFinden(){
 try{const q=new URLSearchParams({...SCHUL_ADRESSE,format:'json',limit:'1'});const r=await fetch('https://nominatim.openstreetmap.org/search?'+q);const j=await r.json();
  if(j[0]&&karte&&!((doc.meta.karte||{}).bounds)) karte.setView([+j[0].lat,+j[0].lon],18);}catch(e){}
}
function karteAnsicht(){const k=(doc.meta&&doc.meta.karte)||{};return {lat:+k.lat||START_KARTE.lat,lng:+k.lng||START_KARTE.lng,zoom:+k.zoom||START_KARTE.zoom}}
function vStellplan(){
 const sp=doc.stellplan||[];
 const offen=doc.klassen.filter(k=>!sp.some(s=>s.klasse===k.id));
 const pav=sp.filter(s=>s.typ==='pavillon').length;
 const liste=Object.keys(TYPEN).map(t=>{const l=sp.filter(s=>s.typ===t);if(!l.length)return '';
   return `<div class="gruppe-t">${esc(TYPEN[t][0])} · ${l.length}</div>`+l.map(s=>`<div class="zeile"><span class="dot" style="background:${TYPEN[t][1]};width:12px;height:12px"></span><span class="grow">${esc(s.titel)}</span>
    <button class="pill" data-a="spZeigen" data-id="${s.id}">${ico('ziel')}zeigen</button><button class="edit" style="display:inline-flex" data-a="spEdit" data-id="${s.id}">${ico('edit')}</button></div>`).join('')}).join('');
 return `<div class="grid g-plan">
  <section class="card karte-card ${vollbild?'vollbild':''}"><h2>${ico('karte')} Stellplan auf dem Schulgelände
    <span class="sp" style="display:flex;gap:6px">${lehrer?(festlegen?`<button class="btn" data-a="spGelaendeOk">${ico('check')}<span class="lt">Schulgelände übernehmen</span></button><button class="btn sek" data-a="spGelaendeAbbr">Abbrechen</button>`:`<button class="btn sek" data-a="spGelaende">${ico('ziel')}<span class="lt">Schulgelände festlegen</span></button>`):''}
    <button class="btn sek" data-a="spVoll">${ico(vollbild?'klein':'gross')}<span class="lt">${vollbild?'Verkleinern':'Vollbild'}</span></button></span></h2>
   ${lehrer&&festlegen?`<div class="banner">${ico('ziel')}<span><b>Schulgelände festlegen:</b> Die vier runden Ecken an die Grenzen eures Geländes ziehen, dann „Schulgelände übernehmen“.</span></div>`:''}
   ${lehrer&&!((doc.meta.karte||{}).bounds)&&!festlegen?`<div class="banner">${ico('ziel')}<span>Die Karte zeigt den Südring 129. Jetzt <b>„Schulgelände festlegen“</b> und die Ecken ans Gelände ziehen – danach sehen alle nur noch euer Gelände.</span></div>`:''}
   ${lehrer&&(!((doc.meta.karte||{}).bounds)||festlegen)?`<form data-form="spSuche" class="sp-suche"><input name="q" value="Südring 129, 06667 Weißenfels" placeholder="Adresse suchen" autocomplete="off"><button class="btn">${ico('suche')}</button></form>`:''}
   <div id="kartePlatz" class="karte-platz"></div>
   <p class="hint" style="margin:8px 0 0">Stellplatz antippen zum Umbenennen · mit dem Finger oder der Maus verschieben · oben rechts zwischen Luftbild und Karte wechseln.</p>
  </section>
  <div class="grid" style="align-content:start">
   <section class="card"><h2>${ico('plus')} Stellplatz eintragen</h2>
    ${offen.length?`<div class="gruppe-t" style="margin-top:0">Klassen-Stände · noch ${offen.length}</div><div class="sp-chips">${offen.map(k=>`<button class="chip" data-a="spKlasse" data-id="${k.id}"><span class="kl-badge ${k.kl.startsWith('GS')?'gs':''}" style="font-size:.72rem;padding:2px 6px">${esc(k.kl)}</span>${esc(k.thema)}</button>`).join('')}</div>`:`<p class="hint" style="margin-top:0">Alle Klassen-Stände sind eingezeichnet.</p>`}
    <div class="gruppe-t">Weitere Stellplätze</div><div class="sp-chips">${Object.entries(TYPEN).map(([t,[n,f,i]])=>`<button class="chip" data-a="spNeu" data-t="${t}"><span class="dot" style="background:${f}"></span>${esc(n)}</button>`).join('')}</div>
    <p class="hint">Der neue Stellplatz erscheint in der Mitte der Karte – dann an die richtige Stelle ziehen.</p>
   </section>
   <section class="card"><h2>${ico('list')} Eingezeichnet<span class="num sp">${sp.length}</span></h2>
    <div class="banner" style="margin-bottom:8px">${ico('zelt')}<span><b>Pavillons:</b> ${pav} von 8 eingezeichnet</span></div>
    ${liste||'<div class="leer">Noch nichts eingezeichnet.</div>'}</section>
  </div></div>`;
}
function markerIcon(s){const [n,f,i]=TYPEN[s.typ]||TYPEN.sonst;
 return L.divIcon({className:'mk-wrap',iconSize:null,iconAnchor:[17,17],html:`<div class="mk" style="--c:${f}"><span class="mk-i">${i==='wc'?'<b>WC</b>':ico(i,'')}</span><span class="mk-l">${esc(s.titel)}</span></div>`})}
function karteMontieren(){
 const platz=$('#kartePlatz'); if(!platz) return;
 if(typeof L==='undefined'){platz.innerHTML='<div class="leer" style="padding:30px">Die Karte konnte nicht geladen werden (keine Internetverbindung?).</div>';return}
 if(!karte){
  karteEl=document.createElement('div');karteEl.className='karte';platz.appendChild(karteEl);
  const v=karteAnsicht();
  karte=L.map(karteEl,{zoomControl:true,maxZoom:21,zoomSnap:0.25,zoomDelta:0.5,maxBoundsViscosity:1}).setView([v.lat,v.lng],v.zoom);
  const sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxNativeZoom:19,maxZoom:21,attribution:'Luftbild: Esri, Maxar, Earthstar Geographics'});
  const osm=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxNativeZoom:19,maxZoom:21,attribution:'© OpenStreetMap-Mitwirkende'});
  sat.addTo(karte); L.control.layers({'Luftbild':sat,'Karte':osm},null,{position:'topright'}).addTo(karte);
  if(!doc.meta.karte) schuleFinden();
 } else platz.appendChild(karteEl);
 setTimeout(()=>{karte.invalidateSize();gelaendeAnwenden(true)},30);
 markerAbgleichen();
}
function gelaendeAnwenden(neu){
 if(!karte||festlegen) return;
 const b=(doc.meta.karte||{}).bounds; const sig=JSON.stringify(b||null);
 if(sig===gelaendeSig&&!neu) return; const geaendert=sig!==gelaendeSig; gelaendeSig=sig;
 if(maske){karte.removeLayer(maske);maske=null} if(rahmen){karte.removeLayer(rahmen);rahmen=null}
 if(!b){karte.setMaxBounds(null);karte.setMinZoom(0);return}
 const g=L.latLngBounds(b);
 maske=L.polygon([[[85,-180],[85,180],[-85,180],[-85,-180]],[g.getSouthWest(),g.getNorthWest(),g.getNorthEast(),g.getSouthEast()]],{stroke:false,fillColor:'#f7f4ec',fillOpacity:1,interactive:false}).addTo(karte);
 rahmen=L.rectangle(g,{color:'#d9a23f',weight:3,fill:false,interactive:false}).addTo(karte);
 if(geaendert||neu){karte.setMinZoom(0);karte.fitBounds(g,{padding:[8,8]});}
 karte.setMinZoom(karte.getBoundsZoom(g,false,[8,8]));
 karte.setMaxBounds(g.pad(0.06));
}
function gelaendeStart(){
 festlegen={}; render();
 if(!karte) return;
 if(maske){karte.removeLayer(maske);maske=null} if(rahmen){karte.removeLayer(rahmen);rahmen=null}
 karte.setMaxBounds(null); karte.setMinZoom(0);
 const alt=(doc.meta.karte||{}).bounds; let g=alt?L.latLngBounds(alt):karte.getBounds().pad(-0.2);
 if(alt) karte.fitBounds(g.pad(0.3));
 const ecken=()=>[g.getSouthWest(),g.getNorthWest(),g.getNorthEast(),g.getSouthEast()];
 festlegen.rect=L.rectangle(g,{color:'#d9a23f',weight:3,fillColor:'#d9a23f',fillOpacity:.12,interactive:false}).addTo(karte);
 festlegen.griffe=ecken().map((p,i)=>{const m=L.marker(p,{draggable:true,icon:L.divIcon({className:'',iconSize:[26,26],iconAnchor:[13,13],html:'<div class="griff"></div>'})}).addTo(karte);
  m.on('drag',()=>{const q=m.getLatLng();const gegen=festlegen.griffe[(i+2)%4].getLatLng();g=L.latLngBounds(q,gegen);festlegen.rect.setBounds(g);
   const e=ecken();festlegen.griffe.forEach((h,j)=>{if(j!==i&&j!==(i+2)%4)h.setLatLng(e[j])})});
  m.on('dragend',()=>{const e=ecken();festlegen.griffe.forEach((h,j)=>h.setLatLng(e[j]))});
  return m});
 festlegen.bounds=()=>g;
}
function gelaendeEnde(speichern){
 if(!festlegen) return; const g=festlegen.bounds&&festlegen.bounds();
 if(karte){festlegen.rect&&karte.removeLayer(festlegen.rect);(festlegen.griffe||[]).forEach(m=>karte.removeLayer(m))}
 festlegen=null; gelaendeSig='-';
 if(speichern&&g){const c=g.getCenter();senden({op:'meta',f:{karte:{bounds:[[+g.getSouth().toFixed(7),+g.getWest().toFixed(7)],[+g.getNorth().toFixed(7),+g.getEast().toFixed(7)]],lat:+c.lat.toFixed(6),lng:+c.lng.toFixed(6),zoom:karte.getZoom()}}});toast('Schulgelände gespeichert – alle sehen jetzt nur noch euer Gelände.')}
 else render();
}
function markerAbgleichen(){
 gelaendeAnwenden();
 if(!karte) return; const sp=doc.stellplan||[];
 for(const id in marker) if(!sp.some(s=>s.id===id)){karte.removeLayer(marker[id].m);delete marker[id]}
 sp.forEach(s=>{
  const sig=s.titel+'|'+s.typ; let e=marker[s.id];
  if(!e){
   const m=L.marker([s.lat,s.lng],{icon:markerIcon(s),draggable:true,autoPan:true}).addTo(karte);
   m.on('dragstart',()=>{ziehen=true});
   m.on('dragend',ev=>{ziehen=false;const p=ev.target.getLatLng();senden({op:'set',coll:'stellplan',id:s.id,f:{lat:+p.lat.toFixed(7),lng:+p.lng.toFixed(7)}})});
   m.on('click',()=>spDialog(s.id));
   e=marker[s.id]={m,sig};
  } else {
   if(e.sig!==sig){e.m.setIcon(markerIcon(s));e.sig=sig}
   const p=e.m.getLatLng(); if(!ziehen&&(Math.abs(p.lat-s.lat)>1e-7||Math.abs(p.lng-s.lng)>1e-7)) e.m.setLatLng([s.lat,s.lng]);
  }
 });
}
function spNeu(item){
 let c=karte?karte.getCenter():karteAnsicht(); const gb=(doc.meta.karte||{}).bounds; if(gb&&karte&&!L.latLngBounds(gb).contains(c)) c=L.latLngBounds(gb).getCenter();
 const n=(doc.stellplan||[]).length; const off=((n%5)-2)*0.00008;
 senden({op:'add',coll:'stellplan',item:{id:uid('p'),lat:+(c.lat+off).toFixed(7),lng:+(c.lng+off).toFixed(7),...item}});
}
function spDialog(id){
 const s=(doc.stellplan||[]).find(x=>x.id===id); if(!s) return;
 dialog(`<h3>Stellplatz</h3><p class="sub">Name und Art ändern</p>
  <div class="feld"><label>Name</label><input name="titel" value="${esc(s.titel)}" required></div>
  <div class="feld"><label>Art</label><select name="typ">${Object.entries(TYPEN).map(([t,[n]])=>`<option value="${t}" ${t===s.typ?'selected':''}>${esc(n)}</option>`).join('')}</select></div>
  ${knoepfe('Speichern',lehrer?`<button type="submit" class="btn rot" name="del" value="1" style="margin-right:auto">${ico('trash')} Entfernen</button>`:'')}`,(v,sub)=>{
   if(sub&&sub.name==='del') senden({op:'del',coll:'stellplan',id});
   else senden({op:'set',coll:'stellplan',id,f:{titel:v.titel.trim()||s.titel,typ:v.typ}});
  });
}


/* =================== Kontakte (Firmen, Höfe, Vereine …) =================== */
const ARTEN={firma:['Firma / Lieferant','#3d6680','einkauf'],hof:['Hof / Landwirt','#6d5a3c','aehre'],tier:['Tiere','#8a6a4b','tier'],aussteller:['Aussteller','#3f7d4a','stand'],
 sponsor:['Sponsor / Spende','#b88a1e','stern'],verein:['Verein / Gruppe','#6a669c','leute'],presse:['Presse','#a0453a','zeitung'],amt:['Amt / Behörde','#5b6b73','ordner'],sonst:['Sonstiges','#7d7a2a','info']};
let kFilter='alle', kSuche='';
function kontaktKarte(k){
 const [an,af]=ARTEN[k.typ]||ARTEN.sonst; const tel=(k.tel||'').replace(/[^\d+]/g,'');
 return `<section class="card kontakt"><div class="kkopf" style="display:flex;gap:10px;align-items:flex-start">
   <span class="bico" style="background:${af};width:38px;height:38px">${ico((ARTEN[k.typ]||ARTEN.sonst)[2])}</span>
   <div style="flex:1;min-width:0"><h3>${esc(k.name)}</h3><span class="pill" style="margin-top:3px">${esc(an)}</span></div>
   <button class="edit" style="display:inline-flex" data-a="kEdit" data-id="${k.id}" aria-label="bearbeiten">${ico('edit')}</button></div>
  <div class="kdaten">
   ${k.ansprech?`<div>${ico('leute')}<span>${esc(k.ansprech)}</span></div>`:''}
   ${k.tel?`<div>${ico('telefon')}<a href="tel:${esc(tel)}">${esc(k.tel)}</a></div>`:''}
   ${k.mail?`<div>${ico('mail')}<a href="mailto:${esc(k.mail)}">${esc(k.mail)}</a></div>`:''}
   ${k.adresse?`<div>${ico('karte')}<span>${esc(k.adresse)}</span></div>`:''}
   ${k.was?`<div>${ico('list')}<span>${esc(k.was)}</span></div>`:''}
   ${k.notiz?`<div class="knotiz">${esc(k.notiz)}</div>`:''}
  </div>
  <div class="kfuss"><button class="pill wer ${k.wer?'set':''}" data-a="wer" data-c="kontakte" data-id="${k.id}">${ico('leute')}${esc(k.wer||'Wer kümmert sich?')}</button>
   <div class="seg">${STAT_K.map((s,i)=>`<button class="${(k.status||0)===i?'on s'+i:''}" data-a="kstat" data-id="${k.id}" data-v="${i}">${s}</button>`).join('')}</div></div>
 </section>`;
}
function vAdressen(){
 const alle=doc.kontakte||[];
 const q=kSuche.trim().toLowerCase();
 let l=alle.filter(k=>(kFilter==='alle'||k.typ===kFilter)&&(!q||[k.name,k.ansprech,k.was,k.adresse,k.notiz,k.wer].join(' ').toLowerCase().includes(q)));
 l.sort((a,b)=>String(a.name).localeCompare(String(b.name),'de'));
 const zu=alle.filter(k=>k.status===2).length;
 return `<div class="filter">
  <button class="chip ${kFilter==='alle'?'on':''}" data-a="kFilt" data-v="alle">Alle · ${alle.length}</button>
  ${Object.entries(ARTEN).map(([t,[n,f]])=>{const c=alle.filter(k=>k.typ===t).length;return c||kFilter===t?`<button class="chip ${kFilter===t?'on':''}" data-a="kFilt" data-v="${t}"><i class="dot" style="background:${f}"></i>${esc(n)} · ${c}</button>`:''}).join('')}
  <button class="btn ml" data-a="kNeu">${ico('plus')} Kontakt eintragen</button></div>
 <div class="banner" style="background:var(--hell);border-color:#cfdcbf;color:var(--tief)">${ico('leute')}<span><b>${alle.length} ${alle.length===1?'Kontakt':'Kontakte'}</b> · ${zu} zugesagt · ${alle.filter(k=>(k.status||0)===1).length} angefragt</span>
  <input id="kSuche" value="${esc(kSuche)}" placeholder="Suchen …" autocomplete="off" style="margin-left:auto;border:1.5px solid #cfdcbf;border-radius:10px;padding:7px 10px;min-width:0;width:200px;font-size:.95rem"></div>
 ${l.length?`<div class="grid g-kontakte">${l.map(kontaktKarte).join('')}</div>`:`<div class="card"><div class="leer">${alle.length?'Nichts gefunden.':'Noch keine Kontakte. Tippt auf „Kontakt eintragen“ – z. B. für Höfe, Firmen, Vereine, Sponsoren.'}</div></div>`}`;
}
function kontaktDialog(k,typVor){
 const neu=!k; k=k||{typ:typVor||(kFilter!=='alle'?kFilter:'firma'),name:'',ansprech:'',tel:'',mail:'',adresse:'',was:'',notiz:'',wer:'',status:0};
 const f=(n,l,ph,t='text')=>`<div class="feld"><label>${l}</label><input type="${t}" name="${n}" value="${esc(k[n]||'')}" placeholder="${ph}" autocomplete="off"></div>`;
 dialog(`<h3>${neu?'Kontakt eintragen':'Kontakt bearbeiten'}</h3><p class="sub">${neu?'Firma, Hof, Verein, Sponsor …':esc(k.name)}</p>
  <div class="feld"><label>Firma / Name</label><input name="name" value="${esc(k.name)}" required ${!neu&&!lehrer?'readonly title="Den Namen ändert die Lehrkraft"':''}></div>
  <div class="feld"><label>Art</label><select name="typ">${Object.entries(ARTEN).map(([t,[n]])=>`<option value="${t}" ${t===k.typ?'selected':''}>${esc(n)}</option>`).join('')}</select></div>
  ${f('ansprech','Ansprechpartner','z. B. Frau Müller')}
  <div class="reihe">${f('tel','Telefon','0123 456789','tel')}${f('mail','E-Mail','name@firma.de','email')}</div>
  ${f('adresse','Adresse','Straße, Ort')}
  ${f('was','Was / Worum geht es?','z. B. liefert Brötchen, bringt 2 Ziegen')}
  <div class="feld"><label>Notiz</label><textarea name="notiz" rows="2">${esc(k.notiz||'')}</textarea></div>
  ${knoepfe(neu?'Eintragen':'Speichern',!neu&&lehrer?`<button type="submit" class="btn rot" name="del" value="1" style="margin-right:auto">${ico('trash')} Löschen</button>`:'')}`,(v,sub)=>{
   if(sub&&sub.name==='del'){senden({op:'del',coll:'kontakte',id:k.id});return}
   const daten={typ:v.typ,ansprech:v.ansprech.trim(),tel:v.tel.trim(),mail:v.mail.trim(),adresse:v.adresse.trim(),was:v.was.trim(),notiz:v.notiz.trim()};
   if(neu) senden({op:'add',coll:'kontakte',item:{id:uid('c'),name:v.name.trim(),wer:'',status:0,...daten}});
   else { if(lehrer&&v.name.trim()!==k.name) daten.name=v.name.trim(); senden({op:'set',coll:'kontakte',id:k.id,f:daten}); }
  });
}

/* =================== Ansichten =================== */
const TABS=[['start','Start','home'],['aufgaben','Aufgaben','list'],['klassen','Klassen-Projekte','klasse'],['stellplan','Stellplan','karte'],['essen','Essen & Einkauf','topf'],['deko','Deko','blume'],['kontakte','Tiere & Aussteller','tier'],['adressen','Kontakte','adressbuch'],['wer','Wer macht was?','leute']];
function renderTabs(){$('#tabs').innerHTML=TABS.map(([k,l,i])=>`<button class="${ansicht===k?'on':''}" data-a="tab" data-k="${k}">${ico(i)}${l}</button>`).join('')}

function vStart(){
 const m=doc.meta, tage=tageBis(m.datum);
 const alle=doc.tasks, fertig=alle.filter(t=>t.done).length, pr=alle.length?Math.round(fertig/alle.length*100):0;
 const datumLang=new Date(m.datum+'T12:00').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 // Monat: aktueller Monat, frühestens Januar 2027, spätestens Festmonat
 const fest=new Date(m.datum+'T12:00'), festK=fest.getFullYear()*12+fest.getMonth();
 const jetzt=new Date(); let basis=Math.max(jetzt.getFullYear()*12+jetzt.getMonth(), 2027*12+0); basis=Math.min(basis,festK);
 const k=Math.min(Math.max(basis+monatVersatz,2027*12+0),festK); const y=Math.floor(k/12), mo=k%12;
 const monatName=new Date(y,mo,1).toLocaleDateString('de-DE',{month:'long'});
 const imMonat=alle.filter(t=>{if(!t.due)return false;const d=new Date(t.due+'T12:00');return d.getFullYear()===y&&d.getMonth()===mo}).sort((a,b)=>(a.done-b.done)||a.due.localeCompare(b.due));
 const monatsStart=`${y}-${String(mo+1).padStart(2,'0')}-01`;
 const vorher=k===basis?alle.filter(t=>!t.done&&t.due&&t.due<monatsStart).sort((a,b)=>a.due.localeCompare(b.due)):[];
 const nOk=imMonat.filter(t=>t.done).length;
 // Kacheln
 const kachel=(ziel,data,farbe,icon,name,f,n,einheit)=>`<button class="kachel" data-a="${ziel}" ${data}><span class="bico" style="background:${farbe}">${ico(icon)}</span>
   <span class="kn">${esc(name)}</span><span class="kz"><b>${f}</b> von ${n} ${einheit}</span><span class="bar"><i style="width:${n?f/n*100:0}%;background:${farbe}"></i></span></button>`;
 const zielB={essen:'essen',tiere:'kontakte'};
 const kacheln=doc.bereiche.map(b=>{const ts=alle.filter(t=>t.b===b.id),f=ts.filter(t=>t.done).length;
   return zielB[b.id]?kachel('tab',`data-k="${zielB[b.id]}"`,b.farbe,b.icon,b.name,f,ts.length,'erledigt'):kachel('zuBereich',`data-b="${b.id}"`,b.farbe,b.icon,b.name,f,ts.length,'erledigt')}).join('')
  +(()=>{const kf=doc.klassen.filter(k=>SCHRITTE.every(([s])=>(s==='mitmach'&&!k.mitmach)||k.steps[s])).length;return kachel('tab','data-k="klassen"','#2f4a1f','klasse','Klassen-Projekte',kf,doc.klassen.length,'Stände fertig')})()
  +(()=>{const sp=doc.stellplan||[];return kachel('tab','data-k="stellplan"','#46622a','karte','Stellplan',doc.klassen.filter(k=>sp.some(s=>s.klasse===k.id)).length,doc.klassen.length,'Klassen eingezeichnet')})()
  +(()=>{const k=doc.kontakte||[];return kachel('tab','data-k="adressen"','#3d6680','adressbuch','Kontakte',k.filter(x=>x.status===2).length,k.length,'zugesagt')})()
  +(()=>{const a=doc.deko.filter(d=>!d.aus);return kachel('tab','data-k="deko"','#8a6a4b','blume','Deko',a.filter(d=>d.status===2).length,a.length,'fertig')})();
 const zuletzt=alle.filter(t=>t.done&&t.doneAt).sort((a,b)=>b.doneAt.localeCompare(a.doneAt)).slice(0,7);
 const R=52,U=2*Math.PI*R;
 return `
 <section class="card hero">
  <svg class="scene" viewBox="0 0 400 200" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
   <path d="M30 190V110l70-50 70 50v80z"/><path d="M60 190v-50h80v50M60 140l80 50M140 140l-80 50"/><path d="M90 95h20v20H90z"/>
   <path d="M200 190v-95c0-22 40-22 40 0v95"/><path d="M200 100h40"/><path d="M0 190h400"/>
   <path d="M290 190v-40M290 160c-10-2-14-10-14-18 9 1 14 8 14 18zM290 160c10-2 14-10 14-18-9 1-14 8-14 18zM290 145c-9-2-12-9-12-16 8 1 12 7 12 16zM290 145c9-2 12-9 12-16-8 1-12 7-12 16z"/>
   <path d="M330 190v-30M330 168c-8-1-11-8-11-14 7 1 11 6 11 14zM330 168c8-1 11-8 11-14-7 1-11 6-11 14z"/><circle cx="360" cy="40" r="18"/>
  </svg>
  <div><div class="eyebrow">Lernwerkstatt · Wir planen gemeinsam</div><h1>${esc(m.titel)} ${fest.getFullYear()}</h1>
   <p>${esc(datumLang)}${m.untertitel?' · '+esc(m.untertitel):''}</p>
   ${lehrer?`<button class="btn sek" style="margin-top:12px;background:rgba(255,255,255,.15);color:#fff" data-a="editMeta">${ico('edit')} Grunddaten</button>`:''}</div>
  <div class="count"><b>${Math.max(tage,0)}</b><span>${tage===1?'Tag':'Tage'} bis zum Fest</span></div>
  <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" stroke="rgba(255,255,255,.18)" stroke-width="11" fill="none"/>
   <circle cx="60" cy="60" r="${R}" stroke="#e9c46a" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="${U*pr/100} ${U}"/></svg>
   <div class="lbl"><div>${pr}%<small>${fertig} von ${alle.length} erledigt</small></div></div></div>
 </section>
 <div class="grid g-todo" ${zuletzt.length?'':'style="grid-template-columns:1fr"'}>
  <section class="card todo-karte"><h2><span class="todo-ico">${ico('kalender')}</span><span><small>Das ist jetzt dran</small>To-do im ${monatName}</span>${imMonat.length?`<span class="todo-zahl">${nOk} von ${imMonat.length} erledigt</span>`:''}
    <span class="sp mnav"><button data-a="monat" data-v="-1" ${k<=2027*12?'disabled':''} aria-label="Monat davor">‹</button><button data-a="monat" data-v="1" ${k>=festK?'disabled':''} aria-label="Nächster Monat">›</button></span>
    <button class="btn" data-a="neuTask">${ico('plus')}<span class="lt">Aufgabe</span></button></h2>
   ${monatVersatz&&k!==basis?`<div class="hint" style="margin:-6px 0 10px">Vorschau – <a href="#" data-a="monat" data-v="0" style="color:var(--gruen);font-weight:800">zurück zum aktuellen Monat</a></div>`:''}
   ${vorher.length?`<div class="gruppe-t" style="color:var(--rot);margin-top:0">Noch offen aus den Monaten davor</div><div class="todo-l">${vorher.map(t=>taskHTML(t,{bereich:true})).join('')}</div><div class="gruppe-t">${monatName}</div>`:''}
   <div class="todo-l">${imMonat.length?imMonat.map(t=>taskHTML(t,{bereich:true})).join(''):'<div class="leer">In diesem Monat ist nichts fällig.</div>'}</div>
   ${k===festK?`<div class="pill due" style="margin-top:10px">${ico('aehre')} ${fmt(m.datum)}: Hoffest!</div>`:''}
  </section>
  ${zuletzt.length?`<section class="card feed"><h2>${ico('check')} Zuletzt erledigt</h2>
   ${zuletzt.length?zuletzt.map(t=>`<div class="mini ok"><span class="d ok">${ico('check','')}</span><div><div>${esc(t.text)}</div><div class="hint">${esc(t.doneBy||'')} · ${fmt(t.doneAt)}</div></div></div>`).join(''):''}
  </section>`:''}
 </div>
 <div class="g-kacheln">${kacheln}</div>`;
}

function vAufgaben(){
 let ts=doc.tasks.slice();
 if(filt.st==='offen') ts=ts.filter(offen); if(filt.st==='erledigt') ts=ts.filter(t=>t.done);
 const bs=doc.bereiche.filter(b=>filt.b==='alle'||b.id===filt.b);
 const chips=`<div class="filter">
  ${['offen','erledigt','alle'].map(s=>`<button class="chip ${filt.st===s?'on':''}" data-a="fst" data-v="${s}">${s[0].toUpperCase()+s.slice(1)}</button>`).join('')}
  <span style="width:10px"></span>
  <button class="chip ${filt.b==='alle'?'on':''}" data-a="fb" data-v="alle">Alle Bereiche</button>
  ${doc.bereiche.map(b=>`<button class="chip ${filt.b===b.id?'on':''}" data-a="fb" data-v="${b.id}"><i class="dot" style="background:${b.farbe}"></i>${esc(b.name)}</button>`).join('')}
  <button class="btn ml" data-a="neuTask">${ico('plus')} Aufgabe</button></div>`;
 const blocks=bs.map(b=>{const l=ts.filter(t=>t.b===b.id).sort((a,c)=>(a.due||'9').localeCompare(c.due||'9'));
  const alle=doc.tasks.filter(t=>t.b===b.id),f=alle.filter(t=>t.done).length;
  if(!l.length&&filt.b==='alle') return '';
  return `<section class="card"><h2><span class="bico" style="background:${b.farbe};width:34px;height:34px">${ico(b.icon)}</span>${esc(b.name)}<span class="num sp">${f}/${alle.length}</span></h2>
   ${l.length?l.map(t=>taskHTML(t)).join(''):'<div class="leer">Keine Aufgaben in dieser Auswahl.</div>'}
   <button class="btn sek" style="margin-top:8px" data-a="neuTask" data-b="${b.id}">${ico('plus')} Aufgabe hier</button></section>`}).join('');
 return chips+`<div class="grid g-2">${blocks||'<div class="leer">Alles erledigt!</div>'}</div>`;
}

function vKlassen(){
 const karten=doc.klassen.map(k=>{
  const st=SCHRITTE.filter(([s])=>!(s==='mitmach'&&!k.mitmach));const f=st.filter(([s])=>k.steps[s]).length;
  return `<section class="card klasse"><div class="kkopf"><span class="kl-badge ${k.kl.startsWith('GS')?'gs':''}">${esc(k.kl)}</span>
   <div style="flex:1;min-width:0"><h3>${esc(k.thema)}</h3><div class="lehr">${esc(k.lehrer)}</div></div>
   <button class="edit" data-a="editKlasse" data-id="${k.id}">${ico('edit')}</button></div>
   <div class="mat">${k.platz?`<span class="pill">${ico('stand')}${esc(k.platz)}</span>`:''}${k.mitmach?`<span class="pill due">Mitmachangebot</span>`:''}</div>
   <div class="schritte">${SCHRITTE.map(([s,l])=>{const na=s==='mitmach'&&!k.mitmach;const ok=!na&&k.steps[s];
     return `<button class="schritt ${ok?'ok':''} ${na?'na':''}" ${na?'disabled':`data-a="schritt" data-id="${k.id}" data-s="${s}"`}><span class="chk ${ok?'ok':''}">${ico('check','')}</span>${l}</button>`}).join('')}</div>
   <div style="display:flex;align-items:center;gap:10px;margin-top:12px"><div class="bar" style="flex:1;margin:0"><i style="width:${f/st.length*100}%"></i></div><span class="num">${f}/${st.length}</span></div>
  </section>`}).join('');
 const pav=doc.klassen.filter(k=>/pavillon/i.test(k.platz)).length;
 return `<div class="banner">${ico('stand')}<span><b>Pavillons:</b> 8 vorhanden, davon 1 großer. Bei ${pav} Klassen ist ein Pavillon eingeplant.</span></div>
  <div class="grid g-klassen">${karten}</div>`;
}

function vEssen(){
 const m=doc.meta;
 const gruppen=[...new Set(doc.einkauf.map(e=>e.gruppe))];
 const f=doc.einkauf.filter(e=>e.done).length;
 const liste=gruppen.map(g=>`<div class="gruppe-t">${esc(g)}</div>`+doc.einkauf.filter(e=>e.gruppe===g).map(e=>`
  <div class="zeile"><button class="chk ${e.done?'ok':''}" data-a="tglE" data-id="${e.id}">${ico('check','')}</button>
   <span class="grow" style="${e.done?'text-decoration:line-through;color:#8d927f':''}">${esc(e.artikel)}</span>
   <input class="anz ${e.menge?'set':''}" data-anz="${e.id}" value="${esc(e.menge)}" placeholder="benötigte Anzahl" aria-label="Benötigte Anzahl: ${esc(e.artikel)}" autocomplete="off">
   <button class="pill wer ${e.wer?'set':''}" data-a="wer" data-c="einkauf" data-id="${e.id}">${ico('leute')}${esc(e.wer||'Wer kauft?')}</button>
   ${lehrer?`<button class="edit" data-a="del" data-c="einkauf" data-id="${e.id}">${ico('trash')}</button>`:''}</div>`).join('')).join('');
 const essTasks=doc.tasks.filter(t=>t.b==='essen').sort((a,b)=>(a.due||'').localeCompare(b.due||''));
 return `<div class="grid g-2">
  <div class="grid" style="align-content:start">
   <section class="card"><h2>${ico('topf')} Das gibt es zu essen ${lehrer?`<button class="edit sp" style="display:inline-flex" data-a="editMenu">${ico('edit')}</button>`:''}</h2>
    <ul class="menu-l">${(m.menu||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    <p class="hint" style="margin:12px 0 0">Portionen Bauerntopf: <b>${esc(m.portionen||'noch offen')}</b></p></section>
   <section class="card"><h2>${ico('list')} Aufgaben rund ums Essen</h2>${essTasks.map(t=>taskHTML(t)).join('')}</section>
  </div>
  <section class="card"><h2>${ico('einkauf')} Einkaufsliste<span class="num sp">${f}/${doc.einkauf.length}</span></h2>${liste}
   <form data-form="einkauf" style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap">
    <select name="gruppe" class="feldmini" style="border:1.5px solid var(--linie);border-radius:12px;padding:10px">${[...new Set([...gruppen,'Bauerntopf','Grill','Geschirr & Tisch','Getränke','Deko','Sonstiges'])].map(g=>`<option>${esc(g)}</option>`).join('')}</select>
    <input name="artikel" placeholder="Was wird gebraucht?" required style="flex:1;min-width:150px;border:1.5px solid var(--linie);border-radius:12px;padding:10px">
    <input name="menge" placeholder="Anzahl" style="width:110px;border:1.5px solid var(--linie);border-radius:12px;padding:10px">
    <button class="btn">${ico('plus')}</button></form></section>
 </div>`;
}

function vDeko(){
 const aktiv=doc.deko.filter(d=>!d.aus), weg=doc.deko.filter(d=>d.aus);
 const fertig=aktiv.filter(d=>d.status===2).length;
 const zeile=d=>`<div class="zeile ${d.aus?'weg':''}"><span class="grow">${esc(d.name)}</span>
   ${d.aus?'':`<button class="pill wer ${d.wer?'set':''}" data-a="wer" data-c="deko" data-id="${d.id}">${ico('leute')}${esc(d.wer||'Wer bastelt?')}</button>
   <div class="seg">${['offen','in Arbeit','fertig'].map((l,i)=>`<button class="${d.status===i?'on s'+i:''}" data-a="dstat" data-id="${d.id}" data-v="${i}">${l}</button>`).join('')}</div>`}
   ${lehrer?`<button class="edit" data-a="dAus" data-id="${d.id}" title="${d.aus?'wieder aufnehmen':'streichen'}">${ico(d.aus?'plus':'trash')}</button>`:''}</div>`;
 return `<section class="card" style="max-width:980px"><h2>${ico('blume')} Deko-Ideen für die Stände<span class="num sp">${fertig}/${aktiv.length} fertig</span></h2>
  ${aktiv.map(zeile).join('')}
  <form data-form="deko" style="display:flex;gap:8px;margin-top:14px"><input name="name" placeholder="Neue Deko-Idee" required style="flex:1;border:1.5px solid var(--linie);border-radius:12px;padding:10px"><button class="btn">${ico('plus')}</button></form>
  ${weg.length?`<div class="gruppe-t" style="margin-top:22px;color:var(--grau)">Gestrichen</div>${weg.map(zeile).join('')}`:''}</section>`;
}

function vKontakte(){
 const spalte=(typ,titel,icn,ph)=>{const l=doc.kontakte.filter(k=>k.typ===typ);
  return `<section class="card"><h2>${ico(icn)} ${titel}<span class="num sp">${l.filter(k=>k.status===2).length} zugesagt</span></h2>
   ${l.length?l.map(k=>`<div class="zeile" style="flex-wrap:wrap"><span class="grow">${esc(k.name)}${k.was?`<div class="hint" style="font-weight:600">${esc(k.was)}</div>`:''}</span>
     <button class="pill wer ${k.wer?'set':''}" data-a="wer" data-c="kontakte" data-id="${k.id}">${ico('leute')}${esc(k.wer||'Wer fragt an?')}</button>
     <div class="seg">${STAT_K.map((s,i)=>`<button class="${k.status===i?'on s'+i:''}" data-a="kstat" data-id="${k.id}" data-v="${i}">${s}</button>`).join('')}</div>
     ${lehrer?`<button class="edit" data-a="del" data-c="kontakte" data-id="${k.id}">${ico('trash')}</button>`:''}</div>`).join('')
     :`<div class="leer">Noch nichts eingetragen.</div>`}
   <form data-form="kontakt" data-typ="${typ}" style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-top:14px">
    <input name="name" placeholder="${ph[0]}" required style="border:1.5px solid var(--linie);border-radius:12px;padding:10px;min-width:0">
    <input name="was" placeholder="${ph[1]}" style="border:1.5px solid var(--linie);border-radius:12px;padding:10px;min-width:0">
    <button class="btn">${ico('plus')}</button></form></section>`};
 const kt=doc.tasks.filter(t=>t.b==='tiere').sort((a,b)=>(a.due||'').localeCompare(b.due||''));
 return `<div class="grid g-2">${spalte('tier','Tiere','tier',['Tier oder Hof','Was / wie viele?'])}${spalte('aussteller','Aussteller','stand',['Name / Betrieb','Was wird gezeigt?'])}</div>
  <section class="card" style="margin-top:18px"><h2>${ico('list')} Aufgaben dazu</h2>${kt.map(t=>taskHTML(t)).join('')}</section>`;
}

function vWer(){
 const P={};const add=(n,item)=>String(n||'').split(/,|&|\bund\b|\//).map(x=>x.trim()).filter(x=>x&&x!=='–').forEach(x=>(P[x]=P[x]||[]).push(item));
 doc.tasks.forEach(t=>{ if(t.done) add(t.doneBy||t.wer,{tx:t.text,ok:true}); else add(t.wer,{tx:t.text,ok:false}); });
 doc.einkauf.forEach(e=>add(e.wer,{tx:'Einkauf: '+e.artikel,ok:e.done}));
 doc.deko.filter(d=>!d.aus).forEach(d=>add(d.wer,{tx:'Deko: '+d.name,ok:d.status===2}));
 doc.kontakte.forEach(k=>add(k.wer,{tx:(k.typ==='tier'?'Tiere: ':'Aussteller: ')+k.name,ok:k.status===2}));
 const namen=Object.keys(P).filter(n=>n!=='Planungsteam').sort((a,b)=>a.localeCompare(b,'de'));
 const offenOhne=doc.tasks.filter(t=>!t.done&&!t.wer).length;
 if(!namen.length) return `<div class="card"><div class="leer">Noch niemand eingetragen. Tippt bei einer Aufgabe auf „Wer übernimmt?“.</div></div>`;
 return `${offenOhne?`<div class="banner">${ico('leute')}<span><b>${offenOhne} offene Aufgaben</b> haben noch niemanden. <a href="#" data-a="tab" data-k="aufgaben" style="color:inherit;font-weight:800">Zu den Aufgaben</a></span></div>`:''}
 <div class="grid g-pers">${namen.map(n=>{const l=P[n].sort((a,b)=>a.ok-b.ok);const f=l.filter(x=>x.ok).length;
  return `<section class="card"><div class="pkopf"><span class="avatar" style="background:${farbe(n)}">${esc(initialen(n))}</span><div style="flex:1"><b>${esc(n)}</b><div class="hint">${f} erledigt · ${l.length-f} offen</div></div></div>
   <div class="bar" style="margin-bottom:10px"><i style="width:${f/l.length*100}%"></i></div>
   ${l.map(x=>`<div class="mini ${x.ok?'ok':''}"><span class="d ${x.ok?'ok':''}">${x.ok?ico('check',''):''}</span><span>${esc(x.tx)}</span></div>`).join('')}</section>`}).join('')}</div>`;
}

function render(){
 if(!doc) return;
 document.body.classList.toggle('lehrer',lehrer);
  renderTabs();
 const V={adressen:vAdressen,stellplan:vStellplan,start:vStart,aufgaben:vAufgaben,klassen:vKlassen,essen:vEssen,deko:vDeko,kontakte:vKontakte,wer:vWer};
 const y=window.scrollY;
 $('#main').innerHTML=(V[ansicht]||vStart)();
 window.scrollTo(0,y);
 if(ansicht==='stellplan') karteMontieren();
}

/* =================== Dialoge =================== */
function dialogOffen(){return !!$('.ov')}
function dialog(html,onSubmit){
 const ov=document.createElement('div');ov.className='ov';ov.innerHTML=`<form class="dlg">${html}</form>`;
 document.body.appendChild(ov);const f=ov.querySelector('form');
 const zu=()=>ov.remove();
 ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-zu]'))zu()});
 f.addEventListener('submit',e=>{e.preventDefault();const r=onSubmit(Object.fromEntries(new FormData(f)),e.submitter);if(r!==false)zu()});
 ov.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>{const i=f.querySelector('input[name=wer]');i.value=i.value?i.value+', '+b.dataset.fill:b.dataset.fill;i.focus()});
 setTimeout(()=>{const i=f.querySelector('input:not([type=hidden]),textarea');i&&i.focus()},50);
 document.addEventListener('keydown',function k(e){if(e.key==='Escape'){zu();document.removeEventListener('keydown',k)}});
 return f;
}
function namenSchnell(){const n=namenListe().slice(0,14);return n.length?`<div class="schnell">${n.map(x=>`<button type="button" data-fill="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}
const knoepfe=(ok='Speichern',extra='')=>`<div class="knoepfe">${extra}<button type="button" class="btn sek" data-zu>Abbrechen</button><button class="btn">${ok}</button></div>`;

function werDialog(coll,id,titel,abhaken){
 const it=doc[coll].find(x=>x.id===id);
 dialog(`<h3>${titel}</h3><p class="sub">${esc(it.text||it.artikel||it.name)}</p>
  <div class="feld"><label>Name oder Klasse</label><input name="wer" value="${esc(abhaken?(it.wer||''):(it.wer||''))}" placeholder="z. B. Lea, Tim oder SK 6" autocomplete="off"></div>
  ${namenSchnell()}${knoepfe(abhaken?'Abhaken':'Speichern')}`,v=>{
   const w=v.wer.trim();
   if(abhaken) senden({op:'set',coll,id,f:{done:true,doneBy:w,doneAt:heute(),wer:it.wer||w}});
   else senden({op:'set',coll,id,f:{wer:w}});
  });
}

function taskDialog(t,b){
 const neu=!t;t=t||{text:'',b:b||(filt.b!=='alle'?filt.b:doc.bereiche[0].id),due:'',wer:''};
 dialog(`<h3>${neu?'Neue Aufgabe':'Aufgabe bearbeiten'}</h3><p class="sub">${neu?'Was muss noch erledigt werden?':''}</p>
  <div class="feld"><label>Aufgabe</label><textarea name="text" rows="2" required>${esc(t.text)}</textarea></div>
  <div class="reihe"><div class="feld"><label>Bereich</label><select name="b">${doc.bereiche.map(x=>`<option value="${x.id}" ${x.id===t.b?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
  <div class="feld"><label>Erledigt bis</label><input type="date" name="due" value="${esc(t.due)}"></div></div>
  <div class="feld"><label>Wer übernimmt?</label><input name="wer" value="${esc(t.wer)}" autocomplete="off" placeholder="Name oder Klasse"></div>${namenSchnell()}
  ${knoepfe(neu?'Hinzufügen':'Speichern',!neu&&lehrer?`<button type="submit" class="btn rot" name="del" value="1" style="margin-right:auto">${ico('trash')} Löschen</button>`:'')}`,(v,sub)=>{
   if(sub&&sub.name==='del'){if(confirmBox())senden({op:'del',coll:'tasks',id:t.id});return}
   if(neu) senden({op:'add',coll:'tasks',item:{id:uid('t'),b:v.b,text:v.text.trim(),due:v.due||'',wer:v.wer.trim(),done:false,doneBy:'',doneAt:''}});
   else senden({op:'set',coll:'tasks',id:t.id,f:{text:v.text.trim(),b:v.b,due:v.due||t.due,wer:v.wer.trim()}});
  });
}
function confirmBox(){return true}

function klasseDialog(k){
 dialog(`<h3>${esc(k.kl)} bearbeiten</h3><p class="sub"></p>
  <div class="reihe"><div class="feld"><label>Klasse</label><input name="kl" value="${esc(k.kl)}"></div><div class="feld"><label>Lehrkraft</label><input name="lehrer" value="${esc(k.lehrer)}"></div></div>
  <div class="feld"><label>Projekt / Thema</label><input name="thema" value="${esc(k.thema)}"></div>
  <div class="feld"><label>Platz & Material</label><input name="platz" value="${esc(k.platz)}" placeholder="z. B. 1 Pavillon, 4 Tische"></div>
  <div class="feld"><label>Mitmachangebot</label><select name="mitmach"><option value="1" ${k.mitmach?'selected':''}>ja, geplant</option><option value="0" ${k.mitmach?'':'selected'}>nein</option></select></div>
  ${knoepfe()}`,v=>senden({op:'set',coll:'klassen',id:k.id,f:{kl:v.kl,lehrer:v.lehrer,thema:v.thema,platz:v.platz,mitmach:v.mitmach==='1'}}));
}
function metaDialog(){
 const m=doc.meta;
 dialog(`<h3>Grunddaten</h3><p class="sub">Titel und Datum des Festes</p>
  <div class="feld"><label>Titel</label><input name="titel" value="${esc(m.titel)}"></div>
  <div class="feld"><label>Untertitel</label><input name="untertitel" value="${esc(m.untertitel)}"></div>
  <div class="feld"><label>Datum</label><input type="date" name="datum" value="${esc(m.datum)}"></div>${knoepfe()}`,v=>senden({op:'meta',f:v}));
}
function menuDialog(){
 const m=doc.meta;
 dialog(`<h3>Essen</h3><p class="sub">Ein Gericht pro Zeile</p>
  <div class="feld"><label>Speiseplan</label><textarea name="menu" rows="5">${esc((m.menu||[]).join('\n'))}</textarea></div>
  <div class="feld"><label>Portionen Bauerntopf</label><input name="portionen" value="${esc(m.portionen)}" placeholder="z. B. ca. 200"></div>${knoepfe()}`,
  v=>senden({op:'meta',f:{menu:v.menu.split('\n').map(s=>s.trim()).filter(Boolean),portionen:v.portionen}}));
}
function qrDialog(){
 const url=HF.kurz+'?'+HF.code;
 dialog(`<h3>Schüler-Code</h3><p class="sub">Die Schüler öffnen <b style="color:var(--text)">${esc(HF.kurz.replace(/^https?:\/\//,''))}</b> und geben den Code ein – oder scannen den QR-Code.</p>
  <div style="text-align:center;font:900 2.6rem/1 var(--sans);letter-spacing:.18em;color:var(--tief);background:var(--hell);border-radius:14px;padding:16px;margin-bottom:12px">${esc(HF.code)}</div>
  <div id="qr"></div>
  <div class="feld" style="margin-top:12px"><label>Link mit Code – zum Speichern als Lesezeichen</label><input readonly value="${esc(url)}" onclick="this.select()"></div>
  <p class="hint" style="margin:-4px 0 0">Wer diesen Link als Lesezeichen speichert, kommt immer ohne Code-Eingabe hinein – auch auf Laptops, die beim Neustart alles vergessen.</p>
  <div class="knoepfe"><button type="button" class="btn sek" id="neuCode">${ico('lock')} Neuer Code</button><button type="button" class="btn" data-zu>Schließen</button></div>
  <p class="hint" style="margin:10px 0 0">Neuer Code: Wer den alten Code hat, kommt nicht mehr hinein.</p>
  <div style="border-top:1px solid var(--linie);margin-top:16px;padding-top:14px">
   <h3 style="font-size:1.15rem">Lehrer-Code für Kolleginnen</h3>
   <p class="sub" style="margin-bottom:8px">Damit melden sich Kolleginnen an jeder Tafel und jedem Gerät als Lehrkraft an – gleiche Adresse, statt des Schüler-Codes. Nicht an die Tafel schreiben!</p>
   <div style="text-align:center;font:900 1.7rem/1 var(--sans);letter-spacing:.16em;color:#86621b;background:#fff6df;border:1px solid #e6c77f;border-radius:14px;padding:12px">${esc(HF.lcode)}</div>
   ${HF.owner?`<div class="knoepfe"><button type="button" class="btn sek" id="neuLCode">${ico('lock')} Neuer Lehrer-Code</button></div><p class="hint" style="margin:6px 0 0">Neuer Lehrer-Code: Alle Geräte, die mit dem alten angemeldet sind, sind dann draußen.</p>`:''}
  </div>`,()=>{});
 if($('#neuLCode')) $('#neuLCode').onclick=async()=>{try{const r=await fetch('api.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'neuerLehrerCode'})});const j=await r.json();if(j.code){HF.lcode=j.code;$('.ov').remove();qrDialog();toast('Neuer Lehrer-Code: '+j.code)}else toast(j.fehler||'Nicht geklappt.')}catch(e){toast('Nicht geklappt.')}};
 try{new QRCode($('#qr'),{text:url,width:480,height:480,colorDark:'#2f4a1f',colorLight:'#ffffff'})}catch(e){$('#qr').textContent='QR-Code konnte nicht geladen werden.'}
 $('#neuCode').onclick=async()=>{try{const r=await fetch('api.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'neuerCode'})});const j=await r.json();if(j.code){HF.code=j.code;$('.ov').remove();qrDialog();toast('Neuer Code: '+j.code)}}catch(e){toast('Nicht geklappt.')}};
}

/* =================== Klicks =================== */
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');if(!el||!doc)return;
 const a=el.dataset.a,id=el.dataset.id;
 if(el.tagName==='A')e.preventDefault();
 if(a==='tab'){ansicht=el.dataset.k;try{localStorage.setItem('hf_tab',ansicht)}catch(e){};render();window.scrollTo(0,0)}
 if(a==='zuBereich'){ansicht='aufgaben';filt={st:'alle',b:el.dataset.b};render();window.scrollTo(0,0)}
 if(a==='due'){const t=doc.tasks.find(x=>x.id===id);dialog(`<h3>Bis wann?</h3><p class="sub">${esc(t.text)}</p>
   <div class="feld"><label>Erledigt bis</label><input type="date" name="due" value="${esc(t.due||'')}" min="${heute()}" max="${doc.meta.datum}"></div>
   ${knoepfe('Speichern',t.due?`<button type="submit" class="btn rot" name="weg" value="1" style="margin-right:auto">Termin entfernen</button>`:'')}`,(v,sub)=>senden({op:'set',coll:'tasks',id,f:{due:sub&&sub.name==='weg'?'':(v.due||'')}}))}
 if(a==='spKlasse'){const k=doc.klassen.find(x=>x.id===id);spNeu({klasse:k.id,typ:/pavillon/i.test(k.platz)?'pavillon':'stand',titel:k.kl+' · '+k.thema})}
 if(a==='spNeu'){const t=el.dataset.t;dialog(`<h3>${esc(TYPEN[t][0])}</h3><p class="sub">Wie soll der Stellplatz heißen?</p><div class="feld"><label>Name</label><input name="titel" value="${esc(TYPEN[t][0])}" required></div>${knoepfe('Eintragen')}`,v=>spNeu({typ:t,titel:v.titel.trim()}))}
 if(a==='spEdit') spDialog(id);
 if(a==='spZeigen'){const s=doc.stellplan.find(x=>x.id===id);if(karte){karte.flyTo([s.lat,s.lng],Math.max(karte.getZoom(),19));window.scrollTo({top:$('#kartePlatz').getBoundingClientRect().top+scrollY-120,behavior:'smooth'})}}
 if(a==='spVoll'){vollbild=!vollbild;render()}
 if(a==='spGelaende') gelaendeStart();
 if(a==='spGelaendeOk') gelaendeEnde(true);
 if(a==='spGelaendeAbbr') gelaendeEnde(false);
 if(a==='spAusschnitt'&&karte){const c=karte.getCenter();senden({op:'meta',f:{karte:{lat:+c.lat.toFixed(6),lng:+c.lng.toFixed(6),zoom:karte.getZoom()}}});toast('Ausschnitt gespeichert – so sehen ihn alle.')}
 if(a==='kFilt'){kFilter=el.dataset.v;render()}
 if(a==='kNeu') kontaktDialog(null);
 if(a==='kEdit') kontaktDialog(doc.kontakte.find(x=>x.id===id));
 if(a==='ohneAlle'){ohneAlle=!ohneAlle;render()}
 if(a==='monat'){monatVersatz=el.dataset.v==='0'?0:monatVersatz+(+el.dataset.v);render()}
 if(a==='fst'){filt.st=el.dataset.v;render()}
 if(a==='fb'){filt.b=el.dataset.v;render()}
 if(a==='tgl'){const t=doc.tasks.find(x=>x.id===id);
   if(t.done) senden({op:'set',coll:'tasks',id,f:{done:false,doneBy:'',doneAt:''}});
   else werDialog('tasks',id,'Wer hat das erledigt?',true);}
 if(a==='wer') werDialog(el.dataset.c,id,el.dataset.c==='einkauf'?'Wer kauft das ein?':el.dataset.c==='deko'?'Wer bastelt das?':el.dataset.c==='kontakte'?'Wer kümmert sich?':'Wer übernimmt das?');
 if(a==='neuTask') taskDialog(null,el.dataset.b);
 if(a==='editTask') taskDialog(doc.tasks.find(x=>x.id===id));
 if(a==='editKlasse') klasseDialog(doc.klassen.find(x=>x.id===id));
 if(a==='editMeta') metaDialog();
 if(a==='editMenu') menuDialog();
 if(a==='schritt'){const k=doc.klassen.find(x=>x.id===id);senden({op:'set',coll:'klassen',id,f:{steps:{...k.steps,[el.dataset.s]:!k.steps[el.dataset.s]}}})}
 if(a==='tglE'){const x=doc.einkauf.find(z=>z.id===id);senden({op:'set',coll:'einkauf',id,f:{done:!x.done}})}
 if(a==='menge'){const x=doc.einkauf.find(z=>z.id===id);dialog(`<h3>Menge</h3><p class="sub">${esc(x.artikel)}</p><div class="feld"><label>Wie viel?</label><input name="menge" value="${esc(x.menge)}" placeholder="z. B. 10 kg, 200 Stück"></div>${knoepfe()}`,v=>senden({op:'set',coll:'einkauf',id,f:{menge:v.menge.trim()}}))}
 if(a==='dstat') senden({op:'set',coll:'deko',id,f:{status:+el.dataset.v}});
 if(a==='kstat') senden({op:'set',coll:'kontakte',id,f:{status:+el.dataset.v}});
 if(a==='dAus'){const d=doc.deko.find(z=>z.id===id);senden({op:'set',coll:'deko',id,f:{aus:!d.aus}})}
 if(a==='del') senden({op:'del',coll:el.dataset.c,id});
});
document.addEventListener('change',e=>{
 const i=e.target.closest('[data-anz]');if(!i||!doc)return;
 const x=doc.einkauf.find(z=>z.id===i.dataset.anz);const v=i.value.trim();
 if(x&&v!==(x.menge||'')) senden({op:'set',coll:'einkauf',id:x.id,f:{menge:v}});
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-anz]'))e.target.blur()});
document.addEventListener('input',e=>{if(e.target.id!=='kSuche')return;kSuche=e.target.value;const pos=e.target.selectionStart;render();const i=$('#kSuche');if(i){i.focus();i.setSelectionRange(pos,pos)}});
document.addEventListener('submit',e=>{
 const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();
 const v=Object.fromEntries(new FormData(f));
 if(f.dataset.form==='einkauf') senden({op:'add',coll:'einkauf',item:{id:uid('e'),gruppe:v.gruppe,artikel:v.artikel.trim(),menge:v.menge.trim(),wer:'',done:false}});
 if(f.dataset.form==='spSuche'){(async()=>{try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=de&q='+encodeURIComponent(v.q));const j=await r.json();
   if(j[0]&&karte){karte.setView([+j[0].lat,+j[0].lon],18);toast('Gefunden. Passt der Ausschnitt? Dann „Ausschnitt speichern“.')}else toast('Nichts gefunden – anders schreiben oder Karte von Hand verschieben.')}catch(e){toast('Suche geht gerade nicht.')}})();return}
 if(f.dataset.form==='deko') senden({op:'add',coll:'deko',item:{id:uid('d'),name:v.name.trim(),aus:false,wer:'',status:0}});
 if(f.dataset.form==='kontakt') senden({op:'add',coll:'kontakte',item:{id:uid('c'),typ:f.dataset.typ,name:v.name.trim(),was:v.was.trim(),wer:'',status:0}});
});
if($('#btnQr'))$('#btnQr').onclick=qrDialog;
let installEvent=null;
const alsApp=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone;
if(!alsApp()) $('#btnInstall').hidden=false;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
window.addEventListener('appinstalled',()=>{$('#btnInstall').hidden=true;installEvent=null;toast('Installiert – der Hoffest-Planer ist jetzt als App auf diesem Gerät.')});
function installHilfe(){
 const ua=navigator.userAgent, ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&'ontouchend' in document), andr=/Android/.test(ua)||(navigator.userAgentData&&navigator.userAgentData.platform==='Android')||(/X11|Linux/.test(ua)&&!/Windows|Mac/.test(ua)&&navigator.maxTouchPoints>1), edge=/Edg\//.test(ua), ff=/Firefox\//.test(ua);
 const schritte=ios?['Unten (oder oben rechts) auf das <b>Teilen-Symbol</b> tippen (Kästchen mit Pfeil nach oben).','<b>„Zum Home-Bildschirm“</b> wählen.','Oben rechts <b>„Hinzufügen“</b> tippen.']
  :andr?['Oben rechts auf die <b>drei Punkte ⋮</b> tippen.','Ganz oben im Menü auf den <b>Stern ☆</b> tippen – der Planer ist jetzt ein <b>Lesezeichen</b>.','Ab dann: <b>⋮ → Lesezeichen → Hoffest-Planer</b>. Mit dem Schüler-Code bleibt die Tafel angemeldet.']
  :ff?['Firefox kann Seiten nicht als App installieren.','Öffne den Planer in <b>Chrome</b> oder <b>Edge</b> – dort geht es.','Oder lege hier einfach ein Lesezeichen an.']
  :edge?['Oben rechts auf die <b>drei Punkte …</b> klicken.','<b>„Apps“</b> → <b>„Diese Website als App installieren“</b> wählen.','Mit <b>„Installieren“</b> bestätigen.']
  :['In der Adressleiste rechts auf das kleine <b>Bildschirm-Symbol mit Pfeil</b> klicken – oder oben rechts auf die <b>drei Punkte ⋮</b>.','<b>„Streamen, speichern und teilen“</b> → <b>„Seite als App installieren“</b> wählen (ältere Versionen: <b>„Weitere Tools“</b> → <b>„Verknüpfung erstellen …“</b> → Haken bei <b>„Als Fenster öffnen“</b>).','Mit <b>„Installieren“</b> bestätigen.'];
 const win=/Windows/.test(ua)&&!andr&&!ios;
 const androidText=andr?`<p class="sub">Auf dieser Tafel bzw. diesem Gerät bietet Chrome das Installieren nicht an (bei SMART-Tafeln fehlt „Zum Startbildschirm hinzufügen“). So ist der Planer trotzdem mit zwei Tipps da:</p>`:'';
 const appTeil=`<ol style="margin:0 0 6px;padding-left:22px;line-height:1.6">${schritte.map(x=>`<li style="margin-bottom:6px">${x}</li>`).join('')}</ol>`;
 dialog(win?`<h3>Auf die Tafel bringen</h3>
  <p class="sub">Auf dieser Tafel bietet der Browser das Installieren nicht an – an Schulgeräten ist das oft von der IT gesperrt. So geht es trotzdem:</p>
  <div style="background:var(--hell);border-radius:14px;padding:14px 16px;margin-bottom:14px">
   <b style="color:var(--tief)">Verknüpfung auf den Desktop</b>
   <ol style="margin:8px 0 12px;padding-left:22px;line-height:1.6"><li>Auf <b>„Verknüpfung herunterladen“</b> tippen.</li><li>Die Datei <b>„Hoffest-Planer“</b> aus dem Ordner <b>Downloads</b> auf den Desktop ziehen.</li><li>Doppelklick darauf öffnet den Planer. Mit <b>F11</b> wird er bildschirmfüllend.</li></ol>
   <a class="btn" href="verknuepfung.php" download="Hoffest-Planer.url" style="text-decoration:none"><svg class="i" viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/></svg> Verknüpfung herunterladen</a>
  </div>
  <details><summary style="cursor:pointer;font-weight:800;color:var(--grau)">Oder als App installieren (falls die IT es erlaubt)</summary><div style="margin-top:10px">${appTeil}</div></details>
  <div class="knoepfe" style="margin-top:14px"><button type="button" class="btn sek" data-zu>Schließen</button></div>`
 :andr?`<h3>Auf der Tafel schnell öffnen</h3>${androidText}${appTeil}
  <p class="hint" style="margin:0 0 6px">Gibt es im Menü doch „App installieren“ oder „Zum Startbildschirm hinzufügen“, kann man auch das nehmen.</p>`
 :`<h3>Als App installieren</h3><p class="sub">Der Browser hat das Installieren gerade nicht selbst angeboten. So geht es von Hand:</p>
  ${appTeil}
  <p class="hint" style="margin:0 0 6px">Danach liegt „Hoffest“ mit der goldenen Ähre auf dem Startbildschirm bzw. Desktop.</p>
  <div class="knoepfe"><button type="button" class="btn" data-zu>Verstanden</button></div>`,()=>{});
}
$('#btnInstall').onclick=async()=>{
 if(installEvent){const e=installEvent;installEvent=null;try{await e.prompt();const r=await e.userChoice;if(r.outcome==='accepted'){$('#btnInstall').hidden=true;return}}catch(err){}}
 installHilfe();
};
$('#instIco').innerHTML='<svg class="i" viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/></svg>';
$('#markIco').innerHTML=ico('aehre');if($('#qrIco'))$('#qrIco').innerHTML=ico('qr');if($('#homeIco'))$('#homeIco').innerHTML=ico('home');
laden();
</script>
</body>
</html>
