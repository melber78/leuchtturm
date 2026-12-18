<?php $LT_GAST_BEREICH = ["gluecksrad", "morgen", "buchstabenkurs", "leise", "einmaleins", "brueche", "taschenlampe", "mathe", "wortarten", "boot", "informatik", "wimmelbild"]; require __DIR__ . "/gast-zugang.php"; ?>
<?php
if (empty($_SESSION["tafel_csrf"])) $_SESSION["tafel_csrf"] = bin2hex(random_bytes(16));
// Gespeicherte Tafelbild-Einstellungen (Morgentafel …) – Gäste haben eigene Daten
$tbDatei = ($LT_GAST ? lt_gastOrdner($LT_GAST) : __DIR__ . "/material-daten") . "/tafelbilder.json";
$tbDaten = file_exists($tbDatei) ? json_decode((string)file_get_contents($tbDatei)) : null;
if (!is_object($tbDaten)) $tbDaten = new stdClass();
$JSON = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE;
// Gäste: nur die einzeln freigegebenen Tafelbilder als Kacheln zeigen (Kachel ↔ Tafelbild über ihren onclick)
if ($LT_GAST && !defined("LT_TAFEL_APP")) {
    $tbErlaubt = lt_gastTafelbilder($LT_GAST);
    ob_start(function ($html) use ($tbErlaubt) {
        return preg_replace_callback('#<button class="kachel"[^>]*onclick="([^"]*)"[^>]*>.*?</button>#s', function ($m) use ($tbErlaubt) {
            $on = html_entity_decode($m[1], ENT_QUOTES);
            if (strpos($on, "tafelWerkstatt.") !== false) $on = "tafel1x1.oeffnen(";   // Einmaleins-Werkstatt gehört zum Einmaleins
            foreach (LT_BAUSTEINE as $k => $x) if (strpos($on, $x[3]) !== false) return in_array($k, $tbErlaubt, true) ? $m[0] : "";
            return $m[0];   // keine Tafelbild-Kachel (z. B. Informatik) – eigene Freigabe
        }, $html);
    });
}
?>
<!DOCTYPE html>
<html lang="de">
<head>
<?php $TAFEL_APP = defined("LT_TAFEL_APP"); $TB_B = defined("LT_TAFEL_BAUSTEIN") ? LT_TAFEL_BAUSTEIN : ""; if ($TB_B) require_once __DIR__ . "/tafel/bausteine.php";
$TB_APPDIR = $TB_B ? "tafel/" : "morgen/"; $TB_ICON = $TB_B ? "tafel/icons/" . $TB_B . "-192.png" : "morgen/icon-192.png"; $TB_NAME = $TB_B ? LT_BAUSTEINE[$TB_B][0] : "Guten Morgen!";
if ($TAFEL_APP): ?><base href="../">
<script>/* Tafel-App: Adresse bleibt immer gleich (Tafelbilder ändern sonst die Adresse) – und das Tafelbild startet sofort */
(function(){ var r = history.replaceState.bind(history), u = location.pathname + location.search; history.replaceState = function(s, t){ r(s, t, u + location.hash); }; history.pushState = function(s, t){ r(s, t, u + location.hash); };
<?php if ($TB_B): ?> r(null, "", u + <?= json_encode(LT_BAUSTEINE[$TB_B][2]) ?>);<?php endif; ?> })();</script><?php endif; ?>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- App (Home-Bildschirm) -->
<link rel="manifest" href="<?= $TAFEL_APP ? $TB_APPDIR . "manifest.php" . ($TB_B ? "?b=" . $TB_B : "") : "manifest.php" ?>">
<meta name="theme-color" content="#2f4a1f">
<link rel="apple-touch-icon" href="<?= $TAFEL_APP ? $TB_ICON : "app-icon-192.png" ?>">
<link rel="icon" type="image/png" href="<?= $TAFEL_APP ? $TB_ICON : "app-icon-192.png" ?>">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="<?= $TAFEL_APP ? htmlspecialchars($TB_NAME) : "Leuchtturm" ?>">
<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("<?= $TAFEL_APP ? $TB_APPDIR . "sw.js" : "sw.js" ?>").catch(function(){});</script>

<title><?= $TAFEL_APP ? htmlspecialchars($TB_NAME) : "Tafelbilder · Leuchtturm" ?></title>
<link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Patrick+Hand&family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<!--
  Leuchtturm – Tafelbilder für die digitale Tafel
  Erstes Tafelbild: Buchstabenkurs – Buchstaben in der Lineatur (Klasse 1)
  vorschreiben, nachspuren und frei schreiben. Druckschrift oder Grundschrift.
  Die Buchstaben sind als Schreibwege gezeichnet (Strich für Strich, in
  Schreibrichtung) – so lässt sich auch zeigen, wie ein Buchstabe geschrieben wird.
  Mit dem Tafelstift wird direkt auf der Seite geschrieben (eigene Zeichenebene).
-->
<style>
:root{ --nacht:#2f4a1f; --meer:#557428; --gold:#d9a23f; --schaum:#f7f4ec; --text:#1f2d36; --grau:#7c8a85; --schatten:0 6px 24px rgba(47,74,31,.1); }
*{ box-sizing:border-box; }
body{ margin:0; background:var(--schaum); color:var(--text); font-family:"Nunito",sans-serif; }
/* Übersicht */
body{ background:#f6f2ea; }
.uebersicht{ width:min(1080px,94%); margin:26px auto 60px; }
.uebersicht a.zurueck{ color:#8a6d3b; font-weight:800; text-decoration:none; font-size:15px; }
.tb-banner{ margin:14px 0 26px; border-radius:28px; padding:30px 34px; color:#fffdf5; position:relative; overflow:hidden;
  background:radial-gradient(circle at 85% 20%, rgba(255,255,255,.12), transparent 40%), linear-gradient(135deg,#2f6a50,#1f4a37); box-shadow:0 0 0 8px #8a5a2e, 0 14px 30px rgba(60,40,10,.18); }
.tb-banner h1{ margin:0 0 6px; font:900 clamp(28px,4vw,42px) "Nunito",sans-serif; letter-spacing:-.01em; }
.tb-banner p{ margin:0; font-weight:700; opacity:.85; font-size:16px; max-width:640px; }
@media (max-width:640px){ .tb-banner{ padding:24px 22px; } .tb-inst-knopf{ margin-top:14px; font:900 15px "Nunito",sans-serif; border:0; border-radius:999px; padding:10px 18px; background:rgba(255,255,255,.18); color:#fffdf5; cursor:pointer; position:relative; z-index:1; }
.tb-inst-box{ max-width:720px; }
.tb-inst-schritte{ font-size:16px; line-height:1.5; padding-left:22px; }
.tb-inst-neu{ display:flex; gap:8px; flex-wrap:wrap; } .tb-inst-neu input{ flex:1; min-width:200px; font:700 16px "Nunito",sans-serif; padding:10px 12px; border:2px solid #d8dee5; border-radius:12px; }
.tb-inst-neu button, .tb-inst-z button{ font:900 15px "Nunito",sans-serif; border:0; border-radius:12px; padding:10px 16px; background:#2f4a1f; color:#fff; cursor:pointer; }
.tb-inst-z button{ background:#f1ece2; color:#2f4a1f; padding:6px 12px; }
.tb-inst-code{ background:#fff8e1; border:2px dashed #e0b84d; border-radius:14px; padding:12px 16px; margin-top:12px; display:flex; flex-direction:column; gap:6px; font-weight:700; }
.tb-inst-code b{ display:block; } .tb-inst-code .adr{ font-size:20px; color:#1d5fa8; user-select:all; } .tb-inst-code .code{ font:900 34px monospace; letter-spacing:.12em; user-select:all; }
#tbInstListe h3{ margin:16px 0 6px; font-size:14px; text-transform:uppercase; letter-spacing:.06em; color:#7c8a85; }
.tb-inst-wahl{ margin:4px 0 12px; } .tb-inst-wahl summary{ cursor:pointer; font-weight:800; color:#2f4a1f; padding:4px 0; }
.tb-inst-checks{ display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:4px 12px; margin:6px 0 10px; }
.tb-inst-checks label{ display:flex; gap:8px; align-items:center; font-weight:700; font-size:15px; padding:4px 0; }
.tb-inst-checks input{ width:20px; height:20px; flex:none; }
.tb-inst-speichern{ font:900 15px "Nunito",sans-serif; border:0; border-radius:12px; padding:9px 16px; background:#2f4a1f; color:#fff; cursor:pointer; }
.tb-inst-z{ display:flex; justify-content:space-between; align-items:center; background:#f6f8fa; border-radius:12px; padding:8px 12px; margin-bottom:6px; }
.tb-banner .kreide{ display:none; } .kacheln{ grid-template-columns:1fr; } }
.tb-banner .kreide{ position:absolute; right:30px; bottom:18px; font:400 34px "Patrick Hand","Andika",sans-serif; opacity:.25; transform:rotate(-4deg); }
.kacheln{ display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:22px; }
.kachel{ background:white; border-radius:26px; box-shadow:0 10px 28px rgba(60,40,10,.08); padding:0; text-decoration:none; color:var(--text); transition:transform .2s, box-shadow .2s; cursor:pointer; border:0; text-align:left; font:inherit; overflow:hidden; display:flex; flex-direction:column; }
.kachel:hover{ transform:translateY(-5px); box-shadow:0 18px 36px rgba(60,40,10,.14); }
.k-buehne{ height:150px; position:relative; display:flex; align-items:center; justify-content:center; overflow:hidden; }
.k-text{ padding:18px 22px 20px; display:flex; flex-direction:column; gap:6px; flex:1; }
.kachel h2{ margin:0; font-size:21px; font-weight:900; color:#1f2d36; }
.kachel p{ margin:0; color:#6b7672; font-weight:700; font-size:14.5px; line-height:1.45; flex:1; }
.k-tags{ display:flex; gap:6px; flex-wrap:wrap; margin-top:6px; }
.k-tags span{ background:#f3efe6; color:#7c6a4f; border-radius:999px; padding:3px 10px; font-size:12px; font-weight:800; }
/* Bühnen der drei Tafelbilder */
.k-kurs{ background:linear-gradient(#f1f7fd,#fdfbf6); padding:18px 26px; }
.k-kurs #kachelBild{ width:100%; height:100%; }
.k-morgen{ background:linear-gradient(135deg,#fff3d1,#e6f2fb); gap:10px; flex-direction:column; }
.k-morgen .mini-gruss{ font:900 22px "Nunito",sans-serif; color:#2f4a1f; display:flex; align-items:center; gap:8px; }
.k-morgen .mini-gruss span{ font-size:30px; }
.k-morgen .mini-raster{ display:flex; gap:8px; }
.k-pause{ background:linear-gradient(135deg,#fde8e8,#fff3d1); gap:10px; flex-direction:column; }
.k-pause .mini-pause{ font:900 22px "Nunito",sans-serif; color:#2f4a1f; display:flex; align-items:center; gap:8px; }
.k-pause .mini-pause span{ font-size:30px; }
.k-pause .mini-raster{ display:flex; gap:8px; }
.k-pause .mini-raster i{ width:52px; height:46px; background:white; border-radius:10px; box-shadow:0 3px 8px rgba(47,74,31,.08); display:flex; align-items:center; justify-content:center; font-style:normal; font-size:22px; }
.k-morgen .mini-raster i{ width:62px; height:46px; background:white; border-radius:10px; box-shadow:0 3px 8px rgba(47,74,31,.08); display:flex; align-items:center; justify-content:center; font-style:normal; font-size:22px; }
.k-wald{ background:#9fd6f5; }
.k-wald .mini-wald{ position:absolute; inset:0; width:100%; height:100%; }
.k-wald .tiere{ position:absolute; bottom:8%; font-size:34px; display:flex; gap:26px; }
.k-wald .psst{ position:absolute; top:12px; right:16px; background:white; border-radius:16px; padding:4px 10px; font:800 14px "Nunito",sans-serif; color:#1d4634; box-shadow:0 3px 8px rgba(0,0,0,.08); }
/* Auswahl Leise-Wald */
.lw-wahl{ position:fixed; inset:0; background:rgba(31,45,40,.55); backdrop-filter:blur(3px); display:none; align-items:center; justify-content:center; z-index:30; padding:20px; }
.lw-wahl.an{ display:flex; }
.lw-wahl-box{ background:#f6f2ea; border-radius:30px; padding:24px 26px 26px; width:min(1120px,100%); max-height:94vh; overflow:auto; box-shadow:0 24px 70px rgba(0,0,0,.35); }
.lw-wahl-kopf{ display:flex; align-items:center; justify-content:space-between; margin-bottom:18px; }
.lw-wahl-kopf h2{ margin:0; font-size:26px; font-weight:900; color:#1d4634; }
.lw-wahl-kopf small{ display:block; font-size:14px; color:#7c6a4f; font-weight:700; margin-top:2px; }
.lw-wahl-kopf button{ border:0; background:white; border-radius:50%; width:46px; height:46px; font-size:20px; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,.1); }
.lw-arten{ display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
@media (max-width:960px){ .lw-arten{ grid-template-columns:repeat(2,1fr); } }
@media (max-width:520px){ .lw-arten{ grid-template-columns:1fr; } }
.lw-art{ border:0; padding:0; background:white; border-radius:24px; overflow:hidden; cursor:pointer; text-align:left; font:inherit; display:flex; flex-direction:column; box-shadow:0 8px 22px rgba(60,40,10,.1); transition:transform .2s, box-shadow .2s; }
.lw-art:hover{ transform:translateY(-5px); box-shadow:0 16px 34px rgba(60,40,10,.18); }
.lw-art .szene{ height:132px; position:relative; display:flex; align-items:center; justify-content:center; font-size:58px; overflow:hidden; }
.lw-art .szene small{ position:absolute; font-size:24px; }
.lw-art .inhalt{ padding:14px 16px 16px; display:flex; flex-direction:column; gap:6px; flex:1; }
.lw-art .wann{ align-self:flex-start; border-radius:999px; padding:2px 10px; font-size:11.5px; font-weight:900; text-transform:uppercase; letter-spacing:.04em; }
.lw-art h3{ margin:0; font-size:18px; font-weight:900; color:#1f2d36; line-height:1.2; }
.lw-art p{ margin:0; font-size:13.5px; font-weight:700; color:#6b7672; line-height:1.45; flex:1; }
.lw-art .los{ margin-top:6px; align-self:flex-start; border-radius:999px; padding:7px 14px; font-weight:900; font-size:14px; color:white; }
.a-ende .szene{ background:radial-gradient(circle at 50% 120%, #7bbf63, #b7e0a5 60%, #e3f4d9); } .a-ende .wann, .a-ende .los{ background:#2f6a50; color:white; }
.a-melden .szene{ background:radial-gradient(circle at 50% 110%, #f6c76a, #ffe7b3 65%, #fff6df); } .a-melden .wann{ background:#fff0c9; color:#8a5a00; } .a-melden .los{ background:#d98b1f; }
.a-sterne .szene{ background:radial-gradient(circle at 30% 20%, #4c5db0, #23305e 70%); } .a-sterne .wann{ background:#e6e9fb; color:#2f3b85; } .a-sterne .los{ background:#3b4a9c; }
.a-sterne .szene small{ color:#ffe066; }
.a-quatsch .szene{ background:linear-gradient(135deg,#80deea,#b39ddb 40%,#ffcc80 70%,#c6ff00); } .a-quatsch .wann{ background:#f3e5f5; color:#6a1b9a; } .a-quatsch .los{ background:#8e24aa; }
.lw-teil{ margin:22px 0 12px; font-size:13px; font-weight:900; letter-spacing:.08em; text-transform:uppercase; color:#7c6a4f; }
.a-drache .szene{ background:linear-gradient(#2a2458,#8a5a8a 45%,#f29c7a 62%,#4f8a52 62%); } .a-drache .wann{ background:#e6f4dc; color:#2f6b25; } .a-drache .los{ background:#3f8a3a; }
.a-pinguin .szene{ background:linear-gradient(#0b1638,#1d3f74 55%,#e4f0fb 55%); } .a-pinguin .wann{ background:#e3ecf8; color:#1f3a63; } .a-pinguin .los{ background:#1f3a63; }
.a-blumen .szene{ background:linear-gradient(#cdeafc,#f2fbff 55%,#a8d98a 55%); } .a-blumen .wann{ background:#fdf0d5; color:#9a6a00; } .a-blumen .los{ background:#c98a00; }
.a-ampel .szene{ background:radial-gradient(circle at 50% 40%,#22375a,#070b15); } .a-ampel .wann{ background:#eef2f6; color:#2f4a1f; } .a-ampel .los{ background:#2f4a1f; }
.a-riff .szene{ background:linear-gradient(#7fdcec,#1a7fae); } .a-riff .wann{ background:#e0f5fb; color:#0d6c97; } .a-riff .los{ background:#0d6c97; }
.a-winter .szene{ background:linear-gradient(#4a5f9c,#dfe7f7); } .a-winter .wann{ background:#e8edf9; color:#2e3f75; } .a-winter .los{ background:#3a4f8c; }
.a-nacht .szene{ background:linear-gradient(#03061a,#26306a); } .a-nacht .wann{ background:#e6e9fb; color:#2f3b85; } .a-nacht .los{ background:#2a3478; }
.a-raupe .szene{ background:linear-gradient(#cfeeff 0 60%, #9fd37f 60%); } .a-raupe .wann{ background:#eaf6e2; color:#3f7d3a; } .a-raupe .los{ background:#4f9a43; }
.a-baum .szene{ background:radial-gradient(circle at 50% 70%, #5a3a52, #1c1222); } .a-baum .wann, .a-baum .los{ background:#2f6a50; color:#fff; }
.a-ballon .szene{ background:linear-gradient(#5aa9e6,#d8f0ff); } .a-ballon .wann, .a-ballon .los{ background:#d9574a; color:#fff; }
.a-burg .szene{ background:linear-gradient(#8fd0f5 0 62%, #8fc86f 62%); } .a-burg .wann, .a-burg .los{ background:#7a5a3a; color:#fff; }
.a-live .szene{ background:linear-gradient(#bfe3f7 0 58%, #9fd08a 58%); } .a-live .wann{ background:#e3f2fb; color:#1f5f86; } .a-live .los{ background:#557428; }
/* Tafel-Ansicht (Vollbild) */
#tafel{ position:fixed; inset:0; display:none; flex-direction:column; background:radial-gradient(circle at 20% 0%, #fbf7ee, #efe8da); z-index:10; user-select:none; -webkit-user-select:none; }
#tafel.an{ display:flex; }
#tafel.gruen{ background:#6b4423; }
.tb-leiste{ display:flex; gap:8px; align-items:center; padding:10px 16px; background:rgba(255,255,255,.85); box-shadow:0 4px 18px rgba(60,40,10,.08); color:var(--nacht); position:relative; z-index:4; }
#tafel.gruen .tb-leiste{ background:#5a381b; color:#fff7e6; box-shadow:none; }
.tb-leiste .titel{ font-weight:900; font-size:17px; margin:0 6px 0 2px; white-space:nowrap; color:#7c6a4f; }
#tafel.gruen .tb-leiste .titel{ color:#f4d9a6; }
.tb-k{ font:800 15px "Nunito",sans-serif; border:0; border-radius:999px; padding:9px 15px; background:#f1ece2; color:var(--nacht); cursor:pointer; display:inline-flex; gap:7px; align-items:center; white-space:nowrap; min-height:46px; transition:.15s; }
.tb-k:hover{ background:#e7dfcf; }
#tafel.gruen .tb-k{ background:rgba(255,255,255,.12); color:#fff7e6; }
.tb-k.an{ background:var(--gold) !important; color:#2f4a1f !important; }
.tb-k.rund{ width:46px; padding:0; justify-content:center; }
.tb-buchstabe{ font:900 30px "Nunito",sans-serif; min-width:86px; height:56px; border-radius:18px; border:0; cursor:pointer; color:white; background:linear-gradient(135deg,#557428,#2f4a1f); box-shadow:0 6px 16px rgba(47,74,31,.25); letter-spacing:.04em; }
.tb-luft{ flex:1; }
#buehne{ position:relative; flex:1; overflow:hidden; }
#blatt{ position:absolute; left:18px; right:18px; top:14px; bottom:96px; background:#fffdf8; border-radius:22px; box-shadow:0 10px 30px rgba(80,60,20,.12), 0 0 0 1px rgba(80,60,20,.06); overflow:hidden; }
#tafel.gruen #blatt{ background:radial-gradient(circle at 30% 20%, #2f6a50, #1f4a37); box-shadow:inset 0 0 60px rgba(0,0,0,.35), 0 0 0 10px #8a5a2e, 0 0 0 14px #5a381b; left:30px; right:30px; top:24px; bottom:104px; border-radius:10px; }
#zeilen{ position:absolute; inset:0; display:flex; flex-direction:column; justify-content:space-evenly; padding:1vh 1.4vw 1vh .6vw; }
.tb-zeile{ display:flex; align-items:center; gap:.6vw; }
.tb-zeile svg{ display:block; flex:none; }
.tb-marke{ flex:none; width:64px; display:flex; flex-direction:column; align-items:center; gap:4px; font:800 12px "Nunito",sans-serif; color:#8a7a60; text-align:center; line-height:1.1; }
.tb-marke span{ width:48px; height:48px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:24px; background:#fff1c2; box-shadow:0 3px 0 rgba(0,0,0,.06); }
.tb-marke.allein span{ background:#d9f2e3; }
.tb-marke.vorlage span{ background:#dceaf7; }
#tafel.gruen .tb-marke{ color:#d9ead1; } #tafel.gruen .tb-marke span{ background:rgba(255,255,255,.14); }
#malen{ position:absolute; left:0; top:0; width:100%; height:100%; touch-action:none; cursor:crosshair; }
#malen.aus{ pointer-events:none; }
.vorlage{ cursor:pointer; }
/* Stift-Palette unten (für die Kinder gut erreichbar) */
.tb-palette{ position:absolute; left:50%; bottom:14px; transform:translateX(-50%); z-index:3; display:flex; gap:10px; align-items:center; background:rgba(255,255,255,.95); border-radius:999px; padding:8px 14px; box-shadow:0 8px 24px rgba(60,40,10,.18); }
#tafel.gruen .tb-palette{ background:#5a381b; }
.tb-farbe{ width:52px; height:52px; border-radius:50%; border:4px solid white; cursor:pointer; padding:0; box-shadow:0 0 0 2px rgba(0,0,0,.12); transition:.15s; }
.tb-farbe.an{ transform:scale(1.12); box-shadow:0 0 0 4px var(--gold); }
.tb-trenn{ width:2px; height:36px; background:rgba(0,0,0,.08); border-radius:2px; }
/* Einstellungen */
#einstellungen{ position:absolute; top:0; left:0; right:0; max-height:100%; overflow:auto; background:white; color:var(--text); padding:16px 22px 22px; box-shadow:0 14px 40px rgba(0,0,0,.25); z-index:5; display:none; border-radius:0 0 22px 22px; }
#einstellungen.an{ display:block; }
#einstellungen h3{ margin:14px 0 8px; font-size:14px; text-transform:uppercase; letter-spacing:.05em; color:var(--grau); }
#einstellungen h3:first-child{ margin-top:0; }
.wahl{ display:flex; flex-wrap:wrap; gap:8px; }
.wahl button{ font:800 16px "Nunito",sans-serif; border:2px solid #d6dde3; background:white; border-radius:12px; padding:8px 14px; cursor:pointer; min-height:44px; }
.wahl button.an{ background:var(--nacht); border-color:var(--nacht); color:white; }
.buchst button{ min-width:52px; font-size:22px; padding:4px 8px; }
.buchst.gelernt button.an{ background:#2e8b57; border-color:#2e8b57; }
.buchst.gelernt button.aktuell{ outline:3px solid var(--gold); outline-offset:2px; }
.hilfe{ color:var(--grau); font-weight:700; font-size:14px; margin:6px 0 0; }
.zu{ position:sticky; top:0; float:right; }

/* ---------- Guten Morgen! (Tagesstart) ---------- */
#morgen{ position:fixed; inset:0; display:none; flex-direction:column; z-index:10; background:linear-gradient(160deg,#fff8e8 0%,#f3f7ec 100%); color:#1f2d36; font-family:"Nunito",sans-serif; user-select:none; }
#morgen.an{ display:flex; }
/* Klasse 5–9: sachlicher */
#morgen.sek{ background:linear-gradient(160deg,#eef2f6 0%,#e2e9f1 100%); color:#1c2b39; }
#morgen.sek .mg-titel{ color:#4b5e72; }
#morgen.sek .mg-gruss h1{ color:#1c2b39; letter-spacing:-.01em; }
#morgen.sek .mg-karte{ border-radius:16px; box-shadow:0 4px 14px rgba(28,43,57,.08); }
#morgen.sek .mg-karte h2{ color:#5b6f84; letter-spacing:.08em; }
#morgen.sek .mg-uhr{ border-radius:12px; }
#morgen.sek .mg-stunden li{ border-radius:10px; background:#f3f6f9; }
#morgen.sek .mg-fe{ font-size:clamp(20px,min(2.2vw,3.8vh),40px); }
#morgen.sek .mg-achtung{ background:#fff7e0; }
#morgen.sek .mg-ding{ border-radius:12px; }
#morgen.sek .mg-ding span{ font-size:clamp(22px,min(2.5vw,4.2vh),46px); }
#morgen.sek .mg-datum{ border-top-width:6px; }
.mg-ab{ background:#1c2b39; color:#fff; border-radius:6px; padding:.05em .45em; }
.mg-termine{ flex:1.2 !important; }
.mg-tliste{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:.6vh; }
.mg-tliste li{ display:flex; align-items:center; gap:.8vw; background:#f3f6f9; border-radius:10px; padding:.5vh .7vw; }
.mg-tliste li.bald{ background:#fdecea; }
.mg-tw{ font:900 clamp(13px,min(1.3vw,2.2vh),24px) "Nunito",sans-serif; color:#a3261c; min-width:5.2em; display:flex; flex-direction:column; line-height:1.1; }
.mg-tliste li:not(.bald) .mg-tw{ color:#1d5fa8; }
.mg-tw small{ font-weight:700; color:#7c8a95; font-size:.75em; }
.mg-tt{ font:800 clamp(13px,min(1.35vw,2.3vh),25px)/1.2 "Nunito",sans-serif; color:#1c2b39; overflow-wrap:anywhere; }
.mg-tliste li{ cursor:pointer; border-left:6px solid var(--ff, #c9d6e3); }
#morgen.sek .mg-termine{ flex:2.2 !important; }
#morgen.sek .mg-wetter{ flex:.8 !important; }
.mg-karte.eng .mg-tliste li{ padding:.3vh .5vw; } .mg-karte.eng .mg-tt, .mg-karte.eng .mg-tw{ font-size:clamp(11px,min(1.1vw,1.9vh),20px); }
.mg-tdialog select, .mg-tdialog input{ font:700 17px "Nunito",sans-serif !important; padding:8px 10px !important; border:2px solid #d8dee5 !important; border-radius:10px !important; }
.mg-tdialog .mg-felder select, .mg-tdialog .mg-felder input{ width:100%; }
.mg-tt{ display:flex; flex-direction:column; } .mg-twer{ font:700 .78em "Nunito",sans-serif; color:#5b6f84; margin-top:2px; }
.mg-impuls{ background:linear-gradient(135deg,#ffffff,#eef4fb); justify-content:center; }
.mg-imp-gross{ font:900 clamp(22px,min(2.6vw,4.4vh),50px)/1.1 "Nunito",sans-serif; color:#1d5fa8; margin-bottom:.6vh; overflow-wrap:anywhere; }
.mg-imp-gross.klein{ font-size:clamp(17px,min(1.9vw,3.2vh),36px); }
.mg-imp-text{ font:700 clamp(14px,min(1.45vw,2.5vh),27px)/1.35 "Nunito",sans-serif; color:#2c3e50; }
.mg-imp-text.gross{ font-size:clamp(15px,min(1.6vw,2.7vh),30px); font-weight:800; }
.mg-imp-loes{ margin-top:1vh; font:900 clamp(15px,min(1.6vw,2.7vh),30px) "Nunito",sans-serif; color:#2e7d32; }
.mg-leiste{ display:flex; gap:8px; align-items:center; padding:8px 16px; }
.mg-titel{ font-weight:900; color:#7c6a4f; font-size:17px; }
#mgInhalt{ flex:1; display:flex; flex-direction:column; padding:0 1.6vw 1.6vh; min-height:0; }
.mg-gruss{ display:flex; align-items:center; gap:1.2vw; margin:0 0 1.4vh; }
.mg-gruss h1{ flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin:0; font:900 clamp(26px,min(4.2vw,7vh),76px)/1.1 "Nunito",sans-serif; color:#2f4a1f; }
.mg-sonne{ font-size:clamp(34px,min(5vw,8vh),90px); display:inline-block; }
.mg-sonne.dreht{ animation:mgSonne 12s linear infinite; }
.mg-warnung{ background:#fdecea; color:#a3261c; font-weight:900; border-radius:14px; padding:8px 14px; margin-bottom:8px; }
.mg-info-box{ background:#e9f7ee; color:#1d5c38; border-radius:14px; padding:12px 16px; font-weight:700; margin-bottom:8px; }
.mg-tadr{ font:800 20px "Nunito",sans-serif; color:#1d5fa8; margin:4px 0 8px; user-select:all; }
.mg-tcode{ font:900 34px/1.2 monospace; letter-spacing:.12em; color:#2f4a1f; background:#fff8e1; border:2px dashed #e0b84d; border-radius:12px; display:inline-block; padding:4px 16px; margin:4px 0 8px; user-select:all; }
.mg-anl{ border:2px solid #e3e9ef; border-radius:12px; padding:10px 14px; margin:8px 0; font-size:16px; line-height:1.45; } .mg-anl.an{ border-color:#2e9e5b; background:#e9f7ee; }
.mg-tafellink{ background:#fff; border-radius:12px; padding:10px 14px; margin-top:8px; font-weight:600; } .mg-tafellink ol{ margin:6px 0; padding-left:20px; } .mg-tafellink li{ margin-bottom:6px; }
@keyframes mgSonne{ to{ transform:rotate(360deg); } }
.mg-uhr{ font:900 clamp(24px,min(3.2vw,5.5vh),58px) "Nunito",sans-serif; color:#2f4a1f; background:white; border-radius:20px; padding:.15em .6em; box-shadow:0 6px 18px rgba(47,74,31,.1); font-variant-numeric:tabular-nums; }
.mg-raster{ flex:1; display:grid; grid-template-columns:minmax(0,27fr) minmax(0,40fr) minmax(0,33fr); gap:1.4vw; min-height:0; }
.mg-spalte{ display:flex; flex-direction:column; gap:1.4vw; min-height:0; }
.mg-karte{ background:white; border-radius:26px; box-shadow:0 10px 28px rgba(47,74,31,.09); padding:1.6vh 1.3vw; display:flex; flex-direction:column; min-height:0; overflow:hidden; position:relative; }
.mg-karte h2{ margin:0 0 .8vh; font:900 clamp(15px,min(1.5vw,2.6vh),28px) "Nunito",sans-serif; text-transform:uppercase; letter-spacing:.05em; color:#8a7a60; }
.mg-spalte .mg-karte{ flex:1; }
/* Datum */
.mg-datum{ text-align:center; border-top:10px solid var(--tf); }
.mg-kopfzeile{ display:flex; align-items:center; justify-content:space-between; }
.mg-pfeil{ border:0; background:#f3efe6; border-radius:50%; width:44px; height:44px; font:900 26px/1 "Nunito",sans-serif; color:#8a7a60; cursor:pointer; }
.mg-wtag{ font:900 clamp(30px,min(4.4vw,7.4vh),84px)/1.05 "Nunito",sans-serif; color:var(--tf); }
.mg-tagzahl{ font:800 clamp(18px,min(2.2vw,3.8vh),42px) "Nunito",sans-serif; color:#2f4a1f; margin-top:.6vh; }
.mg-tagzahl b{ font-size:1.5em; }
.mg-info{ margin-top:.8vh; font-weight:800; color:#7c8a85; font-size:clamp(13px,min(1.2vw,2vh),22px); }
.mg-woche{ display:flex; justify-content:center; gap:.4vw; margin-top:1vh; }
.mg-woche span{ font:900 clamp(13px,min(1.3vw,2.2vh),24px) "Nunito",sans-serif; padding:.25em .45em; border-radius:10px; color:#9aa5ad; background:#f3f5f7; }
.mg-woche span.an{ background:var(--tf); color:white; transform:scale(1.15); }
.mg-jz{ margin-top:1.4vh; font:800 clamp(15px,min(1.6vw,2.7vh),30px) "Nunito",sans-serif; color:#8a7a60; display:flex; align-items:center; justify-content:center; gap:.4em; }
.mg-jz span{ font-size:1.8em; }
.mg-bdw{ flex:1.1 !important; background:linear-gradient(135deg,#fffdf6,#f2f8fd); }
.mg-bdw-reihe{ flex:1; display:flex; align-items:center; justify-content:center; gap:1.2vw; min-height:0; }
.mg-bdw-b{ font:700 clamp(44px,min(5.2vw,9vh),112px)/1.15 "Andika","Nunito",sans-serif; color:#1e4f8c; padding:.02em .3em .08em; border-radius:20px; background:#fff3c4; box-shadow:inset 0 -6px 0 rgba(0,0,0,.05); white-space:nowrap; }
.mg-bdw-b span{ margin-left:.12em; }
.mg-bdw-b.lang span{ margin-left:.35em; } .mg-bdw-b.lang{ font-size:clamp(34px,min(3.8vw,6.6vh),84px); }
.mg-wetter.kompakt{ display:grid; grid-template-columns:auto 1fr; grid-template-rows:auto 1fr auto auto; column-gap:1vw; align-items:center; text-align:left; justify-items:start; }
.mg-wetter.kompakt h2{ grid-column:1/-1; }
.mg-wetter.kompakt .mg-wbild{ grid-row:2/5; font-size:clamp(40px,min(4.6vw,8vh),96px); }
.mg-wetter.kompakt .mg-wtext{ align-self:end; } .mg-wetter.kompakt .mg-kleidung{ margin-top:.4vh; }
.mg-bdw-bild{ display:flex; flex-direction:column; align-items:center; }
.mg-bdw-bild span{ font-size:clamp(34px,min(4.2vw,7vh),84px); line-height:1.1; }
.mg-bdw-bild b{ font:800 clamp(15px,min(1.6vw,2.7vh),30px) "Nunito",sans-serif; color:#2f4a1f; }
.mg-bdw-bild em{ font-style:normal; color:#e2574c; text-decoration:underline; text-decoration-thickness:3px; text-underline-offset:3px; }
.mg-spalte .mg-datum{ flex:0 1 auto; }
.mg-bdw-teil{ display:flex; align-items:center; gap:.8vw; cursor:pointer; }
.mg-bdw.mehrere .mg-bdw-reihe{ justify-content:space-around; gap:.6vw; }
.mg-bdw.mehrere .mg-bdw-teil{ flex-direction:column; gap:.4vh; }
.mg-bdw.mehrere .mg-bdw-b{ font-size:clamp(30px,min(3.2vw,5.6vh),70px); padding:0 .2em .04em; border-radius:14px; }
.mg-bdw.mehrere .mg-bdw-b.lang{ font-size:clamp(24px,min(2.5vw,4.4vh),54px); }
.mg-bdw.mehrere .mg-bdw-bild{ flex-direction:row; gap:.3vw; }
.mg-bdw.mehrere .mg-bdw-bild span{ font-size:clamp(20px,min(2.2vw,3.8vh),44px); }
.mg-bdw.mehrere .mg-bdw-bild b{ font-size:clamp(12px,min(1.2vw,2vh),22px); }
.mg-bdw.n2 .mg-bdw-b{ font-size:clamp(36px,min(4vw,7.4vh),92px); } .mg-bdw.n2 .mg-bdw-b.lang{ font-size:clamp(26px,min(2.8vw,5vh),64px); }
.mg-bdw.n2 .mg-bdw-bild span{ font-size:clamp(24px,min(2.6vw,4.4vh),52px); } .mg-bdw.n2 .mg-bdw-bild b{ font-size:clamp(14px,min(1.4vw,2.4vh),26px); }
.mg-bdw.n3 .mg-bdw-b, .mg-bdw.n4 .mg-bdw-b{ font-size:clamp(22px,min(2.3vw,4vh),50px); }
.mg-bdw.n3 .mg-bdw-bild b, .mg-bdw.n4 .mg-bdw-bild b{ display:none; }
.mg-stunden li{ cursor:pointer; }
.mg-stunden li.vorbei{ opacity:.38; filter:saturate(.4); }
.mg-stunden li.gleich{ box-shadow:0 0 0 3px var(--ff); background:white; }
.mg-stunden li.ausfall{ opacity:.55; } .mg-stunden li.ausfall .mg-fach b{ text-decoration:line-through; text-decoration-thickness:3px; }
.mg-marke{ background:#fff1c2; color:#8a5a00; border-radius:999px; padding:.15em .6em; font:900 clamp(11px,min(1.05vw,1.8vh),20px) "Nunito",sans-serif; white-space:nowrap; }
.mg-marke.rot{ background:#fdecea; color:#a3261c; }
.mg-jetzt.gleich{ background:white; color:var(--ff); box-shadow:inset 0 0 0 2px var(--ff); }
.mg-jetzt.klein{ font-size:.85em; padding:.1em .6em; margin-left:.4em; background:#e09a2c; }
.mg-pause.jetzt{ background:#fff3c4 !important; border-radius:14px; padding:.5vh .6vw !important; color:#8a5a00; font-size:clamp(15px,min(1.6vw,2.7vh),30px) !important; }
.mg-pause.vorbei{ opacity:.38; }
.mg-h2-knopf{ display:flex; align-items:center; justify-content:space-between; gap:8px; }
.mg-k.klein{ min-height:34px; padding:5px 12px; font-size:13px; text-transform:none; letter-spacing:0; }
.mg-fuer{ display:flex; align-items:center; gap:.5vw; font:900 clamp(16px,min(1.8vw,3vh),34px) "Nunito",sans-serif; color:var(--ff); margin:-.2vh 0 1vh; }
.mg-fuer span{ font-size:1.3em; }
.mg-aendern table{ border-spacing:6px 4px; } .mg-aendern td{ min-width:0 !important; vertical-align:middle; }
.mg-aendern select, .mg-aendern input[data-al]{ font:700 15px "Nunito",sans-serif; padding:6px 8px; border:2px solid #e2ddd2; border-radius:10px; margin:2px; }
.mg-aendern tr.fokus td{ background:#fff8e1; }
.mg-ausfall{ display:flex; gap:6px; align-items:center; font-weight:800; color:#a3261c; white-space:nowrap; }
.mg-dialog{ max-height:92vh; overflow:auto; }
.mg-sdw{ display:flex; align-items:center; gap:.6vw; background:linear-gradient(135deg,#fff3c4,#ffe08a); border-radius:22px; padding:.4em 1em .4em .6em; box-shadow:0 6px 18px rgba(200,140,0,.18); }
.mg-sdw span{ font-size:clamp(26px,min(3vw,5vh),54px); animation:mgSonne 8s linear infinite; display:inline-block; }
.mg-sdw small{ display:block; font:800 clamp(11px,min(1vw,1.7vh),18px) "Nunito",sans-serif; color:#8a5a00; text-transform:uppercase; letter-spacing:.05em; }
.mg-sdw b{ display:block; font:900 clamp(20px,min(2.4vw,4vh),44px)/1.05 "Nunito",sans-serif; color:#2f4a1f; }
.mg-schluss{ margin-top:1vh; border-top:2px dashed #eee6d6; padding-top:.8vh; display:flex; flex-direction:column; gap:.6vh; }
.mg-schluss h3{ margin:0; font:900 clamp(13px,min(1.2vw,2vh),22px) "Nunito",sans-serif; text-transform:uppercase; letter-spacing:.05em; color:#c0392b; }
.mg-check{ display:flex; align-items:center; gap:.6vw; text-align:left; border:3px solid #f0ebe0; background:#fffdf8; border-radius:14px; padding:.5vh .7vw; font:800 clamp(13px,min(1.3vw,2.2vh),24px) "Nunito",sans-serif; color:#2f4a1f; cursor:pointer; }
.mg-check span{ font-size:1.4em; }
.mg-check.ok{ border-color:#2e9e5b; background:#e9f7ee; text-decoration:line-through; color:#5d7a68; }
.mg-dienste{ flex:none !important; overflow:visible; }   /* Dienste immer ganz sichtbar – „Das brauche ich“ nimmt den Rest */
.mg-pack .mg-dinge{ flex:1; align-content:center; }   /* Dienste immer ganz sichtbar – „Das brauche ich“ nimmt den Rest */
.mg-dliste{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:.6vh .8vw; align-content:start; }
.mg-dienst{ display:flex; align-items:center; gap:.5vw; background:#f8f6f1; border-radius:14px; padding:.4vh .6vw; min-width:0; }
.mg-dienst span{ font-size:clamp(20px,min(2.2vw,3.6vh),40px); }
.mg-dienst small{ display:block; font:800 clamp(10px,min(.95vw,1.6vh),17px) "Nunito",sans-serif; color:#8a7a60; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mg-dienst b{ display:block; font:900 clamp(13px,min(1.35vw,2.3vh),25px) "Nunito",sans-serif; color:#2f4a1f; line-height:1.15; overflow-wrap:anywhere; }
.mg-dienst div{ min-width:0; }
.mg-achtung.weg{ display:none; }
.mg-schalter{ display:flex !important; align-items:center; gap:8px; text-transform:none !important; letter-spacing:0 !important; font-size:15px !important; color:#2f4a1f !important; cursor:pointer; }
.mg-schalter input{ width:20px !important; height:20px; }
#morgen.vollbild .mg-leiste, #morgen.vollbild [data-aendern]{ display:none; }
#morgen.vollbild #mgInhalt{ padding-top:1.6vh; }
.mg-ecke{ display:none; position:absolute; right:10px; bottom:10px; gap:6px; z-index:12; opacity:.18; transition:opacity .2s; }
.mg-ecke:hover, .mg-ecke:focus-within{ opacity:1; }
#morgen.vollbild .mg-ecke{ display:flex; }
.mg-ecke button{ width:40px; height:40px; border-radius:50%; border:0; background:white; box-shadow:0 3px 10px rgba(0,0,0,.15); font-size:18px; cursor:pointer; }
/* Karte zu voll: alles etwas kleiner */
.mg-karte.eng .mg-dinge{ grid-template-columns:repeat(5,minmax(0,1fr)); gap:.4vw; }
.mg-karte.eng .mg-ding span{ font-size:clamp(20px,min(2.2vw,3.6vh),42px); }
.mg-karte.eng .mg-ding b{ font-size:clamp(10px,min(.9vw,1.6vh),17px); }
.mg-karte.eng .mg-fuer{ margin-bottom:.4vh; font-size:clamp(14px,min(1.5vw,2.5vh),28px); }
.mg-karte.eng .mg-schluss{ margin-top:.5vh; padding-top:.4vh; gap:.3vh; }
.mg-karte.eng .mg-check{ padding:.2vh .5vw; font-size:clamp(11px,min(1.1vw,1.9vh),20px); border-width:2px; }
.mg-karte.eng .mg-dliste{ gap:.3vh .5vw; } .mg-karte.eng .mg-dienst{ padding:.2vh .4vw; }
.mg-karte.eng .mg-hinweise li{ font-size:clamp(13px,min(1.3vw,2.2vh),24px); padding:.4vh .6vw; }
.mg-karte.sehr-eng .mg-dinge{ grid-template-columns:repeat(5,minmax(0,1fr)); }
.mg-karte.sehr-eng .mg-ding b{ display:none; }
.mg-karte.sehr-eng .mg-ding span{ font-size:clamp(18px,min(1.9vw,3.2vh),36px); }
.mg-karte.sehr-eng h2{ margin-bottom:.3vh; }
.mg-heute{ margin:1vh auto 0; border:0; background:#fff1c2; border-radius:999px; padding:6px 14px; font:800 14px "Nunito",sans-serif; cursor:pointer; }
/* Wetter */
.mg-wetter{ text-align:center; cursor:pointer; align-items:center; justify-content:center; }
.mg-wetter h2{ align-self:stretch; text-align:left; }
.mg-wbild{ font-size:clamp(46px,min(6.5vw,11vh),130px); line-height:1.1; }
.mg-wtext{ font:900 clamp(18px,min(2vw,3.4vh),38px) "Nunito",sans-serif; color:#2f4a1f; }
.mg-temp{ font:800 clamp(15px,min(1.5vw,2.6vh),28px) "Nunito",sans-serif; color:#557428; margin-top:.4vh; }
.mg-kleidung{ margin-top:.8vh; background:#f3f7ec; border-radius:999px; padding:.3em .9em; font:800 clamp(13px,min(1.3vw,2.2vh),24px) "Nunito",sans-serif; color:#2f4a1f; }
.mg-tipp{ color:#9aa5ad; font-weight:700; font-size:14px; }
/* Stundenplan */
.mg-stunden{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:.9vh; flex:1; min-height:0; justify-content:flex-start; }
.mg-stunden li{ display:flex; align-items:center; gap:.9vw; background:#f8f6f1; border-radius:18px; padding:.7vh .9vw; border-left:10px solid var(--ff); flex:0 1 auto; min-height:0; }
.mg-nr{ font:900 clamp(15px,min(1.5vw,2.6vh),28px) "Nunito",sans-serif; color:#9aa5ad; width:1.4em; text-align:center; }
.mg-fe{ font-size:clamp(26px,min(3vw,5vh),56px); line-height:1; }
.mg-fach{ flex:1; display:flex; flex-direction:column; }
.mg-fach b{ font:900 clamp(18px,min(2.1vw,3.6vh),40px)/1.1 "Nunito",sans-serif; color:#2f4a1f; }
.mg-fach small{ font:700 clamp(13px,min(1.3vw,2.2vh),24px) "Nunito",sans-serif; color:#7c8a85; }
.mg-zeit{ font:800 clamp(13px,min(1.3vw,2.2vh),24px) "Nunito",sans-serif; color:#7c8a85; font-variant-numeric:tabular-nums; }
.mg-stunden li.jetzt{ background:white; box-shadow:0 0 0 4px var(--ff), 0 8px 20px rgba(0,0,0,.12); transform:scale(1.02); }
.mg-stunden li.vorbei{ opacity:.45; }
/* Überraschungsstunde: Geschenk wackelt leicht, Karte schimmert */
.mg-stunden li.mg-ueb{ background:linear-gradient(110deg,#fdf0f5 0%,#fdf0f5 40%,#fff9fc 50%,#fdf0f5 60%,#fdf0f5 100%); background-size:250% 100%; animation:mgUebGlanz 4.5s ease-in-out infinite; }
.mg-stunden li.mg-ueb .mg-fe{ display:inline-block; animation:mgUebWackel 3s ease-in-out infinite; transform-origin:50% 80%; }
.mg-stunden li.mg-ueb.vorbei, .mg-stunden li.mg-ueb.ausfall{ animation:none; } .mg-stunden li.mg-ueb.vorbei .mg-fe, .mg-stunden li.mg-ueb.ausfall .mg-fe{ animation:none; }
@keyframes mgUebGlanz{ 0%,100%{ background-position:100% 0; } 50%{ background-position:0 0; } }
@keyframes mgUebWackel{ 0%,70%,100%{ transform:rotate(0); } 75%{ transform:rotate(-12deg) scale(1.08); } 80%{ transform:rotate(10deg) scale(1.08); } 85%{ transform:rotate(-6deg); } 90%{ transform:rotate(4deg); } }
@media (prefers-reduced-motion: reduce){ .mg-stunden li.mg-ueb, .mg-stunden li.mg-ueb .mg-fe{ animation:none; } }
.mg-jetzt{ background:var(--ff); color:white; border-radius:999px; padding:.15em .7em; font:900 clamp(13px,min(1.3vw,2.2vh),24px) "Nunito",sans-serif; }
.mg-pause{ background:transparent !important; border-left:0 !important; justify-content:center; font:800 clamp(13px,min(1.3vw,2.2vh),24px) "Nunito",sans-serif; color:#9a8a6a; padding:0 !important; gap:.5vw !important; }
.mg-pause small{ color:#b0a58f; }
#morgen.klein .mg-fach b{ font-size:clamp(20px,min(2.4vw,4.2vh),46px); }
#morgen.klein .mg-fe{ font-size:clamp(30px,min(3.6vw,6vh),66px); }
/* Auspacken */
.mg-dinge{ display:grid; grid-template-columns:repeat(auto-fill,minmax(clamp(80px,8.5vw,160px),1fr)); gap:.8vw; align-content:start; }
.mg-ding{ border:3px solid #f0ebe0; background:#fffdf8; border-radius:18px; padding:.6vh .3vw; display:flex; flex-direction:column; align-items:center; gap:.2vh; cursor:pointer; font-family:"Nunito",sans-serif; position:relative; }
.mg-ding span{ font-size:clamp(28px,min(3.2vw,5.4vh),60px); line-height:1.15; }
.mg-ding b{ font:800 clamp(12px,min(1.15vw,2vh),22px) "Nunito",sans-serif; color:#2f4a1f; }
.mg-ding.ok{ border-color:#2e9e5b; background:#e9f7ee; }
.mg-ding.ok::after{ content:"✓"; position:absolute; top:-8px; right:-6px; background:#2e9e5b; color:white; border-radius:50%; width:28px; height:28px; font:900 18px/28px "Nunito",sans-serif; }
/* Beachten */
.mg-achtung{ background:#fff8e1; }
.mg-spalte .mg-achtung{ flex:none; }   /* „Denk daran!“ nur so groß wie nötig – der Platz geht an Buchstabe und Wetter */
.mg-achtung .mg-leer.klein{ padding:.3vh 0; }
.mg-spalte .mg-pack{ flex:1.5; }
.mg-dinge.viele{ grid-template-columns:repeat(4,minmax(0,1fr)); gap:.5vw; } .mg-dinge.viele .mg-ding span{ font-size:clamp(22px,min(2.4vw,4vh),46px); } .mg-dinge.viele .mg-ding b{ font-size:clamp(11px,min(.95vw,1.7vh),18px); }
.mg-dinge.sehr-viele{ grid-template-columns:repeat(5,minmax(0,1fr)); gap:.4vw; } .mg-dinge.sehr-viele .mg-ding span{ font-size:clamp(18px,min(2vw,3.3vh),40px); } .mg-dinge.sehr-viele .mg-ding b{ font-size:clamp(10px,min(.85vw,1.5vh),16px); }
.mg-hinweise{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:.9vh; }
.mg-hinweise li{ display:flex; gap:.7vw; align-items:center; background:white; border-radius:16px; padding:.7vh .8vw; font:800 clamp(15px,min(1.6vw,2.7vh),30px)/1.2 "Nunito",sans-serif; color:#2f4a1f; }
.mg-hinweise li span{ font-size:1.5em; }
.mg-leer{ margin:auto; text-align:center; font:800 clamp(16px,min(1.6vw,2.7vh),30px)/1.4 "Nunito",sans-serif; color:#9aa5ad; }
.mg-leer.klein{ font-size:clamp(14px,min(1.3vw,2.2vh),24px); }
/* Dialoge und Editor */
.mg-k{ font:800 15px "Nunito",sans-serif; border:0; border-radius:999px; padding:9px 16px; background:#2f4a1f; color:white; cursor:pointer; min-height:42px; }
.mg-k.hell{ background:#f1ece2; color:#2f4a1f; } .mg-k.rot{ background:#fdecea; color:#a3261c; margin-top:16px; }
.mg-overlay{ position:absolute; inset:0; background:rgba(47,74,31,.45); display:flex; align-items:center; justify-content:center; z-index:20; }
.mg-dialog{ background:white; border-radius:26px; padding:24px 28px; max-width:min(900px,94vw); box-shadow:0 20px 60px rgba(0,0,0,.3); }
.mg-dialog h2{ margin:0 0 14px; font:900 28px "Nunito",sans-serif; color:#2f4a1f; }
.mg-wwahl{ display:grid; grid-template-columns:repeat(5,1fr); gap:10px; margin-bottom:14px; }
.mg-wwahl button{ border:3px solid #eef1f4; background:#fafcfd; border-radius:18px; padding:10px 6px; font:800 16px "Nunito",sans-serif; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:4px; }
.mg-wwahl button span{ font-size:48px; }
.mg-reihe{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
#mgEditor{ position:absolute; inset:0; background:#fbfaf6; z-index:15; display:none; flex-direction:column; user-select:text; }
#mgEditor.an{ display:flex; }
.mg-ed-kopf{ display:flex; gap:10px; align-items:center; padding:12px 18px; background:white; box-shadow:0 4px 14px rgba(0,0,0,.06); flex-wrap:wrap; }
.mg-reiter{ display:flex; gap:6px; flex-wrap:wrap; flex:1; }
.mg-reiter button{ border:0; background:#f1ece2; border-radius:999px; padding:10px 16px; font:800 15px "Nunito",sans-serif; cursor:pointer; }
.mg-reiter button.an{ background:#2f4a1f; color:white; }
.mg-status{ font-weight:800; color:#2e9e5b; font-size:14px; }
.mg-ed-inhalt{ flex:1; overflow:auto; padding:18px 22px 40px; max-width:1300px; width:100%; margin:0 auto; }
.mg-ed-inhalt label{ display:block; font-weight:900; font-size:13px; text-transform:uppercase; letter-spacing:.04em; color:#8a7a60; margin:16px 0 6px; }
.mg-ed-inhalt input, .mg-ed-inhalt select{ font:700 15px "Nunito",sans-serif; padding:8px 10px; border:2px solid #e2ddd2; border-radius:10px; background:white; width:100%; }
.mg-felder{ display:grid; grid-template-columns:1fr 1fr; gap:4px 18px; }
.mg-chip{ border:2px solid #e2ddd2; background:white; border-radius:999px; padding:8px 16px; font:800 15px "Nunito",sans-serif; cursor:pointer; }
.mg-chip.an{ background:#2f4a1f; color:white; border-color:#2f4a1f; }
.mg-hilfe{ color:#7c8a85; font-weight:700; font-size:14px; }
.mg-tabelle{ overflow-x:auto; }
.mg-tabelle table{ border-collapse:separate; border-spacing:6px; width:100%; }
.mg-tabelle th{ font-size:13px; color:#8a7a60; text-align:left; }
.mg-tabelle td{ vertical-align:top; min-width:150px; }
.mg-tabelle td:first-child{ min-width:30px; } .mg-tabelle td.mg-zeiten{ min-width:90px; }
.mg-tabelle td select, .mg-tabelle td input{ margin-bottom:4px; font-size:14px; padding:6px 8px; }
.mg-pausen .mg-reihe{ margin-bottom:6px; } .mg-pausen select{ width:auto !important; } .mg-pausen input{ width:auto; }
.mg-matliste{ display:grid; grid-template-columns:repeat(auto-fill,minmax(420px,1fr)); gap:10px; }
.mg-mat{ background:white; border-radius:14px; padding:10px 12px; box-shadow:0 2px 8px rgba(0,0,0,.04); }
.mg-mat b{ display:block; margin-bottom:6px; }
.mg-mini{ border:2px solid #eee; background:white; border-radius:12px; width:78px; min-height:68px; margin:2px; cursor:pointer; opacity:.5; display:inline-flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; padding:4px 2px; vertical-align:top; }
.mg-mini span{ font-size:24px; line-height:1; height:28px; display:flex; align-items:center; }
.mg-mini small{ font:800 10.5px/1.1 "Nunito",sans-serif; color:#2f4a1f; text-align:center; }
.mg-mini .mg-ordner, .mg-vorschau .mg-ordner{ width:30px; height:26px; }
.mg-ding .mg-ordner{ width:1.15em; height:1em; }
.mg-chips{ display:flex; flex-wrap:wrap; gap:2px; }
.mg-mat.breit{ max-width:none; }
.mg-liste{ display:flex; flex-direction:column; gap:6px; }
.mg-eintrag{ background:white; border-radius:12px; padding:6px 10px; }
.mg-eintrag input[type=color]{ width:48px; height:38px; padding:2px; }
.mg-vorschau{ font-size:26px; width:40px; text-align:center; }
.mg-farbwahl{ display:flex !important; align-items:center; gap:4px; margin:0 !important; text-transform:none !important; letter-spacing:0 !important; font-size:14px !important; color:#2f4a1f !important; }
.mg-farbwahl input{ width:auto !important; }
.mg-mini.an{ opacity:1; border-color:#2e9e5b; background:#e9f7ee; }
.mg-neuhinweis{ display:flex; gap:8px; flex-wrap:wrap; align-items:center; background:white; padding:12px; border-radius:14px; }
.mg-neuhinweis select{ width:auto !important; } .mg-neuhinweis input{ flex:1 1 260px; width:auto !important; }
.mg-hliste{ list-style:none; padding:0; display:flex; flex-direction:column; gap:6px; }
.mg-hliste li{ display:flex; gap:10px; align-items:center; background:white; border-radius:12px; padding:8px 12px; }
.mg-hliste li span{ font-size:24px; } .mg-hliste li b{ flex:1; } .mg-hliste li small{ color:#7c8a85; font-weight:700; }
@media (max-width:900px){ .mg-raster{ grid-template-columns:1fr; overflow:auto; } #mgInhalt{ overflow:auto; } .mg-felder{ grid-template-columns:1fr; } .mg-wwahl{ grid-template-columns:repeat(3,1fr); } }
/* Handy/Tablet hochkant: Karten untereinander in voller Höhe, die Seite scrollt */
@media (max-width:900px){
  #morgen{ overflow-y:auto; -webkit-overflow-scrolling:touch; }
  #mgInhalt{ flex:none; overflow:visible; padding:0 12px 20px; }
  .mg-raster, .mg-spalte{ display:flex; flex-direction:column; flex:none; gap:12px; min-height:auto; overflow:visible; }
  .mg-karte, .mg-spalte .mg-karte, .mg-bdw, .mg-dienste, .mg-spalte .mg-pack{ flex:none !important; min-height:auto; overflow:visible; padding:14px 16px; border-radius:20px; }
  .mg-karte h2{ font-size:15px; margin-bottom:8px; }
  .mg-gruss{ flex-wrap:wrap; gap:8px 10px; margin-bottom:12px; }
  .mg-gruss h1{ flex:1 1 calc(100% - 60px); order:1; white-space:normal; font-size:30px !important; }
  .mg-sonne{ order:0; font-size:40px; }
  .mg-sdw{ order:2; flex:1 1 auto; } .mg-uhr{ order:3; font-size:26px; }
  .mg-sdw span{ font-size:28px; } .mg-sdw b{ font-size:22px; } .mg-sdw small{ font-size:11px; }
  .mg-wtag{ font-size:40px; } .mg-tagzahl{ font-size:20px; } .mg-woche span{ font-size:14px; }
  .mg-bdw-reihe{ padding:6px 0; } .mg-bdw-b{ font-size:52px; } .mg-bdw.mehrere .mg-bdw-b, .mg-bdw.n2 .mg-bdw-b{ font-size:42px; } .mg-bdw-bild span{ font-size:34px; } .mg-bdw-bild b{ font-size:16px; }
  .mg-wbild{ font-size:56px; } .mg-wtext{ font-size:22px; } .mg-temp, .mg-kleidung{ font-size:16px; }
  .mg-stunden{ gap:8px; } .mg-stunden li{ padding:8px 10px; gap:10px; border-radius:14px; }
  .mg-stunden li.jetzt{ transform:none; }
  .mg-fe{ font-size:32px; } .mg-fach b{ font-size:22px !important; } .mg-fach small, .mg-zeit, .mg-nr{ font-size:14px; }
  .mg-pause{ font-size:15px !important; padding:2px 0 !important; }
  .mg-dinge{ grid-template-columns:repeat(auto-fill,minmax(76px,1fr)) !important; gap:8px; }
  .mg-ding span{ font-size:32px !important; } .mg-ding b{ display:block !important; font-size:12px !important; }
  .mg-fuer{ font-size:20px !important; margin:0 0 8px; }
  .mg-check{ font-size:16px !important; padding:8px 10px !important; gap:8px; }
  .mg-dliste{ gap:8px; } .mg-dienst{ padding:6px 8px !important; gap:8px; } .mg-dienst span{ font-size:26px; } .mg-dienst small{ font-size:12px; } .mg-dienst b{ font-size:16px; }
  .mg-hinweise li{ font-size:17px !important; }
  .mg-leiste{ padding:8px 12px; } .mg-titel{ font-size:16px; }
  #mgEditor{ position:fixed; }
  .mg-ed-kopf{ padding:8px 10px; gap:6px; justify-content:flex-end; }
  .mg-reiter{ flex:1 1 100%; flex-wrap:nowrap; overflow-x:auto; padding-bottom:2px; }
  .mg-reiter button{ flex:0 0 auto; white-space:nowrap; font-size:14px; padding:8px 12px; }
  .mg-ed-inhalt{ padding:12px 14px 40px; }
}

/* Startklar (vor dem Tag / vor der Stunde) */
.mg-start{ background:#eefaf2; }
.mg-spalte .mg-start{ flex:none; overflow:visible; }   /* Startklar: immer ganz sichtbar, die anderen Karten passen sich an */
/* Volle Spalte (z. B. Startklar + viel Material + Dienste): alles etwas kompakter */
.mg-spalte.eng{ gap:1vh; }
.mg-spalte.eng .mg-karte{ padding:1vh 1vw; }
.mg-spalte.eng .mg-karte h2{ margin-bottom:.4vh; font-size:clamp(13px,min(1.25vw,2.2vh),24px); }
.mg-spalte.eng .mg-startliste{ gap:.4vh .4vw; }
.mg-spalte.eng .mg-startliste .mg-check{ padding:.15vh .4vw; font-size:clamp(11px,min(1vw,1.8vh),19px); border-width:2px; }
.mg-spalte.eng .mg-dliste{ gap:.3vh .4vw; }
.mg-spalte.eng .mg-dienst{ padding:.15vh .4vw; }
.mg-spalte.eng .mg-dienst span{ font-size:clamp(16px,min(1.7vw,2.8vh),32px); }
.mg-spalte.eng .mg-dienst small{ font-size:clamp(9px,min(.8vw,1.4vh),15px); }
.mg-spalte.eng .mg-dienst b{ font-size:clamp(12px,min(1.15vw,2vh),22px); }
.mg-spalte.sehr-eng .mg-startliste .mg-check span{ font-size:1.15em; }
.mg-spalte.sehr-eng .mg-startliste .mg-check{ font-size:clamp(10px,min(.9vw,1.6vh),17px); }
/* sehr wenig Platz: Material nur noch als Bilder, so viele nebeneinander wie passen */
.mg-karte.sehr-eng .mg-dinge{ grid-template-columns:repeat(auto-fill,minmax(clamp(34px,3.4vw,64px),1fr)); gap:.3vw; }
.mg-karte.sehr-eng .mg-ding{ padding:.3vh .2vw; }
/* Material als fließende Reihe: jedes Kärtchen so breit wie sein Name – nichts wird getrennt, die Spalte wird nicht breiter */
#mgInhalt .mg-dinge{ display:flex; flex-wrap:wrap; }
#mgInhalt .mg-ding{ flex:1 1 auto; min-width:clamp(48px,4.6vw,96px); max-width:34%; }
#mgInhalt .mg-ding b{ white-space:nowrap; text-align:center; }
.mg-start h2 > span:first-child{ min-width:0; }
.mg-start-knoepfe{ display:flex; gap:6px; flex:none; }
.mg-startliste{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:.6vh .5vw; overflow:hidden; align-content:start; }
.mg-startliste .mg-check{ padding:.4vh .5vw; font-size:clamp(12px,min(1.1vw,2vh),22px); line-height:1.15; }
.mg-startliste .mg-leer{ grid-column:1/-1; }
.mg-karte.eng .mg-startliste .mg-check{ padding:.2vh .5vw; font-size:clamp(11px,min(1.1vw,1.9vh),20px); border-width:2px; }
.mg-dialog.gross{ max-width:min(1200px,96vw); width:96vw; }
.mg-sg h2{ font-size:clamp(28px,4vw,56px) !important; text-align:center; }
.mg-sg-liste{ display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:14px; margin-bottom:16px; }
.mg-sg-punkt{ display:flex; align-items:center; gap:14px; border:4px solid #e9eef2; background:#fff; border-radius:22px; padding:16px 18px; font:900 clamp(20px,2.3vw,36px) "Nunito",sans-serif; color:#2f4a1f; cursor:pointer; text-align:left; }
.mg-sg-punkt span{ font-size:1.6em; flex:none; }
.mg-sg-punkt b{ flex:1; min-width:0; overflow-wrap:anywhere; hyphens:auto; }
.mg-sg-punkt i{ flex:none; font-style:normal; width:1.3em; height:1.3em; border-radius:50%; border:3px solid #cfd8de; display:flex; align-items:center; justify-content:center; color:transparent; }
.mg-sg-punkt.ok{ border-color:#2e9e5b; background:#e9f7ee; }
.mg-sg-punkt.ok b{ text-decoration:line-through; color:#5d7a68; }
.mg-sg-punkt.ok i{ background:#2e9e5b; border-color:#2e9e5b; color:white; }
.mg-sg-fertig{ text-align:center; font:900 clamp(24px,3vw,44px) "Nunito",sans-serif; color:#2e9e5b; margin-bottom:12px; animation:mgHuepf .6s ease; }
@keyframes mgHuepf{ 0%{ transform:scale(.7); opacity:0; } 70%{ transform:scale(1.08); } 100%{ transform:scale(1); opacity:1; } }
/* Bild-Auswahl */
.mg-iw[hidden], .mg-dialog input[hidden]{ display:none !important; }
.mg-dialog > label{ display:block; font-weight:900; font-size:13px; text-transform:uppercase; letter-spacing:.04em; color:#8a7a60; margin:16px 0 6px; }
.mg-dialog .mg-felder label:not(.mg-farbwahl){ display:block; font-weight:900; font-size:13px; text-transform:uppercase; letter-spacing:.04em; color:#8a7a60; margin:6px 0 6px; }
.mg-dialog input[data-mnn]{ font:700 17px "Nunito",sans-serif; padding:10px 12px; border:2px solid #e2ddd2; border-radius:10px; width:100%; }
.mg-dialog .mg-schalter{ display:inline-flex; align-items:center; gap:6px; font:700 15px "Nunito",sans-serif; margin:3px 10px 3px 0; }
.mg-dialog .mg-farbwahl{ display:inline-flex; align-items:center; gap:6px; font:700 14px "Nunito",sans-serif; }

.mg-iconbtn{ width:64px; height:52px; border:2px solid #e3e8ec; background:white; border-radius:14px; font-size:28px; cursor:pointer; flex:none; }
.mg-iconbtn:hover{ border-color:#557428; }
.mg-iw-reiter{ margin-bottom:10px; }
.mg-iw{ display:grid; grid-template-columns:repeat(auto-fill,minmax(52px,1fr)); gap:6px; max-height:44vh; overflow:auto; }
.mg-iw button{ font-size:30px; height:54px; border:2px solid transparent; background:#f7f8f9; border-radius:12px; cursor:pointer; }
.mg-iw button:hover, .mg-iw button.an{ border-color:#557428; background:#e7f1fb; }
.mg-mini-neu{ opacity:1 !important; border-style:dashed !important; color:#557428; }
.mg-mini-neu span{ font-size:26px; font-weight:900; }
.mg-wrap{ flex-wrap:wrap; }
.k-start{ background:linear-gradient(135deg,#e6f7ec,#fff3d1); gap:10px; flex-direction:column; }
.k-start .mini-pause{ font:900 22px "Nunito",sans-serif; color:#2f4a1f; display:flex; align-items:center; gap:8px; }
.k-start .mini-pause span{ font-size:30px; }
.k-start .mini-raster{ display:flex; gap:8px; }
.k-start .mini-raster i{ width:52px; height:46px; background:white; border-radius:10px; box-shadow:0 3px 8px rgba(47,74,31,.08); display:flex; align-items:center; justify-content:center; font-style:normal; font-size:22px; }
.k-ee{ background:linear-gradient(135deg,#fff3d1,#e2f0ff); }

/* Ordnen & Finden: Suche, Klasse, Bereich */
.tb-filter{ position:sticky; top:0; z-index:5; background:var(--bg, #fbf6ec); padding:10px 0 12px; margin:-4px 0 14px; display:flex; flex-direction:column; gap:8px; }
.tb-such{ display:flex; gap:8px; align-items:center; }
.tb-such input{ flex:1; min-width:0; font:800 17px "Nunito",sans-serif; border:2px solid #e5dccb; border-radius:999px; padding:11px 18px; background:#fff; color:#2f4a1f; }
.tb-such input:focus{ outline:none; border-color:#2f4a1f; }
.tb-such button{ font:900 15px "Nunito",sans-serif; border:2px solid #e5dccb; background:#fff; color:#2f4a1f; border-radius:999px; padding:10px 14px; cursor:pointer; white-space:nowrap; min-height:46px; }
.tb-chips{ display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; padding-bottom:2px; }
.tb-chips::-webkit-scrollbar{ display:none; }
.tb-chips button{ flex:none; font:800 15px "Nunito",sans-serif; border:2px solid #e5dccb; background:#fff; color:#2f4a1f; border-radius:999px; padding:8px 14px; cursor:pointer; min-height:42px; }
.tb-chips button.an{ background:#2f4a1f; border-color:#2f4a1f; color:#fff; }
.tb-chips b{ flex:none; align-self:center; font:900 12px "Nunito",sans-serif; letter-spacing:.06em; text-transform:uppercase; color:#8a7a60; margin:0 2px 0 4px; }
.tb-anzahl{ font:800 14px "Nunito",sans-serif; color:#8a7a60; }
.tb-leer{ grid-column:1/-1; text-align:center; font:800 17px "Nunito",sans-serif; color:#8a7a60; padding:30px 0; }
.tb-sek{ grid-column:1/-1; font:900 19px "Nunito",sans-serif; color:#2f4a1f; margin-top:18px; padding-bottom:6px; border-bottom:3px solid #e5dccb; display:flex; align-items:center; gap:10px; }
.tb-sek small{ font-size:14px; color:#8a7a60; }
@media (max-width:700px){ .tb-filter{ position:static; } }
.kacheln.geordnet > .tb-gruppe{ display:none !important; }
.kacheln.kompakt{ grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:12px; }
.kacheln.kompakt .k-buehne{ height:78px; } .kacheln.kompakt .k-buehne > *{ transform:scale(.6); }
.kacheln.kompakt .k-text{ padding:10px 14px 12px; gap:4px; } .kacheln.kompakt .kachel h2{ font-size:17px; } .kacheln.kompakt .kachel p{ display:none; }
.kacheln.kompakt .kachel{ border-radius:18px; }
@media (max-width:700px){ .kacheln.kompakt{ grid-template-columns:1fr 1fr; } .kacheln.kompakt .kachel h2{ font-size:15px; } }
.tb-gruppe{ grid-column:1/-1; font:900 14px "Nunito",sans-serif; letter-spacing:.08em; text-transform:uppercase; color:#8a7a60; margin:6px 0 -8px 4px; }
.tb-gruppe:not(.klein){ font-size:19px; color:#2f4a1f; margin-top:22px; padding-bottom:6px; border-bottom:3px solid #e5dccb; }
.tb-gruppe.klein{ font-size:12.5px; margin-top:4px; }
.k-br{ background:linear-gradient(135deg,#e7eef6,#f4f6f9); }
.mini-br{ display:flex; align-items:center; gap:22px; }
.mini-br svg{ width:104px; height:104px; }
.mini-bz{ display:flex; align-items:center; gap:4px; font:900 46px "Nunito",sans-serif; color:#2f4a1f; }
.mini-bz > span{ display:flex; flex-direction:column; align-items:center; font-size:30px; line-height:1.05; }
.mini-bz i{ font-style:normal; padding:0 4px; }
.mini-bz i:first-child{ border-bottom:4px solid #2f4a1f; }
.mini-ee{ display:grid; grid-template-columns:repeat(4, 34px); grid-auto-rows:28px; gap:3px; background:#c9d6e3; border:3px solid #2f4a1f; border-radius:10px; overflow:hidden; font:900 15px "Nunito",sans-serif; }
.mini-ee b, .mini-ee i{ display:flex; align-items:center; justify-content:center; font-style:normal; }
.mini-ee b{ background:#2f4a1f; color:#ffd77a; } .mini-ee b:first-child{ background:#d9a23f; color:#2f4a1f; }
.mini-ee i{ background:white; color:#2f4a1f; } .mini-ee i.w{ background:#d9a23f; }
@media (max-width:900px){ .mg-sg-liste{ grid-template-columns:1fr; } .mg-iw{ grid-template-columns:repeat(auto-fill,minmax(46px,1fr)); } }
</style>
<?php if ($TAFEL_APP && !$TB_B): ?><style>#uebersicht{ display:none !important; } #morgen .mg-leiste > .tb-k.rund:first-child{ display:none; }</style><?php endif; ?>
<?php if ($TB_B): ?><style>
/* Tafel-App mit einem Tafelbild: Übersicht zeigt nur dieses eine (wenn man es schließt) */
#uebersicht .tb-gruppe, #uebersicht .kachel.tb-fremd, #uebersicht .zurueck{ display:none !important; }
#morgen .mg-leiste > .tb-k.rund:first-child{ display:none; }
.tb-app-inst{ position:fixed; left:12px; bottom:12px; z-index:60; font:900 15px "Nunito",sans-serif; border:0; border-radius:999px; padding:10px 16px; background:#2f4a1f; color:#fff; box-shadow:0 6px 18px rgba(0,0,0,.25); cursor:pointer; opacity:.85; }
.tb-app-inst:hover{ opacity:1; }
</style><?php endif; ?>
<link rel="stylesheet" href="marke/mewe.css">
<script src="marke/stimme.js"></script>
<?php if (!$LT_GAST && !$TAFEL_APP && !empty($_SESSION["leuchtturm_eingeloggt"])): ?><script>window.LT_TEILEN = location.origin + location.pathname.replace(/[^\/]*$/, "") + "zeigen/tafel.php?t=";</script><?php endif; ?>
<script src="marke/silbenfarben.js?v=<?= @filemtime(__DIR__ . "/marke/silbenfarben.js") ?: 1 ?>"></script>
</head>
<body<?= $TAFEL_APP ? ' class="tafel-app"' : '' ?>>

<div class="uebersicht" id="uebersicht">
    <a class="zurueck" href="<?= $LT_GAST ? "gast.php" : "index.php" ?>"><i class="fa-solid fa-arrow-left"></i> Leuchtturm</a>
    <div class="tb-banner"><h1>Tafelbilder</h1><p>Für die digitale Tafel: öffnen, Vollbild an – und mit dem Tafelstift direkt hineinschreiben.</p><span class="kreide">Aa · 1 2 3 · ☀</span>
<?php if (!$TAFEL_APP && !empty($_SESSION["leuchtturm_eingeloggt"])): ?>        <button type="button" class="tb-inst-knopf" onclick="tafelnVerwalten()">📺 Auf Tafeln installieren</button><?php endif; ?></div>
<?php if (!$TAFEL_APP && !empty($_SESSION["leuchtturm_eingeloggt"])): ?>
<div id="tbInst" class="lw-wahl" onclick="if (event.target === this) this.classList.remove('an')">
  <div class="lw-wahl-box tb-inst-box">
    <div class="lw-wahl-kopf"><div><h2>📺 Tafelbilder auf Tafeln installieren</h2><small>Jedes Tafelbild bekommt auf der Tafel sein eigenes Symbol – ohne Login, ohne Zugriff auf den Rest des Leuchtturms.</small></div><button type="button" onclick="document.getElementById('tbInst').classList.remove('an')" title="Schließen">✕</button></div>
    <ol class="tb-inst-schritte">
      <li>Hier einen <b>Tafel-Code</b> erstellen (einmal pro Tafel).</li>
      <li>Auf der Tafel im Browser <b id="tbInstAdr">…/tafel</b> öffnen und den Code eingeben.</li>
      <li>Auf der Tafel erscheinen nur die Tafelbilder, die du hier ankreuzt: eins antippen → unten links <b>„📲 Installieren“</b>. Für jedes Tafelbild, das auf die Tafel soll, wiederholen.</li>
    </ol>
    <div class="tb-inst-neu"><input id="tbInstName" placeholder="Name der Tafel, z. B. Raum 204" maxlength="40"><button type="button" onclick="tafelCodeNeu()">Tafel-Code erstellen</button></div>
    <details class="tb-inst-wahl" id="tbInstNeuWahl" open><summary>Welche Tafelbilder darf diese Tafel?</summary><div class="tb-inst-checks" data-wahl="neu"></div></details>
    <div id="tbInstAus"></div>
    <div id="tbInstListe"></div>
  </div>
</div>
<script>
<?php require_once __DIR__ . "/tafel/bausteine.php"; ?>
const TB_BAUSTEINE = <?= json_encode(array_map(fn($x) => $x[0], LT_BAUSTEINE), JSON_UNESCAPED_UNICODE) ?>;
function tbChecks(an){ return Object.entries(TB_BAUSTEINE).sort((a, b) => a[1].localeCompare(b[1], "de")).map(([k, n]) => `<label><input type="checkbox" value="${tbEsc(k)}" ${an.includes(k) ? "checked" : ""}> ${tbEsc(n)}</label>`).join(""); }
function tbGewaehlt(el){ return [...el.querySelectorAll("input:checked")].map(i => i.value); }
async function tafelBausteine(id){
    const el = document.querySelector(`[data-wahl="${CSS.escape(id)}"]`), j = await tafelApi({ aktion: "bausteine", id, bausteine: tbGewaehlt(el) });
    if (!j.ok) return alert(j.fehler || "Nicht möglich.");
    tafelListe(j.liste); const s = document.querySelector(`[data-gespeichert="${CSS.escape(id)}"]`); if (s) { s.textContent = "✓ gespeichert"; setTimeout(() => s.textContent = "", 2000); }
}
async function tafelApi(d){ const r = await fetch("morgen/zugang.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-CSRF": window.TAFEL_CSRF || "" }, body: JSON.stringify(Object.assign({ ziel: "tafel" }, d)) }); return r.json(); }
const tbEsc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function tafelListe(l){
    const offen = new Set([...document.querySelectorAll("#tbInstListe details[open]")].map(d => d.dataset.id));
    document.getElementById("tbInstListe").innerHTML = (l || []).length ? `<h3>Freigeschaltete Tafeln</h3>` + l.map(t => {
        const alle = !Array.isArray(t.bausteine), an = alle ? ["morgen", "morgen-sek", "startklar", "pause"] : t.bausteine;
        const info = alle ? "nur Morgen-Tafelbilder – bitte auswählen" : an.length ? an.length + " Tafelbild" + (an.length === 1 ? "" : "er") : "noch keine Tafelbilder";
        return `<div class="tb-inst-z"><span>📺 <b>${tbEsc(t.name)}</b> <small>seit ${tbEsc(new Date(t.erstellt + "T12:00:00").toLocaleDateString("de-DE"))} · <span style="${alle ? "color:#a3261c;font-weight:800" : ""}">${info}</span></small></span><button type="button" onclick="tafelSperren('${tbEsc(t.id)}')">sperren</button></div>
        <details class="tb-inst-wahl" data-id="${tbEsc(t.id)}" ${offen.has(t.id) || alle ? "open" : ""}><summary>Tafelbilder für ${tbEsc(t.name)} ändern</summary><div class="tb-inst-checks" data-wahl="${tbEsc(t.id)}">${tbChecks(an)}</div>
        <button type="button" class="tb-inst-speichern" onclick="tafelBausteine('${tbEsc(t.id)}')">Freigabe speichern</button> <small data-gespeichert="${tbEsc(t.id)}" style="color:#2e8b57;font-weight:800"></small></details>`;
    }).join("") : "";
}
async function tafelnVerwalten(){
    document.getElementById("tbInst").classList.add("an");
    document.getElementById("tbInstAdr").textContent = location.host + location.pathname.replace(/[^\/]*$/, "") + "tafel";
    const neuWahl = document.querySelector('[data-wahl="neu"]'); if (!neuWahl.innerHTML) neuWahl.innerHTML = tbChecks([]);
    try { const j = await tafelApi({ aktion: "liste" }); if (j.ok) tafelListe(j.liste); } catch (x) {}
}
async function tafelCodeNeu(){
    const name = document.getElementById("tbInstName").value.trim() || "Tafel";
    const bausteine = tbGewaehlt(document.querySelector('[data-wahl="neu"]'));
    if (!bausteine.length) return alert("Bitte mindestens ein Tafelbild ankreuzen, das auf dieser Tafel erscheinen soll.");
    try { const j = await tafelApi({ aktion: "neu", name, bausteine }); if (!j.ok) return alert(j.fehler || "Nicht möglich.");
        tafelListe(j.liste);
        document.getElementById("tbInstAus").innerHTML = `<div class="tb-inst-code"><div>Auf der Tafel öffnen:<b class="adr">${tbEsc(j.adresse.replace(/\/$/, ""))}</b></div><div>Tafel-Code:<b class="code">${tbEsc(j.code)}</b></div></div>`;
    } catch (x) { alert("Keine Verbindung zum Leuchtturm."); }
}
async function tafelSperren(id){ if (!confirm("Diese Tafel sperren? Alle Tafelbilder dort funktionieren dann nicht mehr.")) return; const j = await tafelApi({ aktion: "loeschen", id }); if (j.ok) tafelListe(j.liste); }
</script>
<?php endif; ?>
<?php if (!$TAFEL_APP): ?>
    <div class="tb-filter" id="tbFilter">
        <div class="tb-such"><input id="tbSuche" type="search" placeholder="Tafelbild suchen … (z. B. Uhr, Komma, Brüche)" autocomplete="off" aria-label="Tafelbild suchen"><button type="button" id="tbAnsicht" title="Ansicht wechseln">☰ kompakt</button></div>
        <div class="tb-chips" id="tbKlasse"><b>Klasse</b><button data-kl="">alle</button><button data-kl="12">1/2</button><button data-kl="34">3/4</button><button data-kl="56">5/6</button><button data-kl="79">7–9</button></div>
        <div class="tb-chips" id="tbBereich"><b>Bereich</b><button data-be="">alles</button><button data-be="start">Tagesstart & Ruhe</button><button data-be="mathe">Mathe</button><button data-be="deutsch">Deutsch & Lesen</button><button data-be="spiel">Spiele & mehr</button></div>
        <div class="tb-anzahl" id="tbAnzahl"></div>
    </div>
<?php endif; ?>
    <div class="kacheln">
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "gluecksrad"))): ?>
        <div class="tb-gruppe">Für alle Klassen</div>
        <button class="kachel" type="button" onclick="tafelGluecksrad.oeffnen()">
            <div class="k-buehne" style="background:radial-gradient(circle at 50% 45%,#2c4a6b,#14233a);display:flex;align-items:center;justify-content:center;"><div style="width:104px;height:104px;border-radius:50%;border:5px solid #fff;background:conic-gradient(#e0a23a 0 45deg,#3d7ea6 0 90deg,#c8553d 0 135deg,#2e8b57 0 180deg,#8e5aa8 0 225deg,#d9822b 0 270deg,#1f8a9e 0 315deg,#b5487a 0);box-shadow:0 8px 22px rgba(0,0,0,.4);position:relative"><span style="position:absolute;left:50%;top:-14px;transform:translateX(-50%);width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:20px solid #fff"></span><span style="position:absolute;inset:36px;border-radius:50%;background:#fff"></span></div></div>
            <div class="k-text"><h2>Glücksrad</h2><p>Wer ist dran? Großes Rad mit Platznummern, Namen (werden nicht gespeichert) oder eigenen Feldern wie Gruppen und Themen – auf Wunsch kommt jeder nur einmal dran.</p><div class="k-tags"><span>Drankommen</span><span>alle Klassen</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "brueche")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "informatik")) || (!$LT_GAST)): ?>
        <div class="tb-gruppe">Höhere Klassen</div>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "leise"))): ?>
        <div class="tb-gruppe klein">Tagesstart, Ruhe & Bewegung</div>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")): ?>
        <button class="kachel" type="button" onclick="tafelMorgen.oeffnen('sek')">
            <div class="k-buehne k-morgen" style="background:linear-gradient(135deg,#e9eef4,#d6e1ec);"><div class="mini-gruss" style="color:#1c2b39;">Guten Morgen, 7b!</div><div class="mini-raster"><i>📅</i><i>🧩</i><i>🗂️</i><i>A/B</i></div></div>
            <div class="k-text"><h2>Guten Morgen! (Kl. 5–9)</h2><p>Sachlicher Tagesstart für die Großen: Stundenplan mit Uhrzeiten, A-/B-Woche, Termine (Tests, Abgaben) mit Countdown und jeden Tag ein Impuls – Wort des Tages, Denk-Nuss, Wusstest du?, Redewendung.</p><div class="k-tags"><span>Stundenanfang</span><span>Kl. 5–9</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?>
        <button class="kachel" type="button" onclick="tafelRuhig.oeffnen('sek')">
            <div class="k-buehne" style="background:linear-gradient(135deg,#141b2e 0%,#3a3f5c 35%,#f2a675 60%,#0f3b45 100%);display:flex;align-items:center;justify-content:center;gap:10px;font-size:46px;">🏙️<span style="font-size:36px">🌊</span>🌌</div>
            <div class="k-text"><h2>Ruhige Arbeitszeit (Kl. 5–9)</h2><p>Sachliche Szenen für konzentriertes Arbeiten: Stadt bei Regen, Meer, Polarlicht, Winterlandschaft – mit ruhigem Klang und schlichter Zeitleiste.</p><div class="k-tags"><span>Arbeitsphase</span><span>Kl. 5–9</span><span>Klang</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?>
        <button class="kachel" type="button" onclick="tafelPausen.runter('sek')">
            <div class="k-buehne" style="background:radial-gradient(circle at 50% 40%,#a6c8e0,#24485e);display:flex;align-items:center;justify-content:center;gap:12px;font-size:50px;">◯ ⬜</div>
            <div class="k-text"><h2>Runterkommen (Kl. 5–9)</h2><p>Atemkreis, Box-Atmung, Glitzerglas, 5-4-3-2-1 – Ankommen und Anspannen & Loslassen.</p><div class="k-tags"><span>Ruhe</span><span>Kl. 5–9</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?>
        <button class="kachel" type="button" onclick="tafelPausen.bewegung('sek')">
            <div class="k-buehne" style="background:radial-gradient(circle at 50% 40%,#ffe7b8,#f39a5a);display:flex;align-items:center;justify-content:center;gap:12px;font-size:50px;">🤸</div>
            <div class="k-text"><h2>Bewegungspause (Kl. 5–9)</h2><p>Kurzes Bewegungsprogramm am Platz – Figur macht vor, mit Zeitanzeige.</p><div class="k-tags"><span>Bewegung</span><span>Kl. 5–9</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "brueche")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe"))): ?>
        <div class="tb-gruppe klein">Mathe</div>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "brueche")): ?>
        <button class="kachel" type="button" onclick="tafelBrueche.oeffnen()">
            <div class="k-buehne k-br"><div class="mini-br"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="#fff" stroke="#2f4a1f" stroke-width="5"/><path d="M60 60 L60 8 A52 52 0 1 1 8 60 Z" fill="#557428" stroke="#2f4a1f" stroke-width="4" stroke-linejoin="round"/><line x1="60" y1="8" x2="60" y2="112" stroke="#2f4a1f" stroke-width="4"/><line x1="8" y1="60" x2="112" y2="60" stroke="#2f4a1f" stroke-width="4"/></svg><span class="mini-bz"><b>2</b><span><i>3</i><i>4</i></span></span></div></div>
            <div class="k-text"><h2>Brüche</h2><p>Erklär-Tafel mit Bild und Rechenweg zum Aufdecken: Was ist ein Bruch, gemischte Zahlen, Erweitern &amp; Kürzen, Vergleichen, Zahlenstrahl, Plus/Minus, Mal/Geteilt.</p><div class="k-tags"><span>Mathe</span><span>Kl. 5/6</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMathe.prozent.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#dcefee,#a9d8d3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 34px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">¾ = 75 %</div></div>
            <div class="k-text"><h2>Prozent & Dezimalzahlen</h2><p>Hunderterfeld, Bruch → Dezimalzahl → Prozent, Prozent von … am Prozentstreifen und „Wie viel Prozent?“.</p><div class="k-tags"><span>Mathe</span><span>Kl. 6–8</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMathe.groessen.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e8e0f5,#c9b8ea);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 34px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">km → m</div></div>
            <div class="k-text"><h2>Größen umrechnen</h2><p>Einheitentreppe für Längen, Gewichte, Hohlmaße, Geld und Zeit – mit ganzen Zahlen oder Kommazahlen.</p><div class="k-tags"><span>Mathe</span><span>Kl. 4–8</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMathe.schriftlich.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#dbe9f4,#b9d3ea);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 34px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">4738<br>+2595</div></div>
            <div class="k-text"><h2>Schriftlich rechnen</h2><p>Plus, Minus (Ergänzen oder Abziehen), Mal und Geteilt – Stelle für Stelle mit Übertrag zum Aufdecken, eigene Aufgaben eintippen.</p><div class="k-tags"><span>Mathe</span><span>Kl. 3–6</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMatheGS.symmetrie.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3eefb,#b9d0ef);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">◧ ◨</div></div>
            <div class="k-text"><h2>Symmetrie</h2><p>Figuren an der Achse spiegeln und prüfen, ob eine Figur symmetrisch ist.</p><div class="k-tags"><span>Mathe</span><span>Kl. 2–6</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMatheSek.gleichung.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#efe5fa,#cdb6ea);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">2<i>x</i> + 3 = 11</div></div>
            <div class="k-text"><h2>Gleichungen mit der Waage</h2><p>Waage-Regel zum Ausprobieren: auf beiden Seiten wegnehmen oder teilen – und sehen, wie die Waage kippt, wenn man es nur auf einer Seite macht. Drei Stufen bis x auf beiden Seiten.</p><div class="k-tags"><span>Mathe</span><span>Kl. 6–9</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMatheSek.negativ.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3eefb,#a9c8ec);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">−3 °C + 5</div></div>
            <div class="k-text"><h2>Negative Zahlen</h2><p>Thermometer, Rechnen am Zahlenstrahl (über die 0, mit Klammern und Vorzeichenregeln) und Vergleichen.</p><div class="k-tags"><span>Mathe</span><span>Kl. 6/7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMatheSek.koord.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e6f2e1,#bfdcb2);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">P(3 | 5)</div></div>
            <div class="k-text"><h2>Koordinatensystem</h2><p>Punkte ablesen und selbst setzen (antippen) – im 1. Quadranten oder von −5 bis 5. Erkennt, wenn x und y vertauscht wurden.</p><div class="k-tags"><span>Mathe</span><span>Kl. 5–8</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMatheSek.dreisatz.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fde9d9,#f6c7a3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">: 4 · 6</div></div>
            <div class="k-text"><h2>Dreisatz & Zuordnungen</h2><p>Proportional und antiproportional über die 1 – Tabelle mit Pfeilen zum Aufdecken – und „Welche Zuordnung ist das?“.</p><div class="k-tags"><span>Mathe</span><span>Kl. 6–8</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMatheSek.winkel.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fff1c9,#f2d27a);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">∠ 60°</div></div>
            <div class="k-text"><h2>Winkel</h2><p>Winkel mit dem Finger aufziehen und Winkelarten erkennen, schätzen und mit dem Geodreieck messen.</p><div class="k-tags"><span>Mathe</span><span>Kl. 5–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-sek")): ?>
        <button class="kachel" type="button" onclick="tafelMatheSek.flaeche.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#dcefee,#a9d8d3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">A = a · b</div></div>
            <div class="k-text"><h2>Fläche & Umfang</h2><p>Rechteck mit Kästchen: Rand zählen, Kästchen zählen, Formel. Zusammengesetzte Flächen und „Gleiche Fläche – anderer Umfang?“.</p><div class="k-tags"><span>Mathe</span><span>Kl. 3–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "informatik")): ?>
        <div class="tb-gruppe klein">Informatik</div>
        <button class="kachel" type="button" onclick="location.href='tafel-informatik.php'">
            <div class="k-buehne" style="background:linear-gradient(135deg,#174a38,#123d2e);display:flex;align-items:center;justify-content:center;gap:10px;"><div style="display:flex;gap:8px"><span style="width:30px;height:30px;border-radius:50%;background:#ffd76a;box-shadow:0 0 14px #ffd76a"></span><span style="width:30px;height:30px;border-radius:50%;border:3px solid #ffd76a"></span><span style="width:30px;height:30px;border-radius:50%;background:#ffd76a;box-shadow:0 0 14px #ffd76a"></span><span style="width:30px;height:30px;border-radius:50%;background:#ffd76a;box-shadow:0 0 14px #ffd76a"></span><span style="width:30px;height:30px;border-radius:50%;border:3px solid #ffd76a"></span></div></div>
            <div class="k-text"><h2>Sicher &amp; schlau am Computer</h2><p>Fertige Doppelstunde (2 × 40 Min) ohne Geräte: Wahr oder falsch, Passwort-Check, Echt oder Fake?, Binärcode mit Lampen, Geheimbotschaft, Roboter programmieren, Abschlussquiz – Team A gegen Team B.</p><div class="k-tags"><span>Informatik</span><span>Kl. 7</span><span>Vertretung</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten"))): ?>
        <div class="tb-gruppe klein">Deutsch</div>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelDeutsch.wortarten.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fbe3e1,#f4b9b3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 34px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">Nomen · Verb</div></div>
            <div class="k-text"><h2>Wortarten & Satzglieder</h2><p>Wörter antippen und einfärben, Prüffragen aufdecken, Satzglieder mit Umstellprobe – Kl. 3/4 einfach, Kl. 5–7 alle Wortarten und Satzglieder.</p><div class="k-tags"><span>Deutsch</span><span>Kl. 3–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelRS.detektiv.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3eefb,#b9d0ef);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🔍 Hun<span style="color:#d1342b">d</span></div></div>
            <div class="k-text"><h2>Rechtschreib-Detektiv</h2><p>Verlängern (d/t, b/p, g/k), Ableiten (ä/e, äu/eu), kurz oder lang (Sonne/Hose), Groß oder klein mit Artikelprobe – antippen und prüfen.</p><div class="k-tags"><span>Deutsch</span><span>LRS</span><span>Kl. 2–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelRS.satzzeichen.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fde9d9,#f6c7a3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">. ? ! „ “</div></div>
            <div class="k-text"><h2>Satzzeichen</h2><p>Punkt, Frage, Ausruf · wörtliche Rede mit Begleitsatz vorn und hinten · Komma bei Aufzählung und vor weil, dass, aber – Zeichen einsetzen und prüfen.</p><div class="k-tags"><span>Deutsch</span><span>Kl. 2–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelRS.woerterbuch.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e6f2e1,#bfdcb2);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">A → Z</div></div>
            <div class="k-text"><h2>Wörterbuch-Training</h2><p>Nach dem ABC ordnen (1., 2., 3. Buchstabe), Leitwörter nutzen und die Grundform finden (lief → laufen).</p><div class="k-tags"><span>Deutsch</span><span>Kl. 2–7</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST)): ?>
        <div class="tb-gruppe klein">Technik</div>
<?php endif; ?>
<?php if (!$LT_GAST): ?>
        <button class="kachel" type="button" onclick="tafelWerkstatt.oeffnen()">
            <div class="k-buehne" style="background:repeating-linear-gradient(-45deg,#f2b705 0 14px,#1f2328 14px 28px);display:flex;align-items:center;justify-content:center;"><div style="background:#1f2328;color:#f1efe9;border-radius:14px;padding:8px 16px;font-weight:900;font-size:20px;display:flex;gap:8px;align-items:center;"><span style="font-size:30px">🛠️</span>Holz &amp; Metall</div></div>
            <div class="k-text"><h2>Holz &amp; Metall – Werkstoff-Duell</h2><p>Einstiegs-Quiz, Fe oder NE?, Werkzeug, Metallrohr-Schritte, Holzarten (Nadel/Laub/exotisch), Baumstamm zum Aufdecken, Holz arbeitet, Holzwerkstoffe, Film. Team A gegen Team B.</p><div class="k-tags"><span>Technik</span><span>Kl. 5–7</span><span>Doppelstunde</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "boot")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "einmaleins")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "buchstabenkurs")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "taschenlampe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "wimmelbild")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "tb-schuettelbox"))): ?>
        <div class="tb-gruppe">Grundschule</div>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "morgen"))): ?>
        <div class="tb-gruppe klein">Tagesstart & Klassenführung</div>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")): ?>
        <button class="kachel" type="button" onclick="tafelMorgen.oeffnen('gs')">
            <div class="k-buehne k-morgen"><div class="mini-gruss"><span>☀️</span>Guten Morgen!</div><div class="mini-raster"><i>📅</i><i>🔢</i><i>🎒</i><i>⭐</i></div></div>
            <div class="k-text"><h2>Guten Morgen!</h2><p>Der Tagesstart auf einen Blick: Datum, Wetter, Stundenplan, was auspacken, was beachten.</p><div class="k-tags"><span>Stundenanfang</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")): ?>
        <button class="kachel" type="button" onclick="tafelMorgen.startklar()">
            <div class="k-buehne k-start"><div class="mini-pause"><span>✅</span>Startklar!</div><div class="mini-raster"><i>🧥</i><i>🎒</i><i>✏️</i><i>🤫</i></div></div>
            <div class="k-text"><h2>Startklar!</h2><p>Groß an der Tafel zum Abhaken: was die Kinder vor dem Tag und vor jeder Stunde bereitlegen und beachten.</p><div class="k-tags"><span>Tagesbeginn</span><span>Stundenbeginn</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "morgen")): ?>
        <button class="kachel" type="button" onclick="window.lernTafel && lernTafel.starten('pausevorbei')">
            <div class="k-buehne k-pause"><div class="mini-pause"><span>⏰</span>Pause vorbei!</div><div class="mini-raster"><i>🧸</i><i>🎒</i><i>🪑</i><i>🤫</i></div></div>
            <div class="k-text"><h2>Pause vorbei!</h2><p>Klingel, Checkliste zum Abhaken und Countdown: alles wegräumen, an den Platz – wir fangen an.</p><div class="k-tags"><span>nach der Pause</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "leise")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "leise"))): ?>
        <div class="tb-gruppe klein">Ruhe, Bewegung & Arbeitsphase</div>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?>
        <button class="kachel" type="button" onclick="leiseWahl(true)">
            <div class="k-buehne k-wald"><svg class="mini-wald" viewBox="0 0 320 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="mwH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd6f5"/><stop offset="1" stop-color="#fdf3d8"/></linearGradient><linearGradient id="mwW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#84c26b"/><stop offset="1" stop-color="#5d9b47"/></linearGradient></defs><rect width="320" height="150" fill="url(#mwH)"/><circle cx="272" cy="28" r="16" fill="#ffd45c"/><path d="M0 92 Q60 72 130 86 T 260 82 T 320 76 V150 H0Z" fill="#bcdcae"/><rect x="18.4" y="89.5" width="3.2" height="6.4" fill="#7a5532"/><path d="M0.7 90.4 L20 71.1 L39.3 90.4 Z" fill="#7fae76"/><path d="M4.9 78.0 L20 58.7 L35.1 78.0 Z" fill="#7fae76"/><path d="M9.2 65.6 L20 46.2 L30.8 65.6 Z" fill="#7fae76"/><rect x="56.7" y="90.4" width="2.7" height="5.3" fill="#7a5532"/><path d="M42.0 91.2 L58 75.2 L74.0 91.2 Z" fill="#7fae76"/><path d="M45.6 80.9 L58 65.0 L70.4 80.9 Z" fill="#7fae76"/><path d="M49.1 70.7 L58 54.7 L66.9 70.7 Z" fill="#7fae76"/><rect x="94.2" y="89.0" width="3.5" height="7.0" fill="#7a5532"/><path d="M75.0 90.0 L96 69.0 L117.0 90.0 Z" fill="#7fae76"/><path d="M79.6 76.5 L96 55.5 L112.4 76.5 Z" fill="#7fae76"/><path d="M84.2 63.0 L96 42.0 L107.8 63.0 Z" fill="#7fae76"/><rect x="138.5" y="90.0" width="2.9" height="5.9" fill="#7a5532"/><path d="M122.4 90.8 L140 73.2 L157.6 90.8 Z" fill="#7fae76"/><path d="M126.2 79.5 L140 61.8 L153.8 79.5 Z" fill="#7fae76"/><path d="M130.1 68.1 L140 50.5 L149.9 68.1 Z" fill="#7fae76"/><rect x="182.3" y="89.2" width="3.4" height="6.7" fill="#7a5532"/><path d="M163.8 90.2 L184 70.0 L204.2 90.2 Z" fill="#7fae76"/><path d="M168.3 77.2 L184 57.1 L199.7 77.2 Z" fill="#7fae76"/><path d="M172.7 64.3 L184 44.1 L195.3 64.3 Z" fill="#7fae76"/><rect x="224.6" y="90.2" width="2.8" height="5.6" fill="#7a5532"/><path d="M209.2 91.0 L226 74.2 L242.8 91.0 Z" fill="#7fae76"/><path d="M212.9 80.2 L226 63.4 L239.1 80.2 Z" fill="#7fae76"/><path d="M216.6 69.4 L226 52.6 L235.4 69.4 Z" fill="#7fae76"/><rect x="266.4" y="89.5" width="3.2" height="6.4" fill="#7a5532"/><path d="M248.7 90.4 L268 71.1 L287.3 90.4 Z" fill="#7fae76"/><path d="M252.9 78.0 L268 58.7 L283.1 78.0 Z" fill="#7fae76"/><path d="M257.2 65.6 L268 46.2 L278.8 65.6 Z" fill="#7fae76"/><rect x="304.6" y="90.2" width="2.8" height="5.6" fill="#7a5532"/><path d="M289.2 91.0 L306 74.2 L322.8 91.0 Z" fill="#7fae76"/><path d="M292.9 80.2 L306 63.4 L319.1 80.2 Z" fill="#7fae76"/><path d="M296.6 69.4 L306 52.6 L315.4 69.4 Z" fill="#7fae76"/><path d="M0 104 Q80 94 160 102 T 320 98 V150 H0Z" fill="#9ccd88"/><rect x="67.8" y="104.6" width="4.3" height="8.7" fill="#7a5532"/><path d="M44.0 105.8 L70 79.8 L96.0 105.8 Z" fill="#4d8a48"/><path d="M49.7 89.1 L70 63.0 L90.3 89.1 Z" fill="#4d8a48"/><path d="M55.4 72.3 L70 46.3 L84.6 72.3 Z" fill="#4d8a48"/><rect x="147.1" y="85.9" width="5.8" height="26.1" fill="#8a5a2e"/><circle cx="138.4" cy="80.1" r="15.1" fill="#5e9e52"/><circle cx="161.6" cy="78.4" r="14.5" fill="#5e9e52"/><circle cx="150" cy="65.6" r="17.4" fill="#5e9e52"/><circle cx="145.4" cy="59.8" r="7.0" fill="#86c272" opacity=".7"/><rect x="234.0" y="105.0" width="4.1" height="8.1" fill="#7a5532"/><path d="M211.6 106.2 L236 81.8 L260.4 106.2 Z" fill="#4d8a48"/><path d="M217.0 90.5 L236 66.2 L255.0 90.5 Z" fill="#4d8a48"/><path d="M222.4 74.9 L236 50.5 L249.6 74.9 Z" fill="#4d8a48"/><rect x="297.3" y="89.7" width="5.4" height="24.3" fill="#8a5a2e"/><circle cx="289.2" cy="84.3" r="14.0" fill="#4f8f45"/><circle cx="310.8" cy="82.7" r="13.5" fill="#4f8f45"/><circle cx="300" cy="70.8" r="16.2" fill="#4f8f45"/><circle cx="295.7" cy="65.4" r="6.5" fill="#86c272" opacity=".7"/><path d="M0 120 Q90 112 170 118 T 320 114 V150 H0Z" fill="url(#mwW)"/><circle cx="30" cy="138" r="2.6" fill="#fff"/><circle cx="64" cy="146" r="2.6" fill="#ffd84d"/><circle cx="110" cy="132" r="2.6" fill="#f48fb1"/><circle cx="150" cy="142" r="2.6" fill="#fff"/><circle cx="196" cy="136" r="2.6" fill="#ffb74d"/><circle cx="240" cy="146" r="2.6" fill="#b39ddb"/><circle cx="282" cy="134" r="2.6" fill="#ffd84d"/><circle cx="312" cy="144" r="2.6" fill="#f48fb1"/></svg><div class="tiere">🦊🐰🦔</div><span class="psst">🤫 Pssst …</span></div>
            <div class="k-text"><h2>Leise-Wald</h2><p>Leise arbeiten mit dem Mikrofon – viele Welten zur Auswahl: Wald, Quatsch-Wald, Korallenriff, Winterwald, Nachthimmel, Raupe, Weihnachtsbaum, Ballonfahrt und Burg – dazu Drachen-Eier, Pinguin-Rutsche, Blumengarten und Lautstärke-Ampel.</p><div class="k-tags"><span>Mikrofon</span><span>Arbeitsphase</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?>
        <button class="kachel" type="button" onclick="tafelRuhig.oeffnen('gs')">
            <div class="k-buehne" style="background:linear-gradient(135deg,#7fd3e6 0%,#1f7ea6 45%,#3c4a5e 55%,#ff9a4a 100%);display:flex;align-items:center;justify-content:center;gap:10px;font-size:46px;">🐟<span style="font-size:36px">🌧️</span>🔥</div>
            <div class="k-text"><h2>Ruhige Arbeitszeit</h2><p>Läuft ganz ruhig nebenbei, wenn Flüstern erlaubt ist: Aquarium, Wolkenwiese, Märchenwald, Regen am Fenster, Lagerfeuer, Winterlandschaft – mit leisem Klang, ohne Mikrofon.</p><div class="k-tags"><span>Arbeitsphase</span><span>Kl. 1–4</span><span>Klang</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?>
        <button class="kachel" type="button" onclick="tafelPausen.runter('gs')">
            <div class="k-buehne" style="background:radial-gradient(circle at 50% 40%,#7fd3e6,#2d5c6e);display:flex;align-items:center;justify-content:center;gap:12px;font-size:50px;">🎈🌷✨</div>
            <div class="k-text"><h2>Runterkommen</h2><p>Atem-Ballon, Blume & Kerze, Glitzerglas, 5-4-3-2-1 und Anspannen & Loslassen – die Anleitung steht groß an der Tafel.</p><div class="k-tags"><span>Ruhe</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?>
        <button class="kachel" type="button" onclick="tafelPausen.bewegung('gs')">
            <div class="k-buehne" style="background:radial-gradient(circle at 50% 40%,#ffe7b8,#f39a5a);display:flex;align-items:center;justify-content:center;gap:12px;font-size:50px;">🤸</div>
            <div class="k-text"><h2>Bewegungspause</h2><p>Eine Figur macht 13 Übungen am Platz vor – vom Hampelmann bis zum Flamingo. Als Programm oder einzeln.</p><div class="k-tags"><span>Bewegung</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "boot")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "tb-schuettelbox"))): ?>
        <div class="tb-gruppe klein">Lernspiel</div>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "boot")): ?>
        <button class="kachel" type="button" onclick="tafelBoot.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(#a6b8ea 0%,#ffd2a6 48%,#7fc4dc 52%,#1d6f9c 100%);display:flex;align-items:flex-end;justify-content:center;gap:18px;font-size:54px;padding-bottom:6px;">⛵<span style="font-size:40px">🗼</span></div>
            <div class="k-text"><h2>Bootsfahrt zum Leuchtturm</h2><p>Lernspiel Mathe & Deutsch für Kl. 1–4: Jede richtige Antwort bringt das Boot eine Boje weiter. An der Tafel (Klasse gegen Ella) oder allein am iPad.</p><div class="k-tags"><span>Spiel</span><span>Mathe</span><span>Deutsch</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "tb-schuettelbox")): ?>
        <button class="kachel" type="button" onclick="tafelSchuettelbox.oeffnen()">
            <div class="k-buehne" style="background:radial-gradient(120% 100% at 50% 0%,#fbf6ea,#ead9b8);display:flex;align-items:center;justify-content:center;gap:14px;"><svg viewBox="0 0 200 124" style="width:62%;max-height:84%;filter:drop-shadow(0 6px 10px rgba(91,58,20,.25))" aria-hidden="true"><defs><linearGradient id="kSbH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecc78e"/><stop offset="1" stop-color="#c9955a"/></linearGradient><radialGradient id="kSbR" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff7a6b"/><stop offset="1" stop-color="#b3221b"/></radialGradient><radialGradient id="kSbB" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6fb1ff"/><stop offset="1" stop-color="#1550a8"/></radialGradient></defs><rect x="4" y="4" width="192" height="116" rx="14" fill="url(#kSbH)"/><rect x="14" y="14" width="172" height="96" rx="8" fill="#f6eedb"/><rect x="97" y="14" width="6" height="96" fill="#b98550"/><g stroke="#8f1712" stroke-width="1"><circle cx="36" cy="40" r="9" fill="url(#kSbR)"/><circle cx="62" cy="62" r="9" fill="url(#kSbR)"/><circle cx="40" cy="84" r="9" fill="url(#kSbR)"/></g><g stroke="#0b3470" stroke-width="1"><circle cx="124" cy="36" r="9" fill="url(#kSbB)"/><circle cx="160" cy="50" r="9" fill="url(#kSbB)"/><circle cx="132" cy="70" r="9" fill="url(#kSbB)"/><circle cx="164" cy="88" r="9" fill="url(#kSbB)"/></g><path d="M-2 40 q-6 22 0 44 M202 40 q6 22 0 44" fill="none" stroke="#8a5a2e" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg><div style="display:flex;flex-direction:column;gap:6px;transform:rotate(6deg)"><span style="font:700 22px Andika,Nunito,sans-serif;background:linear-gradient(#fffdf6,#f4e8cf);border:2px solid #d8c294;border-radius:7px;padding:1px 8px;color:#2a3a2a;box-shadow:0 2px 0 #c9ad7a">se</span><span style="font:700 22px Andika,Nunito,sans-serif;background:linear-gradient(#fffdf6,#f4e8cf);border:2px solid #d8c294;border-radius:7px;padding:1px 8px;color:#2a3a2a;box-shadow:0 2px 0 #c9ad7a;transform:rotate(-14deg)">Ho</span></div></div>
            <div class="k-text"><h2>Schüttelbox</h2><p>Box schütteln – mit dem Knopf, dem Finger oder dem Tablet. Mathe: Plättchen fallen auf zwei Seiten, Zahlen zerlegen, Deckel drauf und das Zahlenhaus füllen. Deutsch: Silben, Buchstaben oder Wörter purzeln heraus und werden geordnet.</p><div class="k-tags"><span>Spiel</span><span>Mathe</span><span>Deutsch</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "einmaleins")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe"))): ?>
        <div class="tb-gruppe klein">Mathe</div>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-34")): ?>
        <button class="kachel" type="button" onclick="tafelMathe.uhr.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3f1e0,#b9dcae);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 34px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🕗 8:15</div></div>
            <div class="k-text"><h2>Uhr & Zeit</h2><p>Lernuhr mit Zeiger zum Drehen, digital und gesprochen („Viertel nach acht“ oder „viertel neun“), Zeitspannen am Zeitstrahl.</p><div class="k-tags"><span>Mathe</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelMatheGS.zehner.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fde2df,#f5b3ab);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">8 + 5 = 13</div></div>
            <div class="k-text"><h2>Zehnerübergang</h2><p>Plättchen im Zwanzigerfeld selbst legen und wegstreichen – erst bis zur 10, dann weiter. Dazu Zahlenstrahl-Sprünge und Blitzblick (Kraft der 5).</p><div class="k-tags"><span>Mathe</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelK12.zahlen20.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3eefb,#b9d0ef);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">⚃ ⚁ = 6</div></div>
            <div class="k-text"><h2>Zahlen bis 20</h2><p>Wie viele? (Würfelbild, Fünferreihen, Strichliste, durcheinander), Schüttelbox zum Zerlegen, Vergleichen mit &lt; = &gt;, Verdoppeln und Halbieren mit dem Spiegel.</p><div class="k-tags"><span>Mathe</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelK12b.rechengeschichten.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3f6ff,#a9d6f0);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🐦🐦🐦 + 🐦🐦</div></div>
            <div class="k-text"><h2>Rechengeschichten</h2><p>Kurze Geschichte mit Bild lesen – welche Rechnung passt? Plus oder minus, bis 10 oder 20, mit Antwortsatz.</p><div class="k-tags"><span>Mathe</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelK12b.zahlenmauer.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#f6d7c3,#e8b08f);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">▦ 9 ▦</div></div>
            <div class="k-text"><h2>Zahlenmauern</h2><p>Steine antippen und ausrechnen – 3 oder 4 Reihen, bis 10, 20 oder 100, auch als Knobel-Mauer.</p><div class="k-tags"><span>Mathe</span><span>Kl. 1–3</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelK12b.legespiel.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fff1c9,#f2d27a);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">▲■▲</div></div>
            <div class="k-text"><h2>Legespiel</h2><p>Formen antippen, drehen und in die Umriss-Figur legen: Haus, Boot, Rakete, Fisch.</p><div class="k-tags"><span>Mathe</span><span>Raumlage</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelK12b.memory.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e6f2e1,#bfdcb2);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🂠 ? 5</div></div>
            <div class="k-text"><h2>Memory</h2><p>Paare finden an der Tafel: Zahl ↔ Menge, Wort ↔ Bild oder Aufgabe ↔ Ergebnis – Klasse gegen Ella oder Team A gegen Team B.</p><div class="k-tags"><span>Spiel</span><span>Mathe</span><span>Deutsch</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelK12b.aquarium.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#8fd3f4,#2b7bb9);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🐠🐟🐡</div></div>
            <div class="k-text"><h2>Klassen-Aquarium</h2><p>Belohnung: Für jede richtige Antwort in den Lernspielen schwimmt ein Fisch ins Aquarium – ist es voll, gibt es den Pokal. Auch selbst Fische dazugeben.</p><div class="k-tags"><span>Belohnung</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelK12.kalender.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e6f2e1,#bfdcb2);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">Mo Di Mi</div></div>
            <div class="k-text"><h2>Wochentage & Monate</h2><p>Welcher Tag kommt nach …? Monate und Jahreszeiten, gestern – heute – morgen mit dem echten Datum.</p><div class="k-tags"><span>Mathe</span><span>Zeit</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelK12.formen.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fff1c9,#f2d27a);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">▲ ★ ▲ ?</div></div>
            <div class="k-text"><h2>Formen, Muster & Lage</h2><p>Muster fortsetzen, Formen erkennen und Ecken zählen, links – rechts – über – unter im Raster.</p><div class="k-tags"><span>Mathe</span><span>Raumlage</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelMatheGS.hunderter.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3f1e0,#b9dcae);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">47 ▦</div></div>
            <div class="k-text"><h2>Hunderterfeld & Zahlenstrahl</h2><p>Zahlen im Hunderterfeld finden, Vorgänger, Nachfolger, Nachbarzehner und Runden, Zahlen am Zahlenstrahl bis 100 ablesen.</p><div class="k-tags"><span>Mathe</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-12")): ?>
        <button class="kachel" type="button" onclick="tafelMatheGS.geld.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fff1c9,#f2d27a);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">3,40 €</div></div>
            <div class="k-text"><h2>Rechnen mit Geld</h2><p>Passend bezahlen mit Münzen und Scheinen zum Antippen (mit Prüfen und „Geht es mit weniger Münzen?“) und Rückgeld durch Ergänzen.</p><div class="k-tags"><span>Mathe</span><span>Kl. 2–4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-34")): ?>
        <button class="kachel" type="button" onclick="tafelMatheGS.symmetrie.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3eefb,#b9d0ef);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">◧ ◨</div></div>
            <div class="k-text"><h2>Symmetrie</h2><p>Figuren an der Achse spiegeln (senkrecht oder waagerecht) und prüfen: Ist die Figur symmetrisch?</p><div class="k-tags"><span>Mathe</span><span>Kl. 2–6</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-34")): ?>
        <button class="kachel" type="button" onclick="tafelMatheSek.flaeche.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#dcefee,#a9d8d3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">A = a · b</div></div>
            <div class="k-text"><h2>Fläche & Umfang</h2><p>Rand zählen, Kästchen zählen, Formel – mit Rechtecken zum Verstellen.</p><div class="k-tags"><span>Mathe</span><span>Kl. 3–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-34")): ?>
        <button class="kachel" type="button" onclick="tafelMathe.stellen.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fde7c8,#f7c98a);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 34px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">H&nbsp;Z&nbsp;E</div></div>
            <div class="k-text"><h2>Stellenwerttafel</h2><p>Zahlen mit Plättchen darstellen, Zahlwort, Bündeln & Entbündeln, Kommazahlen mit Zehnteln und Hundertsteln.</p><div class="k-tags"><span>Mathe</span><span>Kl. 1–6</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "einmaleins")): ?>
        <button class="kachel" type="button" onclick="tafel1x1.oeffnen('tabelle')">
            <div class="k-buehne k-ee"><div class="mini-ee"><b>·</b><b>1</b><b>2</b><b>3</b><b>1</b><i>1</i><i>2</i><i>3</i><b>2</b><i>2</i><i class="w">4</i><i>6</i><b>3</b><i>3</i><i>6</i><i>9</i></div></div>
            <div class="k-text"><h2>Das Einmaleins</h2><p>Alles in einer Tafel – als Lernweg: Was ist mal? (Bilder aus dem Alltag), Punktefeld, Reihen springen am Zahlenstrahl, Was ist geteilt? (verteilen, aufteilen, Frosch springt zurück), 1×1-Tabelle zum Antippen, Kernaufgaben &amp; Nachbarn, Tricks, Geteilt, Aufgabenfamilie, Üben mit Punkten und das große 1 × 1.</p><div class="k-tags"><span>interaktiv</span><span>Kl. 2–6</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe-34")): ?>
        <button class="kachel" type="button" onclick="tafelMathe.schriftlich.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#dbe9f4,#b9d3ea);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 34px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">4738<br>+2595</div></div>
            <div class="k-text"><h2>Schriftlich rechnen</h2><p>Plus, Minus (Ergänzen oder Abziehen), Mal und Geteilt – Stelle für Stelle mit Übertrag zum Aufdecken, eigene Aufgaben eintippen.</p><div class="k-tags"><span>Mathe</span><span>Kl. 3–6</span></div></div>
        </button>
<?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "buchstabenkurs")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "taschenlampe")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")) || (!$LT_GAST || lt_gastDarf($LT_GAST, "wimmelbild"))): ?>
        <div class="tb-gruppe klein">Deutsch & Lesen</div>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "buchstabenkurs")): ?>
        <button class="kachel" type="button" onclick="kursOeffnen()">
            <div class="k-buehne k-kurs"><div id="kachelBild"></div></div>
            <div class="k-text"><h2>Buchstabenkurs</h2><p>Buchstaben in der Lineatur vorschreiben, nachspuren und allein schreiben – Druck- oder Grundschrift.</p><div class="k-tags"><span>Tafelstift</span><span>Kl. 1</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wimmelbild")): ?>
        <button class="kachel" type="button" onclick="tafelWimmelbild.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(180deg,#14204a 0%,#2d4a85 55%,#e6eef8 56%,#f6f9fd 100%);position:relative;overflow:hidden;"><svg viewBox="0 0 240 130" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><path d="M120,16 L150,58 H140 L162,92 H78 L100,58 H90 Z" fill="#1f6a45" stroke="#28324a" stroke-width="2" stroke-linejoin="round"/><circle cx="112" cy="50" r="4" fill="#d63a3a"/><circle cx="130" cy="64" r="4" fill="#f2b632"/><circle cx="108" cy="80" r="4" fill="#3a78d6"/><circle cx="140" cy="84" r="4" fill="#d63a3a"/><path d="M120,6 l3,7 7,0 -5,4 2,7 -7,-4 -7,4 2,-7 -5,-4 7,0z" fill="#ffd23f"/><g stroke="#28324a" stroke-width="2" stroke-linejoin="round"><path d="M22,96 L46,80 L70,96 Z" fill="#6e4429"/><rect x="26" y="96" width="40" height="22" fill="#5b3c28"/><rect x="24" y="96" width="44" height="8" fill="#d63a3a"/><path d="M170,96 L194,80 L218,96 Z" fill="#6e4429"/><rect x="174" y="96" width="40" height="22" fill="#5b3c28"/><rect x="172" y="96" width="44" height="8" fill="#3a5ba8"/></g><circle cx="195" cy="40" r="15" fill="#ffd23f" stroke="#fff" stroke-width="3"/><text x="195" y="47" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="19" fill="#16233d">?</text><circle cx="48" cy="52" r="13" fill="#ffd23f" stroke="#fff" stroke-width="3"/><text x="48" y="58" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="16" fill="#16233d">?</text></svg></div>
            <div class="k-text"><h2>Wimmelbild Weihnachtsmarkt</h2><p>Ein echtes Wimmelbild mit fast 100 Dingen – hinter jedem steckt eine Frage (Rätsel, Buchstabensalat, Satz-Baustelle, Zahlenfeld …). Dazu Quatsch-Suche, ein versteckter Wichtel und Geschenke sammeln bis zur Überraschung. Deutsch und Mathe je Klasse 1–4.</p><div class="k-tags"><span>Deutsch</span><span>Mathe</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "taschenlampe")): ?>
        <button class="kachel" type="button" onclick="tafelTaschenlampe.oeffnen()">
            <div class="k-buehne k-tl" style="background:radial-gradient(circle at 58% 42%, #fff4cf 0 21%, #3a4964 34%, #121a2c 62%);position:relative;overflow:hidden;"><div style="position:absolute;left:58%;top:42%;transform:translate(-50%,-62%);font:700 34px Andika,Nunito,sans-serif;color:#15213a;">So<span style="color:#c62828">fa</span></div><div style="position:absolute;left:56%;top:51%;width:70px;height:12px;transform:translateX(-50%);border:3px solid #c0392b;border-top:0;border-radius:0 0 999px 999px / 0 0 100% 100%;"></div><div style="position:absolute;left:30%;top:64%;font-size:40px;transform:rotate(-40deg);">🔦</div></div>
            <div class="k-text"><h2>Taschenlampen-Lesen</h2><p>Die Tafel ist dunkel – ein Kind führt mit dem Finger die Taschenlampe, und im Lichtkegel tauchen Buchstaben, Silben, Wörter oder Sätze auf. Auch als „Wort suchen“.</p><div class="k-tags"><span>Lesen</span><span>Kl. 1–4</span><span>Finger</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelDeutsch.wortarten.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fbe3e1,#f4b9b3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 34px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">Nomen · Verb</div></div>
            <div class="k-text"><h2>Wortarten & Satzglieder</h2><p>Wörter antippen und einfärben, Prüffragen aufdecken, Satzglieder mit Umstellprobe – Kl. 3/4 einfach, Kl. 5–7 alle Wortarten und Satzglieder.</p><div class="k-tags"><span>Deutsch</span><span>Kl. 3–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelRS.silben.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fff1c9,#f7d98a);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)"><span style="color:#1d5fa8">Ra</span><span style="color:#d1342b">ke</span><span style="color:#1d5fa8">te</span></div></div>
            <div class="k-text"><h2>Silben-Werkstatt</h2><p>Silbengrenzen antippen, Silben zum Wort zusammensetzen, Selbstlaute in jeder Silbe finden – mit Silbenbögen.</p><div class="k-tags"><span>Deutsch</span><span>LRS</span><span>Kl. 1–4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelK12.anlaute.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fde2df,#f5b3ab);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🚗 <span style="color:#d1342b">Au</span>to</div></div>
            <div class="k-text"><h2>Anlaute & erstes Lesen</h2><p>Anlaut hören (mit Vorlesen), wo hörst du den Laut – Anfang, Mitte, Ende –, und Wort lesen, passendes Bild antippen.</p><div class="k-tags"><span>Deutsch</span><span>LRS</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelLesespiele.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#efe5fa,#cdb6ea);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🚂 Ba·na·ne</div></div>
            <div class="k-text"><h2>Spielerisch lesen & schreiben</h2><p>Geheimschrift mit Anlautbildern lesen und selbst schreiben, Silbenzug (fährt ab, wenn alles stimmt), Wortregen (Buchstaben fangen), Rätsel-Schatzsuche und Reimpaare.</p><div class="k-tags"><span>Deutsch</span><span>LRS</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "tb-ballons")): ?>
        <button class="kachel" type="button" onclick="tafelBallons.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(180deg,#5fb3ea,#cdeefe);display:flex;align-items:center;justify-content:center;"><img src="tafel/icons/ballons-192.png" alt="" style="width:118px;height:118px;border-radius:24px;box-shadow:0 8px 22px rgba(10,40,70,.25)"></div>
            <div class="k-text"><h2>Ballon-Jagd</h2><p>Von unten steigen Ballons mit Zahlen auf – wer tippt den mit der richtigen Lösung an, bevor er davonfliegt? Plus, Minus, Einmaleins, Ergänzen, Verdoppeln. Jede 4. Aufgabe ist eine Goldrunde. Klasse gegen Eule Ella oder Team gegen Team.</p><div class="k-tags"><span>Spiel</span><span>Mathe</span><span>Kl. 1/2</span><span>Kl. 3/4</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "piraten")): ?>
        <button class="kachel" type="button" onclick="tafelPiraten.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#8fc8ec,#1f74a8);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🏴‍☠️ 💥 ⚓</div></div>
            <div class="k-text"><h2>Piratenschlacht</h2><p>Quiz-Duell mit Kanonen: Richtige Antwort trifft das gegnerische Schiff, falsche das eigene. Welches Schiff geht zuerst unter? Mathe, Deutsch, Sachunterricht/Bio &amp; Erdkunde, Englisch, Allgemeinwissen und Medien, Kl. 1/2 bis 7–9, Klasse gegen Piraten oder Team gegen Team.</p><div class="k-tags"><span>Spiel</span><span>Deutsch</span><span>Mathe</span><span>Kl. 1–9</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelK12b.lesemaler.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3f6ff,#a9d6f0);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🖍️ Lesen & malen</div></div>
            <div class="k-text"><h2>Lesemaler</h2><p>Sätze lesen und das Bild passend anmalen – leicht oder mit auf, unter, links, rechts. Mit Prüfen.</p><div class="k-tags"><span>Deutsch</span><span>Lesen</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelK12b.wortwerkstatt.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fde9d9,#f6c7a3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)"><span style="color:#d1342b">M</span>aus → <span style="color:#d1342b">H</span>aus</div></div>
            <div class="k-text"><h2>Wort-Werkstatt</h2><p>Zauberwörter (ein Buchstabe – neues Wort), Wörter-Puzzle mit Bild, Quatschwörter lesen (Klasse gegen Ella) und Echt oder Quatsch?</p><div class="k-tags"><span>Deutsch</span><span>LRS</span><span>Kl. 1/2</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelRS.detektiv.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e3eefb,#b9d0ef);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">🔍 Hun<span style="color:#d1342b">d</span></div></div>
            <div class="k-text"><h2>Rechtschreib-Detektiv</h2><p>Verlängern, Ableiten, kurz oder lang, Groß oder klein – antippen und prüfen.</p><div class="k-tags"><span>Deutsch</span><span>LRS</span><span>Kl. 2–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelRS.satzzeichen.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#fde9d9,#f6c7a3);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">. ? ! „ “</div></div>
            <div class="k-text"><h2>Satzzeichen</h2><p>Punkt, Frage, Ausruf · wörtliche Rede · Komma bei Aufzählungen.</p><div class="k-tags"><span>Deutsch</span><span>Kl. 2–7</span></div></div>
        </button>
<?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?>
        <button class="kachel" type="button" onclick="tafelRS.woerterbuch.oeffnen()">
            <div class="k-buehne" style="background:linear-gradient(135deg,#e6f2e1,#bfdcb2);display:flex;align-items:center;justify-content:center;"><div style="background:#fff;color:#2f4a1f;border-radius:18px;padding:10px 18px;font:900 30px Nunito,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.15)">A → Z</div></div>
            <div class="k-text"><h2>Wörterbuch-Training</h2><p>ABC ordnen, Leitwörter, Grundform finden.</p><div class="k-tags"><span>Deutsch</span><span>Kl. 2–7</span></div></div>
        </button>
<?php endif; ?>
    </div>
</div>

<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?>
<div id="leiseWahl" class="lw-wahl" onclick="if (event.target === this) leiseWahl(false)">
    <div class="lw-wahl-box">
        <div class="lw-wahl-kopf"><div><h2>🌳 Leise-Wald</h2><small>Welche Art passt gerade?</small></div><button type="button" onclick="leiseWahl(false)" title="Schließen">✕</button></div>
        <div class="lw-arten">
<?php foreach ([
    ["ende", "a-ende", "🎁", '<small style="left:16px;bottom:10px">🌲</small><small style="right:18px;bottom:14px">🌳</small><small style="right:40px;top:14px">🦊</small>', "Arbeitsphase", "Überraschung am Ende", "Ein Baum wächst ganz langsam, solange es leise ist – keine Uhr. Am Ende die Überraschung – Tiere, Konfetti, Luftballons oder Pokal (oben wählbar)."],
    ["melden", "a-melden", "🦉", '<small style="right:22px;top:18px;font-size:18px;background:white;border-radius:12px;padding:2px 8px;font-weight:900;color:#c0392b">Pssst!</small>', "Arbeitsphase", "Pssst-Eule", "Eine Eule schläft in der Abenddämmerung, der Mond geht langsam auf. Wird es laut, wacht sie auf und sagt „Pssst!“."],
    ["sterne", "a-sterne", "🫙", '<small style="left:22px;top:16px">⭐</small><small style="right:26px;top:30px;font-size:18px">✨</small><small style="left:44px;bottom:16px;font-size:18px">⭐</small>', "Arbeitsphase", "Stille-Sterne", "Jede leise Minute kommt heimlich ein Stern ins Glas unter dem karierten Tuch. Erst am Ende wird aufgedeckt."],
    ["zuschauen", "a-live", "🦊", '<small style="left:22px;bottom:14px">🐰</small><small style="right:24px;bottom:12px">🦔</small><small style="right:30px;top:12px">🦉</small>', "kurze Ruhephase", "Tiere kommen live", "Je leiser, desto mehr Tiere kommen in den Wald – bei Lärm laufen sie weg. Zum Zuschauen."],
    ["ende|quatsch", "a-quatsch", "🍭", '<small style="left:16px;bottom:10px">🍄</small><small style="right:18px;bottom:14px">🥒</small><small style="right:40px;top:14px">🍞</small>', "Arbeitsphase", "Quatsch-Überraschung", "Zum Arbeiten: Der Quatsch-Wald bleibt ruhig und verschwommen, nur ein Baum wächst. Erst am Ende kommen die Quatsch-Wesen – und ein Belohnungstier."],
    ["zuschauen|quatsch", "a-quatsch", "🤪", '<small style="left:22px;bottom:14px">🍩</small><small style="right:24px;bottom:12px">🍌</small><small style="right:30px;top:12px">☁️</small>', "kurze Ruhephase", "Quatsch-Wald live", "Je leiser, desto mehr Quatsch-Wesen kommen in den knallbunten Wald. Zum Zuschauen."],
] as [$m, $klasse, $haupt, $deko, $wann, $titel, $text]): [$m, $welt] = array_pad(explode("|", $m), 2, "wald"); ?>
            <button class="lw-art <?= $klasse ?>" type="button" onclick="leiseWahl(false); leiseStarten('<?= $m ?>', '<?= $welt ?>')">
                <div class="szene"><?= $haupt ?><?= $deko ?></div>
                <div class="inhalt"><span class="wann"><?= htmlspecialchars($wann) ?></span><h3><?= htmlspecialchars($titel) ?></h3><p><?= htmlspecialchars($text) ?></p><span class="los">Starten ▶</span></div>
            </button>
<?php endforeach; ?>
        </div>
        <div class="lw-teil">Neue Welten</div>
        <div class="lw-arten">
<?php foreach ([
    ["riff", "a-riff", "🐠", '<small style="left:18px;bottom:12px">🪸</small><small style="right:22px;top:16px">🪼</small><small style="right:30px;bottom:14px">🐢</small>', "Ruhepause", "Korallenriff", "Je leiser, desto mehr Meerestiere kommen ins Riff. Bei Lärm verstecken sich alle zwischen den Korallen."],
    ["winter", "a-winter", "⛄", '<small style="left:18px;bottom:12px">🦌</small><small style="right:22px;bottom:14px">🦊</small><small style="left:30px;top:14px">❄️</small>', "Ruhepause", "Winterwald", "Es schneit, Waldtiere kommen – und Stück für Stück baut sich ein Schneemann."],
    ["nacht", "a-nacht", "🌌", '<small style="left:18px;top:14px">✨</small><small style="right:22px;top:20px">⭐</small><small style="right:34px;bottom:14px">🌙</small>', "Ruhepause", "Nachthimmel", "Sterne gehen an und werden zu Sternbildern. Bei Lärm ziehen Wolken auf. Am Ende: Sternschnuppen."],
    ["raupe", "a-raupe", "🐛", '<small style="left:18px;bottom:12px">🌷</small><small style="right:22px;top:16px">🦋</small><small style="right:30px;bottom:14px">🌻</small>', "Ruhepause", "Raupe wird Schmetterling", "Die Raupe frisst, verpuppt sich und schlüpft – nur, solange es leise ist."],
    ["baum", "a-baum", "🎄", '<small style="left:18px;bottom:12px">🎁</small><small style="right:22px;top:16px">⭐</small><small style="right:30px;bottom:14px">🕯️</small>', "Arbeitsphase", "Weihnachtsbaum schmücken", "Bei Ruhe kommt nach und nach Schmuck an den Baum, bei Lärm flackern die Lichter. Am Ende der Stern."],
    ["ballon", "a-ballon", "🎈", '<small style="left:18px;top:16px">☁️</small><small style="right:22px;top:24px">☁️</small><small style="right:34px;bottom:12px">🌳</small>', "Arbeitsphase", "Ballonfahrt", "Bei Ruhe steigt der Ballon, bei Lärm sinkt er. Schafft ihr es bis auf die große Wolke?"],
    ["burg", "a-burg", "🏰", '<small style="left:18px;bottom:12px">🧱</small><small style="right:22px;top:16px">🚩</small>', "Arbeitsphase", "Burg bauen", "Stein für Stein entsteht eine Burg – am Ende wird die Fahne gehisst."],
] as [$w, $klasse, $haupt, $deko, $wann, $titel, $text]): ?>
            <button class="lw-art <?= $klasse ?>" type="button" onclick="leiseWahl(false); window.leiseWelten && leiseWelten.starten('<?= $w ?>')">
                <div class="szene"><?= $haupt ?><?= $deko ?></div>
                <div class="inhalt"><span class="wann"><?= htmlspecialchars($wann) ?></span><h3><?= htmlspecialchars($titel) ?></h3><p><?= htmlspecialchars($text) ?></p><span class="los">Starten ▶</span></div>
            </button>
<?php endforeach; ?>
        </div>
        <div class="lw-teil">Sammeln &amp; Lautstärke-Ampel</div>
        <div class="lw-arten">
<?php foreach ([
    ["drachen", "a-drache", "🥚", '<small style="left:18px;top:14px">🐉</small><small style="right:22px;bottom:12px">🐲</small><small style="right:34px;top:16px">✨</small>', "Sammeln", "Drachen-Eier", "Bei Stille bekommt das Ei Risse und ein Drache schlüpft – dann kommt das nächste Ei. Bei Lärm zittert es und braucht länger."],
    ["pinguine", "a-pinguin", "🐧", '<small style="left:18px;top:14px">❄️</small><small style="right:22px;top:20px">✨</small><small style="right:30px;bottom:14px">🧊</small>', "Sammeln", "Pinguin-Rutsche", "Bei Stille watschelt ein Pinguin den Eisberg hoch und rutscht zu den anderen. Bei Lärm rutscht er zurück."],
    ["garten", "a-blumen", "🌷", '<small style="left:18px;bottom:12px">🌼</small><small style="right:22px;top:16px">🐝</small><small style="right:30px;bottom:14px">🌸</small>', "Sammeln", "Blumengarten", "Bei Stille wächst eine Blume nach der anderen und blüht auf. Bei Lärm kommt Wind und sie geht wieder zurück."],
    ["ampel", "a-ampel", "🚦", '', "alle Klassen", "Lautstärke-Ampel", "Große Ampel mit Leuchten: grün = schön leise, gelb = etwas leiser, rot = zu laut. Passt auch für die Großen."],
] as [$k, $klasse, $haupt, $deko, $wann, $titel, $text]): ?>
            <button class="lw-art <?= $klasse ?>" type="button" onclick="leiseWahl(false); window.leiseWelten && leiseWelten.starten('<?= $k ?>')">
                <div class="szene"><?= $haupt ?><?= $deko ?></div>
                <div class="inhalt"><span class="wann"><?= htmlspecialchars($wann) ?></span><h3><?= htmlspecialchars($titel) ?></h3><p><?= htmlspecialchars($text) ?></p><span class="los">Starten ▶</span></div>
            </button>
<?php endforeach; ?>
        </div>
    </div>
</div>
<?php endif; ?>
<div id="morgen">
    <div class="mg-leiste">
        <button class="tb-k rund" onclick="tafelMorgen.schliessen()" title="Zurück zur Übersicht"><i class="fa-solid fa-arrow-left"></i></button>
        <span class="mg-titel">Guten Morgen!</span>
        <span class="tb-luft"></span>
        <?php if (defined("LT_TAFEL_APP")): ?><button class="tb-k" id="mgInstall" onclick="tafelMorgen.installieren()" title="Als App auf dieser Tafel installieren" hidden>📲 Als App installieren</button><?php endif; ?>
        <button class="tb-k" onclick="tafelMorgen.bearbeiten()" title="Klasse, Stundenplan, Material, Hinweise"><i class="fa-solid fa-pen"></i> Bearbeiten</button>
        <button class="tb-k rund" onclick="vollbild()" title="Vollbild"><i class="fa-solid fa-expand"></i></button>
    </div>
    <div id="mgInhalt"></div>
    <div class="mg-ecke" title="Vollbild beenden oder bearbeiten"><button onclick="tafelMorgen.bearbeiten()" title="Bearbeiten">✏️</button><button onclick="vollbild()" title="Vollbild beenden">⤢</button></div>
    <div id="mgEditor"></div>
</div>

<div id="tafel">
    <div class="tb-leiste">
        <button class="tb-k rund" onclick="kursSchliessen()" title="Zurück zur Übersicht"><i class="fa-solid fa-arrow-left"></i></button>
        <span class="titel">Buchstabenkurs</span>
        <button class="tb-k rund" onclick="buchstabeSchritt(-1)" title="voriger Buchstabe"><i class="fa-solid fa-chevron-left"></i></button>
        <button class="tb-buchstabe" id="kBuchstabe" onclick="einstellungen()" title="Buchstabe wählen"></button>
        <button class="tb-k rund" onclick="buchstabeSchritt(1)" title="nächster gelernter Buchstabe"><i class="fa-solid fa-chevron-right"></i></button>
        <button class="tb-k" id="kAnsicht" onclick="einstellungen()"></button>
        <span class="tb-luft"></span>
        <button class="tb-k" onclick="vormachen()" title="Schreibweg der Vorlage zeigen"><i class="fa-solid fa-play"></i> Schreibweg</button>
        <button class="tb-k rund" onclick="neuMischen()" title="andere Wörter / neu mischen"><i class="fa-solid fa-shuffle"></i></button>
        <button class="tb-k rund" onclick="einstellungen()" title="Einstellungen"><i class="fa-solid fa-sliders"></i></button>
        <button class="tb-k rund" onclick="vollbild()" title="Vollbild"><i class="fa-solid fa-expand"></i></button>
    </div>
    <div id="buehne">
        <div id="blatt"><div id="zeilen"></div></div>
        <canvas id="malen"></canvas>
        <div class="tb-palette">
            <button class="tb-farbe an" style="background:#1d5fbf" data-farbe="#1d5fbf" title="Blau"></button>
            <button class="tb-farbe" style="background:#d1342b" data-farbe="#d1342b" title="Rot"></button>
            <button class="tb-farbe" style="background:#1f8a4c" data-farbe="#1f8a4c" title="Grün"></button>
            <button class="tb-farbe" style="background:#d9a23f" data-farbe="#d9a23f" title="Orange"></button>
            <button class="tb-farbe" style="background:#222" data-farbe="#222222" title="Schwarz"></button>
            <span class="tb-trenn"></span>
            <button class="tb-k" id="kDicke" onclick="dickeWechseln()" title="Stiftdicke"><i class="fa-solid fa-pen"></i> dick</button>
            <button class="tb-k rund" id="kRadierer" onclick="radierer()" title="Radierer"><i class="fa-solid fa-eraser"></i></button>
            <button class="tb-k rund" id="kHand" onclick="stiftAus()" title="Stift aus – Vorlagen antippen"><i class="fa-solid fa-hand-pointer"></i></button>
            <button class="tb-k rund" onclick="rueckgaengig()" title="Rückgängig"><i class="fa-solid fa-rotate-left"></i></button>
            <button class="tb-k" onclick="wischen()" title="Alles wegwischen"><i class="fa-solid fa-broom"></i> Wischen</button>
        </div>
        <div id="einstellungen">
            <button class="tb-k zu" style="background:var(--nacht)" onclick="einstellungen(false)"><i class="fa-solid fa-check"></i> Fertig</button>
            <h3>Schrift</h3>
            <div class="wahl" data-wahl="schrift"><button data-wert="druck">Druckschrift</button><button data-wert="grund">Grundschrift</button></div>
            <h3>Was soll an die Tafel?</h3>
            <div class="wahl" data-wahl="ansicht"><button data-wert="buchstabe">Neuer Buchstabe</button><button data-wert="wiederholung">Alle gelernten Buchstaben</button><button data-wert="woerter">Wörter</button><button data-wert="leer">Leere Lineatur</button></div>
            <h3>Buchstabe der Stunde</h3>
            <div class="wahl buchst" id="wahlAktuell"></div>
            <h3>Schon gelernt <span style="text-transform:none;letter-spacing:0">(antippen = an/aus · für Wiederholung und Wörter)</span></h3>
            <div class="wahl buchst gelernt" id="wahlGelernt"></div>
            <div class="wahl" style="margin-top:8px"><button onclick="gelerntBisAktuell()">bis zum Buchstaben der Stunde</button><button onclick="gelerntAlle(true)">alle</button><button onclick="gelerntAlle(false)">keine</button></div>
            <h3>Zeilen <span style="text-transform:none;letter-spacing:0">(bei Wiederholung, Wörtern und leerer Lineatur – „Neuer Buchstabe“ hat immer: groß nachspuren · groß allein · klein nachspuren · klein allein)</span></h3>
            <div class="wahl" data-wahl="zeilen"><button data-wert="2">2 – ganz groß</button><button data-wert="3">3</button><button data-wert="4">4</button><button data-wert="5">5</button></div>
            <h3>Nachspuren</h3>
            <div class="wahl" data-wahl="spur"><button data-wert="punkte">gepunktet</button><button data-wert="grau">hellgrau</button></div>
            <div class="wahl" data-wahl="start" style="margin-top:8px"><button data-wert="ja">Startpunkte und Reihenfolge zeigen</button><button data-wert="nein">ohne Startpunkte</button></div>
            <h3>Hintergrund</h3>
            <div class="wahl" data-wahl="hg"><button data-wert="weiss">weiß</button><button data-wert="gruen">Kreidetafel grün</button></div>
            <p class="hilfe"><i class="fa-solid fa-circle-info"></i> Mit dem Tafelstift direkt auf die Lineatur schreiben. „Schreibweg“ zeigt Strich für Strich, wie der Buchstabe geschrieben wird – bei ausgeschaltetem Stift (<i class="fa-solid fa-hand-pointer"></i>) auch durch Antippen der Vorlage.</p>
        </div>
    </div>
</div>

<script>
window.TAFEL_DATEN = <?= json_encode($tbDaten, $JSON) ?>;
window.TAFEL_CSRF = <?= json_encode($_SESSION["tafel_csrf"]) ?>;
window.TAFEL_SERVERZEIT = <?= round(microtime(true) * 1000) ?>; window.TAFEL_GELADEN = Date.now();
window.TB_ERLAUBT = <?= json_encode(["buchstabenkurs" => (!$TAFEL_APP || $TB_B === "buchstabenkurs") && (!$LT_GAST || lt_gastDarf($LT_GAST, "buchstabenkurs")), "morgen" => !$LT_GAST || lt_gastDarf($LT_GAST, "morgen")]) ?>;
window.TAFEL_APP = <?= $TAFEL_APP ? json_encode(["klasse" => (string)LT_TAFEL_APP, "baustein" => $TB_B]) : "null" ?>;
<?php if ($TAFEL_APP): ?>try { <?php if (defined("LT_TAFEL_GAST") && is_string($_COOKIE["lt_tafel_gast"] ?? null)): ?>localStorage.setItem("lt_code_gast", <?= json_encode($_COOKIE["lt_tafel_gast"]) ?>);<?php endif; ?><?php if (is_string($_COOKIE["lt_tafel"] ?? null) && lt_tafelZugang()): ?>localStorage.setItem("lt_code_tafel", <?= json_encode($_COOKIE["lt_tafel"]) ?>);<?php endif; ?> sessionStorage.removeItem("lt_auto"); } catch (x) {}
<?php endif; ?>
<?php if ($TB_B): ?>
document.addEventListener("DOMContentLoaded", () => {
    // nur die Kachel dieses Tafelbilds
    const erkennung = <?= json_encode(LT_BAUSTEINE[$TB_B][3]) ?>;
    document.querySelectorAll("#uebersicht .kachel").forEach(k => { if (!(k.getAttribute("onclick") || "").includes(erkennung)) k.classList.add("tb-fremd"); });
    const ban = document.querySelector("#uebersicht .tb-banner"); if (ban) ban.innerHTML = `<h1>${<?= json_encode($TB_NAME) ?>}</h1><p>Zum Öffnen unten antippen.</p>`;
    // Installieren-Knopf, solange es noch keine App ist
    const app = window.matchMedia("(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)").matches || navigator.standalone;
    if (!app && window.tafelMorgen && tafelMorgen.installieren) { const k = document.createElement("button"); k.className = "tb-app-inst"; k.textContent = "📲 Installieren"; k.title = "Dieses Tafelbild als App auf der Tafel installieren"; k.onclick = () => tafelMorgen.installieren(); document.body.appendChild(k); window.addEventListener("appinstalled", () => k.remove()); }
    // Bildschirm wach halten
    const wach = () => { try { if (navigator.wakeLock && document.visibilityState === "visible") navigator.wakeLock.request("screen").catch(() => {}); } catch (x) {} };
    wach(); document.addEventListener("visibilitychange", wach);
});
<?php endif; ?>
window.TAFEL_LINKS_ERLAUBT = <?= json_encode(!$TAFEL_APP && !empty($_SESSION["leuchtturm_eingeloggt"])) ?>;
</script>
<script src="tafel-impulse.js?v=<?= @filemtime(__DIR__ . "/tafel-impulse.js") ?>"></script>
<script src="tafel-morgen.js?v=<?= @filemtime(__DIR__ . "/tafel-morgen.js") ?>"></script>
<script src="bilder.js?v=<?= @filemtime(__DIR__ . "/bilder.js") ?: 1 ?>"></script>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "boot")): ?><script src="lernangebot-woerter.js?v=<?= @filemtime(__DIR__ . "/lernangebot-woerter.js") ?: 1 ?>"></script><script src="tafel-boot.js?v=<?= @filemtime(__DIR__ . "/tafel-boot.js") ?: 1 ?>"></script><?php endif; ?>
<script src="lernangebot-tafel.js?v=<?= @filemtime(__DIR__ . "/lernangebot-tafel.js") ?: 1 ?>"></script>
<?php if (!$LT_GAST): ?><script src="tafel-werkstatt.js?v=<?= @filemtime(__DIR__ . "/tafel-werkstatt.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe") || lt_gastDarf($LT_GAST, "wortarten")): ?><script src="tafel-erklaer.js?v=<?= @filemtime(__DIR__ . "/tafel-erklaer.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")): ?><script src="tafel-mathe.js?v=<?= @filemtime(__DIR__ . "/tafel-mathe.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?><script src="tafel-deutsch.js?v=<?= @filemtime(__DIR__ . "/tafel-deutsch.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "tb-ballons")): ?><script src="tafel-ballons.js?v=<?= @filemtime(__DIR__ . "/tafel-ballons.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")): ?><script src="tafel-piraten.js?v=<?= @filemtime(__DIR__ . "/tafel-piraten.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?><script src="tafel-lesespiele.js?v=<?= @filemtime(__DIR__ . "/tafel-lesespiele.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten") || lt_gastDarf($LT_GAST, "mathe")): ?><script src="tafel-klasse12b.js?v=<?= @filemtime(__DIR__ . "/tafel-klasse12b.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten") || lt_gastDarf($LT_GAST, "mathe")): ?><script src="tafel-klasse12.js?v=<?= @filemtime(__DIR__ . "/tafel-klasse12.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")): ?><script src="tafel-mathe-sek.js?v=<?= @filemtime(__DIR__ . "/tafel-mathe-sek.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "mathe")): ?><script src="tafel-mathe-gs.js?v=<?= @filemtime(__DIR__ . "/tafel-mathe-gs.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wortarten")): ?><script src="tafel-rechtschreibung.js?v=<?= @filemtime(__DIR__ . "/tafel-rechtschreibung.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?><script src="tafel-pausen.js?v=<?= @filemtime(__DIR__ . "/tafel-pausen.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?><script src="tafel-ruhig.js?v=<?= @filemtime(__DIR__ . "/tafel-ruhig.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?><script src="tafel-leise-welten.js?v=<?= @filemtime(__DIR__ . "/tafel-leise-welten.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "leise")): ?><script src="tafel-leise.js?v=<?= @filemtime(__DIR__ . "/tafel-leise.js") ?: 1 ?>"></script><?php endif; ?>
<?php if ((!$LT_GAST || lt_gastDarf($LT_GAST, "gluecksrad"))): ?><script src="tafel-gluecksrad.js?v=<?= @filemtime(__DIR__ . "/tafel-gluecksrad.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "taschenlampe")): ?><script src="tafel-taschenlampe.js?v=<?= @filemtime(__DIR__ . "/tafel-taschenlampe.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "tb-schuettelbox")): ?><script src="tafel-schuettelbox.js?v=<?= @filemtime(__DIR__ . "/tafel-schuettelbox.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "wimmelbild")): ?><script src="tafel-wimmelbild.js?v=<?= @filemtime(__DIR__ . "/tafel-wimmelbild.js") ?: 1 ?>"></script><?php endif; ?>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "brueche")): ?><script src="tafel-brueche.js?v=<?= @filemtime(__DIR__ . "/tafel-brueche.js") ?: 1 ?>"></script><?php endif; ?>
<script>
// Wer spielt gegen wen? (Blitzrechnen/Üben) – Eule Ella für die Kleinen, Teams oder Lehrkraft für die Großen
window.TB_GEGNER = { ella: ["Klasse", "🦉 Ella", "Klasse gegen Ella"], teams: ["Team A", "Team B", "Team A gegen Team B"], lehrkraft: ["Klasse", "Lehrkraft", "Klasse gegen Lehrkraft"] };
window.tbGegner = function(neu){ try { if (neu) localStorage.setItem("tb_gegner", neu); return window.TB_GEGNER[localStorage.getItem("tb_gegner")] ? localStorage.getItem("tb_gegner") : "ella"; } catch (x) { return "ella"; } };
window.tbSeiten = function(){ return window.TB_GEGNER[window.tbGegner()]; };
</script>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "einmaleins")): ?><script src="tafel-einmaleins.js?v=<?= @filemtime(__DIR__ . "/tafel-einmaleins.js") ?: 1 ?>"></script><script src="tafel-1x1.js?v=<?= @filemtime(__DIR__ . "/tafel-1x1.js") ?: 1 ?>"></script><?php endif; ?>
<script>
// Leise-Wald direkt aus den Tafelbildern (auch über tafelbilder.php#leise-ende usw.)
function leiseStarten(modus, welt){ if (window.lernTafel) window.lernTafel.starten("leise", Object.assign({ modus, welt: welt || "wald" }, welt === "quatsch" && modus === "ende" ? { ueberraschung: "tiere" } : {})); }
function leiseWahl(an){ const w = document.getElementById("leiseWahl"); if (w) w.classList.toggle("an", an); }
document.addEventListener("DOMContentLoaded", () => { const m = /^#leise-(ende|melden|sterne|zuschauen)(-quatsch)?$/.exec(location.hash); if (m) leiseStarten(m[1], m[2] ? "quatsch" : "wald"); else if (location.hash === "#leise") leiseWahl(true); });
</script>
<script>
"use strict";
/* ---------- Buchstaben als Schreibwege ----------
   Einheit: 1 = Höhe eines Bandes der Lineatur.
   y: 0 = Oberlinie, 1 = Mittellinie, 2 = Grundlinie, 3 = Unterlinie.
   Jede Zeichenkette ist ein Strich in Schreibrichtung; Reihenfolge = Schreibreihenfolge.
   „.“ am Anfang = Punkt (i-Punkt, Umlaut-Punkte). */
const KREIS = (cx, cy, rx, ry) => `M${cx + rx},${cy} A${rx},${ry} 0 0 0 ${cx - rx},${cy} A${rx},${ry} 0 0 0 ${cx + rx},${cy}`;  // gegen den Uhrzeigersinn, Start rechts
const OVAL_OBEN = (cx, cy, rx, ry) => `M${cx},${cy - ry} A${rx},${ry} 0 0 0 ${cx},${cy + ry} A${rx},${ry} 0 0 0 ${cx},${cy - ry}`;
const BAUCH_R = (x, cy, rx, ry) => `M${x},${cy} A${rx},${ry} 0 0 1 ${x + 2 * rx},${cy} A${rx},${ry} 0 0 1 ${x},${cy}`;   // im Uhrzeigersinn (b, p)
const PUNKT = (x, y) => `.${x},${y}`;
const DRUCK = {
    a: { w: 1.0, s: [KREIS(0.5, 1.5, 0.45, 0.5), "M0.95,1 L0.95,2"] },
    b: { w: 1.0, s: ["M0.05,0 L0.05,2", BAUCH_R(0.05, 1.5, 0.45, 0.5)] },
    c: { w: 0.9, s: ["M0.85,1.17 A0.45,0.5 0 1 0 0.85,1.83"] },
    d: { w: 1.0, s: [KREIS(0.5, 1.5, 0.45, 0.5), "M0.95,0 L0.95,2"] },
    e: { w: 0.95, s: ["M0.06,1.5 L0.94,1.5 A0.45,0.5 0 1 0 0.83,1.84"] },
    f: { w: 0.8, s: ["M0.78,0.18 C0.66,-0.04 0.3,-0.06 0.3,0.38 L0.3,2", "M0.02,1 L0.68,1"] },
    g: { w: 1.0, s: [KREIS(0.5, 1.5, 0.45, 0.5), "M0.95,1 L0.95,2.55 Q0.95,3 0.5,3 Q0.2,3 0.08,2.82"] },
    h: { w: 1.0, s: ["M0.05,0 L0.05,2", "M0.05,1.45 Q0.05,1 0.5,1 Q0.95,1 0.95,1.45 L0.95,2"] },
    i: { w: 0.25, s: ["M0.12,1 L0.12,2", PUNKT(0.12, 0.5)] },
    j: { w: 0.7, s: ["M0.55,1 L0.55,2.6 Q0.55,3 0.25,3 Q0.1,3 0.02,2.88", PUNKT(0.55, 0.5)] },
    k: { w: 0.9, s: ["M0.05,0 L0.05,2", "M0.82,1 L0.05,1.6", "M0.32,1.38 L0.88,2"] },
    l: { w: 0.25, s: ["M0.12,0 L0.12,2"] },
    m: { w: 1.45, s: ["M0.05,1 L0.05,2", "M0.05,1.4 Q0.05,1 0.4,1 Q0.72,1 0.72,1.4 L0.72,2", "M0.72,1.4 Q0.72,1 1.07,1 Q1.4,1 1.4,1.4 L1.4,2"] },
    n: { w: 0.95, s: ["M0.05,1 L0.05,2", "M0.05,1.45 Q0.05,1 0.48,1 Q0.9,1 0.9,1.45 L0.9,2"] },
    o: { w: 1.0, s: [OVAL_OBEN(0.5, 1.5, 0.45, 0.5)] },
    p: { w: 1.0, s: ["M0.05,1 L0.05,3", BAUCH_R(0.05, 1.5, 0.45, 0.5)] },
    q: { w: 1.0, s: [KREIS(0.5, 1.5, 0.45, 0.5), "M0.95,1 L0.95,3"] },
    r: { w: 0.75, s: ["M0.05,1 L0.05,2", "M0.05,1.45 Q0.1,1 0.52,1 Q0.66,1 0.74,1.08"] },
    s: { w: 0.85, s: ["M0.8,1.15 Q0.66,1 0.44,1 Q0.1,1 0.1,1.25 Q0.1,1.46 0.44,1.5 Q0.82,1.55 0.82,1.76 Q0.82,2 0.42,2 Q0.15,2 0.04,1.84"] },
    t: { w: 0.75, s: ["M0.35,0.3 L0.35,2", "M0.04,1 L0.7,1"] },
    u: { w: 0.95, s: ["M0.05,1 L0.05,1.55 Q0.05,2 0.48,2 Q0.9,2 0.9,1.55", "M0.9,1 L0.9,2"] },
    v: { w: 1.0, s: ["M0.05,1 L0.5,2 L0.95,1"] },
    w: { w: 1.4, s: ["M0.05,1 L0.38,2 L0.7,1.1 L1.02,2 L1.35,1"] },
    x: { w: 0.9, s: ["M0.05,1 L0.85,2", "M0.85,1 L0.05,2"] },
    y: { w: 1.0, s: ["M0.05,1 L0.5,2", "M0.95,1 L0.25,3"] },
    z: { w: 0.9, s: ["M0.08,1 L0.84,1 L0.06,2 L0.88,2"] },
    "ß": { w: 1.0, s: ["M0.06,2 L0.06,0.5 Q0.06,0 0.45,0 Q0.84,0 0.84,0.45 Q0.84,0.86 0.42,0.98 Q0.96,1.08 0.96,1.5 Q0.96,2 0.48,2 L0.36,2"] },
    A: { w: 1.25, s: ["M0.05,2 L0.62,0 L1.2,2", "M0.3,1.25 L0.95,1.25"] },
    B: { w: 1.1, s: ["M0.1,0 L0.1,2", "M0.1,0 L0.55,0 Q0.95,0 0.95,0.5 Q0.95,1 0.55,1 L0.1,1", "M0.1,1 L0.6,1 Q1.05,1 1.05,1.5 Q1.05,2 0.6,2 L0.1,2"] },
    C: { w: 1.25, s: ["M1.18,0.4 A0.62,1 0 1 0 1.18,1.6"] },
    D: { w: 1.25, s: ["M0.1,0 L0.1,2", "M0.1,0 L0.45,0 Q1.18,0 1.18,1 Q1.18,2 0.45,2 L0.1,2"] },
    E: { w: 0.95, s: ["M0.1,0 L0.1,2", "M0.1,0 L0.9,0", "M0.1,1 L0.76,1", "M0.1,2 L0.9,2"] },
    F: { w: 0.9, s: ["M0.1,0 L0.1,2", "M0.1,0 L0.88,0", "M0.1,1 L0.74,1"] },
    G: { w: 1.3, s: ["M1.18,0.4 A0.62,1 0 1 0 1.24,1.45", "M0.78,1.1 L1.24,1.1 L1.24,2"] },
    H: { w: 1.2, s: ["M0.1,0 L0.1,2", "M1.1,0 L1.1,2", "M0.1,1 L1.1,1"] },
    I: { w: 0.3, s: ["M0.15,0 L0.15,2"] },
    J: { w: 0.95, s: ["M0.88,0 L0.88,1.48 Q0.88,2 0.46,2 Q0.12,2 0.04,1.64"] },
    K: { w: 1.1, s: ["M0.1,0 L0.1,2", "M1.0,0 L0.1,1.18", "M0.44,0.76 L1.06,2"] },
    L: { w: 0.9, s: ["M0.1,0 L0.1,2 L0.88,2"] },
    M: { w: 1.45, s: ["M0.1,2 L0.1,0 L0.72,1.25 L1.35,0 L1.35,2"] },
    N: { w: 1.2, s: ["M0.1,2 L0.1,0 L1.08,2 L1.08,0"] },
    O: { w: 1.35, s: [OVAL_OBEN(0.67, 1, 0.62, 1)] },
    P: { w: 1.05, s: ["M0.1,0 L0.1,2", "M0.1,0 L0.55,0 Q1.0,0 1.0,0.55 Q1.0,1.1 0.55,1.1 L0.1,1.1"] },
    Q: { w: 1.4, s: [OVAL_OBEN(0.67, 1, 0.62, 1), "M0.82,1.48 L1.34,2.12"] },
    R: { w: 1.1, s: ["M0.1,0 L0.1,2", "M0.1,0 L0.55,0 Q1.0,0 1.0,0.55 Q1.0,1.1 0.55,1.1 L0.1,1.1", "M0.5,1.1 L1.06,2"] },
    S: { w: 1.1, s: ["M1.0,0.3 Q0.86,0 0.55,0 Q0.12,0 0.12,0.48 Q0.12,0.9 0.6,1 Q1.08,1.1 1.08,1.52 Q1.08,2 0.55,2 Q0.2,2 0.04,1.7"] },
    T: { w: 1.2, s: ["M0.05,0 L1.15,0", "M0.6,0 L0.6,2"] },
    U: { w: 1.2, s: ["M0.1,0 L0.1,1.4 Q0.1,2 0.6,2 Q1.1,2 1.1,1.4 L1.1,0"] },
    V: { w: 1.25, s: ["M0.05,0 L0.62,2 L1.2,0"] },
    W: { w: 1.65, s: ["M0.05,0 L0.42,2 L0.82,0.15 L1.22,2 L1.6,0"] },
    X: { w: 1.15, s: ["M0.06,0 L1.08,2", "M1.08,0 L0.06,2"] },
    Y: { w: 1.2, s: ["M0.05,0 L0.6,1", "M1.15,0 L0.6,1 L0.6,2"] },
    Z: { w: 1.1, s: ["M0.1,0 L1.04,0 L0.06,2 L1.06,2"] },
};
// Umlaute
const umlaut = (b, y, x1, x2) => ({ w: DRUCK[b].w, s: DRUCK[b].s.concat([PUNKT(x1, y), PUNKT(x2, y)]) });
DRUCK["ä"] = umlaut("a", 0.55, 0.3, 0.7); DRUCK["ö"] = umlaut("o", 0.55, 0.3, 0.7); DRUCK["ü"] = umlaut("u", 0.55, 0.28, 0.68);
DRUCK["Ä"] = umlaut("A", -0.32, 0.4, 0.85); DRUCK["Ö"] = umlaut("O", -0.32, 0.45, 0.9); DRUCK["Ü"] = umlaut("U", -0.32, 0.4, 0.8);

/* Grundschrift: wie Druckschrift, aber die Kleinbuchstaben enden an der Grundlinie
   mit einem kleinen Bogen nach rechts (Anschwung zum nächsten Buchstaben). */
const BOGEN = x => `L${x},1.78 Q${x},2 ${x + 0.24},2`;
const GRUND = Object.assign({}, DRUCK, {
    a: { w: 1.2, s: [KREIS(0.5, 1.5, 0.45, 0.5), "M0.95,1 " + BOGEN(0.95)] },
    d: { w: 1.2, s: [KREIS(0.5, 1.5, 0.45, 0.5), "M0.95,0 " + BOGEN(0.95)] },
    h: { w: 1.2, s: ["M0.05,0 L0.05,2", "M0.05,1.45 Q0.05,1 0.5,1 Q0.95,1 0.95,1.45 " + BOGEN(0.95)] },
    i: { w: 0.42, s: ["M0.12,1 " + BOGEN(0.12), PUNKT(0.12, 0.5)] },
    k: { w: 1.0, s: ["M0.05,0 L0.05,2", "M0.82,1 L0.05,1.6", "M0.32,1.38 L0.7,1.86 Q0.8,2 0.98,1.97"] },
    l: { w: 0.42, s: ["M0.12,0 " + BOGEN(0.12)] },
    m: { w: 1.65, s: ["M0.05,1 L0.05,2", "M0.05,1.4 Q0.05,1 0.4,1 Q0.72,1 0.72,1.4 L0.72,2", "M0.72,1.4 Q0.72,1 1.07,1 Q1.4,1 1.4,1.4 " + BOGEN(1.4)] },
    n: { w: 1.15, s: ["M0.05,1 L0.05,2", "M0.05,1.45 Q0.05,1 0.48,1 Q0.9,1 0.9,1.45 " + BOGEN(0.9)] },
    t: { w: 0.85, s: ["M0.35,0.3 " + BOGEN(0.35), "M0.04,1 L0.7,1"] },
    u: { w: 1.15, s: ["M0.05,1 L0.05,1.55 Q0.05,2 0.48,2 Q0.9,2 0.9,1.55", "M0.9,1 " + BOGEN(0.9)] },
    q: { w: 1.1, s: [KREIS(0.5, 1.5, 0.45, 0.5), "M0.95,1 L0.95,2.8 Q0.95,3 1.1,2.9"] },
});
GRUND["ä"] = { w: GRUND.a.w, s: GRUND.a.s.concat([PUNKT(0.3, 0.55), PUNKT(0.7, 0.55)]) };
GRUND["ü"] = { w: GRUND.u.w, s: GRUND.u.s.concat([PUNKT(0.28, 0.55), PUNKT(0.68, 0.55)]) };

const ALLE = "abcdefghijklmnopqrstuvwxyzäöüß".split("");
const ABSTAND_WORT = 0.24;   // zwischen Buchstaben im Wort
const ABSTAND = 0.9;         // zwischen Einzelbuchstaben
const RAND_OBEN = 0.5, RAND_UNTEN = 0.25, ZEILE = RAND_OBEN + 3 + RAND_UNTEN;

/* Wörter für die ersten Klassen (Fibel-Wortschatz) */
const WOERTER = ("Mama Papa Oma Opa Mia Lea Leo Lisa Tim Tom Ina Uli Ole Emma Mila Lina Nele Toni Timo Udo Ella Lola Mimi Lama Limo Mole Mut Mal Maus Mais Mehl Milch Mond Mund Mus Mütze Möwe Melone Maler Mantel Mann " +
    "Ast Arm Ameise Apfel Auto Affe Esel Ente Ei Eis Eimer Eule Igel Insel Indianer Ofen Ohr Oma Uhr Ufer Ubu " +
    "Lama Laus Lampe Leiter Lied Limo Linie Los Löwe Lupe Lineal Rose Rosen Rasen Rad Rabe Rakete Regen Reis Ring Rock Ruder Raum Sofa Salami Salat Sand Saft Seil Seife Sonne Socke Sessel See Sofa Sieb " +
    "Tomate Tomaten Tal Tee Teller Tisch Tasse Tante Tor Turm Taxi Tür Nase Name Nadel Nest Note Nudel Nuss Nil Nina Dose Dach Dino Delfin Dorf Daumen Hose Haus Hase Hut Hund Hand Hemd Huhn Heft Honig Hexe " +
    "Ball Baum Banane Bus Bär Biene Boot Bett Brot Buch Kuh Kind Kino Katze Kamel Kerze Kiste Koffer Käse Kuchen Wal Wolke Wurm Wasser Wald Wind Wolf Wiese Fisch Fuchs Feder Fee Fahne Füße Fenster " +
    "Gabel Garten Gans Geld Giraffe Glas Gurke Junge Jacke Jo Pinsel Puppe Pirat Pilz Pony Palme Zelt Zug Zebra Zaun Zahn Zange Ziege Zitrone Vogel Vase Vater Säge Öl Ölkanne Möhre Mäuse Läuse " +
    "Esel Igel Rosa Toto Lotto Molli Susi Vincent Lisa Lilo Moni Rita Rudi Resi Nils Lars Malte Ole Tilo Lotte Lilli Anna Nino Alina Elisa Emil Lukas Ida Ute Otto").split(" ");

/* ---------- Einstellungen ---------- */
const STANDARD = { schrift: "druck", ansicht: "buchstabe", aktuell: "m", gelernt: ["m", "a", "l", "i", "o"], zeilen: "3", spur: "punkte", start: "ja", hg: "weiss" };
let E = Object.assign({}, STANDARD);
try { Object.assign(E, JSON.parse(localStorage.getItem("tb_buchstabenkurs") || "{}")); } catch (x) {}
function merken(){ try { localStorage.setItem("tb_buchstabenkurs", JSON.stringify(E)); } catch (x) {} }
let mischung = 0;

function glyphe(z){ const G = E.schrift === "grund" ? GRUND : DRUCK; return G[z] || null; }
const gross = z => z === "ß" ? null : z.toUpperCase();

/* ---------- Zeichnen der Lineatur und der Buchstaben ---------- */
const NS = "http://www.w3.org/2000/svg";
function farben(){
    return E.hg === "gruen"
        ? { linie: "rgba(255,255,255,.45)", grund: "rgba(255,255,255,.85)", oben: "rgba(255,255,255,0)", band: "rgba(255,255,255,.08)", unten: "rgba(255,255,255,0)", vorlage: "#ffffff", spur: "rgba(255,255,255,.6)", grau: "rgba(255,255,255,.22)", start: "#7ee2a8", nr: "#2f4a1f" }
        : { linie: "#a9bccd", grund: "#2f5d86", oben: "#f1f7fd", band: "#fff3c4", unten: "#eef6e8", vorlage: "#1e4f8c", spur: "#8ea3b8", grau: "#d6dee6", start: "#2e9e5b", nr: "#ffffff" };
}
function wegeVon(g){ return g.s; }
// Ein Buchstabe als <g> – art: "vorlage" | "spur"
function buchstabeSvg(z, x, art){
    const g = glyphe(z), F = farben();
    const gr = document.createElementNS(NS, "g");
    gr.setAttribute("transform", `translate(${x},${RAND_OBEN})`);
    if (art === "vorlage") { gr.classList.add("vorlage"); gr.dataset.z = z; }
    const breite = art === "vorlage" ? 0.13 : (E.spur === "grau" ? 0.13 : 0.075);
    const farbe = art === "vorlage" ? F.vorlage : (E.spur === "grau" ? F.grau : F.spur);
    g.s.forEach((d, i) => {
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", d[0] === "." ? `M${d.slice(1)} l0,0.001` : d);
        p.setAttribute("fill", "none"); p.setAttribute("stroke", farbe);
        p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round");
        p.setAttribute("stroke-width", d[0] === "." ? (art === "vorlage" ? 0.2 : 0.16) : breite);
        if (art === "spur" && E.spur === "punkte" && d[0] !== ".") p.setAttribute("stroke-dasharray", "0 0.17");
        gr.appendChild(p);
    });
    // Startpunkte mit Reihenfolge (nur an der Vorlage)
    if (art === "vorlage" && E.start === "ja") {
        g.s.forEach((d, i) => {
            if (d[0] === ".") return;
            const m = d.match(/M\s*(-?[\d.]+)[ ,](-?[\d.]+)/); if (!m) return;
            const c = document.createElementNS(NS, "circle");
            c.setAttribute("cx", m[1]); c.setAttribute("cy", m[2]); c.setAttribute("r", 0.15); c.setAttribute("fill", F.start);
            const t = document.createElementNS(NS, "text");
            t.setAttribute("x", m[1]); t.setAttribute("y", +m[2] + 0.075); t.setAttribute("text-anchor", "middle");
            t.setAttribute("font-size", 0.21); t.setAttribute("font-weight", 900); t.setAttribute("fill", F.nr); t.setAttribute("font-family", "Nunito, sans-serif");
            t.textContent = i + 1;
            gr.appendChild(c); gr.appendChild(t);
        });
    }
    return gr;
}
function wortBreite(w){ return [...w].reduce((s, z, i) => s + (glyphe(z) ? glyphe(z).w : 0.5) + (i ? ABSTAND_WORT : 0), 0); }
// Inhalt einer Zeile: Liste von { text, art, wort }
function zeileSvg(inhalt, breiteE){
    const F = farben();
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${breiteE} ${ZEILE}`);
    const lin = (y, dick, farbe) => { const l = document.createElementNS(NS, "line"); l.setAttribute("x1", 0); l.setAttribute("x2", breiteE); l.setAttribute("y1", y + RAND_OBEN); l.setAttribute("y2", y + RAND_OBEN); l.setAttribute("stroke", farbe); l.setAttribute("stroke-width", dick); svg.appendChild(l); };
    [[0, F.oben], [1, F.band], [2, F.unten]].forEach(([y, f]) => { const band = document.createElementNS(NS, "rect");
        band.setAttribute("x", 0); band.setAttribute("y", y + RAND_OBEN); band.setAttribute("width", breiteE); band.setAttribute("height", 1); band.setAttribute("fill", f); band.setAttribute("rx", 0);
        svg.appendChild(band); });
    lin(0, 0.03, F.linie); lin(1, 0.025, F.linie); lin(2, 0.055, F.grund); lin(3, 0.03, F.linie);
    let x = 0.5;
    inhalt.forEach(t => {
        [...t.text].forEach((z, i) => {
            if (!glyphe(z)) { x += 0.5; return; }
            svg.appendChild(buchstabeSvg(z, x, t.art));
            x += glyphe(z).w + (t.wort ? ABSTAND_WORT : 0);
        });
        x += t.wort ? ABSTAND * 1.4 - ABSTAND_WORT : ABSTAND;
    });
    return svg;
}
// Füllt eine Zeile bis etwa „anteil“ der Breite mit Kopien
function fuellen(text, art, breiteE, anteil, wort){
    const b = (wort ? wortBreite(text) : glyphe(text[0]) ? glyphe(text[0]).w : 1) + (wort ? ABSTAND * 1.4 : ABSTAND);
    const n = Math.max(1, Math.floor((breiteE * anteil - 0.5) / b));
    return Array.from({ length: n }, () => ({ text, art, wort }));
}
function mischen(a, s){ const r = a.slice(); let z = s * 9301 + 49297; for (let i = r.length - 1; i > 0; i--) { z = (z * 9301 + 49297) % 233280; const j = Math.floor(z / 233280 * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function passendeWoerter(muss){
    const ok = new Set(E.gelernt.concat(muss ? [muss] : []));
    const liste = [...new Set(WOERTER)].filter(w => [...w.toLowerCase()].every(z => ok.has(z)) && (!muss || w.toLowerCase().includes(muss)));
    return mischen(liste, mischung + 1);
}

function zeichnen(){
    const tafel = document.getElementById("tafel");
    tafel.classList.toggle("gruen", E.hg === "gruen");
    const box = document.getElementById("zeilen"), r = box.getBoundingClientRect();
    const z = E.aktuell, Z = gross(z);
    // Neuer Buchstabe: je Groß- und Kleinbuchstabe eine Zeile zum Nachspuren und eine leere Zeile zum allein Schreiben
    const n = E.ansicht === "buchstabe" ? (Z ? 4 : 2) : +E.zeilen;
    const MARKE = 76, platzH = r.height - 2 * 0.01 * window.innerHeight, platzB = r.width - 0.02 * window.innerWidth - MARKE;
    const bandPx = Math.min(platzH / (n * ZEILE) * 0.97, platzB / 12);
    const breiteE = platzB / bandPx;
    box.innerHTML = "";
    const zeilen = [], marken = [];
    const SPUR = ["✏️", "nach&shy;spuren", "spur"], ALLEIN = ["⭐", "allein", "allein"];
    if (E.ansicht === "buchstabe") {
        [Z, z].filter(Boolean).forEach(b => {
            zeilen.push([{ text: b, art: "vorlage" }, ...fuellen(b, "spur", breiteE, 0.6)]); marken.push(SPUR);
            zeilen.push([]); marken.push(ALLEIN);
        });
    } else if (E.ansicht === "wiederholung") {
        const pool = mischen(E.gelernt.flatMap(b => gross(b) ? [gross(b), b] : [b]), mischung + 3);
        let i = 0;
        for (let k = 0; k < n; k++) {
            const reihe = []; let b = 0.5;
            while (pool.length && b < breiteE - 1.6) { const t = pool[i++ % pool.length]; reihe.push({ text: t, art: "spur" }); b += glyphe(t).w + ABSTAND; }
            zeilen.push(reihe);
        }
    } else if (E.ansicht === "woerter") {
        const w = passendeWoerter(null);
        let i = 0;
        for (let k = 0; k < n; k++) {
            const reihe = []; let b = 0.5;
            while (w.length && i < w.length * 3) { const t = w[i % w.length]; const bb = wortBreite(t) + ABSTAND * 1.4; if (b + bb > breiteE * 0.9) break; reihe.push({ text: t, art: "spur", wort: true }); b += bb; i++; }
            if (!reihe.length && w.length) { reihe.push({ text: w[i++ % w.length], art: "spur", wort: true }); }
            zeilen.push(reihe);
        }
    }
    while (zeilen.length < n) zeilen.push([]);
    zeilen.slice(0, n).forEach((inh, k) => {
        const m = marken[k] || (E.ansicht === "leer" || !inh.length ? ALLEIN : SPUR);
        const reihe = document.createElement("div"); reihe.className = "tb-zeile";
        reihe.innerHTML = `<div class="tb-marke ${m[2]}"><span>${m[0]}</span>${m[1]}</div>`;
        const s = zeileSvg(inh, breiteE); s.style.height = (bandPx * ZEILE) + "px"; s.style.width = platzB + "px";
        reihe.appendChild(s); box.appendChild(reihe);
    });
    box.querySelectorAll(".vorlage").forEach(g => g.addEventListener("click", () => schreibweg(g)));
    kopfZeigen();
    malenGroesse();
}
function kopfZeigen(){
    document.getElementById("kBuchstabe").textContent = E.ansicht === "buchstabe" ? (gross(E.aktuell) ? gross(E.aktuell) + " " + E.aktuell : E.aktuell) : "Aa";
    document.getElementById("kAnsicht").innerHTML = { buchstabe: '<i class="fa-solid fa-a"></i> Neuer Buchstabe', wiederholung: '<i class="fa-solid fa-repeat"></i> Wiederholung', woerter: '<i class="fa-solid fa-font"></i> Wörter', leer: '<i class="fa-solid fa-grip-lines"></i> Leere Lineatur' }[E.ansicht] + " · " + (E.schrift === "grund" ? "Grundschrift" : "Druckschrift");
}

/* ---------- Schreibweg vormachen ---------- */
function schreibweg(g){
    const F = farben();
    const pfade = [...g.querySelectorAll("path")];
    let verz = 0;
    pfade.forEach(p => {
        const k = p.cloneNode(); k.setAttribute("stroke", "#e8590c"); k.setAttribute("stroke-width", p.getAttribute("stroke-width") * 1.15); k.removeAttribute("stroke-dasharray");
        g.appendChild(k);
        const punkt = /l0,0\.001$/.test(p.getAttribute("d"));
        const L = punkt ? 0.01 : k.getTotalLength();
        const dauer = punkt ? 250 : Math.max(500, L * 380);
        k.style.strokeDasharray = L + " " + (L + 1); k.style.strokeDashoffset = L; k.style.opacity = punkt ? 0 : 1;
        setTimeout(() => { k.style.transition = punkt ? "opacity .25s" : `stroke-dashoffset ${dauer}ms linear`; k.style.strokeDashoffset = 0; k.style.opacity = 1; }, verz + 30);
        verz += dauer + 250;
        setTimeout(() => k.remove(), verz + 1800);
    });
    return verz;
}
function vormachen(){
    const v = [...document.querySelectorAll("#zeilen .vorlage")];
    if (!v.length) { // ohne Vorlage: erste Spur-Buchstaben der ersten Zeile vormachen
        alert("Schreibweg gibt es bei „Neuer Buchstabe“ – dort wird die Vorlage vorne in der Zeile vorgemacht."); return;
    }
    let t = 0; v.forEach(g => { setTimeout(() => schreibweg(g), t); t += 2600; });
}

/* ---------- Mit dem Tafelstift schreiben ---------- */
const lein = document.getElementById("malen"), ctx = lein.getContext("2d");
let striche = [], aktiv = null, farbe = "#1d5fbf", dick = true, modus = "stift";
function malenGroesse(){
    const r = lein.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    lein.width = Math.round(r.width * d); lein.height = Math.round(r.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    alleMalen();
}
function strichMalen(s){
    const r = lein.getBoundingClientRect();
    ctx.globalCompositeOperation = s.radierer ? "destination-out" : "source-over";
    ctx.strokeStyle = s.farbe; ctx.lineWidth = s.breite * Math.min(r.width, r.height) / 1000; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    s.p.forEach(([x, y], i) => i ? ctx.lineTo(x * r.width, y * r.height) : ctx.moveTo(x * r.width, y * r.height));
    if (s.p.length === 1) ctx.lineTo(s.p[0][0] * r.width + .1, s.p[0][1] * r.height);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
}
function alleMalen(){ const r = lein.getBoundingClientRect(); ctx.clearRect(0, 0, r.width, r.height); striche.forEach(strichMalen); }
lein.addEventListener("pointerdown", ev => {
    if (modus === "aus") return;
    lein.setPointerCapture(ev.pointerId);
    const r = lein.getBoundingClientRect();
    aktiv = { farbe, breite: modus === "radierer" ? 40 : (dick ? 9 : 5), radierer: modus === "radierer", p: [[(ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height]] };
    striche.push(aktiv); strichMalen(aktiv);
});
lein.addEventListener("pointermove", ev => {
    if (!aktiv) return;
    const r = lein.getBoundingClientRect();
    const pts = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
    pts.forEach(e => aktiv.p.push([(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]));
    const s = aktiv, n = s.p.length;
    const teil = { ...s, p: s.p.slice(Math.max(0, n - pts.length - 1)) };
    strichMalen(teil);
});
const ende = () => { aktiv = null; };
lein.addEventListener("pointerup", ende); lein.addEventListener("pointercancel", ende); lein.addEventListener("pointerleave", ende);
function rueckgaengig(){ striche.pop(); alleMalen(); }
function wischen(){ striche = []; alleMalen(); }
function knoepfeModus(){
    document.getElementById("kRadierer").classList.toggle("an", modus === "radierer");
    document.getElementById("kHand").classList.toggle("an", modus === "aus");
    lein.classList.toggle("aus", modus === "aus");
    document.querySelectorAll(".tb-farbe").forEach(b => b.classList.toggle("an", modus === "stift" && b.dataset.farbe === farbe));
}
document.querySelectorAll(".tb-farbe").forEach(b => b.addEventListener("click", () => { farbe = b.dataset.farbe; modus = "stift"; knoepfeModus(); }));
function radierer(){ modus = modus === "radierer" ? "stift" : "radierer"; knoepfeModus(); }
function stiftAus(){ modus = modus === "aus" ? "stift" : "aus"; knoepfeModus(); }
function dickeWechseln(){ dick = !dick; document.getElementById("kDicke").innerHTML = `<i class="fa-solid fa-pen"></i> ${dick ? "dick" : "dünn"}`; }

/* ---------- Bedienung ---------- */
function einstellungen(an){
    const el = document.getElementById("einstellungen");
    el.classList.toggle("an", an === undefined ? !el.classList.contains("an") : an);
    if (el.classList.contains("an")) einstellungenZeigen();
}
function einstellungenZeigen(){
    document.querySelectorAll("[data-wahl]").forEach(w => w.querySelectorAll("button").forEach(b => b.classList.toggle("an", String(E[w.dataset.wahl]) === b.dataset.wert)));
    document.getElementById("wahlAktuell").innerHTML = ALLE.map(z => `<button data-z="${z}" class="${z === E.aktuell ? "an" : ""}">${gross(z) ? gross(z) + z : z}</button>`).join("");
    document.getElementById("wahlGelernt").innerHTML = ALLE.map(z => `<button data-z="${z}" class="${E.gelernt.includes(z) ? "an" : ""} ${z === E.aktuell ? "aktuell" : ""}">${z}</button>`).join("");
    document.querySelectorAll("#wahlAktuell button").forEach(b => b.addEventListener("click", () => { E.aktuell = b.dataset.z; E.ansicht = "buchstabe"; if (!E.gelernt.includes(E.aktuell)) E.gelernt.push(E.aktuell); geaendert(); }));
    document.querySelectorAll("#wahlGelernt button").forEach(b => b.addEventListener("click", () => { const z = b.dataset.z; E.gelernt = E.gelernt.includes(z) ? E.gelernt.filter(x => x !== z) : E.gelernt.concat(z); geaendert(); }));
}
document.querySelectorAll("[data-wahl]").forEach(w => w.addEventListener("click", ev => { const b = ev.target.closest("button[data-wert]"); if (!b) return; E[w.dataset.wahl] = b.dataset.wert; geaendert(); }));
function geaendert(){ merken(); einstellungenZeigen(); wischen(); zeichnen(); }
function gelerntBisAktuell(){ const i = ALLE.indexOf(E.aktuell); E.gelernt = [...new Set(E.gelernt.concat(ALLE.slice(0, i + 1)))]; geaendert(); }
function gelerntAlle(an){ E.gelernt = an ? ALLE.slice() : [E.aktuell]; geaendert(); }
// Pfeile: durch die gelernten Buchstaben blättern (Reihenfolge, in der sie gelernt wurden)
function buchstabeSchritt(d){
    const liste = E.gelernt.length ? E.gelernt : ALLE;
    let i = liste.indexOf(E.aktuell); i = (i + d + liste.length) % liste.length;
    E.aktuell = liste[i]; E.ansicht = "buchstabe"; merken(); wischen(); zeichnen();
}
function neuMischen(){ mischung++; wischen(); zeichnen(); }
// Im Vollbild: obere Leiste ausblenden (nur noch zwei dezente Knöpfe in der Ecke)
document.addEventListener("fullscreenchange", () => { const v = !!document.fullscreenElement; document.getElementById("morgen").classList.toggle("vollbild", v); document.getElementById("tafel").classList.toggle("vollbild", v); window.dispatchEvent(new Event("resize")); });
function vollbild(){ try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (x) {} }
// Aus „Guten Morgen!“: Buchstabe der Woche im Buchstabenkurs öffnen
function kursMitBuchstabe(b){
    if (window.TB_ERLAUBT && !TB_ERLAUBT.buchstabenkurs) return;
    if (ALLE.includes(b)) { E.aktuell = b; E.ansicht = "buchstabe"; if (!E.gelernt.includes(b)) E.gelernt.push(b); merken(); }
    tafelMorgen.schliessen(); kursOeffnen();
}
function kursOeffnen(){
    if (window.TB_ERLAUBT && !TB_ERLAUBT.buchstabenkurs) return; document.getElementById("tafel").classList.add("an"); document.getElementById("uebersicht").style.display = "none"; history.replaceState(null, "", "#buchstabenkurs"); requestAnimationFrame(zeichnen); }
function kursSchliessen(){ document.getElementById("tafel").classList.remove("an"); document.getElementById("uebersicht").style.display = ""; history.replaceState(null, "", location.pathname); }
window.addEventListener("resize", () => { if (document.getElementById("tafel").classList.contains("an")) zeichnen(); });
document.addEventListener("keydown", ev => {
    if (!document.getElementById("tafel").classList.contains("an")) return;
    if (ev.key === "ArrowRight") buchstabeSchritt(1); else if (ev.key === "ArrowLeft") buchstabeSchritt(-1);
    else if (ev.key === "Escape") einstellungen(false);
    else if ((ev.ctrlKey || ev.metaKey) && ev.key === "z") rueckgaengig();
});
knoepfeModus();
// Vorschau auf der Kachel
(function(){
    const s = zeileSvg([{ text: "A", art: "vorlage" }, { text: "a", art: "vorlage" }, { text: "a", art: "spur" }, { text: "a", art: "spur" }], 8.5);
    s.style.width = "100%"; s.style.height = "100%";
    s.querySelectorAll("circle, text").forEach(x => x.remove());
    const kb = document.getElementById("kachelBild"); if (kb) kb.appendChild(s);
})();
if (location.hash === "#buchstabenkurs") kursOeffnen();
if (location.hash === "#pause" && window.lernTafel) lernTafel.starten("pausevorbei");
if (location.hash === "#startklar" && window.tafelMorgen) tafelMorgen.startklar();
window.addEventListener("hashchange", () => { if (location.hash === "#buchstabenkurs") kursOeffnen(); });
</script>
<?php if (!$TAFEL_APP): ?>
<script>
/* Tafelbilder ordnen: jedes nur einmal, nach Bereich sortiert – Filter nach Klasse, Bereich und Suche */
(function(){
    const box = document.querySelector("#uebersicht .kacheln"); if (!box) return;
    const BEREICHE = [["start", "☀️ Tagesstart, Ruhe & Bewegung"], ["mathe", "➗ Mathe"], ["deutsch", "📖 Deutsch & Lesen"], ["spiel", "🎲 Spiele, Informatik & Technik"]];
    const gesehen = new Set(), karten = [];
    let gruppe = "";
    [...box.children].forEach(k => {
        if (k.classList.contains("tb-gruppe")){ gruppe = k.textContent; return; }
        if (!k.classList.contains("kachel")) return;
        const key = k.getAttribute("onclick") || k.querySelector("h2").textContent;
        if (gesehen.has(key)){ k.remove(); return; }
        gesehen.add(key);
        const tags = [...k.querySelectorAll(".k-tags span")].map(t => t.textContent).join(" ");
        const txt = (k.querySelector("h2").textContent + " " + (k.querySelector("p") || {}).textContent + " " + tags).toLowerCase();
        // Klassen aus „Kl. 1–4“, „Kl. 5/6“, „Kl. 1“, „alle Klassen“
        let kl = new Set();
        const m = tags.match(/Kl\.\s*(\d+)\s*(?:[–\-\/]\s*(\d+))?/);
        if (m){ const a = +m[1], b = +(m[2] || m[1]); for (let i = a; i <= b; i++) kl.add(i); } else [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(i => kl.add(i));
        let be = "spiel";
        if (/mathe/i.test(tags) || /Mathe/.test(gruppe) && !/Spiel/.test(tags)) be = "mathe";
        if (/Deutsch|Lesen|LRS|Tafelstift/.test(tags) && !/Spiel/.test(tags)) be = "deutsch";
        if (/Ruhe|Bewegung|Arbeitsphase|Stundenanfang|Tagesbeginn|Stundenbeginn|Pause|Mikrofon|Drankommen/.test(tags) || /Tagesstart|Ruhe/.test(gruppe)) be = "start";
        if (/Spiel/.test(tags)) be = "spiel";
        const minKl = Math.min(...kl);
        karten.push({ k, kl, be, txt, minKl });
    });
    // neu ordnen: Bereich, dann Klassenstufe
    box.classList.add("geordnet");
    const leer = document.createElement("div"); leer.className = "tb-leer"; leer.textContent = "Nichts gefunden – anderes Wort oder andere Klasse probieren.";
    const sek = {};
    BEREICHE.forEach(([id, name]) => { const h = document.createElement("div"); h.className = "tb-sek"; h.dataset.be = id; h.innerHTML = name + ' <small></small>'; sek[id] = h; box.appendChild(h);
        karten.filter(c => c.be === id).sort((a, b) => a.minKl - b.minKl).forEach(c => box.appendChild(c.k)); });
    box.appendChild(leer);
    const st = (() => { try { return JSON.parse(localStorage.getItem("tb_filter") || "{}"); } catch (x) { return {}; } })();
    st.kl = st.kl || ""; st.be = st.be || ""; st.kompakt = !!st.kompakt;
    const such = document.getElementById("tbSuche");
    function anwenden(){
        const q = (such.value || "").trim().toLowerCase(), kls = st.kl ? st.kl.split("").map(Number) : [];
        const klSet = st.kl === "79" ? [7, 8, 9] : kls;
        let n = 0; const proBe = {};
        karten.forEach(c => {
            const ok = (!st.be || c.be === st.be) && (!klSet.length || klSet.some(i => c.kl.has(i))) && (!q || q.split(/\s+/).every(w => c.txt.includes(w)));
            c.k.style.display = ok ? "" : "none"; if (ok){ n++; proBe[c.be] = (proBe[c.be] || 0) + 1; }
        });
        BEREICHE.forEach(([id]) => { sek[id].style.display = proBe[id] ? "" : "none"; sek[id].querySelector("small").textContent = proBe[id] ? proBe[id] : ""; });
        leer.style.display = n ? "none" : "";
        document.getElementById("tbAnzahl").textContent = `${n} Tafelbild${n === 1 ? "" : "er"}`;
        document.querySelectorAll("#tbKlasse [data-kl]").forEach(b => b.classList.toggle("an", b.dataset.kl === st.kl));
        document.querySelectorAll("#tbBereich [data-be]").forEach(b => b.classList.toggle("an", b.dataset.be === st.be));
        box.classList.toggle("kompakt", st.kompakt);
        document.getElementById("tbAnsicht").textContent = st.kompakt ? "▦ groß" : "☰ kompakt";
        try { localStorage.setItem("tb_filter", JSON.stringify(st)); } catch (x) {}
    }
    document.getElementById("tbKlasse").addEventListener("click", e => { const b = e.target.closest("[data-kl]"); if (b){ st.kl = b.dataset.kl; anwenden(); } });
    document.getElementById("tbBereich").addEventListener("click", e => { const b = e.target.closest("[data-be]"); if (b){ st.be = b.dataset.be; anwenden(); } });
    document.getElementById("tbAnsicht").addEventListener("click", () => { st.kompakt = !st.kompakt; anwenden(); });
    such.addEventListener("input", anwenden);
    anwenden();
})();
</script>
<?php endif; ?>
<?php if ($LT_GAST): ?><script>/* Überschriften ohne freigegebene Kachel ausblenden */
document.querySelectorAll(".kacheln").forEach(k => { const el = [...k.children]; el.forEach((e, i) => {
    if (!e.classList.contains("tb-gruppe")) return;
    const gross = !e.classList.contains("klein"); let hat = false;
    for (let n = i + 1; n < el.length; n++) { const x = el[n]; if (x.classList.contains("tb-gruppe") && (!gross || !x.classList.contains("klein"))) break; if (x.classList.contains("kachel") || x.tagName === "A") { hat = true; break; } }
    if (!hat) e.style.display = "none"; }); });
</script><?php endif; ?>
</body>
</html>
