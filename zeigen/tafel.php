<?php
// Öffentliche Vorschau einzelner Tafelbilder für Kolleginnen – ohne Login, ohne Daten.
// Aufruf: zeigen/tafel.php?t=lesespiele  (nur Tafelbilder aus der Liste unten)
$ERLAUBT = ["stellen", "uhr", "schriftlich", "groessen", "prozent", "wortarten", "silben", "detektiv", "satzzeichen", "woerterbuch",
    "zehner", "hunderter", "geld", "symmetrie", "gleichung", "negativ", "koord", "dreisatz", "winkel", "flaeche",
    "anlaute", "zahlen20", "kalender", "formen", "lesemaler", "wortwerkstatt", "rechengeschichten", "zahlenmauer", "legespiel", "memory", "aquarium", "lesespiele", "stille"];
$t = preg_replace('/[^a-z0-9]/', '', strtolower($_GET["t"] ?? ""));
if (!in_array($t, $ERLAUBT, true)) { http_response_code(404); echo "Dieses Tafelbild gibt es hier nicht."; exit; }
$titel = "Tafelbild";
if (is_file(__DIR__ . "/../tafel/bausteine.php")) { require __DIR__ . "/../tafel/bausteine.php"; if (defined("LT_BAUSTEINE") && isset(LT_BAUSTEINE[$t])) $titel = LT_BAUSTEINE[$t][0]; }
$v = function($f){ return @filemtime(__DIR__ . "/../" . $f) ?: 1; };
$dateien = ["marke/stimme.js", "marke/silbenfarben.js", "tafel-erklaer.js", "tafel-mathe.js", "tafel-deutsch.js", "tafel-rechtschreibung.js", "tafel-mathe-gs.js", "tafel-mathe-sek.js", "tafel-klasse12.js", "tafel-klasse12b.js", "tafel-lesespiele.js", "tafel-leise.js"];
header("X-Robots-Tag: noindex");
?><!DOCTYPE html>
<html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?= htmlspecialchars($titel) ?> · Tafelbild</title>
<meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<style>
html,body{margin:0;height:100%;background:#eef2f6;font-family:"Nunito",sans-serif;-webkit-tap-highlight-color:transparent}
.tb-k{font:800 15px "Nunito",sans-serif;border:0;border-radius:999px;padding:9px 15px;cursor:pointer;display:inline-flex;gap:7px;align-items:center;white-space:nowrap;min-height:44px;background:rgba(47,74,31,.08);color:#2f4a1f}
.tb-k.rund{width:44px;padding:0;justify-content:center}
/* Vorschau: kein Weg zurück in den Leuchtturm, kein Teilen */
.ek [data-a="zu"], .ek [data-a="teilen"]{display:none !important}
</style></head><body>
<script>
location.hash = <?= json_encode("#" . $t) ?>;
window.TB_GEGNER = { ella: ["Klasse", "🦉 Ella", "Klasse gegen Ella"], teams: ["Team A", "Team B", "Team A gegen Team B"] };
window.tbGegner = function(neu){ try { if (neu) localStorage.setItem("tb_gegner", neu); return window.TB_GEGNER[localStorage.getItem("tb_gegner")] ? localStorage.getItem("tb_gegner") : "ella"; } catch (x) { return "ella"; } };
window.tbSeiten = function(){ return window.TB_GEGNER[window.tbGegner()]; };
function vollbild(){ try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(function(){}); } catch (x) {} }
</script>
<?php foreach ($dateien as $f): ?><script src="../<?= $f ?>?v=<?= $v($f) ?>"></script>
<?php endforeach; ?>
</body></html>
