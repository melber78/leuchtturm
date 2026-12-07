<?php
/* Code-Werkstatt für Schüler: öffnet sich nur mit dem aktuellen Werkstatt-Code
   (oder für angemeldete Lehrkräfte). Ändert die Lehrkraft den Code, sind alle draußen. */
require __DIR__ . "/galerie-lib.php";
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
header("Cache-Control: no-store");
header("X-Robots-Tag: noindex");
$aktuell = cw_code();
$fehler = false;
// Kurzlink mit Code (…/w?ABC123): direkt hinein
if (isset($_GET["c"])) {
    if (hash_equals($aktuell, cg_code($_GET["c"]))) { $_SESSION["cw_code"] = $aktuell; header("Location: werkstatt.php"); exit; }
    usleep(700000);
    $fehler = true;
}
if (($_SERVER["REQUEST_METHOD"] ?? "") === "POST") {
    if (hash_equals($aktuell, cg_code($_POST["code"] ?? ""))) {
        $_SESSION["cw_code"] = $aktuell;
        header("Location: werkstatt.php"); exit;
    }
    usleep(700000);
    $fehler = true;
}
if (cw_lehrkraft() || hash_equals($aktuell, (string)($_SESSION["cw_code"] ?? ""))) {
    define("CW_OK", true);
    require __DIR__ . "/werkstatt-vorlage.php";
    exit;
}
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Code-Werkstatt</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#123528;color:#fff;font:17px/1.5 "Atkinson Hyperlegible",system-ui,sans-serif;padding:20px}
.box{width:100%;max-width:400px;text-align:center}
svg{display:block;margin:0 auto 12px}
h1{font-size:30px;line-height:1.1;margin:0 0 6px}
p{color:#b9dccb;margin:0 0 18px}
input{width:100%;font:600 30px "JetBrains Mono",ui-monospace,monospace;text-align:center;letter-spacing:.2em;text-transform:uppercase;padding:12px;border-radius:12px;border:2px solid #2c5a47;background:#fff;color:#123528}
input:focus{outline:3px solid #f0b840;outline-offset:2px}
button{width:100%;margin-top:12px;min-height:50px;border:0;border-radius:12px;background:#f0b840;color:#2a1d00;font:700 18px "Atkinson Hyperlegible",sans-serif;cursor:pointer}
.fehler{color:#ffb4a3;font-weight:700;margin:12px 0 0}
</style>
</head>
<body>
<form class="box" method="post">
  <svg width="64" height="64" viewBox="0 0 38 38" aria-hidden="true"><rect x="2" y="6" width="34" height="26" rx="5" fill="#2a8a5e"/><rect x="2" y="6" width="34" height="7" rx="3" fill="#1b6345"/><circle cx="7" cy="9.5" r="1.4" fill="#f0b840"/><circle cx="11" cy="9.5" r="1.4" fill="#cfe8da"/><path d="M13 19l-4 4 4 4M25 19l4 4-4 4M21 17l-4 12" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <h1>Code-Werkstatt</h1>
  <p>Gib den Werkstatt-Code ein, der an der Tafel steht.</p>
  <input name="code" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Werkstatt-Code" required autofocus>
  <button type="submit">Werkstatt öffnen</button>
  <?php if ($fehler): ?><p class="fehler" role="alert">Der Code stimmt nicht. Schau noch einmal an die Tafel.</p><?php endif; ?>
</form>
</body>
</html>
