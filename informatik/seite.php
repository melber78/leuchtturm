<?php
/* Zeigt eine veröffentlichte Schülerseite – abgeschottet (CSP-Sandbox, keine Skripte),
   damit fremder Code nichts im Leuchtturm anrichten kann. */
require __DIR__ . "/galerie-lib.php";
$s = (string)($_GET["s"] ?? "");
$f = preg_match('/^([a-f0-9]{8})-([a-f0-9]{8})$/', $s, $m) ? cg_dir() . "/" . $m[1] . "/" . $m[2] . ".html" : "";
header("X-Content-Type-Options: nosniff");
header("Referrer-Policy: no-referrer");
header("Cache-Control: no-cache");
if (!$f || !is_file($f)) {
    http_response_code(404);
    header("Content-Type: text/html; charset=utf-8");
    echo '<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nicht gefunden</title><body style="font-family:sans-serif;text-align:center;padding:60px 20px;color:#333"><h2>Diese Seite gibt es nicht (mehr).</h2></body></html>';
    exit;
}
header("Content-Type: text/html; charset=utf-8");
header("Content-Security-Policy: sandbox allow-popups allow-popups-to-escape-sandbox; default-src 'none'; img-src * data: blob:; style-src 'unsafe-inline' *; font-src * data:; media-src * data:");
readfile($f);
