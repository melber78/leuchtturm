<?php
/* ============================================================
   Leuchtturm – „Heute ändern“ vom Handy-Widget aus
   Öffnet sich beim Tippen aufs Widget. Hier wird der Tagesplan
   EINMALIG geändert (Vertretung, Stunde fällt aus, anderer Raum,
   zusätzlicher Termin) – der feste Stundenplan bleibt, wie er ist.
   Zugang mit dem Widget-Schlüssel (kein Login nötig), nur Melanies
   eigene Daten. Speichert in material-daten/tagesplan.json – genau
   dort, wo auch „Mein Tag“ im Leuchtturm die Änderungen ablegt.
   ============================================================ */
header("X-Robots-Tag: noindex");
header("Referrer-Policy: no-referrer");
header("Cache-Control: no-store");
require __DIR__ . "/widget-kern.php";

$istPost = ($_SERVER["REQUEST_METHOD"] ?? "") === "POST";
$anfrage = $istPost ? json_decode((string)file_get_contents("php://input"), true) : null;
$k = $istPost ? (string)($anfrage["k"] ?? "") : (string)($_GET["k"] ?? "");

function json_antwort($code, $daten){ http_response_code($code); header("Content-Type: application/json; charset=utf-8"); echo json_encode($daten, JSON_UNESCAPED_UNICODE); exit; }

if (!widget_schluesselOk($k)) {
    usleep(400000);
    if ($istPost) json_antwort(403, ["ok" => false, "fehler" => "Der Widget-Code stimmt nicht (mehr)."]);
    http_response_code(403);
    echo '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><body style="font-family:system-ui;padding:24px;color:#2f4a1f;background:#f7f4ec"><h2>Kein Zugang</h2><p>Der Widget-Code stimmt nicht (mehr). Bitte im Leuchtturm unter <b>Mein Tag → Mein Stundenplan → Handy-Widget</b> neu verbinden.</p></body>';
    exit;
}

// ---------- Hilfen ----------
function klassenAlle(){
    $l = KLASSEN_STANDARD;
    foreach (range(1, 7) as $n) $l[] = ["id" => "sek$n", "name" => "SEK$n"];
    foreach (["sozial", "lernangebot", "lernangebot-neu"] as $b) foreach (klassenVon($b) as $kl) {
        $id = (string)($kl["id"] ?? ""); if ($id === "") continue;
        $da = false; foreach ($l as $x) if ($x["id"] === $id) $da = true;
        if (!$da) $l[] = ["id" => $id, "name" => (string)($kl["name"] ?? $id)];
    }
    return array_map(fn($x) => ["id" => (string)$x["id"], "name" => (string)$x["name"]], $l);
}
function tagAnsicht($d){
    global $zeiten, $tage, $spTage;
    $wt = wochentag($d);
    $slots = [];
    if ($wt <= 5) foreach ($zeiten as $z) {
        if (!is_array($z) || !isset($z["id"])) continue;
        $x = slotInfo($d, (string)$z["id"]);
        $slots[] = ["zid" => (string)$z["id"], "pause" => ($z["typ"] ?? "") === "pause", "name" => (string)($z["name"] ?? ""), "von" => (string)($z["von"] ?? ""), "bis" => (string)($z["bis"] ?? ""),
            "art" => $x["art"], "klasse" => $x["klasse"], "titel" => $x["titel"], "raum" => $x["raum"], "zweit" => $x["zweit"], "aus" => $x["aus"], "notiz" => $x["notiz"],
            "geaendert" => $x["geaendert"] || $x["aus"] || $x["notiz"] !== "", "stunde" => $x["stunde"], "klasseName" => klasseName($x["art"], $x["klasse"])];
    }
    $extra = [];
    foreach ((array)($tage[$d]["extra"] ?? []) as $i => $x) if (is_array($x)) $extra[] = ["i" => $i, "titel" => (string)($x["titel"] ?? ""), "von" => (string)($x["von"] ?? ""), "bis" => (string)($x["bis"] ?? "")];
    return ["datum" => $d, "wochentag" => $wt, "ab" => abWoche($d), "slots" => $slots, "extra" => $extra];
}

// ---------- Speichern ----------
if ($istPost) {
    $d = (string)($anfrage["d"] ?? "");
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $d)) json_antwort(400, ["ok" => false, "fehler" => "Ungültiges Datum."]);
    $aktion = (string)($anfrage["aktion"] ?? "");
    $t = fn($v, $n = 80) => mb_substr(trim(str_replace(["\r", "\n"], " ", (string)$v)), 0, $n);
    $zeit = fn($v) => preg_match('/^\d{1,2}:\d{2}$/', (string)$v) ? (string)$v : "";
    $datei = $DATEN . "/tagesplan.json";
    if (!is_dir($DATEN)) json_antwort(500, ["ok" => false, "fehler" => "Ordner material-daten fehlt."]);
    $fp = fopen($datei, "c+");
    if (!$fp) json_antwort(500, ["ok" => false, "fehler" => "Speichern nicht möglich (Schreibrechte?)."]);
    flock($fp, LOCK_EX);
    $inhalt = stream_get_contents($fp);
    $alles = json_decode($inhalt);
    if (!is_object($alles)) {
        if (trim((string)$inhalt) !== "") { flock($fp, LOCK_UN); fclose($fp); json_antwort(500, ["ok" => false, "fehler" => "tagesplan.json ist beschädigt – es wurde nichts geändert."]); }
        $alles = new stdClass();
    }
    if (!isset($alles->tage) || !is_object($alles->tage)) $alles->tage = new stdClass();
    if (!isset($alles->tage->$d) || !is_object($alles->tage->$d)) $alles->tage->$d = new stdClass();
    $tag = $alles->tage->$d;
    if (!isset($tag->slots) || !is_object($tag->slots)) $tag->slots = new stdClass();
    if (!isset($tag->extra) || !is_array($tag->extra)) $tag->extra = [];
    $zid = mb_substr((string)($anfrage["zid"] ?? ""), 0, 40);

    if ($aktion === "slot" && $zid !== "") {
        if (!isset($tag->slots->$zid) || !is_object($tag->slots->$zid)) $tag->slots->$zid = new stdClass();
        $o = $tag->slots->$zid;
        $art = (string)($anfrage["art"] ?? "");
        if (!array_key_exists($art, ARTEN)) $art = "sonstiges";
        $o->art = $art; $o->klasse = $t($anfrage["klasse"] ?? "", 30); $o->titel = $t($anfrage["titel"] ?? ""); $o->raum = $t($anfrage["raum"] ?? "", 40); $o->zweit = !empty($anfrage["zweit"]);
        if (!empty($anfrage["aus"])) $o->entfaellt = true; else unset($o->entfaellt);
        $n = $t($anfrage["notiz"] ?? "", 200); if ($n !== "") $o->notiz = $n; else unset($o->notiz);
        // andere Stunde als im Plan → die Stunde aus dem Jahresplan nicht mehr anzeigen lassen, wenn Art/Klasse wechseln
    } elseif ($aktion === "zurueck" && $zid !== "") {
        if (isset($tag->slots->$zid) && is_object($tag->slots->$zid)) {
            foreach (["art", "klasse", "titel", "raum", "zweit", "entfaellt", "notiz"] as $f) unset($tag->slots->$zid->$f);
            if (!count((array)$tag->slots->$zid)) unset($tag->slots->$zid);
        }
    } elseif ($aktion === "termin") {
        $ti = $t($anfrage["titel"] ?? "", 120);
        if ($ti !== "") $tag->extra[] = ["von" => $zeit($anfrage["von"] ?? ""), "bis" => $zeit($anfrage["bis"] ?? ""), "titel" => $ti];
    } elseif ($aktion === "termin_weg") {
        $i = (int)($anfrage["i"] ?? -1);
        if (isset($tag->extra[$i])) array_splice($tag->extra, $i, 1);
    } else {
        flock($fp, LOCK_UN); fclose($fp); json_antwort(400, ["ok" => false, "fehler" => "Unbekannte Aktion."]);
    }
    ftruncate($fp, 0); rewind($fp);
    fwrite($fp, json_encode($alles, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    fflush($fp); flock($fp, LOCK_UN); fclose($fp);
    // neu einlesen, damit die Ansicht stimmt
    $tp = lesen("tagesplan.json"); $tage = is_array($tp["tage"] ?? null) ? $tp["tage"] : [];
    json_antwort(200, ["ok" => true, "tag" => tagAnsicht($d)]);
}

// ---------- Seite ----------
$heute = date("Y-m-d");
$d = (string)($_GET["d"] ?? $heute);
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $d)) $d = $heute;
$tageListe = [];
for ($i = 0; $i < 21 && count($tageListe) < 12; $i++) { $x = date("Y-m-d", strtotime("today +$i days")); if (wochentag($x) <= 5 || $x === $d) $tageListe[] = $x; }
if (!in_array($d, $tageListe, true)) $tageListe[] = $d;
$arten = []; foreach (ARTEN as $key => [$name, $farbe]) $arten[] = ["id" => $key, "name" => $key === "" ? "frei" : $name, "farbe" => $farbe];
$start = ["k" => $k, "heute" => $heute, "tage" => $tageListe, "tag" => tagAnsicht($d), "arten" => $arten, "klassen" => klassenAlle()];
header("Content-Type: text/html; charset=utf-8");
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#2f4a1f">
<title>Heute ändern · Leuchtturm</title>
<style>
@font-face{ font-family:"Fraunces"; font-weight:700; font-display:swap; src:url("schriften/fraunces-700.woff2") format("woff2"); }
:root{ --gruen:#557428; --dunkel:#2f4a1f; --salbei:#b3c69a; --hell:#edf2e3; --creme:#f7f4ec; --honig:#d9a23f; --grau:#7c8a85; --rot:#b4432f; }
*{ box-sizing:border-box; }
body{ margin:0; font-family:system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background:var(--creme); color:var(--dunkel); -webkit-tap-highlight-color:transparent; }
header{ background:var(--hell); padding:16px 16px 10px; position:sticky; top:0; z-index:5; box-shadow:0 2px 10px rgba(47,74,31,.08); }
h1{ font-family:"Fraunces", Georgia, serif; font-size:22px; margin:0 0 2px; }
.unter{ font-size:13px; color:#56664a; font-weight:600; }
.tage{ display:flex; gap:6px; overflow-x:auto; padding:10px 0 2px; scrollbar-width:none; }
.tage::-webkit-scrollbar{ display:none; }
.tage button{ flex:none; border:0; border-radius:12px; padding:7px 10px; background:#fff; color:var(--dunkel); font-weight:700; font-size:13px; line-height:1.2; font-family:inherit; text-align:center; min-width:54px; }
.tage button small{ display:block; font-weight:600; color:var(--grau); font-size:11px; }
.tage button.an{ background:var(--dunkel); color:#fff; }
.tage button.an small{ color:#cfe0b8; }
.tage button.mit::after{ content:""; display:block; width:6px; height:6px; border-radius:50%; background:#e07a2f; margin:3px auto 0; }
main{ padding:12px 12px 120px; max-width:620px; margin:auto; }
.hinweis{ font-size:13px; color:#56664a; background:#fff; border-radius:12px; padding:10px 12px; margin-bottom:12px; line-height:1.4; }
.slot{ background:#fff; border-radius:14px; margin-bottom:8px; overflow:hidden; border-left:6px solid var(--f, #b5c0c5); }
.slot.pause{ background:transparent; border-left-color:transparent; }
.slot .kopf{ display:flex; gap:10px; align-items:center; padding:11px 12px; cursor:pointer; }
.slot .nr{ flex:none; width:40px; text-align:center; font-weight:800; font-size:18px; }
.slot .nr small{ display:block; font-size:10.5px; font-weight:600; color:var(--grau); }
.slot .was{ flex:1; min-width:0; }
.slot .was b{ display:block; font-size:15.5px; }
.slot .was span{ display:block; font-size:12.5px; color:#56664a; margin-top:1px; }
.slot.aus .was b{ text-decoration:line-through; color:var(--grau); }
.marke{ flex:none; font-size:11px; font-weight:800; border-radius:20px; padding:3px 8px; background:#fde9d6; color:#a4531a; }
.marke.rot{ background:#f6dcd6; color:var(--rot); }
.stift{ flex:none; color:var(--grau); font-size:18px; }
.form{ padding:4px 12px 14px; border-top:1px dashed var(--salbei); display:none; }
.slot.offen .form{ display:block; }
.form label.t{ display:block; font-size:12px; font-weight:800; color:#56664a; margin:10px 0 5px; text-transform:uppercase; letter-spacing:.3px; }
.chips{ display:flex; flex-wrap:wrap; gap:6px; }
.chips button{ border:2px solid transparent; border-radius:20px; padding:7px 11px; background:#f2f4ef; font-weight:700; font-size:13px; font-family:inherit; color:var(--dunkel); }
.chips button i{ display:inline-block; width:9px; height:9px; border-radius:50%; margin-right:6px; background:var(--c); }
.chips button.an{ border-color:var(--dunkel); background:#fff; }
input[type=text], input[type=time], select{ width:100%; font-weight:600; font-size:16px; font-family:inherit; padding:10px 11px; border:2px solid #dfe5d6; border-radius:10px; background:#fff; color:var(--dunkel); }
.zwei{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.check{ display:flex; align-items:center; gap:10px; font-weight:700; font-size:15px; margin-top:10px; padding:10px 12px; background:#f6f7f3; border-radius:10px; }
.check input{ width:22px; height:22px; accent-color:var(--gruen); }
.check.aus{ background:#fbeeea; }
.knoepfe{ display:flex; gap:8px; margin-top:14px; flex-wrap:wrap; }
.btn{ border:0; border-radius:12px; padding:12px 16px; font-weight:800; font-size:15px; font-family:inherit; background:var(--gruen); color:#fff; }
.btn.flach{ background:#eef1ea; color:var(--dunkel); }
.btn.voll{ flex:1; }
.termine{ margin-top:18px; }
.termine h2{ font-family:"Fraunces", Georgia, serif; font-size:18px; margin:0 0 8px; }
.termin{ display:flex; gap:10px; align-items:center; background:#fff; border-radius:12px; padding:10px 12px; margin-bottom:6px; border-left:6px solid #c0392b; }
.termin b{ flex:1; }
.termin button{ border:0; background:none; font-size:18px; color:var(--grau); }
.neu-termin{ background:#fff; border-radius:12px; padding:12px; }
.toast{ position:fixed; left:50%; bottom:calc(18px + env(safe-area-inset-bottom)); transform:translateX(-50%) translateY(140%); background:var(--dunkel); color:#fff; border-radius:14px; padding:12px 16px; font-weight:700; font-size:14px; transition:transform .25s; z-index:20; display:flex; gap:12px; align-items:center; max-width:94vw; }
.toast.zeigen{ transform:translateX(-50%) translateY(0); }
.toast a{ color:#ffd98a; font-weight:800; text-decoration:none; white-space:nowrap; }
.fuss{ text-align:center; margin-top:22px; font-size:13px; }
.fuss a{ color:var(--gruen); font-weight:700; }
.leer{ text-align:center; color:var(--grau); font-weight:700; padding:30px 10px; }
</style>
</head>
<body>
<header>
    <h1>Heute ändern</h1>
    <div class="unter" id="unter"></div>
    <div class="tage" id="tage"></div>
</header>
<main>
    <div class="hinweis">Tippe auf eine Stunde, um sie <b>nur für diesen Tag</b> zu ändern – z. B. Vertretung, fällt aus, anderer Raum. Dein fester Stundenplan bleibt unverändert.</div>
    <div id="liste"></div>
    <div class="termine">
        <h2>Zusätzliche Termine</h2>
        <div id="termine"></div>
        <div class="neu-termin">
            <input type="text" id="t-titel" placeholder="z. B. Konferenz, Elterngespräch …" maxlength="120">
            <div class="zwei" style="margin-top:8px;"><input type="time" id="t-von" aria-label="von"><input type="time" id="t-bis" aria-label="bis"></div>
            <div class="knoepfe"><button class="btn voll" id="t-dazu">+ Termin eintragen</button></div>
        </div>
    </div>
    <div class="fuss"><a id="ganz" href="tagesplan.php">Ganzen Tag im Leuchtturm öffnen</a></div>
</main>
<div class="toast" id="toast"><span id="toast-text"></span><a href="leuchtturm-widget://neu">Zum Widget ↩</a></div>
<script>
const S = <?= json_encode($start, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) ?>;
const WT = ["", "Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], WT_LANG = ["", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const ARTEN = Object.fromEntries(S.arten.map(a => [a.id, a]));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = id => document.getElementById(id);
let tag = S.tag, offen = null;
const geaenderteTage = new Set();

function datumText(d){ const x = new Date(d + "T12:00:00"); return `${x.getDate()}.${x.getMonth() + 1}.`; }
function kopf(){
    const x = new Date(tag.datum + "T12:00:00");
    $("unter").textContent = `${WT_LANG[tag.wochentag]}, ${x.toLocaleDateString("de-DE", { day: "numeric", month: "long" })}${tag.datum === S.heute ? " · heute" : ""}${tag.ab ? " · " + tag.ab + "-Woche" : ""}`;
    $("tage").innerHTML = S.tage.map(d => { const w = new Date(d + "T12:00:00").getDay() || 7;
        return `<button data-d="${d}" class="${d === tag.datum ? "an" : ""} ${geaenderteTage.has(d) ? "mit" : ""}">${d === S.heute ? "Heute" : WT[w]}<small>${datumText(d)}</small></button>`; }).join("");
    $("tage").querySelectorAll("button").forEach(b => b.onclick = () => wechseln(b.dataset.d));
    const an = $("tage").querySelector(".an"); if (an) an.scrollIntoView({ inline: "center", block: "nearest" });
    $("ganz").href = "tagesplan.php#tag/" + tag.datum;
}
function zeile(s){
    const a = ARTEN[s.art] || ARTEN.sonstiges, frei = s.art === "";
    const titel = s.pause && frei ? (s.name || "Pause") : frei ? "Freistunde" : [s.pause && s.art === "aufsicht" ? "Hofpausenaufsicht" : a.name, s.klasseName, s.titel].filter(Boolean).join(" · ");
    const info = [s.stunde, s.raum ? "Raum " + s.raum : "", s.zweit ? "Zweitbesetzung" : "", s.notiz].filter(Boolean).join(" · ");
    const marke = s.aus ? `<span class="marke rot">fällt aus</span>` : s.geaendert ? `<span class="marke">geändert</span>` : "";
    return `<div class="slot ${s.pause ? "pause" : ""} ${s.aus ? "aus" : ""} ${offen === s.zid ? "offen" : ""}" data-z="${esc(s.zid)}" style="--f:${frei ? "#d5dcd2" : a.farbe}">
        <div class="kopf"><div class="nr">${esc(s.pause ? "" : s.name)}<small>${esc(s.von)}</small></div><div class="was"><b>${esc(titel)}</b>${info ? `<span>${esc(info)}</span>` : ""}</div>${marke}<span class="stift">✎</span></div>
        ${offen === s.zid ? formular(s) : ""}</div>`;
}
function formular(s){
    const kl = S.klassen.map(k => `<option value="${esc(k.id)}" ${k.id === s.klasse ? "selected" : ""}>${esc(k.name)}</option>`).join("");
    return `<div class="form">
        <label class="t">Was ist in dieser Stunde?</label>
        <div class="chips" data-feld="art">${S.arten.map(a => `<button type="button" data-v="${esc(a.id)}" class="${a.id === s.art ? "an" : ""}" style="--c:${a.farbe}"><i></i>${esc(a.name)}</button>`).join("")}</div>
        <div class="zwei"><div><label class="t">Klasse</label><select data-feld="klasse"><option value="">–</option>${kl}</select></div>
            <div><label class="t">Raum</label><input type="text" data-feld="raum" value="${esc(s.raum)}" maxlength="40" placeholder="z. B. 104"></div></div>
        <label class="t">Fach / Gruppe / Was?</label><input type="text" data-feld="titel" value="${esc(s.titel)}" maxlength="80" placeholder="z. B. Mathe für Frau …">
        <label class="t">Notiz (erscheint im Widget)</label><input type="text" data-feld="notiz" value="${esc(s.notiz)}" maxlength="200" placeholder="z. B. Arbeitsblätter liegen im Fach">
        <label class="check"><input type="checkbox" data-feld="zweit" ${s.zweit ? "checked" : ""}> Ich bin Zweitbesetzung</label>
        <label class="check aus"><input type="checkbox" data-feld="aus" ${s.aus ? "checked" : ""}> Stunde fällt aus</label>
        <div class="knoepfe"><button class="btn voll" data-speichern>Speichern</button>${s.geaendert ? `<button class="btn flach" data-zurueck>Wie im Stundenplan</button>` : ""}<button class="btn flach" data-zu>Abbrechen</button></div>
    </div>`;
}
function zeichnen(){
    kopf();
    $("liste").innerHTML = tag.slots.length ? tag.slots.map(zeile).join("") : `<div class="leer">Am Wochenende gibt es keinen Stundenplan – trag unten einfach einen Termin ein.</div>`;
    $("liste").querySelectorAll(".slot").forEach(el => {
        const zid = el.dataset.z, s = tag.slots.find(x => x.zid === zid);
        el.querySelector(".kopf").onclick = () => { offen = offen === zid ? null : zid; zeichnen(); if (offen) document.querySelector(`.slot[data-z="${CSS.escape(zid)}"]`).scrollIntoView({ block: "start", behavior: "smooth" }); };
        if (offen !== zid) return;
        el.querySelectorAll(".chips button").forEach(b => b.onclick = () => { el.querySelectorAll(".chips button").forEach(x => x.classList.toggle("an", x === b)); });
        el.querySelector("[data-zu]").onclick = () => { offen = null; zeichnen(); };
        const z = el.querySelector("[data-zurueck]"); if (z) z.onclick = () => senden({ aktion: "zurueck", zid }, "Wieder wie im Stundenplan");
        el.querySelector("[data-speichern]").onclick = () => {
            const f = n => el.querySelector(`[data-feld="${n}"]`), an = el.querySelector(".chips button.an");
            senden({ aktion: "slot", zid, art: an ? an.dataset.v : s.art, klasse: f("klasse").value, raum: f("raum").value, titel: f("titel").value, notiz: f("notiz").value, zweit: f("zweit").checked, aus: f("aus").checked }, "Gespeichert ✓");
        };
    });
    $("termine").innerHTML = [...tag.extra].sort((a, b) => (a.von || "99").padStart(5, "0").localeCompare((b.von || "99").padStart(5, "0"))).map(x => `<div class="termin"><span>${esc([x.von, x.bis].filter(Boolean).join("–"))}</span><b>${esc(x.titel)}</b><button data-i="${x.i}" aria-label="Termin löschen">🗑</button></div>`).join("");
    $("termine").querySelectorAll("button").forEach(b => b.onclick = () => { if (confirm("Diesen Termin löschen?")) senden({ aktion: "termin_weg", i: +b.dataset.i }, "Termin gelöscht"); });
}
let toastZeit;
function toast(t){ $("toast-text").textContent = t; $("toast").classList.add("zeigen"); clearTimeout(toastZeit); toastZeit = setTimeout(() => $("toast").classList.remove("zeigen"), 6000); }
async function senden(daten, meldung){
    try {
        const r = await fetch(location.pathname, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ k: S.k, d: tag.datum, ...daten }) });
        const j = await r.json();
        if (!j.ok) throw new Error(j.fehler || "Fehler");
        tag = j.tag; offen = null; geaenderteTage.add(tag.datum); zeichnen(); toast(meldung);
    } catch (e) { toast("Nicht gespeichert: " + e.message); }
}
async function wechseln(d){
    try {
        const r = await fetch(`${location.pathname}?k=${encodeURIComponent(S.k)}&d=${d}&nur=1`);
        const html = await r.text(), m = html.match(/const S = (\{.*?\});\n/s);
        if (!m) throw new Error();
        tag = JSON.parse(m[1]).tag; offen = null; zeichnen(); window.scrollTo(0, 0);
        history.replaceState(null, "", `?k=${encodeURIComponent(S.k)}&d=${d}`);
    } catch (e) { location.href = `?k=${encodeURIComponent(S.k)}&d=${d}`; }
}
$("t-dazu").onclick = () => {
    const ti = $("t-titel").value.trim(); if (!ti){ $("t-titel").focus(); return; }
    senden({ aktion: "termin", titel: ti, von: $("t-von").value, bis: $("t-bis").value }, "Termin eingetragen ✓").then(() => { $("t-titel").value = ""; $("t-von").value = ""; $("t-bis").value = ""; });
};
zeichnen();
</script>
</body>
</html>
