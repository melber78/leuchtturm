<?php
// ---------------------------------------------------------------
// Mein Tag: speichert den eigenen Stundenplan und die Tagespläne
// in material-daten/tagesplan.json (Gäste: material-daten/gaeste/<id>/).
// Wird von tagesplan.php per fetch() aufgerufen, antwortet mit JSON.
// Die Datei liegt in material-daten/ und wird bei Updates nie überschrieben.
// ---------------------------------------------------------------
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
date_default_timezone_set("Europe/Berlin");
header("Content-Type: application/json; charset=utf-8");
function antwort($ok, $daten = []){ echo json_encode(array_merge(["ok" => $ok], $daten), JSON_UNESCAPED_UNICODE); exit; }

require_once __DIR__ . "/gast-zugang-pruefen.php";
$gast = empty($_SESSION["leuchtturm_eingeloggt"]) ? lt_gast() : null;
if ($gast && !lt_gastDarf($gast, "tagesplan")) { http_response_code(403); antwort(false, ["fehler" => "Dieser Bereich ist für deinen Gast-Zugang nicht freigegeben."]); }
if (empty($_SESSION["leuchtturm_eingeloggt"]) && !$gast) { http_response_code(401); antwort(false, ["fehler" => "Du bist nicht mehr eingeloggt. Bitte in einem neuen Tab neu einloggen – deine Eingaben hier bleiben erhalten."]); }
if ($_SERVER["REQUEST_METHOD"] !== "POST") { http_response_code(405); antwort(false, ["fehler" => "Nur POST erlaubt."]); }
if (empty($_SESSION["tagesplan_csrf"]) || !hash_equals($_SESSION["tagesplan_csrf"], $_SERVER["HTTP_X_CSRF"] ?? "")) { http_response_code(403); antwort(false, ["fehler" => "Sitzung abgelaufen – bitte die Seite neu laden."]); }

$roh = file_get_contents("php://input");
if (strlen($roh) > 1024 * 1024) antwort(false, ["fehler" => "Die Daten sind zu groß."]);
// Als Objekte lesen, damit leere {} beim Speichern {} bleiben (nicht [])
$anfrage = json_decode($roh);
if (!is_object($anfrage)) antwort(false, ["fehler" => "Ungültige Anfrage."]);

// Nur Text, Zahlen und Ja/Nein – gekürzt und begrenzt verschachtelt
function bereinigen($wert, $tiefe = 0){
    if ($tiefe > 8) return null;
    if (is_array($wert)) { $neu = []; $i = 0; foreach ($wert as $v) { if (++$i > 300) break; $neu[] = bereinigen($v, $tiefe + 1); } return $neu; }
    if (is_object($wert)) { $neu = new stdClass(); $i = 0; foreach ($wert as $k => $v) { if (++$i > 300) break; $k = mb_substr((string)$k, 0, 60); if ($k === "" || $k[0] === "\0") continue; $neu->{$k} = bereinigen($v, $tiefe + 1); } return $neu; }
    if (is_string($wert)) return mb_substr(str_replace("\r", "", $wert), 0, 5000);
    if (is_bool($wert) || is_int($wert) || is_float($wert) || $wert === null) return $wert;
    return null;
}

$datei = lt_daten("tagesplan.json");

// Liest die Datei, ändert sie und schreibt sie zurück – unter einer Sperre. Beschädigte Datei → nichts schreiben.
function aktualisieren($datei, callable $aendern){
    $fp = fopen($datei, "c+");
    if (!$fp) return "Speichern nicht möglich (Schreibrechte für material-daten?).";
    flock($fp, LOCK_EX);
    $inhalt = stream_get_contents($fp);
    $d = json_decode($inhalt);
    if (!is_object($d)) {
        if (trim((string)$inhalt) !== "") { flock($fp, LOCK_UN); fclose($fp); return "tagesplan.json ist beschädigt – es wurde nichts geändert."; }
        $d = new stdClass();
    }
    if (!isset($d->tage) || !is_object($d->tage)) $d->tage = new stdClass();
    $aendern($d);
    ftruncate($fp, 0); rewind($fp);
    fwrite($fp, json_encode($d, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    fflush($fp); flock($fp, LOCK_UN); fclose($fp);
    return true;
}

$aktion = (string)($anfrage->aktion ?? "");

if ($aktion === "stundenplan_speichern") {
    $sp = bereinigen($anfrage->stundenplan ?? null);
    if (!is_object($sp)) antwort(false, ["fehler" => "Ungültiger Stundenplan."]);
    $erg = aktualisieren($datei, function ($d) use ($sp) { $d->stundenplan = $sp; });
    if ($erg !== true) antwort(false, ["fehler" => $erg]);
    antwort(true, ["zeit" => date("H:i")]);
}

// LRS-Kinder-Wochenplan (stundenplan.php): nur die festen Kinder EINER Stunde setzen – der restliche Stundenplan bleibt unberührt
if ($aktion === "lrs_kinder") {
    $wt = (int)($anfrage->wt ?? 0);
    $zid = (string)($anfrage->zid ?? "");
    $feld = ($anfrage->woche ?? "") === "B" ? "kinderB" : "kinder";
    if ($wt < 1 || $wt > 5 || !preg_match('/^[A-Za-z0-9_-]{1,40}$/', $zid)) antwort(false, ["fehler" => "Ungültige Stunde."]);
    $kinder = [];
    foreach ((array)($anfrage->kinder ?? []) as $k) { $k = mb_substr(trim((string)$k), 0, 24); if ($k !== "" && !in_array($k, $kinder, true)) $kinder[] = $k; }
    $kinder = array_slice($kinder, 0, 12);
    $erg = aktualisieren($datei, function ($d) use ($wt, $zid, $feld, $kinder) {
        if (!isset($d->stundenplan) || !is_object($d->stundenplan)) $d->stundenplan = new stdClass();
        $sp = $d->stundenplan;
        if (!isset($sp->tage) || !is_object($sp->tage)) $sp->tage = new stdClass();
        if (!isset($sp->tage->$wt) || !is_object($sp->tage->$wt)) $sp->tage->$wt = new stdClass();
        if (!isset($sp->tage->$wt->$zid) || !is_object($sp->tage->$wt->$zid)) $sp->tage->$wt->$zid = new stdClass();
        $e = $sp->tage->$wt->$zid;
        if (empty($e->art)) $e->art = "lrs";   // leere Stunde wird zur LRS-Stunde
        if ($kinder) $e->$feld = $kinder; else unset($e->$feld);
    });
    if ($erg !== true) antwort(false, ["fehler" => $erg]);
    antwort(true, ["zeit" => date("H:i")]);
}

// Mein Tag: Sozialtraining/Lernangebot fällt aus (Vertretung statt der Stunde) → im Jahresplan dieser Klasse
// „✗ ausgefallen“ setzen. Beim nächsten Öffnen des Bereichs rückt die Stunde automatisch in die nächste Woche.
// Jahresplan: eine Stunde einer Klasse nach hinten schieben (wie „Verschieben“ im Sozialtraining-Bereich)
function jp_stufenThema($w, $st){ return (is_array($w["einheiten"] ?? null) && array_key_exists($st, $w["einheiten"])) ? (string)($w["einheiten"][$st] ?? "") : (string)($w["einheit"] ?? ""); }
function jp_klasse($w, $kid){ $x = (is_array($w["klassen"] ?? null) && is_array($w["klassen"][$kid] ?? null)) ? $w["klassen"][$kid] : []; return ["status" => (string)($x["status"] ?? ((!empty($w["erledigt"]) && !isset($w["klassen"])) ? "gehalten" : "")), "einheit" => (string)($x["einheit"] ?? ""), "fortsetzung" => (string)($x["fortsetzung"] ?? "")]; }
function jp_einheit($p, $w, $kl){ $x = jp_klasse($w, $kl["id"]); return $x["einheit"] !== "" ? $x["einheit"] : (!empty($p["jeKlasse"]) ? "" : jp_stufenThema($w, (string)($kl["stufe"] ?? ""))); }
function jp_kw($d){ return (int)date("W", strtotime($d)); }
function jp_verschieben(&$p, $mo, $kl){
    $start = strtotime((string)($p["start"] ?? "")); $ende = strtotime((string)($p["ende"] ?? ""));
    if (!$start || !$ende) return null;
    $wochen = []; $t = strtotime("monday this week", $start);
    while ($t <= $ende && count($wochen) < 60) { $wochen[] = date("Y-m-d", $t); $t = strtotime("+7 days", $t); }
    $kid = $kl["id"]; $wo = &$p["wochen"];
    $id0 = jp_einheit($p, $wo[$mo] ?? [], $kl);
    if ($id0 === "") return null;
    $folge = array_values(array_filter($wochen, fn($d) => $d > $mo && empty($wo[$d]["frei"])));
    if (!$folge) return null;
    $kwNeu = jp_kw($folge[0]);
    if (jp_einheit($p, $wo[$folge[0]] ?? [], $kl) !== $id0) {
        $ziele = array_values(array_filter($folge, fn($d) => jp_klasse($wo[$d] ?? [], $kid)["status"] === ""));
        if (!$ziele) return null;
        $kwNeu = jp_kw($ziele[0]);
        $neu = [["id" => $id0, "fort" => ""]];
        foreach ($ziele as $d) $neu[] = ["id" => jp_einheit($p, $wo[$d] ?? [], $kl), "fort" => jp_klasse($wo[$d] ?? [], $kid)["fortsetzung"]];
        array_pop($neu);
        foreach ($ziele as $i => $d) {
            if ($neu[$i]["id"] === "" && !isset($wo[$d]["klassen"][$kid])) continue;
            if (!is_array($wo[$d] ?? null)) $wo[$d] = [];
            if (!is_array($wo[$d]["klassen"] ?? null)) $wo[$d]["klassen"] = [];
            $x = is_array($wo[$d]["klassen"][$kid] ?? null) ? $wo[$d]["klassen"][$kid] : [];
            $planId = !empty($p["jeKlasse"]) ? "" : jp_stufenThema($wo[$d], (string)($kl["stufe"] ?? ""));
            if ($neu[$i]["id"] !== "" && $neu[$i]["id"] !== $planId) $x["einheit"] = $neu[$i]["id"]; else unset($x["einheit"]);
            if (preg_match('/^Fortsetzung von KW/', (string)($x["notiz"] ?? ""))) unset($x["notiz"]);
            unset($x["fortsetzung"]);
            if ($neu[$i]["fort"] !== "" && $i > 0) { $x["fortsetzung"] = $ziele[$i - 1]; if (empty($x["notiz"])) $x["notiz"] = "Fortsetzung von KW " . jp_kw($ziele[$i - 1]); }
            $wo[$d]["klassen"][$kid] = $x ?: new stdClass();
        }
    }
    return ["id" => $id0, "kw" => $kwNeu];
}

if ($aktion === "plan_ausfall") {
    $DAT = ["sozial" => "sozialtraining.json", "lernangebot" => "lernangebot.json", "lernangebot-neu" => "lernangebot-neu.json"];
    $b = (string)($anfrage->bereich ?? ""); $kl = (string)($anfrage->klasse ?? ""); $datum = (string)($anfrage->datum ?? "");
    if (!isset($DAT[$b]) || !preg_match('/^[A-Za-z0-9_-]{1,40}$/', $kl) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $datum)) antwort(false, ["fehler" => "Ungültige Angaben."]);
    $mo = date("Y-m-d", strtotime($datum . " -" . ((int)date("N", strtotime($datum)) - 1) . " days"));
    $f = lt_daten($DAT[$b]);
    if (!file_exists($f)) antwort(true, ["geaendert" => false]);
    $fp = fopen($f, "c+"); flock($fp, LOCK_EX);
    $d = json_decode(stream_get_contents($fp), true);
    $geaendert = false; $erg = null;
    if (is_array($d) && is_array($d["jahresplan"] ?? null) && isset($d["jahresplan"]["wochen"]) && is_array($d["jahresplan"]["wochen"])) {
        $p = &$d["jahresplan"];
        $klassen = (is_array($p["klassen"] ?? null) && $p["klassen"]) ? $p["klassen"] : ($b === "lernangebot-neu"
            ? [["id" => "klasse1", "stufe" => "12"], ["id" => "klasse2", "stufe" => "34"]]
            : [["id" => "gs1", "stufe" => "12"], ["id" => "gs2", "stufe" => "12"], ["id" => "gs3", "stufe" => "34"], ["id" => "gs4", "stufe" => "34"]]);
        $klObj = null; foreach ($klassen as $k) if (is_array($k) && ($k["id"] ?? "") === $kl) $klObj = $k;
        $w = is_array($p["wochen"][$mo] ?? null) ? $p["wochen"][$mo] : [];
        $roh = is_array($w["klassen"][$kl] ?? null) ? $w["klassen"][$kl] : [];
        $st = $klObj ? jp_klasse($w, $kl)["status"] : "x";
        if ($klObj && empty($w["frei"]) && ($st === "" || $st === "ausgefallen")) {
            $notiz = "Vertretung am " . date("d.m.", strtotime($datum));
            // gleich in die nächste Woche schieben, die folgenden Stunden der Klasse rücken nach
            $erg = empty($roh["nichtSchieben"]) ? jp_verschieben($p, $mo, $klObj) : null;
            if (!is_array($p["wochen"][$mo] ?? null)) $p["wochen"][$mo] = [];
            if (!is_array($p["wochen"][$mo]["klassen"] ?? null)) $p["wochen"][$mo]["klassen"] = [];
            $x = is_array($p["wochen"][$mo]["klassen"][$kl] ?? null) ? $p["wochen"][$mo]["klassen"][$kl] : [];
            $x["status"] = $erg ? "verschoben" : "ausgefallen";
            if (strpos((string)($x["notiz"] ?? ""), $notiz) === false) $x["notiz"] = trim(($x["notiz"] ?? "") . " " . $notiz);
            if ($erg && strpos($x["notiz"], "verschoben auf") === false) $x["notiz"] .= " – verschoben auf KW " . $erg["kw"];
            $p["wochen"][$mo]["klassen"][$kl] = $x;
            $geaendert = true;
        }
        unset($p);
    }
    if ($geaendert) { ftruncate($fp, 0); rewind($fp); fwrite($fp, json_encode($d, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)); fflush($fp); }
    flock($fp, LOCK_UN); fclose($fp);
    antwort(true, ["geaendert" => $geaendert, "verschoben" => $erg, "jahresplan" => $geaendert ? $d["jahresplan"] : null]);
}

if ($aktion === "tag_speichern") {
    $datum = (string)($anfrage->datum ?? "");
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $datum)) antwort(false, ["fehler" => "Ungültiges Datum."]);
    $tag = isset($anfrage->tag) ? bereinigen($anfrage->tag) : null;
    if ($tag !== null && !is_object($tag)) antwort(false, ["fehler" => "Ungültiger Tagesplan."]);
    $erg = aktualisieren($datei, function ($d) use ($datum, $tag) {
        if ($tag === null) unset($d->tage->$datum);
        else $d->tage->$datum = $tag;
        if (count((array)$d->tage) > 1200) {   // sehr alte Tage aufräumen (älter als 2 Jahre)
            $grenze = date("Y-m-d", strtotime("-2 years"));
            foreach (array_keys((array)$d->tage) as $k) if ($k < $grenze) unset($d->tage->$k);
        }
    });
    if ($erg !== true) antwort(false, ["fehler" => $erg]);
    antwort(true, ["zeit" => date("H:i")]);
}

// Handy-Widget: neuen Zugangscode erzeugen (nur Melanie, nie Gäste). Der alte Code gilt danach nicht mehr.
if ($aktion === "widget_schluessel") {
    if ($gast) { http_response_code(403); antwort(false, ["fehler" => "Nur im eigenen Zugang möglich."]); }
    $ordner = __DIR__ . "/material-daten";
    if (!is_dir($ordner)) mkdir($ordner, 0775, true);
    if (!file_exists("$ordner/.htaccess")) @file_put_contents("$ordner/.htaccess", "Require all denied\nDeny from all\n");
    $schluessel = bin2hex(random_bytes(20));
    $ok = file_put_contents("$ordner/widget.json", json_encode(["schluessel" => $schluessel, "erstellt" => date("c")], JSON_PRETTY_PRINT), LOCK_EX);
    if ($ok === false) antwort(false, ["fehler" => "Der Code konnte nicht gespeichert werden."]);
    antwort(true, ["schluessel" => $schluessel]);
}

antwort(false, ["fehler" => "Unbekannte Aktion."]);
