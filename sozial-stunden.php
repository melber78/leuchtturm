<?php $LT_GAST_BEREICH = in_array($_GET["bereich"] ?? "", ["vertretung", "lernangebot", "lernangebot-neu"], true) ? $_GET["bereich"] : "sozial"; require __DIR__ . "/gast-zugang.php"; ?>
<?php
/* ============================================================
   Leuchtturm – Sozialtraining-Stunden
   Stundenbibliothek (fertige Vorlagen + eigene Stunden), Editor,
   Jahresplan und Druck (Stundenvorbereitung + Arbeitsblätter,
   jedes Arbeitsblatt füllt genau eine A4-Seite).
   Vorlagen: sozial-einheiten.js (kommt per Update)
   Eigene Daten: material-daten/sozialtraining.json (nie überschrieben)
   ============================================================ */
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
if (empty($_SESSION["sozial_csrf"])) $_SESSION["sozial_csrf"] = bin2hex(random_bytes(16));

// Drei Bereiche auf einer Seite: Sozialtraining (Standard), Vertretungsstunden (?bereich=vertretung)
// und Lernangebot (?bereich=lernangebot)
$BEREICHE = [
    "sozial"      => ["name" => "Sozialtraining", "titel" => "Sozialtraining-Stunden", "icon" => "fa-people-group", "datei" => "sozialtraining.json", "vorlagen" => "sozial-einheiten"],
    "vertretung"  => ["name" => "Vertretung", "titel" => "Vertretungsstunden", "icon" => "fa-shuffle", "datei" => "vertretung.json", "vorlagen" => "vertretung-einheiten"],
    "lernangebot" => ["name" => "Bisherige Lernangebote", "titel" => "Bisherige Lernangebote", "icon" => "fa-box-archive", "datei" => "lernangebot.json", "vorlagen" => "lernangebot-einheiten"],
    "lernangebot-neu" => ["name" => "Lernangebot 2.0", "titel" => "Lernangebot 2.0 · Klasse 1/2", "icon" => "fa-book-open", "datei" => "lernangebot-neu.json", "vorlagen" => "lernangebot-neu-einheiten"],
];
$BEREICH = isset($BEREICHE[$_GET["bereich"] ?? ""]) ? $_GET["bereich"] : "sozial";
$B_INFO = $BEREICHE[$BEREICH];
$IST_LERNANGEBOT = in_array($BEREICH, ["lernangebot", "lernangebot-neu"], true);
// Gast-Zugang (Kollegin testet): eigene Daten in material-daten/gaeste/<id>/
$datei = ($LT_GAST ? lt_gastOrdner($LT_GAST) : __DIR__ . "/material-daten") . "/" . $B_INFO["datei"];
$dateiKaputt = false;
$daten = [];
if (file_exists($datei)) {
    $inhalt = file_get_contents($datei);
    $daten = json_decode($inhalt, true);
    if (!is_array($daten)) { $dateiKaputt = trim((string)$inhalt) !== ""; $daten = []; }
}
$daten += ["einheiten" => [], "jahresplan" => null, "rituale" => null];
// Freigabe-Link: nur die geteilte Stunde, kein Jahresplan
if (!empty($LT_FREIGABE)) {
    if ($LT_FREIGABE["bereich"] !== $BEREICH) { header("Location: sozial-stunden.php?bereich=" . urlencode($LT_FREIGABE["bereich"])); exit; }
    $daten["einheiten"] = array_values(array_filter((array)$daten["einheiten"], fn($e) => ($e["id"] ?? "") === $LT_FREIGABE["id"]));
    $daten["jahresplan"] = null;
}
$JSON = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE;
// Alle Vorlagen-Dateien: sozial-einheiten.js zuerst, dann -2, -3 … (neue Dateien werden automatisch geladen)
$vorlagenDateien = glob(__DIR__ . "/" . $B_INFO["vorlagen"] . "*.js") ?: [];
$basisDatei = $B_INFO["vorlagen"] . ".js";
usort($vorlagenDateien, fn($a, $b) => (basename($a) === $basisDatei ? -1 : (basename($b) === $basisDatei ? 1 : strnatcmp($a, $b))));
?>
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- App (Home-Bildschirm) -->
<link rel="manifest" href="manifest.php">
<meta name="theme-color" content="#2f4a1f">
<link rel="apple-touch-icon" href="app-icon-192.png">
<link rel="icon" type="image/png" href="app-icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Leuchtturm">
<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});</script>

<title><?= htmlspecialchars($B_INFO["titel"]) ?> – Leuchtturm</title>
<?php if ($BEREICH === "vertretung" && !isset($_GET["liste"]) && empty($LT_FREIGABE)): ?><script>/* Vertretung läuft jetzt über Schatzkarte / Escape-Fall – direkte Links zu einer Stunde (#stunde/…) bleiben */
if (!/^#(stunde|bearbeiten|neu)/.test(location.hash)) location.replace("vertretung-karte.php");</script><?php endif; ?>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

<style>
:root{
    --nacht:#2f4a1f; --meer:#557428; --gold:#d9a23f; --schaum:#f7f4ec;
    --text:#1f2d36; --grau:#7c8a85; --linie:#dfe5e2;
    --schatten:0 6px 24px rgba(47,74,31,.1);
    --rot:#c0392b; --gruen:#2e8b57;
}
*{ box-sizing:border-box; }
body{ margin:0; background:var(--schaum); color:var(--text); font-family:"Nunito",sans-serif; }
button, input, select, textarea{ font-family:inherit; font-size:15px; }

/* ---------- Kopf ---------- */
.kopf{ background:linear-gradient(135deg,var(--nacht),var(--meer)); color:white; }
.kopf-innen{ width:min(1200px,95%); margin:0 auto; padding:18px 0 0; }
.kopf-zeile{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }
.kopf a.zurueck{ color:rgba(255,255,255,.8); text-decoration:none; font-weight:800; font-size:14px; }
.kopf h1{ margin:0; font-size:26px; font-weight:900; flex:1; }
.reiter{ display:flex; gap:4px; margin-top:16px; flex-wrap:wrap; }
.reiter a{ color:rgba(255,255,255,.8); text-decoration:none; font-weight:800; padding:10px 18px; border-radius:14px 14px 0 0; }
.reiter a.aktiv{ background:var(--schaum); color:var(--nacht); }

.seite{ width:min(1200px,95%); margin:24px auto 60px; }

/* ---------- Bausteine ---------- */
.btn{ border:0; border-radius:12px; padding:10px 16px; font-weight:800; cursor:pointer; background:white; color:var(--nacht); box-shadow:0 2px 8px rgba(47,74,31,.1); display:inline-flex; align-items:center; gap:8px; text-decoration:none; }
.btn:hover{ filter:brightness(.96); }
.btn.gold{ background:var(--gold); color:var(--nacht); }
.btn.blau{ background:var(--meer); color:white; }
.btn.nacht{ background:var(--nacht); color:white; }
.btn.rot{ background:#fbebeb; color:var(--rot); }
.btn.gruen{ background:#2e8b57; color:white; }
.btn.klein{ padding:6px 10px; font-size:13px; border-radius:9px; }
.btn:disabled{ opacity:.5; cursor:default; }
.karte{ background:white; border-radius:20px; box-shadow:var(--schatten); padding:22px 24px; margin-bottom:20px; }
.karte h2{ margin:0 0 12px; font-size:19px; font-weight:900; color:var(--nacht); }
.karte h3{ margin:16px 0 6px; font-size:16px; font-weight:900; }
.chip{ display:inline-block; border-radius:99px; padding:3px 10px; font-size:12px; font-weight:800; background:#e7f1fb; color:var(--meer); }
.chip.gold{ background:#f9eeda; color:#8a5a12; }
.chip.gruen{ background:#e5f4e4; color:var(--gruen); }
.chip.rot{ background:#fdecea; color:#c0392b; }
.chip.lila{ background:#efedff; color:#5b4fc4; }
.hinweis{ background:#f9eeda; border-radius:14px; padding:12px 16px; font-weight:700; margin-bottom:18px; }
.hinweis.rot{ background:#fbebeb; color:var(--rot); }
.leer{ color:var(--grau); font-weight:700; text-align:center; padding:30px; }
input[type=text], input[type=search], input[type=date], input[type=number], select, textarea{
    border:2px solid var(--linie); border-radius:10px; padding:8px 10px; background:white; color:var(--text); width:100%;
}
textarea{ resize:vertical; line-height:1.45; }
input:focus, select:focus, textarea:focus{ outline:none; border-color:var(--meer); }
label.feld{ display:block; font-weight:800; font-size:13px; color:var(--grau); margin:10px 0 4px; }

/* ---------- Bibliothek ---------- */
.werkzeug{ display:flex; gap:12px; flex-wrap:wrap; margin-bottom:20px; }
.werkzeug input{ flex:1 1 220px; width:auto; }
.werkzeug select{ flex:0 1 230px; width:auto; }
.diese-woche{ display:flex; align-items:center; gap:16px; flex-wrap:wrap; background:white; border-left:6px solid var(--gold); border-radius:16px; padding:16px 20px; box-shadow:var(--schatten); margin-bottom:22px; }
.diese-woche .dw-text{ flex:1; font-weight:800; }
.dw-kopf{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.dw-kopf > span{ flex:1 1 auto; }
.diese-woche .dw-text small{ display:block; color:var(--grau); font-weight:700; }
.dw-zeile{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:10px; }
.dw-thema{ flex:1 1 180px; font-size:17px; }
.dw-klassen{ display:inline-flex; align-items:center; gap:4px; flex-wrap:wrap; }
.dw-kl-name{ font-size:13px; font-weight:900; margin-right:10px; }
.kat-titel{ font-size:15px; font-weight:900; color:var(--grau); text-transform:uppercase; letter-spacing:.04em; margin:22px 0 10px; }
.karten{ display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:16px; }
.einheit-karte{ background:white; border-radius:18px; box-shadow:var(--schatten); padding:18px 20px; cursor:pointer; text-decoration:none; color:var(--text); display:flex; flex-direction:column; gap:8px; transition:.15s; border:2px solid transparent; }
.einheit-karte:hover{ transform:translateY(-3px); border-color:#e7f1fb; }
.einheit-karte h3{ margin:0; font-size:18px; font-weight:900; }
.einheit-karte p{ margin:0; font-size:13.5px; color:#55636a; }
.einheit-karte .chips{ display:flex; gap:6px; flex-wrap:wrap; }

/* ---------- Detail ---------- */
.detail-kopf{ display:flex; gap:16px; align-items:flex-start; flex-wrap:wrap; margin-bottom:18px; }
.detail-kopf .titel{ flex:1 1 300px; }
.detail-kopf h2{ font-size:28px; font-weight:900; margin:6px 0 0; }
.knopfleiste{ display:flex; gap:8px; flex-wrap:wrap; }
.zwei{ display:grid; grid-template-columns:1fr 1fr; gap:20px; }
@media (max-width:800px){ .zwei{ grid-template-columns:1fr; } }
.stufe-label{ font-size:12px; font-weight:900; text-transform:uppercase; letter-spacing:.05em; color:var(--meer); margin-bottom:4px; }
.stufe-label.s34{ color:#8a5a12; }
table.verlauf{ width:100%; border-collapse:collapse; font-size:14.5px; }
table.verlauf th{ text-align:left; background:var(--schaum); padding:8px 10px; font-weight:900; font-size:13px; color:var(--grau); }
table.verlauf td{ border-top:1px solid var(--linie); padding:8px 10px; vertical-align:top; }
table.verlauf td:first-child{ white-space:nowrap; font-weight:800; color:var(--meer); }
table.verlauf td:nth-child(2){ font-weight:800; }
@media (max-width:640px){ table.verlauf{ font-size:13px; } table.verlauf th, table.verlauf td{ padding:6px; } }
.md p{ margin:0 0 10px; line-height:1.55; }
.md ul, .md ol{ margin:0 0 10px; padding-left:22px; line-height:1.5; }
.md h4{ margin:14px 0 6px; font-size:15.5px; font-weight:900; color:var(--nacht); }
.lerntext{ background:#fbfcfb; border:2px solid var(--linie); border-radius:16px; padding:16px 18px; }
.lerntext h3{ margin-top:0; }
.uebung{ border:2px solid var(--linie); border-radius:16px; padding:14px 18px; margin-bottom:12px; }
.uebung-kopf{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:6px; }
.uebung-kopf strong{ font-size:16px; }
.material-liste{ margin:0; padding-left:22px; line-height:1.7; }
.vorschau-paar{ display:grid; grid-template-columns:1fr 1fr; gap:22px; }
.vorschau-paar.drei{ grid-template-columns:1fr 1fr 1fr; }
@media (max-width:900px){ .vorschau-paar.drei{ grid-template-columns:1fr 1fr; } }
@media (max-width:800px){ .vorschau-paar, .vorschau-paar.drei{ grid-template-columns:1fr; } }
.ed-umschalter{ display:flex; gap:6px; margin-bottom:8px; }
.ed-umschalter .btn.aktiv{ background:var(--meer); color:white; }
.vorschau{ position:relative; overflow:hidden; border-radius:6px; box-shadow:0 2px 14px rgba(47,74,31,.18); background:white; }
.vorschau > .blatt{ position:absolute; top:0; left:0; transform-origin:top left; }
.vorschau-status{ font-size:13px; font-weight:800; margin-top:8px; }
.vorschau-status.ok{ color:var(--gruen); }
.vorschau-status.voll{ color:var(--rot); }

/* ---------- Editor ---------- */
.ed-raster{ display:grid; grid-template-columns:1fr 1fr; gap:14px 20px; }
@media (max-width:800px){ .ed-raster{ grid-template-columns:1fr; } }
.ed-zeile{ display:grid; grid-template-columns:90px 120px 1fr 1fr 34px; gap:8px; margin-bottom:8px; align-items:start; }
@media (max-width:800px){ .ed-zeile{ grid-template-columns:1fr 1fr; } }
.ed-zeile textarea{ min-height:42px; }
.ed-block{ border:2px solid var(--linie); border-radius:14px; padding:12px 14px; margin-bottom:12px; background:#fcfdfc; }
.rit-gruppe{ border-top:2px solid var(--linie); padding-top:14px; margin-top:14px; }
.rit-gruppe h3{ margin:0 0 2px; }
.ed-block-kopf{ display:flex; gap:8px; align-items:center; margin-bottom:6px; flex-wrap:wrap; }
.ed-block-kopf .nr{ width:30px; height:30px; border-radius:50%; background:var(--meer); color:white; display:flex; align-items:center; justify-content:center; font-weight:900; flex:0 0 auto; }
.ed-block-kopf select{ width:auto; flex:0 1 200px; }
.ed-block-kopf .platz{ flex:1; }
.ed-ab{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,.85fr); gap:22px; align-items:start; }
.ed-ab .ed-ab-vorschau{ position:sticky; top:12px; }
@media (max-width:900px){ .ed-ab{ grid-template-columns:1fr; } .ed-ab .ed-ab-vorschau{ position:static; } }
.ed-hilfe{ font-size:12.5px; color:var(--grau); font-weight:700; margin-top:4px; }
.ed-check{ display:flex; align-items:center; gap:8px; font-weight:700; font-size:14px; margin-top:8px; }
.ed-check input{ width:auto; }
.ed-paar{ display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.speicherleiste{ position:sticky; bottom:0; background:rgba(244,246,244,.95); backdrop-filter:blur(4px); padding:12px 0; display:flex; gap:10px; justify-content:flex-end; border-top:2px solid var(--linie); z-index:5; }

/* ---------- Jahresplan ---------- */
.plan-einstellung{ display:flex; gap:14px; align-items:flex-end; flex-wrap:wrap; }
.plan-einstellung > div{ flex:0 1 190px; }
table.plan{ width:100%; border-collapse:collapse; }
table.plan th{ text-align:left; font-size:13px; color:var(--grau); padding:8px; font-weight:900; }
table.plan td{ border-top:1px solid var(--linie); padding:6px 8px; vertical-align:middle; }
table.plan tr.jetzt td{ background:#fff7e8; }
table.plan tr.frei td{ color:#a0aaa6; }
table.plan tr.erledigt td .plan-wahl{ opacity:.65; }
table.plan td.kw{ font-weight:900; white-space:nowrap; color:var(--meer); }
table.plan td.datum{ white-space:nowrap; font-weight:700; }
table.plan th.kl-th{ text-align:center; }
table.plan th.kl-th.breit{ text-align:left; min-width:210px; } table.plan th.kl-th small{ font-weight:700; opacity:.7; }
table.plan td.kl-thema{ min-width:200px; } table.plan .plan-notiz{ min-width:110px; } table.plan td.kl-thema .plan-wahl{ flex:1; min-width:0; }
table.plan td.kl-thema.unpassend .plan-wahl{ border-color:var(--gold); }
.plan-modus{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-top:12px; } .plan-modus span{ font-weight:900; }
@media (max-width:760px){
    table.plan thead{ display:none; }
    table.plan, table.plan tbody{ display:block; }
    table.plan tr[data-woche]{ display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; border:2px solid var(--linie); border-radius:14px; padding:10px 12px; margin-bottom:10px; }
    table.plan tr.kl-details{ display:block; margin:-6px 0 12px; }
    table.plan tr.kl-details[hidden]{ display:none; }
    table.plan td{ border:0; padding:2px 0; }
    table.plan td[data-label]{ flex:1 1 100%; }
    table.plan td[data-label]::before{ content:attr(data-label); display:block; font-size:12px; font-weight:900; color:var(--grau); }
    table.plan td.kl-zelle[data-label]{ flex:0 0 auto; text-align:center; min-width:52px; }
    table.plan tr.jetzt td{ background:none; }
    table.plan tr.jetzt{ background:#fff7e8; }
    table.plan td.kl-zelle::before{ font-size:13px; color:var(--text); }
    table.plan td.kw{ font-size:17px; }
}
table.plan td.kl-zelle{ text-align:center; position:relative; white-space:nowrap; }
.kl-status{ width:34px; height:34px; border-radius:10px; border:2px solid #d6dee3; background:#fff; font-size:17px; font-weight:900; color:#9aa6ab; cursor:pointer; }
.kl-status.gehalten{ background:#2e8b57; border-color:#2e8b57; color:#fff; }
.kl-status.angefangen{ background:#fff4dc; border-color:#d9a23f; color:#b07a12; }
.kl-fort{ display:block; font-size:12px; font-weight:900; color:#b07a12; line-height:1; margin-top:2px; }
.dw-anders{ font-size:13.5px; font-weight:700; margin:4px 0 0 2px; display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
.kl-status.verschoben{ background:#eef6fc; border-color:#3d8bd4; color:#1f5f99; font-size:15px; }
.kl-status.ausgefallen{ background:#fdecea; border-color:#e74c3c; color:#c0392b; }
.kl-status.entfaellt{ background:#eef1f3; border-color:#c3ccd2; color:#7c8a94; }
.kl-status:disabled{ opacity:.35; cursor:default; }
td.kl-zelle.unpassend .kl-status{ border-style:dashed; border-color:var(--gold); }
.kl-punkt{ position:absolute; top:6px; right:calc(50% - 21px); width:8px; height:8px; border-radius:50%; background:var(--gold); }
tr.kl-details td{ background:#f6f9fb; }
.kl-detail-raster{ display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:10px; }
.kl-detail{ display:flex; flex-direction:column; gap:6px; background:#fff; border:1.5px solid var(--linie); border-radius:12px; padding:8px 10px; }
.kl-zeile{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.kl-stand{ display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:12px; }
.kl-karte{ border:2px solid var(--linie); border-radius:14px; padding:12px 14px; display:flex; flex-direction:column; gap:6px; }
.kl-kopf{ display:flex; justify-content:space-between; align-items:center; font-size:18px; }
.kl-zahlen{ display:flex; gap:12px; font-weight:800; font-size:14px; }
.kl-zahlen .ok{ color:#2e8b57; } .kl-zahlen .aus{ color:#c0392b; }
.kl-nach{ font-size:13.5px; line-height:1.45; } .kl-nach.leer{ color:var(--grau); font-weight:700; }
table.plan select, table.plan input[type=text]{ padding:6px 8px; }
table.plan .plan-wahl-zeile{ display:flex; gap:6px; align-items:center; }
table.plan .plan-wahl-zeile select{ flex:1; min-width:0; }
table.plan .plan-oeffnen{ flex:0 0 auto; }
table.plan input[type=checkbox]{ width:20px; height:20px; }
.druck-raster{ display:grid; grid-template-columns:repeat(auto-fill,minmax(250px,1fr)); gap:8px; margin-top:10px; }
.druck-posten{ display:flex; align-items:center; gap:8px; }
.druck-posten .btn{ flex:1; justify-content:flex-start; }
.druck-anzahl{ display:inline-flex; align-items:center; gap:3px; font-weight:900; color:var(--grau); }
.druck-anzahl input{ width:58px; font-size:17px; font-weight:800; text-align:center; padding:8px 4px; border:2px solid var(--linie); border-radius:10px; }
.m-wozu{ font-size:15px; line-height:1.4; background:#fff7e6; border-left:4px solid var(--gold); border-radius:8px; padding:6px 10px; margin:4px 0 6px; }
.zus-mit{ display:flex; gap:8px; align-items:flex-start; margin-top:10px; padding:8px 10px; background:#eef8f1; border:1.5px solid #bfe3cb; border-radius:10px; font-size:14px; line-height:1.35; cursor:pointer; }
.zus-mit input{ width:20px; height:20px; flex:0 0 auto; margin-top:1px; accent-color:#2e8b57; }
.vs-dlg{ position:fixed; inset:0; background:rgba(10,30,45,.45); display:flex; align-items:center; justify-content:center; z-index:9999; padding:16px; }
.vs-box{ background:#fff; border-radius:16px; padding:18px 20px; max-width:460px; width:100%; box-shadow:0 12px 40px rgba(0,0,0,.25); }
.vs-box h3{ margin:0 0 8px; font-size:19px; }
.vs-box p{ margin:0 0 10px; line-height:1.45; }
.vs-klein{ font-size:14px; color:#55636a; }
.vs-knoepfe{ display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }
.vs-knoepfe .btn{ flex:1 1 auto; justify-content:center; }
.plan-schieben{ display:block; width:100%; margin-top:4px; border:1.5px dashed #e74c3c; background:#fff6f5; color:#c0392b; border-radius:8px; padding:3px 6px; font:inherit; font-size:12px; font-weight:800; cursor:pointer; }
.plan-schieben:hover{ background:#fdecea; }
.plan-schieben.schon{ border-color:#3d8bd4; background:#eef6fc; color:#1f5f99; }
.plan-schieben.mini{ display:inline-block; width:auto; margin:0 0 0 3px; padding:1px 5px; vertical-align:middle; }
.plan-aufbau{ font-size:12px; font-weight:800; color:#a0651a; background:#fff4dc; border-radius:6px; padding:3px 6px; margin-top:4px; line-height:1.3; }
.aufbau-box{ background:#fff7e6; border-left:5px solid var(--gold); border-radius:10px; padding:10px 14px; margin:0 0 14px; font-weight:700; line-height:1.5; }
.aufbau-box a{ color:inherit; }
.chip.kern{ background:#e3f3e6; color:#1e6b3c; font-weight:900; }
.chip.zusatz{ background:#eef1f3; color:#6b7880; }
.speicherstatus{ font-weight:800; font-size:13px; color:var(--grau); }
.speicherstatus.ok{ color:var(--gruen); }
.speicherstatus.fehler{ color:var(--rot); }

/* ---------- Meldung ---------- */
#toast{ position:fixed; left:50%; bottom:26px; transform:translateX(-50%) translateY(120px); background:var(--nacht); color:white; padding:12px 20px; border-radius:14px; font-weight:800; box-shadow:var(--schatten); transition:.25s; z-index:50; max-width:90vw; }
#toast.zeigen{ transform:translateX(-50%) translateY(0); }
#toast.fehler{ background:var(--rot); }

/* ============================================================
   ARBEITSBLATT (A4) – wird für Vorschau und Druck genutzt
   ============================================================ */
.blatt{
    width:210mm; height:297mm; overflow:hidden; background:white; color:#1b1b1b;
    padding:12mm 14mm 10mm; display:flex; flex-direction:column;
    font-family:"Andika","Nunito",sans-serif; font-size:14pt; line-height:1.35; --z:1;
    -webkit-print-color-adjust:exact; print-color-adjust:exact;
}
.blatt.zu-voll{ outline:4px solid var(--rot); outline-offset:-4px; }
.blatt.lese{ line-height:1.6; }
.lese-inhalt{ flex:1 1 auto; display:flex; flex-direction:column; gap:.55em; margin-top:4mm; min-height:0; }
.lese-abschnitt{ display:flex; gap:.6em; align-items:flex-start; }
.lese-nr{ flex:0 0 auto; width:1.55em; height:1.55em; border-radius:50%; background:var(--meer); color:#fff; font-family:"Nunito",sans-serif; font-weight:900; font-size:.8em; display:flex; align-items:center; justify-content:center; margin-top:.25em; }
.lese-abschnitt .md p{ margin:0 0 .3em; }
.lese-fragen{ margin-top:auto; border:.4mm solid #c9d6e3; border-radius:3mm; padding:.4em .8em; background:#f6f9fb; font-size:.9em; }
.lese-fragen b{ font-family:"Nunito",sans-serif; }
.lese-fragen ol{ margin:.2em 0 0; padding-left:1.3em; }
.blatt > *{ flex-shrink:0; }
.blatt-kopf{ display:flex; align-items:flex-end; justify-content:space-between; gap:4mm; border-bottom:.6mm solid var(--meer); padding-bottom:2mm; }
.blatt-titel{ font-size:1.55em; font-weight:700; line-height:1.15; color:var(--nacht); }
.blatt-meta{ font-family:"Nunito",sans-serif; font-size:8pt; font-weight:800; color:#8a979c; white-space:nowrap; text-align:right; }
.blatt-meta i{ color:var(--gold); }
.blatt-name{ display:flex; gap:2mm; align-items:flex-end; margin:3.5mm 0 1mm; font-size:.85em; }
.blatt-name .ln{ flex:1; }
.blatt-name .ln.kurz{ flex:0 0 32mm; }
.blatt-inhalt{ flex:1 1 auto; display:flex; flex-direction:column; min-height:0; }
.blatt-fuss{ margin-top:auto; padding-top:1.5mm; border-top:.25mm solid #dfe5e2; font-family:"Nunito",sans-serif; font-size:7.5pt; font-weight:700; color:#8a979c; text-align:center; }
/* Inhalt darf nicht schrumpfen – sonst rutscht er unbemerkt unter die Fußzeile */
.blatt-inhalt, .blatt .lese-inhalt{ flex-shrink:0 !important; }
.blatt-inhalt > *{ flex-shrink:0; }
.luft{ flex:1 0 2.5mm; }
.aufgabe.dehnbar{ flex:6 0 auto; display:flex; flex-direction:column; }
.af-kopf{ display:flex; gap:2.5mm; align-items:flex-start; font-weight:700; margin-bottom:1.6mm; }
.af-nr{ flex:0 0 auto; width:1.45em; height:1.45em; border-radius:50%; background:var(--meer); color:white; font-family:"Nunito",sans-serif; font-weight:900; font-size:.85em; display:flex; align-items:center; justify-content:center; margin-top:.05em; }
.af-text{ flex:1; }
.af-body{ padding-left:calc(1.45em * .85 + 2.5mm); }
.aufgabe.ohne-kopf .af-body{ padding-left:calc(1.45em * .85 + 2.5mm); }
.ln.vorne{ flex:0 0 3.2em; min-width:3.2em; margin-left:0; margin-right:.4em; }
.ln{ display:inline-block; border-bottom:.35mm solid #555; min-width:3.5em; height:1.3em; flex:1 1 3.5em; margin:0 .15em; }
.lz{ display:flex; flex-wrap:wrap; align-items:flex-end; min-height:calc(1.9em * var(--z)); }
.lz + .lz{ margin-top:.25em; }
.lz.nur-text{ min-height:0; padding-top:.15em; }
.lz > span.t{ white-space:pre-wrap; }
.lz.gruppen{ column-gap:1.2em; }
.lz-g{ display:inline-flex; align-items:flex-end; flex:1 1 auto; }
.lz-g > span.t{ white-space:pre; }
.lz-g .ln{ min-width:2.4em; flex:1 1 2.4em; }
.box{ display:inline-block; width:.9em; height:.9em; border:.35mm solid #333; border-radius:.12em; vertical-align:-.1em; margin-right:.15em; flex:0 0 auto; background:white; }
.schreiblinie{ height:calc(2.1em * var(--z)); border-bottom:.35mm solid #555; }
.blatt.stufe12 .schreiblinie{ height:calc(2.4em * var(--z)); }
.kreuz-liste{ display:flex; flex-direction:column; gap:calc(.45em * var(--z)); }
.dz-liste{ display:flex; flex-direction:column; gap:calc(.5em * var(--z)); }
.dz-zeile{ display:flex; align-items:center; gap:.5em; border-bottom:.25mm dotted #c3ccd2; padding-bottom:calc(.35em * var(--z)); }
.dz-zeile .bild svg{ width:1.8em; height:1.8em; }
.dz-text{ flex:1; line-height:1.25; }
.dz-wahl{ display:flex; gap:.7em; flex:0 0 auto; }
.dz-emoji{ font-size:1.55em; line-height:1; width:1.55em; height:1.55em; display:inline-flex; align-items:center; justify-content:center; border:.35mm solid #9aa9b2; border-radius:50%; padding:.12em; }
.dz-punkt{ width:1.5em; height:1.5em; border-radius:50%; display:inline-block; border:.35mm solid #333; }
.dz-gesicht svg{ width:2.1em; height:2.1em; display:block; }
.kreuz-liste.reihe{ flex-direction:row; flex-wrap:wrap; gap:.4em 1.4em; }
.kreuz{ display:flex; align-items:flex-end; gap:.45em; }
.kreuz .box{ width:1em; height:1em; margin:0; align-self:center; }
.kreuz .lz{ min-height:0; flex:1; }
.zuordnen{ display:grid; grid-template-columns:minmax(0,max-content) 18mm minmax(0,max-content); justify-content:center; row-gap:calc(.55em * var(--z)); align-items:center; }
.zu-l{ display:flex; align-items:center; justify-content:flex-end; gap:.5em; text-align:right; }
.zu-r{ display:flex; align-items:center; gap:.5em; }
.punkt{ flex:0 0 auto; width:.62em; height:.62em; border-radius:50%; background:#333; }
table.ab-tab{ width:100%; border-collapse:collapse; }
.nf-vorschau{ display:grid; grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:12px; margin-top:10px; }
.nf-vorschau .vorschau{ box-shadow:0 2px 10px rgba(0,0,0,.12); border-radius:6px; }
.nf-hinweis{ font-family:"Nunito",sans-serif; font-size:.72em; font-weight:700; color:#55636a; background:#fff7e0; border:.3mm solid #f0d48a; border-radius:2mm; padding:.25em .6em; margin:.2em 0 .5em; }
.nf-geschichte{ border:.4mm solid #c9d6e3; border-radius:3mm; background:#f8fafc; padding:.45em .8em .2em; margin:0 0 .6em; font-size:.86em; line-height:1.42; }
.nf-geschichte .md p{ margin:0 0 .35em; }
.nf-g-titel{ font-weight:700; color:var(--nacht); margin-bottom:.2em; }
.blatt-kontext{ background:#f3f6f8; border-left:1.2mm solid #557428; border-radius:0 2mm 2mm 0; padding:.3em .7em; margin:.1em 0 .5em; font-size:.88em; line-height:1.35; }
td.tab-kreuz-zelle{ text-align:center; }
.tab-kreuz{ display:inline-block; width:1.05em; height:1.05em; border:.35mm solid #555; border-radius:1mm; vertical-align:middle; }
.wortspeicher{ border:.4mm dashed #9aa9b2; border-radius:3mm; padding:.35em .6em; margin:.2em 0 .45em; display:flex; flex-wrap:wrap; gap:.3em .5em; align-items:center; font-size:.92em; }
.wortspeicher b{ font-family:"Nunito",sans-serif; font-size:.8em; text-transform:uppercase; letter-spacing:.04em; color:#55636a; margin-right:.2em; }
.wortspeicher span{ background:#f3f6f8; border:.3mm solid #c9d6e3; border-radius:2mm; padding:.05em .45em; white-space:nowrap; }
table.ab-tab th{ background:#eef3e6; text-align:left; font-weight:700; padding:.3em .5em; border:.3mm solid #9aa9b2; font-size:.9em; }
table.ab-tab td{ border:.3mm solid #9aa9b2; padding:.35em .5em; vertical-align:middle; height:calc(2.3em * var(--z)); }
table.ab-tab td .lz{ min-height:0; }
.gesichter{ display:flex; justify-content:space-around; gap:3mm; flex-wrap:wrap; }
.gesicht{ text-align:center; width:5.2em; }
.gesicht svg{ width:4.6em; height:4.6em; display:block; margin:0 auto .2em; }
.blatt.stufe34 .gesicht svg{ width:3.8em; height:3.8em; }
.malfeld.mit-bild{ min-height:62mm; }
/* Klasse 1/2: Bilder, Farbsymbole, Aufgaben-Symbole */
.af-symbol{ flex:0 0 auto; width:1.35em; height:1.35em; color:var(--meer); margin-top:.02em; }
.bild{ display:inline-flex; flex:0 0 auto; width:1.7em; height:1.7em; align-self:center; }
.bild svg{ width:100%; height:100%; }
.blatt.kl1 .bild{ width:2.1em; height:2.1em; }
.zs{ flex:0 0 auto; width:1em; height:1em; align-self:center; }
.blatt.kl1 .box{ width:1.2em; height:1.2em; }
.blatt.kl1 .kreuz .box{ width:1.2em; height:1.2em; }
.kreuz .bild{ margin-right:.1em; }
.zu-l .bild, .zu-r .bild, .zu-l .zs{ margin:0 .05em; }
.zelle-kopf{ display:flex; align-items:center; gap:.4em; }
.zelle-kopf .lz{ min-height:0; }
.malfeld{ flex:1 1 auto; min-height:30mm; border:.5mm dashed #9aa9b2; border-radius:4mm; position:relative; }
.malfeld svg{ position:absolute; left:6%; top:7%; width:88%; height:86%; }
@font-face{ font-family:"Playwrite DE Grund"; src:url("schriften/playwrite-de-grund-400.woff2") format("woff2"); font-display:swap; }
.blatt.grundschrift{ font-family:"Playwrite DE Grund","Andika",sans-serif; line-height:1.45; }
.blatt.grundschrift .af-text, .blatt.grundschrift .blatt-titel{ font-weight:400; }
.blatt.grundschrift table.ab-tab th{ font-weight:400; }
.ek-liste.zwei .ek-kopf .bild, .ek-liste.zwei .ek-o.nurbild .bild{ width:2.05em !important; height:2.05em !important; }
.ek-liste{ display:flex; flex-direction:column; gap:calc(.45em * var(--z)); }
.ek-zeile{ display:flex; align-items:center; gap:.6em; border-bottom:.25mm dotted #c3ccd2; padding-bottom:calc(.3em * var(--z)); }
.ek-kopf{ display:flex; align-items:center; gap:.45em; flex:0 0 30%; min-width:0; }
.ek-kopf.lang{ flex-basis:48%; }
.ek-kopf{ background:#eef3e6; border-radius:2mm; padding:.15em .45em; font-weight:700; }
.ek-kopf::after{ content:"→"; color:#8a979c; font-weight:400; margin-left:.2em; }
.zelle-kopf .bild{ width:2em; height:2em; }
.ek-kopf.emoji{ font-size:1.45em; letter-spacing:.05em; font-weight:400; flex:0 0 40%; white-space:nowrap; }
.ek-liste.zwei .ek-kopf.emoji{ flex:0 1 auto; }
.ek-o.emoji{ font-size:1.9em; line-height:1.1; }
.ek-liste.zwei .ek-kopf::after{ content:none; }
.ek-liste.zwei{ display:grid; grid-template-columns:1fr 1fr; column-gap:9mm; }
.ek-liste.zwei .ek-kopf{ flex:0 0 auto; }
.ek-zeile{ min-width:0; overflow:hidden; }
.ek-liste.zwei .ek-wahl{ gap:.2em; }
.ek-liste.zwei .ek-o{ padding:.1em .15em; }
.ek-liste.zwei .ek-wahl{ justify-content:space-evenly; }
.ek-wahl{ flex:1; display:flex; justify-content:space-around; gap:.6em; align-items:center; }
.ek-o{ display:inline-flex; align-items:center; gap:.25em; padding:.1em .5em; white-space:nowrap; }
.ek-o.nurbild .bild{ width:2.2em; height:2.2em; }
.blatt.kl1 .ek-kopf .bild, .blatt.kl1 .ek-o.nurbild .bild{ width:2.6em; height:2.6em; }
.blatt.kl1 .zu-r .bild{ width:2.5em; height:2.5em; }
.blatt.kl1 .ek-o{ font-size:1.12em; }
.satz-liste{ display:flex; flex-direction:column; gap:calc(.5em * var(--z)); }
.satz{ display:flex; gap:.4em; }
.satz .snr{ font-weight:700; flex:0 0 1.2em; padding-top:.15em; }
.satz .snr.mit-linie{ padding-top:calc(1.9em * var(--z) - 1.35em); }
.satz .sinhalt{ flex:1; }
.satz-bild{ flex:0 0 auto; align-self:flex-end; }
.satz-bild .bild{ width:1.9em; height:1.9em; }

/* Stundenvorbereitung (Lehrkraft) – Druck */
.lehrer-druck{ font-family:"Nunito",sans-serif; font-size:10.5pt; line-height:1.45; color:#1f2d36; background:white; }
.lehrer-druck .ld-kopf{ border-bottom:.7mm solid var(--meer); padding-bottom:3mm; margin-bottom:4mm; }
.lehrer-druck .ld-meta{ font-size:9pt; font-weight:800; color:#7c8a85; }
.lehrer-druck h1{ font-size:20pt; margin:1mm 0 0; font-weight:900; color:var(--nacht); }
.lehrer-druck h2{ font-size:13pt; margin:5mm 0 2mm; font-weight:900; color:var(--nacht); break-after:avoid; }
.lehrer-druck h3{ font-size:11pt; margin:3mm 0 1mm; font-weight:900; break-after:avoid; }
.lehrer-druck table{ width:100%; border-collapse:collapse; font-size:9.5pt; }
.lehrer-druck th{ background:#eef3e6; text-align:left; padding:1.5mm 2mm; border:.3mm solid #c5d0d6; }
.lehrer-druck td{ padding:1.5mm 2mm; border:.3mm solid #c5d0d6; vertical-align:top; }
.lehrer-druck tr{ break-inside:avoid; }
.lehrer-druck .md p{ margin:0 0 2mm; }
.lehrer-druck .ld-uebung{ break-inside:avoid; margin-bottom:3mm; }
.lehrer-druck .ld-badge{ font-size:8.5pt; font-weight:800; color:var(--meer); }

/* ---------- Zusammenfassung für die Kinder (2 gleiche Hälften zum Ausschneiden) ---------- */
.blatt.zus{ padding:0; }
.zus-haelfte{ flex:1 1 0; min-height:0; overflow:hidden; display:flex; flex-direction:column; padding:12mm 14mm 8mm; }
.zus-feld{ flex:1 0 24mm; margin-top:4mm; border:.5mm dashed #9aa7ad; border-radius:4mm; padding:2.5mm 4mm; display:flex; flex-direction:column; }
.zus-feld b{ font-family:"Nunito",sans-serif; font-size:.8em; color:var(--nacht); }
.zus-feld .linien{ flex:1; background:repeating-linear-gradient(to bottom, transparent 0, transparent calc(2.4em - .3mm), #c9d6e3 calc(2.4em - .3mm), #c9d6e3 2.4em); margin-top:1mm; }
.zus-schnitt{ flex:none; border-top:.5mm dashed #9aa7ad; position:relative; height:0; }
.zus-schnitt span{ position:absolute; left:8mm; top:-3.2mm; background:white; padding:0 1.5mm; font-size:11pt; color:#9aa7ad; }
.zus-kopf{ display:flex; align-items:center; gap:3mm; border-bottom:.6mm solid var(--meer); padding-bottom:1.6mm; }
.zus-emoji{ font-size:1.9em; line-height:1; }
.zus-titel{ flex:1; }
.zus-titel small{ display:block; font-family:"Nunito",sans-serif; font-size:.5em; font-weight:900; letter-spacing:.06em; text-transform:uppercase; color:#8a979c; }
.zus-titel b{ font-size:1.35em; color:var(--nacht); line-height:1.1; }
.zus-name{ font-size:.7em; display:flex; gap:1.5mm; align-items:flex-end; width:52mm; }
.zus-name .ln{ flex:1; }
.zus-kern{ margin:2.6mm 0 2mm; background:#fff4d6; border:.5mm solid #f2c46b; border-radius:3mm; padding:.45em .7em; font-weight:700; font-size:1.12em; line-height:1.3; }
.zus-kern::before{ content:"💡 "; }
.zus-punkte{ margin:0; padding-left:1.2em; display:flex; flex-direction:column; gap:.3em; }
.zus-punkte li::marker{ color:var(--meer); }
.zus-woerter{ display:grid; grid-template-columns:repeat(2, 1fr); gap:.15em 5mm; margin:0 0 2mm; font-size:.92em; }
.zus-woerter div{ display:flex; gap:1.5mm; align-items:baseline; border-bottom:.25mm dotted #c9d6e3; }
.zus-woerter b{ font-family:"Nunito",sans-serif; }
.zus-woerter span.de{ margin-left:auto; color:#55636a; }
.zus-abschnitt{ display:flex; align-items:center; gap:2mm; margin:3.2mm 0 1.4mm; font-family:"Nunito",sans-serif; font-weight:900; font-size:.82em; color:var(--nacht); text-transform:uppercase; letter-spacing:.04em; border-bottom:.3mm solid #dfe5e2; padding-bottom:.6mm; }
.zus-abschnitt span{ font-size:1.15em; text-transform:none; }
.zus-wz{ display:grid; grid-template-columns:1fr 1fr; gap:2mm; }
.zus-wz-k{ display:flex; align-items:center; gap:2mm; border:.4mm solid #c9d6e3; border-radius:3mm; padding:1.6mm 2.2mm; background:#f6f9fb; break-inside:avoid; }
.zus-wz-k .sym{ font-size:1.45em; line-height:1; flex:0 0 auto; }
.zus-wz-k div{ flex:1; display:flex; flex-direction:column; line-height:1.2; }
.zus-wz-k b{ font-family:"Nunito",sans-serif; font-size:.9em; color:var(--nacht); }
.zus-wz-k div span{ font-size:.78em; color:#33424a; }
.zus-wz-k .hak{ flex:0 0 auto; width:1em; height:1em; border:.45mm solid #7d8c93; border-radius:1mm; background:white; }
.zus-wz-hinweis{ font-family:"Nunito",sans-serif; font-size:.62em; font-weight:700; color:#8a979c; margin-top:.8mm; }
.zus-satz{ margin-top:2.6mm; border:.45mm solid #9cc3e0; background:#eef6fc; border-radius:4mm; padding:.4em .75em; font-size:.92em; line-height:1.3; position:relative; }
.zus-satz b{ font-family:"Nunito",sans-serif; color:var(--nacht); }
.zus-satz span{ font-style:italic; }
.zus-auftrag{ margin-top:2.6mm; border:.45mm solid #bfe3cb; background:#eef8f1; border-radius:3mm; padding:.45em .75em; font-size:.88em; line-height:1.3; display:flex; flex-wrap:wrap; gap:.25em .5em; align-items:baseline; }
.zus-auftrag b{ font-family:"Nunito",sans-serif; color:#1f6b40; }
.zus-tage{ display:flex; align-items:center; gap:3mm; width:100%; margin-top:.3em; font-family:"Nunito",sans-serif; font-size:.78em; font-weight:800; color:#33424a; }
.zus-tage span{ display:flex; align-items:center; gap:1mm; }
.zus-tage i{ display:inline-block; width:1.05em; height:1.05em; border:.45mm solid #2e8b57; border-radius:1mm; background:white; }
.zus-tage em{ font-style:normal; font-weight:700; color:#8a979c; margin-left:auto; }
.zus-name{ flex-direction:column; gap:2mm !important; align-items:stretch !important; }
.zus-name > div{ display:flex; gap:1.5mm; align-items:flex-end; }
.zus-name > div .ln{ flex:1; }
.zus-ich{ margin-top:auto; display:flex; align-items:center; justify-content:space-between; gap:4mm; padding-top:2mm; font-size:.8em; }
.zus-ich .gesichter{ display:flex; gap:3mm; font-size:1.3em; }
.zus-ich .gesichter span{ border:.4mm solid #c9d6e3; border-radius:50%; width:1.6em; height:1.6em; display:flex; align-items:center; justify-content:center; }
.zus-fuss{ font-family:"Nunito",sans-serif; font-size:6.5pt; font-weight:700; color:#8a979c; text-align:center; margin-top:1.5mm; }

/* ---------- Druck ---------- */
#druck{ position:absolute; left:-10000px; top:0; visibility:hidden; }
@page{ size:A4; margin:0; }   /* Rand 0 – sonst druckt der Browser die Internetadresse in die Fußzeile. Den sicheren Druckrand macht das Blatt selbst (zoom + margin). */
@page lehrer{ size:A4; margin:0; }
@media print{
    body{ background:white; }
    body > *:not(#druck){ display:none !important; }
    #druck{ position:static; visibility:visible; }
    html, body{ width:auto !important; min-width:0 !important; }
    #druck{ width:210mm; }
    #druck .blatt{ break-after:page; break-inside:avoid; outline:none; zoom:.93; margin:11mm auto 0; }
    #druck > :last-child{ break-after:auto; }
    #druck .lehrer-druck{ page:lehrer; break-after:page; padding:14mm 15mm; -webkit-box-decoration-break:clone; box-decoration-break:clone; overflow-wrap:break-word; }
    #druck .lehrer-druck table{ width:100%; table-layout:fixed; }
}

/* Freigabe-Link: nur die eine Stunde */
body.freigabe .reiter, body.freigabe .detail-kopf .knopfleiste, body.freigabe .detail-kopf .titel > a, body.freigabe .aufbau-box{ display:none !important; }
.teilen-box{ border:2px solid #e8d9b5; background:#fffaf0; }
.teilen-zeile{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; padding:8px 0; border-top:1px solid #eee3c8; }
.teilen-zeile code{ flex:1 1 260px; font-size:12.5px; word-break:break-all; background:#fff; border:1px solid #eee3c8; border-radius:8px; padding:6px 8px; }
.teilen-neu{ margin:10px 0 4px; font-weight:800; color:#3d6b2a; }
</style>
<style id="lt-druckschutz">html{-webkit-text-size-adjust:100%;-moz-text-size-adjust:100%;text-size-adjust:100%}</style>
<link rel="stylesheet" href="marke/mewe.css">
<script src="marke/stimme.js"></script>
<link rel="stylesheet" href="marke/druck-wachsen.css?v=<?= @filemtime(__DIR__ . "/marke/druck-wachsen.css") ?: 1 ?>">
</head>
<body class="<?= !empty($LT_FREIGABE) ? "freigabe" : "" ?>">

<header class="kopf">
    <div class="kopf-innen">
        <div class="kopf-zeile">
            <?php if (empty($LT_FREIGABE)): ?><a class="zurueck" href="<?= $LT_GAST ? "gast.php" : "index.php" ?>"><i class="fa-solid fa-arrow-left"></i> Leuchtturm</a><?php else: ?><img src="marke/mewe-leuchtturm.svg" alt="MeWe Leuchtturm" style="height:46px"><?php endif; ?>
            <h1><i class="fa-solid <?= $B_INFO["icon"] ?>"></i> <?= htmlspecialchars($B_INFO["titel"]) ?></h1>
        </div>
        <nav class="reiter">
            <a href="#bibliothek" data-reiter="bibliothek"><i class="fa-solid fa-book-open"></i> Stunden</a>
<?php if ($BEREICH === "sozial"): ?>
            <a href="#jahresplan" data-reiter="jahresplan"><i class="fa-solid fa-calendar-week"></i> Jahresplan</a>
            <a href="#rituale" data-reiter="rituale"><i class="fa-solid fa-hands-holding-circle"></i> Rituale</a>
            <a href="#konflikte" data-reiter="konflikte"><i class="fa-solid fa-handshake-angle"></i> Konflikte</a>
<?php elseif ($BEREICH === "lernangebot-neu"): ?>
            <a href="#jahresplan" data-reiter="jahresplan"><i class="fa-solid fa-calendar-week"></i> Jahresplan</a>
            <a href="#tafel" data-reiter="tafel"><i class="fa-solid fa-chalkboard"></i> Tafel</a>
<?php elseif ($BEREICH === "lernangebot"): ?>
            <a href="#jahresplan" data-reiter="jahresplan"><i class="fa-solid fa-calendar-week"></i> Jahresplan</a>
            <a href="#methoden" data-reiter="methoden"><i class="fa-solid fa-shapes"></i> Methoden &amp; Planer</a>
            <a href="#tafel" data-reiter="tafel"><i class="fa-solid fa-chalkboard"></i> Tafel</a>
            <a href="#" onclick="if (window.lernTafel) window.lernTafel.starten('duell'); return false;"><i class="fa-solid fa-trophy"></i> Quiz-Duell</a>
            <a href="ella-quiz.php"><i class="fa-solid fa-graduation-cap"></i> Ella-Quiz</a>
            <a href="lernangebot-generator.php"><i class="fa-solid fa-wand-magic-sparkles"></i> Arbeitsblätter</a>
            <a href="#rituale" data-reiter="rituale"><i class="fa-solid fa-box-archive"></i> Material</a>
<?php else: ?>
            <a href="#rituale" data-reiter="rituale"><i class="fa-solid fa-box-archive"></i> Material</a>
<?php if (!$LT_GAST || lt_gastDarf($LT_GAST, "sozial")): ?>
            <a href="sozial-stunden.php" style="margin-left:auto"><i class="fa-solid fa-people-group"></i> Zum Sozialtraining</a>
<?php endif; ?>
<?php endif; ?>
        </nav>
    </div>
</header>

<main class="seite">
    <?php if ($LT_GAST): ?>
    <div class="hinweis"><i class="fa-solid fa-user-clock"></i> <b>Gast-Zugang<?= !empty($LT_GAST["name"]) ? " · " . htmlspecialchars($LT_GAST["name"]) : "" ?>:</b> Alles darf ausprobiert werden. Eigene Stunden, Jahresplan und Sterne werden nur für deinen Zugang gespeichert.<?= !empty($LT_GAST["bis"]) ? " Gültig bis " . date("d.m.Y", strtotime($LT_GAST["bis"])) . "." : "" ?> <a href="gast.php?abmelden=1">Abmelden</a></div>
    <?php endif; ?>
    <?php if ($dateiKaputt): ?>
    <div class="hinweis rot"><i class="fa-solid fa-triangle-exclamation"></i> Die Datei material-daten/<?= htmlspecialchars($B_INFO["datei"]) ?> ist beschädigt. Deine eigenen Stunden werden deshalb gerade nicht angezeigt, und Speichern ist gesperrt, damit nichts verloren geht. Eine Sicherung findest du unter update-backup/.</div>
    <?php endif; ?>
    <div id="inhalt"></div>
</main>

<div id="toast"></div>
<div id="druck"></div>

<script src="bilder.js?v=<?= @filemtime(__DIR__ . "/bilder.js") ?: 1 ?>"></script>
<script src="stunden-merke.js?v=<?= @filemtime(__DIR__ . "/stunden-merke.js") ?: 1 ?>"></script>
<script src="sozial-szenen.js?v=<?= @filemtime(__DIR__ . "/sozial-szenen.js") ?: 1 ?>"></script>
<script src="stunden-werkzeuge.js?v=<?= @filemtime(__DIR__ . "/stunden-werkzeuge.js") ?: 1 ?>"></script>
<?php foreach ($vorlagenDateien as $vd): ?>
<script src="<?= htmlspecialchars(basename($vd)) ?>?v=<?= @filemtime($vd) ?: 1 ?>"></script>
<?php endforeach; ?>
<?php if ($IST_LERNANGEBOT && is_file(__DIR__ . "/lernangebot-blaetter.js")): ?>
<script src="lernangebot-blaetter.js?v=<?= @filemtime(__DIR__ . "/lernangebot-blaetter.js") ?: 1 ?>"></script>
<?php endif; ?>
<?php if ($BEREICH === "sozial"): $nfDateien = glob(__DIR__ . "/sozial-notfall*.js") ?: []; natsort($nfDateien); foreach ($nfDateien as $nf): ?>
<script src="<?= htmlspecialchars(basename($nf)) ?>?v=<?= @filemtime($nf) ?: 1 ?>"></script>
<?php endforeach; endif; ?>
<script>
window.SOZIAL_DATEN = <?= json_encode($daten, $JSON) ?>;
window.LT_FREIGABE = <?= json_encode(!empty($LT_FREIGABE) ? ["id" => $LT_FREIGABE["id"], "titel" => $LT_FREIGABE["titel"] ?? ""] : null, $JSON) ?>;
window.LT_DARF_TEILEN = <?= json_encode(empty($LT_GAST) && empty($LT_FREIGABE)) ?>;
window.LT_BEREICH = <?= json_encode($BEREICH) ?>;
window.SOZIAL_CSRF = <?= json_encode($_SESSION["sozial_csrf"], $JSON) ?>;
window.SOZIAL_GESPERRT = <?= $dateiKaputt ? "true" : "false" ?>;
window.BEREICH = <?= json_encode(["key" => $BEREICH, "saveKey" => $BEREICH, "name" => $B_INFO["name"], "titel" => $B_INFO["titel"]], $JSON) ?>;
</script>
<script>
"use strict";

/* ============================================================
   Grundlagen
   ============================================================ */
const VORLAGEN = window.SOZIAL_VORLAGEN || [];
const KATEGORIEN = window.SOZIAL_KATEGORIEN || ["Sonstiges"];
const DATEN = window.SOZIAL_DATEN;
DATEN.einheiten = Array.isArray(DATEN.einheiten) ? DATEN.einheiten : [];
// alte Jahrespläne gleich beim Laden reparieren (leere Wochen kamen als [] zurück)
try { if (DATEN.jahresplan && DATEN.jahresplan.wochen) { if (Array.isArray(DATEN.jahresplan.wochen)) DATEN.jahresplan.wochen = {}; planReparieren(DATEN.jahresplan); } } catch (e) {}
const inhalt = document.getElementById("inhalt");

const NEUES_LERNANGEBOT = window.LT_BEREICH === "lernangebot-neu";
const LABEL_12 = NEUES_LERNANGEBOT ? "Klasse 1" : "Kl. 1/2";
const LABEL_34 = NEUES_LERNANGEBOT ? "Klasse 2" : "Kl. 3/4";
const FUER = { alle: "Alle", "12": LABEL_12, "34": LABEL_34 };
/* Übungstext nur für eine Stufe: eigene Fassung (text12/text34) oder automatisch –
   Sätze/Satzteile „Kl. x/y …“ der anderen Stufe fallen weg, die eigenen werden zu „Die Kinder …“. */
const KL_RE = /Kl\.\s*(1\/2|3\/4)/;
function stufeVon(t){ const m = KL_RE.exec(t); return m ? (m[1] === "1/2" ? "12" : "34") : ""; }
function klammerFiltern(t, st){
    return t.replace(/\s*\(([^()]*Kl\.\s*(?:1\/2|3\/4)[^()]*)\)/g, (_, inn) => {
        const teile = inn.split(/,\s*/).map(x => x.trim());
        const rest = teile.filter(x => !stufeVon(x) || stufeVon(x) === st).map(x => x.replace(/^Kl\.\s*(1\/2|3\/4)\s*:?\s*/, "").replace(/\s*\(?Kl\.\s*(1\/2|3\/4)\)?/, ""));
        return rest.filter(Boolean).length ? " (" + rest.filter(Boolean).join(", ") + ")" : "";
    });
}
function satzFiltern(satz, st){
    if (!/^\**Kl\.\s*(1\/2|3\/4)/.test(satz)) return satz;
    const teile = satz.split(/,\s*(?=Kl\.\s*(?:1\/2|3\/4))/);
    const eigene = teile.filter(x => stufeVon(x) === st).map(x => (/^\**Kl\.\s*(1\/2|3\/4):/.test(x) ? x.replace(/^(\**)Kl\.\s*(1\/2|3\/4):\s*/, "$1") : x.replace(/^(\**)Kl\.\s*(1\/2|3\/4)\s*/, "$1Die Kinder ")).replace(/([^“”])[.!]$/, "$1"));
    if (!eigene.length) return "";
    const t = eigene.join(", ");
    return /[.!?…“”)]$/.test(t) ? t : t + ".";
}
function stufenText(u, st){
    if (!u) return "";
    if (!st) return u.text || "";
    if (u["text" + st]) return u["text" + st];
    const anders = st === "12" ? "34" : "12";
    return String(u.text || "").split(/\n\s*\n/).map(abs => {
        const kopf = /^\*\*[^*]*\((Kl\.\s*(1\/2|3\/4))\)[^*]*\*\*/.exec(abs);
        if (kopf) { if (stufeVon(kopf[1]) === anders) return ""; abs = abs.replace(/\s*\(Kl\.\s*(1\/2|3\/4)\)/, ""); }
        return abs.split("\n").map(zeile => {
            zeile = klammerFiltern(zeile, st);
            const geschuetzt = zeile.replace(/z\. B\./g, "z. B.");
            const saetze = geschuetzt.split(/(?<=[.!?…“])\s+(?=\**[A-ZÄÖÜ„])/);
            return saetze.map(x => satzFiltern(x, st)).filter(Boolean).join(" ").replace(/z\. B\./g, "z. B.");
        }).join("\n");
    }).filter(x => x.trim()).join("\n\n");
}
window.stufenText = stufenText;
const TYPEN = {
    schreiben: "Schreiblinien",
    luecken:   "Sätze mit Lücken",
    ankreuzen: "Ankreuzen",
    zuordnen:  "Verbinden",
    tabelle:   "Tabelle",
    gesichter: "Gesichter / Gefühle",
    malen:     "Malfeld",
    einkreisen: "Einkreisen: je Zeile eine Auswahl",
    daumen:    "Einkreisen: 👍/👎 oder grün/rot",
    gefuehle:  "Einkreisen: Gesichter je Zeile"
};
const BILDER = { "": "– kein Bild –", stopp: "Stopp-Schild", herz: "Herz", stern: "Stern", ampel: "Ampel", sprechblase: "Sprechblase", sonne: "Sonne", ohr: "Ohr", blume: "Blume", wolke: "Wolke", pokal: "Pokal" };

function esc(s){ return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
function inline(s){
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+?)\*/g, "$1<em>$2</em>");
}
// Kleine Textformatierung: Absätze, Listen, **fett**, *kursiv*, ### Überschrift
function md(text){
    const zeilen = String(text ?? "").replace(/\r/g, "").split("\n");
    let html = "", liste = null, absatz = [];
    const absatzEnde = () => { if (absatz.length) { html += "<p>" + absatz.map(inline).join("<br>") + "</p>"; absatz = []; } };
    const listeEnde = () => { if (liste) { html += `<${liste.typ}>` + liste.items.map(i => "<li>" + inline(i) + "</li>").join("") + `</${liste.typ}>`; liste = null; } };
    for (const z of zeilen) {
        let m;
        if (!z.trim()) { absatzEnde(); listeEnde(); continue; }
        if ((m = z.match(/^###\s+(.*)/))) { absatzEnde(); listeEnde(); html += "<h4>" + inline(m[1]) + "</h4>"; continue; }
        if ((m = z.match(/^\s*[-•]\s+(.*)/)) || (m = z.match(/^\s*\d+[.)]\s+(.*)/))) {
            const typ = /^\s*\d/.test(z) ? "ol" : "ul";
            absatzEnde();
            if (liste && liste.typ !== typ) listeEnde();
            if (!liste) liste = { typ, items: [] };
            liste.items.push(m[1]);
            continue;
        }
        listeEnde();
        absatz.push(z);
    }
    absatzEnde(); listeEnde();
    return html;
}
function kopie(o){ return JSON.parse(JSON.stringify(o)); }
function sauber(e){ const k = kopie(e); for (const s of Object.keys(k)) if (s.startsWith("_")) delete k[s]; return k; }

let toastZeit;
function toast(text, fehler = false){
    const t = document.getElementById("toast");
    t.textContent = text; t.classList.toggle("fehler", fehler); t.classList.add("zeigen");
    clearTimeout(toastZeit); toastZeit = setTimeout(() => t.classList.remove("zeigen"), fehler ? 6000 : 2600);
}

async function senden(daten){
    if (window.SOZIAL_GESPERRT) throw new Error("Speichern ist gesperrt, weil die Datei mit deinen Stunden beschädigt ist.");
    let r;
    try {
        r = await fetch("sozial-speichern.php" + ((window.BEREICH.saveKey || window.BEREICH.key) !== "sozial" ? "?bereich=" + (window.BEREICH.saveKey || window.BEREICH.key) : ""), { method: "POST", credentials: "same-origin",
            headers: { "Content-Type": "application/json", "X-CSRF": window.SOZIAL_CSRF }, body: JSON.stringify(daten) });
    } catch (e) { throw new Error("Keine Verbindung zum Server. Bitte gleich noch einmal versuchen."); }
    let antwort;
    try { antwort = await r.json(); } catch (e) { throw new Error("Der Server hat unerwartet geantwortet (Code " + r.status + ")."); }
    if (!antwort.ok) throw new Error(antwort.fehler || "Speichern hat nicht geklappt.");
    return antwort;
}

/* ============================================================
   Stunden-Verwaltung
   ============================================================ */
function alleEinheiten(){
    const eigene = DATEN.einheiten;
    const ersetzt = new Set(eigene.map(e => e.ersetzt).filter(Boolean));
    return [
        ...VORLAGEN.filter(v => !ersetzt.has(v.id)).map(v => ({ ...v, _art: "vorlage" })),
        ...eigene.map(e => ({ ...e, _art: e.ersetzt ? "angepasst" : "eigen" }))
    ];
}
// Findet eine Stunde – eine angepasste Vorlage ersetzt dabei das Original (auch im Jahresplan)
function finde(id){
    if (!id) return null;
    const eigen = DATEN.einheiten.find(e => e.id === id);
    if (eigen) return { ...eigen, _art: eigen.ersetzt ? "angepasst" : "eigen" };
    const anpassung = DATEN.einheiten.find(e => e.ersetzt === id);
    if (anpassung) return { ...anpassung, _art: "angepasst" };
    const v = VORLAGEN.find(v => v.id === id);
    return v ? { ...v, _art: "vorlage" } : null;
}
function artChip(e){
    if (e._art === "vorlage") return '<span class="chip">Vorlage</span>';
    if (e._art === "angepasst") return '<span class="chip lila">Angepasst</span>';
    return '<span class="chip gruen">Eigene</span>';
}
function katSort(a, b){
    const ia = KATEGORIEN.indexOf(a.kategorie), ib = KATEGORIEN.indexOf(b.kategorie);
    return ((ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)) || String(a.titel).localeCompare(String(b.titel), "de");
}
function leereEinheit(){
    return {
        titel: "", kategorie: KATEGORIEN[0], dauer: 40, ziel12: "", ziel34: "", material: "",
        verlauf: kopie(window.SOZIAL_VERLAUF_STANDARD || []),
        lerntext12: { titel: "", text: "" }, lerntext34: { titel: "", text: "" },
        uebungen: [{ titel: "", fuer: "alle", dauer: "5 Min", text: "" }],
        ab12: { titel: "", aufgaben: [{ typ: "ankreuzen", text: "", optionen: [], nebeneinander: false }, { typ: "malen", text: "Male ein Bild dazu.", bild: "" }] },
        ab34: { titel: "", aufgaben: [{ typ: "luecken", text: "", saetze: [], nummern: true }] }
    };
}

/* ============================================================
   Bilder: Gesichter und Ausmalbilder (eigene Strichzeichnungen)
   ============================================================ */
function gefuehlArt(name){
    const n = String(name).toLowerCase();
    if (/froh|fröhlich|freu|glücklich|lustig/.test(n)) return "froh";
    if (/traurig|trauer|einsam/.test(n)) return "traurig";
    if (/wut|wüt|sauer|ärger|zorn/.test(n)) return "wuetend";
    if (/angst|ängst|furcht|sorge|nervös/.test(n)) return "angst";
    if (/\bcool|lässig/.test(n)) return "cool";
    if (/ruhig|entspannt|gelassen|zufrieden/.test(n)) return "ruhig";
    if (/überrasch|staun/.test(n)) return "ueberrascht";
    if (/stolz/.test(n)) return "stolz";
    if (/müde|schläfrig/.test(n)) return "muede";
    if (/gelangweilt|langweil/.test(n)) return "gelangweilt";
    return "neutral";
}
function gesichtSvg(art, leer){
    const s = 'fill="none" stroke="#222" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';
    let teile = `<circle cx="50" cy="50" r="45" ${s}/>`;
    if (!leer) {
        const augen = `<circle cx="35" cy="42" r="4.2" fill="#222"/><circle cx="65" cy="42" r="4.2" fill="#222"/>`;
        const f = {
            froh: augen + `<path d="M29 60 Q50 82 71 60" ${s}/>`,
            traurig: augen + `<path d="M30 75 Q50 56 70 75" ${s}/><path d="M66 52 Q63 58 66 61 Q69 58 66 52 Z" fill="#7fb3d5" stroke="#222" stroke-width="1.5"/>`,
            wuetend: `<path d="M24 29 L43 37" ${s}/><path d="M76 29 L57 37" ${s}/>` + `<circle cx="35" cy="44" r="4.2" fill="#222"/><circle cx="65" cy="44" r="4.2" fill="#222"/>` + `<path d="M32 72 Q50 61 68 72" ${s}/>`,
            angst: `<path d="M26 31 Q35 24 44 30" ${s}/><path d="M56 30 Q65 24 74 31" ${s}/><circle cx="35" cy="43" r="6.5" ${s}/><circle cx="65" cy="43" r="6.5" ${s}/><circle cx="35" cy="43" r="2.4" fill="#222"/><circle cx="65" cy="43" r="2.4" fill="#222"/>` + `<path d="M31 70 Q37 63 43 70 Q50 77 57 70 Q63 63 69 70" ${s}/>`,
            ruhig: `<path d="M27 43 Q35 48 43 43" ${s}/><path d="M57 43 Q65 48 73 43" ${s}/><path d="M37 64 Q50 72 63 64" ${s}/>`,
            cool: `<path d="M18 38 H82" ${s}/><path d="M22 38 H46 Q46 53 34 53 Q22 53 22 38 Z" fill="#222" stroke="#222" stroke-width="2"/><path d="M54 38 H78 Q78 53 66 53 Q54 53 54 38 Z" fill="#222" stroke="#222" stroke-width="2"/><path d="M36 67 Q52 75 66 62" ${s}/>`,
            ueberrascht: `<path d="M27 30 Q35 25 43 30" ${s}/><path d="M57 30 Q65 25 73 30" ${s}/>` + augen + `<ellipse cx="50" cy="68" rx="7" ry="9" ${s}/>`,
            stolz: `<path d="M27 43 Q35 37 43 43" ${s}/><path d="M57 43 Q65 37 73 43" ${s}/><path d="M32 60 Q50 76 68 60" ${s}/>`,
            muede: `<path d="M27 44 Q35 47 43 44" ${s}/><path d="M57 44 Q65 47 73 44" ${s}/><path d="M28 38 L43 40" ${s}/><path d="M72 38 L57 40" ${s}/><ellipse cx="50" cy="68" rx="5" ry="6" ${s}/><text x="72" y="26" font-family="Arial" font-weight="900" font-size="16" fill="#222">z</text><text x="82" y="16" font-family="Arial" font-weight="900" font-size="12" fill="#222">z</text>`,
            gelangweilt: `<path d="M27 42 H43" ${s}/><path d="M57 42 H73" ${s}/><circle cx="35" cy="45" r="2.6" fill="#222"/><circle cx="65" cy="45" r="2.6" fill="#222"/><path d="M36 68 Q50 64 64 68" ${s}/>`,
            neutral: augen + `<path d="M35 66 L65 66" ${s}/>`
        };
        teile += f[art] || f.neutral;
    }
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${teile}</svg>`;
}
function ausmalbild(name){
    const s = 'fill="none" stroke="#222" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
    const b = {
        stopp: `<svg viewBox="0 0 120 150"><polygon points="38,5 82,5 115,38 115,82 82,115 38,115 5,82 5,38" ${s}/><polygon points="41,12 79,12 108,41 108,79 79,108 41,108 12,79 12,41" ${s}/><text x="60" y="70" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="27" ${s} stroke-width="1.6">STOPP</text><rect x="55" y="115" width="10" height="33" ${s}/></svg>`,
        herz: `<svg viewBox="0 0 120 110"><path d="M60 102 C20 72 5 52 5 32 C5 15 18 5 33 5 C45 5 54 12 60 22 C66 12 75 5 87 5 C102 5 115 15 115 32 C115 52 100 72 60 102 Z" ${s}/></svg>`,
        stern: `<svg viewBox="0 0 120 115"><polygon points="60,5 74,42 114,43 82,67 94,107 60,83 26,107 38,67 6,43 46,42" ${s}/></svg>`,
        ampel: `<svg viewBox="0 0 70 160"><rect x="8" y="5" width="54" height="128" rx="12" ${s}/><circle cx="35" cy="30" r="15" ${s}/><circle cx="35" cy="69" r="15" ${s}/><circle cx="35" cy="108" r="15" ${s}/><rect x="30" y="133" width="10" height="24" ${s}/></svg>`,
        sprechblase: `<svg viewBox="0 0 140 110"><path d="M20 5 H120 Q135 5 135 20 V65 Q135 80 120 80 H55 L28 104 L33 80 H20 Q5 80 5 65 V20 Q5 5 20 5 Z" ${s}/></svg>`,
        sonne: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="26" ${s}/>${[0,45,90,135,180,225,270,315].map(w => { const r = w * Math.PI / 180; return `<line x1="${60 + 36 * Math.cos(r)}" y1="${60 + 36 * Math.sin(r)}" x2="${60 + 54 * Math.cos(r)}" y2="${60 + 54 * Math.sin(r)}" ${s}/>`; }).join("")}</svg>`,
        ohr: `<svg viewBox="0 0 100 140"><path d="M28 50 Q28 8 62 8 Q95 8 92 50 Q90 72 72 86 Q62 95 62 112 Q60 132 42 132 Q26 132 24 116" ${s}/><path d="M45 52 Q46 30 62 30 Q76 30 74 50 Q73 62 63 66 Q55 70 57 82" ${s}/></svg>`,
        blume: `<svg viewBox="0 0 120 160"><circle cx="60" cy="52" r="15" ${s}/>${[0,60,120,180,240,300].map(w => { const r = w * Math.PI / 180; return `<ellipse cx="${60 + 30 * Math.cos(r)}" cy="${52 + 30 * Math.sin(r)}" rx="15" ry="12" transform="rotate(${w} ${60 + 30 * Math.cos(r)} ${52 + 30 * Math.sin(r)})" ${s}/>`; }).join("")}<path d="M60 84 V155" ${s}/><path d="M60 125 Q40 105 22 115 Q40 132 60 125" ${s}/><path d="M60 112 Q80 92 98 102 Q80 119 60 112" ${s}/></svg>`,
        wolke: `<svg viewBox="0 0 160 100"><path d="M35 88 Q8 88 8 66 Q8 46 30 44 Q30 16 60 14 Q82 12 92 30 Q104 18 120 24 Q138 30 136 48 Q154 52 152 70 Q150 88 128 88 Z" ${s}/></svg>`,
        pokal: `<svg viewBox="0 0 120 150"><path d="M30 10 H90 V50 Q90 85 60 88 Q30 85 30 50 Z" ${s}/><path d="M30 22 Q8 22 10 42 Q12 60 32 62" ${s}/><path d="M90 22 Q112 22 110 42 Q108 60 88 62" ${s}/><path d="M52 88 V112 H68 V88" ${s}/><rect x="34" y="112" width="52" height="16" rx="3" ${s}/><rect x="26" y="128" width="68" height="14" rx="3" ${s}/></svg>`,
        haende: `<svg viewBox="0 0 160 110"><path d="M10 70 Q10 50 30 45 L62 38 Q74 36 76 46 Q77 54 66 57 L52 60" ${s}/><path d="M150 70 Q150 50 130 45 L98 38 Q86 36 84 46 Q83 54 94 57 L108 60" ${s}/><path d="M10 70 Q20 95 50 95 L110 95 Q140 95 150 70" ${s}/><path d="M60 68 Q80 58 100 68" ${s}/></svg>`
    };
    return b[name] || "";
}

/* ============================================================
   Arbeitsblatt bauen (A4) und einpassen
   ============================================================ */
const t0 = teile => teile[0].trim() !== "";
// Text mit ___ (Schreiblinie) und ☐ (Kästchen), mehrzeilig
function linienTeile(zeile){
    const teile = zeile.split(/_{3,}/);
    let html = "";
    teile.forEach((t, i) => {
        if (t) html += `<span class="t">${inline(t).replace(/☐/g, '<span class="box"></span>')}</span>`;
        // Linie ganz vorn mit Text dahinter = kurzes Feld (z. B. zum Nummerieren oder für F/K)
        if (i < teile.length - 1) html += (i === 0 && !t && teile[1].trim()) ? '<span class="ln vorne"></span>' : '<span class="ln"></span>';
    });
    return { html, nurText: teile.length === 1 && t0(teile) };
}
function linienText(text){
    return String(text ?? "").split("\n").map(zeile => {
        // Mehrere Aufgaben in einer Zeile (durch 3+ Leerzeichen getrennt): jede bleibt beim Umbrechen zusammen
        const gruppen = /_{3,}/.test(zeile) ? zeile.trim().split(/ {3,}/) : [];
        if (gruppen.length > 1) return `<div class="lz gruppen">${gruppen.map(g => `<span class="lz-g">${linienTeile(g).html}</span>`).join("")}</div>`;
        const { html, nurText } = linienTeile(zeile);
        return `<div class="lz${nurText ? " nur-text" : ""}">${html || '<span class="ln"></span>'}</div>`;
    }).join("");
}

/* ---------- Hilfen für Klasse 1 und 2: Bilder, Gesichter, Farbsymbole, Aufgaben-Symbole ---------- */
// Für wen ist eine Aufgabe auf dem 1/2-Blatt? "" = Kl. 1 und 2, "1" = nur Kl. 1, "2" = nur Kl. 2.
// Ohne Angabe gehören Schreibaufgaben automatisch nur zu Klasse 2.
function aufgabeFuer(a){
    if (a.nur !== undefined && a.nur !== null) return String(a.nur);
    return a.typ === "luecken" || a.typ === "schreiben" ? "2" : "";
}
let bildNamen = null;
function bildSuchen(wort){
    if (!window.LT_BILDER) return null;
    if (!bildNamen) {
        bildNamen = {};
        for (const [k, v] of Object.entries(window.LT_BILDER)) { bildNamen[k] = k; bildNamen[String(v[0]).toLowerCase()] = k; }
    }
    const w = String(wort).toLowerCase().trim();
    return bildNamen[w] || null;
}
function ltBild(k){ const b = window.LT_BILDER && window.LT_BILDER[k]; return b ? `<span class="bild">${b[2]}</span>` : ""; }
// Zerlegt eine Antwort in Bild + Text. [bild:keks] bzw. [gesicht:froh] vorn = ausdrücklich gewähltes Bild;
// auf dem 1/2-Blatt werden einzelne Gefühlswörter und Bildnamen (z. B. „Elefant“) automatisch bebildert.
function bildUndText(text, mitBild){
    let t = String(text ?? ""), svg = "";
    const m = t.match(/^\s*\[(bild|gesicht):\s*([^\]]+)\]\s*/i);
    if (m) {
        t = t.slice(m[0].length);
        if (mitBild) svg = m[1].toLowerCase() === "bild" ? ltBild(bildSuchen(m[2]) || m[2].trim().toLowerCase()) : `<span class="bild">${gesichtSvg(gefuehlArt(m[2]), false)}</span>`;
    } else if (mitBild) {
        const wort = t.trim().replace(/[.!?„“"]/g, "");
        if (/^[A-Za-zÄÖÜäöüß-]+$/.test(wort)) {
            const k = bildSuchen(wort);
            if (k) svg = ltBild(k);
            else if (gefuehlArt(wort) !== "neutral") svg = `<span class="bild">${gesichtSvg(gefuehlArt(wort), false)}</span>`;
        }
    }
    return { svg, text: t };
}
// Farbsymbole am Zeilenanfang (Klasse 1): „Beim roten Kreis steht …“
const SYMBOLE = [
    ["#e74c3c", '<circle cx="12" cy="12" r="10"/>'],
    ["#2f80c4", '<rect x="2.5" y="2.5" width="19" height="19" rx="2"/>'],
    ["#2e8b57", '<polygon points="12,2 22.5,21 1.5,21"/>'],
    ["#d9a23f", '<polygon points="12,1.5 14.9,8.8 22.7,9.2 16.6,14.1 18.6,21.7 12,17.4 5.4,21.7 7.4,14.1 1.3,9.2 9.1,8.8"/>'],
    ["#c0399b", '<path d="M12 21.5 C4 15.5 1.5 11.5 1.5 7.6 C1.5 4.4 4 2.2 6.9 2.2 C9.1 2.2 10.9 3.5 12 5.4 C13.1 3.5 14.9 2.2 17.1 2.2 C20 2.2 22.5 4.4 22.5 7.6 C22.5 11.5 20 15.5 12 21.5 Z"/>'],
    ["#e67e22", '<polygon points="12,1.5 22.5,12 12,22.5 1.5,12"/>'],
    ["#7f8c8d", '<path d="M15.5 2.5 A10 10 0 1 0 21.5 17 A8 8 0 1 1 15.5 2.5 Z"/>'],
    ["#17a2b8", '<path d="M6.5 19 C3 19 1.5 16.8 1.5 14.6 C1.5 12.2 3.4 10.6 5.6 10.6 C6 6.9 8.6 4.5 12 4.5 C15.1 4.5 17.4 6.6 18 9.6 C20.6 9.8 22.5 11.8 22.5 14.4 C22.5 17 20.6 19 18 19 Z"/>']
];
function symbol(i){ const [farbe, form] = SYMBOLE[i % SYMBOLE.length]; return `<svg class="zs" viewBox="0 0 24 24" fill="${farbe}">${form}</svg>`; }
// Kleines Bildzeichen im Aufgabenkopf: zeigt, was zu tun ist
function aufgabenSymbol(typ){
    const s = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
    const stift = `<path d="M5 19 L6 15 L16 5 L19 8 L9 18 Z" ${s}/><path d="M14 7 L17 10" ${s}/>`;
    const z = {
        malen: stift,
        schreiben: stift + `<path d="M3 22 H21" ${s}/>`,
        luecken: stift + `<path d="M3 22 H21" ${s}/>`,
        ankreuzen: `<rect x="3" y="3" width="18" height="18" rx="2.5" ${s}/><path d="M7.5 7.5 L16.5 16.5 M16.5 7.5 L7.5 16.5" ${s}/>`,
        zuordnen: `<circle cx="5" cy="12" r="2.6" fill="currentColor"/><circle cx="19" cy="12" r="2.6" fill="currentColor"/><path d="M7.5 12 H16.5" ${s}/>`,
        tabelle: `<rect x="3" y="4" width="18" height="16" rx="2" ${s}/><path d="M3 10 H21 M3 15 H21 M11 4 V20" ${s}/>`,
        daumen: `<ellipse cx="12" cy="12" rx="10" ry="7.5" ${s}/><path d="M9 12.5 L11.2 14.7 L15.5 9.5" ${s}/>`,
        gefuehle: `<ellipse cx="12" cy="12" rx="10" ry="8.5" ${s}/><circle cx="9.5" cy="10.5" r="1" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1" fill="currentColor"/><path d="M9 14 Q12 16.5 15 14" ${s}/>`,
        gesichter: `<circle cx="12" cy="12" r="9" ${s}/><circle cx="9" cy="10" r="1.1" fill="currentColor"/><circle cx="15" cy="10" r="1.1" fill="currentColor"/><path d="M8.5 14.5 Q12 17.5 15.5 14.5" ${s}/>`
    };
    return `<svg class="af-symbol" viewBox="0 0 24 24">${z[typ] || z.schreiben}</svg>`;
}

// Sozialtraining: EIN Arbeitsblatt für alle Kinder aus Kl. 1 und 2 (Vertretung und Lernangebot: Kl. 1 und Kl. 2 getrennt)
function gemeinsam12(){ return !(window.BEREICH && (window.BEREICH.key === "vertretung" || window.BEREICH.key === "lernangebot")); }
function mitPlan(){ return window.BEREICH.key !== "vertretung"; }
function ab12Stufen(){ return gemeinsam12() ? ["12"] : ["1", "2"]; }
const DAUMEN_ZEICHEN = {
    daumen: ['<span class="dz-emoji">👍</span>', '<span class="dz-emoji">👎</span>'],
    ampel: ['<span class="dz-punkt" style="background:#2e8b57"></span>', '<span class="dz-punkt" style="background:#e74c3c"></span>']
};
// Richtige Antwort mit * markiert (z. B. "*M") – auf dem Blatt unsichtbar, für die Lösung an der Tafel
const ohneStern = t => String(t ?? "").replace(/^\s*\*\s*/, "");
const istRichtig = t => /^\s*\*/.test(String(t ?? ""));
function einkreisZeile(z){ return String(z ?? "").split("|").map(x => x.trim()); }
// Lösung einer Aufgabe als Text (oder Liste) – für die Kontrolle an der Tafel
function aufgabeLoesung(a){
    if (!a) return [];
    if (a.loesung) return Array.isArray(a.loesung) ? a.loesung : [a.loesung];
    if (a.typ === "einkreisen") return (a.zeilen || []).map(z => { const t = einkreisZeile(z); const kopf = bildUndText(t[0], false).text.trim(); const r = t.slice(1).filter(istRichtig).map(ohneStern).map(x => bildUndText(x, false).text.trim() || x).join(", "); return (kopf ? kopf + " → " : "") + r; });
    if (a.typ === "ankreuzen" && (a.optionen || []).some(istRichtig)) return [(a.optionen || []).filter(istRichtig).map(ohneStern).join(", ")];
    return [];
}
window.aufgabeLoesung = aufgabeLoesung;
function aufgabeHtml(a, stufe = "34"){
    const typ = a.typ || "schreiben";
    const klein = (stufe === "1" || stufe === "2" || stufe === "12") && !a.ohneBild;    // Bilder für Klasse 1/2 (ohneBild: Wörter sollen gelesen werden)
    const k1 = stufe === "1" || stufe === "12";                         // Farbsymbole (Vorlesen: „Beim roten Kreis …“)
    const eintrag = (text, i) => {
        const b = bildUndText(text, klein);
        return { vorn: (k1 ? symbol(i) : ""), bild: b.svg, text: b.text };
    };
    switch (typ) {
        case "schreiben":
            return Array.from({ length: Math.max(1, Math.min(15, +a.zeilen || 2)) }, () => '<div class="schreiblinie"></div>').join("");
        case "luecken":
            return '<div class="satz-liste">' + (a.saetze || []).map((s, i) =>
                { const b = bildUndText(s, /^\s*\[bild:/i.test(s)); return `<div class="satz">${a.nummern ? `<span class="snr${/_{3,}/.test(s.split("\n")[0]) ? " mit-linie" : ""}">${i + 1}.</span>` : ""}${b.svg ? `<span class="satz-bild">${b.svg}</span>` : ""}<div class="sinhalt">${linienText(b.text)}</div></div>`; }).join("") + "</div>";
        case "ankreuzen":
            return `<div class="kreuz-liste${a.nebeneinander ? " reihe" : ""}">` + (a.optionen || []).map((o, i) => {
                const x = eintrag(ohneStern(o), i);
                return `<div class="kreuz">${x.vorn}<span class="box"></span>${x.bild}${String(x.text).trim() || !x.bild ? linienText(x.text) : ""}</div>`;
            }).join("") + "</div>";
        case "zuordnen": {
            const l = a.links || [], r = a.rechts || [], n = Math.max(l.length, r.length);
            // Stehen rechts Bilder, bekommt die linke Seite KEINE automatischen Bilder – sonst ist die Lösung schon da
            const rechtsBild = r.some(t => /^\s*\[(bild|gesicht):/i.test(String(t)) || /\p{Extended_Pictographic}/u.test(String(t)));
            let html = '<div class="zuordnen">';
            for (let i = 0; i < n; i++) {
                const x = l[i] != null ? (rechtsBild ? { vorn: k1 ? symbol(i) : "", ...bildUndText(l[i], klein && /^\s*\[/.test(String(l[i]))) } : eintrag(l[i], i)) : null, y = r[i] != null ? bildUndText(r[i], klein) : null;
                if (x && x.svg !== undefined) x.bild = x.svg;
                html += `<div class="zu-l">${x ? `${x.vorn}${x.bild}<span>${inline(x.text)}</span><span class="punkt"></span>` : ""}</div><div></div>`;
                html += `<div class="zu-r">${y ? `<span class="punkt"></span>${y.svg}<span>${inline(y.text)}</span>` : ""}</div>`;
            }
            return html + "</div>";
        }
        case "tabelle": {
            // Spalten, in die geschrieben wird (alle Zellen leer) und deren Überschrift länger ist
            // als ein Kürzel wie „D / I“, bekommen Platz zum Schreiben.
            const sp = a.spalten || [];
            const breite = sp.map((s, i) => {
                const leer = (a.zeilen || []).every(z => !String(z[i] ?? "").trim() || String(z[i]).trim() === "☐");
                return leer && String(s).replace(/\s/g, "").length > 8 ? (sp.length > 2 ? "34%" : "48%") : "";
            });
            const speicher = (a.woerter || []).filter(w => String(w).trim()).length
                ? `<div class="wortspeicher"><b>Wortspeicher:</b>${a.woerter.filter(w => String(w).trim()).map(w => `<span>${inline(w)}</span>`).join("")}</div>` : "";
            // Kästchen-Spalten: ausdrücklich über kreuz: [Spaltennummern] – sonst kurze, leere Spalten (z. B. „ja“, „1“)
            const kreuzSpalte = sp.map((s, i) => Array.isArray(a.kreuz) ? a.kreuz.includes(i) : (i > 0 && String(s).trim().length <= 4 && (a.zeilen || []).every(z => !String(z[i] ?? "").trim())));
            return speicher + '<table class="ab-tab">' +
                (sp.length ? "<tr>" + sp.map((s, i) => `<th${breite[i] ? ` style="width:${breite[i]}"` : ""}>${inline(s)}</th>`).join("") + "</tr>" : "") +
                (a.zeilen || []).map((z, zi) => "<tr>" + (sp.length ? sp.map((_, i) => z[i]) : z).map((c, ci) => {
                    if (ci === 0 && c) { const x = /^\s*\[bild:/i.test(c) && !klein ? { vorn: k1 ? symbol(zi) : "", ...bildUndText(c, true) } : eintrag(c, zi); if (x.svg !== undefined) x.bild = x.svg; return `<td><div class="zelle-kopf">${x.vorn}${x.bild}${String(x.text).trim() ? `<div>${linienText(x.text)}</div>` : ""}</div></td>`; }
                    if (!c && kreuzSpalte[ci]) return '<td class="tab-kreuz-zelle"><span class="tab-kreuz"></span></td>';
                    return `<td>${c ? linienText(c) : ""}</td>`;
                }).join("") + "</tr>").join("") +
                "</table>";
        }
        case "einkreisen": {   // je Zeile: (Symbol) · Bild/Wort · Auswahl zum Einkreisen
            // kurze Zeilen (Bilder, einzelne Buchstaben/Zahlen) stehen in zwei Spalten – so bleiben Bilder groß
            const kurz = (a.zeilen || []).length >= 4 && (a.zeilen || []).every(z => einkreisZeile(z).length <= 4 && einkreisZeile(z).every((t, j) => { const b = bildUndText(ohneStern(t), false).text.replace(/\*\*/g, "").trim(); return b.length <= (j ? 6 : 7); }));
            const langListe = (a.zeilen || []).some(z => bildUndText(einkreisZeile(z)[0], false).text.replace(/\*\*/g, "").trim().length > 14);
            return `<div class="ek-liste${kurz ? " zwei" : ""}">` + (a.zeilen || []).map((z, i) => {
                const t = einkreisZeile(z), b0 = bildUndText(t[0], klein || /^\s*\[/.test(t[0])), x = { vorn: k1 ? symbol(i) : "", bild: b0.svg, text: b0.text };
                const wahl = t.slice(1).map(o => { const b = bildUndText(ohneStern(o), klein || /^\s*\[/.test(ohneStern(o))); return `<span class="ek-o${b.svg && !b.text.trim() ? " nurbild" : ""}${/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+$/u.test(b.text.trim()) && b.text.trim() ? " emoji" : ""}">${b.svg}${b.text.trim() ? `<span>${inline(b.text)}</span>` : ""}</span>`; }).join("");
                const nurEmoji = /^[\p{Extended_Pictographic}\uFE0F\u200D\s+▲■●▬⬠⬡♥★,]+$/u.test(x.text.trim());
                const kopf = x.bild || x.text.trim() ? `<span class="ek-kopf${langListe && !nurEmoji ? " lang" : ""}${nurEmoji ? " emoji" : ""}">${x.bild}${x.text.trim() ? `<span>${inline(x.text)}</span>` : ""}</span>` : "";
                return `<div class="ek-zeile">${x.vorn}${kopf}<span class="ek-wahl">${wahl}</span></div>`;
            }).join("") + "</div>";
        }
        case "gesichter":
            return '<div class="gesichter">' + (a.gefuehle || []).map(g =>
                `<div class="gesicht">${gesichtSvg(gefuehlArt(g), !!a.leer)}<div>${inline(g)}</div></div>`).join("") + "</div>";
        case "malen":
            return `<div class="malfeld${a.bild ? " mit-bild" : ""}">${ausmalbild(a.bild)}</div>`;
        case "daumen": {   // je Zeile: Symbol · (Bild) · Satz · zwei Zeichen zum Einkreisen
            const z = DAUMEN_ZEICHEN[a.art] || DAUMEN_ZEICHEN.daumen;
            return '<div class="dz-liste">' + (a.zeilen || []).map((t, i) => { const x = eintrag(t, i);
                return `<div class="dz-zeile">${x.vorn}${x.bild}<span class="dz-text">${inline(x.text)}</span><span class="dz-wahl">${z[0]}${z[1]}</span></div>`; }).join("") + "</div>";
        }
        case "gefuehle": { // je Zeile: Symbol · Satz · kleine Gesichter zum Einkreisen
            const g = (a.gefuehle && a.gefuehle.length ? a.gefuehle : ["froh", "traurig", "wütend", "ängstlich"]);
            return '<div class="dz-liste">' + (a.zeilen || []).map((t, i) => { const x = eintrag(t, i);
                return `<div class="dz-zeile">${x.vorn}${x.bild}<span class="dz-text">${inline(x.text)}</span><span class="dz-wahl">${g.map(n => `<span class="dz-gesicht">${gesichtSvg(gefuehlArt(n), false)}</span>`).join("")}</span></div>`; }).join("") + "</div>";
        }
    }
    return "";
}
// Fußzeile auf jedem Blatt für die Kinder
const FUSS = '<div class="blatt-fuss"></div>';
// stufe: "1" (Vorlese-Fassung Kl. 1), "2" (Kl. 2) oder "34" – Kl. 1 und 2 nutzen beide das 1/2-Blatt
function blattBauen(e, stufe){
    // Sozialtraining: ein Blatt für Kl. 1 und 2. Vertretung: „12“ = gemischte Gruppe (Vorlese-Fassung ohne Schreibaufgaben), „1“/„2“ = einzelne Stufe
    if ((stufe === "1" || stufe === "2") && gemeinsam12()) stufe = "12";
    const ab = (stufe === "34" ? e.ab34 : e.ab12) || { titel: "", aufgaben: [] };
    const blatt = document.createElement("div");
    blatt.className = "blatt " + (stufe === "34" ? "stufe34" : "stufe12 kl" + (stufe === "12" ? "1" : stufe));
    if (window.BEREICH && window.BEREICH.key === "lernangebot") blatt.classList.add("grundschrift");   // Grundschule: Grundschrift
    const aufgaben = (ab.aufgaben || []).filter(a => stufe === "34" || (stufe === "12" ? (gemeinsam12() || aufgabeFuer(a) !== "2") : (!aufgabeFuer(a) || aufgabeFuer(a) === stufe)));
    let nr = 0, teile = [];
    for (const a0 of aufgaben) {
        // Sätze zum Ergänzen ohne eigene Anweisung bekommen eine klare Überschrift
        const a = (!String(a0.text || "").trim() && a0.typ === "luecken")
            ? { ...a0, text: (a0.saetze || []).length > 1 ? "Ergänze die Sätze." : "Ergänze den Satz." } : a0;
        const mitKopf = String(a.text || "").trim() !== "";
        if (mitKopf) nr++;
        const dehnbar = a.typ === "malen" ? " dehnbar" : "";
        teile.push(`<div class="aufgabe${dehnbar}${mitKopf ? "" : " ohne-kopf"}">` +
            (mitKopf ? `<div class="af-kopf"><span class="af-nr">${nr}</span>${stufe !== "34" ? aufgabenSymbol(a.typ) : ""}<span class="af-text">${inline(a.text)}</span></div>` : "") +
            `<div class="af-body"${a.typ === "malen" ? ' style="flex:1;display:flex;flex-direction:column"' : ""}>${aufgabeHtml(a, stufe)}</div></div>`);
    }
    // Aufgaben ohne eigene Überschrift hängen direkt an der vorherigen
    let inhaltHtml = "";
    teile.forEach((t, i) => {
        const ohneKopf = t.includes("ohne-kopf");
        if (i > 0 && !ohneKopf) inhaltHtml += '<div class="luft"></div>';
        else if (i > 0) inhaltHtml += '<div style="height:1.5mm"></div>';
        inhaltHtml += t;
    });
    inhaltHtml += '<div class="luft"></div>';
    blatt.innerHTML =
        `<div class="blatt-kopf"><div class="blatt-titel">${inline(ab.titel || e.titel || "Arbeitsblatt")}</div>` +
        `<div class="blatt-meta"><i class="fa-solid fa-tower-observation"></i> ${esc(window.BEREICH.name)}<br>${NEUES_LERNANGEBOT ? (stufe === "34" ? "Klasse 2" : stufe === "12" ? "Klasse 1" : "Klasse " + stufe) : (window.BEREICH.key === "lernangebot" && stufe !== "34" ? "Klasse " + (stufe === "2" ? "2 · ⭐⭐" : "1 · ⭐") : "Klasse " + (stufe === "34" ? "3/4" : stufe === "12" ? "1/2" : stufe))}</div></div>` +
        `<div class="blatt-name"><span>Name:</span><span class="ln"></span>${stufe === "1" || stufe === "12" ? "" : '<span>Datum:</span><span class="ln kurz"></span>'}</div>` +
        (ab.kontext ? `<div class="blatt-kontext">📖 ${inline(ab.kontext)}</div>` : "") +
        `<div class="blatt-inhalt">${inhaltHtml}</div>` + FUSS;
    return blatt;
}
// ============================================================
// NOTFALL-STILLARBEIT: Wenn die Gruppe zu unruhig für die Tafel ist,
// lesen und bearbeiten die Kinder 30 Minuten still drei Blätter zum Thema.
// Inhalte: sozial-notfall-*.js (window.SOZIAL_NOTFALL[id][stufe] = [Blatt 1, 2, 3]).
// Blatt 1 bekommt automatisch die Geschichte der Stunde.
// Eigene Stunden ohne hinterlegte Blätter bekommen Blätter aus Geschichte und Fragen.
// ============================================================
function geschichteTeile(e, stufe){
    const lt = (stufe === "34" ? e.lerntext34 : e.lerntext12) || {};
    return String(lt.text || "").split(/\*\*\s*(Nach dem Vorlesen|Fragen zum Gespräch)/i)[0]
        .split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
}
function geschichteFragen(e, stufe){
    const lt = (stufe === "34" ? e.lerntext34 : e.lerntext12) || {};
    const teil = String(lt.text || "").split(/\*\*\s*(?:Nach dem Vorlesen|Fragen zum Gespräch)[^*]*\*\*/i)[1] || "";
    return teil.split("\n").map(z => z.match(/^\s*\d+\.\s*(.+)$/)).filter(Boolean).map(m => m[1].trim());
}
function notfallStandard(e, stufe){
    const fr = geschichteFragen(e, stufe);
    const lt = (stufe === "34" ? e.lerntext34 : e.lerntext12) || {};
    if (stufe === "34") return [
        { titel: lt.titel || e.titel, aufgaben: [
            { typ: "schreiben", text: "Was ist in der Geschichte passiert? Schreibe in zwei bis drei Sätzen.", zeilen: 4 },
            { typ: "schreiben", text: "Was hättest du an Stelle der Hauptfigur gemacht?", zeilen: 3 } ] },
        { titel: "Zum Nachdenken", aufgaben: (fr.length ? fr.slice(0, 5) : ["Worum geht es in dieser Geschichte?", "Wer hat sich richtig verhalten? Warum?", "Was hättest du anders gemacht?"])
            .map(q => ({ typ: "schreiben", text: q, zeilen: 2 })) },
        { titel: "Das nehme ich mit", aufgaben: [
            { typ: "luecken", text: "", nummern: false, saetze: ["Das habe ich gelernt: ___", "Das probiere ich aus: ___", "Dabei hilft mir: ___"] },
            { typ: "malen", text: "Male eine Situation, in der du das ausprobierst.", bild: "" } ] }
    ];
    return [
        { titel: lt.titel || e.titel, aufgaben: [
            { typ: "gesichter", text: "Wie geht es der Hauptfigur am Anfang – und am Ende? Male die Gesichter.", gefuehle: ["Anfang", "Ende"], leer: true } ] },
        { titel: "Zum Nachdenken", aufgaben: [
            ...(fr.length ? [{ typ: "schreiben", text: fr[0], zeilen: 2 }] : []),
            { typ: "malen", text: "Male das Wichtigste aus der Geschichte.", bild: "" } ] },
        { titel: "Das nehme ich mit", aufgaben: [
            { typ: "luecken", text: "", nummern: false, saetze: ["Das habe ich gelernt: ___"] },
            { typ: "malen", text: "Male, wie du das ausprobierst.", bild: "" } ] }
    ];
}
function notfallDaten(e, stufe){
    const N = window.SOZIAL_NOTFALL || {};
    const d = N[e.ersetzt || e.id] || N[e.id];
    return d && Array.isArray(d[stufe]) && d[stufe].length ? d[stufe] : notfallStandard(e, stufe);
}
function notfallBlatt(e, stufe, i){
    const liste = notfallDaten(e, stufe), d = liste[i] || { titel: "", aufgaben: [] };
    const b = blattBauen({ ...e, ab12: d, ab34: d }, stufe);
    b.classList.add("notfall");
    const meta = b.querySelector(".blatt-meta");
    if (meta) meta.innerHTML = `<i class="fa-solid fa-tower-observation"></i> ${esc(window.BEREICH.name)} · Stillarbeit<br>${NEUES_LERNANGEBOT ? (stufe === "34" ? "Klasse 2" : "Klasse 1") : "Klasse " + (stufe === "34" ? "3/4" : "1/2")} · Blatt ${i + 1} von ${liste.length}`;
    const inhalt = b.querySelector(".blatt-inhalt");
    const teile = i === 0 && d.lesen !== false ? geschichteTeile(e, stufe) : [];
    const lt = (stufe === "34" ? e.lerntext34 : e.lerntext12) || {};
    let vorn = `<div class="nf-hinweis">🤫 <b>Stillarbeit:</b> ${i === 0 ? (teile.length ? "Lies die Geschichte genau. Dann bearbeite die Aufgaben." : "Lies jede Aufgabe genau.") : "Lies jede Aufgabe genau."} Arbeite leise und allein.</div>`;
    if (teile.length) vorn += `<div class="nf-geschichte">${lt.titel && lt.titel !== d.titel ? `<div class="nf-g-titel">📖 ${inline(lt.titel)}</div>` : ""}${teile.map(t => `<div class="md">${md(t)}</div>`).join("")}</div>`;
    if (inhalt) inhalt.insertAdjacentHTML("beforebegin", vorn);
    return b;
}
function notfallAnzahl(e, stufe){ return notfallDaten(e, stufe).length; }

// Lesetext für die Kinder: nur die Geschichte (ohne Lehrer-Hinweise), Abschnitte wie auf den Folien
function lesetextBlatt(e, stufe){
    const lt = (stufe === "34" ? e.lerntext34 : e.lerntext12) || {};
    let teile = [], fragen = [];
    if (window.sozialPraesentation) {
        const f = window.sozialPraesentation.folienBauen(e, stufe);
        teile = f.filter(x => x.typ === "geschichte").map(x => x.text);
        if (!teile.length) teile = String((f.find(x => x.typ === "fall") || {}).text || "").split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
        if (!teile.length) teile = String(lt.text || "").split(/\*\*\s*(Nach dem Vorlesen|Fragen zum Gespräch)/i)[0].split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);   // Lernangebot mit anderem Einstieg
        const fr = f.find(x => x.typ === "fragen");
        if (stufe === "34" && /Fragen zum Gespräch/i.test(lt.text || "")) {
            if (fr) fragen = fr.fragen.filter(q => q.art !== "aufgabe").map(q => q.text || q);
            else fragen = f.filter(x => x.typ === "denkrunde" && x.frage).map(x => x.frage);
        }
    } else {
        teile = String(lt.text || "").split(/\*\*\s*(Nach dem Vorlesen|Fragen zum Gespräch)/i)[0].split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
    }
    const blatt = document.createElement("div");
    blatt.className = "blatt lese " + (stufe === "34" ? "stufe34" : "stufe12 kl2");
    blatt.innerHTML =
        `<div class="blatt-kopf"><div class="blatt-titel">${inline(lt.titel || e.titel)}</div>` +
        `<div class="blatt-meta"><i class="fa-solid fa-tower-observation"></i> ${esc(window.BEREICH.name)} · Lesetext<br>${NEUES_LERNANGEBOT ? (stufe === "34" ? "Klasse 2" : "Klasse 1") : "Klasse " + (stufe === "34" ? "3/4" : "1/2")}</div></div>` +
        `<div class="lese-inhalt">${teile.map((t, i) => `<div class="lese-abschnitt">${teile.length > 1 ? `<span class="lese-nr">${i + 1}</span>` : ""}<div class="md">${md(t)}</div></div>`).join("")}
        ${fragen.length ? `<div class="lese-fragen"><b>Zum Nachdenken</b><ol>${fragen.map(q => `<li>${esc(q)}</li>`).join("")}</ol></div>` : ""}</div>` + FUSS;
    return blatt;
}
// „Das habe ich heute gelernt“: kurze Zusammenfassung, ein A4-Blatt pro Kind
function zusammenfassungDaten(e, stufe){
    let liste = (window.STUNDEN_MERKE || {})[e.ersetzt || e.id] || (window.STUNDEN_MERKE || {})[e.id];
    if (!liste || !liste.length) {   // eigene Stunden: aus Ziel und Übungen
        const ziel = (stufe === "34" ? e.ziel34 : e.ziel12) || e.ziel34 || e.ziel12 || "";
        const ue = (e.uebungen || []).filter(u => !u.fuer || u.fuer === "alle" || u.fuer === stufe).map(u => u["warum" + stufe] || u.warum || u.titel).filter(Boolean);
        liste = [ziel || e.titel, ...ue.slice(0, 4)];
    }
    const emoji = ((e.uebungen || []).find(u => u.emoji) || {}).emoji || "💡";
    return { kern: liste[0], punkte: liste.slice(1), emoji, woerter: Array.isArray(e.woerter) ? e.woerter.slice(0, 10) : [] };
}
function zusammenfassungBlatt(e, stufe){
    const d = zusammenfassungDaten(e, stufe);
    const wz = (window.STUNDEN_WERKZEUGE || {})[e.ersetzt || e.id] || (window.STUNDEN_WERKZEUGE || {})[e.id] || null;
    const lin = t => inline(t).replace(/_{5,}/g, '<span class="ln" style="min-width:45mm"></span>');
    const titel = (txt, sym) => `<div class="zus-abschnitt"><span>${sym}</span>${txt}</div>`;
    const haelfte = `<div class="zus-haelfte">
        <div class="zus-kopf"><span class="zus-emoji">${d.emoji}</span><div class="zus-titel"><small>${esc(window.BEREICH.name)} · Zusammenfassung für den Hefter</small><b>${inline(e.titel)}</b></div><div class="zus-name"><div><span>Name:</span><span class="ln"></span></div><div><span>Datum:</span><span class="ln"></span></div></div></div>
        <div class="zus-kern">${inline(d.kern)}</div>
        ${d.woerter.length ? `<div class="zus-woerter">${d.woerter.map(w => `<div><span>${w[0]}</span><b>${esc(w[1])}</b><span class="de">${esc(w[2])}</span></div>`).join("")}</div>` : ""}
        ${d.punkte.length ? titel("Das habe ich heute gelernt", "📌") + `<ul class="zus-punkte">${d.punkte.map(p => `<li>${lin(p)}</li>`).join("")}</ul>` : ""}
        ${wz && wz.w && wz.w.length ? titel("Meine Werkzeuge", "🧰") + `<div class="zus-wz">${wz.w.map(w => `<div class="zus-wz-k"><span class="sym">${w[0]}</span><div><b>${esc(w[1])}</b><span>${inline(w[2])}</span></div><span class="hak" title="ausprobiert"></span></div>`).join("")}</div><div class="zus-wz-hinweis">✔ Hake ab, welches Werkzeug du schon ausprobiert hast.</div>` : ""}
        ${wz && wz.satz ? `<div class="zus-satz"><b>${window.BEREICH && window.BEREICH.key === "lernangebot" ? "💡 So geht's:" : "💬 Mein Satz:"}</b> <span>${inline(wz.satz)}</span></div>` : ""}
        <div class="zus-auftrag"><b>🎯 Das probiere ich diese Woche aus:</b> ${wz && wz.auftrag ? `<span>${inline(wz.auftrag)}</span>` : '<span class="ln" style="flex:1;min-width:60mm"></span>'}
            <div class="zus-tage">${["Mo","Di","Mi","Do","Fr"].map(t => `<span><i></i>${t}</span>`).join("")}<em>geschafft?</em></div></div>
        <div class="zus-feld"><b>✏️ Das merke ich mir – schreibe oder male:</b><div class="linien"></div></div>
        <div class="zus-ich"><span>So gut kann ich das schon:</span><span class="gesichter"><span>😀</span><span>🙂</span><span>😐</span></span></div>
    </div>`;
    const blatt = document.createElement("div");
    blatt.className = "blatt zus " + (stufe === "34" ? "stufe34" : "stufe12");
    blatt.innerHTML = haelfte;
    return blatt;
}
// Schrift so groß wie möglich, ohne dass eine Hälfte überläuft
function zusammenfassungEinpassen(blatt){
    const h = blatt.querySelector(".zus-haelfte");
    const ok = () => h.scrollHeight <= h.clientHeight + 1;
    let lo = 10, hi = blatt.classList.contains("stufe34") ? 23 : 26;
    blatt.style.fontSize = hi + "pt";
    if (ok()) return;
    for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; blatt.style.fontSize = m + "pt"; if (ok()) lo = m; else hi = m; }
    blatt.style.fontSize = lo + "pt";
}

// Lesetext so groß wie möglich auf genau eine Seite
function leseEinpassen(blatt){
    let lo = 10, hi = blatt.classList.contains("stufe34") ? 23 : 26;
    blatt.style.fontSize = hi + "pt";
    if (passt(blatt)) return true;
    for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; blatt.style.fontSize = m + "pt"; if (passt(blatt)) lo = m; else hi = m; }
    blatt.style.fontSize = lo + "pt";
    return passt(blatt);
}

// Größte Schrift suchen, bei der alles auf genau eine Seite passt; der Rest der Seite
// geht an Malfelder bzw. gleichmäßig an die Abstände.
// passt: nichts ragt unten heraus – und keine Einkreis-Zeile ist zu breit
function passt(b){ return b.scrollHeight <= b.clientHeight + 1 && [...b.querySelectorAll(".ek-zeile")].every(z => z.scrollWidth <= z.clientWidth + 1); }
function einpassen(blatt){
    const [min, max] = blatt.classList.contains("kl1") ? [11, 20] : blatt.classList.contains("stufe12") ? [10, 19] : [9, 16];
    blatt.style.setProperty("--z", "1");
    blatt.style.fontSize = max + "pt";
    if (passt(blatt)) {
        blatt.classList.remove("zu-voll");
        // Noch Platz übrig und kein Malfeld? Dann bekommen die Kinder größere Schreibzeilen statt großer Lücken.
        if (!blatt.querySelector(".dehnbar")) {
            let zlo = 1, zhi = 1.9;
            for (let i = 0; i < 8; i++) {
                const m = (zlo + zhi) / 2;
                blatt.style.setProperty("--z", m.toFixed(3));
                if (passt(blatt)) zlo = m; else zhi = m;
            }
            // etwas Luft zwischen den Aufgaben behalten
            blatt.style.setProperty("--z", Math.max(1, zlo * 0.93).toFixed(3));
        }
        return true;
    }
    let lo = min, hi = max;
    for (let i = 0; i < 9; i++) {
        const m = (lo + hi) / 2;
        blatt.style.fontSize = m + "pt";
        if (passt(blatt)) lo = m; else hi = m;
    }
    blatt.style.fontSize = lo + "pt";
    const ok = passt(blatt);
    blatt.classList.toggle("zu-voll", !ok);
    return ok;
}
let schriftenBereit = null;
function schriften(){
    if (!schriftenBereit) schriftenBereit = Promise.race([
        Promise.all([document.fonts.load("700 16px Andika"), document.fonts.load("400 16px Andika"), document.fonts.load("900 16px Nunito"), document.fonts.load("400 16px \"Playwrite DE Grund\"")]).then(() => document.fonts.ready),
        new Promise(r => setTimeout(r, 2500))
    ]);
    return schriftenBereit;
}
// Blatt in einen Vorschau-Rahmen setzen (verkleinert dargestellt, gemessen in Originalgröße)
// Vorschau der Notfall-Blätter (nebeneinander, am Handy untereinander)
async function notfallVorschau(ziel, e, stufe, knopf){
    if (!ziel) return;
    if (ziel.dataset.stufe === stufe && ziel.innerHTML) { ziel.innerHTML = ""; ziel.dataset.stufe = ""; return; }
    ziel.dataset.stufe = stufe;
    ziel.innerHTML = "";
    const n = notfallAnzahl(e, stufe), blaetter = [];
    for (let i = 0; i < n; i++) {
        const r = document.createElement("div"); r.className = "vorschau";
        const b = notfallBlatt(e, stufe, i); r.appendChild(b); ziel.appendChild(r); blaetter.push([r, b]);
    }
    await schriften();
    blaetter.forEach(([r, b]) => { einpassen(b); const f = (r.clientWidth || 300) / b.offsetWidth; b.style.transform = `scale(${f})`; r.style.height = (b.offsetHeight * f) + "px"; });
}
async function vorschauZeigen(rahmen, e, stufe){
    rahmen.innerHTML = "";
    const blatt = blattBauen(e, stufe);
    rahmen.appendChild(blatt);
    const skalieren = () => {
        const w = rahmen.clientWidth || 300;
        const f = w / blatt.offsetWidth;
        blatt.style.transform = `scale(${f})`;
        rahmen.style.height = (blatt.offsetHeight * f) + "px";
    };
    skalieren();
    if (!rahmen._beobachter) { rahmen._beobachter = new ResizeObserver(() => { const b = rahmen.querySelector(".blatt"); if (b) { const f = rahmen.clientWidth / b.offsetWidth; b.style.transform = `scale(${f})`; rahmen.style.height = (b.offsetHeight * f) + "px"; } }); rahmen._beobachter.observe(rahmen); }
    let ok = einpassen(blatt);
    await schriften();
    if (rahmen.contains(blatt)) ok = einpassen(blatt);
    const status = rahmen.parentElement.querySelector(".vorschau-status");
    if (status) {
        status.className = "vorschau-status " + (ok ? "ok" : "voll");
        status.innerHTML = ok ? '<i class="fa-solid fa-check"></i> Passt genau auf eine A4-Seite'
                              : '<i class="fa-solid fa-triangle-exclamation"></i> Zu viel für eine Seite – bitte Aufgaben kürzen oder weglassen';
    }
    return ok;
}

/* ============================================================
   Stundenvorbereitung (Lehrkraft) und Druck
   ============================================================ */
function materialListe(text){
    const z = String(text || "").split("\n").map(s => s.trim()).filter(Boolean);
    return z.length ? "<ul>" + z.map(s => "<li>" + inline(s) + "</li>").join("") + "</ul>" : "<p>–</p>";
}
// Lernangebot: Verlauf passend zur gewählten Dauer (20, 30 … Minuten)
const LERN_D = () => window.BEREICH && window.BEREICH.key === "lernangebot" && window.lernVerlauf;
function mitDauer(e){ return LERN_D() ? Object.assign({}, e, { verlauf: window.lernVerlauf(e), dauer: window.lernDauer() }) : e; }
function verlaufTabelle(e, klasse, st){
    e = mitDauer(e);
    if (st) return `<table class="${klasse}"><tr><th style="width:14%">Min</th><th style="width:20%">Phase</th><th>Ablauf</th></tr>` +
        (e.verlauf || []).map(v => `<tr><td>${esc(v.zeit)}</td><td>${esc(v.phase)}</td><td>${inline(st === "12" ? v.k12 : v.k34)}</td></tr>`).join("") + "</table>";
    return `<table class="${klasse}"><tr><th>Min</th><th>Phase</th><th>${LABEL_12}</th><th>${LABEL_34}</th></tr>` +
        (e.verlauf || []).map(v => `<tr><td>${esc(v.zeit)}</td><td>${esc(v.phase)}</td><td>${inline(v.k12)}</td><td>${inline(v.k34)}</td></tr>`).join("") + "</table>";
}
// Kern-Übung (kern: ["12","34"]) kommt immer dran, alle anderen sind „Zusatz – wenn noch Zeit ist“.
// Stunden ohne Kern-Angabe (z. B. eigene) bleiben unverändert.
function hatKern(e, st){ return (e.uebungen || []).some(u => Array.isArray(u.kern) && (!st || u.kern.includes(st))); }
function istZusatz(e, u, st){
    if (!st) return !!(hatKern(e) && !(Array.isArray(u.kern) && u.kern.length));
    return hatKern(e, st) && !(Array.isArray(u.kern) && u.kern.includes(st));
}
window.istZusatz = istZusatz;
// Übungen einer Stufe: Kern zuerst, dann Zusatz
function uebungenFuer(e, st){
    const liste = (e.uebungen || []).filter(u => !st || !u.fuer || u.fuer === "alle" || u.fuer === st);
    return st ? [...liste.filter(u => !istZusatz(e, u, st)), ...liste.filter(u => istZusatz(e, u, st))] : liste;
}
window.uebungenFuer = uebungenFuer;
function lehrerHtml(e, st){
    if (e.nur34 && !st) st = "34";
    const kl = st === "12" ? (NEUES_LERNANGEBOT ? "Klasse 1" : "1/2") : st === "34" ? (NEUES_LERNANGEBOT ? "Klasse 2" : "3/4") : "";
    const zeig12 = !e.nur34 && st !== "34", zeig34 = st !== "12";
    return `<div class="lehrer-druck">
        <div class="ld-kopf"><div class="ld-meta">${esc(window.BEREICH.name)} · ${esc(e.kategorie)} · ${esc(mitDauer(e).dauer || 40)} Minuten · ${kl ? (NEUES_LERNANGEBOT ? kl : "Klasse " + kl) : (NEUES_LERNANGEBOT ? "Klasse 1 und 2" : "Klasse 1/2 und 3/4")}</div><h1>${esc(e.titel)}</h1></div>
        ${kl ? `<table><tr><th>Ziel</th></tr><tr><td>${inline(st === "12" ? e.ziel12 : e.ziel34)}</td></tr></table>` : `<table><tr><th style="width:50%">Ziel ${LABEL_12}</th><th>Ziel ${LABEL_34}</th></tr><tr><td>${inline(e.ziel12)}</td><td>${inline(e.ziel34)}</td></tr></table>`}
        <h2>Material</h2>${materialListe(e.material)}
        ${zeig12 ? (gemeinsam12() ? `<p style="font-size:9pt;color:#55636a"><strong>Arbeitsblatt ${LABEL_12} (ein Blatt für alle):</strong> Jede Aufgabe und jede Zeile vorlesen – die Farbsymbole zeigen die Zeile („Beim roten Kreis steht …“). Die Kinder malen, kreuzen Bilder an oder kreisen 👍/👎 bzw. ein Gesicht ein.</p>` : `<p style="font-size:9pt;color:#55636a"><strong>Arbeitsblatt Kl. 1:</strong> Aufgaben und Antworten vorlesen – die Farbsymbole zeigen die Zeile („Beim roten Kreis steht …“). Schreibaufgaben gibt es nur auf dem Blatt für Kl. 2.</p>`) : ""}
        <h2>Stundenverlauf</h2>${verlaufTabelle(e, "", st)}
        ${zeig12 && e.lerntext12?.text ? `<h2>Lerntext${kl ? "" : " " + LABEL_12}: ${esc(e.lerntext12.titel)}</h2><div class="md">${md(e.lerntext12.text)}</div>` : ""}
        ${zeig34 && e.lerntext34?.text ? `<h2>Lerntext${kl ? "" : " " + LABEL_34}: ${esc(e.lerntext34.titel)}</h2><div class="md">${md(e.lerntext34.text)}</div>` : ""}
        ${(() => {
            const ueb = u => `<div class="ld-uebung"><h3>${esc(u.titel)} <span class="ld-badge">${kl ? "" : "· " + (FUER[u.fuer] || "Alle")}${u.dauer ? " · " + esc(u.dauer) : ""}${!st && istZusatz(e, u) ? " · Zusatz" : ""}</span></h3><div class="md">${md(stufenText(u, st))}</div></div>`;
            const alle = uebungenFuer(e, st), kern = st ? alle.filter(u => !istZusatz(e, u, st)) : alle, zus = st ? alle.filter(u => istZusatz(e, u, st)) : [];
            return (kern.length ? "<h2>Übung</h2>" + kern.map(ueb).join("") : "") +
                (zus.length ? `<h2>Wenn noch Zeit ist (Zusatz)</h2><p style="font-size:9pt;color:#55636a">Nur wenn die Stunde gut läuft – die Stunde ist auch ohne diese Übungen vollständig.</p>` + zus.map(ueb).join("") : "");
        })()}
    </div>`;
}
function anzahlGemerkt(k){ const std = (k === "ab12" || k === "ab34" || k.startsWith("lese") || k.startsWith("not")) ? 9 : k.startsWith("zus") ? 9 : 1; try { const v = parseInt(localStorage.getItem("sozial_anz_" + k), 10); if (v > 0) return v; } catch (err) {} return std; }
function anzahlFeld(k){ return `<label class="druck-anzahl" title="Anzahl Exemplare"><input type="number" data-anzahl="${k}" min="1" max="40" value="${anzahlGemerkt(k)}" inputmode="numeric"><span>×</span></label>`; }
function druckAnzahl(k){
    const f = document.querySelector(`[data-anzahl="${k}"]`);
    const n = Math.max(1, Math.min(40, parseInt(f ? f.value : anzahlGemerkt(k), 10) || 1));
    try { localStorage.setItem("sozial_anz_" + k, n); } catch (err) {}
    return n;
}
function zusMitdrucken(){ try { return localStorage.getItem("sozial_zus_mit") !== "0"; } catch (err) { return true; } }
async function drucken(e, was){
    const ziel = document.getElementById("druck");
    ziel.innerHTML = "";
    if (was === "lese12" || was === "lese34") {
        const st = was.slice(4);
        const anzahl = druckAnzahl(was);
        const erstes = lesetextBlatt(e, st);
        ziel.appendChild(erstes);
        await schriften();
        leseEinpassen(erstes);
        for (let k = 1; k < anzahl; k++) ziel.appendChild(erstes.cloneNode(true));
    } else if (was === "zus12" || was === "zus34") {
        const st = was.slice(3), anzahl = druckAnzahl(was);
        const erstes = zusammenfassungBlatt(e, st);
        ziel.appendChild(erstes);
        await schriften();
        zusammenfassungEinpassen(erstes);
        for (let k = 1; k < anzahl; k++) ziel.appendChild(erstes.cloneNode(true));
    } else if (was === "not12" || was === "not34") {
        const st = was.slice(3), anzahl = druckAnzahl(was);
        const satz = [];
        for (let i = 0; i < notfallAnzahl(e, st); i++) { const b = notfallBlatt(e, st, i); ziel.appendChild(b); satz.push(b); }
        await schriften();
        const voll = satz.filter(b => !einpassen(b));
        if (voll.length && !confirm("Ein Notfall-Blatt ist zu voll für eine Seite und wird unten abgeschnitten. Trotzdem drucken?")) { ziel.innerHTML = ""; return; }
        // pro Kind ein Satz (Blatt 1, 2, 3 hintereinander) – so lässt er sich gleich zusammentackern
        for (let k = 1; k < anzahl; k++) satz.forEach(b => ziel.appendChild(b.cloneNode(true)));
    } else if (was === "regie12" || was === "regie34") {
        const st = was.slice(5);
        ziel.innerHTML = `<div class="lehrer-druck"><div class="ld-kopf"><div class="ld-meta">${esc(window.BEREICH.name)} · ${esc(e.kategorie)} · ${esc(mitDauer(e).dauer || 40)} Minuten · ${NEUES_LERNANGEBOT ? (st === "12" ? "Klasse 1" : "Klasse 2") : "Klasse " + (st === "12" ? "1/2" : "3/4")}</div><h1>${esc(e.titel)} – Schritt für Schritt</h1></div>${window.sozialRegie.bauen(mitDauer(e), st)}</div>`;
    } else if (was === "rituale") {
        ziel.innerHTML = `<div class="lehrer-druck"><div class="ld-kopf"><div class="ld-meta">Sozialtraining · gilt für jede Stunde</div><h1>Feste Rituale</h1></div><div class="md">${md(rituale())}</div></div>`;
    } else {
        const st = /^(lehrer|alles)(12|34)$/.test(was) ? was.slice(-2) : "";
        if (/^(lehrer|alles)/.test(was)) ziel.insertAdjacentHTML("beforeend", lehrerHtml(e, st));
        const alles = /^alles/.test(was);
        const blaetter = [];
        if (was === "ab12" || (gemeinsam12() && (was === "ab1" || was === "ab2")) || (alles && st !== "34" && !e.nur34)) blaetter.push([blattBauen(e, "12"), druckAnzahl("ab12")]);
        else if (was === "ab1") blaetter.push([blattBauen(e, "1"), druckAnzahl("ab1")]);
        else if (was === "ab2") blaetter.push([blattBauen(e, "2"), druckAnzahl("ab2")]);
        if (was === "ab34" || (alles && st !== "12")) blaetter.push([blattBauen(e, "34"), druckAnzahl("ab34")]);
        blaetter.forEach(([b]) => ziel.appendChild(b));
        await schriften();
        const voll = blaetter.filter(([b]) => !einpassen(b));
        if (voll.length && !confirm("Ein Arbeitsblatt ist zu voll für eine Seite und wird unten abgeschnitten. Trotzdem drucken?")) { ziel.innerHTML = ""; return; }
        blaetter.forEach(([b, n]) => { let nach = b; for (let k = 1; k < n; k++) { const c = b.cloneNode(true); nach.after(c); nach = c; } });
        // Zusammenfassung für den Hefter gleich mit – so viele wie Arbeitsblätter
        if (zusMitdrucken() && blaetter.length) {
            const stufen = [];
            blaetter.forEach(([b, n]) => { const st = b.classList.contains("stufe34") ? "34" : "12"; const vorh = stufen.find(x => x[0] === st); if (vorh) vorh[1] += n; else stufen.push([st, n]); });
            for (const [st, n] of stufen) {
                if (st === "12" && e.nur34) continue;
                const z = zusammenfassungBlatt(e, st);
                ziel.appendChild(z);
                await schriften();
                zusammenfassungEinpassen(z);
                for (let k = 1; k < n; k++) ziel.appendChild(z.cloneNode(true));
            }
        }
    }
    const titel = document.title;
    document.title = (e ? e.titel : "Rituale") + ({ lese12: " – Lesetext Kl. 1-2", lese34: " – Lesetext Kl. 3-4", regie12: " – Ablauf Kl. 1-2", regie34: " – Ablauf Kl. 3-4", lehrer12: " – Vorbereitung Kl. 1-2", lehrer34: " – Vorbereitung Kl. 3-4", alles12: " – Kl. 1-2", alles34: " – Kl. 3-4", ab1: " – AB Kl. 1", ab2: " – AB Kl. 2", ab12: " – AB Kl. 1-2", ab34: " – AB Kl. 3-4", zus12: " – Zusammenfassung Kl. 1-2", zus34: " – Zusammenfassung Kl. 3-4", not12: " – Notfall-Stillarbeit Kl. 1-2", not34: " – Notfall-Stillarbeit Kl. 3-4" }[was] || "");
    window.addEventListener("afterprint", () => { ziel.innerHTML = ""; document.title = titel; }, { once: true });
    setTimeout(() => window.print(), 60);
}

/* ============================================================
   Jahresplan – Datumshilfen
   ============================================================ */
function tag(iso){ const [j, m, t] = iso.split("-").map(Number); return new Date(Date.UTC(j, m - 1, t)); }
function iso(d){ return d.toISOString().slice(0, 10); }
function montag(d){ const x = new Date(d); const w = (x.getUTCDay() + 6) % 7; x.setUTCDate(x.getUTCDate() - w); return x; }
function heuteUtc(){ const n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); }
function kw(d){ const x = new Date(d); x.setUTCDate(x.getUTCDate() + 3 - ((x.getUTCDay() + 6) % 7)); const j = new Date(Date.UTC(x.getUTCFullYear(), 0, 4)); return 1 + Math.round(((x - j) / 864e5 - 3 + ((j.getUTCDay() + 6) % 7)) / 7); }
function kurzDatum(d){ return String(d.getUTCDate()).padStart(2, "0") + "." + String(d.getUTCMonth() + 1).padStart(2, "0") + "."; }
function plan(){
    if (!DATEN.jahresplan || !DATEN.jahresplan.start) {
        const s = montag(heuteUtc()), en = new Date(s); en.setUTCDate(en.getUTCDate() + 7 * 35);
        DATEN.jahresplan = { start: iso(s), ende: iso(en), wochen: {} };
    }
    if (!DATEN.jahresplan.wochen || Array.isArray(DATEN.jahresplan.wochen)) DATEN.jahresplan.wochen = {};
    planReparieren(DATEN.jahresplan);
    if (!autoSchiebenGelaufen && mitPlan()) { autoSchiebenGelaufen = true; setTimeout(autoVerschieben, 0); }
    return DATEN.jahresplan;
}
// Leere Einträge kamen früher vom Server als [] statt {} zurück. In ein [] eingetragene Werte gehen beim
// Speichern verloren (JSON kennt keine benannten Felder an Listen) – deshalb hier immer in Objekte umwandeln.
function alsObjekt(x){
    if (x && typeof x === "object" && !Array.isArray(x)) return x;
    const o = {};
    if (Array.isArray(x)) Object.keys(x).forEach(k => { if (!/^\d+$/.test(k)) o[k] = x[k]; });
    return o;
}
let autoSchiebenGelaufen = false;
/* Nicht gehaltene Stunden automatisch weiterschieben: Ist eine Woche vorbei und die Stunde einer Klasse
   steht noch auf ○ offen (oder ✗ ausgefallen), rückt sie in die nächste Schulwoche – die folgenden Stunden
   rücken je eine Woche nach. Gilt ab der Woche, in der es eingeschaltet wurde (ältere Wochen bleiben unberührt). */
function autoVerschieben(){
    const p = plan(), heute = iso(montag(heuteUtc()));
    if (!p.autoSchiebenAb) { p.autoSchiebenAb = heute; planSpeichern(); return; }
    const vorher = JSON.stringify(p.wochen), erg = [];
    planWochen().map(iso).filter(d => d >= p.autoSchiebenAb && d <= heute).forEach(d => {
        planKlassen().forEach(kl => {
            const w = p.wochen[d] || {}, x = klasseInWoche(w, kl), roh = w.klassen && w.klassen[kl.id];
            // laufende Woche: nur, was schon als ausgefallen markiert ist (z. B. Vertretung in „Mein Tag“)
            if (w.frei || (roh && roh.nichtSchieben) || !(x.status === "ausgefallen" || (x.status === "" && d < heute))) return;
            const id = einheitFuer(w, kl), n = folgeWochen(d)[0];
            if (!id) return;
            if (n && einheitFuer(p.wochen[n] || {}, kl) === id) {   // steht schon in der nächsten Woche → nur als verschoben markieren
                const r = w.klassen = w.klassen || {}; const y = r[kl.id] = r[kl.id] || {}; y.status = "verschoben"; return;
            }
            if (!kannVerschieben(d, kl)) return;
            const r = stundeVerschieben(d, kl.id);
            if (r) erg.push({ d, kl, r });
        });
    });
    if (!erg.length) return;
    planSpeichern();
    if (location.hash.startsWith("#jahresplan") || location.hash.startsWith("#jahresplan")) zeigeJahresplanBehalten();
    hinweisRueckgaengig("⏭ Automatisch verschoben (nicht gehalten): " + erg.map(e => `${e.kl.name} „${e.r.titel}“ → KW ${e.r.kw}`).join(" · "), () => {
        p.wochen = JSON.parse(vorher);
        erg.forEach(e => { const w = p.wochen[e.d] = p.wochen[e.d] || {}; w.klassen = w.klassen || {}; (w.klassen[e.kl.id] = w.klassen[e.kl.id] || {}).nichtSchieben = true; });
        planSpeichern(); if (location.hash.startsWith("#jahresplan")) zeigeJahresplanBehalten();
    });
}
function hinweisRueckgaengig(text, rueck){
    const alt = document.getElementById("autoHinweis"); if (alt) alt.remove();
    const d = document.createElement("div"); d.id = "autoHinweis";
    d.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:60;background:var(--nacht,#16324a);color:#fff;padding:12px 16px;border-radius:14px;font-weight:800;box-shadow:0 10px 30px rgba(0,0,0,.25);max-width:min(92vw,720px);display:flex;gap:12px;align-items:center;flex-wrap:wrap";
    d.innerHTML = `<span style="flex:1;min-width:200px">${esc(text)}</span><button class="btn klein" data-r="1">Rückgängig</button><button class="btn klein" data-x="1">OK</button>`;
    d.querySelector("[data-r]").onclick = () => { rueck(); d.remove(); toast("Rückgängig gemacht"); };
    d.querySelector("[data-x]").onclick = () => d.remove();
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 20000);
}
function planReparieren(p){
    if (!p || p._repariert) return;
    Object.keys(p.wochen).forEach(k => {
        const w = p.wochen[k] = alsObjekt(p.wochen[k]);
        if ("klassen" in w) { w.klassen = alsObjekt(w.klassen); Object.keys(w.klassen).forEach(id => w.klassen[id] = alsObjekt(w.klassen[id])); }
        if ("einheiten" in w) w.einheiten = alsObjekt(w.einheiten);
    });
    Object.defineProperty(p, "_repariert", { value: true, enumerable: false, configurable: true });
}
function planWochen(){
    const p = plan(), liste = [];
    let d = montag(tag(p.start)); const ende = tag(p.ende);
    while (d <= ende && liste.length < 60) { liste.push(new Date(d)); d.setUTCDate(d.getUTCDate() + 7); }
    return liste;
}
let planTimer = null;
function planSpeichern(){
    const st = document.getElementById("planStatus");
    if (st) { st.className = "speicherstatus"; st.textContent = "Speichert …"; }
    clearTimeout(planTimer);
    planTimer = setTimeout(async () => {
        try {
            await senden({ aktion: "jahresplan_speichern", jahresplan: DATEN.jahresplan });
            const s = document.getElementById("planStatus");
            if (s) { s.className = "speicherstatus ok"; s.innerHTML = '<i class="fa-solid fa-check"></i> Gespeichert'; }
        } catch (err) {
            const s = document.getElementById("planStatus");
            if (s) { s.className = "speicherstatus fehler"; s.textContent = err.message; }
            toast(err.message, true);
        }
    }, 700);
}
// Kasten „Diese Woche“: Thema je Stufe, Öffnen und Abhaken je Klasse
function dieseWocheZeigen(dw){
    const ziel = document.getElementById("dieseWoche");
    if (!ziel) return;
    const w = dw.eintrag, k = iso(dw.datum), klassen = planKlassen();
    const stufen = [...new Set(klassen.map(x => x.stufe))];
    const zeilen = jeKlasse() ? klassen.map(x => {   // je Klasse eigenes Thema
        const y = klasseInWoche(w, x), e = y.einheit ? finde(y.einheit) : null, st2 = y.status;
        return `<div class="dw-zeile"><span class="chip ${x.stufe === "34" ? "gold" : ""}">${esc(x.name)}</span>
            <span class="dw-thema">${e ? (y.fortsetzung ? "↻ " : "") + esc(e.titel) : '<i style="color:var(--grau)">noch kein Thema</i>'}</span>
            ${e ? `<a class="btn klein blau" href="#stunde/${encodeURIComponent(e.id)}">Öffnen</a>` : `<a class="btn klein" href="#jahresplan">Planen</a>`}
            <span class="dw-klassen"><button class="kl-status ${st2 || "offen"}" data-dwkl="${esc(x.id)}" title="${esc(x.name)}: ${STATUS[st2].text} – tippen zum Ändern">${STATUS[st2].zeichen}</button></span></div>`;
    }).join("") : (stufen.length ? stufen : ["12", "34"]).map(st => {
        const e = finde(stufenThema(w, st));
        const kl = klassen.filter(x => x.stufe === st);
        return `<div class="dw-zeile"><span class="chip ${st === "34" ? "gold" : ""}">${NEUES_LERNANGEBOT ? (st === "34" ? "Klasse 2" : "Klasse 1") : "Kl. " + (st === "34" ? "3/4" : "1/2")}</span>
            <span class="dw-thema">${e ? esc(e.titel) : '<i style="color:var(--grau)">noch kein Thema</i>'}</span>
            ${e ? `<a class="btn klein blau" href="#stunde/${encodeURIComponent(e.id)}">Öffnen</a>` : `<a class="btn klein" href="#jahresplan">Planen</a>`}
            <span class="dw-klassen">${kl.map(x => { const st2 = klasseInWoche(w, x).status; return `<button class="kl-status ${st2 || "offen"}" data-dwkl="${esc(x.id)}" title="${esc(x.name)}: ${STATUS[st2].text} – tippen zum Ändern">${STATUS[st2].zeichen}</button><span class="dw-kl-name">${esc(x.name)}</span>`; }).join("")}</span></div>
            ${kl.map(x => { const y = klasseInWoche(w, x), ee = y.einheit && y.einheit !== stufenThema(w, st) ? finde(y.einheit) : null;
                return ee ? `<div class="dw-anders">${y.fortsetzung ? "↻" : "↪"} <b>${esc(x.name)}</b>: ${y.fortsetzung ? "Fortsetzung" : "stattdessen"} „${esc(ee.titel)}“ <a class="btn klein" href="#stunde/${encodeURIComponent(ee.id)}">Öffnen</a></div>` : ""; }).join("")}`;
    }).join("");
    const abstand = Math.round((dw.datum - montag(heuteUtc())) / (7 * 864e5));
    const name = { "-1": "Letzte Woche", "0": "Diese Woche", "1": "Nächste Woche", "2": "Übernächste Woche" }[abstand] || (abstand > 0 ? "In " + abstand + " Wochen" : "Vor " + (-abstand) + " Wochen");
    ziel.innerHTML = `<div class="diese-woche">
        <i class="fa-solid fa-calendar-day" style="font-size:26px;color:var(--gold)"></i>
        <div class="dw-text"><div class="dw-kopf"><button class="btn klein" data-dwnav="-1" title="Woche davor"><i class="fa-solid fa-chevron-left"></i></button><span>${name} <small style="display:inline">· KW ${kw(dw.datum)} · ab ${kurzDatum(dw.datum)}${w.notiz ? " · " + esc(w.notiz) : ""}</small></span><button class="btn klein" data-dwnav="1" title="Nächste Woche"><i class="fa-solid fa-chevron-right"></i></button>${abstand ? `<button class="btn klein" data-dwnav="0">Diese Woche</button>` : ""}</div>
            ${w.frei ? `<div class="dw-zeile"><span class="dw-thema"><i class="fa-solid fa-umbrella-beach" style="color:var(--gold)"></i> Ferien / fällt aus</span><a class="btn klein" href="#jahresplan">Jahresplan</a></div>` : zeilen}
            ${klassen.length ? `<small style="margin-top:6px">Tippen: ○ offen → ✓ gehalten → ◐ angefangen (geht nächste Woche weiter) → ✗ ausgefallen (nachholen) → – entfällt</small>` : ""}</div></div>`;
    ziel.querySelectorAll("[data-dwkl]").forEach(b => b.addEventListener("click", () => {
        const p = plan(), woche = p.wochen[k] = p.wochen[k] || {};
        if (!woche.klassen) { woche.klassen = {}; if (woche.erledigt) planKlassen().forEach(x => woche.klassen[x.id] = { status: "gehalten" }); }
        const x = woche.klassen[b.dataset.dwkl] = woche.klassen[b.dataset.dwkl] || {};
        klassenStatusSetzen(k, b.dataset.dwkl, naechsterStatus(x.status));
        planSpeichern();
        dieseWocheZeigen({ ...dw, eintrag: woche });
    }));
    ziel.querySelectorAll("[data-dwnav]").forEach(b => b.addEventListener("click", () => {
        const n = +b.dataset.dwnav, d = n ? new Date(dw.datum) : montag(heuteUtc());
        if (n) d.setUTCDate(d.getUTCDate() + 7 * n);
        dwWoche = iso(d);
        dieseWocheZeigen(wocheFuer(d));
    }));
}
// Kasten „Diese Woche“: angezeigte Woche (zum Blättern)
let dwWoche = null;
function wocheFuer(d){ return { datum: d, eintrag: (DATEN.jahresplan && DATEN.jahresplan.wochen[iso(d)]) || {}, diese: +d === +montag(heuteUtc()) }; }
// Welche Stunde ist diese (oder die nächste offene) Woche dran?
function aktuelleWoche(){
    if (!DATEN.jahresplan) return null;
    const heute = montag(heuteUtc());
    for (const d of planWochen()) {
        if (d < heute) continue;
        const w = DATEN.jahresplan.wochen[iso(d)];
        if (w && !w.frei && wochenThemen(w).length && (+d === +heute || !w.erledigt)) return { datum: d, eintrag: w, einheit: finde(wochenThemen(w)[0]), diese: +d === +heute };
    }
    return null;
}
function planVerwendung(e){
    if (!DATEN.jahresplan) return [];
    const ids = [e.id, e.ersetzt].filter(Boolean);
    return planWochen().filter(d => { const w = DATEN.jahresplan.wochen[iso(d)]; return w && wochenThemen(w).some(x => ids.includes(x)); });
}

/* ============================================================
   Ansichten
   ============================================================ */
let editor = null;   // { entwurf, geaendert, quelleId }
let ignoriereHash = false;

function reiterSetzen(name){
    document.querySelectorAll(".reiter a").forEach(a => a.classList.toggle("aktiv", a.dataset.reiter === name));
}
function route(){
    if (ignoriereHash) { ignoriereHash = false; return; }
    const [ansicht, id] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (window.LT_FREIGABE && (ansicht !== "stunde" || id !== window.LT_FREIGABE.id)) { ignoriereHash = false; location.replace("#stunde/" + encodeURIComponent(window.LT_FREIGABE.id)); return zeigeStunde(window.LT_FREIGABE.id); }
    if (editor && editor.geaendert && ansicht !== "bearbeiten" && ansicht !== "neu") {
        if (!confirm("Deine Änderungen sind noch nicht gespeichert. Trotzdem verlassen?")) {
            ignoriereHash = true; history.back(); return;
        }
    }
    if (ansicht !== "bearbeiten" && ansicht !== "neu") editor = null;
    window.scrollTo(0, 0);
    if (ansicht === "stunde") return zeigeStunde(id);
    if (ansicht === "bearbeiten") return zeigeEditor(id);
    if (ansicht === "neu") return zeigeEditor(null);
    if (ansicht === "jahresplan") return zeigeJahresplan();
    if (ansicht === "rituale") return zeigeRituale();
    if (ansicht === "konflikte" && window.sozialKonflikt){ reiterSetzen("konflikte"); return window.sozialKonflikt.zeigen(inhalt); }
    if (ansicht === "methoden" && window.lernMethoden) { reiterSetzen("methoden"); return window.lernMethoden.zeigen(inhalt, id); }
    if (ansicht === "tafel" && window.lernTafel) { reiterSetzen("tafel"); return window.lernTafel.uebersicht(inhalt); }
    zeigeBibliothek();
}
window.addEventListener("hashchange", route);
// Zu einer Ansicht wechseln – auch wenn die Adresse gleich bleibt, wird neu gezeichnet
function gehe(hash){ if (location.hash === hash) route(); else location.hash = hash; }
window.addEventListener("beforeunload", ev => { if (editor && editor.geaendert) { ev.preventDefault(); ev.returnValue = ""; } });

/* ---------- Link für eine Kollegin (nur diese eine Stunde, ohne Konto) ---------- */
async function teilenApi(daten){
    const a = await fetch("teilen.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(daten) });
    const j = await a.json().catch(() => ({ ok: false, fehler: "Keine Antwort von teilen.php." }));
    if (!j.ok) throw new Error(j.fehler || "Das hat nicht geklappt."); return j;
}
async function teilenZeigen(e){
    const box = document.getElementById("teilen-box"); if (!box) return;
    box.hidden = false;
    const zeichne = async (neu) => {
        let liste = [];
        try { liste = (await teilenApi({ aktion: "liste", bereich: window.LT_BEREICH, id: e.id })).liste || []; } catch (x) {}
        const zeile = f => `<div class="teilen-zeile"><code>${esc(f.url)}</code><span class="chip">${f.bis ? "bis " + esc(f.bis.split("-").reverse().join(".")) : "unbegrenzt"}</span>
            <button class="btn" data-kopie="${esc(f.url)}"><i class="fa-solid fa-copy"></i> Kopieren</button>${navigator.share ? `<button class="btn" data-share="${esc(f.url)}"><i class="fa-solid fa-share-nodes"></i> Senden</button>` : ""}
            <button class="btn rot" data-weg="${esc(f.token)}" title="Link löschen – danach funktioniert er nicht mehr"><i class="fa-solid fa-trash"></i></button></div>`;
        box.innerHTML = `<h2><i class="fa-solid fa-share-nodes"></i> Link für eine Kollegin</h2>
            <p class="ed-hilfe" style="margin:0 0 10px">Wer den Link öffnet, sieht <b>nur diese Stunde</b> – mit Präsentation, Tafel-Übungen, Filmen und Druck. Ohne Anmeldung, ohne deine anderen Stunden, und es kann nichts gespeichert oder verändert werden.</p>
            <div class="knopfleiste"><select id="teilen-tage"><option value="7">gültig 1 Woche</option><option value="30" selected>gültig 1 Monat</option><option value="180">gültig ½ Jahr</option><option value="0">ohne Ablauf</option></select>
                <button class="btn gold" id="teilen-neu"><i class="fa-solid fa-link"></i> Neuen Link erstellen</button></div>
            ${neu ? `<div class="teilen-neu">✅ Link erstellt${neu.kopiert ? " und kopiert" : ""} – einfach in eine Nachricht einfügen.</div>` : ""}
            ${liste.length ? `<div class="teilen-liste">${liste.map(zeile).join("")}</div>` : ""}`;
        box.querySelector("#teilen-neu").onclick = async () => {
            try { const j = await teilenApi({ aktion: "erstellen", bereich: window.LT_BEREICH, id: e.id, titel: e.titel, tage: parseInt(box.querySelector("#teilen-tage").value, 10) || 0 });
                let kopiert = false; try { await navigator.clipboard.writeText(j.url); kopiert = true; } catch (x) {}
                zeichne({ kopiert }); } catch (x) { alert(x.message); } };
        box.querySelectorAll("[data-kopie]").forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.kopie); b.innerHTML = '<i class="fa-solid fa-check"></i> Kopiert'; } catch (x) { prompt("Link kopieren:", b.dataset.kopie); } });
        box.querySelectorAll("[data-share]").forEach(b => b.onclick = () => navigator.share({ title: e.titel, text: `Stunde „${e.titel}“ aus meinem Leuchtturm:`, url: b.dataset.share }).catch(() => {}));
        box.querySelectorAll("[data-weg]").forEach(b => b.onclick = async () => { if (!confirm("Diesen Link löschen? Er funktioniert dann nicht mehr.")) return; try { await teilenApi({ aktion: "loeschen", token: b.dataset.weg }); zeichne(); } catch (x) { alert(x.message); } });
    };
    await zeichne();
    box.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ---------- Bibliothek ---------- */
let filterText = "", filterKat = "", filterOhne = false;
function zeigeBibliothek(){
    reiterSetzen("bibliothek");
    const kats = [...new Set([...KATEGORIEN, ...alleEinheiten().map(e => e.kategorie).filter(Boolean)])];
    inhalt.innerHTML = `
        <div id="dieseWoche"></div>
        ${window.LT_BEREICH === "lernangebot" ? `<a href="lernangebot-stunde.php" class="hinweis" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit;background:#eef6ea;border:2px solid #2f6a3b"><span style="font-size:2.2rem">✏️</span><span style="flex:1"><b style="font-size:1.15rem">Neu: Übungsstunde Deutsch – eine volle Stunde an der Tafel</b><br>Klasse 1–4 (auch gemischt): Wiederholen, Ella erklärt, Üben in 3 Runden, Ella-Duell, Abschluss. Die Aufgaben sind jedes Mal neu.</span><i class="fa-solid fa-arrow-right"></i></a>` : ""}
        ${window.BEREICH.key === "vertretung" ? `<a href="vertretung-karte.php" class="hinweis" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit;background:#f3e8cc;border:2px solid #3f3322"><span style="font-size:2.2rem">🗺️</span><span style="flex:1"><b style="font-size:1.15rem">Die Schatzkarte – Vertretung ganz ohne Vorbereitung</b><br>Klasse, Zeit und Stimmung antippen – die Karte mit Stationen entsteht von selbst. Nichts drucken, alles an der Tafel.</span><i class="fa-solid fa-arrow-right"></i></a>` : ""}
        ${window.LT_BEREICH === "lernangebot" && !(DATEN.jahresplan && Object.keys(DATEN.jahresplan.wochen || {}).length) ? `<div class="hinweis" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span style="flex:1 1 300px"><i class="fa-solid fa-seedling"></i> <b>So geht’s:</b> Fertige Stunde wählen und in den <a href="#jahresplan">Jahresplan</a> eintragen – oder im <a href="#methoden">Planer</a> eine eigene Stunde aus Methoden bauen. Für zwischendurch: <a href="#tafel">Tafel-Übungen</a> und der <a href="lernangebot-generator.php">Arbeitsblatt-Generator</a>.</span></div>` : ""}
        <div class="werkzeug">
            <input type="search" id="suche" placeholder="Stunde suchen …" value="${esc(filterText)}">
            <select id="filterKat"><option value="">Alle Themen</option>${kats.map(k => `<option ${k === filterKat ? "selected" : ""}>${esc(k)}</option>`).join("")}</select>
            ${window.BEREICH.key !== "sozial" ? `<label class="ed-check" style="margin:0;background:white;border-radius:10px;padding:0 14px;display:flex;align-items:center;gap:8px;white-space:nowrap;width:auto"><input type="checkbox" id="nurOhne" style="width:auto;margin:0" ${filterOhne ? "checked" : ""}> nur ohne Vorbereitung</label>
            <button class="btn blau" id="zufall"><i class="fa-solid fa-dice"></i> Zufallsstunde</button>` : ""}
            <a class="btn gold" href="#neu"><i class="fa-solid fa-plus"></i> Neue Stunde</a>
        </div>
        <div id="kartenListe"></div>`;
    if (mitPlan()) {
        // Startwoche: zuletzt angesehene Woche, am Wochenende die nächste Woche, sonst die aktuelle bzw. nächste geplante
        let dw = null;
        if (dwWoche) dw = wocheFuer(tag(dwWoche));
        else if ([0, 6].includes(heuteUtc().getUTCDay())) { const d = montag(heuteUtc()); d.setUTCDate(d.getUTCDate() + 7); dw = wocheFuer(d); }
        else dw = aktuelleWoche() || wocheFuer(montag(heuteUtc()));
        plan(); dieseWocheZeigen(dw);
    }
    const liste = () => {
        const q = filterText.toLowerCase();
        const alle = alleEinheiten().filter(e => (!filterKat || e.kategorie === filterKat) && (!filterOhne || e.ohneVorbereitung) &&
            (!q || [e.titel, e.kategorie, e.ziel12, e.ziel34, e.lerntext12?.titel, e.lerntext34?.titel].join(" ").toLowerCase().includes(q))).sort(katSort);
        const ziel = document.getElementById("kartenListe");
        if (!alle.length) { ziel.innerHTML = '<div class="leer">Keine Stunde gefunden.</div>'; return; }
        let html = "", letzte = null;
        for (const e of alle) {
            if (e.kategorie !== letzte) { if (letzte !== null) html += "</div>"; html += `<div class="kat-titel">${esc(e.kategorie || "Ohne Thema")}</div><div class="karten">`; letzte = e.kategorie; }
            const geplant = planVerwendung(e);
            html += `<a class="einheit-karte" href="#stunde/${encodeURIComponent(e.id)}">
                <div class="chips">${artChip(e)}${e.nur34 ? `<span class="chip gold">${NEUES_LERNANGEBOT ? "nur Klasse 2" : "nur Kl. 3/4"}</span>` : ""}${e.ohneVorbereitung ? '<span class="chip gruen"><i class="fa-solid fa-bolt"></i> ohne Vorbereitung</span>' : ""}${window.sozialLesezeichen ? window.sozialLesezeichen.fuer(e).map(x => `<span class="chip gold" title="Angefangen am ${esc(x.datum || "")} – beim Starten kannst du dort weitermachen">🔖 ${x.klasse ? esc(x.klasse) + ": " : ""}weiter bei ${esc(x.stelle || "")}</span>`).join("") : ""}${geplant.length ? `<span class="chip gold"><i class="fa-solid fa-calendar-check"></i> KW ${geplant.map(kw).join(", ")}</span>` : ""}${vorherIds(e).length ? `<span class="chip" title="Baut auf diesen Stunden auf">🔗 nach ${vorherIds(e).map(id => "„" + esc(finde(id).titel) + "“").join(", ")}</span>` : ""}</div>
                <h3>${esc(e.titel)}</h3>
                ${e.nur34 ? "" : `<p><strong>${esc(LABEL_12)}:</strong> ${esc(e.ziel12)}</p>`}<p><strong>${esc(LABEL_34)}:</strong> ${esc(e.ziel34)}</p></a>`;
        }
        ziel.innerHTML = html + "</div>";
    };
    liste();
    document.getElementById("suche").addEventListener("input", ev => { filterText = ev.target.value; liste(); });
    document.getElementById("filterKat").addEventListener("change", ev => { filterKat = ev.target.value; liste(); });
    const nurOhne = document.getElementById("nurOhne");
    if (nurOhne) nurOhne.addEventListener("change", ev => { filterOhne = ev.target.checked; liste(); });
    const zufall = document.getElementById("zufall");
    if (zufall) zufall.addEventListener("click", () => {
        const pool = alleEinheiten().filter(e => (!filterKat || e.kategorie === filterKat) && (!filterOhne || e.ohneVorbereitung));
        if (!pool.length) { toast("Keine Stunde passt zum Filter.", true); return; }
        location.hash = "#stunde/" + encodeURIComponent(pool[Math.floor(Math.random() * pool.length)].id);
    });
}

/* ---------- Detail ---------- */
function zeigeStunde(id){
    reiterSetzen("bibliothek");
    const e = finde(id);
    if (!e) { inhalt.innerHTML = '<div class="leer">Diese Stunde gibt es nicht (mehr). <a href="#bibliothek">Zur Übersicht</a></div>'; return; }
    const wochen = planWochen();
    const heute = montag(heuteUtc());
    const kommende = wochen.filter(d => d >= heute);
    const geplant = planVerwendung(e);
    const bearbeitenKnopf = e._art === "vorlage"
        ? `<a class="btn nacht" href="#bearbeiten/${encodeURIComponent(e.id)}"><i class="fa-solid fa-pen"></i> Anpassen</a>`
        : `<a class="btn nacht" href="#bearbeiten/${encodeURIComponent(e.id)}"><i class="fa-solid fa-pen"></i> Bearbeiten</a>`;
    const loeschKnopf = e._art === "eigen" ? `<button class="btn rot" id="loeschen"><i class="fa-solid fa-trash"></i> Löschen</button>`
        : e._art === "angepasst" ? `<button class="btn rot" id="loeschen"><i class="fa-solid fa-rotate-left"></i> Original wiederherstellen</button>` : "";
    const kernChip = u => { if (!hatKern(e)) return ""; const k = Array.isArray(u.kern) ? u.kern : [];
        const gilt = ["12", "34"].filter(st => !e.nur34 || st === "34").filter(st => !u.fuer || u.fuer === "alle" || u.fuer === st);
        const kernFuer = gilt.filter(st => k.includes(st)), zusFuer = gilt.filter(st => !k.includes(st));
        const n = x => x === "12" ? LABEL_12 : LABEL_34;
        return (kernFuer.length ? `<span class="chip kern">★ Kern${gilt.length > 1 && kernFuer.length < gilt.length ? " " + kernFuer.map(n).join(", ") : ""}</span>` : "") +
            (zusFuer.length ? `<span class="chip zusatz">Zusatz${gilt.length > 1 && zusFuer.length < gilt.length ? " " + zusFuer.map(n).join(", ") : ""} – wenn Zeit ist</span>` : ""); };
    const uebungen = (e.uebungen || []).map(u => `<div class="uebung"><div class="uebung-kopf"><strong>${esc(u.titel)}</strong>
        <span class="chip ${u.fuer === "34" ? "gold" : u.fuer === "12" ? "" : "gruen"}">${FUER[u.fuer] || "Alle"}</span>${u.dauer ? `<span class="chip">${esc(u.dauer)}</span>` : ""}${kernChip(u)}</div><div class="md">${md(u.text)}</div></div>`).join("");

    inhalt.innerHTML = `
        <div class="detail-kopf">
            <div class="titel"><a href="#bibliothek" style="color:var(--grau);font-weight:800;text-decoration:none"><i class="fa-solid fa-arrow-left"></i> Alle Stunden</a>
                <div style="margin-top:8px">${artChip(e)} ${e.nur34 ? `<span class="chip gold">${NEUES_LERNANGEBOT ? "nur Klasse 2" : "nur Kl. 3/4"}</span> ` : ""}${e.ohneVorbereitung ? '<span class="chip gruen"><i class="fa-solid fa-bolt"></i> ohne Vorbereitung</span> ' : ""}<span class="chip">${esc(e.kategorie)}</span> <span class="chip">${esc(e.dauer || 40)} Min</span>
                ${geplant.length ? `<span class="chip gold"><i class="fa-solid fa-calendar-check"></i> geplant KW ${geplant.map(kw).join(", ")}</span>` : ""}
                ${(() => { if (!DATEN.jahresplan) return ""; const ids = [e.id, e.ersetzt].filter(Boolean);
                    const st = klassenStand(), mit = st.filter(x => x.gehalten.some(g => ids.includes(g.id))).map(x => x.k.name), nach = st.filter(x => x.nachholen.some(g => ids.includes(g.id))).map(x => x.k.name);
                    return (mit.length ? `<span class="chip gruen"><i class="fa-solid fa-check"></i> gehalten: ${esc(mit.join(", "))}</span> ` : "") + (nach.length ? `<span class="chip rot"><i class="fa-solid fa-rotate"></i> nachholen: ${esc(nach.join(", "))}</span>` : ""); })()}</div>
                <h2>${esc(e.titel)}</h2></div>
            <div class="knopfleiste">${bearbeitenKnopf}<button class="btn" id="kopieren"><i class="fa-solid fa-copy"></i> Als neue Stunde kopieren</button>${loeschKnopf}${window.LT_DARF_TEILEN ? `<button class="btn gold" id="teilen"><i class="fa-solid fa-share-nodes"></i> Link für Kollegin</button>` : ""}</div>
        </div>
        <div id="teilen-box" class="karte teilen-box" hidden></div>

        ${(() => {
            const vor = vorherIds(e), nach = danachIds(e);
            if (!vor.length && !nach.length) return "";
            const stand = DATEN.jahresplan ? klassenStand() : [];
            const status = id => { const x = finde(id), ids = [id, ...alleEinheiten().filter(y => y.ersetzt === id).map(y => y.id)];
                const geh = stand.filter(s => s.gehalten.some(g => ids.includes(g.id))).map(s => s.k.name);
                const pl = planVerwendung(x);
                return geh.length ? `✓ gehalten in ${esc(geh.join(", "))}` : pl.length ? `geplant KW ${pl.map(kw).join(", ")}` : "noch nicht geplant"; };
            const link = id => `<a href="#stunde/${encodeURIComponent(id)}">„${esc(finde(id).titel)}“</a>`;
            return `<div class="aufbau-box">${vor.length ? `🔗 <b>Baut auf:</b> ${vor.map(id => `${link(id)} <small>(${status(id)})</small>`).join(", ")} – am besten vorher.` : ""}${vor.length && nach.length ? "<br>" : ""}${nach.length ? `➡️ <b>Danach passt:</b> ${nach.map(link).join(", ")}` : ""}</div>`;
        })()}
        ${e.stunden ? (() => { const S = window.LA_STUNDEN || [], std = st => S.find(x => x.id === e.stunden[st]); const url = (st, ph) => "lernangebot-stunde.php?std=" + encodeURIComponent(e.stunden[st]) + (ph ? "&phase=" + ph : "");
            return `<div class="karte" style="background:linear-gradient(135deg,#2f4a1f,#557428);color:white">
            <h2 style="color:white"><i class="fa-solid fa-display"></i> Fertige Stunde an der Tafel</h2>
            <p style="margin:0 0 12px;font-weight:700;opacity:.9">🔎 Einstieg · 🦉 Ella erklärt · 🤝 viel gemeinsam üben an der Tafel · ✏️ Arbeitsblatt ⭐/⭐⭐ · ✅ Kontrolle · ⭐ Abschluss</p>
            ${["12", "34"].filter(st => e.stunden[st] && std(st)).map(st => `<div style="background:rgba(255,255,255,.12);border-radius:14px;padding:12px 14px;margin:0 0 10px">
                <b>${st === "12" ? LABEL_12 : LABEL_34}: ${esc(std(st).titel)}</b><br><small style="opacity:.85">${esc(std(st).heft)} · ${esc(std(st).ziel)}</small>
                <div class="knopfleiste" style="margin-top:8px"><a class="btn gold" href="${url(st)}"><i class="fa-solid fa-play"></i> Stunde starten</a><a class="btn" href="${url(st, "blatt")}"><i class="fa-solid fa-file"></i> Arbeitsblätter ⭐ / ⭐⭐</a></div></div>`).join("")}
            </div>`; })() : ""}
        ${window.sozialPraesentation && !e.stunden ? `<div class="karte" style="background:linear-gradient(135deg,#2f4a1f,#557428);color:white">
            <h2 style="color:white"><i class="fa-solid fa-display"></i> Einstieg für die Tafel</h2>
            <p style="margin:0 0 14px;font-weight:700;opacity:.85">Interaktive Präsentation im Vollbild: Gefühls-Abstimmung, Geschichte mit Bildern und Vorlesestimme, Fragen, Daumen-Abstimmungen, Übungen mit Timer, Glücksrad „Wer ist dran?“ und Applauswelle. Steuerung mit Tippen, Pfeiltasten oder Presenter.</p>
            <div class="knopfleiste">
                ${e.nur34 ? "" : `<button class="btn gold" data-einstieg="12"><i class="fa-solid fa-play"></i> Starten (Geschichte ${LABEL_12})</button>`}
                <button class="btn${e.nur34 ? " gold" : ""}" data-einstieg="34"><i class="fa-solid fa-play"></i> Starten (Geschichte ${LABEL_34})</button>
            </div></div>` : ""}
        ${window.lernTafel && Array.isArray(e.tafel) && e.tafel.length ? `<div class="karte"><h2><i class="fa-solid fa-chalkboard"></i> Passende Tafel-Übungen</h2>
            <p class="ed-hilfe" style="margin:0 0 10px">Startet im Vollbild an der digitalen Tafel – schon passend eingestellt.</p>
            <div class="knopfleiste">${e.tafel.map((t, k) => { const w = window.lernTafel.info(t.werkzeug); return w ? `<button class="btn ${k ? "" : "gold"}" data-tafel="${k}">${w.emoji} ${esc(t.titel || w.titel)}${t.fuer ? ` <span class="chip ${t.fuer === "34" ? "gold" : ""}">${t.fuer === "34" ? LABEL_34 : LABEL_12}</span>` : ""}</button>` : ""; }).join("")}</div></div>` : ""}
        ${(window.sozialMedien ? window.sozialMedien(e) : []).length ? `<div class="karte"><h2><i class="fa-solid fa-film"></i> Filme</h2>
            ${window.sozialMedien(e).map(m => `<div class="uebung"><div class="uebung-kopf"><strong><a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.titel || m.url)}</a></strong>${m.quelle ? `<span class="chip">${esc(m.quelle)}</span>` : ""}${m.dauer ? `<span class="chip">${esc(m.dauer)}</span>` : ""}${m.fuer ? `<span class="chip gold">${esc(m.fuer)}</span>` : ""}</div>${m.hinweis ? `<div class="md"><p>${esc(m.hinweis)}</p></div>` : ""}</div>`).join("")}
            <p class="ed-hilfe">Mediathek-Links können nach einiger Zeit ablaufen – bitte vor der Stunde kurz prüfen. Eigene Filme trägst du über „Bearbeiten“ bzw. „Anpassen“ ein.</p></div>` : ""}
        ${e.stunden ? "" : `<div class="karte"><h2><i class="fa-solid fa-print"></i> Drucken</h2>
            <div class="knopfleiste">
                <button class="btn blau" data-druck="lehrer12"><i class="fa-solid fa-chalkboard-user"></i> Stundenvorbereitung ${LABEL_12}</button>
                <button class="btn blau" data-druck="lehrer34"><i class="fa-solid fa-chalkboard-user"></i> Stundenvorbereitung ${LABEL_34}</button>
                ${window.sozialRegie ? `<button class="btn blau" data-druck="regie12"><i class="fa-solid fa-list-ol"></i> Ablauf Schritt für Schritt ${LABEL_12}</button>
                <button class="btn blau" data-druck="regie34"><i class="fa-solid fa-list-ol"></i> Ablauf Schritt für Schritt ${LABEL_34}</button>` : ""}
            </div>
            <div class="druck-raster">
                ${gemeinsam12() ? `<div class="druck-posten nur12">${anzahlFeld("ab12")}<button class="btn blau" data-druck="ab12"><i class="fa-solid fa-file"></i> Arbeitsblatt ${LABEL_12}</button></div>` : `<div class="druck-posten nur12">${anzahlFeld("ab12")}<button class="btn blau" data-druck="ab12"><i class="fa-solid fa-file"></i> Arbeitsblatt ${LABEL_12}</button></div>
                ${NEUES_LERNANGEBOT ? "" : `<div class="druck-posten nur12">${anzahlFeld("ab2")}<button class="btn blau" data-druck="ab2"><i class="fa-solid fa-file"></i> Arbeitsblatt Klasse 2</button></div>`}`}
                <div class="druck-posten">${anzahlFeld("ab34")}<button class="btn blau" data-druck="ab34"><i class="fa-solid fa-file"></i> Arbeitsblatt ${LABEL_34}</button></div>
                <div class="druck-posten nur12">${anzahlFeld("lese12")}<button class="btn" data-druck="lese12"><i class="fa-solid fa-book-open"></i> Lesetext ${LABEL_12}</button></div>
                <div class="druck-posten">${anzahlFeld("lese34")}<button class="btn" data-druck="lese34"><i class="fa-solid fa-book-open"></i> Lesetext ${LABEL_34}</button></div>
                <div class="druck-posten nur12">${anzahlFeld("zus12")}<button class="btn gruen" data-druck="zus12"><i class="fa-solid fa-lightbulb"></i> Zusammenfassung ${LABEL_12}</button></div>
                <div class="druck-posten">${anzahlFeld("zus34")}<button class="btn gruen" data-druck="zus34"><i class="fa-solid fa-lightbulb"></i> Zusammenfassung ${LABEL_34}</button></div>
            </div>
            <label class="zus-mit"><input type="checkbox" id="zusMit" ${zusMitdrucken() ? "checked" : ""}> <b>Zusammenfassung immer mit ausdrucken</b> – zu jedem Arbeitsblatt kommt die passende Zusammenfassung für den Hefter dazu (gleiche Anzahl)</label>
            <p class="ed-hilfe" style="margin-top:6px"><i class="fa-solid fa-lightbulb"></i> <b>Zusammenfassung:</b> „Das habe ich heute gelernt“ – Merksatz und die wichtigsten Punkte der Stunde für die Mappe der Kinder – ein A4-Blatt pro Kind, mit Feld zum Schreiben oder Malen.</p>
            <div class="knopfleiste" style="margin-top:10px"><button class="btn gold" data-druck="alles12"><i class="fa-solid fa-layer-group"></i> Alles für ${LABEL_12}</button><button class="btn gold" data-druck="alles34"><i class="fa-solid fa-layer-group"></i> Alles für ${LABEL_34}</button><span class="ed-hilfe" style="margin:0;align-self:center">Stundenvorbereitung nur für diese Stufe + ihre Arbeitsblätter in der eingestellten Anzahl</span></div>
            <p class="ed-hilfe" style="margin-top:10px">Die Zahl vor jedem Knopf ist die Anzahl der Exemplare – sie wird gemerkt. Der Lesetext kommt ohne deine Hinweise auf eine A4-Seite – die Abschnitt-Nummern passen zu den Folien („Wer liest vor?“). Tipp: Im Druckfenster „Als PDF sichern“ wählen, um die Stunde als PDF abzulegen.</p>
        </div>`}

        ${window.BEREICH.key === "sozial" ? `<div class="karte nf-karte"><h2><i class="fa-solid fa-life-ring"></i> Notfall-Stillarbeit (30 Minuten)</h2>
            <p class="ed-hilfe" style="margin:0 0 10px">Die Gruppe ist zu unruhig für die Arbeit an der Tafel? Dann lesen und bearbeiten die Kinder still drei Blätter zum Thema der Stunde – <b>Blatt 1</b> mit der Geschichte und Fragen dazu, <b>Blatt 2</b> zum Nachdenken und Entscheiden, <b>Blatt 3</b> zu sich selbst. Pro Kind wird ein Satz (Blatt 1–3) hintereinander gedruckt.</p>
            <div class="druck-raster">
                <div class="druck-posten nur12">${anzahlFeld("not12")}<button class="btn rot" data-druck="not12"><i class="fa-solid fa-life-ring"></i> Notfall-Blätter ${NEUES_LERNANGEBOT ? "Klasse 1" : "Kl. 1/2"} (${notfallAnzahl(e, "12")} Seiten)</button></div>
                <div class="druck-posten">${anzahlFeld("not34")}<button class="btn rot" data-druck="not34"><i class="fa-solid fa-life-ring"></i> Notfall-Blätter ${NEUES_LERNANGEBOT ? "Klasse 2" : "Kl. 3/4"} (${notfallAnzahl(e, "34")} Seiten)</button></div>
            </div>
            <div class="knopfleiste" style="margin-top:8px">${e.nur34 ? "" : `<button class="btn klein nur12" data-nfvor="12"><i class="fa-solid fa-eye"></i> Ansehen ${NEUES_LERNANGEBOT ? "Klasse 1" : "Kl. 1/2"}</button>`}<button class="btn klein" data-nfvor="34"><i class="fa-solid fa-eye"></i> Ansehen ${NEUES_LERNANGEBOT ? "Klasse 2" : "Kl. 3/4"}</button></div>
            <div class="nf-vorschau" id="nfVorschau"></div>
            <p class="ed-hilfe" style="margin-top:6px"><i class="fa-solid fa-lightbulb"></i> Tipp: Einen Stapel vorher ausdrucken und in die Mappe legen – dann bist du in der Stunde sofort startklar.</p>
        </div>` : ""}
        ${window.sozialMaterial ? `<div class="karte"><div class="detail-kopf" style="margin:0 0 12px"><div class="titel"><h2 style="margin:0"><i class="fa-solid fa-scissors"></i> Arbeitsmaterial</h2>
            <p class="ed-hilfe" style="margin:4px 0 0">Karten, Plakate und Vorlagen für diese Stunde – jede Seite füllt genau eine A4-Seite.</p></div>
            <div class="knopfleiste"><button class="btn gold" id="materialAlle"><i class="fa-solid fa-print"></i> Alles Material drucken</button></div></div>
            <div class="m-uebersicht" id="materialListe"></div></div>` : ""}
        <div class="karte"><h2><i class="fa-solid fa-calendar-plus"></i> In den Jahresplan</h2>
            <div class="knopfleiste" style="align-items:center">
                <select id="planWoche" style="width:auto;flex:1 1 260px">${kommende.map(d => {
                    const w = DATEN.jahresplan?.wochen?.[iso(d)];
                    const belegt = w?.frei ? " – frei/Ferien" : (w && wochenThemen(w).length) ? " – belegt: " + wochenThemen(w).map(x => finde(x)?.titel || "?").join(" / ") : "";
                    return `<option value="${iso(d)}">KW ${kw(d)} · ${kurzDatum(d)}${esc(belegt)}</option>`; }).join("")}</select>
                ${mitPlan() ? `<select id="planStufe" style="width:auto">${jeKlasse() ? "" : `${e.nur34 ? "" : `<option value="beide">${NEUES_LERNANGEBOT ? "für Klasse 1 und 2" : "für Kl. 1/2 und 3/4"}</option><option value="12">${NEUES_LERNANGEBOT ? "nur für Klasse 1" : "nur für Kl. 1/2"}</option>`}<option value="34">${NEUES_LERNANGEBOT ? "nur für Klasse 2" : "nur für Kl. 3/4"}</option>`}${planKlassen().length ? `<optgroup label="Für eine Klasse">${planKlassen().filter(k => !(e.nur34 && k.stufe === "12")).map(k => `<option value="kl:${esc(k.id)}">nur für ${esc(k.name)}</option>`).join("")}</optgroup>` : ""}${jeKlasse() ? `<optgroup label="Für mehrere"><option value="st:12">${NEUES_LERNANGEBOT ? "alle Klassen-1-Gruppen" : "alle Kl.-1/2-Klassen"}</option><option value="st:34">${NEUES_LERNANGEBOT ? "alle Klassen-2-Gruppen" : "alle Kl.-3/4-Klassen"}</option><option value="alle">alle Klassen</option></optgroup>` : ""}</select>` : ""}
                <button class="btn gold" id="einplanen"><i class="fa-solid fa-check"></i> Eintragen</button>
            </div>
        </div>

        <div class="karte"><div class="zwei">
            <div class="nur12"><div class="stufe-label">Ziel ${LABEL_12}</div><div style="font-weight:700">${inline(e.ziel12) || "–"}</div></div>
            <div><div class="stufe-label s34">Ziel ${LABEL_34}</div><div style="font-weight:700">${inline(e.ziel34) || "–"}</div></div>
        </div>
            <h3>Material</h3>${materialListe(e.material).replace("<ul>", '<ul class="material-liste">')}
        </div>

        <div class="karte"><div class="detail-kopf" style="margin:0 0 12px"><div class="titel"><h2 style="margin:0">Stundenverlauf (<span id="verlaufDauer">${esc(mitDauer(e).dauer || 40)}</span> Min)</h2>${LERN_D() ? `<div style="margin-top:6px">${window.lernDauerWahl()}</div>` : ""}
            ${window.sozialRegie ? `<p class="ed-hilfe" style="margin:4px 0 0">„Schritt für Schritt“ erklärt dir jede Phase: was du tust, was du sagst und worauf du achtest.</p>` : ""}</div>
            ${window.sozialRegie ? `<div class="knopfleiste" id="verlaufWahl"><button class="btn nacht" data-va="tabelle">Überblick</button><button class="btn" data-va="12"><i class="fa-solid fa-list-ol"></i> Schritt für Schritt ${LABEL_12}</button><button class="btn" data-va="34"><i class="fa-solid fa-list-ol"></i> Schritt für Schritt ${LABEL_34}</button></div>` : ""}</div>
            <div id="verlaufInhalt" style="overflow-x:auto">${verlaufTabelle(e, "verlauf")}</div></div>

        <div class="karte"><h2>Lerntexte</h2><div class="zwei">
            <div class="lerntext nur12"><div class="stufe-label">${LABEL_12}</div><h3>${esc(e.lerntext12?.titel || "–")}</h3><div class="md">${md(e.lerntext12?.text)}</div></div>
            <div class="lerntext"><div class="stufe-label s34">${LABEL_34}</div><h3>${esc(e.lerntext34?.titel || "–")}</h3><div class="md">${md(e.lerntext34?.text)}</div></div>
        </div></div>

        <div class="karte"><h2>Übungen</h2>${uebungen || '<div class="leer">Keine Übungen.</div>'}</div>

        ${e.nur34 ? `<div class="karte"><h2>Arbeitsblatt</h2>
            <div class="vorschau-paar"><div><div class="stufe-label s34">Klasse 3/4</div><div class="vorschau" id="v34"></div><div class="vorschau-status"></div></div></div></div>` : `<div class="karte"><h2>Arbeitsblätter</h2>
            ${gemeinsam12() ? `<p class="ed-hilfe" style="margin:0 0 12px">Ein Blatt für alle Kinder aus Kl. 1 und 2 – ohne Lesen und Schreiben: Lies jede Aufgabe und jede Zeile vor („Beim roten Kreis steht …“). Die Kinder malen, kreuzen Bilder an oder kreisen 👍/👎 bzw. ein Gesicht ein.</p>
            <div class="vorschau-paar">
            <div><div class="stufe-label">${LABEL_12}</div><div class="vorschau" id="v12"></div><div class="vorschau-status"></div></div>` : (window.BEREICH.key === "lernangebot" ? `<p class="ed-hilfe" style="margin:0 0 12px">Das Blatt übt genau das, was vorher an der Tafel geübt wurde – mit anderen Wörtern. <b>⭐ Klasse 1:</b> Bilder ankreuzen, einkreisen, verbinden – kaum Schreiben. <b>⭐⭐ Klasse 2:</b> mit Schreiben. In der gemischten Gruppe bekommt jede Klasse ihr Blatt. Die Lösungen deckst du danach in der Präsentation beim „Check“ auf.</p>` : `<p class="ed-hilfe" style="margin:0 0 12px"><b>Gemischte Gruppe Kl. 1/2 (oder nur Kl. 1):</b> Vorlese-Fassung ohne Schreibaufgaben – lies Aufgaben und Antworten vor, die Farbsymbole zeigen die Zeile. <b>Nur Kl. 2:</b> mit Schreibaufgaben.</p>`) + `
            <div class="vorschau-paar ${NEUES_LERNANGEBOT ? "zwei" : "drei"}">
            <div><div class="stufe-label">${window.BEREICH.key === "lernangebot" ? "⭐ Klasse 1" : "Kl. 1/2 gemischt"}</div><div class="vorschau" id="v12"></div><div class="vorschau-status"></div></div>
            <div><div class="stufe-label">${window.BEREICH.key === "lernangebot" ? "⭐⭐ Klasse 2" : "nur Kl. 2"}</div><div class="vorschau" id="v2"></div><div class="vorschau-status"></div></div>`}
            ${NEUES_LERNANGEBOT ? "" : `<div><div class="stufe-label s34">Klasse 3/4</div><div class="vorschau" id="v34"></div><div class="vorschau-status"></div></div>`}
        </div></div>`}`;

    if (!e.nur34) {
        vorschauZeigen(document.getElementById("v12"), e, "12");
        if (!gemeinsam12()) vorschauZeigen(document.getElementById("v2"), e, NEUES_LERNANGEBOT ? "34" : "2");
    }
    if (document.getElementById("v34")) vorschauZeigen(document.getElementById("v34"), e, "34");
    if (e.nur34) {
        inhalt.querySelectorAll('[data-einstieg="12"], [data-pptx="12"], [data-druck="ab1"], [data-druck="ab2"], [data-druck="regie12"], [data-druck="lese12"], [data-druck="zus12"], [data-druck="lehrer12"], [data-druck="alles12"], [data-va="12"], .nur12').forEach(x => x.remove());
        const start34 = inhalt.querySelector('[data-einstieg="34"]'); if (start34) start34.classList.add("gold");
    }
    inhalt.querySelectorAll("[data-druck]").forEach(b => b.addEventListener("click", () => drucken(e, b.dataset.druck)));
    inhalt.querySelectorAll("[data-nfvor]").forEach(b => b.addEventListener("click", () => notfallVorschau(document.getElementById("nfVorschau"), e, b.dataset.nfvor, b)));
    const zm = inhalt.querySelector("#zusMit"); if (zm) zm.addEventListener("change", () => { try { localStorage.setItem("sozial_zus_mit", zm.checked ? "1" : "0"); } catch (err) {} });
    const verlaufWahl = document.getElementById("verlaufWahl");
    if (verlaufWahl) {
        const zeigen = art => {
            verlaufWahl.querySelectorAll("[data-va]").forEach(b => b.classList.toggle("nacht", b.dataset.va === art));
            document.getElementById("verlaufInhalt").innerHTML = art === "tabelle" ? verlaufTabelle(e, "verlauf") : window.sozialRegie.bauen(mitDauer(e), art);
            aktuelleArt = art;
            try { localStorage.setItem("sozialVerlaufAnsicht", art); } catch (err) {}
        };
        let aktuelleArt = "tabelle";
        verlaufWahl.querySelectorAll("[data-va]").forEach(b => b.addEventListener("click", () => zeigen(b.dataset.va)));
        const dw = inhalt.querySelector("[data-lerndauer]");
        if (dw) dw.addEventListener("change", () => { window.lernDauerSetzen(dw.value); document.getElementById("verlaufDauer").textContent = window.lernDauer(); zeigen(aktuelleArt); });
        let gemerkt = "tabelle";
        try { gemerkt = localStorage.getItem("sozialVerlaufAnsicht") || "tabelle"; } catch (err) {}
        if (gemerkt === "12" && e.nur34) gemerkt = "34";
        if (gemerkt !== "tabelle") zeigen(gemerkt);
    }
    if (window.sozialMaterial) {
        window.sozialMaterial.cssLaden();
        const mats = window.sozialMaterial.fuer(e);
        const ml = document.getElementById("materialListe");
        ml.innerHTML = mats.length ? mats.map((m, k) => `<div class="m-eintrag"><div class="vorschau" data-mvorschau="${k}"></div>
            <strong>${esc(m.titel)}</strong>${m.wozu ? `<div class="m-wozu"><b>Wofür?</b> ${esc(m.wozu)}</div>` : ""}<small>${window.sozialMaterial.seitenZahl(m)} Seite${window.sozialMaterial.seitenZahl(m) > 1 ? "n" : ""}${m.hinweis ? " · " + esc(m.hinweis) : ""}</small>
            ${m.art === "liste" ? `<button class="btn klein gold" data-mfuell="${k}"><i class="fa-solid fa-pen"></i> Digital ausfüllen</button>` : ""}<button class="btn klein blau" data-mdruck="${k}"><i class="fa-solid fa-print"></i> Drucken</button></div>`).join("") : '<div class="leer">Für diese Stunde ist kein Material hinterlegt. Über „Bearbeiten“ kannst du welches aus der Bibliothek auswählen.</div>';
        ml.querySelectorAll("[data-mvorschau]").forEach(r => window.sozialMaterial.vorschau(r, mats[+r.dataset.mvorschau]));
        ml.querySelectorAll("[data-mfuell]").forEach(b => b.addEventListener("click", () => { const m = mats[+b.dataset.mfuell];
            window.sozialMaterial.ausfuellen(m, () => { const r = ml.querySelectorAll("[data-mvorschau]")[+b.dataset.mfuell]; if (r) { r.innerHTML = ""; window.sozialMaterial.vorschau(r, m); } }); }));
        ml.querySelectorAll("[data-mdruck]").forEach(b => b.addEventListener("click", () => window.sozialMaterial.drucken([mats[+b.dataset.mdruck]], e.titel + " – " + mats[+b.dataset.mdruck].titel)));
        const alle = document.getElementById("materialAlle");
        if (alle) { alle.disabled = !mats.length; alle.addEventListener("click", () => window.sozialMaterial.drucken(mats, e.titel + " – Material")); }
    }
    inhalt.querySelectorAll("[data-einstieg]").forEach(b => b.addEventListener("click", () => window.sozialPraesentation.starten(e, b.dataset.einstieg)));
    inhalt.querySelectorAll("[data-tafel]").forEach(b => b.addEventListener("click", () => { const t = e.tafel[+b.dataset.tafel]; window.lernTafel.starten(t.werkzeug, t.einstellung || {}); }));
    inhalt.querySelectorAll("[data-pptx]").forEach(b => b.addEventListener("click", async () => {
        const alt = b.innerHTML; b.disabled = true; b.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Wird erstellt …';
        try { await window.sozialPraesentation.pptx(e, b.dataset.pptx); toast("PowerPoint heruntergeladen"); }
        catch (err) { toast("PowerPoint konnte nicht erstellt werden: " + err.message, true); }
        b.disabled = false; b.innerHTML = alt;
    }));
    const tk = document.getElementById("teilen"); if (tk) tk.addEventListener("click", () => teilenZeigen(e));
    document.getElementById("kopieren").addEventListener("click", () => {
        editor = { entwurf: { ...sauber(e), id: undefined, ersetzt: undefined, titel: e.titel + " (Kopie)" }, geaendert: true, quelleId: null };
        ignoriereHash = true; location.hash = "#neu"; zeigeEditor(null, true);
    });
    const lk = document.getElementById("loeschen");
    if (lk) lk.addEventListener("click", async () => {
        const frage = e._art === "angepasst" ? `Deine Anpassungen an „${e.titel}“ verwerfen und die ursprüngliche Vorlage wiederherstellen?` : `„${e.titel}“ wirklich löschen?`;
        if (!confirm(frage)) return;
        try {
            await senden({ aktion: "einheit_loeschen", id: e.id });
            DATEN.einheiten = DATEN.einheiten.filter(x => x.id !== e.id);
            toast(e._art === "angepasst" ? "Original wiederhergestellt" : "Stunde gelöscht");
            gehe(e._art === "angepasst" ? "#stunde/" + encodeURIComponent(e.ersetzt) : "#bibliothek");
        } catch (err) { toast(err.message, true); }
    });
    document.getElementById("einplanen").addEventListener("click", () => {
        const datum = document.getElementById("planWoche").value;
        if (!datum) return;
        const p = plan();
        const alt = p.wochen[datum];
        const wahl = (document.getElementById("planStufe") || {}).value || "beide";
        if (/^(kl:|st:|alle)/.test(wahl)) {   // je Klasse eintragen
            const ziele = planKlassen().filter(k => wahl === "alle" ? !(e.nur34 && k.stufe === "12") : wahl.startsWith("kl:") ? k.id === wahl.slice(3) : k.stufe === wahl.slice(3));
            const belegtK = alt && !alt.frei ? ziele.map(k => klasseInWoche(alt, k).einheit || (jeKlasse() ? "" : stufenThema(alt, k.stufe))).filter(Boolean) : [];
            if (belegtK.length && !confirm("In dieser Woche ist dort schon „" + [...new Set(belegtK)].map(x => finde(x)?.titel || "eine Stunde").join(" / ") + "“ eingetragen. Ersetzen?")) return;
            const w = p.wochen[datum] = { ...(alt || {}), frei: false };
            if (!w.klassen) { w.klassen = {}; if (w.erledigt) planKlassen().forEach(x => w.klassen[x.id] = { status: "gehalten" }); }
            ziele.forEach(k => { const x = w.klassen[k.id] = w.klassen[k.id] || {}; x.einheit = e.ersetzt || e.id; delete x.fortsetzung; });
            planSpeichern();
            toast("Eingetragen für " + ziele.map(k => k.name).join(", ") + " · KW " + kw(tag(datum)));
            setTimeout(() => zeigeStunde(id), 50);
            return;
        }
        const stufen = wahl === "beide" ? ["12", "34"] : [wahl];
        const belegt = alt ? stufen.map(st => stufenThema(alt, st)).filter(Boolean) : [];
        if (belegt.length && !confirm("In dieser Woche ist schon „" + belegt.map(x => finde(x)?.titel || "eine Stunde").join(" / ") + "“ eingetragen. Ersetzen?")) return;
        const w = p.wochen[datum] = { ...(alt || {}), frei: false };
        stufen.forEach(st => stufenThemaSetzen(w, st, e.ersetzt || e.id));
        planSpeichern();
        toast("Eingetragen für KW " + kw(tag(datum)));
        setTimeout(() => zeigeStunde(id), 50);
    });
}

/* ---------- Editor ---------- */
function holen(o, pfad){ return pfad.split(".").reduce((x, k) => x == null ? x : x[k], o); }
function setzen(o, pfad, wert){
    const k = pfad.split("."); let x = o;
    for (let i = 0; i < k.length - 1; i++) { if (x[k[i]] == null) x[k[i]] = /^\d+$/.test(k[i + 1]) ? [] : {}; x = x[k[i]]; }
    x[k[k.length - 1]] = wert;
}
function zeilen(text){ return String(text || "").split("\n").map(s => s.trim()).filter(Boolean); }

function feld(label, pfad, wert, art = "text", extra = ""){
    if (art === "textarea") return `<label class="feld">${label}</label><textarea data-pfad="${pfad}" ${extra}>${esc(wert)}</textarea>`;
    return `<label class="feld">${label}</label><input type="text" data-pfad="${pfad}" value="${esc(wert)}" ${extra}>`;
}
function aufgabeEditor(stufe, i, a, anzahl){
    const p = `ab${stufe}.aufgaben.${i}`;
    let spezial = "";
    switch (a.typ) {
        case "schreiben":
            spezial = `<label class="feld">Anzahl Schreiblinien</label><input type="number" min="1" max="15" data-pfad="${p}.zeilen" data-art="zahl" value="${esc(a.zeilen || 2)}" style="width:110px">`; break;
        case "luecken":
            spezial = `<label class="feld">Sätze (einer pro Zeile)</label><textarea rows="4" data-pfad="${p}.saetze" data-art="luecken">${esc((a.saetze || []).map(s => s.replace(/\n/g, " // ")).join("\n"))}</textarea>
                <div class="ed-hilfe">___ = Schreiblinie · ☐ = Kästchen · // = Zeilenumbruch innerhalb eines Eintrags</div>
                <label class="ed-check"><input type="checkbox" data-pfad="${p}.nummern" data-art="check" ${a.nummern ? "checked" : ""}> nummerieren</label>`; break;
        case "ankreuzen":
            spezial = `<label class="feld">Antworten (eine pro Zeile)</label><textarea rows="4" data-pfad="${p}.optionen" data-art="liste">${esc((a.optionen || []).join("\n"))}</textarea>
                <div class="ed-hilfe">___ = Schreiblinie zum Selbst-Ausfüllen · [bild:keks] oder [gesicht:froh] vorn = Bild für Klasse 1/2 (Namen aus der Bildersammlung)</div>
                <label class="ed-check"><input type="checkbox" data-pfad="${p}.nebeneinander" data-art="check" ${a.nebeneinander ? "checked" : ""}> nebeneinander statt untereinander</label>`; break;
        case "zuordnen":
            spezial = `<div class="ed-paar"><div><label class="feld">Links (eine pro Zeile)</label><textarea rows="4" data-pfad="${p}.links" data-art="liste">${esc((a.links || []).join("\n"))}</textarea></div>
                <div><label class="feld">Rechts – schon gemischt</label><textarea rows="4" data-pfad="${p}.rechts" data-art="liste">${esc((a.rechts || []).join("\n"))}</textarea></div></div>
                <button class="btn klein" type="button" data-mischen="${p}" style="margin-top:6px"><i class="fa-solid fa-shuffle"></i> rechte Seite mischen</button>`; break;
        case "tabelle":
            spezial = `<label class="feld">Tabelle</label><textarea rows="5" data-pfad="${p}" data-art="tabelle">${esc([(a.spalten || []).join(" | "), ...(a.zeilen || []).map(z => z.join(" | "))].join("\n"))}</textarea>
                <div class="ed-hilfe">Erste Zeile = Überschriften. Spalten mit | trennen. Leere Zelle = Schreibfeld (z. B. „Ich bin froh. | “).</div>
                <label class="feld">Wortspeicher (optional, ein Begriff pro Zeile)</label><textarea rows="3" data-pfad="${p}.woerter" data-art="liste">${esc((a.woerter || []).join("\n"))}</textarea>
                <div class="ed-hilfe">Begriffe, die die Kinder in die Tabelle einsortieren – erscheinen in einem Kasten über der Tabelle.</div>`; break;
        case "gesichter":
            spezial = `<label class="feld">Gefühle (eines pro Zeile)</label><textarea rows="3" data-pfad="${p}.gefuehle" data-art="liste">${esc((a.gefuehle || []).join("\n"))}</textarea>
                <div class="ed-hilfe">Erkannt werden z. B. froh, traurig, wütend, ängstlich, ruhig, überrascht, stolz.</div>
                <label class="ed-check"><input type="checkbox" data-pfad="${p}.leer" data-art="check" ${a.leer ? "checked" : ""}> leere Kreise – die Kinder malen das Gesicht selbst</label>`; break;
        case "daumen":
            spezial = `<label class="feld">Zeilen zum Vorlesen (eine pro Zeile)</label><textarea rows="4" data-pfad="${p}.zeilen" data-art="liste">${esc((a.zeilen || []).join("\n"))}</textarea>
                <label class="feld">Zum Einkreisen</label><select data-pfad="${p}.art" style="width:auto"><option value="daumen" ${a.art !== "ampel" ? "selected" : ""}>👍 / 👎</option><option value="ampel" ${a.art === "ampel" ? "selected" : ""}>grün / rot</option></select>
                <div class="ed-hilfe">Ohne Lesen: Du liest jede Zeile vor, die Kinder kreisen ein Zeichen ein.</div>`; break;
        case "gefuehle":
            spezial = `<label class="feld">Zeilen zum Vorlesen (eine pro Zeile)</label><textarea rows="4" data-pfad="${p}.zeilen" data-art="liste">${esc((a.zeilen || []).join("\n"))}</textarea>
                <label class="feld">Gesichter (eines pro Zeile)</label><textarea rows="3" data-pfad="${p}.gefuehle" data-art="liste">${esc((a.gefuehle || ["froh", "traurig", "wütend", "ängstlich"]).join("\n"))}</textarea>`; break;
        case "einkreisen":
            spezial = `<label class="feld">Zeilen (eine pro Zeile): Bild oder Wort | Auswahl | Auswahl | …</label><textarea rows="5" data-pfad="${p}.zeilen" data-art="liste">${esc((a.zeilen || []).join("\n"))}</textarea>
                <div class="ed-hilfe">Beispiel: <code>[bild:maus] | *M | N | W</code> – das * markiert die richtige Antwort (steht nicht auf dem Blatt, nur in der Lösung).</div>`; break;
        case "malen":
            spezial = `<label class="feld">Bild zum Ausmalen</label><select data-pfad="${p}.bild">${Object.entries(BILDER).map(([k, v]) => `<option value="${k}" ${a.bild === k ? "selected" : ""}>${v}</option>`).join("")}</select>
                <div class="ed-hilfe">Das Malfeld wächst automatisch und füllt den freien Platz der Seite.</div>`; break;
    }
    return `<div class="ed-block">
        <div class="ed-block-kopf"><span class="nr">${i + 1}</span>
            <select data-typ="${p}">${Object.entries(TYPEN).map(([k, v]) => `<option value="${k}" ${a.typ === k ? "selected" : ""}>${v}</option>`).join("")}</select>
            <span class="platz"></span>
            <button class="btn klein" type="button" data-schieben="${stufe}|${i}|-1" ${i === 0 ? "disabled" : ""} title="nach oben"><i class="fa-solid fa-arrow-up"></i></button>
            <button class="btn klein" type="button" data-schieben="${stufe}|${i}|1" ${i === anzahl - 1 ? "disabled" : ""} title="nach unten"><i class="fa-solid fa-arrow-down"></i></button>
            <button class="btn klein rot" type="button" data-weg="${stufe}|${i}" title="entfernen"><i class="fa-solid fa-xmark"></i></button>
        </div>
        ${stufe === "12" && !gemeinsam12() ? `<label class="feld">Für</label><select data-pfad="${p}.nur" data-art="fuer" style="width:auto">
            ${[["", "Klasse 1 und 2"], ["1", "nur Klasse 1"], ["2", "nur Klasse 2 (z. B. Schreibaufgaben)"]].map(([k, v]) => `<option value="${k}" ${aufgabeFuer(a) === k ? "selected" : ""}>${v}</option>`).join("")}</select>` : ""}
        ${feld("Aufgabe (leer lassen = gehört zur vorherigen Aufgabe)", p + ".text", a.text)}
        ${spezial}
    </div>`;
}
function standardAufgabe(typ){
    return ({
        schreiben: { typ, text: "", zeilen: 3 }, luecken: { typ, text: "", saetze: ["___"], nummern: true },
        ankreuzen: { typ, text: "", optionen: [], nebeneinander: false }, zuordnen: { typ, text: "", links: [], rechts: [] },
        tabelle: { typ, text: "", spalten: ["", ""], zeilen: [["", ""]] }, gesichter: { typ, text: "", gefuehle: ["froh", "traurig", "wütend", "ängstlich"], leer: true },
        malen: { typ, text: "", bild: "" }, einkreisen: { typ, text: "", zeilen: [] },
        daumen: { typ, text: "", zeilen: [], art: "daumen" }, gefuehle: { typ, text: "", zeilen: [], gefuehle: ["froh", "traurig", "wütend", "ängstlich"] }
    })[typ];
}

function zeigeEditor(id, entwurfBehalten = false){
    reiterSetzen("bibliothek");
    if (!entwurfBehalten || !editor) {
        if (id) {
            const e = finde(id);
            if (!e) { inhalt.innerHTML = '<div class="leer">Diese Stunde gibt es nicht (mehr).</div>'; return; }
            const entwurf = sauber(e);
            if (e._art === "vorlage") { delete entwurf.id; entwurf.ersetzt = e.id; }
            editor = { entwurf, geaendert: false, quelleId: e.id, art: e._art };
        } else if (!editor) {
            editor = { entwurf: leereEinheit(), geaendert: false, quelleId: null, art: "neu" };
        }
    }
    const e = editor.entwurf;
    ["verlauf", "uebungen"].forEach(k => { if (!Array.isArray(e[k])) e[k] = []; });
    ["12", "34"].forEach(s => { if (!e["ab" + s]) e["ab" + s] = { titel: "", aufgaben: [] }; if (!e["lerntext" + s]) e["lerntext" + s] = { titel: "", text: "" }; });
    const kats = [...new Set([...KATEGORIEN, e.kategorie].filter(Boolean))];
    const ueberschrift = editor.art === "vorlage" ? "Vorlage anpassen" : editor.quelleId ? "Stunde bearbeiten" : "Neue Stunde";

    inhalt.innerHTML = `<div id="ed">
        <div class="detail-kopf"><div class="titel"><a href="${editor.quelleId ? "#stunde/" + encodeURIComponent(editor.quelleId) : "#bibliothek"}" style="color:var(--grau);font-weight:800;text-decoration:none"><i class="fa-solid fa-arrow-left"></i> Zurück</a>
            <h2>${ueberschrift}</h2></div></div>
        ${editor.art === "vorlage" ? '<div class="hinweis"><i class="fa-solid fa-circle-info"></i> Du passt eine fertige Vorlage an. Deine Fassung ersetzt danach die Vorlage – auch im Jahresplan. Das Original kannst du jederzeit wiederherstellen.</div>' : ""}

        <div class="karte"><h2>Grunddaten</h2>
            <div class="ed-raster">
                <div>${feld("Titel der Stunde", "titel", e.titel, "text", 'placeholder="z. B. Mutig sein"')}</div>
                <div><label class="feld">Thema</label><select data-pfad="kategorie">${kats.map(k => `<option ${k === e.kategorie ? "selected" : ""}>${esc(k)}</option>`).join("")}</select></div>
                <div class="nur12">${feld("Ziel " + LABEL_12, "ziel12", e.ziel12)}</div>
                <div>${feld("Ziel " + LABEL_34, "ziel34", e.ziel34)}</div>
            </div>
            ${feld("Material (eines pro Zeile)", "material", e.material, "textarea", 'rows="3"')}
            <label class="ed-check"><input type="checkbox" data-pfad="ohneVorbereitung" data-art="check" ${e.ohneVorbereitung ? "checked" : ""}> Ohne Vorbereitung (nur Papier, Stifte, Tafel)</label>
            <label class="ed-check"><input type="checkbox" data-pfad="nur34" data-art="check" ${e.nur34 ? "checked" : ""}> ${NEUES_LERNANGEBOT ? "Nur für Klasse 2 (Inhalte für Klasse 1 werden ausgeblendet)" : "Nur für Kl. 3/4 (Teile für Kl. 1/2 werden ausgeblendet)"}</label>
            <label class="feld">Filme & Links für den Einstieg (einer pro Zeile)</label>
            <textarea rows="3" data-pfad="medien" data-art="medien" placeholder="Titel | https://… | Quelle, Dauer">${esc((window.sozialMedien ? window.sozialMedien(e) : (e.medien || [])).map(m => [m.titel || "", m.url, [m.quelle, m.dauer].filter(Boolean).join(", ")].join(" | ").replace(/ \| $/, "")).join("\n"))}</textarea>
            <div class="ed-hilfe">Format: Titel | Link | Quelle (optional). Die Filme erscheinen in der Tafel-Präsentation und auf der Stundenseite.</div>
        </div>

        <div class="karte"><h2>Stundenverlauf</h2><div id="edVerlauf"></div>
            <button class="btn klein" type="button" id="verlaufPlus"><i class="fa-solid fa-plus"></i> Zeile</button></div>

        <div class="karte"><h2>Lerntexte</h2><div class="zwei">
            <div class="nur12"><div class="stufe-label">${LABEL_12}</div>${feld("Titel", "lerntext12.titel", e.lerntext12.titel)}${feld("Text", "lerntext12.text", e.lerntext12.text, "textarea", 'rows="12"')}</div>
            <div><div class="stufe-label s34">${LABEL_34}</div>${feld("Titel", "lerntext34.titel", e.lerntext34.titel)}${feld("Text", "lerntext34.text", e.lerntext34.text, "textarea", 'rows="12"')}</div>
        </div><div class="ed-hilfe">Leerzeile = neuer Absatz · „- “ = Aufzählung · „1. “ = Nummerierung · **fett** · *kursiv*</div></div>

        <div class="karte"><h2>Übungen</h2><div id="edUebungen"></div>
            <button class="btn klein" type="button" id="uebungPlus"><i class="fa-solid fa-plus"></i> Übung</button></div>

        ${window.sozialMaterial ? (() => {
            const SM = window.sozialMaterial, gewaehlt = new Set(SM.bibIds(e)), gruppen = {};
            Object.entries(SM.bibliothek).forEach(([id, m]) => (gruppen[m.gruppe] = gruppen[m.gruppe] || []).push(id));
            const eigene = ((e.materialien && e.materialien.eigene) || []).map(k => "# " + (k.titel || "Eigene Karten") + "\n" + (k.karten || []).join("\n")).join("\n\n");
            return `<div class="karte" id="edMaterial"><h2>Arbeitsmaterial zum Ausdrucken</h2>
                <p class="ed-hilfe" style="margin-top:0">Wähle Vorlagen aus der Bibliothek. Situationskarten entstehen automatisch aus Übungen mit Aufzählung.</p>
                ${Object.keys(gruppen).map(g => `<details class="ed-block" ${gruppen[g].some(id => gewaehlt.has(id)) ? "open" : ""}><summary style="font-weight:900;cursor:pointer">${esc(g)}</summary>
                    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:4px 16px;margin-top:8px">${gruppen[g].map(id => `<label class="ed-check" style="margin:0"><input type="checkbox" data-mbib="${id}" ${gewaehlt.has(id) ? "checked" : ""}> ${esc(SM.bibliothek[id].titel)}</label>`).join("")}</div></details>`).join("")}
                <label class="ed-check"><input type="checkbox" data-mauto="1" ${e.materialien && e.materialien.ohneAuto ? "" : "checked"}> Situationskarten automatisch aus den Übungen erzeugen</label>
                <label class="feld">Eigene Kartensätze</label>
                <textarea rows="5" data-meigene="1" placeholder="# Titel des Kartensatzes&#10;Text der ersten Karte&#10;Text der zweiten Karte">${esc(eigene)}</textarea>
                <div class="ed-hilfe">Eine Zeile mit # beginnt einen neuen Kartensatz, jede weitere Zeile wird eine Karte (8 pro Seite).</div></div>`;
        })() : ""}
        ${["12", "34"].map(s => `<div class="karte${s === "12" ? " nur12" : ""}"><h2>Arbeitsblatt ${NEUES_LERNANGEBOT ? (s === "12" ? "Klasse 1" : "Klasse 2") : "Klasse " + (s === "12" ? "1/2" : "3/4")}</h2>
            <div class="ed-ab">
                <div>${feld("Titel des Arbeitsblatts", `ab${s}.titel`, e["ab" + s].titel)}
                    ${feld("Erinnerung an die Geschichte (optional, erscheint oben auf dem Blatt)", `ab${s}.kontext`, e["ab" + s].kontext || "")}
                    <div id="edAufgaben${s}" style="margin-top:12px"></div>
                    <div class="knopfleiste"><select id="neuTyp${s}" style="width:auto">${Object.entries(TYPEN).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
                    <button class="btn klein" type="button" data-plus="${s}"><i class="fa-solid fa-plus"></i> Aufgabe</button></div>
                </div>
                <div class="ed-ab-vorschau">${s === "12" && !gemeinsam12() ? '<div class="ed-umschalter"><button class="btn klein aktiv" type="button" data-vstufe="1">Vorschau Kl. 1</button><button class="btn klein" type="button" data-vstufe="2">Vorschau Kl. 2</button></div>' : ""}<div class="vorschau" id="edV${s}"></div><div class="vorschau-status"></div></div>
            </div></div>`).join("")}

        <div class="speicherleiste">
            <a class="btn" href="${editor.quelleId ? "#stunde/" + encodeURIComponent(editor.quelleId) : "#bibliothek"}">Abbrechen</a>
            <button class="btn gold" id="speichern"><i class="fa-solid fa-floppy-disk"></i> Speichern</button>
        </div></div>`;
    const wurzel = document.getElementById("ed");
    const nur12Zeigen = () => wurzel.querySelectorAll(".nur12").forEach(x => { x.style.display = e.nur34 ? "none" : ""; });
    nur12Zeigen();

    const verlaufZeichnen = () => {
        document.getElementById("edVerlauf").innerHTML = e.verlauf.map((v, i) => `<div class="ed-zeile">
            <input type="text" data-pfad="verlauf.${i}.zeit" value="${esc(v.zeit)}" placeholder="Min">
            <input type="text" data-pfad="verlauf.${i}.phase" value="${esc(v.phase)}" placeholder="Phase">
            <textarea rows="1" data-pfad="verlauf.${i}.k12" placeholder="${LABEL_12}">${esc(v.k12)}</textarea>
            <textarea rows="1" data-pfad="verlauf.${i}.k34" placeholder="${LABEL_34}">${esc(v.k34)}</textarea>
            <button class="btn klein rot" type="button" data-verlaufweg="${i}" title="entfernen"><i class="fa-solid fa-xmark"></i></button></div>`).join("");
    };
    const uebungenZeichnen = () => {
        document.getElementById("edUebungen").innerHTML = e.uebungen.map((u, i) => `<div class="ed-block">
            <div class="ed-block-kopf"><span class="nr">${i + 1}</span>
                <input type="text" data-pfad="uebungen.${i}.titel" value="${esc(u.titel)}" placeholder="Name der Übung" style="flex:1 1 200px;width:auto">
                <select data-pfad="uebungen.${i}.fuer" style="width:auto">${Object.entries(FUER).map(([k, v]) => `<option value="${k}" ${u.fuer === k ? "selected" : ""}>${v}</option>`).join("")}</select>
                <input type="text" data-pfad="uebungen.${i}.dauer" value="${esc(u.dauer)}" placeholder="Dauer" style="width:90px">
                <button class="btn klein" type="button" data-uschieben="${i}|-1" ${i === 0 ? "disabled" : ""}><i class="fa-solid fa-arrow-up"></i></button>
                <button class="btn klein" type="button" data-uschieben="${i}|1" ${i === e.uebungen.length - 1 ? "disabled" : ""}><i class="fa-solid fa-arrow-down"></i></button>
                <button class="btn klein rot" type="button" data-uweg="${i}"><i class="fa-solid fa-xmark"></i></button></div>
            <textarea rows="4" data-pfad="uebungen.${i}.text" placeholder="So geht die Übung …">${esc(u.text)}</textarea>
            ${(u.fuer || "alle") === "alle" ? `<details style="margin-top:6px"${u.text12 || u.text34 ? " open" : ""}><summary class="ed-hilfe" style="cursor:pointer">Eigene Fassung je Stufe (für „Stundenvorbereitung ${LABEL_12} bzw. ${LABEL_34}“) – leer lassen = wird automatisch aus dem Text oben gekürzt</summary>
                <label class="ed-hilfe">Nur ${LABEL_12}</label><textarea rows="3" data-pfad="uebungen.${i}.text12" placeholder="automatisch">${esc(u.text12 || "")}</textarea>
                <label class="ed-hilfe">Nur ${LABEL_34}</label><textarea rows="3" data-pfad="uebungen.${i}.text34" placeholder="automatisch">${esc(u.text34 || "")}</textarea></details>` : ""}</div>`).join("");
    };
    const aufgabenZeichnen = s => {
        const liste = e["ab" + s].aufgaben;
        document.getElementById("edAufgaben" + s).innerHTML = liste.length ? liste.map((a, i) => aufgabeEditor(s, i, a, liste.length)).join("") : '<div class="leer">Noch keine Aufgaben.</div>';
    };
    const vorschauTimer = {};
    let vorschauStufe = gemeinsam12() ? "12" : "1";
    const vorschau = (s, sofort) => {
        clearTimeout(vorschauTimer[s]);
        vorschauTimer[s] = setTimeout(() => vorschauZeigen(document.getElementById("edV" + s), e, s === "12" ? vorschauStufe : s), sofort ? 0 : 250);
    };
    const geaendert = () => { editor.geaendert = true; };

    verlaufZeichnen(); uebungenZeichnen(); aufgabenZeichnen("12"); aufgabenZeichnen("34");
    vorschau("12", true); vorschau("34", true);

    // Eingaben übernehmen
    const uebernehmen = ev => {
        const t = ev.target;
        const pfad = t.dataset.pfad;
        if (!pfad) return;
        const art = t.dataset.art;
        if (art === "check") { setzen(e, pfad, t.checked); if (pfad === "nur34") nur12Zeigen(); }
        else if (art === "zahl") setzen(e, pfad, Math.max(1, Math.min(15, parseInt(t.value, 10) || 1)));
        else if (art === "liste") setzen(e, pfad, zeilen(t.value));
        else if (art === "luecken") setzen(e, pfad, zeilen(t.value).map(z => z.replace(/\s*\/\/\s*/g, "\n")));
        else if (art === "medien") setzen(e, pfad, zeilen(t.value).map(z => {
            const [titel, url, quelle] = z.split("|").map(x => (x || "").trim());
            const link = /^https?:\/\//i.test(url || "") ? url : (/^https?:\/\//i.test(titel) ? titel : "");
            return link ? { titel: link === titel ? "" : titel, url: link, quelle: quelle || "" } : null;
        }).filter(Boolean));
        else if (art === "tabelle") {
            const z = String(t.value).split("\n").filter(x => x.trim() !== "").map(x => x.split("|").map(c => c.trim()));
            const a = holen(e, pfad);
            a.spalten = z[0] || [];
            a.zeilen = z.slice(1);
        }
        else setzen(e, pfad, t.value);
        geaendert();
        const m = pfad.match(/^ab(12|34)\./);
        if (m) vorschau(m[1]);
    };
    wurzel.addEventListener("input", uebernehmen);
    const materialUebernehmen = () => {
        const box = document.getElementById("edMaterial"); if (!box) return;
        const bib = [...box.querySelectorAll("[data-mbib]")].filter(x => x.checked).map(x => x.dataset.mbib);
        const eigene = []; let aktuell = null;
        String(box.querySelector("[data-meigene]").value).split("\n").forEach(z => {
            const t = z.trim(); if (!t) return;
            if (t.startsWith("#")) { aktuell = { titel: t.replace(/^#+\s*/, ""), karten: [] }; eigene.push(aktuell); }
            else { if (!aktuell) { aktuell = { titel: "Eigene Karten", karten: [] }; eigene.push(aktuell); } aktuell.karten.push(t); }
        });
        e.materialien = { bib, eigene, ohneAuto: !box.querySelector("[data-mauto]").checked };
        geaendert();
    };
    const mBox = document.getElementById("edMaterial");
    if (mBox) { mBox.addEventListener("change", materialUebernehmen); mBox.addEventListener("input", ev => { if (ev.target.dataset.meigene) materialUebernehmen(); }); }
    wurzel.addEventListener("change", ev => {
        const t = ev.target;
        if (t.dataset.typ) {
            const mm = t.dataset.typ.match(/^ab(12|34)\.aufgaben\.(\d+)$/);
            if (!mm) return;
            const stufe = mm[1], idx = +mm[2];
            const alt = e["ab" + stufe].aufgaben[idx];
            e["ab" + stufe].aufgaben[idx] = { ...standardAufgabe(t.value), text: alt.text };
            geaendert(); aufgabenZeichnen(stufe); vorschau(stufe, true);
            return;
        }
        if (t.tagName === "SELECT" || t.type === "checkbox") uebernehmen(ev);
    });
    wurzel.addEventListener("click", ev => {
        const b = ev.target.closest("button");
        if (!b) return;
        if (b.id === "verlaufPlus") { e.verlauf.push({ zeit: "", phase: "", k12: "", k34: "" }); geaendert(); verlaufZeichnen(); }
        else if (b.dataset.verlaufweg != null) { e.verlauf.splice(+b.dataset.verlaufweg, 1); geaendert(); verlaufZeichnen(); }
        else if (b.id === "uebungPlus") { e.uebungen.push({ titel: "", fuer: "alle", dauer: "", text: "" }); geaendert(); uebungenZeichnen(); }
        else if (b.dataset.uweg != null) { if (confirm("Übung entfernen?")) { e.uebungen.splice(+b.dataset.uweg, 1); geaendert(); uebungenZeichnen(); } }
        else if (b.dataset.uschieben) { const [i, r] = b.dataset.uschieben.split("|").map(Number); const x = e.uebungen.splice(i, 1)[0]; e.uebungen.splice(i + r, 0, x); geaendert(); uebungenZeichnen(); }
        else if (b.dataset.plus) { const s = b.dataset.plus; e["ab" + s].aufgaben.push(standardAufgabe(document.getElementById("neuTyp" + s).value)); geaendert(); aufgabenZeichnen(s); vorschau(s, true); }
        else if (b.dataset.weg) { const [s, i] = b.dataset.weg.split("|"); if (confirm("Aufgabe entfernen?")) { e["ab" + s].aufgaben.splice(+i, 1); geaendert(); aufgabenZeichnen(s); vorschau(s, true); } }
        else if (b.dataset.schieben) { const [s, i, r] = b.dataset.schieben.split("|"); const l = e["ab" + s].aufgaben; const x = l.splice(+i, 1)[0]; l.splice(+i + +r, 0, x); geaendert(); aufgabenZeichnen(s); vorschau(s, true); }
        else if (b.dataset.mischen) {
            const a = holen(e, b.dataset.mischen); const r = [...(a.rechts || [])];
            for (let k = r.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [r[k], r[j]] = [r[j], r[k]]; }
            a.rechts = r; geaendert(); const s = b.dataset.mischen.slice(2, 4); aufgabenZeichnen(s); vorschau(s, true);
        }
        else if (b.dataset.vstufe) {
            vorschauStufe = b.dataset.vstufe;
            wurzel.querySelectorAll("[data-vstufe]").forEach(x => x.classList.toggle("aktiv", x === b));
            vorschau("12", true);
        }
        else if (b.id === "speichern") speichern();
    });

    async function speichern(){
        if (!String(e.titel || "").trim()) { toast("Bitte einen Titel eingeben.", true); wurzel.querySelector('[data-pfad="titel"]').focus(); return; }
        const knopf = document.getElementById("speichern");
        knopf.disabled = true;
        try {
            const antwort = await senden({ aktion: "einheit_speichern", einheit: sauber(e) });
            const gespeichert = { ...sauber(e), id: antwort.id, geaendert: antwort.geaendert };
            const i = DATEN.einheiten.findIndex(x => x.id === antwort.id);
            if (i >= 0) DATEN.einheiten[i] = gespeichert; else DATEN.einheiten.push(gespeichert);
            editor.geaendert = false;
            toast("Gespeichert");
            gehe("#stunde/" + encodeURIComponent(antwort.id));
        } catch (err) { toast(err.message, true); knopf.disabled = false; }
    }
}

/* ---------- Jahresplan ---------- */
/* ---------- Klassen im Jahresplan (z. B. GS1–GS4) ---------- */
const KLASSEN_STANDARD = window.LT_BEREICH === "lernangebot-neu"
    ? [{ id: "klasse1", name: "Klasse 1", stufe: "12" }, { id: "klasse2", name: "Klasse 2", stufe: "34" }]
    : [{ id: "gs1", name: "GS1", stufe: "12" }, { id: "gs2", name: "GS2", stufe: "12" }, { id: "gs3", name: "GS3", stufe: "34" }, { id: "gs4", name: "GS4", stufe: "34" }];
const STATUS = { "": { zeichen: "○", text: "offen" }, gehalten: { zeichen: "✓", text: "gehalten" }, angefangen: { zeichen: "◐", text: "angefangen – geht nächste Woche weiter" }, ausgefallen: { zeichen: "✗", text: "ausgefallen (nachholen)" }, entfaellt: { zeichen: "–", text: "entfällt (nicht nachholen)" } , verschoben: { zeichen: "⏭", text: "verschoben – die Stunde kommt in der nächsten Woche" } };
const STATUS_FOLGE = ["", "gehalten", "angefangen", "ausgefallen", "entfaellt"];
// Status einer Klasse setzen. „angefangen“: dieselbe Stunde wird in der nächsten Woche dieser Klasse fortgesetzt.
function klassenStatusSetzen(wocheIso, klId, neu){
    const p = plan(), kl = planKlassen().find(x => x.id === klId);
    const w = p.wochen[wocheIso] = p.wochen[wocheIso] || {};
    if (!w.klassen) { w.klassen = {}; if (w.erledigt) planKlassen().forEach(x => w.klassen[x.id] = { status: "gehalten" }); }
    const x = w.klassen[klId] = w.klassen[klId] || {};
    const alt = x.status || "";
    x.status = neu;
    if (!kl || alt === neu) return;
    // ✓ gehalten: nächste Stunde automatisch in die nächste leere Schulwoche · zurückgenommen: wieder raus
    if (alt === "gehalten") naechsteAustragen(wocheIso, kl);
    if (neu === "gehalten") { const id = einheitFuer(w, kl); naechsteEintragen(wocheIso, kl, id); const L = lzListe(); if (L[klId] && L[klId].id === id) delete L[klId]; }
    const naechste = planWochen().map(iso).find(d => d > wocheIso && !(p.wochen[d] && p.wochen[d].frei));
    if (!naechste) return;
    const thema = einheitFuer(w, kl);
    const nw = p.wochen[naechste] = p.wochen[naechste] || {};
    if (neu === "angefangen" && thema) {
        nw.klassen = nw.klassen || {};
        const y = nw.klassen[klId] = nw.klassen[klId] || {};
        if (!y.einheit) { y.einheit = thema; y.fortsetzung = wocheIso; if (!y.notiz) y.notiz = "Fortsetzung von KW " + kw(tag(wocheIso)); }
    } else if (alt === "angefangen") {
        const y = nw.klassen && nw.klassen[klId];
        if (y && y.fortsetzung === wocheIso) { delete y.einheit; delete y.fortsetzung; if (/^Fortsetzung von KW/.test(y.notiz || "")) delete y.notiz; }
    }
}
// Ausgefallene Stunde verschieben: Die Stunde rückt in die nächste Woche, alle folgenden Stunden dieser Klasse rücken je eine Woche nach hinten.
function folgeWochen(wocheIso){ const p = plan(); return planWochen().map(iso).filter(d => d > wocheIso && !(p.wochen[d] && p.wochen[d].frei)); }
function kannVerschieben(wocheIso, kl){
    const p = plan(), w = p.wochen[wocheIso] || {}, x = klasseInWoche(w, kl), id = einheitFuer(w, kl);
    // ausgefallen – oder noch „offen“ (geplant, aber nicht gehalten) in einer Woche, die schon begonnen hat bzw. vorbei ist
    const offenVorbei = !x.status && wocheIso <= iso(montag(heuteUtc()));
    if (w.frei || !(x.status === "ausgefallen" || offenVorbei) || !id) return false;
    const n = folgeWochen(wocheIso)[0];
    return !!n && einheitFuer(p.wochen[n] || {}, kl) !== id;   // steht nicht schon in der nächsten Woche
}
function schiebenFragen(kl, andere, titel, nachKw){
    return new Promise(fertig => {
        const d = document.createElement("div");
        d.className = "vs-dlg";
        const alle = [kl, ...andere];
        d.innerHTML = `<div class="vs-box" role="dialog" aria-modal="true">
            <h3>⏭ Stunde verschieben</h3>
            <p><b>„${esc(titel)}“</b> wurde nicht gehalten. Sie kommt${nachKw ? ` in <b>KW ${nachKw}</b>` : " in die nächste Woche"} – alle folgenden Stunden rücken eine Woche nach hinten. Schon gehaltene Stunden bleiben, wo sie sind.</p>
            ${andere.length ? `<p class="vs-klein">Auch bei ${andere.map(o => esc(o.name)).join(", ")} ist diese Stunde diese Woche nicht als gehalten markiert.</p>` : ""}
            <div class="vs-knoepfe">
                ${andere.length ? `<button class="btn gruen" data-w="alle">${alle.map(o => esc(o.name)).join(" + ")} verschieben</button>` : ""}
                <button class="btn ${andere.length ? "" : "gruen"}" data-w="eine">${andere.length ? "Nur " + esc(kl.name) : esc(kl.name) + " verschieben"}</button>
                <button class="btn" data-w="">Abbrechen</button>
            </div></div>`;
        const zu = w => { d.remove(); fertig(w === "alle" ? alle : w === "eine" ? [kl] : null); };
        d.addEventListener("click", ev => { const b = ev.target.closest("button[data-w]"); if (b) zu(b.dataset.w); else if (ev.target === d) zu(""); });
        document.body.appendChild(d);
        d.querySelector("button").focus();
    });
}
// Ausgefallen, aber die Stunde steht schon in der nächsten Woche (von Hand eingetragen) → nur noch als „verschoben“ markieren
function schonNachgeplant(wocheIso, kl){
    const p = plan(), w = p.wochen[wocheIso] || {}, x = klasseInWoche(w, kl), id = einheitFuer(w, kl);
    if (w.frei || x.status !== "ausgefallen" || !id) return "";
    const n = folgeWochen(wocheIso)[0];
    return n && einheitFuer(p.wochen[n] || {}, kl) === id ? String(kw(tag(n))) : "";
}
function stundeVerschieben(wocheIso, klId){
    const p = plan(), kl = planKlassen().find(x => x.id === klId); if (!kl) return null;
    const id0 = einheitFuer(p.wochen[wocheIso] || {}, kl);
    // nur noch offene Wochen verschieben – gehaltene Stunden bleiben, wo sie sind
    const ziele = folgeWochen(wocheIso).filter(d => !klasseInWoche(p.wochen[d] || {}, kl).status);
    const alt = ziele.map(d => { const x = klasseInWoche(p.wochen[d] || {}, kl); return { id: einheitFuer(p.wochen[d] || {}, kl), fort: x.fortsetzung }; });
    const neu = [{ id: id0, fort: "" }, ...alt];
    const raus = neu.pop();
    ziele.forEach((d, i) => {
        if (!neu[i].id && !(p.wochen[d] && p.wochen[d].klassen && p.wochen[d].klassen[klId])) return;   // leere Wochen nicht anlegen
        const w = p.wochen[d] = p.wochen[d] || {};
        w.klassen = w.klassen || {};
        const x = w.klassen[klId] = w.klassen[klId] || {};
        const id = neu[i].id, plan_ = jeKlasse() ? "" : stufenThema(w, kl.stufe);
        if (id && id !== plan_) x.einheit = id; else delete x.einheit;
        if (/^Fortsetzung von KW/.test(x.notiz || "")) delete x.notiz;
        delete x.fortsetzung;
        if (neu[i].fort && i > 0) { x.fortsetzung = ziele[i - 1]; x.notiz = x.notiz || "Fortsetzung von KW " + kw(tag(ziele[i - 1])); }
    });
    const nachKw = ziele.length ? kw(tag(ziele[0])) : null;
    // die ausgefallene Woche zeigt jetzt „verschoben“ – die Stunde steht ja schon wieder im Plan
    const q = p.wochen[wocheIso].klassen = p.wochen[wocheIso].klassen || {};
    const qx = q[klId] = q[klId] || {};
    qx.status = "verschoben";
    if (nachKw && !qx.notiz) qx.notiz = "verschoben auf KW " + nachKw;
    return { titel: finde(id0)?.titel || "Stunde", kw: nachKw, raus: raus && raus.id ? (finde(raus.id)?.titel || "") : "" };
}
// Für die Präsentation (Sternenglas je Gruppe)
window.sozialGruppen = () => planKlassen();
// Klassenstufe einer Gruppe aus der Präsentation heraus ändern („1“–„4“ oder "" = gemischt)
window.sozialKlasseSetzen = (id, kl) => { const k = planKlassen().find(x => x.id === id); if (!k) return; if (kl) k.klasse = kl; else delete k.klasse; planSpeichern(); };
window.sozialSenden = d => senden(d);
/* Lesezeichen „Hier haben wir aufgehört“ – je Klasse im Jahresplan gespeichert (gilt auf allen Geräten) */
function lzListe(){ const p = plan(); if (!p.lesezeichen || typeof p.lesezeichen !== "object" || Array.isArray(p.lesezeichen)) p.lesezeichen = {}; return p.lesezeichen; }
window.sozialLesezeichen = {
    klassen: stufe => planKlassen().filter(k => !stufe || k.stufe === stufe),
    fuer: e => { const b = basisId(e), L = lzListe(); return Object.keys(L).filter(k => L[k] && L[k].id === b).map(k => Object.assign({}, L[k], { kl: k, klasse: k === "_" ? "" : ((planKlassen().find(x => x.id === k) || {}).name || k) })); },
    setzen: (klId, d) => { lzListe()[klId] = d; const info = fortsetzungEinplanen(klId, d.id); planSpeichern(); return info; },
    loeschen: klId => { delete lzListe()[klId]; planSpeichern(); }
};
// „Hier aufhören“: Die Stunde kommt für diese Klasse automatisch in die nächste Stunde (nächste Schulwoche, Ferien werden übersprungen).
// Was dort schon geplant war, rutscht – wie beim Verschieben – eine Woche nach hinten. Diese Woche bekommt „◐ angefangen“.
function fortsetzungEinplanen(klId, id){
    const p = plan(), kl = planKlassen().find(x => x.id === klId); if (!kl || !id) return null;
    const wi = iso(montag(heuteUtc())), w = p.wochen[wi] = p.wochen[wi] || {};
    if (einheitFuer(w, kl) === id) { w.klassen = w.klassen || {}; const x = w.klassen[klId] = w.klassen[klId] || {}; x.status = "angefangen"; }
    const ziele = folgeWochen(wi).filter(d => !klasseInWoche(p.wochen[d] || {}, kl).status);
    if (!ziele.length) return null;
    const erst = ziele[0], datum = kurzDatum(tag(erst));
    if (einheitFuer(p.wochen[erst] || {}, kl) === id) return { kw: kw(tag(erst)), datum, schon: true };   // steht schon drin
    const alt = ziele.map(d => { const x = klasseInWoche(p.wochen[d] || {}, kl); return { id: einheitFuer(p.wochen[d] || {}, kl), fort: x.fortsetzung, notiz: x.notiz }; });
    const neu = [{ id, fort: wi }, ...alt], raus = neu.pop();
    ziele.forEach((d, i) => {
        if (!neu[i].id && !(p.wochen[d] && p.wochen[d].klassen && p.wochen[d].klassen[klId])) return;   // leere Wochen nicht anlegen
        const ww = p.wochen[d] = p.wochen[d] || {};
        ww.klassen = ww.klassen || {};
        const x = ww.klassen[klId] = ww.klassen[klId] || {};
        const nid = neu[i].id, plan_ = jeKlasse() ? "" : stufenThema(ww, kl.stufe);
        if (nid && nid !== plan_) x.einheit = nid; else delete x.einheit;
        if (/^Fortsetzung von KW/.test(x.notiz || "")) delete x.notiz;
        delete x.fortsetzung;
        if (neu[i].fort) { const von = i === 0 ? wi : ziele[i - 1]; x.fortsetzung = von; x.notiz = x.notiz || "Fortsetzung von KW " + kw(tag(von)); }
    });
    return { kw: kw(tag(erst)), datum, raus: raus && raus.id ? (finde(raus.id)?.titel || "") : "" };
}
// Eintrag einer Klasse in einer Woche setzen (berücksichtigt das gemeinsame Stufen-Thema)
function klEinheitSetzen(d, kl, nid){
    const p = plan(), ww = p.wochen[d] = p.wochen[d] || {};
    ww.klassen = ww.klassen || {};
    const x = ww.klassen[kl.id] = ww.klassen[kl.id] || {};
    const plan_ = jeKlasse() ? "" : stufenThema(ww, kl.stufe);
    if (nid && nid !== plan_) x.einheit = nid; else delete x.einheit;
    delete x.fortsetzung; delete x.auto;
    if (/^Fortsetzung von KW/.test(x.notiz || "")) delete x.notiz;
    return x;
}
// Nächste Stunde: zuerst, was im Plan als Nächstes steht; sonst die Folgestunde der Reihe; sonst die nächste Stunde derselben Kategorie
function naechsteStunde(kl, id, abWoche, nurOhnePlan){
    const p = plan();
    if (!nurOhnePlan) for (const d of folgeWochen(abWoche)) { const n = einheitFuer(p.wochen[d] || {}, kl); if (n && n !== id && finde(n)) return finde(n); }
    const e = finde(id); if (!e) return null;
    const passt = x => x && !(x.nur34 && kl.stufe === "12");
    const reihe = danachIds(e).map(finde).filter(passt)[0]; if (reihe) return reihe;
    const alle = alleEinheiten().filter(x => x.kategorie === e.kategorie && passt(x));
    const i = alle.findIndex(x => basisId(x) === basisId(e));
    return i >= 0 && alle[i + 1] ? alle[i + 1] : null;
}
function naechsteEintragen(wocheIso, kl, id){
    const p = plan(), n = folgeWochen(wocheIso)[0]; if (!n || !id) return null;
    if (einheitFuer(p.wochen[n] || {}, kl)) return null;   // da steht schon etwas
    const nx = naechsteStunde(kl, id, n, true); if (!nx) return null;
    const nid = basisId(nx);
    if (folgeWochen(wocheIso).some(d => einheitFuer(p.wochen[d] || {}, kl) === nid)) return null;   // ist schon später eingeplant
    const x = klEinheitSetzen(n, kl, nid); x.auto = wocheIso;
    return nx;
}
function naechsteAustragen(wocheIso, kl){
    const p = plan(), n = folgeWochen(wocheIso)[0], x = n && p.wochen[n] && p.wochen[n].klassen && p.wochen[n].klassen[kl.id];
    if (x && x.auto === wocheIso && !x.status) { delete x.einheit; delete x.auto; }
}
// Eine Stunde wurde vorgezogen und schon ganz geschafft: aus den kommenden Wochen herausnehmen, der Rest rückt nach
function vorgezogenErledigt(wocheIso, kl, id){
    const p = plan(), ziele = folgeWochen(wocheIso).filter(d => !klasseInWoche(p.wochen[d] || {}, kl).status);
    const k = ziele.findIndex(d => einheitFuer(p.wochen[d] || {}, kl) === id);
    if (k < 0) return;
    for (let i = k; i < ziele.length; i++) {
        const nid = i + 1 < ziele.length ? einheitFuer(p.wochen[ziele[i + 1]] || {}, kl) : "";
        if (!nid && !(p.wochen[ziele[i]] && p.wochen[ziele[i]].klassen && p.wochen[ziele[i]].klassen[kl.id])) continue;
        klEinheitSetzen(ziele[i], kl, nid);
    }
}
window.sozialLesezeichen.gehalten = (klId, id) => {
    const p = plan(), kl = planKlassen().find(x => x.id === klId); if (!kl || !id) return null;
    const wi = iso(montag(heuteUtc())), w = p.wochen[wi] = p.wochen[wi] || {};
    const L = lzListe(); if (L[klId] && L[klId].id === id) delete L[klId];
    if (einheitFuer(w, kl) === id || !einheitFuer(w, kl)) {
        if (!einheitFuer(w, kl)) klEinheitSetzen(wi, kl, id);
        klassenStatusSetzen(wi, klId, "gehalten");
    } else {
        vorgezogenErledigt(wi, kl, id);
        w.klassen = w.klassen || {}; const x = w.klassen[klId] = w.klassen[klId] || {};
        const t = "+ „" + (finde(id)?.titel || "") + "“ geschafft"; if (!(x.notiz || "").includes(t)) x.notiz = ((x.notiz || "") + " " + t).trim();
    }
    planSpeichern();
    const nx = naechsteStunde(kl, id, wi);
    return { naechste: nx ? { id: basisId(nx), titel: nx.titel } : null };
};
window.sozialFinde = id => finde(id);
window.sozialVorher = e => vorherIds(e).map(finde).filter(Boolean);
function naechsterStatus(st){ return STATUS_FOLGE[(STATUS_FOLGE.indexOf(st || "") + 1) % STATUS_FOLGE.length]; }
function planKlassen(){
    const p = plan();
    if (!mitPlan()) return [];
    if (!Array.isArray(p.klassen)) p.klassen = KLASSEN_STANDARD.map(k => ({ ...k }));
    return p.klassen;
}
// Eintrag einer Klasse in einer Woche (ältere Pläne: „erledigt“ gilt für alle Klassen)
function klasseInWoche(w, k){
    const x = (w.klassen && w.klassen[k.id]) || {};
    return { status: x.status || (w.erledigt && !w.klassen ? "gehalten" : ""), einheit: x.einheit || "", notiz: x.notiz || "", fortsetzung: x.fortsetzung || "" };
}
// Thema einer Woche für eine Stufe ("12" / "34"); ältere Pläne haben nur ein gemeinsames Thema
/* Themen, die aufeinander aufbauen: Stunde → Stunden, die vorher dran sein sollten */
const AUFBAU = {
    "v-koerpersprache": ["v-gefuehle-erkennen"],
    "v-empathie": ["v-gefuehle-erkennen"],
    "v-wut-werkzeugkasten": ["v-gefuehle-erkennen"],
    "v-traurig-troesten": ["v-gefuehle-erkennen"],
    "v-angst-okay": ["v-gefuehle-erkennen"],
    "v-kompromisse": ["v-streit-loesen"],
    "v-entschuldigen": ["v-streit-loesen"],
    "v-um-hilfe-bitten": ["v-petzen-hilfe"],
    "v-freundschaft": ["v-neue-freunde"],
    "v-mitspielen-lassen": ["v-freundschaft"],
    "v-stolz-auf-mich": ["v-meine-staerken"],
    "v-fehler-lernhelfer": ["v-meine-staerken"],
    "v-komplimente": ["v-meine-staerken"],
    "v-pause-fair": ["v-regeln-miteinander"],
    "k-schlichten": ["v-streit-loesen"],
    "k-wut-eisberg": ["k-wut-frueh"],
    "k-provokation": ["k-eskalation"],
    "k-rache": ["k-eskalation"],
    "k-mutter": ["k-sprueche"],
    "k-mutter-2": ["k-mutter"],
    "k-mutter-3": ["k-mutter-2"],
    "k-schimpfwoerter": ["k-mutter"],
    "k-sprachregel": ["k-mutter", "k-schimpfwoerter"],
    "k-am-boden": ["k-eskalation"],
    "k-koerpergrenzen": ["v-nein-sagen"],
    "k-konsequenzen": ["k-mist-gebaut"],
    "k-verpetzen": ["v-petzen-hilfe"]
};
function basisId(e){ return e ? (e.ersetzt || e.id) : ""; }
function vorherIds(e){ return (AUFBAU[basisId(e)] || []).filter(id => finde(id)); }
function danachIds(e){ const b = basisId(e); return Object.keys(AUFBAU).filter(k => AUFBAU[k].includes(b) && finde(k)); }
// Fehlt eine Vorgänger-Stunde in den Wochen vor dieser Woche (für diese Stufe)?
function fehltVorher(e, st, wocheIso){
    const p = DATEN.jahresplan; if (!e || !p || !p.wochen) return [];
    return vorherIds(e).filter(pid => {
        const pe = finde(pid); if (pe && pe.nur34 && st === "12") return false;
        return !Object.entries(p.wochen).some(([k, w]) => k < wocheIso && !w.frei && [stufenThema(w, st), ...Object.values(w.klassen || {}).map(x => x && x.einheit)].some(t => t && basisId(finde(t)) === pid));
    });
}
function stufenThema(w, st){ return (w && w.einheiten && Object.prototype.hasOwnProperty.call(w.einheiten, st)) ? (w.einheiten[st] || "") : ((w && w.einheit) || ""); }
function wochenThemen(w){ return [...new Set([...(jeKlasse() ? [] : [stufenThema(w, "12"), stufenThema(w, "34")]), ...Object.values((w && w.klassen) || {}).map(x => x && x.einheit)].filter(Boolean))]; }
// Themen je Klasse planen (statt nur je Klassenstufe)
function jeKlasse(){ return !!(DATEN.jahresplan && DATEN.jahresplan.jeKlasse) && planKlassen().length > 0; }
function planModusSetzen(an){
    const p = plan(), klassen = planKlassen();
    Object.values(p.wochen).forEach(w => {
        if (!w || w.frei) return;
        klassen.forEach(k => {
            const st = stufenThema(w, k.stufe);
            if (an) { if (st) { w.klassen = w.klassen || {}; const x = w.klassen[k.id] = w.klassen[k.id] || {}; if (!x.einheit) x.einheit = st; } }
            else { const x = w.klassen && w.klassen[k.id]; if (x && x.einheit && x.einheit === st && !x.fortsetzung) delete x.einheit; }
        });
    });
    p.jeKlasse = !!an;
}
function stufenThemaSetzen(w, st, id){
    w.einheiten = w.einheiten || { "12": w.einheit || "", "34": w.einheit || "" };
    w.einheiten[st] = id;
    w.einheit = w.einheiten["34"] || w.einheiten["12"] || "";   // für ältere Stellen
}
function einheitFuer(w, k){ const x = klasseInWoche(w, k); return x.einheit || (jeKlasse() ? "" : stufenThema(w, k.stufe)) || ""; }
// Auswertung je Klasse: gehalten · ausgefallen · nachzuholen (ausgefallen und später nicht gehalten)
function klassenStand(){
    const p = plan(), wochen = planWochen();
    return planKlassen().map(k => {
        const gehalten = [], ausgefallen = []; let entfallen = 0, angefangen = 0;
        wochen.forEach(d => {
            const w = p.wochen[iso(d)];
            if (!w || w.frei) return;
            const x = klasseInWoche(w, k), id = einheitFuer(w, k);
            if (x.status === "gehalten" && id) gehalten.push({ d, id });
            if (x.status === "ausgefallen" && id) ausgefallen.push({ d, id });
            if (x.status === "entfaellt") entfallen++;
            if (x.status === "angefangen") angefangen++;
            // Klasse hat in dieser Woche etwas anderes gemacht (z. B. nachgeholt) → das geplante Thema fehlt ihr noch
            const geplant = jeKlasse() ? "" : stufenThema(w, k.stufe);
            if (x.status === "gehalten" && geplant && id !== geplant) ausgefallen.push({ d, id: geplant, verschoben: true });
        });
        const gehaltenIds = new Set(gehalten.map(g => finde(g.id)?.id || g.id));
        const nachholen = ausgefallen.filter(a => !gehaltenIds.has(finde(a.id)?.id || a.id));
        return { k, gehalten, ausgefallen, nachholen, entfallen, angefangen };
    });
}
function zeigeJahresplan(){
    reiterSetzen("jahresplan");
    const p = plan();
    const klassen = planKlassen();
    const wochen = planWochen();
    const heute = montag(heuteUtc());
    const alle = alleEinheiten().sort(katSort);
    const gruppen = [...new Set(alle.map(e => e.kategorie))];
    const optionen = (sel, leerText = "– noch offen –", mitFrei = true) => `<option value="">${leerText}</option>${mitFrei ? `<option value="@frei" ${sel === "@frei" ? "selected" : ""}>Ferien / fällt aus</option>` : ""}` +
        gruppen.map(g => `<optgroup label="${esc(g)}">${alle.filter(e => e.kategorie === g).map(e => {
            const wert = e.ersetzt || e.id;
            return `<option value="${esc(wert)}" ${sel === wert || sel === e.id ? "selected" : ""}>${esc(e.titel)}</option>`; }).join("")}</optgroup>`).join("");
    const verplant = new Set(Object.values(p.wochen).flatMap(w => w ? wochenThemen(w) : []).map(id => finde(id)?.id));
    const offen = alle.filter(e => !verplant.has(e.id));
    const anzahl = wochen.filter(d => p.wochen[iso(d)] && wochenThemen(p.wochen[iso(d)]).length).length;
    const zweiStufen = klassen.some(k => k.stufe === "12") && klassen.some(k => k.stufe === "34");
    const stand = klassenStand();
    const stufeName = (st, kl) => kl ? "Klasse " + kl : st === "34" ? LABEL_34 : LABEL_12;
    const jeKl = jeKlasse();

    inhalt.innerHTML = `
        <div class="karte"><h2>Schuljahr</h2>
            <div class="plan-einstellung">
                <div><label class="feld">Erste Woche</label><input type="date" id="planStart" value="${esc(p.start)}"></div>
                <div><label class="feld">Letzte Woche</label><input type="date" id="planEnde" value="${esc(p.ende)}"></div>
                <div style="flex:1 1 200px"><span class="speicherstatus" id="planStatus"></span></div>
            </div>
            <p style="margin:12px 0 0;font-weight:700">${anzahl} von ${wochen.length} Wochen verplant</p>
            ${klassen.length ? `<div class="plan-modus"><span>Themen planen:</span><button class="btn klein ${jeKl ? "" : "gold"}" data-modus="0">${NEUES_LERNANGEBOT ? "nach Klassenstufe (1 · 2)" : "nach Klassenstufe (1/2 · 3/4)"}</button><button class="btn klein ${jeKl ? "gold" : ""}" data-modus="1">für jede Klasse einzeln</button></div>` : ""}
            ${klassen.length ? `<details class="ed-block" style="margin:14px 0 0"><summary style="font-weight:900;cursor:pointer">Meine Klassen (${klassen.map(k => esc(k.name)).join(", ")}) bearbeiten</summary>
                <div id="klassenListe" style="display:flex;flex-direction:column;gap:8px;margin-top:10px">${klassen.map((k, i) => `<div class="kl-zeile" data-i="${i}">
                    <input type="text" class="kl-name" value="${esc(k.name)}" maxlength="12" style="max-width:140px">
                    <select class="kl-stufe" style="max-width:190px" title="Klassenstufe – bestimmt z. B. den Zahlenraum beim Rechnen">${(NEUES_LERNANGEBOT ? [["1","12","Klasse 1"],["2","34","Klasse 2"]] : [["1","12","Klasse 1"],["2","12","Klasse 2"],["","12","Kl. 1/2 gemischt"],["3","34","Klasse 3"],["4","34","Klasse 4"],["","34","Kl. 3/4 gemischt"]]).map(([kl, st, t]) => `<option value="${kl}|${st}" ${k.stufe === st && (k.klasse || "") === kl ? "selected" : ""}>${t}</option>`).join("")}</select>
                    <button class="btn klein rot kl-weg" title="Klasse entfernen"><i class="fa-solid fa-trash"></i></button></div>`).join("")}</div>
                <button class="btn klein" id="klasseNeu" style="margin-top:10px"><i class="fa-solid fa-plus"></i> Klasse hinzufügen</button>
                <p class="ed-hilfe">Nur Klassenbezeichnungen – keine Namen von Kindern.</p></details>` : ""}
        </div>
        ${klassen.length ? `<div class="karte"><h2>Stand je Klasse</h2><div class="kl-stand">${stand.map(s => `<div class="kl-karte">
            <div class="kl-kopf"><b>${esc(s.k.name)}</b><span class="chip ${s.k.stufe === "34" ? "gold" : ""}">${stufeName(s.k.stufe, s.k.klasse)}</span></div>
            <div class="kl-zahlen"><span class="ok">✓ ${s.gehalten.length} gehalten</span><span class="aus">✗ ${s.ausgefallen.filter(a => !a.verschoben).length} ausgefallen</span>${s.angefangen ? `<span style="color:#b07a12">◐ ${s.angefangen} angefangen</span>` : ""}${s.entfallen ? `<span style="color:#7c8a94">– ${s.entfallen} entfallen</span>` : ""}</div>
            ${s.nachholen.length ? `<div class="kl-nach"><b>Nachholen:</b> ${s.nachholen.map(n => { const e = finde(n.id); return e ? `<a href="#stunde/${encodeURIComponent(e.id)}">${esc(e.titel)}</a> <small>(KW ${kw(n.d)})</small>` : ""; }).join(", ")}</div>` : `<div class="kl-nach leer">Nichts nachzuholen 👍</div>`}
            </div>`).join("")}</div></div>` : ""}
        ${offen.length ? `<div class="karte"><h2>Noch nicht verplant</h2><div class="chips" style="display:flex;gap:8px;flex-wrap:wrap">${offen.map(e => `<a class="chip" style="text-decoration:none;font-size:13px" href="#stunde/${encodeURIComponent(e.id)}">${esc(e.titel)}</a>`).join("")}</div></div>` : ""}
        <div class="karte" style="padding:12px 14px">
            ${klassen.length ? `<p class="ed-hilfe" style="margin:0 0 8px">Klick auf das Kästchen einer Klasse: ○ offen → ✓ gehalten → ◐ angefangen (dieselbe Stunde wird für diese Klasse automatisch in die nächste Woche übernommen) → ✗ ausgefallen (kommt auf die Nachhol-Liste – mit ⏭ verschieben rückt die Stunde in die nächste Woche, alle folgenden eine Woche nach hinten) → – entfällt (z. B. Ausflug, kein Termin – wird nicht nachgeholt). ${jeKl ? "Das Thema wählst du direkt bei jeder Klasse. Mit <i class=\"fa-solid fa-sliders\"></i> trägst du eine Notiz je Klasse ein." : "Mit <i class=\"fa-solid fa-sliders\"></i> kannst du für eine Klasse ein anderes Thema (z. B. Nachholstunde) und eine Notiz eintragen."}</p>` : ""}
            <div style="overflow-x:auto"><table class="plan">
            <thead><tr><th>KW</th><th>Woche ab</th>${jeKl ? "" : zweiStufen ? `<th>Thema ${LABEL_12}</th><th>Thema ${LABEL_34}</th>` : "<th>Stunde</th>"}${klassen.map(k => `<th class="kl-th${jeKl ? " breit" : ""}" title="${stufeName(k.stufe, k.klasse)}">${esc(k.name)}${jeKl ? ` <small>${stufeName(k.stufe, k.klasse)}</small>` : ""}</th>`).join("")}<th>Notiz</th>${klassen.length ? "" : `<th title="erledigt"><i class="fa-solid fa-check"></i></th>`}<th></th></tr></thead>
            <tbody>${wochen.map(d => {
                const k = iso(d), w = p.wochen[k] || {};
                const wahlZelle = (st, label) => {
                    const id = stufenThema(w, st), wert = w.frei ? "@frei" : id, ee = id && !w.frei ? finde(id) : null;
                    const fehlt = ee ? fehltVorher(ee, st, k) : [];
                    return `<td data-label="${label}"><div class="plan-wahl-zeile"><select class="plan-wahl" data-st="${st}">${optionen(wert)}${id && !w.frei && !ee ? `<option value="${esc(id)}" selected>(gelöschte Stunde)</option>` : ""}</select>${ee ? `<a class="btn klein plan-oeffnen" href="#stunde/${encodeURIComponent(ee.id)}" title="${esc(ee.titel)} öffnen"><i class="fa-solid fa-arrow-right"></i></a>` : ""}</div>${fehlt.length ? `<div class="plan-aufbau">🔗 Baut auf ${fehlt.map(f => `„${esc(finde(f).titel)}“`).join(" und ")} – am besten vorher einplanen</div>` : ""}</td>`;
                };
                const zellen = jeKl ? klassen.map(kl => {
                    const x = klasseInWoche(w, kl), id = x.einheit, ee = id && !w.frei ? finde(id) : null;
                    const fehlt = ee ? fehltVorher(ee, kl.stufe, k) : [];
                    const unpassend = ee && ee.nur34 && kl.stufe === "12";
                    return `<td class="kl-thema${unpassend ? " unpassend" : ""}" data-label="${esc(kl.name)} · ${stufeName(kl.stufe, kl.klasse)}"><div class="plan-wahl-zeile">
                        <button class="kl-status ${x.status || "offen"}" data-kl="${esc(kl.id)}" ${w.frei ? "disabled" : ""} title="${esc(kl.name)}: ${STATUS[x.status].text}">${STATUS[x.status].zeichen}</button>
                        <select class="plan-wahl" data-kl="${esc(kl.id)}">${optionen(w.frei ? "@frei" : id)}${id && !w.frei && !ee ? `<option value="${esc(id)}" selected>(gelöschte Stunde)</option>` : ""}</select>
                        ${ee ? `<a class="btn klein plan-oeffnen" href="#stunde/${encodeURIComponent(ee.id)}" title="${esc(ee.titel)} öffnen"><i class="fa-solid fa-arrow-right"></i></a>` : ""}</div>
                        ${schonNachgeplant(k, kl) ? `<button class="plan-schieben schon" data-kl="${esc(kl.id)}" data-schon="${schonNachgeplant(k, kl)}" title="Die Stunde steht schon in der nächsten Woche – hier nur als verschoben markieren (dann ist sie nicht mehr auf der Nachhol-Liste).">⏭ steht in KW ${schonNachgeplant(k, kl)} – als verschoben markieren</button>` : ""}${kannVerschieben(k, kl) ? `<button class="plan-schieben" data-kl="${esc(kl.id)}" title="Die Stunde kommt in die nächste Woche, alle folgenden Stunden von ${esc(kl.name)} rücken eine Woche nach hinten.">⏭ verschieben</button>` : ""}${x.fortsetzung && ee ? '<div class="plan-aufbau">↻ Fortsetzung der Vorwoche</div>' : ""}${unpassend ? `<div class="plan-aufbau">⚠️ Stunde ist ${NEUES_LERNANGEBOT ? "für Klasse 2 gedacht" : "für Kl. 3/4 gedacht"}</div>` : ""}${fehlt.length ? `<div class="plan-aufbau">🔗 Baut auf ${fehlt.map(f => `„${esc(finde(f).titel)}“`).join(" und ")} – am besten vorher</div>` : ""}</td>`;
                }).join("") : klassen.map(kl => {
                    const x = klasseInWoche(w, kl);
                    const thema = stufenThema(w, kl.stufe), te = thema ? finde(thema) : null;
                    const anders = x.einheit && x.einheit !== thema ? finde(x.einheit) : null;
                    const unpassend = !anders && te && te.nur34 && kl.stufe === "12";
                    return `<td class="kl-zelle${unpassend ? " unpassend" : ""}" data-label="${esc(kl.name)}"><button class="kl-status ${x.status || "offen"}" data-kl="${esc(kl.id)}" ${w.frei ? "disabled" : ""} title="${esc(kl.name)}: ${STATUS[x.status].text}${unpassend ? " · Achtung: Stunde nur für ${LABEL_34} – über die Schieberegler ein anderes Thema wählen" : ""}${anders ? (x.fortsetzung ? " · Fortsetzung: " : " · ") + esc(anders.titel) : ""}${x.notiz ? " · " + esc(x.notiz) : ""}">${STATUS[x.status].zeichen}</button>${x.fortsetzung && anders ? '<span class="kl-fort" title="Fortsetzung der Vorwoche">↻</span>' : anders || x.notiz ? '<span class="kl-punkt" title="eigenes Thema / Notiz"></span>' : ""}${kannVerschieben(k, kl) ? `<button class="plan-schieben mini" data-kl="${esc(kl.id)}" title="Verschieben: Die Stunde kommt für ${esc(kl.name)} in die nächste Woche, alle folgenden rücken eine Woche nach hinten.">⏭</button>` : ""}</td>`;
                }).join("");
                const details = klassen.length && !w.frei ? `<tr class="kl-details" data-fuer="${k}" hidden><td colspan="${(jeKl ? 4 : 5 + (zweiStufen ? 1 : 0)) + klassen.length}"><div class="kl-detail-raster">${klassen.map(kl => {
                    const x = klasseInWoche(w, kl);
                    return `<div class="kl-detail" data-kl="${esc(kl.id)}"><b>${esc(kl.name)}</b>
                        <select class="kl-d-status">${[...STATUS_FOLGE, ...(x.status === "verschoben" ? ["verschoben"] : [])].map(st => `<option value="${st}" ${x.status === st ? "selected" : ""}>${STATUS[st].zeichen} ${STATUS[st].text}</option>`).join("")}</select>
                        ${jeKl ? "" : `<select class="kl-d-einheit">${optionen(x.einheit, "wie geplant", false)}</select>`}
                        <input type="text" class="kl-d-notiz" value="${esc(x.notiz)}" placeholder="Notiz (z. B. Ausflug, Wandertag)"></div>`; }).join("")}</div></td></tr>` : "";
                return `<tr data-woche="${k}" class="${+d === +heute ? "jetzt" : ""} ${w.frei ? "frei" : ""} ${w.erledigt ? "erledigt" : ""}">
                    <td class="kw">KW ${kw(d)}</td><td class="datum">${kurzDatum(d)}${+d === +heute ? ' <span class="chip gold">jetzt</span>' : ""}</td>
                    ${jeKl ? "" : zweiStufen ? wahlZelle("12", "Thema " + LABEL_12) + wahlZelle("34", "Thema " + LABEL_34) : wahlZelle(klassen.length ? klassen[0].stufe : "34", "Stunde")}
                    ${zellen}
                    <td data-label="Notiz"><input type="text" class="plan-notiz" value="${esc(w.notiz || "")}" placeholder="Notiz"></td>
                    ${klassen.length ? "" : `<td><input type="checkbox" class="plan-erledigt" ${w.erledigt ? "checked" : ""} ${w.frei ? "disabled" : ""} title="erledigt"></td>`}
                    <td style="white-space:nowrap">${klassen.length && !w.frei ? `<button class="btn klein kl-mehr" title="${jeKl ? "Je Klasse: Status, Notiz" : "Je Klasse: anderes Thema, Notiz"}"><i class="fa-solid fa-sliders"></i></button> ` : ""}</td></tr>${details}`;
            }).join("")}</tbody></table></div></div>`;

    const datumAendern = () => {
        const s = document.getElementById("planStart").value, en = document.getElementById("planEnde").value;
        if (!s || !en || s > en) { toast("Bitte gültige Daten eingeben (erste Woche vor letzter Woche).", true); return; }
        if ((tag(en) - tag(s)) / 864e5 > 7 * 59) { toast("Höchstens 60 Wochen.", true); return; }
        p.start = iso(montag(tag(s))); p.ende = en;
        planSpeichern(); zeigeJahresplan();
    };
    inhalt.querySelectorAll("[data-modus]").forEach(b => b.addEventListener("click", () => {
        const an = b.dataset.modus === "1"; if (an === jeKl) return;
        planModusSetzen(an); planSpeichern(); zeigeJahresplanBehalten();
        toast(an ? "Themen werden jetzt je Klasse geplant – bisherige Themen wurden übernommen." : "Themen werden wieder je Klassenstufe geplant.");
    }));
    document.getElementById("planStart").addEventListener("change", datumAendern);
    document.getElementById("planEnde").addEventListener("change", datumAendern);

    // Klassen bearbeiten
    const kl = document.getElementById("klassenListe");
    if (kl) {
        kl.querySelectorAll(".kl-zeile").forEach(z => {
            const k = p.klassen[+z.dataset.i];
            z.querySelector(".kl-name").addEventListener("change", ev => { k.name = ev.target.value.trim().slice(0, 12) || k.name; planSpeichern(); zeigeJahresplan(); });
            z.querySelector(".kl-stufe").addEventListener("change", ev => { const [kl, st] = ev.target.value.split("|"); k.stufe = st; if (kl) k.klasse = kl; else delete k.klasse; planSpeichern(); zeigeJahresplan(); });
            z.querySelector(".kl-weg").addEventListener("click", () => {
                if (!confirm(`Klasse ${k.name} entfernen? Die Häkchen dieser Klasse werden nicht mehr angezeigt.`)) return;
                p.klassen.splice(+z.dataset.i, 1); planSpeichern(); zeigeJahresplan();
            });
        });
        document.getElementById("klasseNeu").addEventListener("click", () => {
            if (p.klassen.length >= 8) { toast("Höchstens 8 Klassen.", true); return; }
            let n = p.klassen.length + 1; while (p.klassen.some(k => k.id === "gs" + n)) n++;
            p.klassen.push({ id: "gs" + n, name: "GS" + n, stufe: "12" }); planSpeichern(); zeigeJahresplan();
            const d = inhalt.querySelector("details"); if (d) d.open = true;
        });
    }

    inhalt.querySelectorAll("tr[data-woche]").forEach(tr => {
        const k = tr.dataset.woche;
        const eintrag = () => (p.wochen[k] = p.wochen[k] || {});
        const klEintrag = id => { const w = eintrag(); if (!w.klassen) { w.klassen = {}; if (w.erledigt) planKlassen().forEach(x => w.klassen[x.id] = { status: "gehalten" }); } return (w.klassen[id] = w.klassen[id] || {}); };
        tr.querySelectorAll(".plan-wahl").forEach(sel => sel.addEventListener("change", ev => {
            const v = ev.target.value, w = eintrag();
            if (sel.dataset.kl) {   // je Klasse
                if (v === "@frei") { w.frei = true; w.erledigt = false; }
                else { if (w.frei) w.frei = false; const x = klEintrag(sel.dataset.kl); if (v) x.einheit = v; else delete x.einheit; delete x.fortsetzung; }
                planSpeichern(); zeigeJahresplanBehalten(); return;
            }
            if (v === "@frei") { w.frei = true; w.einheit = ""; w.einheiten = { "12": "", "34": "" }; w.erledigt = false; }
            else {
                if (w.frei) { w.frei = false; w.einheiten = { "12": "", "34": "" }; }
                if (zweiStufen) stufenThemaSetzen(w, sel.dataset.st, v);
                else { w.einheit = v; w.einheiten = { "12": v, "34": v }; }
            }
            planSpeichern(); zeigeJahresplanBehalten();
        }));
        tr.querySelector(".plan-notiz").addEventListener("input", ev => { eintrag().notiz = ev.target.value; planSpeichern(); });
        const erl = tr.querySelector(".plan-erledigt");
        if (erl) erl.addEventListener("change", ev => { eintrag().erledigt = ev.target.checked; tr.classList.toggle("erledigt", ev.target.checked); planSpeichern(); });
        tr.querySelectorAll(".kl-status").forEach(btn => btn.addEventListener("click", () => {
            const x = klEintrag(btn.dataset.kl), neu = naechsterStatus(x.status), kl = planKlassen().find(o => o.id === btn.dataset.kl);
            klassenStatusSetzen(k, btn.dataset.kl, neu);
            if (neu === "ausgefallen" && kl && kannVerschieben(k, kl)) {   // ausgefallen = gleich in die nächste Woche
                const vorher = JSON.stringify(p.wochen), r = stundeVerschieben(k, kl.id);
                if (r) hinweisRueckgaengig(`⏭ ${kl.name}: „${r.titel}“ ist jetzt in KW ${r.kw} – die weiteren Stunden rutschen eine Woche nach hinten.${r.raus ? " Passt nicht mehr: „" + r.raus + "“" : ""}`, () => {
                    p.wochen = JSON.parse(vorher); const w = p.wochen[k] = p.wochen[k] || {}; w.klassen = w.klassen || {}; (w.klassen[kl.id] = w.klassen[kl.id] || {}).nichtSchieben = true;
                    planSpeichern(); zeigeJahresplanBehalten();
                });
            }
            planSpeichern(); zeigeJahresplanBehalten();
        }));
        tr.querySelectorAll(".plan-schieben").forEach(btn => btn.addEventListener("click", async () => {
            const kl = planKlassen().find(x => x.id === btn.dataset.kl); if (!kl) return;
            if (btn.dataset.schon) {
                const w = p.wochen[k] = p.wochen[k] || {}; w.klassen = w.klassen || {};
                const x = w.klassen[kl.id] = w.klassen[kl.id] || {};
                x.status = "verschoben"; if (!x.notiz) x.notiz = "verschoben auf KW " + btn.dataset.schon;
                planSpeichern(); zeigeJahresplanBehalten(); toast(`${kl.name}: als verschoben markiert (KW ${btn.dataset.schon}).`); return;
            }
            const andere = planKlassen().filter(o => o.id !== kl.id && kannVerschieben(k, o));
            const titel = finde(einheitFuer(p.wochen[k] || {}, kl))?.titel || "die Stunde";
            const naechste = folgeWochen(k).find(d => !klasseInWoche(p.wochen[d] || {}, kl).status);
            const welche = await schiebenFragen(kl, andere, titel, naechste ? kw(tag(naechste)) : "");
            if (!welche) return;
            const ergebnisse = welche.map(o => [o, stundeVerschieben(k, o.id)]).filter(([, r]) => r);
            planSpeichern(); zeigeJahresplanBehalten();
            const r = ergebnisse[0] && ergebnisse[0][1];
            const raus = ergebnisse.filter(([, r]) => r.raus).map(([o, r]) => `${o.name}: „${r.raus}“`);
            toast(`Verschoben (${welche.map(o => o.name).join(", ")})${r && r.kw ? " – die Stunde ist jetzt in KW " + r.kw : ""}.${raus.length ? " Passt nicht mehr in den Plan: " + raus.join(", ") : ""}`);
        }));
        const mehr = tr.querySelector(".kl-mehr"), det = inhalt.querySelector(`tr.kl-details[data-fuer="${k}"]`);
        if (mehr && det) {
            mehr.addEventListener("click", () => { det.hidden = !det.hidden; });
            det.querySelectorAll(".kl-detail").forEach(box => {
                const id = box.dataset.kl;
                box.querySelector(".kl-d-status").addEventListener("change", ev => { klEintrag(id); klassenStatusSetzen(k, id, ev.target.value); planSpeichern(); });
                const kde = box.querySelector(".kl-d-einheit"); if (kde) kde.addEventListener("change", ev => { klEintrag(id).einheit = ev.target.value; planSpeichern(); });
                box.querySelector(".kl-d-notiz").addEventListener("input", ev => { klEintrag(id).notiz = ev.target.value.slice(0, 200); planSpeichern(); });
                // Zeile neu zeichnen, wenn die Details zugeklappt werden
            });
            mehr.addEventListener("click", () => { if (det.hidden) zeigeJahresplanBehalten(); });
        }
    });
}
// neu zeichnen und Scrollposition behalten
function zeigeJahresplanBehalten(){ const y = window.scrollY; zeigeJahresplan(); window.scrollTo(0, y); }

/* ---------- Material-Bibliothek (alle Vorlagen nach Thema) ---------- */
function materialEintraege(ids, ziel){
    const SM = window.sozialMaterial; SM.cssLaden();
    const mats = ids.map(id => Object.assign({ id }, SM.bibliothek[id]));
    ziel.innerHTML = mats.map((m, k) => `<div class="m-eintrag"><div class="vorschau" data-k="${k}"></div><strong>${esc(m.titel)}</strong>${m.wozu ? `<div class="m-wozu"><b>Wofür?</b> ${esc(m.wozu)}</div>` : ""}<small>${SM.seitenZahl(m)} Seite${SM.seitenZahl(m) > 1 ? "n" : ""}${m.hinweis ? " · " + esc(m.hinweis) : ""}</small><button class="btn klein blau" data-d="${k}"><i class="fa-solid fa-print"></i> Drucken</button></div>`).join("");
    ziel.querySelectorAll("[data-k]").forEach(r => SM.vorschau(r, mats[+r.dataset.k]));
    ziel.querySelectorAll("[data-d]").forEach(btn => btn.addEventListener("click", () => SM.drucken([mats[+btn.dataset.d]], mats[+btn.dataset.d].titel)));
}
function materialBibliothekZeigen(bib){
    const SM = window.sozialMaterial, gruppen = {};
    Object.entries(SM.bibliothek).forEach(([id, m]) => (gruppen[m.gruppe] = gruppen[m.gruppe] || []).push(id));
    // Im Vertretungs- bzw. Lernangebot-Bereich die eigenen Vorlagen zuerst
    const vorn = { vertretung: "Vertretung", lernangebot: "Lernangebot" }[window.BEREICH.key];
    const namen = Object.keys(gruppen).sort((a, b) => vorn ? (b.startsWith(vorn) - a.startsWith(vorn)) : ((a.startsWith("Vertretung") || a.startsWith("Lernangebot")) - (b.startsWith("Vertretung") || b.startsWith("Lernangebot"))));
    bib.innerHTML = namen.map((g, k) => `<details class="ed-block" data-g="${esc(g)}"><summary style="font-weight:900;cursor:pointer">${esc(g)} <span class="chip">${gruppen[g].length}</span></summary><div class="m-uebersicht" style="margin-top:12px"></div></details>`).join("");
    bib.querySelectorAll("details").forEach(d => d.addEventListener("toggle", () => { const z = d.querySelector(".m-uebersicht"); if (d.open && !z.childElementCount) materialEintraege(gruppen[d.dataset.g], z); }));
}

/* ---------- Rituale ---------- */
function rituale(){ return typeof DATEN.rituale === "string" && DATEN.rituale.trim() ? DATEN.rituale : (window.SOZIAL_RITUALE_STANDARD || ""); }
function zeigeRituale(bearbeiten = false){
    reiterSetzen("rituale");
    const SM = window.sozialMaterial || {};
    if (!bearbeiten && window.BEREICH.key !== "sozial") {
        inhalt.innerHTML = window.sozialMaterial ? `<div class="karte"><h2><i class="fa-solid fa-box-archive"></i> Material-Bibliothek</h2><p class="ed-hilfe" style="margin-top:0">Alle Vorlagen zum Ausdrucken. Thema aufklappen, um die Vorschau zu sehen.</p><div id="ritBib"></div></div>` : "";
        if (window.sozialMaterial) materialBibliothekZeigen(document.getElementById("ritBib"));
        return;
    }
    if (!bearbeiten) {
        inhalt.innerHTML = `<div class="karte"><div class="detail-kopf" style="margin:0"><div class="titel"><h2 style="margin:0">Feste Rituale</h2>
            <p style="color:var(--grau);font-weight:700;margin:6px 0 0">Gelten für jede Stunde – geben den Kindern Sicherheit und sparen Erklärzeit.</p></div>
            <div class="knopfleiste"><button class="btn nacht" id="ritBearb"><i class="fa-solid fa-pen"></i> Bearbeiten</button>
            <button class="btn blau" id="ritDruck"><i class="fa-solid fa-print"></i> Drucken</button></div></div>
            <div class="md" style="margin-top:16px">${md(rituale())}</div></div>
            ${window.sozialMaterial ? `<div class="karte"><div class="detail-kopf" style="margin:0 0 6px"><div class="titel"><h2 style="margin:0"><i class="fa-solid fa-scissors"></i> Material für die Rituale</h2>
                <p class="ed-hilfe" style="margin:4px 0 0">Einmal drucken (am besten laminieren) – hält das ganze Schuljahr.</p></div>
                <div class="knopfleiste"><button class="btn gold" id="ritAlles"><i class="fa-solid fa-print"></i> Ritual-Set komplett drucken</button></div></div>
                ${(SM.rituale || []).map((g, k) => `<div class="rit-gruppe"><h3>${esc(g.ritual)}</h3><p class="ed-hilfe" style="margin:0 0 10px">${esc(g.text)}</p><div class="m-uebersicht" id="ritMat${k}"></div></div>`).join("")}</div>
            <div class="karte"><h2><i class="fa-solid fa-box-archive"></i> Ganze Material-Bibliothek</h2><p class="ed-hilfe" style="margin-top:0">Alle Vorlagen zum Ausdrucken – auch für eigene Stunden. Thema aufklappen, um die Vorschau zu sehen.</p><div id="ritBib"></div></div>` : ""}`;
        document.getElementById("ritBearb").onclick = () => zeigeRituale(true);
        if (window.sozialMaterial) {
            (SM.rituale || []).forEach((g, k) => materialEintraege(g.ids, document.getElementById("ritMat" + k)));
            document.getElementById("ritAlles").onclick = () => SM.drucken(SM.allgemein.map(id => Object.assign({ id }, SM.bibliothek[id])), "Ritual-Set Sozialtraining");
            materialBibliothekZeigen(document.getElementById("ritBib"));
        }
        document.getElementById("ritDruck").onclick = () => drucken(null, "rituale");
        return;
    }
    inhalt.innerHTML = `<div class="karte"><h2>Rituale bearbeiten</h2>
        <textarea id="ritText" rows="22">${esc(rituale())}</textarea>
        <div class="ed-hilfe">### = Zwischenüberschrift · „1. “ = Nummerierung · **fett**</div>
        <div class="knopfleiste" style="margin-top:12px;justify-content:flex-end">
            <button class="btn rot" id="ritStandard"><i class="fa-solid fa-rotate-left"></i> Standard wiederherstellen</button>
            <button class="btn" id="ritAbbr">Abbrechen</button>
            <button class="btn gold" id="ritSpeichern"><i class="fa-solid fa-floppy-disk"></i> Speichern</button></div></div>`;
    const speichern = async wert => {
        try { await senden({ aktion: "rituale_speichern", rituale: wert }); DATEN.rituale = wert; toast("Gespeichert"); zeigeRituale(); }
        catch (err) { toast(err.message, true); }
    };
    document.getElementById("ritAbbr").onclick = () => zeigeRituale();
    document.getElementById("ritSpeichern").onclick = () => speichern(document.getElementById("ritText").value);
    document.getElementById("ritStandard").onclick = () => { if (confirm("Deine Rituale verwerfen und den Standardtext wiederherstellen?")) speichern(null); };
}

route();
</script>
<?php $zusaetze = ["sozial-medien.js", "sozial-praesentation.js", "sozial-material.js", "sozial-regie.js"];
if ($BEREICH === "sozial") $zusaetze[] = "sozial-konflikt.js";
if ($BEREICH === "lernangebot-neu") array_push($zusaetze, "la-stunden.js", "la-stunden-2.js", "lernangebot-einstiege.js", "lernangebot-woerter.js", "lernangebot-material.js", "lernangebot-tafel.js");
elseif ($BEREICH === "lernangebot") array_push($zusaetze, "lernangebot-einstiege.js", "lernangebot-woerter.js", "lernangebot-material.js", "lernangebot-tafel.js", "lernangebot-duell.js", "lernangebot-methoden.js", "lernangebot-duelle.js");
else $zusaetze[] = "lernangebot-tafel.js";   // für Leise-Meer in der Präsentation
foreach ($zusaetze as $zusatz): if (file_exists(__DIR__ . "/" . $zusatz)): ?>
<script src="<?= $zusatz ?>?v=<?= @filemtime(__DIR__ . "/" . $zusatz) ?: 1 ?>"></script>
<?php endif; endforeach; ?>
<script>
// Ansicht neu zeichnen, sobald Präsentation und Filmliste geladen sind (Knöpfe/Filme erscheinen dann)
if (/^#(stunde|methoden|tafel|konflikte)/.test(location.hash)) route();
</script>
</body>
</html>
