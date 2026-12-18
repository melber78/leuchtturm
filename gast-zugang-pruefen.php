<?php
/* Leuchtturm – Gast-Zugang: nur Funktionen (ohne Login-Umleitung).
   Genutzt von gast-zugang.php, gast.php, zugaenge.php und sozial-speichern.php. */
if (session_status() !== PHP_SESSION_ACTIVE) session_start();

// Alle Bereiche, die einzeln für Gäste freigegeben werden können (Gruppe => [Schlüssel => Name])
require_once __DIR__ . "/tafel/bausteine.php";
// Tafelbilder: jedes einzeln (Schlüssel „tb-<Tafelbild>“), alphabetisch
$__tb = []; foreach (LT_BAUSTEINE as $__k => $__x) $__tb["tb-" . $__k] = $__x[0]; uasort($__tb, fn($a, $b) => strcoll($a, $b)); 
define("LT_GAST_GRUPPEN", [
    "Grundschule" => ["sozial" => "Sozialtraining", "lernangebot-neu" => "Lernangebote 1/2", "lernangebot" => "Bisherige Lernangebote", "quiz" => "Ella-Quiz (Üben nach Klasse & Fach)", "vertretung" => "Vertretungsstunden"],
    "Tafelbilder" => $__tb,
    "Informatik" => ["informatik" => "Informatik: Sicher & schlau am Computer (Kl. 7)", "code-werkstatt" => "Code-Werkstatt: HTML & CSS (Kl. 6–9)"],
    "LRS-Förderung" => ["lrs" => "Material-Generator", "akten" => "Kinder-Akten", "gutachten" => "Gutachten", "anamnese" => "Anamnesebogen", "materialien" => "Materialien", "timer" => "Stunden-Timer", "stundenplan" => "Stundenplan"],
    "Planung" => ["tagesplan" => "Mein Tag (eigener Stundenplan & Tagesplan)"],
    "Schulprojekte" => ["hoffest" => "Hoffest-Planer (darf alles ändern)"],
]);
unset($__tb, $__k, $__x);
define("LT_GAST_BEREICHE", array_merge(...array_values(LT_GAST_GRUPPEN)));

function lt_gaesteDatei(){ return __DIR__ . "/material-daten/gaeste/zugaenge.json"; }
function lt_gaesteLesen(){
    $f = lt_gaesteDatei();
    $d = file_exists($f) ? json_decode((string)file_get_contents($f), true) : null;
    return is_array($d) ? $d : [];
}
// Liefert den gültigen Gast-Zugang der Sitzung (oder null)
function lt_gast(){
    $id = $_SESSION["leuchtturm_gast"] ?? "";
    if (!is_string($id) || !preg_match('/^[a-f0-9]{12}$/', $id)) return null;
    foreach (lt_gaesteLesen() as $g) {
        if (($g["id"] ?? "") !== $id) continue;
        if (!empty($g["gesperrt"])) return null;
        if (!empty($g["bis"]) && strtotime($g["bis"] . " 23:59:59") < time()) return null;
        // ältere Zugänge: Lernangebot schloss die Tafelbilder mit ein
        if (empty($g["v2"]) && in_array("lernangebot", $g["bereiche"] ?? [], true)) $g["bereiche"] = array_values(array_unique(array_merge($g["bereiche"], ["morgen", "buchstabenkurs", "leise"])));
        return $g;
    }
    return null;
}
// Darf der Gast irgendeinen dieser Bereiche?
function lt_gastDarfEinen($g, $bereiche){ foreach ((array)$bereiche as $b) if (lt_gastDarf($g, $b)) return true; return false; }
// Speicherorte: Gäste arbeiten immer mit eigenen Daten (material-daten/gaeste/<id>/), nie mit Melanies
function lt_aktuellerGast(){ static $g = false; if ($g === false) $g = empty($_SESSION["leuchtturm_eingeloggt"]) ? lt_gast() : null; return $g; }
function lt_daten($datei){
    $g = lt_aktuellerGast();
    $ordner = $g ? lt_gastOrdner($g) : __DIR__ . "/material-daten";
    if (!is_dir($ordner)) @mkdir($ordner, 0775, true);
    return $ordner . "/" . $datei;
}
// Hochgeladene Dateien (müssen im Browser anzeigbar sein): material-dateien/ bzw. material-dateien/gaeste/<id>/
function lt_dateienUrl(){ $g = lt_aktuellerGast(); return $g ? "material-dateien/gaeste/" . $g["id"] : "material-dateien"; }
function lt_dateienOrdner(){ $o = __DIR__ . "/" . lt_dateienUrl(); if (!is_dir($o)) @mkdir($o, 0775, true); return $o; }
// Für JSON-Schnittstellen: eingeloggt oder Gast mit einem der Bereiche?
function lt_apiErlaubt($bereiche){ return !empty($_SESSION["leuchtturm_eingeloggt"]) || lt_gastDarfEinen(lt_gast(), $bereiche); }
// Tafelbilder sind einzeln freigegeben („tb-winkel“). Ältere Freigaben (Gruppen wie „mathe“, „leise“) gelten für alle
// Tafelbilder ihrer Gruppe. Fragt eine Seite nach einer Gruppe (z. B. um Skripte zu laden), reicht ein Tafelbild daraus.
function lt_gastTafelbilder($g){
    $b = $g["bereiche"] ?? []; $erg = [];
    foreach (LT_BAUSTEIN_BEREICH as $k => $gr) {
        $gr = (array)$gr;
        if (in_array("tb-" . $k, $b, true) || array_intersect($gr, $b) || (in_array("mathe", $b, true) && preg_grep('/^(mathe-|piraten)/', $gr))) $erg[] = $k;
    }
    return $erg;
}
function lt_gastDarf($g, $bereich){
    if (!$g) return false;
    if (in_array($bereich, $g["bereiche"] ?? [], true)) return true;
    if (strpos($bereich, "tb-") === 0) return in_array(substr($bereich, 3), lt_gastTafelbilder($g), true);
    foreach (lt_gastTafelbilder($g) as $k) {
        $gr = (array)LT_BAUSTEIN_BEREICH[$k];
        if (in_array($bereich, $gr, true) || ($bereich === "mathe" && preg_grep('/^(mathe-|piraten)/', $gr))) return true;
    }
    return false;
}
// Eigener Datenordner des Gasts
function lt_gastOrdner($g){ return __DIR__ . "/material-daten/gaeste/" . $g["id"]; }
function lt_gaesteSchreiben($liste){
    $f = lt_gaesteDatei();
    if (!is_dir(dirname($f))) mkdir(dirname($f), 0775, true);
    // Ordner nie direkt aus dem Web abrufbar
    if (!file_exists(dirname($f) . "/.htaccess")) @file_put_contents(dirname($f) . "/.htaccess", "Require all denied\nDeny from all\n");
    return file_put_contents($f, json_encode(array_values($liste), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
}
// Gut lesbarer Zugangscode, z. B. „KR7M-4XPT“ (ohne 0/O, 1/I/L)
function lt_neuerCode(){
    $z = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; $c = "";
    for ($i = 0; $i < 8; $i++) $c .= $z[random_int(0, strlen($z) - 1)];
    return substr($c, 0, 4) . "-" . substr($c, 4);
}
function lt_codeHash($code){ return hash("sha256", "leuchtturm-gast|" . strtoupper(preg_replace('/[^A-Za-z0-9]/', "", (string)$code))); }

/* Code verschlüsselt mitspeichern, damit die Nachricht später noch einmal verschickt werden kann.
   Der Schlüssel liegt nur auf dem Server (material-daten/gaeste/, aus dem Web gesperrt). */
function codeSchluessel(){
    $f = dirname(lt_gaesteDatei()) . "/code-schluessel.key";
    if (!is_dir(dirname($f))) @mkdir(dirname($f), 0775, true);
    $k = @file_get_contents($f);
    if (!is_string($k) || strlen($k) !== 32) { $k = random_bytes(32); @file_put_contents($f, $k); @chmod($f, 0600); }
    return $k;
}
function codeVerschluesseln($code){
    if (!function_exists("openssl_encrypt")) return "";
    $iv = random_bytes(12); $tag = "";
    $c = openssl_encrypt($code, "aes-256-gcm", codeSchluessel(), OPENSSL_RAW_DATA, $iv, $tag);
    return $c === false ? "" : base64_encode($iv . $tag . $c);
}
function codeEntschluesseln($enc){
    if (!$enc || !function_exists("openssl_decrypt")) return "";
    $r = base64_decode($enc, true); if ($r === false || strlen($r) < 29) return "";
    $c = openssl_decrypt(substr($r, 28), "aes-256-gcm", codeSchluessel(), OPENSSL_RAW_DATA, substr($r, 0, 12), substr($r, 12, 16));
    return $c === false ? "" : $c;
}
// Alter Zugang ohne gespeicherten Code: beim nächsten Anmelden (Gast-Seite oder Tafel) den Code nachtragen,
// damit Melanie die Nachricht erneut schicken kann – ohne neuen Code
function lt_codeSchoen($code){ $c = strtoupper(preg_replace('/[^A-Za-z0-9]/', "", (string)$code)); return strlen($c) === 8 ? substr($c, 0, 4) . "-" . substr($c, 4) : $c; }
function lt_codeNachtragen($id, $code){
    $code = lt_codeSchoen($code);
    if (!function_exists("openssl_encrypt")) return;
    $liste = lt_gaesteLesen(); $ok = false;
    foreach ($liste as &$x) if (($x["id"] ?? "") === $id && empty($x["codeEnc"]) && hash_equals((string)($x["codeHash"] ?? ""), lt_codeHash($code))) { $x["codeEnc"] = codeVerschluesseln($code); $ok = true; }
    unset($x);
    if ($ok) lt_gaesteSchreiben($liste);
}

/* ---------- Tafel-Zugang: eine digitale Tafel darf NUR die Guten-Morgen-Tafel öffnen ----------
   Melanie erstellt im Leuchtturm einen Tafel-Link (morgen/?k=…). Die Tafel bekommt damit
   ein langlebiges Cookie und sieht ausschließlich die Morgentafel (mit Melanies Daten). */
function lt_tafelDatei(){ return __DIR__ . "/material-daten/gaeste/tafeln.json"; }
function lt_tafelnLesen(){ $f = lt_tafelDatei(); $d = file_exists($f) ? json_decode((string)file_get_contents($f), true) : null; return is_array($d) ? $d : []; }
function lt_tafelnSchreiben($liste){
    $f = lt_tafelDatei();
    if (!is_dir(dirname($f))) mkdir(dirname($f), 0775, true);
    if (!file_exists(dirname($f) . "/.htaccess")) @file_put_contents(dirname($f) . "/.htaccess", "Require all denied\nDeny from all\n");
    return file_put_contents($f, json_encode(array_values($liste), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
}
// Schlüssel: früher 40 Zeichen, jetzt ein kurzer Tafel-Code wie „KR7M-4XPT“ (Groß/klein und Bindestrich egal)
function lt_tafelNorm($k){ $k = (string)$k; return preg_match('/^[a-f0-9]{40}$/', $k) ? $k : strtoupper(preg_replace('/[^A-Za-z0-9]/', "", $k)); }
function lt_tafelHash($k){ return hash("sha256", "leuchtturm-tafel|" . lt_tafelNorm($k)); }
// Gültiger Tafel-Zugang dieses Geräts (oder null)
function lt_tafelZugang($schluessel = null){
    $k = $schluessel ?? ($_COOKIE["lt_tafel"] ?? "");
    if (!is_string($k)) return null;
    $k = lt_tafelNorm($k);
    if (!preg_match('/^([a-f0-9]{40}|[A-Z0-9]{8})$/', $k)) return null;
    $h = lt_tafelHash($k);
    foreach (lt_tafelnLesen() as $t) if (hash_equals($t["hash"] ?? "", $h) && empty($t["gesperrt"])) return $t;
    return null;
}
/* ---------- Persönlicher Gast-Code auf der digitalen Tafel ----------
   Eine Kollegin meldet sich auf jeder Tafel (…/tafel) mit IHREM Gast-Code an und sieht dort
   nur die Tafelbilder, die Melanie für sie angekreuzt hat – mit ihren eigenen Daten. */
// Welcher Gast-Bereich gehört zu welchem einzeln installierbaren Tafelbild?
const LT_BAUSTEIN_BEREICH = ["morgen" => "morgen", "morgen-sek" => "morgen", "startklar" => "morgen", "pause" => "morgen", "leise" => "leise", "ruhig" => "leise",
    "buchstabenkurs" => "buchstabenkurs", "einmaleins" => "einmaleins", "brueche" => "brueche", "taschenlampe" => "taschenlampe", "wimmelbild" => "wimmelbild", "schuettelbox" => ["mathe-12", "wortarten"], "gluecksrad" => "gluecksrad",
    "schriftlich" => ["mathe-34", "mathe-sek"], "stellen" => ["mathe-34", "mathe-sek"], "uhr" => "mathe-34", "groessen" => "mathe-sek", "prozent" => "mathe-sek",
    "symmetrie" => ["mathe-34", "mathe-sek"], "gleichung" => "mathe-sek", "negativ" => "mathe-sek", "koord" => "mathe-sek", "dreisatz" => "mathe-sek", "winkel" => "mathe-sek",
    "zehner" => "mathe-12", "hunderter" => "mathe-12", "geld" => "mathe-12", "zahlen20" => "mathe-12", "kalender" => "mathe-12", "formen" => "mathe-12",
    "rechengeschichten" => "mathe-12", "zahlenmauer" => "mathe-12", "legespiel" => "mathe-12", "memory" => "mathe-12", "aquarium" => "mathe-12", "piraten" => "piraten", "ballons" => ["mathe-12", "mathe-34"], "wortarten" => "wortarten", "boot" => "boot", "runter" => "leise", "bewegung" => "leise",
    "flaeche" => ["mathe-34", "mathe-sek"], "silben" => "wortarten", "detektiv" => "wortarten", "satzzeichen" => "wortarten", "woerterbuch" => "wortarten",
    "anlaute" => "wortarten", "lesemaler" => "wortarten", "wortwerkstatt" => "wortarten", "lesespiele" => "wortarten"];
// Gültiger Gast zu einem Code (oder null)
function lt_gastPerCode($code){
    $code = (string)$code;
    if (!preg_match('/^[A-Za-z0-9]{8}$/', preg_replace('/[^A-Za-z0-9]/', "", $code))) return null;
    foreach (lt_gaesteLesen() as $g) {
        if (!hash_equals($g["codeHash"] ?? "", lt_codeHash($code))) continue;
        if (empty($g["codeEnc"])) lt_codeNachtragen((string)($g["id"] ?? ""), $code);
        if (!empty($g["gesperrt"]) || (!empty($g["bis"]) && strtotime($g["bis"] . " 23:59:59") < time())) return null;
        if (empty($g["v2"]) && in_array("lernangebot", $g["bereiche"] ?? [], true)) $g["bereiche"] = array_values(array_unique(array_merge($g["bereiche"], ["morgen", "buchstabenkurs", "leise"])));
        return $g;
    }
    return null;
}
// Darf dieser Gast das Tafelbild (Schlüssel aus tafel/bausteine.php) öffnen?
function lt_gastDarfBaustein($g, $b){ return $g && in_array($b, lt_gastTafelbilder($g), true); }
// Hat der Gast überhaupt ein Tafelbild freigegeben?
function lt_gastHatTafelbild($g){ return $g && (bool)lt_gastTafelbilder($g); }

// Schutz gegen Durchprobieren: höchstens 8 falsche Codes in 15 Minuten pro Netzwerk
function lt_tafelVersuche($falsch = false){
    $f = dirname(lt_tafelDatei()) . "/tafel-versuche.json";
    $d = file_exists($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : [];
    $ip = hash("sha256", "lt|" . ($_SERVER["REMOTE_ADDR"] ?? ""));
    $jetzt = time();
    foreach ($d as $k => $l) { $d[$k] = array_values(array_filter((array)$l, fn($t) => $t > $jetzt - 900)); if (!$d[$k]) unset($d[$k]); }
    if ($falsch) { $d[$ip][] = $jetzt; if (!is_dir(dirname($f))) mkdir(dirname($f), 0775, true); file_put_contents($f, json_encode($d), LOCK_EX); }
    return count($d[$ip] ?? []);
}

/* ---------- Freigabe-Links: eine einzelne Stunde für eine Kollegin (ohne Konto) ----------
   Melanie erzeugt in einer Stunde „Link für Kollegin“. Wer den Link öffnet, sieht nur diese
   eine Stunde (Präsentation, Material, Druck) – nichts anderes, und kann nichts speichern. */
function lt_freigabenDatei(){ return __DIR__ . "/material-daten/gaeste/freigaben.json"; }
function lt_freigabenLesen(){ $f = lt_freigabenDatei(); $d = file_exists($f) ? json_decode((string)file_get_contents($f), true) : null; return is_array($d) ? $d : []; }
function lt_freigabenSchreiben($liste){
    $f = lt_freigabenDatei();
    if (!is_dir(dirname($f))) mkdir(dirname($f), 0775, true);
    if (!file_exists(dirname($f) . "/.htaccess")) @file_put_contents(dirname($f) . "/.htaccess", "Require all denied\nDeny from all\n");
    return file_put_contents($f, json_encode(array_values($liste), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
}
function lt_freigabeGueltig($f){ return $f && empty($f["gesperrt"]) && (empty($f["bis"]) || strtotime($f["bis"] . " 23:59:59") >= time()); }
function lt_freigabeVon($token){
    if (!is_string($token) || !preg_match('/^[A-Za-z0-9]{10,40}$/', $token)) return null;
    foreach (lt_freigabenLesen() as $f) if (hash_equals((string)($f["token"] ?? ""), $token)) return lt_freigabeGueltig($f) ? $f : null;
    return null;
}
// Freigabe der aktuellen Sitzung (gesetzt von teilen.php)
function lt_freigabe(){ return lt_freigabeVon($_SESSION["leuchtturm_freigabe"] ?? ""); }

