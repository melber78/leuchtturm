<?php
/* ============================================================
   Leuchtturm – Anmeldung für Gäste (Kolleginnen, die testen)
   Link: gast.php?code=XXXX-XXXX  oder Code ins Feld eingeben.
   Gäste sehen nur die freigegebenen Bereiche mit eigenen Daten.
   ============================================================ */
require_once __DIR__ . "/gast-zugang-pruefen.php";
function h($s){ return htmlspecialchars((string)$s, ENT_QUOTES, "UTF-8"); }

if (isset($_GET["abmelden"])) { unset($_SESSION["leuchtturm_gast"]); header("Location: gast.php?tschuess=1"); exit; }

$meldung = "";
$code = trim((string)($_POST["code"] ?? $_GET["code"] ?? ""));
if ($code !== "") {
    $_SESSION["gast_versuche"] = ($_SESSION["gast_versuche"] ?? 0) + 1;
    if ($_SESSION["gast_versuche"] > 8) { sleep(2); $meldung = "Zu viele Versuche. Bitte später noch einmal versuchen."; }
    else {
        $liste = lt_gaesteLesen(); $treffer = null;
        foreach ($liste as $i => $g) if (hash_equals($g["codeHash"] ?? "", lt_codeHash($code))) $treffer = $i;
        if ($treffer === null) { sleep(1); $meldung = "Dieser Code passt nicht. Bitte genau so eingeben, wie du ihn bekommen hast."; }
        else {
            $g = $liste[$treffer];
            if (!empty($g["gesperrt"])) $meldung = "Dieser Zugang ist nicht mehr aktiv.";
            elseif (!empty($g["bis"]) && strtotime($g["bis"] . " 23:59:59") < time()) $meldung = "Dieser Zugang ist abgelaufen.";
            else {
                session_regenerate_id(true);
                $_SESSION["leuchtturm_gast"] = $g["id"]; $_SESSION["gast_versuche"] = 0;
                $liste[$treffer]["zuletzt"] = date("Y-m-d H:i");
                if (empty($liste[$treffer]["codeEnc"])) $liste[$treffer]["codeEnc"] = codeVerschluesseln(lt_codeSchoen($code));   // für „Nachricht erneut“
                lt_gaesteSchreiben($liste);
                header("Location: gast.php"); exit;
            }
        }
    }
}
$gast = empty($_SESSION["leuchtturm_eingeloggt"]) ? lt_gast() : null;
$INFO = [
    "sozial"      => ["sozial-stunden.php", "fa-people-group", "Sozialtraining-Stunden", "Fertige Stunden, Jahresplan, Präsentation &amp; Material – Kl. 1/2 und 3/4"],
    "lernangebot" => ["sozial-stunden.php?bereich=lernangebot", "fa-seedling", "Lernangebot", "40-Minuten-Stunden Deutsch, Mathe &amp; Lernen lernen – Planer, Tafel &amp; Arbeitsblätter"],
    "quiz" => ["ella-quiz.php", "fa-graduation-cap", "Ella-Quiz", "Üben nach Klasse 1–4, Fach und Thema – allein oder an der Tafel"],
    "vertretung"  => ["vertretung-karte.php", "fa-shuffle", "Vertretung", "Ohne Vorbereitung: Schatzkarte (Kl. 1/2) und Escape-Fall (Kl. 3/4)"],
    "morgen"      => ["tafelbilder.php#morgen", "fa-sun", "Guten Morgen!", "Tagesstart an der Tafel: Datum, Wetter, Stundenplan, Auspacken, Hinweise"],
    "einmaleins"  => ["tafelbilder.php#einmaleins", "fa-table-cells", "Das große 1×1", "Die 1×1-Tabelle zum Antippen – Reihen, Rechentricks, Blitzrechnen Klasse gegen Ella"],
    "boot" => ["tafelbilder.php#boot", "fa-sailboat", "Bootsfahrt zum Leuchtturm", "Lernspiel Mathe & Deutsch für Kl. 1–4"],
    "mathe" => ["tafelbilder.php", "fa-calculator", "Mathe-Tafeln", "Schriftlich rechnen, Stellenwerttafel, Uhr, Größen, Prozent"],
    "code-werkstatt" => ["informatik.php", "fa-code", "Code-Werkstatt (HTML & CSS)", "Kl. 6–9: Crashkurs für eine Doppelstunde und vollständiger Kurs – Link, QR und Datei für die Schülerlaptops"],
    "hoffest" => ["hoffest/", "fa-wheat-awn", "Hoffest-Planer", "Gemeinsame Planung des Hoffests: Fahrplan, Klassen-Projekte, Essen &amp; Einkauf, Deko, Tiere &amp; Aussteller"],
    "informatik" => ["tafel-informatik.php", "fa-microchip", "Informatik Kl. 7", "Doppelstunde: Passwörter, Fake-Nachrichten, Binärcode, Roboter programmieren"],
    "wortarten" => ["tafelbilder.php#wortarten", "fa-spell-check", "Wortarten & Satzglieder", "Wörter einfärben, Umstellprobe – Kl. 3–7"],
    "gluecksrad"   => ["tafelbilder.php#gluecksrad", "fa-dharmachakra", "Glücksrad", "Wer ist dran? Plätze, Namen oder eigene Felder – alle Klassen"],
    "wimmelbild"   => ["tafelbilder.php#wimmelbild", "fa-tree", "Wimmelbild Weihnachtsmarkt", "Alles im Bild antippen – überall steckt eine Frage. Deutsch & Mathe Kl. 1–4"],
    "taschenlampe" => ["tafelbilder.php#taschenlampe", "fa-lightbulb", "Taschenlampen-Lesen", "Tafel im Dunkeln: mit dem Finger leuchten und lesen – Kl. 1–4"],
    "brueche"     => ["tafelbilder.php#brueche", "fa-chart-pie", "Brüche", "Erklär-Tafel Kl. 5/6: Bild, Merksatz und Rechenweg zum Aufdecken"],
    "buchstabenkurs" => ["tafelbilder.php#buchstabenkurs", "fa-pen-fancy", "Buchstabenkurs", "Buchstaben in der Lineatur nachspuren und schreiben – an der digitalen Tafel"],
    "lrs"         => ["lrs.php", "fa-wand-magic-sparkles", "Material-Generator", "Arbeitsblätter nach AFS – Aufmerksamkeit, Funktion, Lesen, Rechtschreiben"],
    "akten"       => ["trainingshefte.php", "fa-user-graduate", "Kinder-Akten", "Förderplan, Förderpaket, Trainingsheft, Lernbox &amp; Stunden (nur Kürzel)"],
    "gutachten"   => ["gutachten.php", "fa-file-signature", "Gutachten", "Förderdiagnostik-Gutachten erstellen (wird nicht gespeichert)"],
    "materialien" => ["materialien.php", "fa-folder-open", "Materialien", "Eigene Blätter hochladen &amp; einordnen"],
    "timer"       => ["lrs-timer.php", "fa-stopwatch", "Stunden-Timer", "Phasen der LRS-Stunde mit Zeit im Blick"],
    "tagesplan"   => ["tagesplan.php", "fa-calendar-day", "Mein Tag", "Eigener Stundenplan und Tagespläne – geplante Stunden direkt einfügen"],
    "stundenplan" => ["stundenplan.php", "fa-calendar-days", "Stundenplan", "Stundenplan für die LRS-Kinder"],
];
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

<meta name="robots" content="noindex">
<title>Leuchtturm · Gast-Zugang</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<style>
:root{ --nacht:#2f4a1f; --meer:#557428; --gold:#d9a23f; --schaum:#f7f4ec; --text:#1f2d36; --schatten:0 6px 24px rgba(47,74,31,.1); }
*{ box-sizing:border-box; }
body{ margin:0; background:var(--schaum); color:var(--text); font-family:"Nunito",sans-serif; }
.portal{ width:min(860px,94%); margin:44px auto; }
.kopf{ text-align:center; margin-bottom:28px; }
.icon{ width:70px; height:70px; border-radius:20px; background:linear-gradient(135deg,var(--nacht),var(--meer)); display:flex; align-items:center; justify-content:center; color:white; font-size:30px; margin:0 auto 14px; box-shadow:var(--schatten); }
h1{ font-size:30px; font-weight:900; margin:0 0 6px; }
.kopf p{ color:#7c8a85; font-weight:700; margin:0; }
.karte{ background:white; border-radius:22px; box-shadow:var(--schatten); padding:28px; max-width:440px; margin:0 auto; }
label{ font-weight:800; font-size:14px; color:#4a5866; display:block; margin-bottom:8px; }
input{ width:100%; font:800 24px "Nunito",sans-serif; letter-spacing:.12em; text-transform:uppercase; text-align:center; padding:12px; border:2px solid #d6dde3; border-radius:14px; }
input:focus{ outline:none; border-color:var(--meer); }
button{ margin-top:14px; width:100%; font:900 17px "Nunito",sans-serif; background:var(--nacht); color:white; border:0; border-radius:14px; padding:13px; cursor:pointer; }
.meldung{ background:#fdecea; color:#a3261c; border-radius:12px; padding:10px 14px; font-weight:800; margin-bottom:14px; }
.ok{ background:#e8f5ec; color:#22693a; }
.grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:20px; }
.grid a{ background:white; border-radius:22px; box-shadow:var(--schatten); padding:28px 22px; text-align:center; text-decoration:none; color:var(--text); transition:.2s; }
.grid a:hover{ transform:translateY(-4px); }
.grid i{ font-size:36px; color:var(--meer); margin-bottom:12px; }
.grid h2{ font-size:19px; font-weight:900; margin:0 0 6px; }
.grid p{ font-size:14px; color:#7c8a85; margin:0; }
.hinweis{ background:#fff7e6; border-radius:16px; padding:14px 18px; font-weight:700; color:#6b4a12; margin:0 0 24px; line-height:1.5; }
.tb-ueber{ font-size:20px; font-weight:900; margin:34px 0 14px; display:flex; align-items:center; gap:10px; }
.tb-ueber i{ color:var(--meer); }
.tb-ueber span{ font-size:13px; background:#e8eef3; color:#4a5866; border-radius:999px; padding:3px 10px; }
.tb-grid{ display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:14px; }
.tb-grid a{ display:flex; flex-direction:column; align-items:center; gap:10px; background:white; border-radius:18px; box-shadow:var(--schatten); padding:16px 10px 14px; text-align:center; text-decoration:none; color:var(--text); border-top:4px solid var(--f); transition:.2s; }
.tb-grid a:hover{ transform:translateY(-3px); }
.tb-grid img, .tb-grid .ersatz{ width:56px; height:56px; border-radius:14px; box-shadow:0 3px 10px rgba(0,0,0,.12); }
.tb-grid .ersatz{ display:flex; align-items:center; justify-content:center; background:var(--f); color:#fff; font-size:24px; }
.tb-grid b{ font-size:14px; font-weight:900; line-height:1.25; }
.tb-alle{ text-align:center; margin-top:16px; font-weight:800; }
.tb-alle a{ color:var(--meer); }
@media (max-width:520px){ .tb-grid{ grid-template-columns:repeat(2,1fr); gap:10px; } }
.fuss{ text-align:center; margin-top:28px; font-weight:800; }
.fuss a{ color:var(--meer); }
</style>
<link rel="stylesheet" href="marke/mewe.css">
<script src="marke/stimme.js"></script>
</head>
<body>
<div class="portal">
<?php if ($gast): ?>
    <div class="kopf"><div class="icon"><i class="fa-solid fa-tower-observation"></i></div>
        <h1>Willkommen<?= !empty($gast["name"]) ? ", " . h($gast["name"]) : "" ?>!</h1>
        <p>Leuchtturm · Gast-Zugang<?= !empty($gast["bis"]) ? " · gültig bis " . date("d.m.Y", strtotime($gast["bis"])) : "" ?></p></div>
    <div class="hinweis"><i class="fa-solid fa-circle-info"></i> Probier alles in Ruhe aus: Stunden ansehen, präsentieren, drucken, eigene Stunden anlegen, Jahresplan füllen. Was du speicherst, gehört nur zu deinem Zugang – du kannst nichts kaputt machen.</div>
    <?php
    // Tafelbilder werden einzeln angezeigt – genau die, die angekreuzt sind (nicht mehr als Sammel-Kacheln)
    $TB_SAMMEL = ["morgen", "einmaleins", "boot", "mathe", "wortarten", "gluecksrad", "taschenlampe", "wimmelbild", "brueche", "buchstabenkurs"];
    $tbListe = lt_gastTafelbilder($gast);
    usort($tbListe, fn($a, $b) => strcoll(LT_BAUSTEINE[$a][0], LT_BAUSTEINE[$b][0]));
    $sonst = array_filter(array_keys($INFO), fn($b) => !in_array($b, $TB_SAMMEL, true) && lt_gastDarf($gast, $b));
    ?>
    <?php if ($sonst): ?>
    <div class="grid">
    <?php foreach ($sonst as $b): [$url, $icon, $titel, $text] = $INFO[$b]; ?>
        <a href="<?= h($url) ?>"><i class="fa-solid <?= $icon ?>"></i><h2><?= h($titel) ?></h2><p><?= $text ?></p></a>
    <?php endforeach; ?>
    </div>
    <?php endif; ?>
    <?php if ($tbListe): ?>
    <h2 class="tb-ueber"><i class="fa-solid fa-chalkboard"></i> Deine Tafelbilder <span><?= count($tbListe) ?></span></h2>
    <div class="tb-grid">
    <?php foreach ($tbListe as $k): $x = LT_BAUSTEINE[$k]; $ic = "tafel/icons/" . $k . "-192.png"; ?>
        <a href="tafelbilder.php<?= h($x[2]) ?>" style="--f:<?= h($x[4] ?? "#2f4a1f") ?>">
            <?php if (is_file(__DIR__ . "/" . $ic)): ?><img src="<?= h($ic) ?>" alt="" loading="lazy"><?php else: ?><span class="ersatz"><i class="fa-solid fa-chalkboard"></i></span><?php endif; ?>
            <b><?= h($x[0]) ?></b></a>
    <?php endforeach; ?>
    </div>
    <div class="tb-alle"><a href="tafelbilder.php"><i class="fa-solid fa-table-cells-large"></i> Alle meine Tafelbilder in der Übersicht</a></div>
    <?php endif; ?>
    <div class="fuss"><a href="gast.php?abmelden=1"><i class="fa-solid fa-right-from-bracket"></i> Abmelden</a></div>
<?php else: ?>
    <div class="kopf"><div class="icon"><i class="fa-solid fa-tower-observation"></i></div><h1>Leuchtturm</h1><p>Gast-Zugang</p></div>
    <form class="karte" method="post" action="gast.php">
        <?php if ($meldung): ?><div class="meldung"><?= h($meldung) ?></div><?php endif; ?>
        <?php if (isset($_GET["abgelaufen"])): ?><div class="meldung">Dein Gast-Zugang ist abgelaufen oder wurde beendet.</div><?php endif; ?>
        <?php if (isset($_GET["tschuess"])): ?><div class="meldung ok">Du bist abgemeldet. Bis bald!</div><?php endif; ?>
        <label for="code">Zugangscode</label>
        <input id="code" name="code" autocomplete="off" autocapitalize="characters" placeholder="XXXX-XXXX" maxlength="12" required autofocus>
        <button type="submit"><i class="fa-solid fa-right-to-bracket"></i> Anmelden</button>
    </form>
<?php endif; ?>
</div>
</body>
</html>
