<?php
/* Hoffest-Planer – Speicher-Schnittstelle. Daten in material-daten/hoffest/hoffest.json */
require __DIR__ . "/lib.php";
header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");
header("X-Robots-Tag: noindex");

function antwort($data, $code = 200) { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }

$lehrkraft = hf_lehrkraft();
if (!$lehrkraft && !hf_schueler()) antwort(["fehler" => "Bitte zuerst mit dem Hoffest-Code anmelden."], 401);

$file = hf_datei();
$method = $_SERVER["REQUEST_METHOD"] ?? "GET";

if ($method === "GET") {
    if (!file_exists($file)) antwort(["doc" => null]);
    $raw = (string)file_get_contents($file);
    echo '{"doc":' . ($raw !== "" ? $raw : "null") . '}';
    exit;
}
if ($method !== "POST") antwort(["fehler" => "Methode nicht erlaubt"], 405);

$in = json_decode((string)file_get_contents("php://input"), true);
if (!is_array($in) || empty($in["op"])) antwort(["fehler" => "Ungültige Anfrage"], 400);
$op = $in["op"];

if ($op === "neuerLehrerCode") {
    if (!hf_owner()) antwort(["fehler" => "Den Lehrer-Code kann nur Melanie neu erzeugen."], 403);
    antwort(["code" => hf_neuerLehrerCode()]);
}
if ($op === "neuerCode") {
    if (!$lehrkraft) antwort(["fehler" => "Nur für Lehrkräfte."], 403);
    antwort(["code" => hf_neuerCode()]);
}

$colls = ["tasks", "klassen", "einkauf", "deko", "kontakte", "bereiche", "stellplan"];
$geschuetzt = ["text", "artikel", "name", "thema", "lehrer", "kl", "platz", "aus", "mitmach", "b", "gruppe"];
$braucht = in_array($op, ["del", "meta", "reset"], true);
if ($op === "set" && is_array($in["f"] ?? null)) {
    foreach (array_keys($in["f"]) as $k) if (in_array($k, $geschuetzt, true)) { $braucht = true; break; }
}
if ($braucht && !$lehrkraft) antwort(["fehler" => "Das darf nur die Lehrkraft ändern."], 403);
if ($op === "init" && !$lehrkraft && file_exists($file)) antwort(["fehler" => "Schon angelegt."], 409);

function hf_saeubern($v, $t = 0) {
    if ($t > 8) return null;
    if (is_string($v)) return mb_substr($v, 0, 2000);
    if (is_bool($v) || is_int($v) || is_float($v) || $v === null) return $v;
    if (is_array($v)) { $o = []; foreach ($v as $k => $w) $o[is_int($k) ? $k : mb_substr((string)$k, 0, 40)] = hf_saeubern($w, $t + 1); return $o; }
    return null;
}
$in = hf_saeubern($in);

$fp = fopen($file, "c+");
if (!$fp) antwort(["fehler" => "Speicher nicht beschreibbar"], 500);
flock($fp, LOCK_EX);
$raw = stream_get_contents($fp);
$doc = $raw ? json_decode($raw, true) : null;

if ($doc) { // tägliche Sicherung
    $b = hf_dir() . "/sicherung-" . date("Y-m-d") . ".json";
    if (!file_exists($b)) @file_put_contents($b, $raw);
}

$c = $in["coll"] ?? "";
switch ($op) {
    case "init":  if (!$doc && is_array($in["doc"] ?? null)) $doc = $in["doc"]; break;
    case "reset": if (is_array($in["doc"] ?? null)) $doc = $in["doc"]; break;
    case "meta":  if ($doc && is_array($in["f"] ?? null)) $doc["meta"] = array_merge($doc["meta"] ?? [], $in["f"]); break;
    case "add":
        if ($doc && in_array($c, $colls, true) && !is_array($doc[$c] ?? null)) $doc[$c] = [];
        if ($doc && in_array($c, $colls, true) && is_array($in["item"] ?? null) && !empty($in["item"]["id"]) && !in_array($in["item"]["id"], array_column($doc[$c], "id"), true)) $doc[$c][] = $in["item"];
        break;
    case "set":
        if ($doc && in_array($c, $colls, true)) {
            foreach ($doc[$c] as &$it) if (($it["id"] ?? null) === ($in["id"] ?? "")) { $it = array_merge($it, $in["f"] ?? []); break; }
            unset($it);
        }
        break;
    case "del":
        if ($doc && in_array($c, $colls, true)) $doc[$c] = array_values(array_filter($doc[$c], fn($x) => ($x["id"] ?? null) !== ($in["id"] ?? "")));
        break;
}

if ($doc) {
    $doc["v"] = ($doc["v"] ?? 0) + 1;
    $json = json_encode($doc, JSON_UNESCAPED_UNICODE);
    ftruncate($fp, 0); rewind($fp); fwrite($fp, $json); fflush($fp);
} else $json = "null";
flock($fp, LOCK_UN); fclose($fp);
echo '{"doc":' . $json . '}';
