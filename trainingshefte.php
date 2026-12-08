<?php $LT_GAST_BEREICH = "akten"; require __DIR__ . "/gast-zugang.php"; ?>
<?php

// ---------------------------
// Speicherorte
// ---------------------------

$materialDatei = lt_daten("materialien.json");
$kinderDatei = lt_daten("kinder.json");
$aktenDatei = lt_daten("akten.json");
$karteiDatei = lt_daten("foerderkartei.json");

if (!is_dir(dirname($kinderDatei))) mkdir(dirname($kinderDatei), 0775, true);
if (!file_exists($materialDatei)) file_put_contents($materialDatei, json_encode([]));
if (!file_exists($kinderDatei)) file_put_contents($kinderDatei, json_encode([]));

// Baut die Weiterleitungs-URL zurück zur Kind-Ansicht, dabei bleiben
// die aktuell gesetzten Filter (Bereich/Klasse) erhalten.
function kindUrl($kindCode){
    $params = ["kind" => $kindCode, "tab" => $_GET["tab"] ?? "heft"];
    if (!empty($_GET["filter_bereich"])) $params["filter_bereich"] = $_GET["filter_bereich"];
    if (!empty($_GET["filter_klasse"])) $params["filter_klasse"] = $_GET["filter_klasse"];
    return "trainingshefte.php?" . http_build_query($params);
}

function ladeJson($datei){
    $inhalt = file_get_contents($datei);
    $daten = json_decode($inhalt, true);
    return is_array($daten) ? $daten : [];
}

function speichereJson($datei, $daten){
    $fp = fopen($datei, "c+");
    flock($fp, LOCK_EX);
    ftruncate($fp, 0);
    fwrite($fp, json_encode(array_values($daten), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    flock($fp, LOCK_UN);
    fclose($fp);
}

$BEREICHE = [
    "aufmerksamkeit" => "Aufmerksamkeit/Konzentration",
    "optdiff"        => "Optische Differenzierung",
    "optged"         => "Optisches Gedächtnis",
    "optser"         => "Optische Serialität",
    "akdiff"         => "Akustische Differenzierung",
    "akged"          => "Akustisches Gedächtnis",
    "akser"          => "Akustische Serialität",
    "koerper"        => "Körperschema",
    "raum"           => "Raumorientierung",
    "foerderplan"    => "Förderpläne & Stunden",
    "symptom"        => "Symptomtraining",
    "sozialtraining" => "Sozialtraining",
    "sonstiges"      => "Sonstiges",
];

// ---------------------------
// Neues Kind anlegen
// ---------------------------

$fehler = [];

if ($_SERVER["REQUEST_METHOD"] === "POST" && ($_POST["aktion"] ?? "") === "kind_anlegen") {
    $code = trim($_POST["code"] ?? "");
    if ($code === "") {
        $fehler[] = "Bitte ein Kürzel eingeben.";
    } else {
        $kinder = ladeJson($kinderDatei);
        $existiert = false;
        foreach ($kinder as $k) if ($k["code"] === $code) $existiert = true;
        if ($existiert) {
            $fehler[] = "Dieses Kürzel gibt es schon.";
        } else {
            $kinder[] = ["code" => $code, "hefte" => []];
            speichereJson($kinderDatei, $kinder);
            header("Location: trainingshefte.php?kind=" . urlencode($code));
            exit;
        }
    }
}

// ---------------------------
// Kind löschen
// ---------------------------

if (isset($_GET["kind_loeschen"])) {
    $kinder = ladeJson($kinderDatei);
    $kinder = array_filter($kinder, fn($k) => $k["code"] !== $_GET["kind_loeschen"]);
    speichereJson($kinderDatei, $kinder);
    $akten = json_decode((string)@file_get_contents($aktenDatei), true);
    if (is_array($akten) && isset($akten[$_GET["kind_loeschen"]])) {
        unset($akten[$_GET["kind_loeschen"]]);
        file_put_contents($aktenDatei, json_encode((object)$akten, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
    }
    header("Location: trainingshefte.php");
    exit;
}

// ---------------------------
// Material zuweisen / entfernen
// ---------------------------

if (isset($_GET["zuweisen"]) && isset($_GET["kind"])) {
    $kinder = ladeJson($kinderDatei);
    foreach ($kinder as &$k) {
        if ($k["code"] === $_GET["kind"]) {
            $schonDrin = false;
            foreach ($k["hefte"] as $h) if ($h["material_id"] === $_GET["zuweisen"]) $schonDrin = true;
            if (!$schonDrin) {
                $k["hefte"][] = ["material_id" => $_GET["zuweisen"], "zugewiesen_am" => date("Y-m-d")];
            }
        }
    }
    unset($k);
    speichereJson($kinderDatei, $kinder);
    header("Location: " . kindUrl($_GET["kind"]));
    exit;
}

if (isset($_GET["zuweisen_bulk"]) && isset($_GET["kind"])) {
    $idListe = array_filter(explode(",", $_GET["zuweisen_bulk"]));
    $kinder = ladeJson($kinderDatei);
    foreach ($kinder as &$k) {
        if ($k["code"] === $_GET["kind"]) {
            $bereitsDrin = array_column($k["hefte"], "material_id");
            foreach ($idListe as $matId) {
                if (!in_array($matId, $bereitsDrin, true)) {
                    $k["hefte"][] = ["material_id" => $matId, "zugewiesen_am" => date("Y-m-d")];
                    $bereitsDrin[] = $matId;
                }
            }
        }
    }
    unset($k);
    speichereJson($kinderDatei, $kinder);
    header("Location: " . kindUrl($_GET["kind"]));
    exit;
}

if (isset($_GET["entfernen"]) && isset($_GET["kind"])) {
    $kinder = ladeJson($kinderDatei);
    foreach ($kinder as &$k) {
        if ($k["code"] === $_GET["kind"]) {
            $k["hefte"] = array_values(array_filter($k["hefte"], fn($h) => $h["material_id"] !== $_GET["entfernen"]));
        }
    }
    unset($k);
    speichereJson($kinderDatei, $kinder);
    header("Location: " . kindUrl($_GET["kind"]));
    exit;
}

// ---------------------------
// Daten für Anzeige
// ---------------------------

$alleKinder = ladeJson($kinderDatei);
$alleMaterialien = ladeJson($materialDatei);
$aktuellesKind = $_GET["kind"] ?? null;

$kindDaten = null;
if ($aktuellesKind) {
    foreach ($alleKinder as $k) if ($k["code"] === $aktuellesKind) $kindDaten = $k;
}

$zugewieseneIds = $kindDaten ? array_column($kindDaten["hefte"], "material_id") : [];

$filterBereich = $_GET["filter_bereich"] ?? "";
$filterKlasse = $_GET["filter_klasse"] ?? "";

$verfuegbar = array_filter($alleMaterialien, function ($m) use ($zugewieseneIds, $filterBereich, $filterKlasse) {
    if (in_array($m["id"], $zugewieseneIds, true)) return false;
    if ($filterBereich !== "" && $m["bereich"] !== $filterBereich) return false;
    if ($filterKlasse !== "" && $m["klasse"] !== $filterKlasse && $m["klasse"] !== "alle") return false;
    return true;
});

$materialById = [];
foreach ($alleMaterialien as $m) $materialById[$m["id"]] = $m;

$BILD_TYPEN = ["jpg","jpeg","png","gif"];
$DATEI_ICONS = [
    "doc" => ["fa-file-word", "#2b579a"], "docx" => ["fa-file-word", "#2b579a"],
    "ppt" => ["fa-file-powerpoint", "#d24726"], "pptx" => ["fa-file-powerpoint", "#d24726"],
    "xls" => ["fa-file-excel", "#217346"], "xlsx" => ["fa-file-excel", "#217346"],
];

function renderMatThumb($m, $BILD_TYPEN, $DATEI_ICONS){
    $endung = strtolower(pathinfo($m["gespeichert_als"], PATHINFO_EXTENSION));
    $pfad = lt_dateienUrl() . "/" . htmlspecialchars($m["gespeichert_als"]);

    if (in_array($endung, $BILD_TYPEN, true)) {
        return '<div class="mat-thumb" data-typ="bild" data-datei="' . $pfad . '"><img src="' . $pfad . '" alt=""></div>';
    }
    if ($endung === "pdf") {
        return '<div class="mat-thumb" data-typ="pdf" data-datei="' . $pfad . '"><i class="fa-solid fa-file-pdf" style="color:#c0392b;"></i></div>';
    }
    $icon = $DATEI_ICONS[$endung] ?? ["fa-file", "#999"];
    return '<div class="mat-thumb" data-typ="sonstiges"><i class="fa-solid ' . $icon[0] . '" style="color:' . $icon[1] . ';"></i></div>';
}

// ---------------------------
// Kinder-Akte: Förderplan, Stunden, Lernbox
// ---------------------------
$TABS = ["uebersicht" => ["Übersicht", "fa-house"], "plan" => ["Förderplan", "fa-compass"], "heft" => ["Trainingsheft", "fa-book-bookmark"], "kartei" => ["Lernbox & Verlauf", "fa-box-archive"], "lernstand" => ["Lernstand & Bericht", "fa-chart-line"], "stunden" => ["Stunden", "fa-calendar-check"]];
$tab = isset($TABS[$_GET["tab"] ?? ""]) ? $_GET["tab"] : "uebersicht";
$akte = ["klasse" => "", "plan" => [], "erledigt" => (object)[], "stunden" => [], "lernstand" => []];
$kartei = ["woerter" => [], "verlauf" => []];
if ($kindDaten) {
    $alleAkten = json_decode((string)@file_get_contents($aktenDatei), true);
    if (is_array($alleAkten) && isset($alleAkten[$aktuellesKind])) $akte = array_merge($akte, $alleAkten[$aktuellesKind]);
    $akte["erledigt"] = (object)($akte["erledigt"] ?? []);
    $akte["plan"] = array_merge(["von" => "", "bis" => "", "f" => [], "r" => [], "l" => [], "lb" => "", "ziele" => [], "notiz" => "", "geaendert" => ""], (array)$akte["plan"]);
    $alleKartei = json_decode((string)@file_get_contents($karteiDatei), true);
    if (is_array($alleKartei) && isset($alleKartei[$aktuellesKind])) $kartei = array_merge($kartei, $alleKartei[$aktuellesKind]);
}
// Stunden, die gleichzeitig mit einem anderen Kind geplant sind (gleiches Datum, gleicher Inhalt)
$stPartner = [];
if ($kindDaten && is_array($alleAkten ?? null)) {
    foreach ($akte["stunden"] as $st) {
        foreach ($alleAkten as $code => $a2) {
            if ($code === $aktuellesKind || !is_array($a2)) continue;
            foreach ((array)($a2["stunden"] ?? []) as $st2) if (($st2["datum"] ?? "") === $st["datum"] && (string)($st2["inhalt"] ?? "") === (string)$st["inhalt"]) { $stPartner[$st["id"]][] = $code; break; }
        }
    }
}
$erledigtIds = array_keys((array)$akte["erledigt"]);
$heftAnzahl = $kindDaten ? count(array_filter($kindDaten["hefte"], fn($h) => isset($materialById[$h["material_id"]]))) : 0;
$heftErledigt = $kindDaten ? count(array_filter($kindDaten["hefte"], fn($h) => isset($materialById[$h["material_id"]]) && in_array($h["material_id"], $erledigtIds, true))) : 0;
function tabUrl($kind, $tab){ return "trainingshefte.php?" . http_build_query(["kind" => $kind, "tab" => $tab]); }
function h($s){ return htmlspecialchars((string)$s, ENT_QUOTES, "UTF-8"); }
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

<title><?= $kindDaten ? h($aktuellesKind) . " · " : "" ?>Kinder-Akten · Leuchtturm</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script src="rs-einordnung.js"></script>

<style>

:root{
    --nacht:#2f4a1f; --meer:#557428; --gold:#d9a23f; --schaum:#f7f4ec;
    --karte:#ffffff; --text:#1f2d36; --schatten:0 6px 24px rgba(47,74,31,.1);
}
*{ box-sizing:border-box; }
body{ margin:0; background:var(--schaum); color:var(--text); font-family:"Nunito",sans-serif; line-height:1.5; }
.wrap{ width:min(1150px,95%); margin:30px auto 70px; }
.zurueck{ display:inline-block; margin-bottom:18px; color:#7c8a94; font-weight:800; font-size:13px; text-decoration:none; }
header.kopf{ background:linear-gradient(135deg, var(--nacht), var(--meer)); border-radius:24px; color:white; padding:26px 32px; box-shadow:var(--schatten); margin-bottom:20px; }
header.kopf h1{ font-size:30px; font-weight:900; margin:0 0 4px; }
header.kopf p{ font-size:14px; opacity:.9; font-weight:700; margin:0; }

.hinweis{ background:#fff8e6; border:2px solid var(--gold); border-radius:16px; padding:10px 18px; font-size:13px; font-weight:700; color:#7a5d00; margin-bottom:20px; display:flex; gap:10px; align-items:center; }

.karte{ background:var(--karte); border-radius:24px; box-shadow:var(--schatten); padding:24px; margin-bottom:20px; }
.karte h2{ font-size:20px; font-weight:900; margin:0 0 4px; }

label{ display:block; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:.4px; color:#7c8a94; margin:12px 0 4px; }
input[type="text"], select{ width:100%; border:2px solid #ececec; border-radius:12px; padding:9px 14px; font-family:"Nunito",sans-serif; font-size:14px; font-weight:700; color:var(--text); }

.btn{ border:none; border-radius:999px; padding:11px 24px; margin-top:16px; font-family:"Nunito",sans-serif; font-weight:800; font-size:14px; cursor:pointer; color:white; background:var(--nacht); transition:.15s; }
.btn:hover{ background:var(--gold); color:var(--nacht); }
.btn.klein{ padding:6px 14px; font-size:12px; margin-top:0; }

.fehler{ background:#fdeceb; color:#b3382f; border:2px solid #f3c4c0; border-radius:12px; padding:10px 16px; font-size:13px; font-weight:700; margin-bottom:12px; }

.kinder-liste{ display:flex; gap:10px; flex-wrap:wrap; }
.kind-chip{ display:inline-flex; align-items:center; gap:8px; background:white; border:2px solid #ececec; border-radius:999px; padding:8px 16px; font-weight:800; text-decoration:none; color:var(--text); box-shadow:var(--schatten); }
.kind-chip.aktiv{ border-color:var(--nacht); background:#eef3e6; color:var(--nacht); }
.kind-chip i.loeschen{ color:#c0392b; opacity:.6; cursor:pointer; }
.kind-chip i.loeschen:hover{ opacity:1; }

.spalten{ display:grid; grid-template-columns:1fr 1fr; gap:20px; align-items:start; }
@media (max-width:900px){ .spalten{ grid-template-columns:1fr; } }

.filter-leiste{ display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px; }
.filter-leiste select{ width:auto; min-width:150px; }

.mat-liste{ display:flex; flex-direction:column; gap:10px; }
.mat-karte{ background:white; border-radius:14px; box-shadow:var(--schatten); padding:14px 16px; display:flex; justify-content:space-between; align-items:center; gap:10px; }
.mat-hauptzeile{ display:flex; align-items:center; gap:12px; flex:1; min-width:0; }

.mat-thumb{
    width:42px; height:56px; flex:none; border-radius:7px; overflow:hidden;
    background:#f4f6f8; border:1px solid #e4e8ec; display:flex; align-items:center; justify-content:center;
    position:relative; z-index:1; cursor:zoom-in;
}
.mat-thumb img, .mat-thumb canvas{ width:100%; height:100%; object-fit:cover; display:block; }
.mat-thumb i{ font-size:18px; }
.mat-thumb:hover{ overflow:visible; z-index:50; }
.mat-thumb:hover img, .mat-thumb:hover canvas{
    position:absolute; top:50%; left:0; width:360px; height:auto; max-height:80vh;
    transform:translateY(-50%); object-fit:contain; box-shadow:0 16px 48px rgba(0,0,0,.4);
    border-radius:8px; background:white; border:1px solid #ddd;
}
.mat-karte h4{ margin:0 0 4px; font-size:14px; font-weight:900; }
.mat-karte .mat-meta{ font-size:11px; color:#7c8a94; font-weight:700; }
.mat-karte a.btn-zuweisen{ font-size:12px; font-weight:800; color:white; background:var(--nacht); border-radius:999px; padding:6px 14px; text-decoration:none; white-space:nowrap; }
.mat-karte a.btn-entfernen{ font-size:12px; font-weight:800; color:#c0392b; text-decoration:none; white-space:nowrap; }

.leer{ text-align:center; padding:30px; color:#a0a0a0; font-weight:700; font-size:13px; }

/* ---------- Kinder-Akte ---------- */
.akte-kopf{ display:flex; align-items:center; gap:16px; flex-wrap:wrap; margin-bottom:14px; }
.akte-kopf h2{ font-size:26px; margin:0; }
.akte-kopf .klasse{ display:flex; align-items:center; gap:8px; font-size:13px; font-weight:800; color:#7c8a94; }
.akte-kopf .klasse select{ width:auto; padding:6px 10px; }
.reiter{ display:flex; gap:6px; flex-wrap:wrap; margin-bottom:20px; }
.reiter a{ display:inline-flex; align-items:center; gap:8px; padding:10px 18px; border-radius:999px; background:white; box-shadow:var(--schatten); color:var(--text); font-weight:800; font-size:14px; text-decoration:none; }
.reiter a.aktiv{ background:var(--nacht); color:white; }
.reiter a .zahl{ background:#eef3e6; color:var(--nacht); border-radius:999px; padding:0 8px; font-size:12px; }
.reiter a.aktiv .zahl{ background:rgba(255,255,255,.2); color:white; }
.kacheln{ display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:18px; }
.kachel{ background:white; border-radius:22px; box-shadow:var(--schatten); padding:20px 22px; display:flex; flex-direction:column; gap:10px; }
.kachel h3{ margin:0; font-size:16px; font-weight:900; display:flex; align-items:center; gap:8px; color:var(--nacht); }
.kachel h3 i{ color:var(--meer); }
.kachel .gross{ font-size:30px; font-weight:900; color:var(--nacht); line-height:1; }
.kachel .klein{ font-size:13px; color:#7c8a94; font-weight:700; }
.kachel .aktionen{ margin-top:auto; display:flex; gap:8px; flex-wrap:wrap; }
.knopf{ display:inline-flex; align-items:center; gap:7px; border:0; border-radius:999px; padding:8px 15px; font:800 13px "Nunito",sans-serif; text-decoration:none; cursor:pointer; background:#eef3e6; color:var(--nacht); }
.knopf.voll{ background:var(--nacht); color:white; }
.knopf.gold{ background:var(--gold); color:var(--nacht); }
.knopf:hover{ filter:brightness(.95); }
.balken{ height:10px; background:#eef1f4; border-radius:999px; overflow:hidden; }
.balken > span{ display:block; height:100%; background:linear-gradient(90deg, var(--meer), #6bcb77); border-radius:999px; }
.sp-chips{ display:flex; flex-wrap:wrap; gap:6px; }
.sp-chip{ font-size:12px; font-weight:800; padding:4px 10px; border-radius:999px; background:#eef3e6; color:var(--nacht); }
.sp-chip.rs{ background:#fff3dc; color:#7a5200; }
.sp-chip.le{ background:#e6f5ea; color:#1f6b35; }
.lesen-box{ margin-top:8px; display:flex; gap:10px; flex-wrap:wrap; align-items:flex-end; }
.lesen-box > div{ flex:1; min-width:240px; }
.lesen-box .schnell{ display:flex; gap:6px; flex-wrap:wrap; margin-top:6px; }
.lesen-box .schnell button{ border:none; background:#eef1f4; border-radius:999px; padding:4px 10px; font:inherit; font-size:12px; font-weight:800; color:var(--nacht); cursor:pointer; }
.leer-text{ font-size:13px; color:#a0a7ad; font-weight:700; }
/* Förderplan */
.plan-raster{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:14px; }
@media (max-width:760px){ .plan-raster{ grid-template-columns:1fr; } }
input[type=date], input[type=number], textarea{ width:100%; border:2px solid #ececec; border-radius:12px; padding:9px 12px; font:700 14px "Nunito",sans-serif; color:var(--text); }
textarea{ resize:vertical; min-height:62px; font-weight:600; }
.wahl-chips{ display:flex; flex-wrap:wrap; gap:8px; }
.wahl-chips label{ margin:0; text-transform:none; letter-spacing:0; display:inline-flex; align-items:center; gap:6px; background:#f4f6f8; border:2px solid #e4e8ec; border-radius:999px; padding:6px 12px; font-size:13px; font-weight:800; color:var(--text); cursor:pointer; }
.wahl-chips label.an{ background:#eef3e6; border-color:var(--meer); color:var(--nacht); }
.wahl-chips input{ display:none; }
.ziel{ border:2px solid #e9edf1; border-radius:18px; padding:14px 16px; display:grid; grid-template-columns:200px 1fr 1fr; gap:10px 14px; align-items:start; position:relative; }
@media (max-width:860px){ .ziel{ grid-template-columns:1fr; } }
.ziel .unten{ grid-column:1 / -1; display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
.ziel .unten select, .ziel .unten input{ width:auto; }
.ziel .weg{ position:absolute; top:8px; right:10px; background:none; border:0; color:#c0392b; cursor:pointer; font-size:16px; opacity:.6; }
.stand-offen{ border-left:6px solid #d5dbe1; } .stand-teilweise{ border-left:6px solid var(--gold); } .stand-erreicht{ border-left:6px solid #3aa35b; }
.speicher-leiste{ position:sticky; bottom:12px; background:var(--nacht); color:white; border-radius:18px; padding:12px 18px; display:flex; align-items:center; gap:12px; flex-wrap:wrap; box-shadow:0 10px 30px rgba(47,74,31,.35); z-index:20; }
.speicher-leiste .status{ font-size:13px; font-weight:700; opacity:.9; }
/* Stunden */
.stunde{ border:2px solid #e9edf1; border-radius:18px; padding:14px 16px; display:grid; grid-template-columns:150px 1fr; gap:6px 16px; }
@media (max-width:700px){ .stunde{ grid-template-columns:1fr; } }
.stunde .datum{ font-weight:900; color:var(--nacht); }
.stunde .dauer{ font-size:12px; color:#7c8a94; font-weight:800; }
.stunde .inhalt{ font-size:14px; white-space:pre-line; }
.stunde.offen{ border-color:#d6dee3; border-style:dashed; }
.stunde.angefangen{ border-color:#d9a23f; background:#fffaf0; }
.stunde.bearbeiten{ border-color:#557428; }
.ue-verschieben{ display:inline-block; font-size:12px; font-weight:800; color:#557428; background:#eef5fa; border-radius:999px; padding:1px 9px; text-decoration:none; white-space:nowrap; }
.st-verschieben{ grid-column:1 / -1; background:#eef5fa; border-radius:14px; padding:12px; display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
.st-verschieben input[type=date]{ width:auto; min-width:150px; }
.st-verschieben .knopf{ padding:6px 12px; font-size:13px; }
.st-verschieben label.mit{ display:flex; align-items:center; gap:6px; font-size:13px; font-weight:700; margin:0; width:100%; text-transform:none; letter-spacing:0; color:var(--text); }
.st-verschieben label.mit input{ width:auto; }
.st-statusreihe{ display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px; }
.st-abschluss{ grid-column:1 / -1; border-top:2px dashed #e6ecdc; padding-top:10px; margin-top:4px; }
.st-abschluss h4{ margin:0 0 6px; font-size:14px; color:#2f4a1f; display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center; }
.st-blatt{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; padding:6px 0; border-bottom:1px solid #f0f3ec; }
.st-blatt .bn{ flex:1 1 200px; font-weight:800; font-size:13.5px; } .st-blatt .bn small{ display:block; color:#7c8a94; font-weight:700; font-size:11.5px; }
.st-bew{ display:flex; gap:4px; flex-wrap:wrap; }
.st-bew button{ border:2px solid #e2e8ec; background:#fff; border-radius:999px; padding:4px 9px; font:inherit; font-size:12px; font-weight:800; color:#7c8a94; cursor:pointer; }
.st-bew button.an.ok{ background:#e3f1d8; border-color:#7fb35a; color:#2f6a1f; } .st-bew button.an.teil{ background:#fff3d6; border-color:#e8c46a; color:#7a5d00; }
.st-bew button.an.nein{ background:#fbe4dc; border-color:#e6a08a; color:#9b3d26; } .st-bew button.an.ng{ background:#e8eef6; border-color:#9fb4cf; color:#3c5578; }
.st-abschluss .zeile2{ display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:8px; } @media (max-width:700px){ .st-abschluss .zeile2{ grid-template-columns:1fr; } }
.st-abschluss input[type=text]{ width:100%; }
.st-naechste{ display:inline-flex; gap:6px; align-items:center; background:#2f4a1f; color:#fff !important; border-radius:999px; padding:8px 14px; font-weight:900; font-size:13.5px; text-decoration:none; }
.st-status{ border:2px solid #e2e8ec; background:#fff; border-radius:999px; padding:4px 10px; font:inherit; font-size:12px; font-weight:800; color:#7c8a94; cursor:pointer; }
.st-status.offen.an{ background:#eef1f3; border-color:#9aa6ab; color:#2f4a1f; }
.st-status.angefangen.an{ background:#fff4dc; border-color:#d9a23f; color:#8a5a00; }
.st-status.erledigt.an{ background:#2e8b57; border-color:#2e8b57; color:#fff; }
.st-filter{ display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px; }
.st-fknopf{ border:2px solid #e2e8ec; background:#fff; border-radius:12px; padding:6px 12px; font:inherit; font-size:13px; font-weight:800; color:#2f4a1f; cursor:pointer; }
.st-fknopf.an{ background:#2f4a1f; border-color:#2f4a1f; color:#fff; }
.erledigt-box{ display:flex; align-items:center; gap:6px; font-size:12px; font-weight:800; color:#3aa35b; cursor:pointer; white-space:nowrap; }
.erledigt-box input{ width:18px; height:18px; accent-color:#3aa35b; }
.mat-karte.erledigt{ opacity:.6; }
.mat-karte.erledigt h4{ text-decoration:line-through; }
.gruppe-titel{ font-size:12px; font-weight:900; color:var(--meer); text-transform:uppercase; letter-spacing:.4px; margin:10px 0 2px; }
.fach-reihe{ display:grid; grid-template-columns:repeat(5, 1fr); gap:6px; }
.fach-reihe div{ background:#f4f6f8; border-radius:12px; text-align:center; padding:8px 4px; font-size:11px; font-weight:800; color:#7c8a94; }
.fach-reihe b{ display:block; font-size:22px; color:var(--nacht); }
.verlauf-tab{ width:100%; border-collapse:collapse; font-size:14px; }
.verlauf-tab th, .verlauf-tab td{ text-align:left; padding:7px 8px; border-bottom:1px solid #edf1f4; }
/* Druck: nur der Förderplan */
#druck-plan{ display:none; }
@media print{
    body{ background:white; }
    body > .wrap{ display:none !important; }
    #druck-plan{ display:block; font-family:"Nunito",sans-serif; color:#1E2A36; font-size:12.5px; }
    @page{ size:A4; margin:0; } @media print{ body{ padding:14mm 14mm 16mm !important; margin:0 !important; box-decoration-break:clone; -webkit-box-decoration-break:clone; } }
}
.dp-kopf{ display:flex; justify-content:space-between; align-items:flex-end; border-bottom:3px solid #2f4a1f; padding-bottom:8px; margin-bottom:12px; }
.dp-kopf h1{ font-size:22px; margin:0; }
.dp-felder{ display:grid; grid-template-columns:repeat(2, 1fr); gap:6px 24px; margin-bottom:12px; }
.dp-felder span{ display:inline-block; min-width:150px; border-bottom:1px solid #444; }
.dp-tab{ width:100%; border-collapse:collapse; margin:8px 0 12px; }
.dp-tab th, .dp-tab td{ border:1px solid #9aa7b4; padding:6px 7px; vertical-align:top; text-align:left; }
.dp-tab th{ background:#eef2f6; font-size:11.5px; }
.dp-unterschriften{ display:grid; grid-template-columns:repeat(3, 1fr); gap:24px; margin-top:34px; }
.dp-unterschriften div{ border-top:1px solid #444; padding-top:4px; font-size:11px; color:#555; }
.zwei-kinder{ display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
.zwei-kinder select{ font:800 14px "Nunito",sans-serif; padding:9px 10px; border:2px solid #e2e8ee; border-radius:12px; background:white; color:#2f4a1f; }
.st-partner{ display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:800; color:#557428; background:#eef3e6; border-radius:999px; padding:3px 10px; margin-left:4px; }
</style>
<style id="lt-druckschutz">html{-webkit-text-size-adjust:100%;-moz-text-size-adjust:100%;text-size-adjust:100%}</style>
<link rel="stylesheet" href="marke/mewe.css">
<script src="marke/stimme.js"></script>
</head>
<body>

<div class="wrap">

<a href="index.php" class="zurueck"><i class="fa-solid fa-arrow-left"></i> Zurück zum Leuchtturm</a>

<header class="kopf">
<h1><i class="fa-solid fa-folder-open"></i> Kinder-Akten</h1>
<p>Förderplan, Trainingsheft, Lernbox und Stunden – alles zu einem Kürzel an einem Ort</p>
</header>

<div class="hinweis">
<i class="fa-solid fa-lock"></i>
Bitte hier <strong>keine echten Namen</strong> eintragen — nur ein Kürzel/Code, dessen Zuordnung du offline führst.
</div>

<div class="karte">
    <?php foreach ($fehler as $f): ?><div class="fehler"><?= h($f) ?></div><?php endforeach; ?>
    <div class="kinder-liste" style="margin-bottom:14px;">
        <?php foreach ($alleKinder as $k): ?>
            <a href="<?= h(tabUrl($k["code"], $tab)) ?>" class="kind-chip <?= $aktuellesKind === $k["code"] ? "aktiv" : "" ?>">
                <?= h($k["code"]) ?>
                <i class="fa-solid fa-xmark loeschen" title="Akte löschen" onclick="event.preventDefault(); if(confirm('Akte <?= h($k["code"]) ?> mit Trainingsheft-Zuordnung, Förderplan und Stunden löschen?\n(Das Material selbst und die Lernbox bleiben erhalten.)')) location.href='?kind_loeschen=<?= urlencode($k["code"]) ?>'"></i>
            </a>
        <?php endforeach; ?>
        <?php if (empty($alleKinder)): ?><span class="leer-text">Noch keine Kinder angelegt.</span><?php endif; ?>
    </div>
    <form method="POST" style="display:flex; gap:10px; align-items:flex-end; max-width:460px;">
        <input type="hidden" name="aktion" value="kind_anlegen">
        <div style="flex:1;"><label style="margin-top:0;">Neues Kürzel</label><input type="text" name="code" placeholder="z.B. 3b-07"></div>
        <button type="submit" class="btn" style="margin-top:0;"><i class="fa-solid fa-plus"></i> Anlegen</button>
    </form>
</div>

<?php if ($kindDaten): ?>

<div class="akte-kopf">
    <h2><i class="fa-solid fa-user-graduate" style="color:var(--meer);"></i> <?= h($aktuellesKind) ?></h2>
    <div class="klasse">Klasse
        <select id="akte-klasse" onchange="akte_klasse(this.value)">
            <option value="">–</option>
            <?php for ($k = 1; $k <= 9; $k++): ?><option value="<?= $k ?>" <?= (string)$akte["klasse"] === (string)$k ? "selected" : "" ?>><?= $k ?></option><?php endfor; ?>
        </select>
    </div>
</div>

<nav class="reiter">
    <?php foreach ($TABS as $key => [$titel, $icon]):
        $zahl = $key === "heft" ? $heftAnzahl : ($key === "stunden" ? count($akte["stunden"]) : ($key === "kartei" ? count(array_filter($kartei["woerter"], fn($w) => ($w["fach"] ?? 1) < 5)) : null)); ?>
        <a href="<?= h(tabUrl($aktuellesKind, $key)) ?>" class="<?= $tab === $key ? "aktiv" : "" ?>"><i class="fa-solid <?= $icon ?>"></i> <?= $titel ?><?= $zahl ? ' <span class="zahl">' . $zahl . '</span>' : "" ?></a>
    <?php endforeach; ?>
</nav>

<?php if ($tab === "uebersicht"):
    $plan = $akte["plan"];
    $ziele = $plan["ziele"] ?? [];
    $zErreicht = count(array_filter($ziele, fn($z) => ($z["stand"] ?? "") === "erreicht"));
    $offen = array_filter($kartei["woerter"], fn($w) => ($w["fach"] ?? 1) < 5);
    $letzteStunden = array_slice($akte["stunden"], 0, 3);
?>
<div class="kacheln">
    <div class="kachel">
        <h3><i class="fa-solid fa-compass"></i> Förderplan</h3>
        <?php if (!$plan["f"] && !$plan["r"] && !$plan["l"] && !$ziele): ?>
            <p class="leer-text" style="margin:0;">Noch kein Förderplan. Lege die Schwerpunkte fest – oder übernimm sie aus dem Gutachten über den Generator.</p>
        <?php else: ?>
            <div class="klein"><?= $plan["von"] ? "Zeitraum " . h(date("d.m.Y", strtotime($plan["von"]))) . ($plan["bis"] ? " – " . h(date("d.m.Y", strtotime($plan["bis"]))) : "") : "Zeitraum noch offen" ?></div>
            <div class="sp-chips" id="ue-chips"></div>
            <?php if ($ziele): ?>
                <div class="klein"><?= $zErreicht ?> von <?= count($ziele) ?> Zielen erreicht</div>
                <div class="balken"><span style="width:<?= round($zErreicht / max(1, count($ziele)) * 100) ?>%;"></span></div>
            <?php endif; ?>
        <?php endif; ?>
        <div class="aktionen"><a class="knopf voll" href="<?= h(tabUrl($aktuellesKind, "plan")) ?>"><i class="fa-solid fa-pen"></i> Förderplan bearbeiten</a></div>
    </div>
    <div class="kachel">
        <h3><i class="fa-solid fa-book-bookmark"></i> Trainingsheft</h3>
        <div class="gross"><?= $heftErledigt ?> <span style="font-size:16px; color:#7c8a94;">/ <?= $heftAnzahl ?> bearbeitet</span></div>
        <div class="balken"><span style="width:<?= round($heftErledigt / max(1, $heftAnzahl) * 100) ?>%;"></span></div>
        <div class="aktionen">
            <a class="knopf gold" href="lrs.php?paket=<?= urlencode($aktuellesKind) ?>"><i class="fa-solid fa-wand-magic-sparkles"></i> Förderpaket erzeugen</a>
            <a class="knopf" href="<?= h(tabUrl($aktuellesKind, "heft")) ?>"><i class="fa-solid fa-plus"></i> Material zuweisen</a>
        </div>
    </div>
    <div class="kachel">
        <h3><i class="fa-solid fa-box-archive"></i> Lernbox & Verlauf</h3>
        <div class="gross"><?= count($offen) ?> <span style="font-size:16px; color:#7c8a94;">Wörter in Arbeit</span></div>
        <div class="klein"><?= count($kartei["woerter"]) - count($offen) ?> Wörter sicher (Fach 5) · <?= count($kartei["verlauf"]) ?> Verlaufseinträge</div>
        <div class="aktionen"><a class="knopf" href="foerderkartei.php?kind=<?= urlencode($aktuellesKind) ?>"><i class="fa-solid fa-arrow-up-right-from-square"></i> Lernbox öffnen</a></div>
    </div>
    <div class="kachel">
        <h3><i class="fa-solid fa-calendar-check"></i> Stunden</h3>
        <?php if (!$letzteStunden): ?><p class="leer-text" style="margin:0;">Noch keine Stunde eingetragen.</p><?php endif; ?>
        <?php foreach ($letzteStunden as $st): ?>
            <div class="klein" style="color:var(--text);"><?= ["offen" => "○", "angefangen" => "◐"][$st["status"] ?? ""] ?? "✓" ?> <b><?= h(date("d.m.Y", strtotime($st["datum"]))) ?></b><?php if (($st["status"] ?? "erledigt") !== "erledigt"): ?> <a class="ue-verschieben" href="<?= h(tabUrl($aktuellesKind, "stunden") . "&verschieben=" . urlencode($st["id"])) ?>" title="Auf ein anderes Datum verschieben"><i class="fa-solid fa-calendar-days"></i> verschieben</a><?php endif; ?> · <?= h(mb_strimwidth(str_replace("\n", " · ", $st["inhalt"]), 0, 80, "…")) ?></div>
        <?php endforeach; ?>
        <div class="aktionen">
            <a class="knopf voll" href="lrs.php?stunde=<?= urlencode($aktuellesKind) ?>"><i class="fa-solid fa-layer-group"></i> Stunde planen</a>
            <a class="knopf" href="<?= h(tabUrl($aktuellesKind, "stunden")) ?>">Alle Stunden</a>
            <form class="zwei-kinder" action="lrs.php" method="get" onsubmit="if(!this.kind2.value){event.preventDefault(); this.kind2.focus();}">
                <input type="hidden" name="stunde" value="<?= h($aktuellesKind) ?>">
                <select name="kind2" aria-label="Zweites Kind"><option value="">+ zweites Kind …</option><?php foreach ($alleKinder as $k2): if ($k2["code"] === $aktuellesKind) continue; ?><option value="<?= h($k2["code"]) ?>"><?= h($k2["code"]) ?></option><?php endforeach; ?></select>
                <button class="knopf" type="submit"><i class="fa-solid fa-user-group"></i> Stunde mit 2 Kindern</button>
            </form>
        </div>
    </div>
</div>

<?php elseif ($tab === "plan"): ?>
<div class="karte">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
        <div>
            <h2>Förderplan</h2>
            <p class="klein" style="margin:0; color:#7c8a94; font-weight:700;">Schwerpunkte, Ziele und Maßnahmen. Tipp: Im Gutachten „Förderplan im Generator öffnen“ und dort „Für <?= h($aktuellesKind) ?> speichern“ – dann sind die Schwerpunkte schon gesetzt.</p>
        </div>
        <button class="knopf" onclick="plan_drucken()"><i class="fa-solid fa-print"></i> Förderplan drucken</button>
    </div>
    <div class="plan-raster" style="margin-top:14px;">
        <div><label>Zeitraum von</label><input type="date" id="p-von"></div>
        <div><label>bis</label><input type="date" id="p-bis"></div>
        <div><label>Zuletzt geändert</label><div id="p-geaendert" style="font-weight:800; padding:10px 0;">–</div></div>
    </div>
    <label style="margin-top:18px;">Funktionsbereiche (AFS)</label>
    <div class="wahl-chips" id="p-f"></div>
    <label style="margin-top:14px;">Rechtschreib-Schwerpunkte</label>
    <div class="wahl-chips" id="p-r"></div>
    <label style="margin-top:14px;">Lesetraining – kleinschrittig von Buchstaben bis Text</label>
    <div class="wahl-chips" id="p-l"></div>
    <div class="lesen-box">
        <div>
            <label style="margin-top:6px;">Diese Buchstaben kennt das Kind schon (optional)</label>
            <input type="text" id="p-lb" placeholder="z. B. a m o l i s e u n r – Silben und Wörter werden dann möglichst nur daraus gebildet">
            <div class="schnell"><button type="button" onclick="plan_lb('a m o l i s e u n r')">a m o l i s e u n r</button><button type="button" onclick="plan_lb('a m o l i s e u n r t f w h d b k ei au')">+ t f w h d b k ei au</button><button type="button" onclick="plan_lb('')">alle Buchstaben</button></div>
        </div>
        <a class="knopf" href="lrs.php?lesen=<?= urlencode($aktuellesKind) ?>" onclick="return plan_vorDemWechsel()"><i class="fa-solid fa-book-open-reader"></i> Lesetraining-Blätter erzeugen</a>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:22px; gap:10px; flex-wrap:wrap;">
        <h2 style="font-size:18px;">Ziele & Maßnahmen</h2>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="knopf" onclick="plan_vorschlaege()"><i class="fa-solid fa-lightbulb"></i> Ziele zu den Schwerpunkten vorschlagen</button>
            <button class="knopf" onclick="plan_zielNeu()"><i class="fa-solid fa-plus"></i> Eigenes Ziel</button>
        </div>
    </div>
    <div id="p-ziele" style="display:flex; flex-direction:column; gap:12px; margin-top:12px;"></div>

    <label style="margin-top:18px;">Notizen (Absprachen, Rahmenbedingungen, Nachteilsausgleich …)</label>
    <textarea id="p-notiz" rows="4"></textarea>
</div>
<div class="speicher-leiste">
    <button class="knopf gold" onclick="plan_speichern()"><i class="fa-solid fa-floppy-disk"></i> Förderplan speichern</button>
    <a class="knopf" href="lrs.php?paket=<?= urlencode($aktuellesKind) ?>"><i class="fa-solid fa-wand-magic-sparkles"></i> Passendes Förderpaket erzeugen</a>
    <span class="status" id="p-status">Änderungen werden erst mit „Speichern“ übernommen.</span>
</div>
<div id="druck-plan"></div>

<?php elseif ($tab === "heft"): ?>
<div class="spalten">
    <div class="karte">
        <h2>Verfügbares Material</h2>
        <form method="GET" class="filter-leiste">
            <input type="hidden" name="kind" value="<?= h($aktuellesKind) ?>">
            <input type="hidden" name="tab" value="heft">
            <select name="filter_bereich" onchange="this.form.submit()">
                <option value="">Alle Bereiche</option>
                <?php foreach ($BEREICHE as $wert => $label): ?><option value="<?= $wert ?>" <?= $filterBereich === $wert ? "selected" : "" ?>><?= $label ?></option><?php endforeach; ?>
            </select>
            <select name="filter_klasse" onchange="this.form.submit()">
                <option value="">Alle Klassen</option>
                <?php for ($k = 1; $k <= 9; $k++): ?><option value="<?= $k ?>" <?= $filterKlasse === (string)$k ? "selected" : "" ?>>Klasse <?= $k ?></option><?php endfor; ?>
            </select>
        </form>
        <div id="verf-bulk-leiste" style="display:none; align-items:center; gap:10px; background:#eef3e6; border-radius:14px; padding:10px 16px; margin-bottom:14px; flex-wrap:wrap;">
            <span id="verf-bulk-anzahl" style="font-weight:800; font-size:13px; color:var(--nacht);"></span>
            <button class="btn klein" onclick="bulkZuweisen()"><i class="fa-solid fa-plus"></i> Ausgewählte zuweisen</button>
            <button class="btn klein" style="background:#999;" onclick="verfAuswahlAufheben()">Auswahl aufheben</button>
        </div>
        <div class="mat-liste">
            <?php if (empty($verfuegbar)): ?><div class="leer">Kein weiteres Material für diese Auswahl — entweder schon alles zugewiesen oder noch nichts hochgeladen.</div><?php endif; ?>
            <?php foreach ($verfuegbar as $m): ?>
                <div class="mat-karte">
                    <div class="mat-hauptzeile">
                        <input type="checkbox" class="verf-checkbox" value="<?= h($m["id"]) ?>" onchange="verfCheckboxGeaendert()" style="width:18px; height:18px; flex:none;">
                        <?= renderMatThumb($m, $BILD_TYPEN, $DATEI_ICONS) ?>
                        <div><h4><?= h($m["titel"]) ?></h4><div class="mat-meta"><?= $BEREICHE[$m["bereich"]] ?? h($m["bereich"]) ?> · <?= $m["klasse"] === "alle" ? "Alle Klassen" : "Klasse " . h($m["klasse"]) ?></div></div>
                    </div>
                    <a class="btn-zuweisen" href="?kind=<?= urlencode($aktuellesKind) ?>&tab=heft&zuweisen=<?= urlencode($m["id"]) ?>"><i class="fa-solid fa-plus"></i> Zuweisen</a>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <div class="karte">
        <h2>Im Trainingsheft (<?= $heftErledigt ?>/<?= $heftAnzahl ?> bearbeitet)</h2>
        <div class="balken" style="margin:8px 0 12px;"><span id="heft-balken" style="width:<?= round($heftErledigt / max(1, $heftAnzahl) * 100) ?>%;"></span></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <?php if (!empty($kindDaten["hefte"])): ?><button class="btn" style="margin-top:0;" id="btn-heft-erstellen" onclick="erstelleTrainingsheft()"><i class="fa-solid fa-file-pdf"></i> Als ein PDF drucken</button><?php endif; ?>
            <a class="knopf gold" href="lrs.php?paket=<?= urlencode($aktuellesKind) ?>"><i class="fa-solid fa-wand-magic-sparkles"></i> Förderpaket erzeugen</a>
            <label style="margin:0; text-transform:none; letter-spacing:0; display:flex; gap:6px; align-items:center; font-size:13px;"><input type="checkbox" id="nur-offen" onchange="heft_filter()"> nur offene</label>
            <span id="heft-status" style="font-size:12px; color:#7c8a94; font-weight:700;"></span>
        </div>
        <div class="mat-liste" style="margin-top:14px;">
            <?php if (empty($kindDaten["hefte"])): ?><div class="leer">Diesem Kind ist noch nichts zugewiesen.</div><?php endif; ?>
            <?php
            // nach Bereich gruppiert, Bereiche in der Reihenfolge der Liste
            $gruppen = [];
            foreach ($kindDaten["hefte"] as $hh) { $m = $materialById[$hh["material_id"]] ?? null; if ($m) $gruppen[$m["bereich"]][] = [$hh, $m]; }
            uksort($gruppen, fn($a, $b) => array_search($a, array_keys($BEREICHE)) <=> array_search($b, array_keys($BEREICHE)));
            foreach ($gruppen as $bereich => $eintraege): ?>
                <div class="gruppe-titel"><?= $BEREICHE[$bereich] ?? h($bereich) ?></div>
                <?php foreach ($eintraege as [$hh, $m]): $fertig = in_array($m["id"], $erledigtIds, true); ?>
                    <div class="mat-karte <?= $fertig ? "erledigt" : "" ?>" data-id="<?= h($m["id"]) ?>">
                        <div class="mat-hauptzeile">
                            <?= renderMatThumb($m, $BILD_TYPEN, $DATEI_ICONS) ?>
                            <div><h4><?= h($m["titel"]) ?></h4><div class="mat-meta">zugewiesen am <?= h(date("d.m.Y", strtotime($hh["zugewiesen_am"]))) ?><?= $fertig ? " · bearbeitet am " . h(date("d.m.Y", strtotime(((array)$akte["erledigt"])[$m["id"]]))) : "" ?></div></div>
                        </div>
                        <label class="erledigt-box"><input type="checkbox" <?= $fertig ? "checked" : "" ?> onchange="heft_erledigt('<?= h($m["id"]) ?>', this)"> bearbeitet</label>
                        <a class="btn-entfernen" href="?kind=<?= urlencode($aktuellesKind) ?>&tab=heft&entfernen=<?= urlencode($m["id"]) ?>" onclick="return confirm('Zuweisung entfernen?')" title="Aus dem Heft entfernen"><i class="fa-solid fa-xmark"></i></a>
                    </div>
                <?php endforeach; ?>
            <?php endforeach; ?>
        </div>
    </div>
</div>

<?php elseif ($tab === "kartei"):
    $faecher = [1 => 0, 2 => 0, 3 => 0, 4 => 0, 5 => 0];
    foreach ($kartei["woerter"] as $w) $faecher[max(1, min(5, (int)($w["fach"] ?? 1)))]++;
    $verlauf = array_reverse($kartei["verlauf"]);
?>
<div class="kacheln">
    <div class="kachel">
        <h3><i class="fa-solid fa-box-archive"></i> Lernbox</h3>
        <div class="fach-reihe"><?php foreach ($faecher as $f => $n): ?><div><b><?= $n ?></b>Fach <?= $f ?></div><?php endforeach; ?></div>
        <div class="klein">Fach 1 = neu/falsch · Fach 5 = sicher</div>
        <div class="aktionen">
            <a class="knopf voll" href="foerderkartei.php?kind=<?= urlencode($aktuellesKind) ?>"><i class="fa-solid fa-arrow-up-right-from-square"></i> Lernbox öffnen</a>
            <a class="knopf" href="lrs.php?kartei=<?= urlencode($aktuellesKind) ?>"><i class="fa-solid fa-wand-magic-sparkles"></i> Blätter mit diesen Wörtern</a>
        </div>
    </div>
    <div class="kachel" style="grid-column:span 2;">
        <h3><i class="fa-solid fa-chart-line"></i> Lernverlauf</h3>
        <?php if (!$verlauf): ?><p class="leer-text" style="margin:0;">Noch keine Einträge. Werte trägst du in der Lernbox unter „Lernverlauf“ ein.</p>
        <?php else: ?>
        <table class="verlauf-tab"><tr><th>Datum</th><th>Diktat</th><th>Zahlentafel</th><th>Notiz</th></tr>
            <?php foreach (array_slice($verlauf, 0, 8) as $v): ?>
                <tr><td><?= h(date("d.m.Y", strtotime($v["datum"]))) ?></td>
                    <td><?= $v["diktat_fehler"] !== null ? h($v["diktat_fehler"]) . " Fehler" . ($v["diktat_woerter"] ? " / " . h($v["diktat_woerter"]) . " Wörter" : "") : "–" ?></td>
                    <td><?= $v["zahlentafel"] !== null ? h($v["zahlentafel"]) . " Sek." : "–" ?></td><td><?= h($v["notiz"] ?? "") ?></td></tr>
            <?php endforeach; ?>
        </table>
        <?php endif; ?>
        <div class="aktionen"><a class="knopf" href="foerderkartei.php?kind=<?= urlencode($aktuellesKind) ?>#verlauf">Verlauf mit Diagramm</a></div>
    </div>
</div>

<?php elseif ($tab === "lernstand"): ?>
<div id="lernstand"></div>
<?php elseif ($tab === "stunden"): ?>
<div class="karte">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <h2>Stunden</h2>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <?php $letzte = null; foreach ($akte["stunden"] as $st0) { if (!empty($st0["rezept"]["items"]) && ($st0["status"] ?? "erledigt") !== "offen") { $letzte = $st0; break; } } ?>
        <?php if ($letzte): ?><a class="knopf voll" style="background:#d9a23f; color:#3b2a06;" href="lrs.php?stunde=<?= urlencode($aktuellesKind) ?>&naechste=<?= urlencode($letzte["id"]) ?>" title="Aus dem Abschluss der Stunde vom <?= h(date("d.m.", strtotime($letzte["datum"]))) ?>"><i class="fa-solid fa-wand-magic-sparkles"></i> Nächste Stunde per Knopfdruck</a><?php endif; ?>
        <a class="knopf voll" href="lrs.php?stunde=<?= urlencode($aktuellesKind) ?>"><i class="fa-solid fa-layer-group"></i> Neue Stunde im Generator planen</a>
        <form class="zwei-kinder" action="lrs.php" method="get" onsubmit="if(!this.kind2.value){event.preventDefault(); this.kind2.focus();}">
                <input type="hidden" name="stunde" value="<?= h($aktuellesKind) ?>">
                <select name="kind2" aria-label="Zweites Kind"><option value="">+ zweites Kind …</option><?php foreach ($alleKinder as $k2): if ($k2["code"] === $aktuellesKind) continue; ?><option value="<?= h($k2["code"]) ?>"><?= h($k2["code"]) ?></option><?php endforeach; ?></select>
                <button class="knopf" type="submit"><i class="fa-solid fa-user-group"></i> Stunde mit 2 Kindern</button>
            </form>
        </div>
    </div>
    <p class="klein" style="margin:4px 0 14px; color:#7c8a94; font-weight:700;">Im Generator kannst du eine zusammengestellte Stunde mit einem Klick hier eintragen. Oder du trägst sie direkt hier ein.</p>
    <details style="margin-bottom:16px;">
        <summary class="knopf" style="list-style:none;"><i class="fa-solid fa-plus"></i> Stunde von Hand eintragen</summary>
        <div class="plan-raster" style="margin-top:12px;">
            <div><label>Datum</label><input type="date" id="s-datum" value="<?= date("Y-m-d") ?>"></div>
            <div><label>Dauer (Minuten)</label><input type="number" id="s-dauer" value="40" min="5" max="240"></div>
            <div><label>Stand</label><select id="s-status"><option value="offen">○ geplant / offen</option><option value="angefangen">◐ angefangen</option><option value="erledigt" selected>✓ erledigt</option></select></div>
        </div>
        <label>Inhalte</label><textarea id="s-inhalt" placeholder="z. B. Zahlentafel · Schärfung: Lückenwörter · Lernbox"></textarea>
        <label>Beobachtung</label><textarea id="s-beob"></textarea>
        <button class="knopf voll" style="margin-top:10px;" onclick="stunde_neu()"><i class="fa-solid fa-floppy-disk"></i> Eintragen</button>
    </details>
    <div class="st-filter" id="stunden-filter"></div>
    <div id="stunden-liste" style="display:flex; flex-direction:column; gap:12px;"></div>
</div>
<?php endif; ?>

<script>
const AKTE_KIND = <?= json_encode($aktuellesKind, JSON_UNESCAPED_UNICODE) ?>;
let AKTE = <?= json_encode($akte, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;
const AKTE_KARTEI = <?= json_encode(["woerter" => array_map(fn($w) => ["w" => (string)($w["wort"] ?? ""), "f" => (int)($w["fach"] ?? 1), "sp" => $w["sp"] ?? []], $kartei["woerter"])], JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;
const ST_PARTNER = <?= json_encode((object)$stPartner, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;
const AF_FUNKTIONEN = { aufmerksamkeit: "Aufmerksamkeit/Konzentration", optdiff: "Optische Differenzierung", optged: "Optisches Gedächtnis", optser: "Optische Serialität",
    akdiff: "Akustische Differenzierung", akged: "Akustisches Gedächtnis", akser: "Akustische Serialität", koerper: "Körperschema", raum: "Raumorientierung" };
const AF_WEITERE = { lesen: "Lesen", schreiben: "Schreiben/Abschreiben", sonstiges: "Sonstiges" };
const AF_LESEN = { buchstaben: "Lesen 1 · Buchstaben", silben: "Lesen 2 · Silben", woerter: "Lesen 3 · Wörter", saetze: "Lesen 4 · Sätze", texte: "Lesen 5 · Texte" };
const AF_RS = Object.fromEntries(Object.entries(typeof RS_NAMEN !== "undefined" ? RS_NAMEN : {}).filter(([k]) => k !== "sonstige").map(([k, v]) => [k, v.name]));
function af_name(k){ return AF_FUNKTIONEN[k] || AF_RS[k] || AF_LESEN[k] || AF_WEITERE[k] || k; }
function af_esc(s){ return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function af_datum(d){ return d ? d.split("-").reverse().join(".") : ""; }

// Vorschläge: Ziel (was das Kind können soll) und Maßnahmen (wie wir es üben)
const AF_VORSCHLAG = {
    aufmerksamkeit: ["Das Kind lenkt seine Aufmerksamkeit gezielt auf eine Aufgabe und hält sie 10–15 Minuten.", "Zahlentafeln und Konzentrationsblätter auf Zeit, Regelwechsel, kurze Bewegungspausen; Zeiten im Verlauf festhalten."],
    optdiff: ["Ähnliche Buchstaben, Formen und Wortbilder werden sicher unterschieden (z. B. b/d, m/n).", "Formen-, Buchstaben- und Bilder-Detektiv, Wortpaare vergleichen, Fehler in der Reihe finden."],
    optged: ["Wortbilder und Formen werden kurz eingeprägt und sicher wiedergegeben.", "Merkspiele mit Bildern und Wörtern, „Was hat sich verändert?“, Wortbilder abdecken und aufschreiben."],
    optser: ["Reihenfolgen von Zeichen, Buchstaben und Bildern werden sicher erfasst und fortgesetzt.", "Muster und Bilderreihen fortsetzen, Buchstabensalat, Alphabet-Lücken, Punktebilder abzeichnen."],
    akdiff: ["Ähnlich klingende Laute und Silben werden sicher unterschieden (z. B. d/t, g/k, b/p).", "Minimalpaare, Anlaut-/Endlaut-Übungen, Buchstabenerarbeitung mit Lautgebärden."],
    akged: ["Gehörtes wird behalten und vollständig wiedergegeben (Wortfolgen, Sätze).", "Wortfolgen und Zahlenspannen merken, Satzgedächtnis, „Ich packe meinen Koffer“."],
    akser: ["Laut- und Silbenfolgen werden in der richtigen Reihenfolge erfasst.", "Silben schwingen, Laute in Reihenfolge legen, gehörte Reihenfolgen nachbauen."],
    koerper: ["Rechts und links am eigenen Körper werden sicher benannt.", "Körperübungen mit Seitenangabe, Zeigen und Benennen, Bewegungsanweisungen."],
    raum: ["Raumlage und Richtungen werden sicher erkannt (oben/unten, b/d, p/q).", "Spiegel-Detektiv, Raumlage-Blätter, Spiegelbild ergänzen, Labyrinth und Wege."],
    schaerfung: ["Nach kurzem Vokal wird der Konsonant verdoppelt (Schärfung).", "Silben schwingen, kurz/lang hören, Lückenwörter, Wörter sortieren, Fehlerdetektiv."],
    cktz: ["ck und tz werden nach kurzem Vokal richtig gesetzt, nach l, n, r nicht.", "Regelkarte, Wörter sortieren (ck/k, tz/z), Lückenwörter, Partnerdiktat."],
    dehnung: ["Häufige Wörter mit Dehnungs-h werden als Merkwörter sicher geschrieben.", "Merkwortkartei, Wortfamilien, Lückenwörter, Lernbox mit Dehnungs-h-Wörtern."],
    ie: ["Langes i wird als ie geschrieben (Ausnahmen als Merkwörter).", "Silben schwingen (lang/kurz), Wörter sortieren, Lückenwörter, Merkwörter mit i."],
    sss: ["s, ss und ß werden nach Vokallänge und Klang richtig gewählt.", "Vokallänge bestimmen, Wörter sortieren, Verlängern, Lückenwörter."],
    auslaut: ["Am Wortende wird durch Verlängern geprüft: b/p, d/t, g/k.", "Verlängerungsprobe üben (Hund → Hunde), Fehlerdetektiv, Wörter sortieren."],
    aeau: ["ä und äu werden durch Ableiten vom Stammwort gefunden.", "Ableitungsprobe (Bäume → Baum), Wortfamilien, Lückenwörter."],
    dasdass: ["das und dass werden mit der Ersatzprobe richtig unterschieden.", "Ersatzprobe (dieses/welches), Satzkarten sortieren, Lückensätze."],
    grossklein: ["Nomen werden mit der Artikelprobe erkannt und großgeschrieben.", "Artikelprobe, Nomen-Detektiv, Satzanfänge, Großschreibung im eigenen Text prüfen."],
    vf: ["Wörter mit v (ver-/vor-, Merkwörter) werden richtig geschrieben.", "Merkwortliste, Wortbausteine ver-/vor-, Lückenwörter."],
    doppelvokal: ["Wörter mit aa, ee, oo werden als Merkwörter sicher geschrieben.", "Merkwortkartei, Wortbilder einprägen, Lückenwörter."],
    iglich: ["Die Endungen -ig und -lich werden durch Verlängern richtig gesetzt.", "Verlängerungsprobe (lustig → lustiger), Wörter sortieren, Lückenwörter."],
    spst: ["sp und st am Wortanfang werden richtig geschrieben (nicht schp/scht).", "Hören und schreiben, Wörter sortieren, Wortbausteine."],
    silbenh: ["Das silbentrennende h wird durch Verlängern erkannt.", "Verlängern (Schuh → Schuhe), Silben schwingen, Lückenwörter."],
    chsx: ["Wörter mit chs, x und ks werden als Merkwörter sicher geschrieben.", "Merkwortkartei, Wortbilder, Lückenwörter."],
    buchstaben: ["Das Kind erkennt die erarbeiteten Buchstaben sicher und ordnet ihnen den richtigen Laut zu (auch groß/klein).", "Buchstaben-Blitz mit Lautgebärden, Anlaute zu Bildern, Groß-/Kleinbuchstaben zuordnen; neue Buchstaben einzeln einführen."],
    silben: ["Das Kind zieht Laute zu Silben zusammen und liest einfache Silben flüssig.", "Silbenteppich (M + a = Ma), Silben-Blitz mit Zeitprotokoll, Silben zum Wort zusammenschieben."],
    woerter: ["Das Kind erliest Wörter silbenweise und versteht ihre Bedeutung.", "Wort-Bild-Zuordnung, Wörter-Blitz (Silben farbig), Quatschwörter erkennen."],
    saetze: ["Das Kind liest kurze Sätze genau und versteht ihren Inhalt.", "Satz-Bild-Zuordnung, Ja/Nein-Sätze, Lies-und-male-Aufträge, Satztreppen."],
    texte: ["Das Kind liest kurze Texte flüssig und beantwortet Fragen dazu.", "Kurze Texte mit Fragen und Richtig/Falsch, wiederholtes Lautlesen mit Zeit- und Fehlerprotokoll."],
};

async function akte_api(daten){
    const r = await fetch("akte.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: AKTE_KIND, ...daten }) });
    const j = await r.json().catch(() => ({ ok: false, fehler: "Keine gültige Antwort vom Server. Liegt akte.php im Leuchtturm-Ordner?" }));
    if (!j.ok) throw new Error(j.fehler || "Fehler");
    AKTE = j.akte;
    return j;
}
async function akte_klasse(k){ try { await akte_api({ aktion: "klasse", klasse: k }); } catch (e){ alert(e.message); } }

/* --- Übersicht --- */
(function(){
    const el = document.getElementById("ue-chips");
    if (!el) return;
    el.innerHTML = [...(AKTE.plan.f || []).map(k => `<span class="sp-chip">${af_esc(af_name(k))}</span>`), ...(AKTE.plan.r || []).map(k => `<span class="sp-chip rs">${af_esc(af_name(k))}</span>`), ...(AKTE.plan.l || []).map(k => `<span class="sp-chip le">${af_esc(af_name(k))}</span>`)].join("");
})();

/* --- Förderplan --- */
function plan_chips(id, namen, gewaehlt){
    const el = document.getElementById(id);
    el.innerHTML = Object.entries(namen).map(([k, n]) => `<label class="${gewaehlt.includes(k) ? "an" : ""}"><input type="checkbox" value="${k}" ${gewaehlt.includes(k) ? "checked" : ""}>${af_esc(n)}</label>`).join("");
    el.addEventListener("change", e => { e.target.closest("label").classList.toggle("an", e.target.checked); plan_geaendert(); });
}
function plan_gewaehlt(id){ return [...document.querySelectorAll(`#${id} input:checked`)].map(c => c.value); }
function plan_bereichOptionen(wert){
    const gruppen = [["Schwerpunkte dieses Plans", [...plan_gewaehlt("p-f"), ...plan_gewaehlt("p-r"), ...plan_gewaehlt("p-l")]], ["Funktionsbereiche", Object.keys(AF_FUNKTIONEN)], ["Rechtschreibung", Object.keys(AF_RS)], ["Lesetraining", Object.keys(AF_LESEN)], ["Weitere", Object.keys(AF_WEITERE)]];
    return gruppen.map(([t, keys]) => keys.length ? `<optgroup label="${t}">${keys.map(k => `<option value="${k}" ${k === wert ? "selected" : ""}>${af_esc(af_name(k))}</option>`).join("")}</optgroup>` : "").join("");
}
function plan_zielHtml(z){
    return `<div class="ziel stand-${z.stand || "offen"}" data-id="${af_esc(z.id || "")}">
        <button class="weg" title="Ziel entfernen" onclick="this.closest('.ziel').remove(); plan_geaendert();"><i class="fa-solid fa-trash"></i></button>
        <div><label style="margin-top:0;">Bereich</label><select class="z-bereich">${plan_bereichOptionen(z.bereich)}</select></div>
        <div><label style="margin-top:0;">Ziel – das soll das Kind können</label><textarea class="z-ziel" rows="2">${af_esc(z.ziel)}</textarea></div>
        <div><label style="margin-top:0;">Maßnahmen – so üben wir</label><textarea class="z-massnahme" rows="2">${af_esc(z.massnahme)}</textarea></div>
        <div class="unten">
            <label style="margin:0;">Stand</label>
            <select class="z-stand" onchange="this.closest('.ziel').className = 'ziel stand-' + this.value">${["offen", "teilweise", "erreicht"].map(s => `<option ${s === (z.stand || "offen") ? "selected" : ""}>${s}</option>`).join("")}</select>
            <label style="margin:0 0 0 10px;">Überprüfung am</label><input type="date" class="z-pruefung" value="${af_esc(z.pruefung || "")}">
            <input type="text" class="z-beob" placeholder="Beobachtung zur Überprüfung" value="${af_esc(z.beobachtung || "")}" style="flex:1; min-width:200px;">
        </div>
    </div>`;
}
function plan_zieleLesen(){
    return [...document.querySelectorAll("#p-ziele .ziel")].map(z => ({
        id: z.dataset.id, bereich: z.querySelector(".z-bereich").value, ziel: z.querySelector(".z-ziel").value, massnahme: z.querySelector(".z-massnahme").value,
        stand: z.querySelector(".z-stand").value, pruefung: z.querySelector(".z-pruefung").value, beobachtung: z.querySelector(".z-beob").value,
    }));
}
function plan_zielNeu(z = { bereich: "sonstiges", ziel: "", massnahme: "", stand: "offen" }){
    document.getElementById("p-ziele").insertAdjacentHTML("beforeend", plan_zielHtml(z));
    plan_geaendert();
}
function plan_vorschlaege(){
    const vorhanden = new Set(plan_zieleLesen().map(z => z.bereich));
    const neu = [...plan_gewaehlt("p-f"), ...plan_gewaehlt("p-r"), ...plan_gewaehlt("p-l")].filter(k => !vorhanden.has(k) && AF_VORSCHLAG[k]);
    if (!neu.length){ alert(plan_gewaehlt("p-f").length + plan_gewaehlt("p-r").length + plan_gewaehlt("p-l").length ? "Zu allen gewählten Schwerpunkten gibt es schon ein Ziel." : "Bitte zuerst oben Schwerpunkte auswählen."); return; }
    const bis = document.getElementById("p-bis").value;
    neu.forEach(k => plan_zielNeu({ bereich: k, ziel: AF_VORSCHLAG[k][0], massnahme: AF_VORSCHLAG[k][1], stand: "offen", pruefung: bis }));
    document.getElementById("p-status").textContent = `${neu.length} Ziele vorgeschlagen – du kannst sie anpassen. Speichern nicht vergessen!`;
}
let plan_ungespeichert = false;
function plan_lb(text){ document.getElementById("p-lb").value = text; plan_geaendert(); }
// Vor dem Wechsel in den Generator: ungespeicherte Lesestufen erst speichern
function plan_vorDemWechsel(){
    if (!plan_ungespeichert) return true;
    plan_speichern().then(() => { location.href = "lrs.php?lesen=" + encodeURIComponent(AKTE_KIND); });
    return false;
}
function plan_geaendert(){ plan_ungespeichert = true; const st = document.getElementById("p-status"); if (st) st.textContent = "Ungespeicherte Änderungen."; }
async function plan_speichern(){
    const st = document.getElementById("p-status");
    st.textContent = "Wird gespeichert …";
    try {
        const j = await akte_api({ aktion: "plan_speichern", plan: { von: document.getElementById("p-von").value, bis: document.getElementById("p-bis").value,
            f: plan_gewaehlt("p-f"), r: plan_gewaehlt("p-r"), l: plan_gewaehlt("p-l"), lb: document.getElementById("p-lb").value,
            ziele: plan_zieleLesen(), notiz: document.getElementById("p-notiz").value } });
        plan_ungespeichert = false;
        st.textContent = "✅ " + j.meldung;
        document.getElementById("p-geaendert").textContent = af_datum(AKTE.plan.geaendert);
        // neue Ziele bekommen ihre feste ID vom Server
        const karten = document.querySelectorAll("#p-ziele .ziel");
        (AKTE.plan.ziele || []).forEach((z, i) => { if (karten[i]) karten[i].dataset.id = z.id; });
    } catch (e){ st.textContent = "⚠️ " + e.message; }
}
function plan_drucken(){
    const ziele = plan_zieleLesen().filter(z => z.ziel || z.massnahme);
    const klasse = document.getElementById("akte-klasse").value;
    const sp = [...plan_gewaehlt("p-f"), ...plan_gewaehlt("p-r"), ...plan_gewaehlt("p-l")].map(af_name);
    const druck = document.getElementById("druck-plan");
    if (druck.parentElement !== document.body) document.body.appendChild(druck);
    druck.innerHTML = `
        <div class="dp-kopf"><h1>Förderplan Lese-Rechtschreib-Förderung</h1><div>Leuchtturm · AFS-Methode</div></div>
        <div class="dp-felder">
            <div>Name (handschriftlich): <span>&nbsp;</span></div><div>Kürzel: <b>${af_esc(AKTE_KIND)}</b></div>
            <div>Klasse: <b>${af_esc(klasse || "____")}</b></div><div>Zeitraum: <b>${af_datum(document.getElementById("p-von").value) || "________"} – ${af_datum(document.getElementById("p-bis").value) || "________"}</b></div>
        </div>
        <div><b>Förderschwerpunkte:</b> ${sp.length ? af_esc(sp.join(" · ")) : "–"}</div>
        <table class="dp-tab"><thead><tr><th style="width:17%;">Bereich</th><th style="width:28%;">Ziel</th><th style="width:30%;">Maßnahmen</th><th style="width:12%;">Überprüfung</th><th>Stand</th></tr></thead>
        <tbody>${ziele.map(z => `<tr><td>${af_esc(af_name(z.bereich))}</td><td>${af_esc(z.ziel)}</td><td>${af_esc(z.massnahme)}</td><td>${af_datum(z.pruefung)}</td><td>${af_esc(z.stand)}${z.beobachtung ? `<br><small>${af_esc(z.beobachtung)}</small>` : ""}</td></tr>`).join("") || `<tr><td colspan="5" style="height:120px;"></td></tr>`}</tbody></table>
        ${document.getElementById("p-notiz").value.trim() ? `<div><b>Notizen / Absprachen:</b><br>${af_esc(document.getElementById("p-notiz").value).replace(/\n/g, "<br>")}</div>` : ""}
        <div class="dp-unterschriften"><div>Datum, Legasthenietrainerin</div><div>Klassenlehrkraft</div><div>Erziehungsberechtigte</div></div>`;
    window.print();
}
if (document.getElementById("p-ziele")){
    const p = AKTE.plan;
    document.getElementById("p-von").value = p.von || "";
    document.getElementById("p-bis").value = p.bis || "";
    document.getElementById("p-notiz").value = p.notiz || "";
    document.getElementById("p-geaendert").textContent = p.geaendert ? af_datum(p.geaendert) : "noch nie";
    plan_chips("p-f", AF_FUNKTIONEN, p.f || []);
    plan_chips("p-r", AF_RS, p.r || []);
    plan_chips("p-l", AF_LESEN, p.l || []);
    document.getElementById("p-lb").value = p.lb || "";
    document.getElementById("p-ziele").innerHTML = (p.ziele || []).map(plan_zielHtml).join("");
    document.querySelector(".wrap").addEventListener("input", e => { if (e.target.closest("#p-ziele, #p-notiz, #p-von, #p-bis, #p-lb")) plan_geaendert(); });
    window.addEventListener("beforeunload", e => { if (plan_ungespeichert){ e.preventDefault(); e.returnValue = ""; } });
}

/* --- Trainingsheft: bearbeitet abhaken --- */
async function heft_erledigt(id, cb){
    const karte = cb.closest(".mat-karte");
    try {
        await akte_api({ aktion: "erledigt", material_id: id, an: cb.checked });
        karte.classList.toggle("erledigt", cb.checked);
        const alle = document.querySelectorAll(".mat-karte[data-id]").length, fertig = document.querySelectorAll(".mat-karte[data-id].erledigt").length;
        document.getElementById("heft-balken").style.width = Math.round(fertig / Math.max(1, alle) * 100) + "%";
        heft_filter();
    } catch (e){ cb.checked = !cb.checked; alert(e.message); }
}
function heft_filter(){
    const nurOffen = document.getElementById("nur-offen") && document.getElementById("nur-offen").checked;
    document.querySelectorAll(".mat-karte[data-id]").forEach(k => k.style.display = nurOffen && k.classList.contains("erledigt") ? "none" : "");
}

/* --- Stunden --- */
const ST_STATUS = { offen: { z: "○", t: "offen" }, angefangen: { z: "◐", t: "angefangen" }, erledigt: { z: "✓", t: "erledigt" } };
let stunden_filterWert = "alle", stunden_bearbeiten = null, stunden_verschieben = new URLSearchParams(location.search).get("verschieben");
function stunde_status(s){ return ST_STATUS[s.status] ? s.status : "erledigt"; }   // ältere Einträge gelten als erledigt
function stunden_zeigen(){
    const el = document.getElementById("stunden-liste");
    if (!el) return;
    const alle = AKTE.stunden || [];
    const fl = document.getElementById("stunden-filter");
    if (fl) {
        const n = k => alle.filter(s => stunde_status(s) === k).length;
        fl.innerHTML = [["alle", "Alle", alle.length], ["offen", "○ Offen", n("offen")], ["angefangen", "◐ Angefangen", n("angefangen")], ["erledigt", "✓ Erledigt", n("erledigt")]]
            .map(([k, t, z]) => `<button class="st-fknopf${stunden_filterWert === k ? " an" : ""}" onclick="stunden_filterWert='${k}'; stunden_zeigen()">${t} <b>${z}</b></button>`).join("");
    }
    const liste = alle.filter(s => stunden_filterWert === "alle" || stunde_status(s) === stunden_filterWert);
    el.innerHTML = liste.length ? liste.map(s => {
        const id = af_esc(s.id), st = stunde_status(s);
        const knoepfe = Object.entries(ST_STATUS).map(([k, v]) => `<button class="st-status ${k}${st === k ? " an" : ""}" title="${v.t}" onclick="stunde_statusSetzen('${id}', '${k}')">${v.z} ${v.t}</button>`).join("");
        if (stunden_bearbeiten === s.id) return `<div class="stunde bearbeiten ${st}" data-id="${id}">
            <div><label>Datum</label><input type="date" id="se-datum" value="${af_esc(s.datum)}">
                <label>Dauer (Min.)</label><input type="number" id="se-dauer" value="${af_esc(s.dauer)}" min="5" max="240"></div>
            <div><label>Inhalte</label><textarea id="se-inhalt" rows="6">${af_esc(s.inhalt)}</textarea>
                <label>Beobachtung</label><textarea id="se-beob" rows="2">${af_esc(s.beobachtung)}</textarea>
                <div style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;"><button class="knopf voll" onclick="stunde_speichern('${id}')"><i class="fa-solid fa-floppy-disk"></i> Speichern</button><button class="knopf" onclick="stunden_bearbeiten=null; stunden_zeigen()">Abbrechen</button></div></div>
        </div>`;
        return `<div class="stunde ${st}" data-id="${id}">
        <div><div class="datum">${af_datum(s.datum)}</div><div class="dauer">${s.dauer} Minuten</div>
            <div style="display:flex; gap:6px; margin-top:8px;">
                <a class="knopf" style="padding:5px 10px; font-size:12px;" title="Im Generator öffnen: Blätter tauschen oder ergänzen, Ablaufplan neu drucken" href="lrs.php?stunde=${encodeURIComponent(AKTE_KIND)}&sid=${encodeURIComponent(s.id)}"><i class="fa-solid fa-layer-group"></i></a>
                ${(ST_PARTNER[s.id] || []).length && st !== "erledigt" ? `<a class="knopf" style="padding:5px 10px; font-size:12px; background:#fff3d6; color:#7a5d00;" title="Nur ein Kind war da: das fehlende Kind auf einen anderen Tag verschieben, das anwesende neu planen" href="lrs.php?stunde=${encodeURIComponent(AKTE_KIND)}&sid=${encodeURIComponent(s.id)}#teilen"><i class="fa-solid fa-user-xmark"></i> Nur 1 Kind da</a>` : ""}
                <button class="knopf" style="padding:5px 10px; font-size:12px;" title="Auf ein anderes Datum verschieben" onclick="stunden_verschieben = stunden_verschieben === '${id}' ? null : '${id}'; stunden_zeigen()"><i class="fa-solid fa-calendar-days"></i></button>
                <button class="knopf" style="padding:5px 10px; font-size:12px;" title="Bearbeiten" onclick="stunden_bearbeiten='${id}'; stunden_zeigen()"><i class="fa-solid fa-pen"></i></button>
                <button class="knopf" style="padding:5px 10px; font-size:12px; color:#c0392b; background:#fdeceb;" title="Löschen" onclick="stunde_loeschen('${id}')"><i class="fa-solid fa-trash"></i></button></div></div>
        <div><div class="st-statusreihe">${knoepfe}${(ST_PARTNER[s.id] || []).length ? `<span class="st-partner"><i class="fa-solid fa-user-group"></i> mit ${(ST_PARTNER[s.id]).map(af_esc).join(", ")}</span>` : ""}</div>
            <div class="inhalt">${af_esc(s.inhalt) || '<span class="leer-text">ohne Inhaltsangabe</span>'}</div>
            <label>Beobachtung</label><textarea rows="2" onchange="stunde_beob('${id}', this.value)" placeholder="Wie lief die Stunde? Wo habt ihr aufgehört? (wird beim Verlassen des Feldes gespeichert)">${af_esc(s.beobachtung)}</textarea></div>
        ${abschluss_html(s)}
        ${stunden_verschieben === s.id ? stunde_verschiebenBox(s) : ""}
    </div>`; }).join("") : `<div class="leer">${alle.length ? "Keine Stunden mit diesem Stand." : "Noch keine Stunden eingetragen."}</div>`;
}
/* --- Stunden-Abschluss: Blatt für Blatt bewerten → daraus wird die nächste Stunde --- */
const AB_BEW = [["ok", "✓ klappt"], ["teil", "◐ teilweise"], ["nein", "✗ noch nicht"], ["ng", "⏸ nicht geschafft"]];
function abschluss_html(s){
    const it = (s.rezept && s.rezept.items) || [];
    const bewertbar = it.map((x, i) => ({ x, i })).filter(({ x }) => x.t !== "erst");
    if (!bewertbar.length) return `<div class="st-abschluss"><h4>Abschluss</h4><span class="leer-text" style="font-size:13px">Diese Stunde wurde ohne Generator eingetragen – für den Abschluss Blatt für Blatt die Stunde einmal über „Im Generator öffnen“ in die Akte speichern.</span></div>`;
    const fertig = bewertbar.filter(({ x }) => x.e || x.ng).length;
    const id = af_esc(s.id);
    return `<div class="st-abschluss"><h4><span>📋 Abschluss: Was hat geklappt? <small style="color:#7c8a94">(${fertig}/${bewertbar.length} bewertet)</small></span>
            <a class="st-naechste" href="lrs.php?stunde=${encodeURIComponent(AKTE_KIND)}&naechste=${encodeURIComponent(s.id)}" title="Stellt die nächste Stunde aus diesem Abschluss zusammen"><i class="fa-solid fa-wand-magic-sparkles"></i> Nächste Stunde planen</a></h4>
        ${bewertbar.map(({ x, i }) => { const akt = x.ng ? "ng" : x.e || "";
            return `<div class="st-blatt"><div class="bn">${af_esc(x.n || ("Blatt " + (i + 1)))}<small>${af_esc(x.p || "")}${x.g ? " · " + af_esc(x.g) : ""}</small></div>
            <div class="st-bew">${AB_BEW.map(([k, t]) => `<button class="${k}${akt === k ? " an" : ""}" onclick="abschluss_setzen('${id}', ${i}, '${k}')">${t}</button>`).join("")}</div></div>`; }).join("")}
        <div class="zeile2">
            <div><label>Fehlerwörter von heute → Lernbox</label><div style="display:flex; gap:6px"><input type="text" id="ab-fw-${id}" placeholder="z. B. Hund (Hunt), Fahrrad, wieder"><button class="knopf" onclick="abschluss_fehlerwoerter('${id}')">+ Lernbox</button></div>
                <small style="color:#7c8a94; font-weight:700">Richtig schreiben, falsche Schreibung in Klammern – der Schwerpunkt wird automatisch erkannt.</small><div id="ab-fw-st-${id}" style="font-size:12.5px; font-weight:800; color:#3d6b2a"></div></div>
            <div><label>Nächstes Mal weiter mit …</label><input type="text" value="${af_esc(s.weiter || "")}" placeholder="z. B. Lesestufe 3 ab Blatt 2, ck/tz noch mal" onchange="abschluss_weiter('${id}', this.value)"></div>
        </div></div>`;
}
async function abschluss_setzen(id, i, k){
    const s = (AKTE.stunden || []).find(x => x.id === id); if (!s || !s.rezept) return;
    const r = JSON.parse(JSON.stringify(s.rezept)), it = r.items[i]; if (!it) return;
    const war = it.ng ? "ng" : it.e || "";
    delete it.e; delete it.ng;
    if (war !== k){ if (k === "ng") it.ng = 1; else it.e = k; }
    const daten = { rezept: r };
    if (stunde_status(s) === "offen") daten.status = r.items.some(x => x.e) ? "erledigt" : "angefangen";
    try { await akte_api({ aktion: "stunde_aendern", id, stunde: daten }); stunden_zeigen(); } catch (e){ alert(e.message); }
}
async function abschluss_weiter(id, wert){ try { await akte_api({ aktion: "stunde_aendern", id, stunde: { weiter: wert } }); } catch (e){ alert(e.message); } }
async function abschluss_fehlerwoerter(id){
    const feld = document.getElementById("ab-fw-" + id), st = document.getElementById("ab-fw-st-" + id);
    const eintraege = typeof rs_eingabeLesen === "function" ? rs_eingabeLesen(feld.value) : feld.value.split(/[,;\n]+/).map(w => ({ wort: w.trim() })).filter(e => e.wort);
    if (!eintraege.length){ feld.focus(); return; }
    try {
        const r = await fetch("foerderkartei.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ aktion: "woerter_hinzu", kind: AKTE_KIND, eintraege }) });
        const j = await r.json().catch(() => ({ ok: false, fehler: "Keine Antwort von foerderkartei.php" }));
        if (!j.ok) throw new Error(j.fehler || "Fehler");
        feld.value = ""; st.textContent = "✅ " + (j.meldung || "In der Lernbox.");
    } catch (e){ st.textContent = "⚠️ " + e.message; }
}
function st_plusTage(d, n){ const t = new Date(d + "T12:00:00"); t.setDate(t.getDate() + n); return t.toISOString().slice(0, 10); }
function stunde_verschiebenBox(s){
    const id = af_esc(s.id), p = ST_PARTNER[s.id] || [];
    const schnell = [[7, "+1 Woche"], [14, "+2 Wochen"], [1, "+1 Tag"]].map(([n, t]) => `<button class="knopf" onclick="document.getElementById('sv-datum').value = st_plusTage(document.getElementById('sv-datum').value || '${af_esc(s.datum)}', ${n})">${t}</button>`).join("");
    return `<div class="st-verschieben"><b><i class="fa-solid fa-calendar-days"></i> Verschieben auf:</b>
        <input type="date" id="sv-datum" value="${af_esc(s.datum)}"> ${schnell}
        ${p.length ? `<label class="mit"><input type="checkbox" id="sv-mit" checked> Gemeinsame Stunde – auch bei ${p.map(af_esc).join(", ")} verschieben</label><div class="klein" style="width:100%; color:#6B7A88;">War nur ein Kind da? Besser über <i class="fa-solid fa-user-xmark"></i> „Nur ein Kind da“: Dann bekommt das fehlende Kind nur seine eigenen Blätter am neuen Tag, und du planst das anwesende Kind neu.</div>` : ""}
        <button class="knopf voll" onclick="stunde_verschiebenJetzt('${id}')"><i class="fa-solid fa-check"></i> Verschieben</button>
        <button class="knopf" onclick="stunden_verschieben=null; stunden_zeigen()">Abbrechen</button></div>`;
}
async function stunde_verschiebenJetzt(id){
    const d = document.getElementById("sv-datum").value, mit = !!(document.getElementById("sv-mit") || {}).checked;
    if (!d) { alert("Bitte ein Datum wählen."); return; }
    try {
        const j = await akte_api({ aktion: "stunde_verschieben", id, datum: d, mit });
        stunden_verschieben = null; stunden_zeigen();
        const k = document.querySelector(`.stunde[data-id="${CSS.escape(id)}"]`);
        if (k) { k.scrollIntoView({ behavior: "smooth", block: "center" }); k.style.boxShadow = "0 0 0 4px #9fd3a8"; setTimeout(() => k.style.boxShadow = "", 2500); }
        if (j.meldung) st_hinweis(j.meldung);
    } catch (e){ alert(e.message); }
}
function st_hinweis(t){
    let el = document.getElementById("st-hinweis");
    if (!el) { el = document.createElement("div"); el.id = "st-hinweis"; el.style.cssText = "position:fixed; left:50%; bottom:22px; transform:translateX(-50%); background:#1f3b4d; color:#fff; padding:10px 18px; border-radius:999px; font-weight:800; z-index:99; max-width:92vw; text-align:center;"; document.body.appendChild(el); }
    el.textContent = t; el.style.display = "block"; clearTimeout(el._t); el._t = setTimeout(() => el.style.display = "none", 3500);
}
async function stunde_statusSetzen(id, status){
    try { await akte_api({ aktion: "stunde_aendern", id, stunde: { status } }); stunden_zeigen(); } catch (e){ alert(e.message); }
}
async function stunde_speichern(id){
    try {
        await akte_api({ aktion: "stunde_aendern", id, stunde: { datum: document.getElementById("se-datum").value, dauer: document.getElementById("se-dauer").value,
            inhalt: document.getElementById("se-inhalt").value, beobachtung: document.getElementById("se-beob").value } });
        stunden_bearbeiten = null; stunden_zeigen();
    } catch (e){ alert(e.message); }
}
async function stunde_neu(){
    try {
        await akte_api({ aktion: "stunde_hinzu", stunde: { datum: document.getElementById("s-datum").value, dauer: document.getElementById("s-dauer").value,
            inhalt: document.getElementById("s-inhalt").value, beobachtung: document.getElementById("s-beob").value, status: document.getElementById("s-status").value } });
        document.getElementById("s-inhalt").value = ""; document.getElementById("s-beob").value = "";
        stunden_zeigen();
    } catch (e){ alert(e.message); }
}
async function stunde_beob(id, wert){ try { await akte_api({ aktion: "stunde_aendern", id, stunde: { beobachtung: wert } }); } catch (e){ alert(e.message); } }
async function stunde_loeschen(id){
    if (!confirm("Diese Stunde aus der Akte löschen?")) return;
    try { await akte_api({ aktion: "stunde_loeschen", id }); stunden_zeigen(); } catch (e){ alert(e.message); }
}
stunden_zeigen();
if (stunden_verschieben) window.addEventListener("load", () => setTimeout(() => { const b = document.querySelector(".st-verschieben"); if (b) b.scrollIntoView({ block: "center" }); }, 100));
</script>

<?php if ($tab === "lernstand"): ?><script src="lrs-lernstand.js"></script><?php endif; ?>
<?php if ($tab === "heft"): ?>
<script>
const HEFT_MATERIALIEN = <?php
    $heftDaten = [];
    foreach ($kindDaten["hefte"] ?? [] as $hh) {
        $m = $materialById[$hh["material_id"]] ?? null;
        if ($m) $heftDaten[] = ["titel" => $m["titel"], "bereich" => $BEREICHE[$m["bereich"]] ?? $m["bereich"], "pfad" => lt_dateienUrl() . "/" . $m["gespeichert_als"], "dateiname" => $m["dateiname"], "endung" => strtolower(pathinfo($m["gespeichert_als"], PATHINFO_EXTENSION))];
    }
    echo json_encode($heftDaten, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG);
?>;
const KIND_KUERZEL = AKTE_KIND;
</script>
<script>
if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    document.querySelectorAll('.mat-thumb[data-typ="pdf"]').forEach(async (thumb) => {
        try {
            const pdf = await pdfjsLib.getDocument(thumb.dataset.datei).promise;
            const seite = await pdf.getPage(1);
            const viewport = seite.getViewport({ scale: 1 });
            const skalierung = 550 / viewport.width;
            const skalierterViewport = seite.getViewport({ scale: skalierung });

            const canvas = document.createElement("canvas");
            canvas.width = skalierterViewport.width;
            canvas.height = skalierterViewport.height;
            const context = canvas.getContext("2d");

            await seite.render({ canvasContext: context, viewport: skalierterViewport }).promise;
            thumb.innerHTML = "";
            thumb.appendChild(canvas);
        } catch (e) {
            thumb.innerHTML = '<i class="fa-solid fa-file-pdf" style="color:#c0392b;"></i>';
        }
    });
}
</script>

<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js"></script>
<script>

function verfCheckboxGeaendert(){
    const ausgewaehlt = document.querySelectorAll(".verf-checkbox:checked");
    const leiste = document.getElementById("verf-bulk-leiste");
    if (ausgewaehlt.length > 0){
        leiste.style.display = "flex";
        document.getElementById("verf-bulk-anzahl").textContent = ausgewaehlt.length + " ausgewählt";
    } else {
        leiste.style.display = "none";
    }
}

function verfAuswahlAufheben(){
    document.querySelectorAll(".verf-checkbox:checked").forEach(cb => cb.checked = false);
    verfCheckboxGeaendert();
}

function bulkZuweisen(){
    const ids = [...document.querySelectorAll(".verf-checkbox:checked")].map(cb => cb.value);
    if (ids.length === 0){
        alert("Bitte mindestens ein Material auswählen.");
        return;
    }

    const params = new URLSearchParams(window.location.search);
    params.set("kind", KIND_KUERZEL);
    params.set("zuweisen_bulk", ids.join(","));

    window.location.href = "trainingshefte.php?" + params.toString();
}

async function erstelleTrainingsheft(){
    const status = document.getElementById("heft-status");
    const btn = document.getElementById("btn-heft-erstellen");
    btn.disabled = true;
    status.textContent = "Erstelle PDF ...";

    try {
        const { PDFDocument, StandardFonts, rgb } = PDFLib;
        const heftDoc = await PDFDocument.create();
        const fontFett = await heftDoc.embedFont(StandardFonts.HelveticaBold);
        const fontNormal = await heftDoc.embedFont(StandardFonts.Helvetica);

        const nichtEinbettbar = HEFT_MATERIALIEN.filter(m => !["pdf","jpg","jpeg","png"].includes(m.endung));

        // ---- Deckblatt ----
        const deckblatt = heftDoc.addPage([595.28, 841.89]); // A4
        const { width, height } = deckblatt.getSize();

        deckblatt.drawRectangle({ x:0, y:height-140, width, height:140, color: rgb(0.086,0.196,0.29) });
        deckblatt.drawText("Leuchtturm", { x:50, y:height-70, size:26, font:fontFett, color: rgb(1,1,1) });
        deckblatt.drawText("Trainingsheft", { x:50, y:height-105, size:16, font:fontNormal, color: rgb(1,1,1) });

        deckblatt.drawText(`Kürzel: ${KIND_KUERZEL}`, { x:50, y:height-190, size:14, font:fontFett });
        deckblatt.drawText(`Erstellt am: ${new Date().toLocaleDateString("de-DE")}`, { x:50, y:height-212, size:12, font:fontNormal });
        deckblatt.drawText(`Enthält ${HEFT_MATERIALIEN.length} Material(ien):`, { x:50, y:height-244, size:12, font:fontFett });

        let zeileY = height - 268;
        HEFT_MATERIALIEN.forEach((m, i) => {
            if (zeileY < 60) return;
            deckblatt.drawText(`${i+1}. ${m.titel} (${m.bereich})`, { x:60, y:zeileY, size:10, font:fontNormal });
            zeileY -= 16;
        });

        if (nichtEinbettbar.length > 0){
            zeileY -= 10;
            deckblatt.drawText("Separat zu öffnen (Word/PowerPoint/Excel):", { x:50, y:zeileY, size:11, font:fontFett, color: rgb(0.6,0.2,0.1) });
            zeileY -= 16;
            nichtEinbettbar.forEach(m => {
                if (zeileY < 40) return;
                deckblatt.drawText(`• ${m.titel} — ${m.dateiname}`, { x:60, y:zeileY, size:10, font:fontNormal });
                zeileY -= 15;
            });
        }

        // ---- Materialien anhängen ----
        for (const m of HEFT_MATERIALIEN){
            status.textContent = "Verarbeite: " + m.titel;
            try {
                if (m.endung === "pdf"){
                    const bytes = await fetch(m.pfad).then(r => r.arrayBuffer());
                    const quellDoc = await PDFDocument.load(bytes);
                    const seiten = await heftDoc.copyPages(quellDoc, quellDoc.getPageIndices());
                    seiten.forEach(s => heftDoc.addPage(s));
                } else if (["jpg","jpeg","png"].includes(m.endung)){
                    const bytes = await fetch(m.pfad).then(r => r.arrayBuffer());
                    const bild = m.endung === "png" ? await heftDoc.embedPng(bytes) : await heftDoc.embedJpg(bytes);
                    const seite = heftDoc.addPage([595.28, 841.89]);
                    const skala = Math.min(495 / bild.width, 700 / bild.height, 1);
                    const w = bild.width * skala, h = bild.height * skala;
                    seite.drawImage(bild, { x:(595.28-w)/2, y:(841.89-h)/2, width:w, height:h });
                }
            } catch (fehler) {
                console.error("Fehler bei", m.titel, fehler);
            }
        }

        const pdfBytes = await heftDoc.save();
        const blob = new Blob([pdfBytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Trainingsheft_${KIND_KUERZEL}.pdf`;
        link.click();

        status.textContent = "Fertig! Download gestartet.";
    } catch (fehler) {
        console.error(fehler);
        status.textContent = "Fehler beim Erstellen — siehe Konsole.";
    }

    btn.disabled = false;
}

</script>


<?php endif; ?>

<?php elseif (!empty($alleKinder)): ?>
    <div class="karte"><p style="text-align:center; color:#7c8a94; font-weight:700;">Wähle oben ein Kürzel aus, um die Akte zu öffnen.</p></div>
<?php endif; ?>

</div>
<script src="lrs-auto.js?v=1"></script>
</body>
</html>
