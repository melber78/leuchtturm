<?php $LT_GAST_BEREICH = "gutachten"; require __DIR__ . "/gast-zugang.php"; ?>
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

<title>Gutachten · Leuchtturm</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

<!-- Erzeugt echte .docx-Dateien im Browser, direkt aus den beiden Word-Vorlagen -->
<!-- Bibliotheken liegen lokal im Leuchtturm (vendor/), damit Word-Export auch bei blockierten CDNs funktioniert -->
<script src="vendor/docxtemplater.js"></script>
<script src="vendor/pizzip.min.js"></script>
<script src="vendor/FileSaver.min.js"></script>
<script src="vendor/pdf-lib.min.js"></script>
<script src="vendor/jszip.min.js"></script>
<script src="vendor/docx-preview.min.js"></script>
<script>
// Ersatz: falls eine lokale Datei fehlt, vom CDN nachladen
if (!window.docxtemplater) document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/docxtemplater/3.66.4/docxtemplater.js"><\/script>');
if (!window.PizZip) document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/pizzip/3.2.0/pizzip.min.js"><\/script>');
if (!window.saveAs) document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/1.3.8/FileSaver.js"><\/script>');
if (!window.PDFLib) document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js"><\/script>');
</script>

<style>
:root{
    --nacht:#2f4a1f; --meer:#557428; --gold:#d9a23f; --schaum:#f7f4ec;
    --karte:#ffffff; --text:#1f2d36; --schatten:0 6px 24px rgba(47,74,31,.1);
}
*{ box-sizing:border-box; }
body{ margin:0; background:var(--schaum); color:var(--text); font-family:"Nunito",sans-serif; line-height:1.5; }
.wrap{ width:min(900px,95%); margin:30px auto 70px; }
.zurueck{ display:inline-block; margin-bottom:18px; color:#7c8a94; font-weight:800; font-size:13px; text-decoration:none; }

header.kopf{ background:linear-gradient(135deg, var(--nacht), var(--meer)); border-radius:24px; color:white; padding:26px 32px; box-shadow:var(--schatten); margin-bottom:18px; }
header.kopf h1{ font-size:28px; font-weight:900; margin:0 0 4px; }
header.kopf p{ font-size:14px; opacity:.9; font-weight:700; margin:0; }

.hinweis{ background:#fff8e6; border:2px solid var(--gold); border-radius:16px; padding:10px 18px; font-size:13px; font-weight:700; color:#7a5d00; margin-bottom:20px; display:flex; gap:10px; align-items:center; }
.fehler{ background:#fdeaea; border:2px solid #d9534f; border-radius:16px; padding:12px 18px; font-size:13px; font-weight:700; color:#8a2b26; margin-bottom:20px; display:none; gap:10px; align-items:flex-start; }
.fehler.zeigen{ display:flex; }

.karte{ background:var(--karte); border-radius:20px; box-shadow:var(--schatten); padding:22px 24px; margin-bottom:18px; }
.karte h2{ font-size:16px; font-weight:900; margin:0 0 14px; color:var(--nacht); text-transform:uppercase; letter-spacing:.4px; }
.karte h3{ font-size:14px; font-weight:800; margin:18px 0 8px; color:#3a4a55; }

label{ display:block; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:.3px; color:#7c8a94; margin:12px 0 4px; }
input[type="text"], input[type="date"], input[type="number"], textarea, select{
    width:100%; border:2px solid #ececec; border-radius:12px; padding:9px 14px;
    font-family:"Nunito",sans-serif; font-size:14px; color:var(--text);
}
textarea{ min-height:90px; resize:vertical; font-weight:400; line-height:1.5; }

.zeile{ display:grid; gap:12px; }
.zeile.zwei{ grid-template-columns:1fr 1fr; }
.zeile.drei{ grid-template-columns:1fr 1fr 1fr; }
@media (max-width:700px){ .zeile.zwei, .zeile.drei{ grid-template-columns:1fr; } }

.checkliste{ display:grid; grid-template-columns:1fr 1fr; gap:6px 16px; margin:6px 0 10px; }
@media (max-width:600px){ .checkliste{ grid-template-columns:1fr; } }
.checkliste label{ display:flex; align-items:center; gap:8px; font-size:13px; font-weight:600; text-transform:none; color:var(--text); margin:0; }
.checkliste input[type="checkbox"]{ width:16px; height:16px; flex:none; }

.gruppe{ border:1px solid #eee; border-radius:12px; padding:12px 14px; margin-bottom:10px; }
.dk-kopf{ display:flex; flex-wrap:wrap; gap:6px 14px; background:#eef3e6; border-radius:10px; padding:8px 12px; margin-bottom:8px; }
.dk-tab{ width:100%; border-collapse:collapse; font-size:12.5px; }
.dk-tab th{ background:#eef3e6; text-align:left; padding:5px 8px; }
.dk-tab td{ padding:4px 8px; border-bottom:1px solid #eef0ea; vertical-align:top; }
.dk-auff{ background:#f6c9d6; border-radius:6px; padding:1px 7px; font-weight:700; white-space:nowrap; }
.dk-ok{ color:#56664a; font-size:11.5px; }
.dk-lern{ margin-top:10px; background:#f7f9f3; border-radius:10px; padding:8px 10px; }
.dk-tab tr.dk-ebene td{ font-weight:800; color:var(--meer); background:#f7f9f3; padding-top:8px; }
.lb-gruppe{ margin-bottom:10px; }
.lb-titel{ font-size:12px; font-weight:800; color:var(--nacht); margin-bottom:5px; } .lb-titel span{ font-weight:600; color:#9aa5ab; }
.lb-chips{ display:flex; flex-wrap:wrap; gap:6px; }
.lb-chips label{ margin:0; text-transform:none; cursor:pointer; }
.lb-chips input{ position:absolute; opacity:0; pointer-events:none; }
.lb-chips span{ display:inline-block; padding:6px 12px; border-radius:999px; border:1.5px solid #d6dfcb; background:#fff; font-size:12.5px; font-weight:700; color:#4a5a40; transition:all .15s; }
.lb-chips input:checked + span{ background:var(--meer); border-color:var(--meer); color:#fff; }
.lb-chips input:focus-visible + span{ outline:2px solid var(--gold); }
.lb-zahlen{ margin-top:4px; }
.ew-leiste{ background:#fff; border:2px solid #dfe6d4; border-radius:16px; padding:10px 14px; margin-bottom:20px; }
.ew-zeile{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
.ew-zeile select{ flex:1 1 220px; min-width:0; padding:8px 10px; font-size:14px; font-weight:700; }
.ew-btn{ border:none; border-radius:999px; padding:8px 14px; font-family:"Nunito",sans-serif; font-weight:800; font-size:13px; cursor:pointer; background:#eef3e6; color:var(--nacht); }
.ew-btn:hover{ background:var(--meer); color:#fff; } .ew-weg{ background:#f6ece9; color:#8a3b2a; } .ew-weg:hover{ background:#a3412f; color:#fff; }
.ew-info{ font-size:12px; color:#557428; font-weight:700; margin-top:6px; display:flex; flex-wrap:wrap; gap:4px 12px; } #ew-anzahl{ color:#9aa5ab; font-weight:600; }
.frage-box{ margin:8px 0; background:#fff8e6; border:2px solid var(--gold); border-radius:12px; padding:10px 12px; font-size:13px; font-weight:700; color:#5c4a1c; }
.frage-knoepfe{ display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
.erstellen-status{ margin-top:10px; font-size:13px; font-weight:700; color:#56664a; }
.erstellen-status.fehler-text{ color:#a3412f; } .erstellen-status.ok-text{ color:#557428; }
@font-face{ font-family:"Lato"; font-weight:400; src:url("vendor/fonts/Lato-Regular.ttf") format("truetype"); }
@font-face{ font-family:"Lato"; font-weight:700; src:url("vendor/fonts/Lato-Bold.ttf") format("truetype"); }
#druck-bereich{ display:none; }
@media print{
    @page{ size:A4; margin:14mm 20mm 16mm 22mm; }
    @page pdfseite{ margin:0; }
    body.druckt > *:not(#druck-bereich){ display:none !important; }
    body.druckt{ background:#fff !important; margin:0 !important; padding:0 !important; }
    body.druckt #druck-bereich{ display:block !important; }
    /* Seitenränder kommen vom Drucker (@page), damit auch Folgeseiten Rand haben */
    #druck-bereich section.docx{ box-shadow:none !important; margin:0 !important; padding:0 !important; width:auto !important; min-height:0 !important; height:auto !important; background:#fff !important; }
    #druck-bereich, #druck-bereich *{ hyphens:manual !important; -webkit-hyphens:manual !important; }
    #druck-bereich section.docx{ font-family:Lato, Calibri, Carlito, "Segoe UI", Arial, sans-serif; }
    #druck-bereich table{ max-width:100% !important; }
    /* Kopf-/Fußzeile gehören in der Druckansicht in den Seiteninhalt (sonst wird das Logo oben abgeschnitten) */
    #druck-bereich section.docx > header{ margin-top:0 !important; margin-bottom:8mm !important; }
    #druck-bereich section.docx > footer{ margin-bottom:0 !important; margin-top:8mm !important; }
    #druck-bereich img{ max-width:100%; }
    #druck-bereich .druck-teil{ break-after:page; page-break-after:always; }
    #druck-bereich .druck-teil:last-child{ break-after:auto; page-break-after:auto; }
    #druck-bereich .druck-pdfseite{ page:pdfseite; display:block; width:210mm; height:297mm; object-fit:contain; break-after:page; page-break-after:always; }
    #druck-bereich .druck-teil:last-child .druck-pdfseite:last-child{ break-after:auto; page-break-after:auto; }
}
.gruppe-titel{ font-weight:800; font-size:13px; color:var(--meer); margin-bottom:6px; }

.btn{ border:none; border-radius:999px; padding:13px 28px; margin-top:10px; font-family:"Nunito",sans-serif; font-weight:800; font-size:15px; cursor:pointer; color:white; background:var(--nacht); transition:.15s; }
.btn:hover{ background:var(--gold); color:var(--nacht); }
.btn:disabled{ background:#c7cdd2; cursor:wait; }
.btn-leiste{ text-align:center; margin:24px 0; }

.klein-hinweis{ font-size:11px; color:#9aa5ab; margin-top:4px; }
.afs-ergebnis-box{ background:#fff; border:2px solid #dfe6d4; border-radius:12px; padding:10px 12px; }
.afs-tab{ display:grid; grid-template-columns:1fr 1fr; gap:4px; margin-top:8px; }
.afs-tab > div{ display:flex; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:8px; font-size:12.5px; }
@media (max-width:600px){ .afs-tab{ grid-template-columns:1fr; } }
.afs-warnung{ margin-top:8px; background:#fff8e6; border:2px solid #f0dfb8; border-radius:10px; padding:8px 10px; font-size:13px; font-weight:700; color:#6b5427; }
select.afs-knapp{ outline:3px solid #e8b923; }
.bb-vorschau{ background:#fff; border:1px solid #dfe6d4; border-radius:10px; padding:16px 20px; margin-top:6px; box-shadow:0 2px 10px rgba(0,0,0,.05); }
.bb-kopf{ display:flex; justify-content:space-between; align-items:flex-end; gap:16px; border-bottom:2px solid #557428; padding-bottom:8px; }
.bb-kopf img{ height:56px; } .bb-kopf > div{ text-align:right; display:flex; flex-direction:column; font-size:11px; color:#4a5a40; line-height:1.35; }
.bb-kopf b{ font-size:15px; color:#2f4a1f; } .bb-fuss{ margin-top:40px; border-top:1px solid #b3c69a; padding-top:5px; text-align:center; font-size:10px; color:#7c8a72; }
</style>
<link rel="stylesheet" href="marke/mewe.css">
<script src="marke/stimme.js"></script>
</head>
<body>

<div class="wrap">

<a href="index.php" class="zurueck"><i class="fa-solid fa-arrow-left"></i> Zurück zum Leuchtturm</a>

<header class="kopf">
<h1><i class="fa-solid fa-file-signature"></i> Gutachten-Generator</h1>
<p>Pädagogisches Gutachten – Förderdiagnostik</p>
</header>

<div class="ew-leiste">
    <div class="ew-zeile">
        <i class="fa-solid fa-folder-open" style="color:var(--meer);"></i>
        <select id="ew-auswahl" onchange="ewWechseln(this.value)" aria-label="Begonnene Gutachten"></select>
        <button type="button" class="ew-btn" onclick="ewNeu()"><i class="fa-solid fa-plus"></i> Neues Gutachten</button>
        <button type="button" class="ew-btn ew-weg" onclick="ewLoeschen()"><i class="fa-solid fa-trash-can"></i> Entwurf löschen</button>
    </div>
    <div class="ew-info"><span id="ew-status"></span> <span id="ew-anzahl"></span></div>
    <div class="klein-hinweis" style="margin-top:4px;"><i class="fa-solid fa-lock"></i> Wird automatisch gespeichert – nur in diesem Browser auf diesem Gerät, nichts geht an den Server. Hochgeladene PDFs nach dem Öffnen bitte neu auswählen. Fertige Gutachten am besten löschen.</div>
</div>

<div class="hinweis" id="anamnese-hinweis" style="display:none; background:#e8f3ea; border-color:#4a9a5b; color:#1f5a2c;">
    <i class="fa-solid fa-clipboard-user"></i>
    <span>Aus dem Anamnesebogen übernommen: Name, Geburtsdatum und Anlass. Bitte prüfen und bei Bedarf anpassen.</span>
</div>
<div class="fehler" id="fehler-box">
<i class="fa-solid fa-triangle-exclamation"></i>
<span id="fehler-text"></span>
</div>

<!-- Kopfdaten -->
<div class="karte">
    <h2><i class="fa-solid fa-child"></i> Kopfdaten</h2>
    <div class="zeile drei">
        <div>
            <label>Name des Kindes</label>
            <input type="text" id="kind-name" placeholder="Vorname Nachname">
        </div>
        <div>
            <label>Geburtsdatum</label>
            <input type="date" id="kind-geburtsdatum">
        </div>
        <div>
            <label>Datum der Testung</label>
            <input type="date" id="test-datum">
        </div>
    </div>
    <div class="zeile drei" style="margin-top:6px;">
        <div>
            <label>Klassenstufe</label>
            <select id="kind-klasse" onchange="afsEinordnungZeigen(); if (window.DK_LETZTE) diktatAnalysieren();"><option value="">– bitte wählen –</option><option value="1">Klasse 1</option><option value="2">Klasse 2</option><option value="3">Klasse 3</option><option value="4">Klasse 4</option><option value="5">Klasse 5</option><option value="6">Klasse 6</option><option value="7">Klasse 7</option><option value="8">Klasse 8</option><option value="9">Klasse 9</option></select>
        </div>
    </div>
</div>

<!-- Anlass -->
<div class="karte">
    <h2><i class="fa-solid fa-circle-question"></i> Anlass der Überprüfung</h2>
    <textarea id="anlass" placeholder="Aufgrund vermuteter Auffälligkeiten im Bereich ... erfolgte eine Überprüfung hinsichtlich einer möglichen Legasthenie bzw. Lese-Rechtschreibproblematik.">Aufgrund vermuteter Auffälligkeiten im Bereich Lesen und Schreiben erfolgte eine Überprüfung hinsichtlich einer möglichen Legasthenie bzw. Lese-Rechtschreibproblematik.</textarea>
    <div class="klein-hinweis">Die rechtliche Einordnung ("keine medizinische Diagnostik" usw.) wird automatisch ergänzt.</div>
</div>

<!-- Testergebnis -->
<div class="karte">
    <h2><i class="fa-solid fa-clipboard-list"></i> Testergebnis</h2>

    <div class="gruppe" style="background:#f8fafb;">
        <div class="gruppe-titel"><i class="fa-solid fa-file-import"></i> AFS-Auswertung einlesen (PDF)</div>
        <p class="klein-hinweis" style="margin:0 0 8px;">Lade die AFS-Test-Auswertung hoch: Die Balken werden ausgelesen, die Einstufung wird unten vorausgewählt und Name, Geburts- und Testdatum werden eingetragen (falls leer). Die PDF bleibt auf deinem Gerät und wird gleichzeitig als Beilage übernommen.</p>
        <input type="file" accept="application/pdf" onchange="afsAuswertungEinlesen(this)">
        <div id="afs-einlesen-ergebnis" style="margin:8px 0 14px;"></div>
        <div class="gruppe-titel"><i class="fa-solid fa-wand-magic-sparkles"></i> Baukasten: AFS-Ergebnistext generieren</div>
        <p class="klein-hinweis" style="margin:0 0 10px;">Stufe jeden der acht Wahrnehmungsbereiche genau wie auf deinem AFS-Auswertungsbogen ein (Training erforderlich / ratsam / nicht erforderlich). Diese Einstufung steuert automatisch sowohl den Testergebnis-Text hier als auch die Liste unter "Pädagogischer Förderbedarf".</p>
        <div id="afs-baukasten-felder"></div>
        <button class="btn" style="padding:9px 18px; font-size:13px;" onclick="afsTextGenerieren()" type="button"><i class="fa-solid fa-pen"></i> Testergebnis-Text einfügen</button>
    </div>

    <label>AFS-Testergebnis (Funktionsebene)</label>
    <textarea id="afs-ergebnis" placeholder="Die Überprüfung mittels AFS-Test erbrachte im ... Wahrnehmungsbereich einen auffälligen Befund ... Als besonders defizitär erwies sich hierbei ..."></textarea>

    <div class="gruppe" style="background:#f8fafb;">
        <div class="gruppe-titel"><i class="fa-solid fa-scale-balanced"></i> Baukasten: Symptomtest differenzieren</div>
        <p class="klein-hinweis" style="margin:0 0 8px;">Lesen und Schreiben getrennt einstufen – der Text beschreibt dann das Leistungsbild passend zur Klassenstufe.</p>
        <div id="sb-felder"></div>
        <button class="btn" style="padding:9px 18px; font-size:13px;" type="button" onclick="symptomTextEinfuegen()"><i class="fa-solid fa-pen"></i> Symptomtext einfügen</button>
        <button class="btn" style="padding:9px 18px; font-size:13px; background:#8a968f;" type="button" onclick="symptomBausteineLeeren()"><i class="fa-solid fa-eraser"></i> Auswahl leeren</button>
        <div id="sb-status" class="klein-hinweis" style="margin-top:6px; font-weight:700;"></div>
    </div>

    <label>Symptomtest Lesen/Schreiben</label>
    <textarea id="symptomtest-ergebnis" placeholder="Auch der Symptomtest Lesen/Schreiben liegt ... Der Befund bestätigt die auf Funktionsebene festgestellte Auffälligkeit auch auf symptomatischer Ebene ..."></textarea>

    <div class="gruppe" style="background:#f8fafb;">
        <div class="gruppe-titel"><i class="fa-solid fa-book-open-reader"></i> Baukasten: Leseanalyse</div>
        <p class="klein-hinweis" style="margin:0 0 8px;">Anklicken, was du beim Vorlesen beobachtet hast – der Text wird passend zur Klassenstufe formuliert. Nochmal tippen hebt die Auswahl wieder auf.</p>
        <div id="lb-felder"></div>
        <div class="zeile drei lb-zahlen">
            <div><label>Wörter im Text (optional)</label><input type="number" id="lb-woerter" min="0" inputmode="numeric" placeholder="z. B. 85"></div>
            <div><label>Lesezeit in Sekunden (optional)</label><input type="number" id="lb-zeit" min="0" inputmode="numeric" placeholder="z. B. 120"></div>
            <div><label>Lesefehler (optional)</label><input type="number" id="lb-fehler" min="0" inputmode="numeric" placeholder="z. B. 9"></div>
        </div>
        <label>Beispiele für Verlesungen (optional)</label>
        <input type="text" id="lb-beispiele" placeholder="z. B. Hund → Hand, dort → doch">
        <button class="btn" style="padding:9px 18px; font-size:13px;" type="button" onclick="leseTextEinfuegen()"><i class="fa-solid fa-pen"></i> Lesetext einfügen</button>
        <button class="btn" style="padding:9px 18px; font-size:13px; background:#8a968f;" type="button" onclick="leseBausteineLeeren()"><i class="fa-solid fa-eraser"></i> Auswahl leeren</button>
        <div id="lb-status" class="klein-hinweis" style="margin-top:6px; font-weight:700;"></div>
    </div>

    <label>Lesetest – Beobachtung</label>
    <textarea id="lesetest" placeholder="Im Lesetest liest [Name] ... Verlesungen treten ... auf, die Leseleistung liegt ... Das Textverständnis ist ..."></textarea>

    <div class="gruppe" style="background:#f8fafb;">
        <div class="gruppe-titel"><i class="fa-solid fa-wand-magic-sparkles"></i> Diktatanalyse-Tool: Fehler automatisch erkennen</div>
        <p class="klein-hinweis" style="margin:0 0 10px;">Zieltext und das, was das Kind geschrieben hat, eintragen. Das Tool erkennt typische Fehlermuster und schlägt einzelne Beispielzeilen vor (Format "Ziel / Kind") — diese fügst du unten mit "- " am Zeilenanfang ein, damit sie im Word-Dokument als Aufzählung erscheinen.</p>
        <div class="zeile zwei">
            <div>
                <label>Zieltext (korrekt)</label>
                <textarea id="diktat-ziel" style="min-height:80px;" placeholder="Draußen kommt bald ein Bild von ihr an."></textarea>
            </div>
            <div>
                <label>Text des Kindes</label>
                <textarea id="diktat-kind" style="min-height:80px;" placeholder="Trausen gamt balt ein Pilt fon ihr an."></textarea>
            </div>
        </div>
        <button class="btn" style="padding:9px 18px; font-size:13px;" onclick="diktatAnalysieren()"><i class="fa-solid fa-magnifying-glass"></i> Analysieren</button>
        <button class="btn" style="padding:9px 18px; font-size:13px; background:var(--meer);" onclick="foerderplanOeffnen()"><i class="fa-solid fa-compass"></i> Förderplan im Generator öffnen</button>
        <div id="diktat-vorschau" style="margin-top:12px; font-size:13px;"></div>
    </div>

    <label>Diktatanalyse</label>
    <textarea id="diktatanalyse" placeholder="Die Diktatanalyse bestätigt den Befund auf orthografischer Ebene: Der Fehlerschwerpunkt liegt ... (z. B. ...). Ergänzend zeigen sich ...">Die Diktatanalyse bestätigt den Befund auf orthografischer Ebene.</textarea>
    <div class="klein-hinweis">Zeilen, die mit "- " beginnen, erscheinen im Word-Dokument als Aufzählungspunkt.</div>

    <label>Einordnung des Befundes</label>
    <textarea id="gesamtschau" placeholder="In der Gesamtschau der Befunde aus Funktionstest, Symptomtest, Leseverhalten und Diktatanalyse ergibt sich im Rahmen der pädagogischen Förderdiagnostik nach dem AFS-Modell das Bild einer ... mit Schwerpunkt im ... [Name] befindet sich entsprechend der pädagogischen Einordnung derzeit in der ... Phase der Legasthenie und benötigt eine gezielte, individuelle Förderung im ...-Bereich."></textarea>
</div>

<!-- Förderbedarf -->
<div class="karte">
    <h2><i class="fa-solid fa-hands-holding-child"></i> Pädagogischer Förderbedarf</h2>

    <h3>1. Aufmerksamkeit</h3>
    <textarea id="foerder-aufmerksamkeit" placeholder="Es zeigt sich eine punktuelle, wiederkehrende Verminderung der Aufmerksamkeitsstabilität im mittleren Verlauf einzelner Testabschnitte. Empfohlen werden regelmäßige Übungen zur Aufmerksamkeitslenkung, Aufmerksamkeitsfokussierung und -stabilisierung, insbesondere im Zusammenhang mit dem Lesen und Schreiben."></textarea>

    <h3>2. Funktionelle Sinneswahrnehmungen (Grundlagenbereich)</h3>
    <textarea id="funktionen-intro" style="min-height:60px;">Zur Sicherstellung einer ganzheitlichen Förderung werden die relevanten funktionellen Wahrnehmungsbereiche in das Training einbezogen. Die Schwerpunktsetzung erfolgt entsprechend der im AFS-Test festgestellten Auffälligkeiten.</textarea>

    <div class="klein-hinweis" style="margin-bottom:10px;">Die Liste der betroffenen Bereiche ergibt sich automatisch aus deiner Einstufung im Baukasten weiter oben (Testergebnis-Abschnitt). Ein Bereich mit "nicht erforderlich" wird hier weggelassen; eine ganze Gruppe ohne betroffenen Bereich wird komplett ausgeblendet (auch die Überschrift).</div>

    <label>Abschlusssatz zu diesem Abschnitt</label>
    <textarea id="funktionen-outro" style="min-height:60px;">Die Förderung dieser Funktionen dient der Optimierung der Aufnahme, Verarbeitung und Speicherung visueller und auditiver Reize sowie der räumlichen Orientierung.</textarea>
    <div class="klein-hinweis">Der Satz zum Schwerpunkt bzw. zur vollumfänglichen Förderung wird automatisch ergänzt.</div>

    <h3>3. Symptombereich Lesen/Schreiben</h3>
    <div class="checkliste">
        <label><input type="checkbox" class="sy-check" value="Buchstabenkenntnis und sichere Lautzuordnung" checked> Buchstabenkenntnis und sichere Lautzuordnung</label>
        <label><input type="checkbox" class="sy-check" value="Wortdurchgliederung und Wortbilderarbeitung" checked> Wortdurchgliederung und Wortbilderarbeitung</label>
        <label><input type="checkbox" class="sy-check" value="Erkennen und Einhalten von Wortgrenzen" checked> Erkennen und Einhalten von Wortgrenzen</label>
        <label><input type="checkbox" class="sy-check" value="Satzdurchgliederung" checked> Satzdurchgliederung</label>
        <label><input type="checkbox" class="sy-check" value="Lesefertigkeit und sinnerfassendes Lesen" checked> Lesefertigkeit und sinnerfassendes Lesen</label>
        <label><input type="checkbox" class="sy-check" value="Leseflüssigkeit" checked> Leseflüssigkeit</label>
        <label><input type="checkbox" class="sy-check" value="Betonung und Lesetempo" checked> Betonung und Lesetempo</label>
        <label><input type="checkbox" class="sy-check" value="Groß- und Kleinschreibung" checked> Groß- und Kleinschreibung</label>
        <label><input type="checkbox" class="sy-check" value="Unterscheidung harter und weicher Konsonanten" checked> Unterscheidung harter und weicher Konsonanten</label>
        <label><input type="checkbox" class="sy-check" value="Auslautverhärtung" checked> Auslautverhärtung</label>
        <label><input type="checkbox" class="sy-check" value="Dehnung und Schärfung" checked> Dehnung und Schärfung</label>
        <label><input type="checkbox" class="sy-check" value="Festigung und Automatisierung geläufiger Wortbilder" checked> Festigung und Automatisierung geläufiger Wortbilder</label>
    </div>
    <label>Abschlusssatz zu diesem Abschnitt</label>
    <textarea id="symptom-outro" style="min-height:60px;">Das Symptomtraining ist parallel zum Funktionstraining vorzusehen. Es zielt auf den Aufbau tragfähiger Strategien, die Automatisierung von Teilfertigkeiten sowie eine zunehmende Sicherheit im Schriftsprachgebrauch ab.</textarea>
</div>

<!-- Empfehlung & Prognose -->
<div class="karte">
    <h2><i class="fa-solid fa-lightbulb"></i> Pädagogische Empfehlung</h2>
    <textarea id="empfehlung" style="min-height:220px;">Empfohlen wird ein kontinuierliches, individuell abgestimmtes und längerfristig angelegtes Fördertraining, das folgende Aspekte berücksichtigt:
- ganzheitlicher Einbezug der relevanten Wahrnehmungsfunktionen,
- gezielte Schwerpunktsetzung auf die festgestellte Schwäche,
- Übungen zur Aufmerksamkeitsfokussierung und -stabilisierung beim Lesen und Schreiben,
- systematische Begleitung des Schreibens, insbesondere im Hinblick auf die Unterscheidung harter und weicher Konsonanten und die sichere Erkennung von Wortgrenzen,
- gezielter Erhalt und Ausbau der bereits vorhandenen Lesefähigkeit hinsichtlich Leseflüssigkeit, Betonung und Lesetempo,
- Aufbau und Festigung orthografischer Strategien,
- regelmäßige Wiederholungs- und Festigungsphasen zur nachhaltigen Sicherung des Lernfortschritts,
- Vermittlung geeigneter Problemlösungsstrategien für den individuellen Umgang mit den bestehenden Schwierigkeiten,
- Erhalt und Förderung der Lernfreude sowie des Interesses am Lesen und Schreiben.</textarea>
    <div class="klein-hinweis">Der Schlusssatz mit dem Namen des Kindes wird automatisch ergänzt.</div>

    <h2 style="margin-top:20px;"><i class="fa-solid fa-school-flag"></i> Empfehlung hinsichtlich schulischer Unterstützung und Nachteilsausgleich</h2>
    <textarea id="schulische-unterstuetzung" style="min-height:120px;">Auf Grundlage der vorliegenden pädagogischen Förderdiagnostik zeigt sich bei [Name] ein nachvollziehbarer und dokumentierter Förderbedarf insbesondere im ...-Bereich sowie im Bereich der zugrunde liegenden ... Wahrnehmungsleistung.
Aus pädagogischer Sicht wird daher empfohlen, im schulischen Kontext zu prüfen, welche individuellen Unterstützungsmaßnahmen und gegebenenfalls Formen des Nachteilsausgleichs aufgrund des festgestellten Förderbedarfs erforderlich und angemessen sind.
Die konkrete Entscheidung über Art und Umfang schulischer Unterstützungsmaßnahmen bzw. eines Nachteilsausgleichs obliegt der zuständigen Schule und dem hierfür zuständigen schulischen Gremium.
Die vorliegende Förderdiagnostik kann hierfür als pädagogische Grundlage und fachliche Dokumentation des individuellen Förderbedarfs herangezogen werden.</textarea>

    <h2 style="margin-top:20px;"><i class="fa-solid fa-chart-line"></i> Prognose</h2>
    <textarea id="prognose" style="min-height:140px;">Bei konsequenter, längerfristiger und individuell abgestimmter Förderung ist von einer deutlichen Stabilisierung der Wahrnehmungsleistung und der Aufmerksamkeit im Schriftsprachkontext sowie von einer signifikanten Reduktion des Fehleraufkommens beim Schreiben auszugehen.
In der Folge sind positive Auswirkungen auf die Rechtschreibleistung, die schriftsprachliche Sicherheit, die schulischen Leistungen sowie das Lern- und Arbeitsverhalten insgesamt zu erwarten.
Die Entwicklung sollte im Rahmen der weiteren Förderung regelmäßig beobachtet und dokumentiert werden, um die Fördermaßnahmen entsprechend dem individuellen Lernfortschritt anzupassen.</textarea>
</div>

<!-- Erläuterungen zum Förderaufbau -->
<div class="karte">
    <h2><i class="fa-solid fa-diagram-project"></i> Erläuterungen zum Förderaufbau</h2>
    <p class="klein-hinweis" style="margin-top:-8px; margin-bottom:12px;">Wird als zweite Word-Datei mit erstellt (Beilage). Die Einleitung mit dem Namen des Kindes wird automatisch ergänzt — hier trägst du nur den übrigen, meist gleichbleibenden Text ein.</p>
    <textarea id="foerderaufbau-text" style="min-height:420px;">## Grundprinzip: Funktion vor Symptom
Die Förderung folgt dem Grundsatz, dass ein sicherer Schriftspracherwerb auf intakten funktionellen Wahrnehmungsleistungen aufbaut. Bevor auf der Symptomebene – also direkt am Lesen und Schreiben – gearbeitet wird, werden daher gezielt jene Wahrnehmungsfunktionen trainiert und gefestigt, die im Testverfahren auffällig waren. Funktions- und Symptomtraining werden im weiteren Verlauf parallel fortgeführt, sodass die gefestigten Grundfunktionen unmittelbar auf das Lesen und Schreiben übertragen werden können.

## Aufbau in Bausteinen
Das Training gliedert sich in aufeinander abgestimmte Bausteine, die inhaltlich aufeinander aufbauen und sich in ihrem Schwierigkeitsgrad an den jeweiligen Lernfortschritt anpassen:
- Baustein 1 – Funktionstraining (Schwerpunktbereiche): gezielte Übungen zu den betroffenen Wahrnehmungsbereichen, ergänzt durch begleitende Übungen zu den übrigen Wahrnehmungsbereichen.
- Baustein 2 – Aufmerksamkeit: kurze, wiederkehrende Übungssequenzen zur Aufmerksamkeitslenkung, insbesondere zu Beginn einer Arbeitsphase, um eine stabile Ausgangslage für das anschließende Üben zu schaffen.
- Baustein 3 – Symptomtraining Lesen: systematischer Aufbau der Lesefertigkeit über Laut-, Silben- und Worterkennung hin zu flüssigem, sinnerfassendem Lesen; besonderer Fokus auf Leseflüssigkeit, Betonung und Lesetempo.
- Baustein 4 – Symptomtraining Schreiben: Arbeit an Wort- und Satzdurchgliederung, sicherer Erkennung von Wortgrenzen, Groß- und Kleinschreibung sowie den orthografischen Regelbereichen (harte/weiche Konsonanten, Dehnung und Schärfung).
- Baustein 5 – Strategieaufbau und Automatisierung: Übertragung der erarbeiteten Strategien in freies Lesen und Schreiben, mit dem Ziel einer zunehmenden Automatisierung und Sicherheit im Schriftsprachgebrauch.

## Methodische Prinzipien
- Kleinschrittigkeit: Neue Inhalte werden in kleinen, gut bewältigbaren Schritten eingeführt.
- Individuelle Anpassung: Tempo und Schwierigkeitsgrad orientieren sich am jeweiligen Lernfortschritt.
- Wiederholung und Festigung: Regelmäßige Wiederholungsphasen sichern den nachhaltigen Lerntransfer.
- Positive Verstärkung: Erfolgserlebnisse werden gezielt eingebaut, um Motivation und Lernfreude zu erhalten.
- Mehrkanaliges Lernen: Optische, akustische und motorische Reize werden kombiniert eingesetzt, um die Verankerung des Lernstoffs zu unterstützen.

## Rahmenbedingungen
Die Förderung findet regelmäßig, idealerweise ein- bis zweimal wöchentlich in Einzelsitzungen von etwa 45–60 Minuten statt. Der Trainingsverlauf wird fortlaufend dokumentiert und in angemessenen Abständen überprüft, um die Bausteine bei Bedarf anzupassen. Eine begleitende Unterstützung im schulischen und häuslichen Umfeld – etwa durch kurze, regelmäßige Übungseinheiten – wirkt sich erfahrungsgemäß positiv auf den Lernfortschritt aus.

## Zusammenarbeit mit Elternhaus und Schule
Ein enger Austausch zwischen Fördertraining, Elternhaus und Schule ist Teil des Förderkonzepts. Beobachtungen aus dem schulischen Alltag fließen in die Anpassung der Bausteine ein, während Rückmeldungen aus dem Training den Beteiligten helfen, den Lernstand realistisch einzuschätzen und im Alltag gezielt zu unterstützen.</textarea>
    <div class="klein-hinweis">Zeilen mit "## " werden zu Überschriften, Zeilen mit "- " zu Aufzählungspunkten, alles andere zu normalem Fließtext.</div>
</div>

<!-- Diktat-Auswertungsbogen -->
<div class="karte">
    <h2><i class="fa-solid fa-table-list"></i> Auswertungsbogen Diktattext</h2>
    <p class="klein-hinweis" style="margin-top:-8px; margin-bottom:12px;">Wird als dritte Word-Datei mit erstellt (Beilage). Zieltext und Kindtext eingeben und analysieren lassen — Anzahl und Beispielwörter je Bereich kannst du danach noch von Hand korrigieren, bevor du die Dateien erstellst.</p>

    <div class="zeile drei">
        <div>
            <label>Klassenstufe / Text</label>
            <input type="text" id="diktatbogen-klassenstufe" placeholder="z. B. 2. Klasse / Satzdiktat">
        </div>
        <div>
            <label>Datum</label>
            <input type="date" id="diktatbogen-datum">
        </div>
        <div></div>
    </div>

    <div class="zeile zwei">
        <div>
            <label>Zieltext (korrekt)</label>
            <textarea id="diktatbogen-ziel" style="min-height:100px;" placeholder="Der Hund holt ihn, sagte der Mann."></textarea>
        </div>
        <div>
            <label>Text des Kindes</label>
            <textarea id="diktatbogen-kind" style="min-height:100px;" placeholder="bed HuNb bim, sagte beaN Ndol."></textarea>
        </div>
    </div>
    <button class="btn" style="padding:9px 18px; font-size:13px;" onclick="diktatbogenAnalysieren()"><i class="fa-solid fa-magnifying-glass"></i> Analysieren</button>

    <h3>Symptomanalyse nach Wahrnehmungsbereichen</h3>
    <div id="diktatbogen-tabelle"></div>
    <div class="klein-hinweis">"Intermodalität" (Diskrepanz zwischen Gehörtem/Gesprochenem und Geschriebenem) sowie die Einordnung "Wahrnehmungsfehler vs. Rechtschreibfehler" lassen sich aus Zieltext/Kindtext allein nicht zuverlässig automatisch bestimmen — bitte bei Bedarf von Hand ergänzen (auch direkt im erzeugten Word-Dokument).</div>

    <div class="zeile zwei" style="margin-top:14px;">
        <div>
            <label>Gesamtzahl Fehler</label>
            <input type="text" id="diktatbogen-gesamt">
        </div>
        <div>
            <label>Auffälligster Bereich</label>
            <input type="text" id="diktatbogen-auffaelligster">
        </div>
    </div>
</div>

<!-- Förderplan im Arbeitsblatt-Generator -->
<div class="karte">
    <h2><i class="fa-solid fa-compass"></i> Förderplan &amp; Arbeitsblätter</h2>
    <p class="klein-hinweis" style="margin-top:-8px; margin-bottom:6px;">Öffnet den LRS-Generator in einem neuen Tab: Aus der AFS-Einstufung (Baukasten oben) und den Fehlerwörtern beider Diktat-Tools werden Funktionsbereiche und Rechtschreib-Schwerpunkte vorgeschlagen – mit einem Klick entsteht dort das passende Förderpaket.</p>
    <p class="klein-hinweis" style="margin:0 0 4px;"><i class="fa-solid fa-lock"></i> Übergeben werden nur die Einstufungen und die Fehlerwörter – kein Name, kein Geburtsdatum. Die Daten stehen nur im Anker der Adresse des neuen Tabs, werden nicht an den Server geschickt und nicht gespeichert.</p>
    <button class="btn" onclick="foerderplanOeffnen()"><i class="fa-solid fa-compass"></i> Förderplan im Generator öffnen</button>
</div>

<!-- Beilagen & Unterschrift -->
<div class="karte">
    <h2><i class="fa-solid fa-paperclip"></i> Beilagen</h2>
    <div id="beilagen-liste">
        <div class="checkliste" style="grid-template-columns:1fr;">
            <label><input type="checkbox" class="beilage-check" checked> Grafische Darstellung des Testergebnisses (AFS-Test)</label>
            <label><input type="checkbox" class="beilage-check" checked> Auswertungsbogen Diktattext</label>
            <label><input type="checkbox" class="beilage-check" checked> Erläuterungen zum Förderaufbau</label>
        </div>
    </div>

    <label>AFS-Auswertungsbogen hochladen (PDF)</label>
    <input type="file" id="afs-pdf-upload" accept="application/pdf">
    <div class="klein-hinweis">Dein Foto oben links wird beim Erstellen automatisch aus der PDF entfernt; die bereinigte Datei wird zusammen mit den Word-Dateien heruntergeladen. Ohne Upload wird einfach keine PDF mit erzeugt.</div>

    <h2 style="margin-top:20px;"><i class="fa-solid fa-envelope-open-text"></i> Briefbogen</h2>
    <div class="checkliste" style="grid-template-columns:1fr;">
        <label><input type="radio" name="briefbogen" value="schule" checked onchange="bbSpeichern()"> Schule – Briefkopf der Christophorusschule (wie bisher)</label>
        <label><input type="radio" name="briefbogen" value="eigen" onchange="bbSpeichern()"> Eigener Briefbogen – für Kinder, die nicht an meiner Schule sind</label>
    </div>
    <div id="bb-eigen" style="display:none;">
        <div class="zeile zwei">
            <div><label>Name</label><input type="text" id="bb-name" value="Melanie Bernshausen" oninput="bbSpeichern()"></div>
            <div><label>Adresse</label><input type="text" id="bb-adresse" value="Hohenmölsener Straße 20 · 06686 Lützen" oninput="bbSpeichern()"></div>
        </div>
        <div class="zeile zwei">
            <div><label>Titel</label><input type="text" id="bb-titel" value="Diplomierte Legasthenietrainerin (EÖDL)" oninput="bbSpeichern()"></div>
            <div><label>2. Titel (optional)</label><input type="text" id="bb-titel2" value="Diplomierte Mediendidaktikerin (EÖDL)" oninput="bbSpeichern()"></div>
        </div>
        <div class="zeile zwei">
            <div><label>Telefon / E-Mail (optional)</label><input type="text" id="bb-kontakt" placeholder="z. B. Tel. 0123 456789 · mail@beispiel.de" oninput="bbSpeichern()"></div>
            <div><label style="display:flex; gap:8px; align-items:center; margin-top:28px; text-transform:none;"><input type="checkbox" id="bb-logo" checked onchange="bbSpeichern()" style="width:auto;"> MeWe-Logo im Kopf</label></div>
        </div>
        <div class="klein-hinweis">Vorschau (Kopf- und Fußzeile in allen drei Word-Dateien). Deine Angaben werden nur auf diesem Gerät gemerkt.</div>
        <div id="bb-vorschau" class="bb-vorschau"></div>
    </div>

    <h2 style="margin-top:20px;"><i class="fa-solid fa-signature"></i> Unterschrift</h2>
    <div class="zeile zwei">
        <div>
            <label>Name</label>
            <input type="text" id="unterschrift-name" value="Melanie Bernshausen">
        </div>
        <div>
            <label>Titel</label>
            <input type="text" id="unterschrift-titel" value="Diplomierte Legasthenietrainerin (EÖDL)">
        </div>
    </div>
</div>

<div class="btn-leiste">
    <button class="btn" id="drucken-btn" type="button" onclick="erstelleGutachten('druck')" style="margin-bottom:10px;"><i class="fa-solid fa-print"></i> Alles drucken / als eine PDF speichern</button>
    <button class="btn" id="erstellen-btn" onclick="erstelleGutachten()"><i class="fa-solid fa-file-word"></i> Word-Dateien erstellen &amp; herunterladen (Gutachten + Förderaufbau + Diktat-Auswertungsbogen + AFS-PDF)</button>
    <div id="erstellen-status" class="erstellen-status"></div>
</div>

</div>

<script>

// ---------------------------
// Hilfsfunktionen
// ---------------------------

function formatiertesDatum(isoDatum){
    if (!isoDatum) return "______________";
    const [jahr, monat, tag] = isoDatum.split("-");
    return `${tag}.${monat}.${jahr}`;
}

// Zerlegt ein Textarea in eine Liste von Absätzen für die Word-Vorlage.
function zeilen(text){
    return (text || "")
        .split("\n")
        .map(z => z.trim())
        .filter(z => z.length > 0)
        .map(z => ({ text: z.replace(/\[Name( des Kindes)?\]/g, vorname()) }));
}
// Vorname aus den Kopfdaten (für Texte), sonst Platzhalter
function vorname(){ const el = document.getElementById("kind-name"); return (el && el.value.trim().split(/\s+/)[0]) || "[Name]"; }

function fehlerAnzeigen(nachricht){
    const box = document.getElementById("fehler-box");
    document.getElementById("fehler-text").textContent = nachricht;
    box.classList.add("zeigen");
    // zusätzlich direkt unter dem Erstellen-Button, damit man es dort sieht
    const st = document.getElementById("erstellen-status");
    if (st){ st.className = "erstellen-status fehler-text"; st.textContent = nachricht; }
}

function fehlerVerbergen(){
    document.getElementById("fehler-box").classList.remove("zeigen");
}

// Rückfrage direkt auf der Seite (statt Browser-Dialog – der wird in App-Fenstern oft gar nicht angezeigt)
function frage(nach, text, optionen){
    return new Promise(fertig => {
        const ziel = typeof nach === "string" ? document.getElementById(nach) : nach;
        document.querySelectorAll(".frage-box").forEach(x => x.remove());
        const box = document.createElement("div"); box.className = "frage-box";
        box.innerHTML = `<div>${text}</div><div class="frage-knoepfe">${optionen.map((o, i) => `<button type="button" class="ew-btn${o.gefahr ? " ew-weg" : ""}" data-i="${i}">${o.l}</button>`).join("")}</div>`;
        box.addEventListener("click", ev => { const b = ev.target.closest("button"); if (!b) return; box.remove(); fertig(optionen[+b.dataset.i].w); });
        ziel.insertAdjacentElement("afterend", box);
        box.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}
const ERSETZEN_FRAGE = [{ l: "Ersetzen", w: "ersetzen" }, { l: "Unten anhängen", w: "anhaengen" }, { l: "Abbrechen", w: "nichts" }];
// Text in ein Feld schreiben; beim Anhängen ans Ende scrollen, damit man ihn sieht
function textSetzen(feld, alt, neu, art){
    feld.value = art === "anhaengen" ? alt + "\n\n" + neu : neu;
    feld.dispatchEvent(new Event("input", { bubbles: true }));
    feld.scrollTop = art === "anhaengen" ? feld.scrollHeight : 0;
}

// Lädt eine Datei (Word-Vorlage) als Binärdaten, relativ zu dieser Seite.
async function ladeVorlage(dateiname){
    let antwort;
    try {
        antwort = await fetch(dateiname, { cache: "no-store" });
    } catch (netzwerkFehler) {
        throw new Error(`Vorlage "${dateiname}" konnte nicht geladen werden (Netzwerkfehler). Liegt die Datei im gleichen Ordner wie gutachten.php?`);
    }
    if (!antwort.ok) {
        throw new Error(`Vorlage "${dateiname}" konnte nicht geladen werden (HTTP ${antwort.status}). Liegt die Datei im gleichen Ordner wie gutachten.php?`);
    }
    return await antwort.arrayBuffer();
}

// ---------------------------
// Baukasten: AFS-Testergebnistext (8 Funktionsbereiche, 3 Stufen wie auf dem AFS-Auswertungsbogen)
// ---------------------------

// Reihenfolge und Gruppierung wie auf dem AFS-Auswertungsbogen (Optisch / Akustisch / Raum)
const AFS_BEREICHE = [
    { id: "optdiff", gruppe: "optisch", label: "Optische Differenzierung" },
    { id: "optged",  gruppe: "optisch", label: "Optisches Gedächtnis" },
    { id: "optser",  gruppe: "optisch", label: "Optische Serialität" },
    { id: "akdiff",  gruppe: "akustisch", label: "Akustische Differenzierung" },
    { id: "akged",   gruppe: "akustisch", label: "Akustisches Gedächtnis" },
    { id: "akser",   gruppe: "akustisch", label: "Akustische Serialität" },
    { id: "raum",    gruppe: "raum", label: "Raumorientierung" },
    { id: "koerper", gruppe: "raum", label: "Körperschema" },
];

const STUFEN_LABEL = {
    erforderlich: "Training erforderlich",
    ratsam: "Training ratsam",
    nicht: "Training nicht erforderlich",
};

document.addEventListener("DOMContentLoaded", () => { try { bbLaden(); } catch (x) {} });
(function afsBaukastenAufbauen(){
    const container = document.getElementById("afs-baukasten-felder");
    let html = '<div class="checkliste" style="grid-template-columns:1fr 1fr;">';
    AFS_BEREICHE.forEach(b => {
        html += `<div style="display:flex; flex-direction:column; gap:2px;">
            <label style="margin:4px 0 2px; font-size:11px;">${b.label}</label>
            <select id="afs-stufe-${b.id}" style="padding:6px 8px; font-size:12px;">
                <option value="erforderlich">Training erforderlich</option>
                <option value="ratsam">Training ratsam</option>
                <option value="nicht" selected>Training nicht erforderlich</option>
            </select>
        </div>`;
    });
    html += "</div>";
    container.innerHTML = html;
})();

// Liest die aktuelle Einstufung aller 8 Bereiche aus dem Baukasten aus.
function afsEinstufungLesen(){
    return AFS_BEREICHE.map(b => ({
        ...b,
        stufe: document.getElementById(`afs-stufe-${b.id}`).value,
    }));
}

function afsTextGenerieren(nurText){
    const eingestuft = afsEinstufungLesen();
    const erforderlich = eingestuft.filter(b => b.stufe === "erforderlich");
    const ratsam = eingestuft.filter(b => b.stufe === "ratsam");
    const nicht = eingestuft.filter(b => b.stufe === "nicht");

    let saetze = [];

    if (erforderlich.length === 8){
        saetze.push(`Die Überprüfung mittels AFS-Test erbrachte in allen acht Sinneswahrnehmungsbereichen – Optik, Akustik und Raumverarbeitung gleichermaßen – übereinstimmend deutlich unterdurchschnittliche Ergebnisse mit ausgeprägtem Förderbedarf, also durchgehend deutlich unterhalb der Altersnorm.`);
        saetze.push(`Es handelt sich damit nicht um einen eng begrenzten Einzelbefund, sondern um eine breit gefächerte funktionelle Beeinträchtigung.`);
        saetze.push(`Die acht Bereiche sind nicht in exakt identischem Ausmaß betroffen; sämtliche liegen jedoch übereinstimmend deutlich unterhalb der Altersnorm und damit gleichermaßen im Bereich mit ausgeprägtem Förderbedarf.`);
    } else if (erforderlich.length === 0 && ratsam.length === 0){
        saetze.push(`Die Überprüfung mittels AFS-Test erbrachte in allen acht Sinneswahrnehmungsbereichen unauffällige, altersgemäße Ergebnisse.`);
    } else {
        if (erforderlich.length){
            saetze.push(`Die Überprüfung mittels AFS-Test erbrachte mit ausgewiesenem Trainingsbedarf einen auffälligen Befund im Bereich ${erforderlich.map(b => b.label).join(", ")}.`);
            if (erforderlich.length === 1){
                saetze.push(`Als besonders defizitär, das heißt deutlich unterhalb der Altersnorm liegend, erwies sich hierbei die ${erforderlich[0].label}.`);
            } else if (erforderlich.length <= 5){
                saetze.push(`Die betroffenen Bereiche sind nicht in exakt identischem Ausmaß betroffen; sämtliche liegen jedoch übereinstimmend unterhalb der Altersnorm und damit im Bereich mit Förderbedarf.`);
            }
        }
        if (ratsam.length){
            saetze.push(`Im Bereich ${ratsam.map(b => b.label).join(", ")} zeigten sich leichtere, gleichwohl förderrelevante Abweichungen.`);
        }
        if (nicht.length){
            saetze.push(`${nicht.map(b => b.label).join(", ")} lagen hingegen im unauffälligen, altersgemäßen Bereich.`);
        }
    }

    const text = saetze.join(" ");
    if (nurText) return text;
    const feld = document.getElementById("afs-ergebnis");
    feld.value = feld.value.trim() ? feld.value.trim() + "\n\n" + text : text;
    afsFelderZeigen(["afs-ergebnis"]);
}
// Sichtbare Rückmeldung: eingefügte Felder kurz grün aufleuchten lassen und zum ersten scrollen
function afsFelderZeigen(ids){
    ids.forEach(id => { const el = document.getElementById(id); if (!el) return;
        el.style.transition = "background-color .3s, box-shadow .3s"; el.style.backgroundColor = "#e3f0d3"; el.style.boxShadow = "0 0 0 3px #8fb35a";
        setTimeout(() => { el.style.backgroundColor = ""; el.style.boxShadow = ""; }, 2500); });
    const erstes = document.getElementById(ids[0]); if (erstes) erstes.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ---------------------------
// AFS-Auswertung (PDF) einlesen: Balken auslesen und Einstufung vorschlagen
// Regeln nach AFS-Handbuch: Aufmerksamkeit – jeder Balken muss die maximale Höhe erreichen,
// sonst zeitweise Unaufmerksamkeit. Funktions-/Symptomtest – Zone, in der der Balken endet.
// Alles läuft nur im Browser, die PDF verlässt das Gerät nicht.
// ---------------------------
const AFS_PDFJS = "vendor/pdfjs/"; // lokal (früher cdnjs)
// Lage auf dem Bogen (relativ zur Seite, DRC-Layout); Zonengrenzen werden zusätzlich im Bild gesucht
const AFS_LAYOUT = {
    funktionY: [0.5629, 0.5956, 0.6256, 0.6645, 0.6960, 0.7257, 0.7625, 0.7919],
    symptomY: 0.8682, rechnenY: 0.9150,
    aufmY: { basis: 0.4929, max: 0.3548, von: 0.30, bis: 0.52 },
    aufmTests: ["Bilder", "Halbsymbole", "Symbole"],
};
function afsSkriptLaden(src, da){
    return new Promise((ok, nein) => { if (da()) return ok(); const s = document.createElement("script"); s.src = src; s.onload = () => da() ? ok() : nein(new Error("pdf.js fehlt")); s.onerror = () => nein(new Error("pdf.js konnte nicht geladen werden (Internet?)")); document.head.appendChild(s); });
}
async function afsPdfLesen(datei){
    await afsSkriptLaden(AFS_PDFJS + "pdf.min.js", () => window.pdfjsLib);
    pdfjsLib.GlobalWorkerOptions.workerSrc = AFS_PDFJS + "pdf.worker.min.js";
    const pdf = await pdfjsLib.getDocument({ data: await datei.arrayBuffer() }).promise;
    const seite = await pdf.getPage(1);
    const vp = seite.getViewport({ scale: 2 });
    const c = document.createElement("canvas"); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    const ctx = c.getContext("2d", { willReadFrequently: true });
    await seite.render({ canvasContext: ctx, viewport: vp }).promise;
    const text = await seite.getTextContent();
    return { bild: ctx.getImageData(0, 0, c.width, c.height), text: text.items.map(t => ({ s: t.str, x: t.transform[4] / vp.width * 2, y: 1 - t.transform[5] / vp.height * 2 })) };
}
function afsAuswerten(bild){
    const { width: W, height: H, data } = bild;
    const px = (x, y) => { const i = (y * W + x) * 4; return [data[i], data[i + 1], data[i + 2]]; };
    const nah = (p, f, t = 45) => Math.abs(p[0] - f[0]) + Math.abs(p[1] - f[1]) + Math.abs(p[2] - f[2]) <= t;
    const BLAU = [0, 0, 255], PINK = [248, 154, 180], GELB = [255, 255, 129], HBLAU = [192, 222, 255];
    // Balken in einer Zeile: rechtestes blaues Pixel (Median über das Zeilenband)
    const balken = (yRel, x0 = 0, x1 = 0.7) => {
        const ys = [], y0 = Math.round((yRel - 0.009) * H), y1 = Math.round((yRel + 0.009) * H);
        for (let y = y0; y <= y1; y++){
            let min = -1, max = -1, n = 0;
            for (let x = Math.round(x0 * W); x < Math.round(x1 * W); x++) if (nah(px(x, y), BLAU)){ if (min < 0) min = x; max = x; n++; }
            if (n > 3) ys.push([min / W, max / W]);
        }
        if (ys.length < 4) return null;
        ys.sort((a, b) => a[1] - b[1]);
        return { von: ys[ys.length >> 1][0], bis: ys[ys.length >> 1][1] };
    };
    // Zonen eines Bereichs: von wo bis wo ist pink, gelb, hellblau
    const zonen = (yA, yB) => {
        const z = {};
        [["pink", PINK], ["gelb", GELB], ["hblau", HBLAU]].forEach(([k, f]) => {
            // längster zusammenhängender Bereich (einzelne Kantenpixel anderer Farben zählen nicht)
            let best = null, start = -1, letzte = -10;
            for (let x = 0; x < W; x += 1){
                let n = 0; for (let y = Math.round(yA * H); y < Math.round(yB * H); y += 2) if (nah(px(x, y), f)) n++;
                if (n > 3){
                    if (x - letzte > 4) start = x;
                    letzte = x;
                    if (!best || x - start > best[1] - best[0]) best = [start, x];
                }
            }
            if (best && best[1] - best[0] > W * 0.03) z[k] = [best[0] / W, best[1] / W];
        });
        return z;
    };
    const L = AFS_LAYOUT, erg = { funktion: [], warnungen: [] };
    const zf = zonen(0.55, 0.80);
    if (!zf.pink || !zf.gelb || !zf.hblau) throw new Error("Das sieht nicht wie ein AFS-Auswertungsbogen aus (Funktionstest nicht gefunden).");
    const g1 = (zf.pink[1] + zf.gelb[0]) / 2, g2 = (zf.gelb[1] + zf.hblau[0]) / 2, breiteZone = zf.gelb[1] - zf.gelb[0];
    L.funktionY.forEach((y, i) => {
        const b = balken(y, 0, 0.6);
        if (!b || Math.abs(b.von - zf.pink[0]) > 0.02) throw new Error("Die Balken im Funktionstest wurden nicht sicher erkannt.");
        const stufe = b.bis < g1 ? "erforderlich" : b.bis < g2 ? "ratsam" : "nicht";
        const knapp = Math.min(Math.abs(b.bis - g1), Math.abs(b.bis - g2)) < breiteZone * 0.06;
        erg.funktion.push({ id: AFS_BEREICHE[i].id, stufe, knapp, prozent: Math.round((b.bis - zf.pink[0]) / (zf.hblau[1] - zf.pink[0]) * 100) });
    });
    // Symptomtest: links gelb (ratsam), rechts pink (erforderlich)
    const sym = (y, name) => {
        const z = zonen(y - 0.012, y + 0.012);
        if (!z.gelb || !z.pink) return { stufe: "unbekannt" };
        const b = balken(y, 0.1, 0.7);
        if (!b || b.bis < z.gelb[0] + 0.01) return { stufe: "keiner" };
        const g = (z.gelb[1] + z.pink[0]) / 2;
        return { stufe: b.bis > g ? "erforderlich" : "ratsam", knapp: Math.abs(b.bis - g) < 0.012 };
    };
    erg.symptom = sym(L.symptomY); erg.rechnen = sym(L.rechnenY);
    // Aufmerksamkeit: 3 Diagramme mit je 4 Balken (blau, rot, gelb, grün)
    const FARB = [[0, 0, 255], [255, 0, 0], [255, 255, 0], [0, 180, 0]], A = L.aufmY;
    const voll = (A.basis - A.max) * H;
    erg.aufmerksamkeit = L.aufmTests.map((name, t) => {
        const werte = [];
        const xa = [0.03, 0.35, 0.665][t], xb = xa + 0.25;
        FARB.forEach(f => {
            let best = 0;
            for (let x = Math.round(xa * W); x < Math.round(xb * W); x += 2){
                let top = -1; for (let y = Math.round(A.von * H); y < Math.round(A.bis * H); y++) if (nah(px(x, y), f, 30)){ top = y; break; }
                if (top > 0) best = Math.max(best, (A.basis * H - top) / voll);
            }
            werte.push(Math.max(0, Math.min(100, Math.round(best * 100))));
        });
        return { name, werte, voll: werte.every(w => w >= 96) };
    });
    return erg;
}
function afsKopfdaten(text){
    const oben = text.filter(t => t.y < 0.2 && t.s.trim()), daten = [];
    oben.forEach(t => { const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(t.s.trim()); if (m) daten.push({ iso: `${m[3]}-${m[2]}-${m[1]}`, y: t.y }); });
    daten.sort((a, b) => a.y - b.y);
    const name = oben.filter(t => t.x > 0.5 && /^[A-ZÄÖÜ][a-zäöüß]+(\s[A-ZÄÖÜa-zäöüß-]+)+$/.test(t.s.trim())).sort((a, b) => a.y - b.y)[0];
    const stufe = oben.find(t => t.x > 0.5 && /^[1-9](\/.*)?$/.test(t.s.trim()));
    return { name: name ? name.s.trim() : "", test: daten[0] ? daten[0].iso : "", geburt: daten.length > 1 ? daten[daten.length - 1].iso : "", klasse: stufe ? stufe.s.trim()[0] : "" };
}
const AFS_STUFE_TEXT = { erforderlich: "Training erforderlich", ratsam: "Training ratsam", nicht: "Training nicht erforderlich", keiner: "kein Balken", unbekannt: "nicht erkannt" };
async function afsAuswertungEinlesen(input){
    const datei = input.files[0], box = document.getElementById("afs-einlesen-ergebnis");
    if (!datei) return;
    box.innerHTML = `<div class="klein-hinweis"><i class="fa-solid fa-spinner fa-spin"></i> Auswertung wird gelesen …</div>`;
    try {
        const { bild, text } = await afsPdfLesen(datei);
        const e = afsAuswerten(bild), k = afsKopfdaten(text);
        // Kopfdaten nur eintragen, wenn die Felder noch leer sind
        const setzen = (id, w) => { const el = document.getElementById(id); if (el && w && !el.value) el.value = w; };
        setzen("kind-name", k.name); setzen("kind-geburtsdatum", k.geburt); setzen("test-datum", k.test); setzen("kind-klasse", k.klasse);
        // Funktionstest in den Baukasten
        e.funktion.forEach(f => { const s = document.getElementById(`afs-stufe-${f.id}`); if (s){ s.value = f.stufe; s.classList.toggle("afs-knapp", f.knapp); } });
        // dieselbe Datei auch als Beilage (Foto wird beim Erstellen entfernt)
        try { const dt = new DataTransfer(); dt.items.add(datei); document.getElementById("afs-pdf-upload").files = dt.files; } catch (x) {}
        window.AFS_EINGELESEN = e;
        const aufmAuffaellig = e.aufmerksamkeit.filter(a => !a.voll);
        const knapp = e.funktion.filter(f => f.knapp).map(f => AFS_BEREICHE.find(b => b.id === f.id).label);
        if (e.symptom.knapp) knapp.push("Symptomtest Lesen/Schreiben");
        const farbe = s => s === "erforderlich" ? "#f6c9d6" : s === "ratsam" ? "#fff6b0" : s === "nicht" ? "#d6e8fb" : "#eee";
        box.innerHTML = `
            <div class="afs-ergebnis-box">
                <b><i class="fa-solid fa-circle-check" style="color:#557428;"></i> Eingelesen${k.name ? ": " + k.name.replace(/</g, "&lt;") : ""}</b>
                <div class="afs-tab">
                    ${e.funktion.map(f => { const b = AFS_BEREICHE.find(x => x.id === f.id); return `<div style="background:${farbe(f.stufe)}"><span>${b.label}</span><b>${AFS_STUFE_TEXT[f.stufe]}${f.knapp ? " ⚠" : ""}</b></div>`; }).join("")}
                    <div style="background:${farbe(e.symptom.stufe)}"><span>Symptomtest Lesen/Schreiben</span><b>${AFS_STUFE_TEXT[e.symptom.stufe]}${e.symptom.knapp ? " ⚠" : ""}</b></div>
                    <div style="background:${farbe(e.rechnen.stufe)}"><span>Symptomtest Rechnen</span><b>${e.rechnen.stufe === "keiner" ? "nicht durchgeführt" : AFS_STUFE_TEXT[e.rechnen.stufe]}</b></div>
                </div>
                <div style="margin-top:8px; font-size:13px;"><b>Aufmerksamkeit</b> (jeder Balken muss die volle Höhe erreichen): ${e.aufmerksamkeit.map(a => `${a.name} ${a.werte.map(w => w + " %").join(" · ")}${a.voll ? " ✓" : ""}`).join(" &nbsp;|&nbsp; ")}<br>
                    → ${aufmAuffaellig.length ? `<b>zeitweise Unaufmerksamkeit</b> bei ${aufmAuffaellig.map(a => a.name).join(", ")}` : "volle Höhe in allen Balken – unauffällig"}</div>
                <div id="afs-einordnung"></div>
                ${knapp.length ? `<div class="afs-warnung">⚠ Knapp an einer Zonengrenze: ${knapp.join(", ")}. Bitte auf dem Bogen nachsehen und die Einstufung im Baukasten ggf. ändern.</div>` : ""}
                <div class="klein-hinweis" style="margin-top:6px;">Die Einstufung steht jetzt im Baukasten (gelb umrandet = knapp). Bitte einmal mit dem Bogen vergleichen – dann die Texte einfügen.</div>
                <button class="btn" style="padding:9px 18px; font-size:13px; margin-top:8px;" onclick="afsTexteAusEinlesen()"><i class="fa-solid fa-pen"></i> Texte ins Gutachten einfügen (Funktion, Symptom, Aufmerksamkeit, Einordnung)</button>
                <div id="afs-einfuegen-status" class="klein-hinweis" style="margin-top:6px; font-weight:700;"></div>
            </div>`;
        afsEinordnungZeigen();
    } catch (err){
        box.innerHTML = `<div class="afs-warnung">${String(err.message || err).replace(/</g, "&lt;")} Bitte die Einstufung wie gewohnt von Hand vornehmen.</div>`;
    }
}
// Einordnung des Befundes – bewusst zurückhaltend und abhängig von der Klassenstufe:
// Eine Legasthenie wird nur vorgeschlagen, wenn das Bild breit und deutlich ist. Einzelne schwächere
// Bereiche ergeben „förderrelevante Schwierigkeiten“ mit Verlaufskontrolle. In Klasse 1 keine Einordnung.
function afsEinordnung(){
    const e = window.AFS_EINGELESEN; if (!e) return null;
    const st = afsEinstufungLesen(), E = st.filter(b => b.stufe === "erforderlich"), R = st.filter(b => b.stufe === "ratsam");
    const klasse = parseInt(document.getElementById("kind-klasse").value, 10) || 0;
    const aufm = e.aufmerksamkeit.filter(a => !a.voll).length, aufmTief = e.aufmerksamkeit.some(a => a.werte.some(w => w < 60));
    const sym = e.symptom.stufe;
    const breit = E.length >= 3 || (E.length >= 2 && E.length + R.length >= 5);
    const deutlich = breit && sym === "erforderlich" && aufm > 0;
    let art, grund;
    if (!klasse) return { art: "offen", titel: "Bitte zuerst die Klassenstufe wählen", grund: "Die Einordnung hängt von der Klassenstufe ab." };
    if (sym === "keiner" || sym === "nicht"){
        if (E.length + R.length <= 1){ art = "unauffaellig"; grund = "Symptomtest unauffällig und höchstens ein Wahrnehmungsbereich leicht abweichend."; }
        else { art = "teil"; grund = "Abweichungen auf Funktionsebene, aber kein auffälliger Symptomtest."; }
    } else if (klasse === 1){
        art = "anfang"; grund = "Klasse 1: Der Schriftspracherwerb ist noch im Aufbau – eine abschließende Einordnung ist noch nicht angezeigt.";
    } else if (deutlich && (klasse >= 3 || E.length >= 4 || (E.length >= 3 && aufmTief))){
        art = "legasthenie"; grund = `Breites Bild: ${E.length} Bereiche mit deutlichem und ${R.length} mit leichtem Förderbedarf, Symptomtest deutlich auffällig, zeitweise Unaufmerksamkeit.`;
    } else {
        art = "lrs"; grund = E.length + R.length <= 2
            ? `Nur ${E.length + R.length === 1 ? "ein Bereich" : "zwei Bereiche"} auf Funktionsebene betroffen – eine Legasthenie wäre hier überzogen.`
            : klasse === 2 && deutlich ? "Klasse 2: Das Bild ist deutlich, aber noch nicht breit genug für eine sichere Einordnung so früh im Schriftspracherwerb." : "Das Bild ist nicht breit bzw. nicht deutlich genug für eine Legasthenie.";
    }
    const TITEL = { legasthenie: "Legasthenie (Primärlegasthenie) naheliegend", lrs: "Förderrelevante Lese-Rechtschreibschwierigkeiten – Legasthenie derzeit nicht gesichert", anfang: "Hinweis auf Förderbedarf – noch keine Einordnung (Klasse 1)", teil: "Einzelne Teilleistungsschwächen – keine Lese-Rechtschreibstörung", unauffaellig: "Unauffällig / altersgemäß" };
    return { art, titel: TITEL[art], grund, E, R, aufm, sym, klasse };
}
function afsEinordnungZeigen(){
    const box = document.getElementById("afs-einordnung"), x = afsEinordnung();
    if (!box || !x) return;
    const farbe = { legasthenie: "#f6c9d6", lrs: "#fff6b0", anfang: "#fff6b0", teil: "#d6e8fb", unauffaellig: "#d6e8fb", offen: "#eee" }[x.art];
    box.innerHTML = `<div style="margin-top:8px; background:${farbe}; border-radius:10px; padding:8px 10px; font-size:13px;"><b>Einordnung (Vorschlag): ${x.titel}</b><br>${x.grund}<br><span style="color:#56664a;">Ändert sich automatisch, wenn du die Einstufung oder die Klasse anpasst. Die Entscheidung triffst du.</span></div>`;
}
document.addEventListener("change", ev => { if (ev.target && ev.target.id && ev.target.id.startsWith("afs-stufe-")) afsEinordnungZeigen(); });
function afsEinordnungText(){
    const x = afsEinordnung(); if (!x || x.art === "offen") return "";
    const name = (document.getElementById("kind-name").value.trim().split(/\s+/)[0]) || "Das Kind";
    const liste = b => b.map(y => y.label).join(", ").replace(/, ([^,]*)$/, " und $1");
    const bereiche = liste([...x.E, ...x.R]);
    const start = "In der Gesamtschau der Befunde aus Aufmerksamkeits-, Funktions- und Symptomtest ergibt sich im Rahmen der pädagogisch-didaktischen Förderdiagnostik nach dem AFS-Modell";
    if (x.art === "legasthenie") return `${start} das Bild einer Legasthenie (Primärlegasthenie). Neben einer zeitweisen Unaufmerksamkeit im Umgang mit Schriftsprache zeigen sich Abweichungen in mehreren Sinneswahrnehmungsbereichen (${bereiche}) sowie deutliche Auffälligkeiten im Symptombereich Lesen/Schreiben. ${name} benötigt eine gezielte, individuelle und längerfristige Förderung auf Funktions- und Symptomebene.`;
    if (x.art === "lrs") return `${start} das Bild förderrelevanter Schwierigkeiten im Lesen und Schreiben. Auf Funktionsebene beschränken sich die Abweichungen auf ${x.E.length + x.R.length === 1 ? "den Bereich" : "die Bereiche"} ${bereiche}. Eine Legasthenie im Sinne einer umfassenden Teilleistungsschwäche lässt sich auf Grundlage der vorliegenden Befunde derzeit nicht sicher feststellen. Empfohlen wird eine gezielte Förderung der genannten Bereiche sowie des Lesens und Schreibens mit einer Überprüfung des Entwicklungsverlaufs nach etwa sechs Monaten.`;
    if (x.art === "anfang") return `${name} besucht die erste Klasse und befindet sich damit noch am Beginn des Schriftspracherwerbs. Die festgestellten Abweichungen${bereiche ? " (" + bereiche + ")" : ""} sind daher als Hinweis auf einen Förderbedarf zu verstehen; eine abschließende Einordnung ist zum jetzigen Zeitpunkt nicht angezeigt. Empfohlen wird eine gezielte Förderung der betroffenen Bereiche sowie eine erneute Überprüfung im Verlauf der zweiten Klasse.`;
    if (x.art === "teil") return `${start} kein Hinweis auf eine Lese-Rechtschreibproblematik: Der Symptombereich Lesen/Schreiben ist unauffällig. Abweichungen zeigen sich lediglich auf Funktionsebene (${bereiche}); hier wird ein begleitendes Training empfohlen, um die Wahrnehmungsleistungen weiter zu festigen.`;
    return `${start} ein unauffälliges, altersgemäßes Bild. Eine Legasthenie bzw. Lese-Rechtschreibproblematik liegt nicht vor.`;
}
async function afsTexteAusEinlesen(){
    const e = window.AFS_EINGELESEN;
    const status = document.getElementById("afs-einfuegen-status");
    if (!e){ if (status) status.textContent = "Bitte zuerst die AFS-Auswertung (PDF) einlesen."; return; }
    const feld = id => document.getElementById(id);
    const s = e.symptom.stufe;
    const neu = {};
    neu["afs-ergebnis"] = afsTextGenerieren(true);
    if (["erforderlich", "ratsam", "nicht", "keiner"].includes(s)){
        neu["symptomtest-ergebnis"] = s === "erforderlich"
            ? "Auch der Symptomtest Lesen/Schreiben erbrachte ein deutlich unterdurchschnittliches Ergebnis mit ausgeprägtem Förderbedarf. Der Befund bestätigt die auf Funktionsebene festgestellten Auffälligkeiten damit auch auf symptomatischer Ebene."
            : s === "ratsam"
            ? "Der Symptomtest Lesen/Schreiben erbrachte ein leicht unterdurchschnittliches Ergebnis; auch auf symptomatischer Ebene zeigen sich förderrelevante Abweichungen, die die Befunde auf Funktionsebene stützen."
            : "Der Symptomtest Lesen/Schreiben erbrachte ein unauffälliges, altersgemäßes Ergebnis.";
    }
    const ein = afsEinordnungText();
    if (ein) neu["gesamtschau"] = ein;
    const auff = e.aufmerksamkeit.filter(a => !a.voll);
    const namen = { Bilder: "Bildern", Halbsymbole: "Halbsymbolen", Symbole: "Buchstabensymbolen" };
    neu["foerder-aufmerksamkeit"] = auff.length
        ? `Im Aufmerksamkeitstest wurde ${auff.length === 3 ? "in allen drei Teilbereichen" : "im Umgang mit " + auff.map(a => namen[a.name]).join(" und ")} nicht durchgehend die volle Aufmerksamkeitsleistung erreicht. Es zeigt sich eine zeitweise Unaufmerksamkeit, wie sie im Zusammenhang mit dem Schreiben und Lesen typisch ist. Empfohlen werden regelmäßige Übungen zur Aufmerksamkeitslenkung, Aufmerksamkeitsfokussierung und -stabilisierung, insbesondere im Zusammenhang mit dem Lesen und Schreiben.`
        : "Im Aufmerksamkeitstest wurde in allen Teilbereichen die volle Aufmerksamkeitsleistung erreicht. Übungen zur Aufmerksamkeitsfokussierung werden begleitend zum Lesen und Schreiben empfohlen.";
    // Felder, in denen schon (anderer) Text steht: nachfragen statt still überspringen
    const NAMEN = { "afs-ergebnis": "AFS-Ergebnis", "symptomtest-ergebnis": "Symptomtest", "gesamtschau": "Gesamtschau", "foerder-aufmerksamkeit": "Förderung Aufmerksamkeit" };
    const belegt = Object.keys(neu).filter(id => feld(id).value.trim() && feld(id).value.trim() !== neu[id]);
    let ersetzen = true;
    if (belegt.length){
        const w = await frage(status, `In diesen Feldern steht schon Text: <b>${belegt.map(id => NAMEN[id]).join(", ")}</b>. Was soll passieren?`,
            [{ l: "Durch neue Texte ersetzen", w: "ersetzen" }, { l: "Behalten, nur leere Felder füllen", w: "leer" }, { l: "Abbrechen", w: "nichts" }]);
        if (w === "nichts") return;
        ersetzen = w === "ersetzen";
    }
    const gefuellt = [];
    Object.keys(neu).forEach(id => { if (!feld(id).value.trim() || ersetzen){ feld(id).value = neu[id]; gefuellt.push(id); } });
    if (status) status.innerHTML = gefuellt.length
        ? `<i class="fa-solid fa-circle-check" style="color:#557428;"></i> Eingefügt: ${gefuellt.map(id => NAMEN[id]).join(", ")}`
        : "Nichts geändert – alle Felder hatten schon Text.";
    if (gefuellt.length) afsFelderZeigen(gefuellt);
}

// ---------------------------
// Briefbogen: Schule (Briefkopf aus den Word-Vorlagen) oder eigener Briefbogen (für Kinder anderer Schulen)
// Beim eigenen Briefbogen werden Kopf- und Fußzeile der fertigen Word-Datei ersetzt.
// ---------------------------
const BB_KEY = "lt-gutachten-briefbogen";
const BB_FELDER = ["bb-name", "bb-titel", "bb-titel2", "bb-adresse", "bb-kontakt"];
function bbLaden(){
    let d = {}; try { d = JSON.parse(localStorage.getItem(BB_KEY) || "{}"); } catch (x) {}
    BB_FELDER.forEach(id => { const el = document.getElementById(id); if (el && d[id] != null) el.value = d[id]; });
    if (d.art) { const r = document.querySelector(`input[name="briefbogen"][value="${d.art}"]`); if (r) r.checked = true; }
    if (d.logo != null) document.getElementById("bb-logo").checked = !!d.logo;
    bbAnzeigen();
}
function bbSpeichern(){
    const d = { art: bbArt(), logo: document.getElementById("bb-logo").checked };
    BB_FELDER.forEach(id => d[id] = document.getElementById(id).value);
    try { localStorage.setItem(BB_KEY, JSON.stringify(d)); } catch (x) {}
    bbAnzeigen();
}
const bbArt = () => (document.querySelector('input[name="briefbogen"]:checked') || {}).value || "schule";
function bbAnzeigen(){
    const eigen = bbArt() === "eigen";
    document.getElementById("bb-eigen").style.display = eigen ? "" : "none";
    const w = id => document.getElementById(id).value.trim();
    document.getElementById("bb-vorschau").innerHTML = `
        <div class="bb-kopf">${document.getElementById("bb-logo").checked ? '<img src="marke/mewe-logo.png" alt="">' : "<span></span>"}
            <div><b>${bbEsc(w("bb-name"))}</b><span>${bbEsc(w("bb-titel"))}</span>${w("bb-titel2") ? `<span>${bbEsc(w("bb-titel2"))}</span>` : ""}<span>${bbEsc(w("bb-adresse"))}</span>${w("bb-kontakt") ? `<span>${bbEsc(w("bb-kontakt"))}</span>` : ""}</div></div>
        <div class="bb-fuss">${bbEsc([w("bb-name"), w("bb-adresse")].filter(Boolean).join(" · "))} &nbsp; · &nbsp; Seite 1 von 3</div>`;
}
const bbEsc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const bbXml = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const BB_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
function bbLauf(text, opt = {}){
    return `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>${opt.b ? "<w:b/>" : ""}<w:color w:val="${opt.farbe || "4A5A40"}"/><w:sz w:val="${opt.gr || 18}"/></w:rPr><w:t xml:space="preserve">${bbXml(text)}</w:t></w:r>`;
}
function bbAbsatz(inhalt, opt = {}){
    return `<w:p><w:pPr><w:spacing w:before="0" w:after="0"/>${opt.jc ? `<w:jc w:val="${opt.jc}"/>` : ""}${opt.rand ? '<w:pBdr><w:bottom w:val="single" w:sz="12" w:space="6" w:color="557428"/></w:pBdr>' : ""}${opt.oben ? '<w:pBdr><w:top w:val="single" w:sz="4" w:space="6" w:color="B3C69A"/></w:pBdr>' : ""}</w:pPr>${inhalt}</w:p>`;
}
function bbKopfXml(d){
    const logo = d.logo ? `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="1404000" cy="767500"/><wp:docPr id="9001" name="MeWe-Logo"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="9001" name="mewe-logo.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdBbLogo"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="1404000" cy="767500"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>` : "";
    const zeilen = [[d.name, { b: true, gr: 24, farbe: "2F4A1F" }], [d.titel, {}], [d.titel2, {}], [d.adresse, {}], [d.kontakt, {}]].filter(z => z[0]);
    const rechts = zeilen.map(([t, o]) => bbAbsatz(bbLauf(t, o), { jc: "right" })).join("");
    const zelle = (inhalt, breite, va) => `<w:tc><w:tcPr><w:tcW w:w="${breite}" w:type="dxa"/><w:vAlign w:val="${va}"/></w:tcPr>${inhalt}</w:tc>`;
    const tabelle = `<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/><w:tblBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:right w:val="nil"/><w:insideH w:val="nil"/><w:insideV w:val="nil"/><w:bottom w:val="single" w:sz="12" w:space="0" w:color="557428"/></w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/><w:bottom w:w="120" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="3000"/><w:gridCol w:w="6638"/></w:tblGrid>
        <w:tr>${zelle(bbAbsatz(logo), 3000, "bottom")}${zelle(rechts, 6638, "bottom")}</w:tr></w:tbl>`;
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:hdr ${BB_NS}>${tabelle}${bbAbsatz("")}</w:hdr>`;
}
function bbFussXml(d){
    const feld = code => `<w:r><w:rPr><w:sz w:val="16"/><w:color w:val="7C8A72"/></w:rPr><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr><w:sz w:val="16"/><w:color w:val="7C8A72"/></w:rPr><w:instrText xml:space="preserve"> ${code} </w:instrText></w:r><w:r><w:rPr><w:sz w:val="16"/><w:color w:val="7C8A72"/></w:rPr><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr><w:sz w:val="16"/><w:color w:val="7C8A72"/></w:rPr><w:t>1</w:t></w:r><w:r><w:rPr><w:sz w:val="16"/><w:color w:val="7C8A72"/></w:rPr><w:fldChar w:fldCharType="end"/></w:r>`;
    const t = s => bbLauf(s, { gr: 16, farbe: "7C8A72" });
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ${BB_NS}>${bbAbsatz(t([d.name, d.adresse].filter(Boolean).join(" · ") + "   ·   Seite ") + feld("PAGE") + t(" von ") + feld("NUMPAGES"), { jc: "center", oben: true })}</w:ftr>`;
}
let bbLogoDaten = null;
async function bbAnwenden(zip){
    if (bbArt() !== "eigen") return;
    const w = id => document.getElementById(id).value.trim();
    const d = { name: w("bb-name"), titel: w("bb-titel"), titel2: w("bb-titel2"), adresse: w("bb-adresse"), kontakt: w("bb-kontakt"), logo: document.getElementById("bb-logo").checked };
    if (d.logo && !bbLogoDaten){
        try { bbLogoDaten = new Uint8Array(await (await fetch("marke/mewe-logo.png")).arrayBuffer()); } catch (x) { d.logo = false; }
    }
    const rels = zip.file("word/_rels/document.xml.rels").asText();
    const ziele = [...rels.matchAll(/<Relationship [^>]*Type="[^"]*\/(header|footer)"[^>]*\/>/g)].map(m => [m[1], (/Target="([^"]+)"/.exec(m[0]) || [])[1]]).filter(x => x[1]);
    ziele.forEach(([art, ziel]) => {
        const pfad = "word/" + ziel.replace(/^\/?word\//, "");
        const relsPfad = pfad.replace(/^word\//, "word/_rels/") + ".rels";
        if (art === "header"){
            zip.file(pfad, bbKopfXml(d));
            zip.file(relsPfad, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${d.logo ? '<Relationship Id="rIdBbLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/bb-mewe-logo.png"/>' : ""}</Relationships>`);
        } else {
            zip.file(pfad, bbFussXml(d));
            zip.file(relsPfad, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>`);
        }
    });
    if (d.logo){
        zip.file("word/media/bb-mewe-logo.png", bbLogoDaten);
        let ct = zip.file("[Content_Types].xml").asText();
        if (!/Extension="png"/i.test(ct)) zip.file("[Content_Types].xml", ct.replace("<Types ", "<Types ").replace(/(<Types[^>]*>)/, '$1<Default Extension="png" ContentType="image/png"/>'));
    }
    // Absenderzeile der Schule im Textteil (z. B. „CJD Sachsen-Anhalt · Südring 129 · 06667 Weißenfels“) durch die eigene ersetzen
    const absender = [d.name, d.adresse].filter(Boolean).join(" · ");
    let xml = zip.file("word/document.xml").asText();
    xml = xml.replace(/<w:p[ >](?:(?!<w:p[ >])[\s\S])*?<\/w:p>/g, abs => {
        const inhalt = [...abs.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map(m => m[1]).join("");
        // nur echte Adresszeilen der Schule (Straße/PLZ/Ort), keine normalen Sätze
        const istAdresse = /Südring|S&#252;dring|0666\d|Weißenfels|Wei&#223;enfels/i.test(inhalt) && /(CJD|Christophorus|Südring|S&#252;dring)/i.test(inhalt);
        if (inhalt.length > 160 || !istAdresse) return abs;
        let erster = true;
        return abs.replace(/(<w:t(?: [^>]*)?>)([^<]*)(<\/w:t>)/g, (m, a, t, e) => {
            if (erster){ erster = false; return '<w:t xml:space="preserve">' + xmlEsc(absender) + e; }
            return a + e;
        });
    });
    zip.file("word/document.xml", xml);
    if (/CJD|Christophorus/i.test(xml)) console.warn("Im Text der Vorlage steht noch der Schulname.");
}

// ---------------------------
// Diktatanalyse-Tool
// ---------------------------

const KONSONANTEN_PAARE = [["b","p"],["d","t"],["g","k"],["w","f"],["s","z"],["m","n"]];

function istKonsonantenVerwechslung(zielWort, kindWort){
    if (zielWort.length !== kindWort.length) return null;
    let unterschiede = [];
    for (let i = 0; i < zielWort.length; i++){
        if (zielWort[i].toLowerCase() !== kindWort[i].toLowerCase()) unterschiede.push(i);
    }
    if (unterschiede.length !== 1) return null;
    const pos = unterschiede[0];
    const a = zielWort[pos].toLowerCase(), b = kindWort[pos].toLowerCase();
    const treffer = KONSONANTEN_PAARE.find(([x,y]) => (x===a && y===b) || (y===a && x===b));
    return treffer ? `${zielWort}/${kindWort}` : null;
}

function istBuchstabendreher(zielWort, kindWort){
    if (zielWort.length !== kindWort.length) return false;
    const sortiert = w => w.toLowerCase().split("").sort().join("");
    return zielWort.toLowerCase() !== kindWort.toLowerCase() && sortiert(zielWort) === sortiert(kindWort);
}

// ---------------------------
// Diktatanalyse (in Anlehnung an die Strategieebenen: alphabetisch – orthografisch – morphematisch – wortübergreifend)
// Wörter werden erst einander zugeordnet (auch bei ausgelassenen/zusätzlichen Wörtern und Wortgrenzen),
// dann wird jedes Wort Buchstabe für Buchstabe verglichen und jede Abweichung einem Fehlertyp zugeordnet.
// ---------------------------
const DK_EBENEN = [
    { id: "A", label: "Lautebene (alphabetisch)" },
    { id: "O", label: "Rechtschreibregeln (orthografisch)" },
    { id: "M", label: "Wortbausteine (morphematisch)" },
    { id: "W", label: "Groß-/Kleinschreibung & Wortgrenzen" },
];
const DK_TYPEN = {
    auslassung:  { e: "A", label: "Auslassung von Buchstaben" },
    hinzu:       { e: "A", label: "Hinzufügung von Buchstaben" },
    umstellung:  { e: "A", label: "Umstellung der Buchstabenfolge" },
    konsonant:   { e: "A", label: "Verwechslung klangähnlicher Konsonanten (hart/weich)" },
    vokal:       { e: "A", label: "Vokalverwechslung" },
    spiegel:     { e: "A", label: "Verwechslung von Spiegelbuchstaben (b/d, p/q)" },
    optisch:     { e: "A", label: "Verwechslung formähnlicher Buchstaben" },
    ersetzung:   { e: "A", label: "Sonstige Buchstabenersetzung" },
    gleitlaut:   { e: "O", label: "Lautnahe Schreibung (hörbares j, z. B. Mijaut)" },
    schaerfung:  { e: "O", label: "Doppelkonsonant / Schärfung fehlt (tz, ck, nn …)" },
    schaerfungX: { e: "O", label: "Doppelkonsonant zu viel" },
    dehnung:     { e: "O", label: "Dehnung fehlt (ie, h, Doppelvokal)" },
    dehnungX:    { e: "O", label: "Dehnung zu viel" },
    slaut:       { e: "O", label: "s-Laute (s, ss, ß)" },
    diphthong:   { e: "O", label: "Doppellaute (ei, eu, au)" },
    merk:        { e: "O", label: "Merkschreibungen (v, ph, qu, x, sp/st …)" },
    auslaut:     { e: "M", label: "Auslautverhärtung (b/d/g am Wortende)" },
    umlaut:      { e: "M", label: "Umlautschreibung (ä, äu)" },
    endung:      { e: "M", label: "Wortendung / Beugung" },
    satzanfang:  { e: "W", label: "Großschreibung am Satzanfang" },
    gross:       { e: "W", label: "Großschreibung von Nomen und Namen" },
    klein:       { e: "W", label: "Großschreibung statt Kleinschreibung" },
    grenze:      { e: "W", label: "Wortgrenzen (zusammen/getrennt)" },
    wortfehlt:   { e: "W", label: "Wort ausgelassen" },
    wortzuviel:  { e: "W", label: "Wort hinzugefügt" },
};
// Ab welcher Klasse ein Bereich in der Regel sicher beherrscht wird (Fehler davor = noch altersgemäß)
const DK_AB_KLASSE = { gleitlaut: 3, spiegel: 2, auslassung: 2, hinzu: 2, umstellung: 2, konsonant: 2, vokal: 2, optisch: 2, ersetzung: 2, diphthong: 2, endung: 2,
    satzanfang: 2, grenze: 2, wortfehlt: 2, wortzuviel: 2, gross: 3, klein: 3, schaerfung: 3, dehnung: 3, auslaut: 3, umlaut: 3,
    schaerfungX: 4, dehnungX: 4, slaut: 5, merk: 5 };
const dkKlasse = () => parseInt(document.getElementById("kind-klasse").value, 10) || 0;
const dkAuffaellig = (typ, kl) => kl >= DK_AB_KLASSE[typ];
// Wörter, die das Kind in dieser Klasse noch nicht können muss (z. B. Lernwörter wie „Terrasse“) – per Klick in der Vorschau
const dkLernwort = w => (window.DK_AUSNAHMEN || []).includes(String(w).toLowerCase());
// zählt dieser einzelne Fehler als „nicht altersgemäß“?
const dkZaehlt = (f, kl) => dkAuffaellig(f.typ, kl) && !String(f.ziel).split(" ").some(dkLernwort);
// Einschätzung für eine Zeile (alle Fehler eines Typs)
function dkStatus(liste, t, kl){
    const n = liste.filter(f => dkZaehlt(f, kl)).length;
    if (n === liste.length) return { art: "auff", text: "nicht altersgemäß" };
    if (n === 0) return { art: "ok", text: "altersgemäß", grund: dkAuffaellig(t, kl) ? "Lernwort" : `sicher ab Kl. ${DK_AB_KLASSE[t]}` };
    return { art: "teil", text: `davon ${n} nicht altersgemäß`, grund: "Rest Lernwort" };
}
const DK_VOKAL = /^[aeiouäöüy]$/;
const DK_KONS_PAARE = ["bp", "dt", "gk", "wf", "sz", "mn", "chg"];
const DK_OPT_PAARE = ["bd", "pq", "un", "nm", "ij"];
const dkPaar = (liste, a, b) => liste.some(p => (p.length === 2 && ((p[0] === a && p[1] === b) || (p[1] === a && p[0] === b))));

function dkTokens(text){
    // Satzanfang: erstes Wort, nach . ! ? : oder nach einem Zeilenumbruch (Überschrift)
    const out = []; let anfang = true;
    text.split(/(\n)/).forEach(teil => {
        if (teil === "\n"){ anfang = true; return; }
        teil.split(/\s+/).filter(Boolean).forEach(roh => {
            const w = roh.replace(/^[„“”"»«(\-–]+|[.,!?;:„“”"»«)\-–]+$/g, "");
            if (w) out.push({ w, anfang });
            anfang = /[.!?:]["“”»]?$/.test(roh) ? true : (w ? false : anfang);
        });
    });
    return out;
}
function dkDistanz(a, b){
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
        d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    return d[a.length][b.length];
}
// Wörter einander zuordnen
function dkWoerterZuordnen(Z, K){
    const n = Z.length, m = K.length, L = s => s.toLowerCase();
    const kosten = (z, k) => { const a = L(z), b = L(k); if (a === b) return 0; const d = dkDistanz(a, b); return d <= Math.max(2, Math.ceil(a.length * 0.6)) ? 0.4 + d / Math.max(a.length, 1) : 3; };
    const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(Infinity)), W = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null));
    D[0][0] = 0;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++){
        const c = D[i][j]; if (c === Infinity) continue;
        const setze = (i2, j2, k, art) => { if (i2 <= n && j2 <= m && c + k < D[i2][j2]){ D[i2][j2] = c + k; W[i2][j2] = { i, j, art }; } };
        if (i < n && j < m) setze(i + 1, j + 1, kosten(Z[i].w, K[j].w), "paar");
        if (i < n) setze(i + 1, j, 1.3, "fehlt");
        if (j < m) setze(i, j + 1, 1.3, "zuviel");
        if (i + 1 < n && j < m && L(Z[i].w + Z[i+1].w) === L(K[j].w)) setze(i + 2, j + 1, 0.3, "zusammen");
        if (i < n && j + 1 < m && L(Z[i].w) === L(K[j].w + K[j+1].w)) setze(i + 1, j + 2, 0.3, "getrennt");
    }
    const schritte = []; let i = n, j = m;
    while (i > 0 || j > 0){ const s = W[i][j]; schritte.unshift({ ...s, i2: i, j2: j }); i = s.i; j = s.j; }
    return schritte;
}
// Buchstaben-Vergleich (mit Vertauschung) → Abschnitte mit Abweichung
function dkAbschnitte(a, b){
    const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, (_, i) => Array(m + 1).fill(0).map((_, j) => i === 0 ? j : j === 0 ? i : 0));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++){
        d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1] && a[i-1] !== a[i-2]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
    }
    const ops = []; let i = n, j = m;
    while (i > 0 || j > 0){
        if (i > 0 && j > 0 && a[i-1] === b[j-1] && d[i][j] === d[i-1][j-1]){ ops.unshift({ t: "=", i: i-1, j: j-1 }); i--; j--; }
        else if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1] && a[i-1] !== a[i-2] && d[i][j] === d[i-2][j-2] + 1){ ops.unshift({ t: "swap", i: i-2, j: j-2 }); i -= 2; j -= 2; }
        else if (i > 0 && d[i][j] === d[i-1][j] + 1){ ops.unshift({ t: "del", i: i-1, j }); i--; }
        else if (j > 0 && d[i][j] === d[i][j-1] + 1){ ops.unshift({ t: "ins", i, j: j-1 }); j--; }
        else { ops.unshift({ t: "sub", i: i-1, j: j-1 }); i--; j--; }
    }
    // zusammenhängende Abweichungen zu Abschnitten bündeln
    const abschnitte = []; let akt = null, zi = 0, ki = 0;
    ops.forEach(o => {
        if (o.t === "="){ if (akt){ abschnitte.push(akt); akt = null; } zi++; ki++; return; }
        if (!akt) akt = { zs: zi, ks: ki, z: "", k: "", swap: false };
        if (o.t === "del"){ akt.z += a[zi]; zi++; }
        else if (o.t === "ins"){ akt.k += b[ki]; ki++; }
        else if (o.t === "sub"){ akt.z += a[zi]; akt.k += b[ki]; zi++; ki++; }
        else { akt.z += a.substr(zi, 2); akt.k += b.substr(ki, 2); akt.swap = true; zi += 2; ki += 2; }
    });
    if (akt) abschnitte.push(akt);
    return abschnitte;
}
function dkEinzelTyp(s, a, b){
    const vor = a[s.zs - 1] || "", nach = a[s.zs + s.z.length] || "", kvor = b[s.ks - 1] || "", knach = b[s.ks + s.k.length] || "";
    const amEnde = s.zs + s.z.length === a.length;
    const Z = s.z, K = s.k;
    if (s.swap) return "umstellung";
    if (!K){
        if (Z.length === 1){
            if (!DK_VOKAL.test(Z) && (Z === vor || Z === nach)) return "schaerfung";
            if ((Z === "t" && nach === "z") || (Z === "c" && nach === "k")) return "schaerfung";
            if (Z === "h" && DK_VOKAL.test(vor)) return "dehnung";
            if (Z === "e" && vor === "i") return "dehnung";
            if (DK_VOKAL.test(Z) && (Z === vor || Z === nach)) return "dehnung";
        }
        if (amEnde && ["t", "n", "e", "en", "st", "s", "te", "er", "em", "es"].includes(Z) && a.length - Z.length >= 2) return "endung";
        return "auslassung";
    }
    if (!Z){
        if (K.length === 1){
            if (!DK_VOKAL.test(K) && (K === kvor || K === knach)) return "schaerfungX";
            if ((K === "t" && knach === "z") || (K === "c" && knach === "k")) return "schaerfungX";
            if (K === "h" && DK_VOKAL.test(kvor)) return "dehnungX";
            if (K === "e" && kvor === "i") return "dehnungX";
            if (DK_VOKAL.test(K) && (K === kvor || K === knach)) return "dehnungX";
        }
        if (K === "ch" && kvor === "s" && /[pt]/.test(knach) && s.ks === 1) return "merk";
        if (K === "j" && /[iy]/.test(kvor) && DK_VOKAL.test(knach)) return "gleitlaut";
        return "hinzu";
    }
    // einzelne Ersetzung
    if (/[bdg]/.test(Z) && /[ptk]/.test(K) && dkPaar(DK_KONS_PAARE, Z, K) && s.zs > 0 && /^[^aeiouäöüy]*$/.test(a.slice(s.zs + 1))) return "auslaut";
    if (Z === "ä" && K === "e") return "umlaut";
    if ((Z === "v" && /[fw]/.test(K)) || (Z === "f" && K === "v") || (Z === "y" && /[iü]/.test(K))) return "merk";
    if ((Z === "ß" && K === "s") || (Z === "s" && K === "ß")) return "slaut";
    if (dkPaar(["bd", "pq"], Z, K)) return "spiegel";
    if (dkPaar(DK_OPT_PAARE, Z, K)) return "optisch";
    if (dkPaar(DK_KONS_PAARE, Z, K)) return "konsonant";
    if (DK_VOKAL.test(Z) && DK_VOKAL.test(K)) return "vokal";
    return "ersetzung";
}
// Ein Abschnitt kann mehrere Fehler enthalten: erst bekannte Mehrbuchstaben-Muster, sonst aufteilen
function dkAbschnittTypen(s, a, b){
    const ZK = s.z + ">" + s.k;
    if (/^(ß>ss|ss>ß)$/.test(ZK)) return ["slaut"];
    if (/^(ph>f|qu>kw|x>ks|x>gs|chs>x|chs>ks|th>t)$/.test(ZK)) return ["merk"];
    if (/^(äu>eu|äu>oi|äu>oü|äu>öu)$/.test(ZK)) return ["umlaut"];
    if (/^(ei>ai|ai>ei|eu>oi|eu>oü|eu>öu|au>ao|ei>ej)$/.test(ZK)) return ["diphthong"];
    if (s.swap || !s.z || !s.k) return [dkEinzelTyp(s, a, b)];
    if (s.z.length === 1 && s.k.length === 1) return [dkEinzelTyp(s, a, b)];
    if ([...s.z, ...s.k].every(c => DK_VOKAL.test(c))) return ["vokal"];
    // aufteilen: Buchstabe für Buchstabe ersetzen, Rest als Auslassung/Hinzufügung
    const typen = [], n = Math.min(s.z.length, s.k.length);
    for (let i = 0; i < n; i++) typen.push(dkEinzelTyp({ zs: s.zs + i, ks: s.ks + i, z: s.z[i], k: s.k[i] }, a, b));
    if (s.z.length > n) typen.push(dkEinzelTyp({ zs: s.zs + n, ks: s.ks + n, z: s.z.slice(n), k: "" }, a, b));
    if (s.k.length > n) typen.push(dkEinzelTyp({ zs: s.zs + n, ks: s.ks + n, z: "", k: s.k.slice(n) }, a, b));
    // mehrere Vokalfehler hintereinander nur einmal zählen
    return typen.filter((t, i) => !(t === "vokal" && typen[i - 1] === "vokal"));
}
// Fehler eines Wortpaares
function dkWortFehler(zTok, kWort){
    const z = zTok.w, typen = [];
    if (z[0] !== kWort[0] && z[0].toLowerCase() === kWort[0].toLowerCase()){
        const zielGross = z[0] !== z[0].toLowerCase();
        typen.push(zielGross ? (zTok.anfang ? "satzanfang" : "gross") : (zTok.anfang ? null : "klein"));
    }
    const a = z.toLowerCase(), b = kWort.toLowerCase();
    if (a !== b) dkAbschnitte(a, b).forEach(s => typen.push(...dkAbschnittTypen(s, a, b)));
    return typen.filter(Boolean);
}
function dkAnalyse(zielText, kindText){
    const Z = dkTokens(zielText), K = dkTokens(kindText);
    const fehler = []; // { typ, ziel, kind, wortIndex }
    const fehlerWoerter = new Set(), nichtLautgetreu = new Set();
    dkWoerterZuordnen(Z, K).forEach(s => {
        if (s.art === "paar"){
            const t = dkWortFehler(Z[s.i], K[s.j].w);
            t.forEach(typ => fehler.push({ typ, ziel: Z[s.i].w, kind: K[s.j].w, wi: s.i }));
            if (t.length) fehlerWoerter.add(s.i);
            if (t.some(typ => DK_TYPEN[typ].e === "A")) nichtLautgetreu.add(s.i);
        } else if (s.art === "fehlt"){ fehler.push({ typ: "wortfehlt", ziel: Z[s.i].w, kind: "–", wi: s.i }); fehlerWoerter.add(s.i); }
        else if (s.art === "zuviel"){ fehler.push({ typ: "wortzuviel", ziel: "–", kind: K[s.j].w, wi: -1 }); }
        else if (s.art === "zusammen"){ fehler.push({ typ: "grenze", ziel: Z[s.i].w + " " + Z[s.i+1].w, kind: K[s.j].w, wi: s.i }); fehlerWoerter.add(s.i); }
        else if (s.art === "getrennt"){ fehler.push({ typ: "grenze", ziel: Z[s.i].w, kind: K[s.j].w + " " + K[s.j+1].w, wi: s.i }); fehlerWoerter.add(s.i); }
    });
    // Wörter, die nur Fehler der Ebenen O/M/W haben, gelten als lautgetreu (nach Gehör nachvollziehbar)
    const mitRechtschreibfehler = [...fehlerWoerter].filter(i => fehler.some(f => f.wi === i && !["satzanfang", "gross", "klein", "wortfehlt", "grenze"].includes(f.typ)));
    const lautgetreu = mitRechtschreibfehler.filter(i => !nichtLautgetreu.has(i));
    return { woerter: Z.length, fehler, fehlerWoerter: fehlerWoerter.size, mitRechtschreibfehler: mitRechtschreibfehler.length, lautgetreu: lautgetreu.length };
}
// Beispiele: gleiche Paare zusammenfassen („Katze/Kaze (2×)“)
function dkBeispiele(liste, max){
    const zaehler = new Map(), gesehen = new Set();
    liste = liste.filter(f => { const k = f.wi + "|" + f.ziel + "|" + f.kind; if (gesehen.has(k)) return false; gesehen.add(k); return true; });
    liste.forEach(f => { const k = `${f.ziel}/${f.kind}`; zaehler.set(k, (zaehler.get(k) || 0) + 1); });
    const alle = [...zaehler].map(([k, n]) => n > 1 ? `${k} (${n}×)` : k);
    return max && alle.length > max ? alle.slice(0, max) : alle;
}
const dkEsc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

async function diktatAnalysieren(){
    const zielText = document.getElementById("diktat-ziel").value, kindText = document.getElementById("diktat-kind").value;
    const box = document.getElementById("diktat-vorschau");
    if (!zielText.trim() || !kindText.trim()){ box.innerHTML = `<div class="klein-hinweis">Bitte Zieltext und Text des Kindes eintragen.</div>`; return; }
    const kl = dkKlasse();
    if (!kl){
        box.innerHTML = `<div class="afs-warnung">Bitte oben bei den Kinddaten zuerst die <b>Klasse</b> wählen – die Diktatanalyse bewertet die Fehler nach der Klassenstufe.</div>`;
        const sel = document.getElementById("kind-klasse"); sel.scrollIntoView({ behavior: "smooth", block: "center" }); sel.focus();
        return;
    }
    const r = dkAnalyse(zielText, kindText);
    r.klasse = kl;
    window.DK_LETZTE = r;
    dkBogenFuellen(r, zielText, kindText);
    const quote = r.woerter ? Math.round(r.fehlerWoerter / r.woerter * 100) : 0;

    // Übersicht
    let html = `<div class="dk-kopf"><span><b>${r.woerter}</b> Wörter</span><span><b>${r.fehlerWoerter}</b> Fehlerwörter (${quote} %)</span><span><b>${r.fehler.length}</b> Fehler gesamt</span>${r.mitRechtschreibfehler ? `<span><b>${r.lautgetreu} von ${r.mitRechtschreibfehler}</b> falsch geschriebenen Wörtern lautgetreu</span>` : ""}</div>`;
    html += `<table class="dk-tab"><tr><th>Fehlertyp</th><th style="width:44px;">Anzahl</th><th>Beispiele (Ziel/Kind)</th><th style="width:150px;">Klasse ${kl}</th></tr>`;
    DK_EBENEN.forEach(eb => {
        const typen = Object.keys(DK_TYPEN).filter(t => DK_TYPEN[t].e === eb.id && r.fehler.some(f => f.typ === t));
        const summe = r.fehler.filter(f => DK_TYPEN[f.typ].e === eb.id).length;
        html += `<tr class="dk-ebene"><td colspan="2">${eb.label}</td><td colspan="2">${summe ? summe + " Fehler" : "keine Fehler"}</td></tr>`;
        typen.forEach(t => {
            const liste = r.fehler.filter(f => f.typ === t);
            const st = dkStatus(liste, t, kl);
            html += `<tr><td>${DK_TYPEN[t].label}</td><td style="text-align:center;">${liste.length}</td><td>${dkEsc(dkBeispiele(liste).join(", "))}</td><td>${st.art === "ok" ? `<span class="dk-ok">altersgemäß (${st.grund})</span>` : `<span class="dk-auff">${st.text}</span>`}</td></tr>`;
        });
    });
    html += `</table><div class="klein-hinweis" style="margin-top:6px;">Automatische Einordnung – bitte kurz drüberschauen. „Lautgetreu“ = nach Gehör nachvollziehbar geschrieben, nur Rechtschreibregeln nicht beachtet.</div>`;
    // Lernwörter markieren
    const fw = [...new Set(r.fehler.filter(f => f.ziel !== "–").flatMap(f => f.ziel.split(" ")))].sort((a, b) => a.localeCompare(b, "de"));
    if (fw.length) html += `<div class="dk-lern"><div class="lb-titel">Wörter, die in Klasse ${kl} noch nicht sicher geschrieben werden müssen <span>(antippen → Fehler darin zählen als altersgemäß, z. B. Lernwörter wie „Terrasse“)</span></div><div class="lb-chips">${
        fw.map(w => `<label><input type="checkbox" data-lernwort="${dkEsc(w)}"${dkLernwort(w) ? " checked" : ""}><span>${dkEsc(w)}</span></label>`).join("")}</div></div>`;
    box.innerHTML = html;
    box.querySelectorAll("input[data-lernwort]").forEach(cb => cb.addEventListener("change", () => {
        const w = cb.dataset.lernwort.toLowerCase(), liste = new Set(window.DK_AUSNAHMEN || []);
        cb.checked ? liste.add(w) : liste.delete(w);
        window.DK_AUSNAHMEN = [...liste];
        diktatAnalysieren(); // neu bewerten, Text und Bogen aktualisieren
    }));

    // Text fürs Gutachten
    const vorschlag = dkGutachtenText(r, quote);
    const feld = document.getElementById("diktatanalyse");
    const STANDARD = "Die Diktatanalyse bestätigt den Befund auf orthografischer Ebene.";
    const alt = feld.value.trim();
    let art = "ersetzen";
    if (alt && alt !== STANDARD && alt !== window.DK_LETZTER_TEXT && !alt.startsWith("Im Diktat (")){
        art = await frage(feld, "Im Feld „Diktatanalyse“ steht schon eigener Text. Was soll mit dem neuen Text passieren?", ERSETZEN_FRAGE);
        if (art === "nichts") return;
    }
    textSetzen(feld, alt, vorschlag, art);
    window.DK_LETZTER_TEXT = vorschlag;
    if (typeof afsFelderZeigen === "function") afsFelderZeigen(["diktatanalyse"]);
}

document.addEventListener("change", ev => {
    if (!ev.target || !/^afs-stufe-/.test(ev.target.id) || !window.DK_LETZTE) return;
    const t = document.getElementById("diktatanalyse").value.trim();
    if (!t || t === window.DK_LETZTER_TEXT || t.startsWith("Im Diktat (")) diktatAnalysieren();
});

function dkGutachtenText(r, quote){
    const name = (document.getElementById("kind-name").value.trim().split(/\s+/)[0]) || "Das Kind";
    const ist = name;
    const kl = r.klasse || dkKlasse();
    const auff = r.fehler.filter(f => dkZaehlt(f, kl));
    const summe = id => auff.filter(f => DK_TYPEN[f.typ].e === id).length;
    // Beispiele: in den „auffällig“-Sätzen nur die zählenden Fehler, im „altersgemäß“-Satz nur die übrigen
    const bsp = (typen, max = 4) => dkBeispiele(auff.filter(f => typen.includes(f.typ)), max).join(", ");
    const bspOk = (typen, max = 3) => dkBeispiele(r.fehler.filter(f => typen.includes(f.typ) && !dkZaehlt(f, kl)), max).join(", ");
    // nur Fehler, die in dieser Klasse bereits beherrscht werden sollten, werden ausführlich beschrieben
    const hat = t => auff.some(f => f.typ === t);
    const s = [];
    if (!r.fehler.length) return `Im Diktat (${r.woerter} Wörter) verschriftete ${ist} alle Wörter korrekt. Gemessen an der ${kl}. Klasse zeigen sich im vorliegenden Text keine Auffälligkeiten in der Rechtschreibung.`;

    s.push(`Im Diktat (${r.woerter} Wörter) wurden ${r.fehlerWoerter} Wörter fehlerhaft verschriftet; dies entspricht einem Fehleranteil von ${quote} %. Insgesamt wurden ${r.fehler.length} Fehler gezählt. ${auff.length === r.fehler.length ? "Sämtliche Fehler betreffen" : !auff.length ? "Keiner dieser Fehler betrifft" : `${auff.length} davon betreffen`} Bereiche, die in der ${kl}. Klasse in der Regel bereits sicher beherrscht werden.`);

    // Lautgetreuigkeit – abhängig von der Klassenstufe
    if (r.mitRechtschreibfehler){
        const anteil = r.lautgetreu / r.mitRechtschreibfehler, zahl = `Von den ${r.mitRechtschreibfehler} Wörtern mit Rechtschreibfehlern sind ${r.lautgetreu} lautgetreu verschriftet.`;
        if (kl === 1) s.push(anteil >= 0.6
            ? `${zahl} ${ist} verschriftet damit bereits überwiegend nach dem Gehör, was dem Lernstand zu Beginn des Schriftspracherwerbs entspricht.`
            : `${zahl} Die Laut-Buchstaben-Zuordnung ist damit noch nicht gesichert; in der ersten Klasse ist dies noch möglich, sollte im weiteren Verlauf jedoch aufmerksam beobachtet werden.`);
        else if (anteil >= 0.7) s.push(`${zahl} ${ist} verfügt damit weitgehend über die alphabetische Strategie und verschriftet überwiegend nach dem Gehör${kl >= 3 ? `; die orthografischen und morphematischen Regelhaftigkeiten, die in der ${kl}. Klasse bereits erwartet werden, werden jedoch noch nicht sicher berücksichtigt` : ""}.`);
        else if (anteil >= 0.4) s.push(`${zahl} Neben Unsicherheiten bei Rechtschreibregeln zeigen sich damit auch Schwierigkeiten bereits auf der Ebene der Laut-Buchstaben-Zuordnung, die in der ${kl}. Klasse nicht mehr altersgemäß sind.`);
        else s.push(`Lediglich ${r.lautgetreu} der ${r.mitRechtschreibfehler} Wörter mit Rechtschreibfehlern sind lautgetreu verschriftet. Die Mehrzahl der Fehlschreibungen ist bereits auf der Ebene der Laut-Buchstaben-Zuordnung nicht nachvollziehbar; die alphabetische Strategie ist somit noch nicht gesichert, was für die ${kl}. Klasse deutlich unterhalb der Erwartung liegt.`);
    }
    const liste = t => t.join(", ").replace(/, ([^,]*)$/, " und $1");
    // Abgleich mit dem Funktionstest (AFS-Einstufung): stimmen Diktat und Funktionsbereiche überein?
    const afsSt = id => { const el = document.getElementById(`afs-stufe-${id}`); return el ? el.value : ""; };
    // Funktionstest gilt als vorhanden, wenn die AFS-PDF eingelesen wurde oder mindestens ein Bereich von der Vorgabe abweicht
    const afsVorhanden = !!window.AFS_EINGELESEN || AFS_BEREICHE.some(b => afsSt(b.id) && afsSt(b.id) !== "nicht");
    const afsBekannt = id => afsVorhanden && ["erforderlich", "ratsam", "nicht"].includes(afsSt(id));
    const afsAuff = id => ["erforderlich", "ratsam"].includes(afsSt(id));
    const aufmAuff = !!(window.AFS_EINGELESEN && window.AFS_EINGELESEN.aufmerksamkeit && window.AFS_EINGELESEN.aufmerksamkeit.some(x => !x.voll));
    const aufmZusatz = aufmAuff ? " Zusätzlich dürfte die im Funktionstest festgestellte zeitweise Unaufmerksamkeit hierzu beitragen." : "";
    // Lautebene – Serialität
    if (hat("auslassung") || hat("hinzu") || hat("umstellung")){
        let satz = `Auf der Lautebene zeigen sich Auslassungen, Hinzufügungen bzw. Umstellungen von Buchstaben (z. B. ${bsp(["auslassung", "hinzu", "umstellung"])}).`;
        const aS = afsAuff("akser"), oS = afsAuff("optser");
        if (!afsBekannt("akser") && !afsBekannt("optser")) satz += ` Dies weist auf Unsicherheiten in der Serialität hin, also im Erfassen der Reihenfolge von Lauten bzw. Buchstaben innerhalb eines Wortes.`;
        else if (aS && oS) satz += ` Dies steht im Einklang mit den im Funktionstest festgestellten Auffälligkeiten in der akustischen und optischen Serialität.`;
        else if (aS) satz += ` Dies steht im Einklang mit der im Funktionstest auffälligen akustischen Serialität, also dem Erfassen der Lautfolge innerhalb eines Wortes.`;
        else if (oS) satz += ` Da die akustische Serialität im Funktionstest unauffällig war, die optische Serialität jedoch nicht, sind diese Fehler weniger auf ein unsicheres Erfassen der Lautfolge zurückzuführen als vielmehr auf eine noch nicht sicher gespeicherte Buchstabenfolge im Wortbild.${aufmZusatz}`;
        else satz += ` Obwohl die Serialität im Funktionstest sowohl akustisch als auch optisch unauffällig war, treten diese Fehler im Diktat auf. Sie sind daher ${aufmAuff ? "im Zusammenhang mit der festgestellten zeitweisen Unaufmerksamkeit sowie " : ""}im Zusammenhang mit der Mehrfachbelastung beim Schreiben zu sehen, bei der Hören, Erinnern und Verschriften gleichzeitig koordiniert werden müssen (Intermodalität).`;
        s.push(satz);
    }
    // Lautebene – klangähnliche Konsonanten ↔ akustische Differenzierung
    if (hat("konsonant")){
        let satz = `Klangähnliche Konsonanten werden verwechselt (z. B. ${bsp(["konsonant"])})`;
        if (!afsBekannt("akdiff")) satz += `, was auf eine noch unsichere akustische Differenzierung hindeutet.`;
        else if (afsAuff("akdiff")) satz += `, was mit der im Funktionstest auffälligen akustischen Differenzierung übereinstimmt.`;
        else satz += `. Da die akustische Differenzierung im Funktionstest unauffällig war, zeigt sich die Unsicherheit vor allem beim Übertragen des Gehörten in Schrift unter Schreibbedingungen.`;
        s.push(satz);
    }
    if (hat("vokal")) s.push(`${hat("auslassung") || hat("hinzu") || hat("umstellung") || hat("konsonant") ? "Darüber hinaus treten" : "Auf der Lautebene treten"} Vokalverwechslungen auf (z. B. ${bsp(["vokal"])}).`);
    // Spiegelbuchstaben ↔ Raumorientierung / Körperschema
    if (hat("spiegel")){
        let satz = `Spiegelbildliche Buchstaben werden verwechselt (z. B. ${bsp(["spiegel"])})`;
        if (!afsBekannt("raum") && !afsBekannt("koerper")) satz += `, was auf Unsicherheiten in der Raumlage-Wahrnehmung hinweist.`;
        else if (afsAuff("raum") || afsAuff("koerper")) satz += `, was mit den im Funktionstest festgestellten Auffälligkeiten in der Raumorientierung übereinstimmt.`;
        else satz += `. Da Raumorientierung und Körperschema im Funktionstest unauffällig waren, sind diese Verwechslungen eher auf eine noch nicht sicher gespeicherte Buchstabenform zurückzuführen.${aufmZusatz}`;
        s.push(satz);
    }
    // formähnliche Buchstaben ↔ optische Differenzierung
    if (hat("optisch")){
        let satz = `Formähnliche Buchstaben werden verwechselt (z. B. ${bsp(["optisch"])})`;
        if (!afsBekannt("optdiff")) satz += `, was auf eine unsichere optische Differenzierung hinweist.`;
        else if (afsAuff("optdiff")) satz += `, was mit der im Funktionstest auffälligen optischen Differenzierung übereinstimmt.`;
        else satz += `. Da die optische Differenzierung im Funktionstest unauffällig war, ist hier eher von Flüchtigkeit beim Schreiben auszugehen.${aufmZusatz}`;
        s.push(satz);
    }
    if (hat("ersetzung")) s.push(`Vereinzelt kommt es zu weiteren Buchstabenersetzungen (z. B. ${bsp(["ersetzung"], 3)}).`);
    // Orthografie
    { const t = [];
      if (hat("schaerfung")) t.push(`der Kennzeichnung kurzer Vokale durch Doppelkonsonanten bzw. tz/ck (z. B. ${bsp(["schaerfung"])})`);
      if (hat("dehnung")) t.push(`der Kennzeichnung langer Vokale (z. B. ${bsp(["dehnung"])})`);
      if (hat("slaut")) t.push(`der Schreibung der s-Laute (z. B. ${bsp(["slaut"])})`);
      if (hat("diphthong")) t.push(`der Schreibung der Doppellaute (z. B. ${bsp(["diphthong"])})`);
      if (hat("merk")) t.push(`Merkschreibungen (z. B. ${bsp(["merk"])})`);
      if (hat("gleitlaut")) t.push(`lautnahen Schreibungen, bei denen gesprochene Übergangslaute mitverschriftet werden (z. B. ${bsp(["gleitlaut"])})`);
      if (t.length) s.push(`Im orthografischen Bereich bestehen Unsicherheiten bei ${liste(t)}.`);
      if ((hat("dehnung") || hat("merk") || hat("slaut")) && afsBekannt("optged")){
          if (afsAuff("optged")) s.push(`Insbesondere die Unsicherheiten bei Schreibungen, die sich vor allem über das Einprägen von Wortbildern sichern (Dehnung, s-Laute, Merkschreibungen), passen zu dem im Funktionstest auffälligen optischen Gedächtnis.`);
          else s.push(`Da das optische Gedächtnis im Funktionstest unauffällig war, sind die Unsicherheiten bei Dehnungs- und Merkschreibungen eher auf noch fehlendes Regelwissen als auf eine Schwäche im Einprägen von Wortbildern zurückzuführen.`);
      }
      if (hat("schaerfungX") || hat("dehnungX")) s.push(`Vereinzelt werden Rechtschreibregeln übergeneralisiert, also auch dort angewandt, wo sie nicht gelten (z. B. ${bsp(["schaerfungX", "dehnungX"])}).`); }
    // Morphematik
    { const t = [];
      if (hat("auslaut")) t.push(`der Auslautverhärtung (z. B. ${bsp(["auslaut"])})`);
      if (hat("umlaut")) t.push(`der Ableitung von Umlauten aus dem Wortstamm (z. B. ${bsp(["umlaut"])})`);
      if (hat("endung")) t.push(`der vollständigen Verschriftung von Wortendungen (z. B. ${bsp(["endung"])})`);
      if (t.length) s.push(`Auf der Ebene der Wortbausteine zeigen sich Unsicherheiten bei ${liste(t)}; das Ableiten der Schreibung aus verwandten Wörtern bzw. Wortformen gelingt noch nicht zuverlässig.`); }
    // Wortübergreifend
    { const t = [];
      if (hat("satzanfang")) t.push(`der Großschreibung am Satzanfang (z. B. ${bsp(["satzanfang"])})`);
      if (hat("gross")) t.push(`der Großschreibung von Nomen und Namen (z. B. ${bsp(["gross"])})`);
      if (hat("klein")) t.push(`der Kleinschreibung (z. B. ${bsp(["klein"])})`);
      if (hat("grenze")) t.push(`der Wortgrenzen (z. B. ${bsp(["grenze"])})`);
      if (t.length) s.push(`Wortübergreifend fallen Schwierigkeiten bei ${liste(t)} auf.`);
      if (hat("wortfehlt") || hat("wortzuviel")) s.push(`Zudem wurden ${hat("wortfehlt") ? "einzelne Wörter ausgelassen" : ""}${hat("wortfehlt") && hat("wortzuviel") ? " bzw. " : ""}${hat("wortzuviel") ? "Wörter hinzugefügt" : ""} (${bsp(["wortfehlt", "wortzuviel"])}), was auf eine zeitweise verminderte Aufmerksamkeit beim Schreiben hindeuten kann.`); }
    // Fehler, die in dieser Klasse noch altersgemäß sind, zusammenfassend erwähnen
    const nochOk = [...new Set(r.fehler.filter(f => !dkZaehlt(f, kl)).map(f => f.typ))];
    if (nochOk.length){
        const namen = { gleitlaut: "lautnahen Schreibungen", spiegel: "Spiegelbuchstaben", auslassung: "Auslassungen", hinzu: "Hinzufügungen", umstellung: "Umstellungen", konsonant: "Konsonantenverwechslungen", vokal: "Vokalverwechslungen", optisch: "Verwechslungen formähnlicher Buchstaben", ersetzung: "Buchstabenersetzungen", diphthong: "Doppellaute", endung: "Wortendungen", satzanfang: "Großschreibung am Satzanfang", grenze: "Wortgrenzen", wortfehlt: "ausgelassene Wörter", wortzuviel: "hinzugefügte Wörter", gross: "Großschreibung von Nomen", klein: "Kleinschreibung", schaerfung: "Doppelkonsonanten", dehnung: "Dehnungszeichen", auslaut: "Auslautverhärtung", umlaut: "Umlautschreibung", schaerfungX: "übergeneralisierte Doppelkonsonanten", dehnungX: "übergeneralisierte Dehnungszeichen", slaut: "s-Lauten", merk: "Merkschreibungen" };
        s.push(`Fehler bei ${liste(nochOk.map(t => namen[t]))} (z. B. ${bspOk(nochOk)}) entsprechen dagegen dem Lernstand der ${kl}. Klasse bzw. betreffen Wörter, deren Schreibung in dieser Klassenstufe noch nicht sicher erwartet wird, und sind nicht als auffällig zu werten.`);
    }
    // Schwerpunkt (nur aus den nicht altersgemäßen Fehlern)
    const ebenen = DK_EBENEN.map(e => ({ ...e, n: summe(e.id) })).sort((x, y) => y.n - x.n);
    const SP = { A: "auf der Lautebene, also bei der Zuordnung von Lauten zu Buchstaben", O: "im Bereich der orthografischen Regeln", M: "im Bereich der Wortbausteine und Ableitungen", W: "bei der Groß- und Kleinschreibung" };
    if (ebenen[0].n && ebenen[0].n > (ebenen[1] ? ebenen[1].n : 0)) s.push(`Gemessen an der Klassenstufe liegt der Fehlerschwerpunkt ${SP[ebenen[0].id]}.`);
    else if (!auff.length) s.push(`Gemessen an der ${kl}. Klasse ist die Rechtschreibleistung im vorliegenden Diktat damit insgesamt altersgemäß.`);
    const sym = window.AFS_EINGELESEN && window.AFS_EINGELESEN.symptom && window.AFS_EINGELESEN.symptom.stufe;
    if (auff.length && (sym === "erforderlich" || sym === "ratsam")) s.push(`Die Diktatanalyse bestätigt damit den Befund des Symptomtests auf orthografischer Ebene.`);
    return s.join(" ");
}

// ---------------------------
// Baukasten Symptomtest: Lesen und Schreiben getrennt einstufen
// ---------------------------
const SB_GRUPPEN = [
    { id: "lesen", titel: "Lesen", art: "eins", optionen: [
        { l: "noch nicht möglich", wert: 3, kurz: "noch nicht möglich" },
        { l: "deutlich unterdurchschnittlich", wert: 2, kurz: "deutlich unterdurchschnittlich" },
        { l: "leicht unterdurchschnittlich", wert: 1, kurz: "leicht unterdurchschnittlich" },
        { l: "altersgemäß", wert: 0, kurz: "altersgemäß" },
    ]},
    { id: "schreiben", titel: "Schreiben", art: "eins", optionen: [
        { l: "kaum möglich", wert: 3, kurz: "kaum möglich" },
        { l: "deutlich unterdurchschnittlich", wert: 2, kurz: "deutlich unterdurchschnittlich" },
        { l: "leicht unterdurchschnittlich", wert: 1, kurz: "leicht unterdurchschnittlich" },
        { l: "altersgemäß", wert: 0, kurz: "altersgemäß" },
    ]},
    { id: "lesendetail", titel: "Beim Lesen außerdem", art: "mehr", optionen: [
        { l: "liest langsam, versteht aber", t: "Das Lesen erfolgt zwar verlangsamt, der Sinn des Gelesenen wird jedoch weitgehend erfasst." },
        { l: "liest flüssig, versteht wenig", t: "Trotz recht flüssigem Lesen wird der Inhalt nur unzureichend erfasst." },
        { l: "erliest mühsam Wort für Wort", t: "Wörter werden mühsam und einzeln erlesen, ein zusammenhängender Lesefluss entsteht nicht." },
    ]},
    { id: "schreibdetail", titel: "Beim Schreiben außerdem", art: "mehr", optionen: [
        { l: "lautorientiert, aber kaum lesbar", t: "{N} versucht, nach dem Gehör zu verschriften; die Schreibungen sind jedoch für andere kaum lesbar und nicht nachvollziehbar." },
        { l: "schreibt lautgetreu", t: "Die Schreibungen sind überwiegend lautgetreu und damit nachvollziehbar; Rechtschreibregeln werden jedoch kaum berücksichtigt." },
        { l: "Abschreiben gelingt besser", t: "Das Abschreiben gelingt deutlich besser als das freie bzw. diktierte Schreiben." },
        { l: "schreibt sehr langsam", t: "Das Schreibtempo ist deutlich verlangsamt." },
        { l: "Schriftbild schwer lesbar", t: "Das Schriftbild ist unregelmäßig und erschwert das Lesen des Geschriebenen zusätzlich." },
        { l: "vermeidet Schreiben", t: "Schreibanlässen wird nach Möglichkeit ausgewichen." },
    ]},
];
(function symptomBausteineAufbauen(){
    const box = document.getElementById("sb-felder"); if (!box) return;
    box.innerHTML = SB_GRUPPEN.map(g => `<div class="lb-gruppe"><div class="lb-titel">${g.titel}${g.art === "mehr" ? ' <span>(optional, mehrere möglich)</span>' : ""}</div><div class="lb-chips">${
        g.optionen.map((o, i) => `<label><input type="checkbox" id="sb-${g.id}-${i}" data-gruppe="${g.id}" data-art="${g.art}"><span>${o.l}</span></label>`).join("")}</div></div>`).join("");
    box.addEventListener("change", ev => {
        const el = ev.target; if (!el.dataset || el.dataset.art !== "eins" || !el.checked) return;
        box.querySelectorAll(`input[data-gruppe="${el.dataset.gruppe}"]`).forEach(x => { if (x !== el) x.checked = false; });
    });
})();
function sbGewaehlt(gid){ const g = SB_GRUPPEN.find(x => x.id === gid); return g.optionen.filter((o, i) => { const el = document.getElementById(`sb-${gid}-${i}`); return el && el.checked; }); }
function symptomBausteineLeeren(){
    document.querySelectorAll("#sb-felder input").forEach(x => x.checked = false);
    document.getElementById("sb-status").textContent = "";
    document.dispatchEvent(new Event("input"));
}
function symptomTextErzeugen(){
    const kl = dkKlasse();
    const N = (document.getElementById("kind-name").value.trim().split(/\s+/)[0]) || "Das Kind";
    const L = sbGewaehlt("lesen")[0], S = sbGewaehlt("schreiben")[0];
    if (!L && !S) return "";
    const fuer = kl ? ` für die ${kl}. Klasse` : "";
    const s = [];
    const lesenSatz = o => o.wert === 3 ? `Im Lesen kann ${N} bislang nur einzelne Buchstaben bzw. kurze Wörter erlesen; das Erlesen von Sätzen und Texten ist noch nicht möglich.`
        : o.wert === 0 ? `Die Leseleistung ist${fuer} altersgemäß.`
        : `Die Leseleistung liegt${fuer} ${o.wert === 2 ? "deutlich" : "leicht"} unterhalb der Erwartung.`;
    const schreibSatz = o => o.wert === 3 ? `Ein freies bzw. diktiertes Schreiben ist ${N === "Das Kind" ? "dem Kind" : N} bislang kaum möglich; verschriftet werden allenfalls einzelne Buchstaben oder kurze, bekannte Wörter.`
        : o.wert === 0 ? `Die Schreibleistung ist${fuer} altersgemäß.`
        : `Die Schreibleistung liegt${fuer} ${o.wert === 2 ? "deutlich" : "leicht"} unterhalb der Erwartung.`;

    // Einleitung je nach Leistungsbild
    const beideSchwach = L && S && L.wert >= 2 && S.wert >= 2;
    if (L && S){
        if (beideSchwach) s.push(`Der Symptomtest Lesen/Schreiben ergab sowohl im Lesen als auch im Schreiben ${L.wert === 3 || S.wert === 3 ? "erheblich" : "deutlich"} unterdurchschnittliche Leistungen mit ausgeprägtem Förderbedarf in beiden Bereichen.`);
        else if (L.wert === 0 && S.wert === 0) s.push(`Der Symptomtest Lesen/Schreiben erbrachte sowohl im Lesen als auch im Schreiben ein altersgemäßes Ergebnis.`);
        else if (L.wert === 1 && S.wert === 1) s.push(`Der Symptomtest Lesen/Schreiben ergab im Lesen und im Schreiben${fuer} leicht unterdurchschnittliche Leistungen.`);
        else s.push(`Der Symptomtest Lesen/Schreiben zeigt ein unterschiedliches Leistungsbild in den beiden Bereichen.`);
        if (L.wert !== S.wert || L.wert === 3) { s.push(lesenSatz(L)); s.push(schreibSatz(S)); }
    } else {
        const satz = L ? lesenSatz(L) : schreibSatz(S);
        s.push(satz.replace(/^Die (Lese|Schreib)leistung (ist|liegt)/, "Im Symptomtest $2 die $1leistung").replace(/^Im (Lesen) kann/, "Im Symptomtest kann").replace(/^Ein freies/, "Im Symptomtest zeigt sich: Ein freies"));
    }
    sbGewaehlt("lesendetail").forEach(o => s.push(o.t.replace(/\{N\}/g, N)));
    sbGewaehlt("schreibdetail").forEach(o => s.push(o.t.replace(/\{N\}/g, N)));

    // Schwerpunkt
    if (L && S){
        if (S.wert > L.wert && L.wert <= 1) s.push(`Die Schwierigkeiten betreffen damit vorrangig das Schreiben${L.wert === 0 ? ", während das Lesen weitgehend gesichert ist" : ""}; der Förderschwerpunkt liegt im Bereich der Rechtschreibung.`);
        else if (L.wert > S.wert && S.wert <= 1) s.push(`Die Schwierigkeiten betreffen damit vorrangig das Lesen${S.wert === 0 ? ", während das Schreiben weitgehend altersgemäß gelingt" : ""}; der Förderschwerpunkt liegt im Bereich des Lesens.`);
    }
    // Bezug zur Funktionsebene
    const auff = (L && L.wert) || (S && S.wert);
    const funktionAuff = afsEinstufungLesen().some(b => b.stufe === "erforderlich" || b.stufe === "ratsam");
    if (auff && funktionAuff) s.push(`Der Befund bestätigt die auf Funktionsebene festgestellten Auffälligkeiten damit auch auf symptomatischer Ebene.`);
    return s.join(" ");
}
async function symptomTextEinfuegen(){
    const status = document.getElementById("sb-status");
    if (!dkKlasse()){
        status.innerHTML = `<span style="color:#a3412f;">Bitte oben bei den Kopfdaten zuerst die Klasse wählen.</span>`;
        const sel = document.getElementById("kind-klasse"); sel.scrollIntoView({ behavior: "smooth", block: "center" }); sel.focus(); return;
    }
    const text = symptomTextErzeugen();
    if (!text){ status.textContent = "Bitte mindestens Lesen oder Schreiben einstufen."; return; }
    const feld = document.getElementById("symptomtest-ergebnis"), alt = feld.value.trim();
    // automatisch erzeugte Texte (Baukasten oder AFS-Auswertung) dürfen ohne Rückfrage ersetzt werden
    const automatisch = alt === window.SB_LETZTER_TEXT || /^(Auch der Symptomtest Lesen\/Schreiben|Der Symptomtest Lesen\/Schreiben|Im Symptomtest Lesen\/Schreiben)/.test(alt);
    let art = "ersetzen";
    if (alt && !automatisch){
        art = await frage(status, "Im Feld „Symptomtest Lesen/Schreiben“ steht schon eigener Text. Was soll mit dem neuen Text passieren?", ERSETZEN_FRAGE);
        if (art === "nichts") return;
    }
    textSetzen(feld, alt, text, art);
    window.SB_LETZTER_TEXT = text;
    status.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#557428;"></i> Text ${art === "anhaengen" ? "unten angehängt" : "eingefügt"} (${new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit" })})`;
    afsFelderZeigen(["symptomtest-ergebnis"]);
}

// ---------------------------
// Empfehlung schulische Unterstützung: erster Satz füllt sich automatisch
// (Name, betroffene Bereiche aus dem Symptomtest-Baukasten, Wahrnehmungsbereiche aus der AFS-Einstufung)
// ---------------------------
const SU_VORLAGEN = ["Auf Grundlage der vorliegenden pädagogischen Förderdiagnostik zeigen sich bei [Name] nachvollziehbare und dokumentierte Schwierigkeiten insbesondere im ...-Bereich sowie im Bereich der zugrunde liegenden ... Wahrnehmungsleistung.", "Auf Grundlage der vorliegenden pädagogischen Förderdiagnostik sind bei [Name] nachvollziehbare und dokumentierte Beeinträchtigungen insbesondere im ...-Bereich sowie im Bereich der zugrunde liegenden ... Wahrnehmungsleistung festzustellen.", "Auf Grundlage der vorliegenden pädagogischen Förderdiagnostik zeigt sich bei [Name] ein nachvollziehbarer und dokumentierter Förderbedarf insbesondere im ...-Bereich sowie im Bereich der zugrunde liegenden ... Wahrnehmungsleistung."];
function suErsterSatz(){
    const L = sbGewaehlt("lesen")[0], S = sbGewaehlt("schreiben")[0];
    const lAuff = L ? L.wert > 0 : null, sAuff = S ? S.wert > 0 : null;
    let bereich = "Lese- und Rechtschreibbereich";
    if (lAuff === false && sAuff) bereich = "Rechtschreibbereich";
    else if (sAuff === false && lAuff) bereich = "Lesebereich";
    else if (lAuff === null && sAuff) bereich = "Rechtschreibbereich";
    else if (sAuff === null && lAuff) bereich = "Lesebereich";
    const ein = afsEinstufungLesen().filter(b => b.stufe === "erforderlich" || b.stufe === "ratsam");
    const adj = { optisch: "optischen", akustisch: "akustischen", raum: "räumlichen" };
    const gruppen = [...new Set(ein.map(b => b.gruppe))].map(g => adj[g]);
    const wahrnehmung = gruppen.length ? ` sowie im Bereich der zugrunde liegenden ${gruppen.join(", ").replace(/, ([^,]*)$/, " und $1")} Wahrnehmungsleistung` : "";
    return `Auf Grundlage der vorliegenden pädagogischen Förderdiagnostik zeigt sich bei ${vorname()} ein nachvollziehbarer und dokumentierter Förderbedarf insbesondere im ${bereich}${wahrnehmung}.`;
}
function suAktualisieren(){
    const feld = document.getElementById("schulische-unterstuetzung"); if (!feld) return;
    const teile = feld.value.split("\n"), erste = teile[0].trim();
    // nur ersetzen, solange der Satz noch die Vorlage bzw. der zuletzt automatisch erzeugte ist
    if (!SU_VORLAGEN.includes(erste) && erste !== window.SU_LETZTER_SATZ && !/^Auf Grundlage der vorliegenden pädagogischen Förderdiagnostik (sind|zeigen sich|zeigt sich) bei \S+ (ein )?nachvollziehbare[r]? und dokumentierte[r]? (Beeinträchtigungen|Schwierigkeiten|Förderbedarf) insbesondere im (Lese- und Rechtschreib|Rechtschreib|Lese)bereich( sowie im Bereich der zugrunde liegenden [a-zäöüß ,]+ Wahrnehmungsleistung)?( festzustellen)?\.$/.test(erste)) return;
    const neu = suErsterSatz();
    if (neu === erste) return;
    teile[0] = neu; feld.value = teile.join("\n").replace(/aufgrund der festgestellten (Beeinträchtigungen|Schwierigkeiten)/, "aufgrund des festgestellten Förderbedarfs"); window.SU_LETZTER_SATZ = neu;
}
(function suStart(){
    let t = null;
    const bald = ev => { if (ev && ev.target && ev.target.id === "schulische-unterstuetzung") return; clearTimeout(t); t = setTimeout(suAktualisieren, 300); };
    document.addEventListener("input", bald); document.addEventListener("change", bald);
    setInterval(suAktualisieren, 2000); // fängt auch automatisch gesetzte Einstufungen (AFS-PDF) ab
    suAktualisieren();
})();

// ---------------------------
// Baukasten Leseanalyse: Beobachtungen anklicken → Text passend zur Klassenstufe
// ---------------------------
const LB_GRUPPEN = [
    { id: "technik", titel: "Lesetechnik", art: "eins", optionen: [
        { l: "buchstabierend", stufe: 1, t: "{N} erliest Wörter überwiegend buchstabierend, also Laut für Laut; das Zusammenschleifen der Laute zu einem Wort gelingt nur mit Mühe." },
        { l: "lautierend, schleift mühsam zusammen", stufe: 1.5, t: "{N} liest lautierend und verbindet die Laute erst nach mehreren Anläufen zu einem Wort." },
        { l: "silbenweise", stufe: 2, t: "{N} liest überwiegend Silbe für Silbe." },
        { l: "wortweise, stockt bei langen Wörtern", stufe: 3, t: "{N} liest kurze, bekannte Wörter bereits wortweise; bei längeren oder unbekannten Wörtern erfolgt ein Rückfall in das silbenweise Erlesen, der Lesefluss gerät ins Stocken." },
        { l: "flüssig", stufe: 4, t: "{N} liest flüssig und überwiegend wortweise." },
    ]},
    { id: "tempo", titel: "Lesetempo", art: "eins", optionen: [
        { l: "deutlich verlangsamt", wert: 2, t: "Das Lesetempo ist deutlich verlangsamt." },
        { l: "leicht verlangsamt", wert: 1, t: "Das Lesetempo ist leicht verlangsamt." },
        { l: "altersgemäß", wert: 0, t: "Das Lesetempo ist altersgemäß." },
        { l: "überhastet", wert: 1, t: "Das Lesetempo ist überhastet, wodurch Fehler entstehen, die bei langsamerem Lesen vermeidbar wären." },
    ]},
    { id: "fehler", titel: "Lesefehler", art: "mehr", optionen: [
        { l: "Buchstaben/Silben ausgelassen", t: "Auslassungen von Buchstaben oder Silben" },
        { l: "Buchstaben hinzugefügt", t: "Hinzufügungen von Buchstaben" },
        { l: "b/d u. Ä. verwechselt", t: "Verwechslungen formähnlicher Buchstaben (z. B. b/d)" },
        { l: "Buchstabenfolge vertauscht", t: "Umstellungen der Buchstabenfolge" },
        { l: "Wörter erraten", t: "das Erraten von Wörtern anhand des Wortanfangs" },
        { l: "Endungen falsch", t: "Fehler bei Wortendungen" },
        { l: "Wörter ausgelassen", t: "das Auslassen ganzer Wörter" },
        { l: "in der Zeile verrutscht", t: "Zeilensprünge bzw. ein Verrutschen in der Zeile" },
        { l: "Wiederholungen", t: "Wiederholungen von Wörtern oder Satzteilen" },
    ]},
    { id: "kontrolle", titel: "Selbstkontrolle", art: "eins", optionen: [
        { l: "korrigiert sich oft selbst", wert: 0, t: "Fehler werden häufig selbstständig bemerkt und korrigiert." },
        { l: "korrigiert sich gelegentlich", wert: 1, t: "Fehler werden nur gelegentlich selbst bemerkt und korrigiert." },
        { l: "bemerkt Fehler kaum", wert: 2, t: "Fehler werden kaum bemerkt; auch sinnentstellende Verlesungen werden ohne Korrektur übergangen." },
    ]},
    { id: "betonung", titel: "Betonung & Satzzeichen", art: "eins", optionen: [
        { l: "monoton, Satzzeichen übergangen", wert: 2, t: "Die Betonung ist monoton, Satzzeichen werden nicht beachtet." },
        { l: "teilweise betont", wert: 1, t: "Satzzeichen werden teilweise beachtet, die Betonung ist jedoch noch wenig sinngestaltend." },
        { l: "sinngemäß betont", wert: 0, t: "Das Lesen erfolgt sinngemäß betont, Satzzeichen werden beachtet." },
    ]},
    { id: "verstehen", titel: "Textverständnis", art: "eins", optionen: [
        { l: "kann nichts wiedergeben", wert: 3, t: "{N} kann den Inhalt des Gelesenen nicht wiedergeben; die Aufmerksamkeit wird weitgehend vom Entschlüsseln der einzelnen Wörter beansprucht." },
        { l: "einzelne Details", wert: 2, t: "{N} kann nur einzelne Details des Gelesenen wiedergeben, inhaltliche Zusammenhänge werden nicht erfasst." },
        { l: "Kernaussagen", wert: 1, t: "{N} kann die wesentlichen Inhalte des Gelesenen wiedergeben." },
        { l: "sicher & vollständig", wert: 0, t: "Das Textverständnis ist sicher; Fragen zum Text werden vollständig beantwortet." },
    ]},
    { id: "verhalten", titel: "Verhalten beim Lesen", art: "mehr", optionen: [
        { l: "Finger als Zeilenhilfe", t: "den Finger als Zeilenhilfe nutzt" },
        { l: "angestrengt, ermüdet rasch", t: "angestrengt wirkt und rasch ermüdet" },
        { l: "weicht aus / wenig Lust", t: "Vermeidungsverhalten zeigt" },
        { l: "spricht leise vor", t: "Wörter vor dem lauten Lesen leise vorspricht" },
        { l: "Konzentration lässt nach", t: "zum Ende des Textes zunehmend unkonzentriert liest" },
    ]},
];
// Erwartete Lesetechnik je Klasse (Stufe s. o.): Kl. 1 lautierend, Kl. 2 silbenweise, Kl. 3 wortweise, ab Kl. 4 flüssig
const LB_ERWARTET = kl => kl <= 1 ? 1.5 : kl === 2 ? 2 : kl === 3 ? 3 : 4;

(function leseBausteineAufbauen(){
    const box = document.getElementById("lb-felder"); if (!box) return;
    box.innerHTML = LB_GRUPPEN.map(g => `<div class="lb-gruppe"><div class="lb-titel">${g.titel}${g.art === "mehr" ? ' <span>(mehrere möglich)</span>' : ""}</div><div class="lb-chips">${
        g.optionen.map((o, i) => `<label><input type="checkbox" id="lb-${g.id}-${i}" data-gruppe="${g.id}" data-art="${g.art}"><span>${o.l}</span></label>`).join("")}</div></div>`).join("");
    // „eins“-Gruppen: nur ein Chip aktiv, nochmal tippen hebt auf
    box.addEventListener("change", ev => {
        const el = ev.target; if (!el.dataset || el.dataset.art !== "eins" || !el.checked) return;
        box.querySelectorAll(`input[data-gruppe="${el.dataset.gruppe}"]`).forEach(x => { if (x !== el) x.checked = false; });
    });
})();
function lbGewaehlt(gid){ const g = LB_GRUPPEN.find(x => x.id === gid); return g.optionen.filter((o, i) => { const el = document.getElementById(`lb-${gid}-${i}`); return el && el.checked; }); }
function leseBausteineLeeren(){
    document.querySelectorAll("#lb-felder input").forEach(x => x.checked = false);
    ["lb-woerter", "lb-zeit", "lb-fehler", "lb-beispiele"].forEach(id => document.getElementById(id).value = "");
    document.getElementById("lb-status").textContent = "";
    document.dispatchEvent(new Event("input"));
}
function leseTextErzeugen(){
    const kl = parseInt(document.getElementById("kind-klasse").value, 10) || 0;
    const N = (document.getElementById("kind-name").value.trim().split(/\s+/)[0]) || "Das Kind";
    const ersetze = t => t.replace(/\{N\}/g, N);
    const liste = a => a.join(", ").replace(/, ([^,]*)$/, " sowie $1");
    const s = ["Im Lesetest wurde ein der Klassenstufe angemessener Text laut vorgelesen."];
    let auffaellig = 0, deutlich = 0;

    const technik = lbGewaehlt("technik")[0];
    if (technik){
        s.push(ersetze(technik.t));
        const soll = LB_ERWARTET(kl);
        if (technik.stufe < soll){ s.push(`Für die ${kl}. Klasse ist die Lesetechnik damit nicht altersgemäß.`); auffaellig++; if (soll - technik.stufe >= 1.5) deutlich++; }
        else if (kl <= 2 && technik.stufe <= 2) s.push(`Dies entspricht dem Lernstand der ${kl}. Klasse.`);
    }
    const tempo = lbGewaehlt("tempo")[0];
    if (tempo){ s.push(tempo.t); if (tempo.wert) auffaellig++; if (tempo.wert === 2) deutlich++; }

    const w = parseInt(document.getElementById("lb-woerter").value, 10), z = parseInt(document.getElementById("lb-zeit").value, 10), f = parseInt(document.getElementById("lb-fehler").value, 10);
    if (w > 0 && z > 0){
        const min = Math.floor(z / 60), sek = z % 60, zeit = min ? `${min} Minute${min > 1 ? "n" : ""}${sek ? ` und ${sek} Sekunden` : ""}` : `${sek} Sekunden`;
        s.push(`Für den Text mit ${w} Wörtern wurden ${zeit} benötigt; dies entspricht etwa ${Math.round(w / z * 60)} Wörtern pro Minute.`);
    }
    if (w > 0 && f >= 0 && !isNaN(f)) s.push(`Dabei traten ${f} Lesefehler auf (${Math.round(f / w * 100)} % der Wörter).`);
    else if (f >= 0 && !isNaN(f)) s.push(`Dabei traten ${f} Lesefehler auf.`);

    const fehler = lbGewaehlt("fehler");
    const bsp = document.getElementById("lb-beispiele").value.trim();
    if (fehler.length){ s.push(`Als Fehlerarten zeigen sich ${liste(fehler.map(o => o.t))}${bsp ? ` (z. B. ${bsp})` : ""}.`); if (kl >= 2) auffaellig++; if (fehler.length >= 4 && kl >= 2) deutlich++; }
    else if (bsp) s.push(`Verlesungen zeigen sich beispielsweise bei ${bsp}.`);

    const kontrolle = lbGewaehlt("kontrolle")[0]; if (kontrolle){ s.push(kontrolle.t); if (kontrolle.wert === 2) auffaellig++; }
    const betonung = lbGewaehlt("betonung")[0]; if (betonung){ s.push(betonung.t); if (betonung.wert === 2 && kl >= 3) auffaellig++; }
    const verstehen = lbGewaehlt("verstehen")[0]; if (verstehen){ s.push(ersetze(verstehen.t)); if (verstehen.wert >= 2) auffaellig++; if (verstehen.wert === 3) deutlich++; }
    const verhalten = lbGewaehlt("verhalten");
    if (verhalten.length) s.push(`Während des Lesens fällt auf, dass ${N === "Das Kind" ? "das Kind" : N} ${liste(verhalten.map(o => o.t))}.`);

    if (s.length > 1){
        if (deutlich >= 2 || (deutlich && auffaellig >= 3)) s.push(`Insgesamt liegt die Leseleistung deutlich unterhalb der Erwartung für die ${kl}. Klasse.`);
        else if (auffaellig >= 2) s.push(`Insgesamt liegt die Leseleistung unterhalb der Erwartung für die ${kl}. Klasse.`);
        else if (auffaellig === 1) s.push(`Insgesamt ist die Leseleistung in Teilbereichen noch nicht altersgemäß.`);
        else s.push(`Insgesamt entspricht die Leseleistung der Erwartung für die ${kl}. Klasse.`);
    }
    return s.length > 1 ? s.join(" ") : "";
}
async function leseTextEinfuegen(){
    const status = document.getElementById("lb-status");
    if (!(parseInt(document.getElementById("kind-klasse").value, 10) || 0)){
        status.innerHTML = `<span style="color:#a3412f;">Bitte oben bei den Kopfdaten zuerst die Klasse wählen.</span>`;
        const sel = document.getElementById("kind-klasse"); sel.scrollIntoView({ behavior: "smooth", block: "center" }); sel.focus(); return;
    }
    const text = leseTextErzeugen();
    if (!text){ status.textContent = "Bitte zuerst mindestens einen Baustein anklicken."; return; }
    const feld = document.getElementById("lesetest"), alt = feld.value.trim();
    let art = "ersetzen";
    if (alt && alt !== window.LB_LETZTER_TEXT && !alt.startsWith("Im Lesetest wurde ein der Klassenstufe")){
        art = await frage(status, "Im Feld „Lesetest – Beobachtung“ steht schon eigener Text. Was soll mit dem neuen Text passieren?", ERSETZEN_FRAGE);
        if (art === "nichts") return;
    }
    textSetzen(feld, alt, text, art);
    window.LB_LETZTER_TEXT = text;
    status.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#557428;"></i> Text ${art === "anhaengen" ? "unten angehängt" : "eingefügt"} (${new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit" })})`;
    afsFelderZeigen(["lesetest"]);
}

// ---------------------------
// Diktat → Auswertungsbogen (Wahrnehmungsbereiche) und Word-Tabellen
// ---------------------------
// Zuordnung der Fehlertypen zu den Wahrnehmungsbereichen des Auswertungsbogens
const DK_BEREICH = { spiegel: "raumlage", optisch: "optik", merk: "optik", dehnung: "optik", dehnungX: "optik", slaut: "optik", schaerfungX: "optik",
    konsonant: "akustik", vokal: "akustik", schaerfung: "akustik", auslaut: "akustik", diphthong: "akustik", endung: "akustik", ersetzung: "akustik", umlaut: "akustik",
    auslassung: "serialitaet", hinzu: "serialitaet", umstellung: "serialitaet",
    satzanfang: "aufmerksamkeit", gross: "aufmerksamkeit", klein: "aufmerksamkeit", grenze: "aufmerksamkeit", wortfehlt: "aufmerksamkeit", wortzuviel: "aufmerksamkeit" };

// Füllt den Auswertungsbogen unten auf der Seite automatisch
function dkBogenFuellen(r, zielText, kindText){
    const kl = r.klasse;
    const setze = (id, w, nurLeer) => { const el = document.getElementById(id); if (el && (!nurLeer || !el.value.trim())) el.value = w; };
    setze("diktatbogen-ziel", zielText); setze("diktatbogen-kind", kindText);
    const kls = document.getElementById("diktatbogen-klassenstufe");
    if (kls && !/\d/.test(kls.value)) kls.value = `${kl}. Klasse`;
    setze("diktatbogen-datum", document.getElementById("test-datum").value, true);
    const ergebnis = {}; let bestId = null, bestN = -1;
    DIKTATBOGEN_BEREICHE.forEach(b => {
        const liste = r.fehler.filter(f => DK_BEREICH[f.typ] === b.id);
        const nA = liste.filter(f => dkZaehlt(f, kl)).length;
        let woerter = liste.length ? dkBeispiele(liste).join(", ") : "-";
        if (liste.length) woerter += nA === liste.length ? " – nicht altersgemäß" : !nA ? " – noch altersgemäß" : ` – davon ${nA} nicht altersgemäß`;
        ergebnis[b.id] = { anzahl: String(liste.length), woerter };
        if (nA > bestN){ bestN = nA; bestId = b.id; }
    });
    ergebnis.intermodalitaet = { anzahl: "-", woerter: "aus dem Text nicht bestimmbar" };
    diktatbogenTabelleRendern(ergebnis);
    // Platzhalter (z. B. " – nicht altersgemäß") sicher in die Inputs schreiben
    DIKTATBOGEN_BEREICHE.forEach(b => { const el = document.getElementById("diktatbogen-woerter-" + b.id); if (el) el.value = ergebnis[b.id].woerter; });
    const nAges = r.fehler.filter(f => dkZaehlt(f, kl)).length;
    setze("diktatbogen-gesamt", `${r.fehler.length} (davon ${nAges} nicht altersgemäß für Kl. ${kl})`);
    setze("diktatbogen-auffaelligster", bestN > 0 ? DIKTATBOGEN_BEREICHE.find(b => b.id === bestId).label : "keiner – alle Fehler altersgemäß");
}

// aktuelle Analyse fürs Exportieren (frisch berechnet, falls Texte und Klasse da sind)
function dkFuerExport(){
    const z = document.getElementById("diktat-ziel").value, k = document.getElementById("diktat-kind").value, kl = dkKlasse();
    if (z.trim() && k.trim() && kl){ const r = dkAnalyse(z, k); r.klasse = kl; return r; }
    return null;
}
const xmlEsc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function dkWordTabelle(r, mitUeberschrift){
    const kl = r.klasse, quote = r.woerter ? Math.round(r.fehlerWoerter / r.woerter * 100) : 0;
    const lauf = (t, o = {}) => `<w:r><w:rPr>${o.b ? "<w:b/>" : ""}${o.farbe ? `<w:color w:val="${o.farbe}"/>` : ""}<w:sz w:val="${o.gr || 18}"/><w:szCs w:val="${o.gr || 18}"/></w:rPr><w:t xml:space="preserve">${xmlEsc(t)}</w:t></w:r>`;
    const abs = (inhalt, o = {}) => `<w:p><w:pPr><w:spacing w:before="${o.vor || 0}" w:after="${o.nach || 0}"/>${o.zusammen ? "<w:keepNext/>" : ""}</w:pPr>${inhalt}</w:p>`;
    const zelle = (inhalt, breite, o = {}) => `<w:tc><w:tcPr><w:tcW w:w="${breite}" w:type="dxa"/>${o.span ? `<w:gridSpan w:val="${o.span}"/>` : ""}${o.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.fill}"/>` : ""}</w:tcPr>${abs(inhalt)}</w:tc>`;
    const B = [2750, 780, 3420, 2350]; // gesamt 16,4 cm – passt auch bei 2,5 cm Rand links
    let rows = `<w:tr><w:trPr><w:tblHeader/></w:trPr>${zelle(lauf("Fehlertyp", { b: true }), B[0], { fill: "EEF3E6" })}${zelle(lauf("Anzahl", { b: true }), B[1], { fill: "EEF3E6" })}${zelle(lauf("Beispiele (Zielwort/geschrieben)", { b: true }), B[2], { fill: "EEF3E6" })}${zelle(lauf(`Einschätzung Klasse ${kl}`, { b: true }), B[3], { fill: "EEF3E6" })}</w:tr>`;
    DK_EBENEN.forEach(eb => {
        const typen = Object.keys(DK_TYPEN).filter(t => DK_TYPEN[t].e === eb.id && r.fehler.some(f => f.typ === t));
        if (!typen.length) return;
        rows += `<w:tr><w:trPr><w:cantSplit/></w:trPr>${zelle(lauf(eb.label, { b: true, farbe: "557428" }), B[0] + B[1] + B[2] + B[3], { span: 4, fill: "F7F9F3" })}</w:tr>`;
        typen.forEach(t => {
            const liste = r.fehler.filter(f => f.typ === t), st = dkStatus(liste, t, kl);
            const bewertung = st.art === "ok" ? lauf("altersgemäß", { farbe: "56664A" }) + lauf(` (${st.grund})`, { farbe: "8A968F", gr: 16 })
                : lauf(st.text, { b: true, farbe: "A3412F" }) + (st.grund ? lauf(` (${st.grund})`, { farbe: "8A968F", gr: 16 }) : "");
            rows += `<w:tr><w:trPr><w:cantSplit/></w:trPr>${zelle(lauf(DK_TYPEN[t].label), B[0])}${zelle(lauf(String(liste.length)), B[1])}${zelle(lauf(dkBeispiele(liste).join(", ")), B[2])}${zelle(bewertung, B[3])}</w:tr>`;
        });
    });
    const nA = r.fehler.filter(f => dkZaehlt(f, kl)).length;
    const lern = (window.DK_AUSNAHMEN || []).length ? ` · als Lernwörter gewertet: ${[...new Set(r.fehler.flatMap(f => String(f.ziel).split(" ")).filter(dkLernwort))].join(", ")}` : "";
    const tbl = `<w:tbl><w:tblPr><w:tblW w:w="${B.reduce((a, b) => a + b)}" w:type="dxa"/><w:tblBorders><w:top w:val="single" w:sz="4" w:color="B3C69A"/><w:left w:val="single" w:sz="4" w:color="B3C69A"/><w:bottom w:val="single" w:sz="4" w:color="B3C69A"/><w:right w:val="single" w:sz="4" w:color="B3C69A"/><w:insideH w:val="single" w:sz="4" w:color="DFE6D4"/><w:insideV w:val="single" w:sz="4" w:color="DFE6D4"/></w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="40" w:type="dxa"/><w:left w:w="80" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${B.map(b => `<w:gridCol w:w="${b}"/>`).join("")}</w:tblGrid>${rows}</w:tbl>`;
    const kopf = (mitUeberschrift ? abs(lauf(`Fehlerübersicht Diktat (Klasse ${kl})`, { b: true, gr: 22, farbe: "2F4A1F" }), { vor: 200, nach: 60, zusammen: true }) : "")
        + abs(lauf(`${r.woerter} Wörter · ${r.fehlerWoerter} Fehlerwörter (${quote} %) · ${r.fehler.length} Fehler, davon ${nA} nicht altersgemäß${lern}${r.mitRechtschreibfehler ? ` · ${r.lautgetreu} von ${r.mitRechtschreibfehler} falsch geschriebenen Wörtern lautgetreu` : ""}`, { gr: 18, farbe: "56664A" }), { vor: mitUeberschrift ? 0 : 160, nach: 80, zusammen: true });
    return kopf + tbl + `<w:p><w:pPr><w:spacing w:before="0" w:after="120"/></w:pPr></w:p>`;
}
// Tabelle hinter dem letzten Absatz der Diktatanalyse einfügen (sonst am Dokumentende)
function dkTabelleInsGutachten(zip, r){
    const pfad = "word/document.xml"; let xml = zip.file(pfad).asText();
    const zeilenText = zeilen(document.getElementById("diktatanalyse").value);
    const tabelle = dkWordTabelle(r, true);
    let pos = -1;
    if (zeilenText.length){
        const suche = xmlEsc(zeilenText[zeilenText.length - 1].text).slice(0, 60);
        const i = xml.indexOf(suche);
        if (i >= 0) pos = xml.indexOf("</w:p>", i);
    }
    if (pos >= 0) xml = xml.slice(0, pos + 6) + tabelle + xml.slice(pos + 6);
    else { const s = xml.lastIndexOf("<w:sectPr"); xml = xml.slice(0, s) + tabelle + xml.slice(s); }
    zip.file(pfad, xml);
}
// Auswertungsbogen: ausführliche Tabelle am Ende anhängen
function dkTabelleInDenBogen(zip, r){
    const pfad = "word/document.xml"; let xml = zip.file(pfad).asText();
    const s = xml.lastIndexOf("<w:sectPr");
    xml = xml.slice(0, s) + dkWordTabelle(r, true) + xml.slice(s);
    zip.file(pfad, xml);
}

// ---------------------------
// Diktat-Auswertungsbogen: Fehler nach Wahrnehmungsbereichen klassifizieren
// ---------------------------

const VISUELLE_PAARE = [["b","d"],["p","q"],["m","n"],["e","a"]];

function istVisuelleVerwechslung(zielWort, kindWort){
    if (zielWort.length !== kindWort.length) return false;
    let unterschiede = 0, pos = -1;
    for (let i = 0; i < zielWort.length; i++){
        if (zielWort[i].toLowerCase() !== kindWort[i].toLowerCase()){ unterschiede++; pos = i; }
    }
    if (unterschiede !== 1) return false;
    const a = zielWort[pos].toLowerCase(), b = kindWort[pos].toLowerCase();
    return VISUELLE_PAARE.some(([x,y]) => (x===a && y===b) || (y===a && x===b));
}

function istRaumSpiegelung(zielWort, kindWort){
    if (zielWort.length < 3) return false;
    return zielWort.toLowerCase() === kindWort.toLowerCase().split("").reverse().join("");
}

const DIKTATBOGEN_BEREICHE = [
    { id: "optik", label: "Optische Wahrnehmung" },
    { id: "akustik", label: "Akustische Wahrnehmung" },
    { id: "raumlage", label: "Raumlage" },
    { id: "serialitaet", label: "Serialität" },
    { id: "intermodalitaet", label: "Intermodalität" },
    { id: "aufmerksamkeit", label: "Aufmerksamkeit/Konzentration" },
];

function diktatbogenTabelleRendern(ergebnis){
    const container = document.getElementById("diktatbogen-tabelle");
    let html = '<table style="width:100%; border-collapse:collapse; font-size:13px;"><tr style="background:#eef3e6;"><th style="padding:6px 8px; text-align:left;">Bereich</th><th style="padding:6px 8px; width:70px;">Anzahl</th><th style="padding:6px 8px; text-align:left;">Auffällige Wörter</th></tr>';
    DIKTATBOGEN_BEREICHE.forEach(b => {
        const eintrag = ergebnis[b.id] || { anzahl: "", woerter: "" };
        html += `<tr>
            <td style="padding:6px 8px;">${b.label}</td>
            <td style="padding:6px 4px;"><input type="text" id="diktatbogen-anzahl-${b.id}" value="${eintrag.anzahl}" style="width:100%; padding:6px; text-align:center;"></td>
            <td style="padding:6px 4px;"><input type="text" id="diktatbogen-woerter-${b.id}" value="${eintrag.woerter}" style="width:100%; padding:6px;"></td>
        </tr>`;
    });
    html += "</table>";
    container.innerHTML = html;
}

// Erste Rendering direkt beim Laden, damit die Felder auch ohne Analyse von Hand befüllbar sind.
diktatbogenTabelleRendern({});

function diktatbogenAnalysieren(){
    // nutzt dieselbe Erkennung wie die Diktatanalyse oben
    const z = document.getElementById("diktatbogen-ziel").value, k = document.getElementById("diktatbogen-kind").value;
    if (!z.trim() || !k.trim()) return;
    const kl = dkKlasse();
    if (!kl){ fehlerAnzeigen("Bitte oben bei den Kopfdaten zuerst die Klasse wählen."); document.getElementById("kind-klasse").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    const r = dkAnalyse(z, k); r.klasse = kl;
    dkBogenFuellen(r, z, k);
}

// ---------------------------
// Entwürfe: begonnene Gutachten automatisch speichern – nur im Browser dieses Geräts (localStorage),
// nichts geht an den Server. Mehrere Entwürfe parallel, Auswahl oben auf der Seite.
// ---------------------------
const EW_KEY = "lt-gutachten-entwuerfe", EW_AKT = "lt-gutachten-aktuell";
const EW_HTML = ["afs-einlesen-ergebnis", "diktat-vorschau"];
const EW_VARS = ["AFS_EINGELESEN", "DK_LETZTE", "DK_LETZTER_TEXT", "LB_LETZTER_TEXT", "SB_LETZTER_TEXT", "DK_AUSNAHMEN"];
let ewAktuell = null, ewZuletzt = "";
function ewAlle(){ try { return JSON.parse(localStorage.getItem(EW_KEY) || "{}"); } catch (x) { return {}; } }
function ewSchreiben(alle){ try { localStorage.setItem(EW_KEY, JSON.stringify(alle)); return true; } catch (x) { return false; } }
function ewElemente(){
    return [...document.querySelectorAll(".wrap input[id], .wrap textarea[id], .wrap select[id]")]
        .filter(el => el.type !== "file" && !/^(bb-|ew-)/.test(el.id));
}
function ewFelderLesen(){
    const f = {}; ewElemente().forEach(el => f[el.id] = (el.type === "checkbox" || el.type === "radio") ? el.checked : el.value); return f;
}
const EW_STANDARD = ewFelderLesen(); // Ausgangszustand der Seite (Vorgabetexte)
function ewHatInhalt(f = ewFelderLesen()){ return Object.keys(f).some(id => f[id] !== EW_STANDARD[id]); }
function ewSchnappschuss(){
    const d = { felder: ewFelderLesen(), html: {}, vars: {} };
    EW_HTML.forEach(id => { const el = document.getElementById(id); if (el) d.html[id] = el.innerHTML; });
    EW_VARS.forEach(v => { if (window[v] !== undefined) d.vars[v] = window[v]; });
    return d;
}
function ewAnwenden(d){
    ewElemente().forEach(el => {
        const w = d && d.felder && el.id in d.felder ? d.felder[el.id] : EW_STANDARD[el.id];
        if (w === undefined) return;
        if (el.type === "checkbox" || el.type === "radio") el.checked = !!w; else el.value = w;
        el.classList.remove("afs-knapp");
    });
    EW_HTML.forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = (d && d.html && d.html[id]) || ""; });
    EW_VARS.forEach(v => { window[v] = d && d.vars && v in d.vars ? d.vars[v] : undefined; });
    try { afsEinordnungZeigen(); } catch (x) {}
}
function ewSpeichern(){
    const d = ewSchnappschuss(), json = JSON.stringify(d);
    if (json === ewZuletzt) return;
    if (!ewAktuell && !ewHatInhalt(d.felder)) return; // leere Seite nicht als Entwurf anlegen
    const alle = ewAlle();
    if (!ewAktuell){ ewAktuell = "g" + Date.now(); try { localStorage.setItem(EW_AKT, ewAktuell); } catch (x) {} }
    d.name = document.getElementById("kind-name").value.trim() || "Ohne Namen";
    d.klasse = document.getElementById("kind-klasse").value;
    d.geaendert = new Date().toISOString();
    alle[ewAktuell] = d;
    const ok = ewSchreiben(alle);
    ewZuletzt = json;
    const st = document.getElementById("ew-status");
    if (st) st.innerHTML = ok ? `<i class="fa-solid fa-circle-check"></i> gespeichert ${new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}` : `<span style="color:#a3412f;">Speichern nicht möglich (Speicher voll?)</span>`;
    ewAuswahlZeigen();
}
function ewAuswahlZeigen(){
    const sel = document.getElementById("ew-auswahl"); if (!sel) return;
    const alle = ewAlle(), ids = Object.keys(alle).sort((a, b) => (alle[b].geaendert || "").localeCompare(alle[a].geaendert || ""));
    const datum = iso => { const t = new Date(iso); return t.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" }) + " " + t.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }); };
    sel.innerHTML = (ewAktuell ? "" : `<option value="">Neues Gutachten (noch leer)</option>`) +
        ids.map(id => `<option value="${id}"${id === ewAktuell ? " selected" : ""}>${dkEsc(alle[id].name)}${alle[id].klasse ? " · Kl. " + alle[id].klasse : ""} · ${datum(alle[id].geaendert)}</option>`).join("");
    document.getElementById("ew-anzahl").textContent = ids.length ? `${ids.length} begonnene${ids.length === 1 ? "s Gutachten" : " Gutachten"}` : "noch keine Entwürfe";
}
function ewWechseln(id){
    ewSpeichern();
    const d = ewAlle()[id]; if (!d) return;
    ewAktuell = id; try { localStorage.setItem(EW_AKT, id); } catch (x) {}
    ewAnwenden(d); ewZuletzt = JSON.stringify(ewSchnappschuss());
    ewAuswahlZeigen();
    document.getElementById("ew-status").innerHTML = `<i class="fa-solid fa-folder-open"></i> „${dkEsc(d.name)}“ geöffnet`;
}
function ewNeu(){
    ewSpeichern();
    ewAktuell = null; try { localStorage.removeItem(EW_AKT); } catch (x) {}
    ewAnwenden(null); ewZuletzt = "";
    fehlerVerbergen(); ewAuswahlZeigen();
    document.getElementById("ew-status").textContent = "Neues, leeres Gutachten";
    window.scrollTo({ top: 0, behavior: "smooth" });
}
async function ewLoeschen(){
    if (!ewAktuell){ ewNeu(); return; }
    const alle = ewAlle(), name = (alle[ewAktuell] || {}).name || "diesen Entwurf";
    if (await frage(document.querySelector(".ew-zeile"), `Entwurf „${dkEsc(name)}“ wirklich löschen? Das lässt sich nicht rückgängig machen.`, [{ l: "Ja, löschen", w: "ja", gefahr: true }, { l: "Abbrechen", w: "nein" }]) !== "ja") return;
    delete alle[ewAktuell]; ewSchreiben(alle);
    ewAktuell = null; try { localStorage.removeItem(EW_AKT); } catch (x) {}
    ewAnwenden(null); ewZuletzt = ""; ewAuswahlZeigen();
    document.getElementById("ew-status").textContent = `„${name}“ gelöscht`;
}
// Start: zuletzt bearbeiteten Entwurf wieder öffnen
(function ewStart(){
    let id = null; try { id = localStorage.getItem(EW_AKT); } catch (x) {}
    const d = id && ewAlle()[id];
    if (d){ ewAktuell = id; ewAnwenden(d); ewZuletzt = JSON.stringify(ewSchnappschuss());
        const st = document.getElementById("ew-status"); if (st) st.innerHTML = `<i class="fa-solid fa-folder-open"></i> Zuletzt bearbeitet: „${dkEsc(d.name)}“ – du kannst weitermachen`; }
    ewAuswahlZeigen();
    let timer = null;
    const bald = () => { clearTimeout(timer); timer = setTimeout(ewSpeichern, 700); };
    document.addEventListener("input", bald); document.addEventListener("change", bald);
    setInterval(ewSpeichern, 4000); // fängt auch automatisch eingefügte Texte ab
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") ewSpeichern(); });
    window.addEventListener("pagehide", ewSpeichern);
})();

// ---------------------------
// Test-Diktat aus dem Generator übernehmen (lrs.php → gutachten.php#diktat=…)
// Die Daten stehen nur im Adress-Anker und werden danach sofort entfernt.
// ---------------------------
(function diktatUebernehmen(){
    const m = /#diktat=([^&]+)/.exec(location.hash);
    if (!m) return;
    history.replaceState(null, "", location.pathname + location.search);
    let d;
    try {
        const bytes = Uint8Array.from(atob(m[1].replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
        d = JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) { return; }
    if (!d || !d.z) return;
    ["diktat-ziel", "diktatbogen-ziel"].forEach(id => { const el = document.getElementById(id); if (el) el.value = d.z; });
    const kl = document.getElementById("diktatbogen-klassenstufe");
    if (kl) kl.value = `${d.k}. Klasse / Testdiktat „${d.t}“${d.s ? " (" + d.s + ")" : ""}`;
    const datum = document.getElementById("diktatbogen-datum");
    if (datum && !datum.value){ const h = new Date(); datum.value = `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, "0")}-${String(h.getDate()).padStart(2, "0")}`; }
    const hinweis = document.createElement("div");
    hinweis.className = "hinweis";
    hinweis.innerHTML = `<i class="fa-solid fa-file-import"></i> Test-Diktat „${d.t.replace(/[<>&]/g, "")}“ als Zieltext übernommen. Jetzt nur noch das Geschriebene des Kindes in „Text des Kindes“ eintragen und analysieren.`;
    const ziel = document.getElementById("diktatbogen-ziel");
    if (ziel) ziel.closest(".karte").prepend(hinweis);
    setTimeout(() => ziel && ziel.closest(".karte").scrollIntoView({ behavior: "smooth" }), 300);
})();

// ---------------------------
// Förderplan: Einstufung und Fehlerwörter an den Generator übergeben
// (nur im Adress-Anker "#plan=…" – der wird vom Browser nie an den Server geschickt)
// ---------------------------

function foerderplanOeffnen(){
    fehlerVerbergen();
    const bereinigen = w => w.replace(/[.,!?;:„“”"»«()]/g, "");
    const paare = [];
    let wortanzahlWeichtAb = false;
    [["diktat-ziel", "diktat-kind"], ["diktatbogen-ziel", "diktatbogen-kind"]].forEach(([zielId, kindId]) => {
        const ziel = document.getElementById(zielId).value.trim().split(/\s+/).filter(Boolean).map(bereinigen);
        const kind = document.getElementById(kindId).value.trim().split(/\s+/).filter(Boolean).map(bereinigen);
        if (ziel.length && kind.length && ziel.length !== kind.length) wortanzahlWeichtAb = true;
        for (let i = 0; i < Math.min(ziel.length, kind.length); i++){
            if (ziel[i] && kind[i] && ziel[i] !== kind[i]) paare.push([ziel[i], kind[i]]);
        }
    });
    const stufen = {};
    afsEinstufungLesen().forEach(b => { if (b.stufe !== "nicht") stufen[b.id] = b.stufe === "erforderlich" ? "e" : "r"; });
    const bogen = {};
    DIKTATBOGEN_BEREICHE.forEach(b => {
        const feld = document.getElementById("diktatbogen-anzahl-" + b.id);
        const n = feld ? parseInt(feld.value, 10) : 0;
        if (n > 0) bogen[b.id] = n;
    });
    if (!paare.length && !Object.keys(stufen).length && !Object.keys(bogen).length){
        fehlerAnzeigen("Für den Förderplan bitte zuerst im Baukasten die AFS-Bereiche einstufen oder ein Diktat (Zieltext und Text des Kindes) eintragen.");
        return;
    }
    const klasse = (document.getElementById("diktatbogen-klassenstufe").value.match(/[1-8]/) || [])[0] || "";
    const daten = { f: stufen, w: paare.slice(0, 150), b: bogen, a: wortanzahlWeichtAb ? 1 : 0, k: klasse };
    const bytes = new TextEncoder().encode(JSON.stringify(daten));
    let binaer = "";
    bytes.forEach(b => binaer += String.fromCharCode(b));
    const anker = btoa(binaer).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    window.open("lrs.php#plan=" + anker, "_blank");
}

// ---------------------------
// Funktionsbereiche (Optisch/Akustisch/Raum) einsammeln
// ---------------------------

// Baut aus der AFS-Einstufung (Baukasten oben) die Förderbedarf-Liste für eine Gruppe.
// "nicht erforderlich" wird weggelassen; ab 6 von 8 betroffenen Bereichen wird nicht mehr
// einzeln "Schwerpunkt" hervorgehoben, weil dann ohnehin vollumfänglich trainiert wird.
function funktionsItems(gruppe, einstufung, breiterBefund){
    return einstufung
        .filter(b => b.gruppe === gruppe && b.stufe !== "nicht")
        .map(b => ({ text: b.label, is_schwerpunkt: b.stufe === "erforderlich" && !breiterBefund }));
}

// ---------------------------
// AFS-Auswertungsbogen (PDF): Foto oben links automatisch entfernen
// ---------------------------

// Position des Fotos auf dem AFS-Auswertungsbogen (DVLD-Layout, Seite 1, in PDF-Punkten).
// Passt zum Standard-Layout deines Auswertungsbogens; falls sich das Layout deines
// Testanbieters mal ändert, müssten diese Werte angepasst werden.
const AFS_FOTO_BEREICH = { x0: 28.35, top: 34.01, x1: 127.56, bottom: 161.57 };

async function afsPdfFotoEntfernen(datei){
    const bytes = await datei.arrayBuffer();
    const pdfDoc = await PDFLib.PDFDocument.load(bytes);
    const seite = pdfDoc.getPages()[0];
    const { height } = seite.getSize();

    const { x0, top, x1, bottom } = AFS_FOTO_BEREICH;
    const rand = 1; // kleiner Rand, damit auch der Fotorahmen sicher verdeckt wird
    seite.drawRectangle({
        x: x0 - rand,
        y: height - bottom - rand,
        width: (x1 - x0) + rand * 2,
        height: (bottom - top) + rand * 2,
        color: PDFLib.rgb(1, 1, 1),
    });

    const neueBytes = await pdfDoc.save();
    return new Blob([neueBytes], { type: "application/pdf" });
}

// ---------------------------
// Word-Dateien erstellen
// ---------------------------

async function erstelleGutachten(modus = "word"){
    const druck = modus === "druck", dateien = [];
    const ausgeben = (blob, name, warten) => druck ? dateien.push({ blob, name }) : setTimeout(() => saveAs(blob, name), warten);
    fehlerVerbergen();
    const btn = document.getElementById(druck ? "drucken-btn" : "erstellen-btn");
    btn.disabled = true;
    const urspruenglicherText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Wird erstellt …';
    const st = document.getElementById("erstellen-status");
    if (st){ st.className = "erstellen-status"; st.textContent = druck ? "Druckansicht wird vorbereitet …" : "Word-Dateien werden erstellt …"; }
    const hinweise = [];

    try {
        try { suAktualisieren(); } catch (x) { console.error(x); }
        const kindName = document.getElementById("kind-name").value.trim() || "[Name des Kindes]";
        const geburtsdatum = formatiertesDatum(document.getElementById("kind-geburtsdatum").value);
        const testDatum = formatiertesDatum(document.getElementById("test-datum").value);
        const unterschriftName = document.getElementById("unterschrift-name").value;
        const unterschriftTitel = document.getElementById("unterschrift-titel").value;

        const einstufung = afsEinstufungLesen();
        const erforderlichBereiche = einstufung.filter(b => b.stufe === "erforderlich");
        const breiterBefund = erforderlichBereiche.length >= 6; // ab 6 von 8: vollumfänglich statt Einzel-Schwerpunkt

        const optischeItems = funktionsItems("optisch", einstufung, breiterBefund);
        const akustischeItems = funktionsItems("akustisch", einstufung, breiterBefund);
        const raumItems = funktionsItems("raum", einstufung, breiterBefund);

        let schwerpunktSatz = "";
        if (breiterBefund){
            schwerpunktSatz = `Da sämtliche acht Bereiche betroffen sind, erfolgt das Training vollumfänglich und parallel über alle Wahrnehmungsfunktionen hinweg, ohne Beschränkung auf einen einzelnen Ausgangsbereich.`;
        } else if (erforderlichBereiche.length > 0){
            schwerpunktSatz = `Der Schwerpunkt der Förderung liegt gezielt auf ${erforderlichBereiche.map(b => b.label).join(", ")}, während die übrigen Wahrnehmungsfunktionen entsprechend ihrem individuellen Förderbedarf begleitend gefestigt werden.`;
        }

        const symptomItems = [...document.querySelectorAll(".sy-check:checked")].map(cb => ({ text: cb.value }));
        const beilagenItems = [...document.querySelectorAll(".beilage-check:checked")].map(cb => ({ text: cb.parentElement.textContent.trim() }));

        const gutachtenData = {
            kind_name: kindName,
            geburtsdatum: geburtsdatum,
            test_datum: testDatum,
            anlass: zeilen(document.getElementById("anlass").value),
            afs_ergebnis: zeilen(document.getElementById("afs-ergebnis").value),
            symptomtest_ergebnis: zeilen(document.getElementById("symptomtest-ergebnis").value),
            lesetest: zeilen(document.getElementById("lesetest").value),
            diktatanalyse: zeilen(document.getElementById("diktatanalyse").value),
            gesamtschau: zeilen(document.getElementById("gesamtschau").value),
            foerder_aufmerksamkeit: zeilen(document.getElementById("foerder-aufmerksamkeit").value),
            funktionen_intro: zeilen(document.getElementById("funktionen-intro").value),
            has_optisch: optischeItems.length > 0,
            optische_items: optischeItems,
            has_akustisch: akustischeItems.length > 0,
            akustische_items: akustischeItems,
            has_raum: raumItems.length > 0,
            raum_items: raumItems,
            funktionen_outro: zeilen(document.getElementById("funktionen-outro").value),
            has_schwerpunkt: schwerpunktSatz.length > 0,
            schwerpunkt_satz: schwerpunktSatz,
            symptom_items: symptomItems,
            symptom_outro: zeilen(document.getElementById("symptom-outro").value),
            empfehlung: zeilen(document.getElementById("empfehlung").value),
            schulische_unterstuetzung: zeilen(document.getElementById("schulische-unterstuetzung").value),
            prognose: zeilen(document.getElementById("prognose").value),
            beilagen_items: beilagenItems,
            unterschrift_name: unterschriftName,
            unterschrift_titel: unterschriftTitel,
        };

        const dateiName = kindName.replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_+|_+$/g, "") || "Gutachten";

        // --- Dokument 1: Gutachten ---
        const vorlage1 = await ladeVorlage("gutachten-vorlage.docx");
        const zip1 = new PizZip(vorlage1);
        const doc1 = new window.docxtemplater(zip1, { paragraphLoop: true, linebreaks: true });
        doc1.render(gutachtenData);
        const dkExport = dkFuerExport();
        if (dkExport && dkExport.fehler.length){
            try { dkTabelleInsGutachten(doc1.getZip(), dkExport); }
            catch (x) { console.error(x); hinweise.push("Die Fehlertabelle zum Diktat konnte nicht ins Gutachten eingefügt werden (" + (x.message || x) + ")."); }
        }
        await bbAnwenden(doc1.getZip());
        try { await docSchriftSetzen(doc1.getZip()); } catch (x) { console.error(x); hinweise.push("Die Schrift Lato konnte nicht eingebettet werden (" + (x.message || x) + ")."); }
        const blob1 = doc1.getZip().generate({
            type: "blob",
            mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            compression: "DEFLATE",
        });
        ausgeben(blob1, `Gutachten_${dateiName}.docx`, 0);

        // --- Dokument 2: Erläuterungen zum Förderaufbau ---
        const foerderaufbauItems = (document.getElementById("foerderaufbau-text").value || "")
            .split("\n")
            .map(z => z.trim())
            .filter(z => z.length > 0)
            .map(zeile => {
                if (zeile.startsWith("## ")) return { text: zeile.substring(3), is_heading: true };
                if (zeile.startsWith("- ")) return { text: zeile.substring(2), is_bullet: true };
                return { text: zeile, is_text: true };
            });

        const foerderaufbauData = {
            kind_name: kindName,
            foerderaufbau_items: foerderaufbauItems,
            unterschrift_name: unterschriftName,
            unterschrift_titel: unterschriftTitel,
        };

        const vorlage2 = await ladeVorlage("foerderaufbau-vorlage.docx");
        const zip2 = new PizZip(vorlage2);
        const doc2 = new window.docxtemplater(zip2, { paragraphLoop: true, linebreaks: true });
        doc2.render(foerderaufbauData);
        await bbAnwenden(doc2.getZip());
        try { await docSchriftSetzen(doc2.getZip()); } catch (x) { console.error(x); hinweise.push("Die Schrift Lato konnte nicht eingebettet werden (" + (x.message || x) + ")."); }
        const blob2 = doc2.getZip().generate({
            type: "blob",
            mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            compression: "DEFLATE",
        });
        ausgeben(blob2, `Erlaeuterungen_zum_Foerderaufbau_${dateiName}.docx`, 400);

        // --- Dokument 3: Auswertungsbogen Diktattext ---
        const diktatbogenData = {
            kind_name: kindName,
            klassenstufe_text: document.getElementById("diktatbogen-klassenstufe").value || "-",
            datum: formatiertesDatum(document.getElementById("diktatbogen-datum").value),
            gesamtzahl_fehler: document.getElementById("diktatbogen-gesamt").value || "-",
            auffaelligster_bereich: document.getElementById("diktatbogen-auffaelligster").value || "-",
        };
        DIKTATBOGEN_BEREICHE.forEach(b => {
            diktatbogenData[`${b.id}_anzahl`] = document.getElementById(`diktatbogen-anzahl-${b.id}`).value || "-";
            diktatbogenData[`${b.id}_woerter`] = document.getElementById(`diktatbogen-woerter-${b.id}`).value || "-";
        });

        const vorlage3 = await ladeVorlage("diktat-vorlage.docx");
        const zip3 = new PizZip(vorlage3);
        const doc3 = new window.docxtemplater(zip3, { paragraphLoop: true, linebreaks: true });
        doc3.render(diktatbogenData);
        if (dkExport && dkExport.fehler.length){
            try { dkTabelleInDenBogen(doc3.getZip(), dkExport); }
            catch (x) { console.error(x); hinweise.push("Die Fehlertabelle konnte nicht in den Auswertungsbogen eingefügt werden (" + (x.message || x) + ")."); }
        }
        await bbAnwenden(doc3.getZip());
        try { await docSchriftSetzen(doc3.getZip()); } catch (x) { console.error(x); hinweise.push("Die Schrift Lato konnte nicht eingebettet werden (" + (x.message || x) + ")."); }
        const blob3 = doc3.getZip().generate({
            type: "blob",
            mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            compression: "DEFLATE",
        });
        ausgeben(blob3, `Auswertungsbogen_Diktattext_${dateiName}.docx`, 800);

        // --- Beilage 4: AFS-Auswertungsbogen (PDF), Foto entfernt ---
        const pdfDatei = document.getElementById("afs-pdf-upload").files[0];
        if (pdfDatei){
            const pdfOhneFoto = await afsPdfFotoEntfernen(pdfDatei);
            ausgeben(pdfOhneFoto, `AFS_Auswertung_ohne_Foto_${dateiName}.pdf`, 1200);
        }
        if (druck){
            await allesDrucken(dateien);
            if (st){
                st.className = "erstellen-status" + (hinweise.length ? " fehler-text" : " ok-text");
                st.innerHTML = `<i class="fa-solid fa-print"></i> Druckansicht geöffnet (${dateien.length} Dokumente). Im Druckfenster „Als PDF speichern“ wählen, um eine einzige PDF zu bekommen.` + (hinweise.length ? "<br>" + hinweise.map(dkEsc).join("<br>") : "");
            }
        } else if (st){
            st.className = "erstellen-status" + (hinweise.length ? " fehler-text" : " ok-text");
            st.innerHTML = `<i class="fa-solid fa-circle-check"></i> Fertig (${new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}): ${pdfDatei ? 4 : 3} Dateien wurden zum Herunterladen übergeben – sie liegen in deinem Download-Ordner.`
                + (hinweise.length ? "<br>" + hinweise.map(dkEsc).join("<br>") : "")
                + `<br><span style="font-weight:600; color:#8a968f;">Kommt nichts an? Dann blockiert das Fenster Downloads – die Seite bitte einmal in Chrome oder Edge öffnen.</span>`;
        }

    } catch (fehler) {
        console.error(fehler);

        // docxtemplater wirft manchmal ein Array von Fehlern statt eines einzelnen Error-Objekts
        const fehlerListe = Array.isArray(fehler) ? fehler : [fehler];
        const roh = fehlerListe.map(f => {
            if (!f) return "";
            if (f.properties && f.properties.errors) {
                return f.properties.errors.map(e => (e.properties && e.properties.explanation) || e.message || JSON.stringify(e)).join(" / ");
            }
            if (f.properties && f.properties.explanation) return f.properties.explanation;
            return f.message || (typeof f === "string" ? f : JSON.stringify(f));
        }).filter(Boolean).join(" / ") || "unbekannter Fehler (siehe Browser-Konsole, F12)";

        let nachricht = "Beim Erstellen der Word-Dateien ist ein Fehler aufgetreten: " + roh;
        if (roh.indexOf("gutachten-vorlage.docx") !== -1) {
            nachricht = "Die Vorlage 'gutachten-vorlage.docx' wurde nicht gefunden. Bitte im gleichen Ordner wie gutachten.php ablegen.";
        } else if (roh.indexOf("foerderaufbau-vorlage.docx") !== -1) {
            nachricht = "Die Vorlage 'foerderaufbau-vorlage.docx' wurde nicht gefunden. Bitte im gleichen Ordner wie gutachten.php ablegen.";
        } else if (roh.indexOf("diktat-vorlage.docx") !== -1) {
            nachricht = "Die Vorlage 'diktat-vorlage.docx' wurde nicht gefunden. Bitte im gleichen Ordner wie gutachten.php ablegen.";
        }
        fehlerAnzeigen(nachricht);
    } finally {
        btn.disabled = false;
        btn.innerHTML = urspruenglicherText;
    }
}


// ---------------------------
// Alles drucken: Word-Dokumente im Browser darstellen (docx-preview), AFS-PDF als Seitenbilder,
// alles in einen Druckbereich – im Druckfenster „Als PDF speichern“ ergibt eine einzige PDF.
// ---------------------------
async function allesDrucken(dateien){
    if (!window.docx || !window.docx.renderAsync) throw new Error("Die Druckansicht konnte nicht geladen werden (docx-preview fehlt).");
    let bereich = document.getElementById("druck-bereich");
    if (bereich) bereich.remove();
    bereich = document.createElement("div"); bereich.id = "druck-bereich";
    document.body.appendChild(bereich);
    for (const d of dateien){
        const teil = document.createElement("div"); teil.className = "druck-teil";
        bereich.appendChild(teil);
        if (/\.docx$/i.test(d.name)){
            await window.docx.renderAsync(d.blob, teil, teil, { inWrapper: false, breakPages: true, ignoreLastRenderedPageBreak: true, renderHeaders: true, renderFooters: true, renderFootnotes: true, experimental: true, useBase64URL: true });
        } else if (/\.pdf$/i.test(d.name)){
            await afsSkriptLaden(AFS_PDFJS + "pdf.min.js", () => window.pdfjsLib);
            pdfjsLib.GlobalWorkerOptions.workerSrc = AFS_PDFJS + "pdf.worker.min.js";
            const pdf = await pdfjsLib.getDocument({ data: await d.blob.arrayBuffer() }).promise;
            for (let i = 1; i <= pdf.numPages; i++){
                const seite = await pdf.getPage(i), vp = seite.getViewport({ scale: 2.2 });
                const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height;
                await seite.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
                const img = document.createElement("img"); img.src = c.toDataURL("image/jpeg", 0.92); img.className = "druck-pdfseite";
                teil.appendChild(img);
            }
        }
    }
    // Schriften, die der Browser nicht kennt (z. B. Aptos/Calibri-Designschriften), sauber ersetzen statt auf Times zu fallen
    const ERSATZ = ', Lato, Calibri, Carlito, "Segoe UI", Arial, sans-serif';
    bereich.querySelectorAll("style").forEach(st => { st.textContent = st.textContent.replace(/font-family:\s*([^;}]+)/g, (m, f) => /sans-serif|serif|monospace/.test(f) ? m : `font-family: ${f.trim()}${ERSATZ}`); });
    bereich.querySelectorAll("[style*='font-family']").forEach(el => { const f = el.style.fontFamily; if (f && !/sans-serif|serif|monospace/.test(f)) el.style.fontFamily = f + ERSATZ; });
    // Bilder fertig laden, dann drucken
    await Promise.all([...bereich.querySelectorAll("img")].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
    const titelVorher = document.title;
    document.title = "Gutachten " + (document.getElementById("kind-name").value.trim() || "");
    document.body.classList.add("druckt");
    const aufraeumen = () => { document.body.classList.remove("druckt"); document.title = titelVorher; window.removeEventListener("afterprint", aufraeumen); };
    window.addEventListener("afterprint", aufraeumen);
    setTimeout(() => window.print(), 300);
}


// ---------------------------
// Einheitliche Schrift „Lato“ in allen Word-Dateien – die Schrift wird in die .docx eingebettet,
// damit Word sie auch auf Rechnern ohne installiertes Lato anzeigt (OFL-Lizenz erlaubt das).
// ---------------------------
const DOC_SCHRIFT = "Lato";
let docSchriftDaten = null;
async function docSchriftLaden(){
    if (docSchriftDaten) return docSchriftDaten;
    const lade = async n => new Uint8Array(await (await fetch("vendor/fonts/" + n)).arrayBuffer());
    docSchriftDaten = { regular: await lade("Lato-Regular.ttf"), bold: await lade("Lato-Bold.ttf") };
    return docSchriftDaten;
}
// Schrift nach ECMA-376 „verschleiern“ (so verlangt es Word für eingebettete Schriften)
function docSchriftVerschleiern(daten, guid){
    const hex = guid.replace(/[{}-]/g, ""), schluessel = [];
    for (let i = 0; i < 16; i++) schluessel.push(parseInt(hex.substr(30 - 2 * i, 2), 16));
    const out = new Uint8Array(daten); // Kopie
    for (let i = 0; i < 32; i++) out[i] ^= schluessel[i % 16];
    return out;
}
async function docSchriftSetzen(zip){
    const fonts = await docSchriftLaden();
    const rf = `<w:rFonts w:ascii="${DOC_SCHRIFT}" w:hAnsi="${DOC_SCHRIFT}" w:cs="${DOC_SCHRIFT}" w:eastAsia="${DOC_SCHRIFT}"/>`;
    // 1) alle Schriftangaben in Text, Formatvorlagen, Kopf-/Fußzeilen auf Lato
    Object.keys(zip.files).filter(p => /^word\/(document|styles|numbering|header\d*|footer\d*|footnotes|endnotes)\.xml$/.test(p)).forEach(p => {
        let x = zip.file(p).asText();
        x = x.replace(/<w:rFonts\b[^>]*\/>/g, rf);
        if (p === "word/styles.xml" && !/<w:rPrDefault>[\s\S]*?<w:rFonts/.test(x)){
            x = x.replace(/<w:rPrDefault>\s*<w:rPr>/, m => m + rf).replace(/<w:rPrDefault\/>/, `<w:rPrDefault><w:rPr>${rf}</w:rPr></w:rPrDefault>`);
        }
        zip.file(p, x);
    });
    // 2) Designschriften (Überschriften/Text) im Theme
    Object.keys(zip.files).filter(p => /^word\/theme\/theme\d*\.xml$/.test(p)).forEach(p => {
        zip.file(p, zip.file(p).asText().replace(/(<a:(?:majorFont|minorFont)>\s*<a:latin typeface=")[^"]*"/g, `$1${DOC_SCHRIFT}"`));
    });
    // 3) Schrift einbetten
    const guidR = "{" + crypto.randomUUID().toUpperCase() + "}", guidB = "{" + crypto.randomUUID().toUpperCase() + "}";
    zip.file("word/fonts/lato-regular.odttf", docSchriftVerschleiern(fonts.regular, guidR));
    zip.file("word/fonts/lato-bold.odttf", docSchriftVerschleiern(fonts.bold, guidB));
    const ftPfad = "word/fontTable.xml";
    let ft = zip.file(ftPfad) ? zip.file(ftPfad).asText()
        : `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:fonts xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"></w:fonts>`;
    if (!/xmlns:r=/.test(ft)) ft = ft.replace(/<w:fonts\b/, '<w:fonts xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"');
    ft = ft.replace(/<w:font w:name="Lato">[\s\S]*?<\/w:font>/g, "");
    ft = ft.replace("</w:fonts>", `<w:font w:name="${DOC_SCHRIFT}"><w:panose1 w:val="020F0502020204030203"/><w:charset w:val="00"/><w:family w:val="swiss"/><w:pitch w:val="variable"/><w:embedRegular r:id="rIdLatoR" w:fontKey="${guidR}"/><w:embedBold r:id="rIdLatoB" w:fontKey="${guidB}"/></w:font></w:fonts>`);
    zip.file(ftPfad, ft);
    const relPfad = "word/_rels/fontTable.xml.rels";
    let rel = zip.file(relPfad) ? zip.file(relPfad).asText() : `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>`;
    rel = rel.replace(/<Relationship Id="rIdLato[RB]"[^>]*\/>/g, "").replace("</Relationships>",
        `<Relationship Id="rIdLatoR" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" Target="fonts/lato-regular.odttf"/><Relationship Id="rIdLatoB" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" Target="fonts/lato-bold.odttf"/></Relationships>`);
    zip.file(relPfad, rel);
    // fontTable muss im Dokument verknüpft sein
    const docRels = zip.file("word/_rels/document.xml.rels").asText();
    if (!/fontTable\.xml/.test(docRels)) zip.file("word/_rels/document.xml.rels", docRels.replace("</Relationships>", `<Relationship Id="rIdFontTbl" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable" Target="fontTable.xml"/></Relationships>`));
    let ct = zip.file("[Content_Types].xml").asText();
    if (!/Extension="odttf"/i.test(ct)) ct = ct.replace(/(<Types[^>]*>)/, '$1<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/>');
    if (!/PartName="\/word\/fontTable.xml"/.test(ct)) ct = ct.replace("</Types>", '<Override PartName="/word/fontTable.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml"/></Types>');
    zip.file("[Content_Types].xml", ct);
}

// Übergabe aus dem Anamnesebogen (anamnese.php) – nur einmalig, nur in diesem Tab
(function(){
    let d = null;
    try { d = JSON.parse(sessionStorage.getItem("lt_anamnese_uebergabe") || "null"); sessionStorage.removeItem("lt_anamnese_uebergabe"); } catch (e) {}
    if (!d) return;
    if (ewHatInhalt()) ewNeu(); // neues Kind aus dem Anamnesebogen → eigener Entwurf
    if (d.name) document.getElementById("kind-name").value = d.name;
    if (d.geb) document.getElementById("kind-geburtsdatum").value = d.geb;
    if (d.anlass) document.getElementById("anlass").value = d.anlass;
    document.getElementById("anamnese-hinweis").style.display = "flex";
})();
</script>

</body>
</html>
