<?php
/* Hoffest-Planer – gemeinsame Funktionen (Zugang, Code, Speicher)
   Lehrkraft: im Leuchtturm angemeldet oder Gast mit Freigabe „hoffest“.
   Schüler: mit dem Hoffest-Code (steht im Planer unter „Schüler-Zugang“). */
require_once __DIR__ . "/../gast-zugang-pruefen.php";
if (session_status() !== PHP_SESSION_ACTIVE) session_start();

function hf_dir() {
    $d = __DIR__ . "/../material-daten/hoffest";
    if (!is_dir($d)) @mkdir($d, 0775, true);
    if (!file_exists($d . "/.htaccess")) @file_put_contents($d . "/.htaccess", "Require all denied\nDeny from all\n");
    return $d;
}
function hf_datei() { return hf_dir() . "/hoffest.json"; }
function hf_lehrkraft() {
    return !empty($_SESSION["leuchtturm_eingeloggt"]) || lt_gastDarf(lt_gast(), "hoffest");
}
function hf_codeNorm($s) { return strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string)$s)); }
function hf_neuerCode() {
    $z = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; $c = "";
    for ($i = 0; $i < 6; $i++) $c .= $z[random_int(0, strlen($z) - 1)];
    @file_put_contents(hf_dir() . "/code.json", json_encode(["code" => $c]));
    return $c;
}
function hf_code() {
    $f = hf_dir() . "/code.json";
    $d = file_exists($f) ? json_decode((string)file_get_contents($f), true) : null;
    return !empty($d["code"]) ? $d["code"] : hf_neuerCode();
}
function hf_schueler() {
    if (!empty($_SESSION["hf_code"]) && hash_equals(hf_code(), (string)$_SESSION["hf_code"])) return true;
    // installierte App / Schülerlaptop: Code bleibt gemerkt, bis „Neuer Code“ gedrückt wird
    if (!empty($_COOKIE["hf_code"]) && hash_equals(hf_code(), hf_codeNorm($_COOKIE["hf_code"]))) { $_SESSION["hf_code"] = hf_code(); return true; }
    return false;
}
function hf_codeMerken() {
    $https = (!empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off") || (($_SERVER["HTTP_X_FORWARDED_PROTO"] ?? "") === "https");
    $pfad = rtrim(str_replace("\\", "/", dirname($_SERVER["SCRIPT_NAME"] ?? "/hoffest/index.php")), "/") . "/";
    setcookie("hf_code", hf_code(), ["expires" => time() + 200 * 86400, "path" => $pfad, "secure" => $https, "httponly" => true, "samesite" => "Lax"]);
}
function hf_basisUrl() {
    $https = (!empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off") || (($_SERVER["HTTP_X_FORWARDED_PROTO"] ?? "") === "https");
    $pfad = rtrim(str_replace("\\", "/", dirname($_SERVER["SCRIPT_NAME"] ?? "/hoffest/index.php")), "/");
    $pfad = preg_replace('#/hoffest$#', '', $pfad);
    return ($https ? "https" : "http") . "://" . ($_SERVER["HTTP_HOST"] ?? "localhost") . $pfad;
}
