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
    if (!empty($_SESSION["leuchtturm_eingeloggt"]) || lt_gastDarf(lt_gast(), "hoffest")) return true;
    if (!empty($_SESSION["hf_lehrer"]) && hash_equals(hf_lehrerCode(), (string)$_SESSION["hf_lehrer"])) return true;
    return hf_lkAusCookie();
}
/* Lehrer-Code: Kolleginnen melden sich damit an jeder Tafel/jedem Gerät als Lehrkraft an (ohne Gastzugang). */
function hf_neuerLehrerCode() {
    $z = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; $c = "";
    for ($i = 0; $i < 8; $i++) $c .= $z[random_int(0, strlen($z) - 1)];
    @file_put_contents(hf_dir() . "/lehrercode.json", json_encode(["code" => $c]));
    return $c;
}
function hf_lehrerCode() {
    $f = hf_dir() . "/lehrercode.json";
    $d = file_exists($f) ? json_decode((string)file_get_contents($f), true) : null;
    return !empty($d["code"]) ? $d["code"] : hf_neuerLehrerCode();
}
function hf_owner() { return !empty($_SESSION["leuchtturm_eingeloggt"]); }
function hf_lehrerMerken() {
    $_SESSION["hf_lehrer"] = hf_lehrerCode();
    $wert = "lc|" . hash_hmac("sha256", "lc|" . hf_lehrerCode(), hf_geheim());
    setcookie("hf_lk", $wert, ["expires" => time() + 200 * 86400, "path" => hf_cookiePfad(), "secure" => hf_https(), "httponly" => true, "samesite" => "Lax"]);
}
/* Lehrkraft auf diesem Gerät merken (200 Tage) – nur für den Hoffest-Planer.
   Gilt nicht mehr, sobald der Gast-Zugang gesperrt/gelöscht oder die Freigabe „hoffest“ entfernt wird.
   Alle Geräte abmelden: material-daten/hoffest/geheim.txt löschen. */
function hf_geheim() {
    $f = hf_dir() . "/geheim.txt";
    $g = file_exists($f) ? trim((string)file_get_contents($f)) : "";
    if (strlen($g) < 32) { $g = bin2hex(random_bytes(32)); @file_put_contents($f, $g); }
    return $g;
}
function hf_cookiePfad() { return rtrim(str_replace("\\", "/", dirname($_SERVER["SCRIPT_NAME"] ?? "/hoffest/index.php")), "/") . "/"; }
function hf_https() { return (!empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off") || (($_SERVER["HTTP_X_FORWARDED_PROTO"] ?? "") === "https"); }
function hf_lkSetzen() {
    if (headers_sent()) return;
    if (!empty($_SESSION["leuchtturm_eingeloggt"])) $wer = "owner";
    elseif (($g = lt_gast()) && lt_gastDarf($g, "hoffest")) $wer = "g:" . $g["id"];
    else return;
    $wert = $wer . "|" . hash_hmac("sha256", $wer, hf_geheim());
    if (($_COOKIE["hf_lk"] ?? "") === $wert) return;
    setcookie("hf_lk", $wert, ["expires" => time() + 200 * 86400, "path" => hf_cookiePfad(), "secure" => hf_https(), "httponly" => true, "samesite" => "Lax"]);
}
function hf_lkAusCookie() {
    $c = (string)($_COOKIE["hf_lk"] ?? "");
    if (!preg_match('/^(owner|lc|g:[a-f0-9]{12})\|([a-f0-9]{64})$/', $c, $m)) return false;
    if ($m[1] === "lc") return hash_equals(hash_hmac("sha256", "lc|" . hf_lehrerCode(), hf_geheim()), $m[2]);
    if (!hash_equals(hash_hmac("sha256", $m[1], hf_geheim()), $m[2])) return false;
    if ($m[1] === "owner") return true;
    $id = substr($m[1], 2);
    foreach (lt_gaesteLesen() as $g) {
        if (($g["id"] ?? "") !== $id) continue;
        if (!empty($g["gesperrt"])) return false;
        if (!empty($g["bis"]) && strtotime($g["bis"] . " 23:59:59") < time()) return false;
        return lt_gastDarf($g, "hoffest");
    }
    return false;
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
