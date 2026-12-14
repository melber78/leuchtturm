<?php
/* Hoffest-Planer: Verknüpfung für den Windows-Desktop (wenn Installieren als App gesperrt ist).
   Lädt eine .url-Datei, die den Planer mit dem Ähren-Symbol im Browser öffnet. */
require __DIR__ . "/lib.php";
$ziel = hf_basisUrl() . "/hoffest/";
header("Content-Type: application/internet-shortcut; charset=utf-8");
header('Content-Disposition: attachment; filename="Hoffest-Planer.url"');
header("Cache-Control: no-store");
echo "[InternetShortcut]\r\nURL=" . $ziel . "\r\nIconIndex=0\r\nIconFile=" . $ziel . "favicon.ico\r\n";
