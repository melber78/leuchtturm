<?php
/* ============================================================
   Leuchtturm – Klassen-Galerie der Code-Werkstatt (gemeinsame Funktionen)
   Daten: material-daten/code-galerie/galerien.json  (Galerien + Seitenliste)
          material-daten/code-galerie/<galerie-id>/<seiten-id>.html
   Es werden nur Vornamen/Kürzel gespeichert, keine Nachnamen.
   ============================================================ */
const CG_MAX_SEITEN = 80;          // pro Galerie
const CG_MAX_BYTES  = 300000;      // pro Seite
const CG_ZEICHEN    = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function cg_dir() {
    $d = dirname(__DIR__) . "/material-daten/code-galerie";
    if (!is_dir($d)) @mkdir($d, 0775, true);
    return $d;
}
function cg_lesen() {
    $f = cg_dir() . "/galerien.json";
    $d = is_file($f) ? json_decode((string)file_get_contents($f), true) : [];
    return is_array($d) ? $d : [];
}
// Lesen – ändern – speichern unter Sperre. $fn bekommt die Liste per Referenz.
function cg_aendern(callable $fn) {
    $f = cg_dir() . "/galerien.json";
    $h = @fopen($f, "c+");
    if (!$h) throw new Exception("Die Galerie kann gerade nicht gespeichert werden.");
    flock($h, LOCK_EX);
    $d = json_decode((string)stream_get_contents($h), true);
    if (!is_array($d)) $d = [];
    try { $erg = $fn($d); }
    catch (Throwable $e) { flock($h, LOCK_UN); fclose($h); throw $e; }
    ftruncate($h, 0); rewind($h);
    fwrite($h, json_encode(array_values($d), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    fflush($h); flock($h, LOCK_UN); fclose($h);
    return $erg;
}
function cg_code($s) { return strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string)$s)); }
function cg_findeCode($liste, $code) {
    $code = cg_code($code);
    if ($code === "") return -1;
    foreach ($liste as $i => $g) if (($g["code"] ?? "") === $code) return $i;
    return -1;
}
function cg_findeId($liste, $id) {
    foreach ($liste as $i => $g) if (($g["id"] ?? "") === $id) return $i;
    return -1;
}
function cg_neuerCode($liste) {
    do {
        $c = "";
        for ($i = 0; $i < 6; $i++) $c .= CG_ZEICHEN[random_int(0, strlen(CG_ZEICHEN) - 1)];
    } while (cg_findeCode($liste, $c) >= 0);
    return $c;
}
// Adresse des Leuchtturms (eine Ebene über informatik/) für Kurzlinks …/w, …/g, …/s
function cg_kurzBasis() { return preg_replace('#/informatik$#', '', cg_basisUrl()); }
function cg_ohneSchema($u) { return preg_replace('#^https?://#', '', $u); }
function cg_basisUrl() {
    $schema = (!empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off") ? "https" : "http";
    return $schema . "://" . ($_SERVER["HTTP_HOST"] ?? "") . rtrim(str_replace("\\", "/", dirname($_SERVER["SCRIPT_NAME"] ?? "/")), "/");
}
// Seitenliste ohne geheime Schlüssel (für Anzeige)
function cg_seitenOeffentlich($g) {
    return array_map(fn($s) => ["id" => $s["id"], "name" => $s["name"], "zeit" => $s["zeit"]], $g["seiten"] ?? []);
}
function cg_ordnerLoeschen($dir) {
    if (!is_dir($dir)) return;
    foreach (glob($dir . "/*.html") ?: [] as $f) @unlink($f);
    @rmdir($dir);
}

/* ---------- Werkstatt-Code: Schüler öffnen die Werkstatt nur mit diesem Code ---------- */
function cw_datei() { return cg_dir() . "/werkstatt-code.json"; }
function cw_code() {
    $d = is_file(cw_datei()) ? json_decode((string)file_get_contents(cw_datei()), true) : null;
    if (is_array($d) && !empty($d["code"])) return $d["code"];
    return cw_neuerCode();
}
function cw_neuerCode() {
    $c = "";
    for ($i = 0; $i < 6; $i++) $c .= CG_ZEICHEN[random_int(0, strlen(CG_ZEICHEN) - 1)];
    file_put_contents(cw_datei(), json_encode(["code" => $c, "geaendert" => date("c")]), LOCK_EX);
    return $c;
}
// Angemeldet im Leuchtturm (Melanie oder Gast mit Freigabe)?
function cw_lehrkraft() {
    require_once dirname(__DIR__) . "/gast-zugang-pruefen.php";
    if (!empty($_SESSION["leuchtturm_eingeloggt"])) return true;
    $g = lt_gast();
    return $g && lt_gastDarfEinen($g, ["code-werkstatt", "informatik"]);
}
