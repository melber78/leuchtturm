<?php
// ---------------------------------------------------------------
// Kinder-Akte: Förderplan, bearbeitete Blätter und Stunden je Kürzel.
// Schnittstelle (POST, JSON) für trainingshefte.php und lrs.php.
// Gespeichert wird nur unter dem Kürzel – nie Namen.
// ---------------------------------------------------------------

session_start();
require_once __DIR__ . "/gast-zugang-pruefen.php";
header("Content-Type: application/json; charset=utf-8");

$aktenDatei  = lt_daten("akten.json");
$kinderDatei = lt_daten("kinder.json");
if (!is_dir(dirname($aktenDatei))) mkdir(dirname($aktenDatei), 0775, true);
if (!file_exists($aktenDatei)) file_put_contents($aktenDatei, "{}");

$antwort = function ($ok, $daten = []) {
    echo json_encode(array_merge(["ok" => $ok], $daten), JSON_UNESCAPED_UNICODE);
    exit;
};
if (!lt_apiErlaubt(["akten", "lrs"])) {
    http_response_code(401);
    $antwort(false, ["fehler" => "Du bist nicht mehr eingeloggt. Bitte in einem neuen Tab neu einloggen."]);
}
if ($_SERVER["REQUEST_METHOD"] !== "POST") $antwort(false, ["fehler" => "Nur POST."]);

$eingabe = json_decode((string)file_get_contents("php://input"), true);
if (!is_array($eingabe)) $antwort(false, ["fehler" => "Ungültige Anfrage."]);

$FUNKTIONEN = ["aufmerksamkeit", "optdiff", "optged", "optser", "akdiff", "akged", "akser", "koerper", "raum"];
$RS = ["schaerfung", "cktz", "dehnung", "ie", "sss", "auslaut", "aeau", "dasdass", "grossklein", "vf", "doppelvokal", "iglich", "spst", "silbenh", "chsx"];
$WEITERE = ["lesen", "schreiben", "sonstiges"];
$LESEN = ["buchstaben", "silben", "woerter", "saetze", "texte"];
$lesebuchstaben = fn($t) => mb_substr(trim(preg_replace('/[^a-zäöüß ,]/u', '', mb_strtolower((string)$t))), 0, 120);
$STAND = ["offen", "teilweise", "erreicht"];

$aktion = (string)($eingabe["aktion"] ?? "");

// ---------------------------------------------------------------
// Nicht gehaltene LRS-Stunden automatisch weiterschieben (für alle Kinder):
// Ist die Woche einer geplanten Stunde (○ geplant) vorbei, rückt sie eine Woche weiter auf denselben
// Wochentag – bis sie wieder in der Zukunft liegt, Ferienwochen aus dem Jahresplan werden übersprungen.
// Alle späteren geplanten Stunden dieses Kindes rücken genauso weit mit (die Reihenfolge bleibt).
// Gilt erst ab der Woche, in der es eingeschaltet wurde. „auto_rueckgaengig“ nimmt es zurück.
// ---------------------------------------------------------------
if ($aktion === "auto_verschieben" || $aktion === "auto_rueckgaengig" || $aktion === "tag_ausgefallen") {
    $metaDatei = lt_daten("lrs-auto-verschieben.json");
    $meta = json_decode((string)@file_get_contents($metaDatei), true) ?: [];
    $montag = fn($d) => date("Y-m-d", strtotime($d . " -" . ((int)date("N", strtotime($d)) - 1) . " days"));
    $heuteMo = $montag(date("Y-m-d"));
    if (empty($meta["ab"]) && $aktion === "auto_verschieben") { $meta["ab"] = $heuteMo; file_put_contents($metaDatei, json_encode($meta)); $antwort(true, ["verschoben" => []]); }
    $ferien = [];
    $plan = json_decode((string)@file_get_contents(lt_daten("sozialtraining.json")), true);
    foreach ((array)($plan["jahresplan"]["wochen"] ?? []) as $wo => $w) if (is_array($w) && !empty($w["frei"])) $ferien[$wo] = true;
    $fp = fopen($aktenDatei, "c+"); flock($fp, LOCK_EX);
    $alle = json_decode(stream_get_contents($fp), true);
    if (!is_array($alle)) { flock($fp, LOCK_UN); fclose($fp); $antwort(false, ["fehler" => "akten.json konnte nicht gelesen werden – es wurde nichts geändert."]); }
    $liste = []; $geaendert = false;
    // Eine Stunde eine Woche weiter (bis sie in der Zukunft liegt, Ferien überspringen); spätere geplante Stunden rücken mit
    $weiter = function (&$ak, $k, $id) use ($montag, $ferien, &$liste) {
        $alt = null; foreach ($ak["stunden"] as $st) if (($st["id"] ?? "") === $id && ($st["status"] ?? "") === "offen") $alt = $st["datum"];
        if ($alt === null) return false;
        $neu = $alt; $n = 0;
        do { $neu = date("Y-m-d", strtotime($neu . " +7 days")); $n++; } while (($neu < date("Y-m-d") || isset($ferien[$montag($neu)])) && $n < 60);
        $tage = $n * 7;
        foreach ($ak["stunden"] as &$st) {
            if (($st["status"] ?? "") !== "offen") continue;
            if ($st["id"] === $id) { $liste[] = ["kind" => $k, "id" => $st["id"], "datum" => $st["datum"], "neu" => $neu, "inhalt" => mb_substr((string)($st["inhalt"] ?? ""), 0, 60), "ausloeser" => true];
                $st["vorher"] = $st["datum"]; $st["datum"] = $neu; $st["auto"] = true; }
            elseif ($st["datum"] > $alt) {
                $d = date("Y-m-d", strtotime($st["datum"] . " +" . $tage . " days"));
                while (isset($ferien[$montag($d)])) $d = date("Y-m-d", strtotime($d . " +7 days"));
                $liste[] = ["kind" => $k, "id" => $st["id"], "datum" => $st["datum"], "neu" => $d, "inhalt" => "", "ausloeser" => false];
                $st["vorher"] = $st["datum"]; $st["datum"] = $d;
            }
        }
        unset($st);
        usort($ak["stunden"], fn($a, $b) => strcmp($b["datum"], $a["datum"]));
        return true;
    };
    if ($aktion === "tag_ausgefallen") {
        // Mein Tag: Die LRS-Stunde wurde durch Vertretung o. Ä. ersetzt → diese Stunden gleich in die nächste Woche
        foreach ((array)($eingabe["liste"] ?? []) as $r) {
            $k = (string)($r["kind"] ?? ""); if (!isset($alle[$k]["stunden"]) || !is_array($alle[$k]["stunden"])) continue;
            if ($weiter($alle[$k], $k, (string)($r["id"] ?? ""))) $geaendert = true;
        }
    } elseif ($aktion === "auto_rueckgaengig") {
        foreach (array_reverse((array)($eingabe["liste"] ?? [])) as $r) {
            $k = (string)($r["kind"] ?? ""); if (!isset($alle[$k]["stunden"])) continue;
            foreach ($alle[$k]["stunden"] as &$st) {
                if (($st["id"] ?? "") !== ($r["id"] ?? "") || !preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)($r["datum"] ?? ""))) continue;
                $st["datum"] = $r["datum"]; if (!empty($r["ausloeser"])) $st["nichtSchieben"] = true; unset($st["auto"]); $geaendert = true;
            }
            unset($st);
            usort($alle[$k]["stunden"], fn($a, $b) => strcmp($b["datum"], $a["datum"]));
        }
    } else {
        foreach ($alle as $k => &$ak) {
            if (!is_array($ak) || empty($ak["stunden"])) continue;
            // Reparatur: Stunde in der Zukunft, aber als „gehalten“ eingetragen (nie vorgezogen) → wieder ○ geplant
            foreach ($ak["stunden"] as &$st) if (($st["status"] ?? "") === "erledigt" && ($st["datum"] ?? "") > date("Y-m-d") && empty($st["vorher"])) { $st["status"] = "offen"; $geaendert = true; }
            unset($st);
            // älteste verpasste Stunde zuerst
            $verpasst = array_values(array_filter($ak["stunden"], fn($st) => ($st["status"] ?? "") === "offen" && empty($st["nichtSchieben"])
                && ($st["datum"] ?? "") >= $meta["ab"] && $montag($st["datum"]) < $heuteMo));
            usort($verpasst, fn($a, $b) => strcmp($a["datum"], $b["datum"]));
            foreach ($verpasst as $v) {
                // aktuelles Datum dieser Stunde (kann durch eine frühere Verschiebung schon gewandert sein)
                $alt = null; foreach ($ak["stunden"] as $st) if ($st["id"] === $v["id"]) $alt = $st["datum"];
                if ($alt === null || $montag($alt) >= $heuteMo) continue;
                if ($weiter($ak, $k, $v["id"])) $geaendert = true;
            }
            if ($geaendert) usort($ak["stunden"], fn($a, $b) => strcmp($b["datum"], $a["datum"]));
        }
        unset($ak);
    }
    if ($geaendert) { ftruncate($fp, 0); rewind($fp); fwrite($fp, json_encode($alle, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)); fflush($fp); }
    flock($fp, LOCK_UN); fclose($fp);
    $antwort(true, ["verschoben" => $liste]);
}

$kind = trim((string)($eingabe["kind"] ?? ""));
$kinder = json_decode((string)@file_get_contents($kinderDatei), true);
$codes = is_array($kinder) ? array_map(fn($k) => $k["code"], $kinder) : [];
if (!in_array($kind, $codes, true)) $antwort(false, ["fehler" => "Das Kürzel „" . $kind . "“ gibt es nicht. Bitte zuerst unter Kinder-Akten anlegen."]);

$text = fn($w, $max) => mb_substr(trim((string)$w), 0, $max);
$zeile = fn($w, $max) => mb_substr(trim(preg_replace('/\s+/u', ' ', (string)$w)), 0, $max);
// Rezept einer Stunde (welche Blätter in welcher Phase) – nur kleine, einfache Daten übernehmen
$rezeptPruefen = function ($r) {
    if (!is_array($r) || !isset($r["items"]) || !is_array($r["items"])) return null;
    $json = json_encode($r, JSON_UNESCAPED_UNICODE);
    if ($json === false || strlen($json) > 20000) return null;
    return json_decode($json, true);
};
$stundenStatus = fn($w, $std = "erledigt") => in_array($w, ["offen", "angefangen", "erledigt"], true) ? $w : $std;
$datum = fn($d, $leer = false) => preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)$d) ? (string)$d : ($leer ? "" : date("Y-m-d"));
$liste = fn($l, $erlaubt) => array_values(array_unique(array_filter(is_array($l) ? $l : [], fn($k) => in_array($k, $erlaubt, true))));

// Lesen – ändern – schreiben unter einer Sperre; eine beschädigte Datei wird nie überschrieben
$fp = fopen($aktenDatei, "c+");
if (!$fp) $antwort(false, ["fehler" => "akten.json konnte nicht geöffnet werden (Schreibrechte im Ordner material-daten?)."]);
flock($fp, LOCK_EX);
$inhalt = stream_get_contents($fp);
$alle = json_decode($inhalt, true);
if (!is_array($alle)) {
    if (trim((string)$inhalt) !== "" && trim((string)$inhalt) !== "[]") { flock($fp, LOCK_UN); fclose($fp); $antwort(false, ["fehler" => "akten.json ist beschädigt – es wurde nichts geändert."]); }
    $alle = [];
}
$akte = $alle[$kind] ?? [];
$akte += ["klasse" => "", "plan" => [], "erledigt" => [], "stunden" => [], "lernstand" => []];
$akte["plan"] += ["von" => "", "bis" => "", "f" => [], "r" => [], "l" => [], "lb" => "", "ziele" => [], "notiz" => "", "geaendert" => ""];
$geaendert = false; $meldung = "";

switch ($aktion) {
    case "laden":
        break;

    // komplette Förderplan-Seite aus der Akte
    case "plan_speichern":
        $p = (array)($eingabe["plan"] ?? []);
        $ziele = [];
        foreach (array_slice((array)($p["ziele"] ?? []), 0, 40) as $z) {
            $bereich = (string)($z["bereich"] ?? "sonstiges");
            if (!in_array($bereich, array_merge($FUNKTIONEN, $RS, $LESEN, $WEITERE), true)) $bereich = "sonstiges";
            $ziel = $text($z["ziel"] ?? "", 400);
            $massnahme = $text($z["massnahme"] ?? "", 600);
            if ($ziel === "" && $massnahme === "") continue;
            $ziele[] = [
                "id" => preg_match('/^z_[a-z0-9]+$/', (string)($z["id"] ?? "")) ? $z["id"] : uniqid("z_"),
                "bereich" => $bereich, "ziel" => $ziel, "massnahme" => $massnahme,
                "stand" => in_array($z["stand"] ?? "", $STAND, true) ? $z["stand"] : "offen",
                "pruefung" => $datum($z["pruefung"] ?? "", true),
                "beobachtung" => $text($z["beobachtung"] ?? "", 600),
            ];
        }
        $akte["plan"] = [
            "von" => $datum($p["von"] ?? "", true), "bis" => $datum($p["bis"] ?? "", true),
            "f" => $liste($p["f"] ?? [], $FUNKTIONEN), "r" => $liste($p["r"] ?? [], $RS),
            // Lesestufen bleiben erhalten, wenn die Akte-Seite sie (noch) nicht mitschickt
            "l" => isset($p["l"]) ? $liste($p["l"], $LESEN) : $akte["plan"]["l"],
            "lb" => isset($p["lb"]) ? $lesebuchstaben($p["lb"]) : $akte["plan"]["lb"],
            "ziele" => $ziele, "notiz" => $text($p["notiz"] ?? "", 3000), "geaendert" => date("Y-m-d"),
        ];
        if (preg_match('/^[1-9]$/', (string)($eingabe["klasse"] ?? ""))) $akte["klasse"] = (string)$eingabe["klasse"];
        $geaendert = true; $meldung = "Förderplan gespeichert.";
        break;

    // aus dem Generator: Schwerpunkte übernehmen, Ziele bleiben erhalten
    case "schwerpunkte_speichern":
        $akte["plan"]["f"] = $liste($eingabe["f"] ?? [], $FUNKTIONEN);
        $akte["plan"]["r"] = $liste($eingabe["r"] ?? [], $RS);
        $akte["plan"]["l"] = $liste($eingabe["l"] ?? [], $LESEN);
        $akte["plan"]["lb"] = $lesebuchstaben($eingabe["lb"] ?? "");
        if (!$akte["plan"]["von"]) $akte["plan"]["von"] = date("Y-m-d");
        $akte["plan"]["geaendert"] = date("Y-m-d");
        if (preg_match('/^[1-9]$/', (string)($eingabe["klasse"] ?? ""))) $akte["klasse"] = (string)$eingabe["klasse"];
        $geaendert = true;
        $meldung = count($akte["plan"]["f"]) . " Funktionsbereiche, " . count($akte["plan"]["r"]) . " Rechtschreib-Schwerpunkte und " . count($akte["plan"]["l"]) . " Lesestufen im Förderplan gespeichert.";
        break;

    // Buchstabenkurs: gelernte Buchstaben setzen (nur dieses Feld des Förderplans)
    case "lesebuchstaben":
        $akte["plan"]["lb"] = $lesebuchstaben($eingabe["lb"] ?? "");
        $akte["plan"]["geaendert"] = date("Y-m-d");
        $geaendert = true;
        $meldung = "Gelernte Buchstaben gespeichert.";
        break;

    // Lernstand: Messungen (Lesetempo, Mini-Diktat, Buchstaben, eigene) für den Vorher-/Nachher-Vergleich
    case "lernstand_hinzu":
        $m = (array)($eingabe["messung"] ?? []);
        $art = in_array($m["art"] ?? "", ["lesen", "diktat", "buchstaben", "eigen"], true) ? $m["art"] : "eigen";
        $details = is_array($m["details"] ?? null) ? $m["details"] : [];
        $dj = json_encode($details, JSON_UNESCAPED_UNICODE); if ($dj === false || strlen($dj) > 6000) $details = [];
        $neu = ["id" => uniqid("m_"), "datum" => $datum($m["datum"] ?? ""), "art" => $art, "name" => $zeile($m["name"] ?? "", 80),
            "wert" => is_numeric($m["wert"] ?? null) ? round((float)$m["wert"], 1) : 0, "max" => is_numeric($m["max"] ?? null) ? (float)$m["max"] : null,
            "fehler" => is_numeric($m["fehler"] ?? null) ? (int)$m["fehler"] : null, "stufe" => $zeile($m["stufe"] ?? "", 10),
            "details" => $details, "notiz" => $text($m["notiz"] ?? "", 600)];
        $akte["lernstand"][] = $neu;
        usort($akte["lernstand"], fn($a, $b) => strcmp($a["datum"], $b["datum"]));
        $geaendert = true; $meldung = "Messung gespeichert.";
        break;
    case "lernstand_loeschen":
        $id = (string)($eingabe["id"] ?? "");
        $akte["lernstand"] = array_values(array_filter($akte["lernstand"], fn($x) => ($x["id"] ?? "") !== $id));
        $geaendert = true;
        break;

    case "klasse":
        if (preg_match('/^[1-9]$/', (string)($eingabe["klasse"] ?? ""))) { $akte["klasse"] = (string)$eingabe["klasse"]; $geaendert = true; }
        break;

    case "erledigt":
        $id = (string)($eingabe["material_id"] ?? "");
        if (!preg_match('/^[A-Za-z0-9_.-]{1,60}$/', $id)) $antwort(false, ["fehler" => "Ungültiges Material."]);
        if (!empty($eingabe["an"])) $akte["erledigt"][$id] = date("Y-m-d"); else unset($akte["erledigt"][$id]);
        $geaendert = true;
        break;

    case "stunde_hinzu":
        $s = (array)($eingabe["stunde"] ?? []);
        $neu = [
            "id" => uniqid("s_"), "datum" => $datum($s["datum"] ?? ""),
            "dauer" => max(5, min(240, (int)($s["dauer"] ?? 40))),
            "inhalt" => $text($s["inhalt"] ?? "", 1500), "beobachtung" => $text($s["beobachtung"] ?? "", 1500),
            "status" => $stundenStatus($s["status"] ?? ""),
            "heft" => array_values(array_filter(array_map("strval", (array)($s["heft"] ?? [])), fn($i) => preg_match('/^[A-Za-z0-9_.-]{1,60}$/', $i))),
            "rezept" => $rezeptPruefen($s["rezept"] ?? null),
        ];
        if ($neu["status"] === "erledigt" && $neu["datum"] > date("Y-m-d")) $neu["status"] = "offen";   // Zukunft = geplant, nicht gehalten
        if ($neu["status"] === "erledigt") foreach ($neu["heft"] as $hid) $akte["erledigt"][$hid] = date("Y-m-d");
        array_unshift($akte["stunden"], $neu);
        usort($akte["stunden"], fn($a, $b) => strcmp($b["datum"], $a["datum"]));
        $akte["stunden"] = array_slice($akte["stunden"], 0, 300);
        $geaendert = true; $meldung = "Stunde vom " . date("d.m.Y", strtotime($neu["datum"])) . ($neu["status"] === "offen" ? " als geplant" : "") . " eingetragen.";
        break;

    case "stunde_aendern":
        $id = (string)($eingabe["id"] ?? "");
        $s = (array)($eingabe["stunde"] ?? []);
        foreach ($akte["stunden"] as &$st) {
            if ($st["id"] !== $id) continue;
            if (isset($s["datum"])) { $st["datum"] = $datum($s["datum"]); if (($st["status"] ?? "") === "erledigt" && $st["datum"] > date("Y-m-d") && !isset($s["status"])) $st["status"] = "offen"; }
            if (isset($s["dauer"])) $st["dauer"] = max(5, min(240, (int)$s["dauer"]));
            if (isset($s["inhalt"])) $st["inhalt"] = $text($s["inhalt"], 1500);
            if (isset($s["beobachtung"])) $st["beobachtung"] = $text($s["beobachtung"], 1500);
            if (isset($s["weiter"])) $st["weiter"] = $text($s["weiter"], 600);
            if (isset($s["rezept"])) $st["rezept"] = $rezeptPruefen($s["rezept"]);
            if (isset($s["heft"])) $st["heft"] = array_values(array_filter(array_map("strval", (array)$s["heft"]), fn($i) => preg_match('/^[A-Za-z0-9_.-]{1,60}$/', $i)));
            // Merker „schon gedruckt“ (Datum) – false/leer entfernt ihn wieder
            if (array_key_exists("gedruckt", $s)) { if ($s["gedruckt"]) $st["gedruckt"] = date("Y-m-d"); else unset($st["gedruckt"]); }
            if (isset($s["status"])) {
                $st["status"] = $stundenStatus($s["status"]);
                // Eine Stunde, die für später geplant war, aber schon heute gehalten wurde, gehört auf heute
                // (sonst taucht sie im Tagesplan am alten Datum als „gehalten“ neben den neu geplanten Stunden auf)
                if ($st["status"] === "erledigt" && !isset($s["datum"]) && ($st["datum"] ?? "") > date("Y-m-d")) { $st["vorher"] = $st["datum"]; $st["datum"] = date("Y-m-d"); }
                // Blätter aus dem Trainingsheft, die zu dieser Stunde gehören, abhaken
                if ($st["status"] === "erledigt") foreach ((array)($st["heft"] ?? []) as $hid) $akte["erledigt"][$hid] = date("Y-m-d");
            }
            $geaendert = true;
        }
        unset($st);
        usort($akte["stunden"], fn($a, $b) => strcmp($b["datum"], $a["datum"]));
        break;

    // Stunde auf ein anderes Datum verschieben – auf Wunsch auch die gleiche Stunde beim zweiten Kind
    case "stunde_verschieben":
        $id = (string)($eingabe["id"] ?? "");
        $neu = $datum($eingabe["datum"] ?? "", true);
        if ($neu === "") { flock($fp, LOCK_UN); fclose($fp); $antwort(false, ["fehler" => "Bitte ein gültiges Datum wählen."]); }
        $alt = null; $altInhalt = null; $altErledigt = false;
        foreach ($akte["stunden"] as &$st) {
            if ($st["id"] !== $id) continue;
            $alt = $st["datum"]; $altInhalt = (string)($st["inhalt"] ?? ""); $altErledigt = ($st["status"] ?? "") === "erledigt";
            if ($alt !== $neu) $st["vorher"] = $alt;
            $st["datum"] = $neu; $geaendert = true;
        }
        unset($st);
        if ($alt === null) { flock($fp, LOCK_UN); fclose($fp); $antwort(false, ["fehler" => "Diese Stunde gibt es nicht mehr."]); }
        usort($akte["stunden"], fn($a, $b) => strcmp($b["datum"], $a["datum"]));
        $mit = [];
        if (!empty($eingabe["mit"]) && $alt !== $neu) {
            foreach ($alle as $code => &$andere) {
                if ($code === $kind || !is_array($andere) || empty($andere["stunden"])) continue;
                $treffer = false;
                foreach ($andere["stunden"] as &$st2) {
                    if (($st2["datum"] ?? "") !== $alt || (string)($st2["inhalt"] ?? "") !== $altInhalt) continue;
                    // Eine schon gehaltene Stunde des anderen Kindes bleibt, wo sie ist, wenn nur die ausgefallene verschoben wird
                    if (!$altErledigt && ($st2["status"] ?? "") === "erledigt") continue;
                    $st2["vorher"] = $alt; $st2["datum"] = $neu; $treffer = true;
                }
                unset($st2);
                if ($treffer) { usort($andere["stunden"], fn($a, $b) => strcmp($b["datum"], $a["datum"])); $mit[] = $code; }
            }
            unset($andere);
        }
        $meldung = "Verschoben auf " . date("d.m.Y", strtotime($neu)) . "." . ($mit ? " Auch bei " . implode(", ", $mit) . " verschoben." : "");
        break;

    case "stunde_loeschen":
        $id = (string)($eingabe["id"] ?? "");
        $vorher = count($akte["stunden"]);
        $akte["stunden"] = array_values(array_filter($akte["stunden"], fn($s) => $s["id"] !== $id));
        $geaendert = count($akte["stunden"]) !== $vorher;
        break;

    default:
        flock($fp, LOCK_UN); fclose($fp);
        $antwort(false, ["fehler" => "Unbekannte Aktion."]);
}

$akte["erledigt"] = (object)$akte["erledigt"];
if ($geaendert) {
    $alle[$kind] = $akte;
    ftruncate($fp, 0); rewind($fp);
    fwrite($fp, json_encode($alle, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    fflush($fp);
}
flock($fp, LOCK_UN); fclose($fp);
$antwort(true, ["akte" => $akte, "meldung" => $meldung]);
