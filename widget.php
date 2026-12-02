<?php
/* ============================================================
   Leuchtturm – Daten für das Handy-Widget „Mein Tag“
   Liefert die Stunden der nächsten zwei Wochen als JSON:
   Stundenplan + Änderungen des Tages + Stunde aus dem Jahresplan
   (Sozialtraining/Lernangebot) + LRS-Kürzel + weitere Termine.
   Zugang nur mit dem Widget-Schlüssel (Mein Tag → Mein Stundenplan
   → Handy-Widget), gespeichert in material-daten/widget.json.
   Nur Melanies eigene Daten, nie die von Gast-Zugängen.
   ============================================================ */
date_default_timezone_set("Europe/Berlin");
header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");
header("X-Robots-Tag: noindex");
function antwort($code, $daten){ http_response_code($code); echo json_encode($daten, JSON_UNESCAPED_UNICODE); exit; }

require __DIR__ . "/widget-kern.php";

// ---------- Schlüssel prüfen ----------
if (!widget_schluesselOk($_GET["k"] ?? "")) {
    usleep(400000);
    antwort(403, ["ok" => false, "fehler" => "Der Widget-Code stimmt nicht (mehr). Bitte im Leuchtturm unter Mein Tag → Mein Stundenplan → Handy-Widget neu verbinden."]);
}

antwort(200, ["ok" => true, "version" => 1, "stand" => date("c"), "tage" => widget_tage(15)]);
