<?php
/* Liefert die Code-Werkstatt als Datei für die Schülerlaptops –
   mit eingetragener Galerie-Adresse, damit „Veröffentlichen“ auch offline geöffnet funktioniert. */
require __DIR__ . "/galerie-lib.php";
$html = (string)file_get_contents(__DIR__ . "/code-werkstatt.html");
$api = cg_basisUrl() . "/galerie-api.php";
$html = preg_replace('/<body>/', '<body data-api="' . htmlspecialchars($api, ENT_QUOTES) . '">', $html, 1);
header("Content-Type: text/html; charset=utf-8");
header('Content-Disposition: attachment; filename="code-werkstatt.html"');
header("Cache-Control: no-store");
echo $html;
