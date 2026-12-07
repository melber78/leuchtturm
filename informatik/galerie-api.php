<?php
/* Klassen-Galerie: Schnittstelle für die Code-Werkstatt (ohne Login, nur mit Galerie-Code).
   Erreichbar auch aus der Offline-Datei auf den Schülerlaptops (CORS). */
require __DIR__ . "/galerie-lib.php";
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
if (($_SERVER["REQUEST_METHOD"] ?? "") === "OPTIONS") { http_response_code(204); exit; }
header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

function antwort($a) { echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }

$post = ($_SERVER["REQUEST_METHOD"] ?? "") === "POST";
$in = $post ? (json_decode((string)file_get_contents("php://input"), true) ?: []) : $_GET;
$a = (string)($in["a"] ?? "");

try {
    if ($a === "info" || $a === "liste") {
        $liste = cg_lesen();
        $i = cg_findeCode($liste, $in["code"] ?? "");
        if ($i < 0) antwort(["ok" => false, "fehler" => "Diesen Galerie-Code gibt es nicht. Frag deine Lehrkraft."]);
        $g = $liste[$i];
        $r = ["ok" => true, "name" => $g["name"], "offen" => !empty($g["offen"])];
        if ($a === "liste") $r["seiten"] = array_map(fn($s) => $s + ["g" => $g["id"]], cg_seitenOeffentlich($g));
        antwort($r);
    }

    if ($a === "senden" && $post) {
        $name = trim(preg_replace('/\s+/u', ' ', strip_tags((string)($in["name"] ?? ""))));
        $name = mb_substr($name, 0, 20);
        $html = (string)($in["html"] ?? "");
        $schl = preg_replace('/[^a-f0-9]/', '', (string)($in["schluessel"] ?? ""));
        $sid  = preg_replace('/[^a-f0-9]/', '', (string)($in["id"] ?? ""));
        if (mb_strlen($name) < 2) antwort(["ok" => false, "fehler" => "Bitte gib deinen Vornamen oder dein Kürzel ein."]);
        if (strlen($html) < 20) antwort(["ok" => false, "fehler" => "Deine Seite ist noch leer."]);
        if (strlen($html) > CG_MAX_BYTES) antwort(["ok" => false, "fehler" => "Deine Seite ist zu groß zum Veröffentlichen."]);

        $erg = cg_aendern(function (&$liste) use ($in, $name, $html, $schl, $sid) {
            $i = cg_findeCode($liste, $in["code"] ?? "");
            if ($i < 0) return ["ok" => false, "fehler" => "Diesen Galerie-Code gibt es nicht. Frag deine Lehrkraft."];
            $g = &$liste[$i];
            if (empty($g["offen"])) return ["ok" => false, "fehler" => "Diese Galerie nimmt gerade keine Seiten an."];
            if (!isset($g["seiten"]) || !is_array($g["seiten"])) $g["seiten"] = [];
            $k = -1;
            if ($sid !== "" && $schl !== "") {
                foreach ($g["seiten"] as $j => $s) if ($s["id"] === $sid && hash_equals($s["sh"] ?? "", hash("sha256", $schl))) { $k = $j; break; }
            }
            if ($k < 0) {
                if (count($g["seiten"]) >= CG_MAX_SEITEN) return ["ok" => false, "fehler" => "Die Galerie ist voll."];
                $sid = bin2hex(random_bytes(4));
                $schl = bin2hex(random_bytes(16));
                $g["seiten"][] = ["id" => $sid, "name" => $name, "zeit" => date("c"), "sh" => hash("sha256", $schl)];
            } else {
                $g["seiten"][$k]["name"] = $name;
                $g["seiten"][$k]["zeit"] = date("c");
            }
            $ordner = cg_dir() . "/" . $g["id"];
            if (!is_dir($ordner)) @mkdir($ordner, 0775, true);
            if (file_put_contents($ordner . "/" . $sid . ".html", $html, LOCK_EX) === false) throw new Exception("Speichern fehlgeschlagen.");
            return ["ok" => true, "id" => $sid, "schluessel" => $schl, "galerie" => $g["name"], "seite" => $g["id"] . "-" . $sid];
        });
        if (!empty($erg["ok"])) $erg["link"] = cg_basisUrl() . "/seite.php?s=" . $erg["seite"];
        antwort($erg);
    }
    antwort(["ok" => false, "fehler" => "Unbekannte Anfrage."]);
} catch (Throwable $e) {
    antwort(["ok" => false, "fehler" => "Das hat nicht geklappt. Bitte später noch einmal versuchen."]);
}
