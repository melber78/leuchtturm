<?php $LT_GAST_BEREICH = "stundenplan"; require __DIR__ . "/gast-zugang.php"; ?>
<?php
/* ============================================================
   Leuchtturm – LRS-Kinder-Wochenplan
   Zeigt, welche Kinder FEST in welcher LRS-/Förderstunde sind
   (aus „Mein Tag → Mein Stundenplan“, Feld kinder/kinderB) und
   für die gewählte Woche, ob die Stunde in der Kinder-Akte
   schon geplant oder gehalten ist. Nur Kürzel, keine Namen.
   Bearbeiten speichert über tagesplan-speichern.php (lrs_kinder).
   ============================================================ */
if (session_status() !== PHP_SESSION_ACTIVE) session_start();
if (empty($_SESSION["tagesplan_csrf"])) $_SESSION["tagesplan_csrf"] = bin2hex(random_bytes(16));
date_default_timezone_set("Europe/Berlin");
function wp_lesen($datei){
    $f = lt_daten($datei);
    if (!file_exists($f)) return null;
    $d = json_decode((string)file_get_contents($f), true);
    return is_array($d) ? $d : null;
}
$tp = wp_lesen("tagesplan.json") ?: [];
$sp = is_array($tp["stundenplan"] ?? null) ? $tp["stundenplan"] : [];
// Nur, was der Wochenplan braucht: Ausfälle je Tag und Stunde
$ausfall = [];
foreach ((array)($tp["tage"] ?? []) as $d => $t) {
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)$d) || $d < date("Y-m-d", strtotime("-120 days"))) continue;
    foreach ((array)($t["slots"] ?? []) as $zid => $s) if (is_array($s) && (!empty($s["entfaellt"]) || (array_key_exists("art", $s)))) $ausfall[$d][$zid] = !empty($s["entfaellt"]) ? "aus" : "geaendert";
}
$kinderCodes = array_values(array_filter(array_map(fn($k) => (string)($k["code"] ?? ""), (array)(wp_lesen("kinder.json") ?: []))));
$lrs = [];
foreach ((array)(wp_lesen("akten.json") ?: []) as $code => $a) {
    if (!in_array((string)$code, $kinderCodes, true) || !is_array($a)) continue;
    foreach ((array)($a["stunden"] ?? []) as $st) {
        $d = (string)($st["datum"] ?? "");
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $d) || $d < date("Y-m-d", strtotime("-120 days"))) continue;
        $lrs[$d][] = ["k" => (string)$code, "id" => (string)($st["id"] ?? ""), "s" => (string)($st["status"] ?? "offen")];
    }
}
$JSON = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE;
?>
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="manifest" href="manifest.php">
<meta name="theme-color" content="#2f4a1f">
<link rel="apple-touch-icon" href="app-icon-192.png">
<link rel="icon" type="image/png" href="app-icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Leuchtturm">
<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});</script>
<title>LRS-Kinder · Wochenplan · Leuchtturm</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<style>
:root{--nacht:#2f4a1f;--meer:#557428;--gold:#d9a23f;--schaum:#f7f4ec;--text:#1f2d36;--grau:#7c8a85;--linie:#e3e8ea;--lila:#7b5cc4;--pink:#c05a96;--schatten:0 6px 24px rgba(47,74,31,.1)}
*{box-sizing:border-box}body{margin:0;background:var(--schaum);color:var(--text);font-family:"Nunito",system-ui,sans-serif}
.wrap{width:min(1200px,96%);margin:22px auto 60px}
.kopf{background:linear-gradient(135deg,var(--nacht),var(--meer));border-radius:24px;color:white;padding:20px 26px;box-shadow:var(--schatten);margin-bottom:14px}
.kopf h1{font-size:27px;font-weight:900;margin:0}.kopf p{font-size:14px;opacity:.92;font-weight:700;margin:4px 0 0}
.hinweis{background:#f3f7ec;border:2px solid #dbe6cc;border-radius:16px;padding:10px 15px;font-size:13px;font-weight:700;color:var(--nacht);margin-bottom:14px;display:flex;gap:10px;align-items:flex-start;line-height:1.45}
.hinweis a{color:var(--nacht)}
.hinweis.gold{background:#fdf6e6;border-color:#f0dcae}
.leiste{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
.btn{border:0;border-radius:999px;padding:10px 16px;font:800 13.5px "Nunito",sans-serif;cursor:pointer;color:white;background:var(--nacht);display:inline-flex;gap:7px;align-items:center;text-decoration:none;min-height:42px}
.btn.hell{background:white;color:var(--nacht);box-shadow:0 3px 10px rgba(47,74,31,.08)}.btn.gold{background:var(--gold);color:var(--nacht)}.btn.an{background:var(--lila)}
.btn.rund{width:42px;justify-content:center;padding:0}
.woche{font-weight:900;font-size:17px;color:var(--nacht);padding:0 6px;text-align:center;min-width:150px}
.woche small{display:block;font-size:12px;color:var(--grau);font-weight:800}
.status{margin-left:auto;font-size:13px;font-weight:800;color:var(--grau)}.status.fehler{color:#c0392b}
.karte{background:white;border-radius:20px;box-shadow:var(--schatten);padding:16px 18px;margin-bottom:14px}
.karte h2{font-size:18px;font-weight:900;margin:0 0 10px;color:var(--nacht);display:flex;gap:8px;align-items:center}
table.plan{width:100%;border-collapse:collapse;table-layout:fixed}
.plan th{background:#eef3f6;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:var(--nacht);padding:8px 4px;text-align:center;font-weight:900;border:1px solid var(--linie)}
.plan th small{display:block;text-transform:none;letter-spacing:0;color:var(--grau);font-weight:800}
.plan th.heute{background:var(--nacht);color:white}.plan th.heute small{color:#dfe8d4}
.plan th:first-child{width:9%}.plan td{border:1px solid var(--linie);padding:6px;vertical-align:top;height:64px}
.std{text-align:center;font-weight:900;color:var(--nacht);background:#fafbfa}.std small{display:block;font-size:11px;color:var(--grau);font-weight:700}
.zelle-art{font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:.3px;color:var(--f,var(--grau));display:flex;gap:5px;align-items:center;margin-bottom:4px}
.zelle-art span{text-transform:none;letter-spacing:0;color:var(--grau);font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
td.fremd{background:#fbfbfa}td.fremd .zelle-art{color:#b5c0c5}
td.aus{background:repeating-linear-gradient(135deg,#fff,#fff 6px,#fbf1f0 6px,#fbf1f0 12px)}
.kind{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:5px 7px;margin:3px 0;border-radius:10px;background:#f1edfa;font-size:13px;font-weight:900;color:#3d2c6e;text-decoration:none;border:2px solid transparent}
.kind:hover{border-color:var(--lila)}
.kind .st{border-radius:999px;padding:2px 7px;font-size:10.5px;font-weight:900;white-space:nowrap}
.st.gehalten{background:#dff1df;color:#246b35}.st.geplant{background:#e6effa;color:#2c4a6e}.st.angefangen{background:#fdf1d8;color:#8a5a12}.st.nicht{background:#fce8e6;color:#a33b32}.st.ausfall{background:#eee;color:#888}
.leer{font-size:11px;color:#b5c0c5;font-weight:800;text-align:center;padding:10px 0}
.wahl{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.wahl button{border:2px dashed #c9bde8;background:white;color:#5b4a8a;border-radius:999px;padding:3px 9px;font:900 12px "Nunito",sans-serif;cursor:pointer;min-height:30px}
.wahl button.an{border-style:solid;border-color:var(--lila);background:var(--lila);color:white}
.wahl .ab{font-size:10.5px;font-weight:900;color:var(--grau);width:100%}
.legende{display:flex;flex-wrap:wrap;gap:8px;font-size:12px;font-weight:800;color:var(--grau);margin-top:10px;align-items:center}
.extra{display:flex;flex-wrap:wrap;gap:8px}
.extra a{background:#fdf6e6;border:2px solid #f0dcae;border-radius:12px;padding:6px 10px;text-decoration:none;color:var(--nacht);font-weight:800;font-size:13px}
.kinderliste{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}
.kinderliste > div{border:2px solid var(--linie);border-radius:14px;padding:8px 11px;font-size:13px;font-weight:700;color:var(--grau)}
.kinderliste b{color:#3d2c6e;font-size:15px;font-weight:900;margin-right:4px}
.kinderliste .ohne{border-color:#f3c9c4;background:#fdf5f4}
/* Handy: Tage untereinander statt Tabelle */
.tage-handy{display:none}
@media(max-width:760px){
  .tabelle-gross{display:none}.tage-handy{display:block}
  .kopf{padding:16px}.kopf h1{font-size:22px}.karte{padding:12px}
  .status{margin-left:0;width:100%}
  .tag-h{border:2px solid var(--linie);border-radius:16px;padding:10px 12px;margin-bottom:10px}
  .tag-h.heute{border-color:var(--nacht)}
  .tag-h h3{margin:0 0 6px;font-size:16px;font-weight:900;color:var(--nacht);display:flex;justify-content:space-between}
  .tag-h h3 small{color:var(--grau);font-weight:800;font-size:13px}
  .zeile-h{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:6px 0;border-top:1px solid var(--linie)}
  .zeile-h:first-of-type{border-top:0}
  .zeile-h .nr{font-weight:900;color:var(--nacht);font-size:14px}.zeile-h .nr small{display:block;font-size:11px;color:var(--grau)}
  .kind{font-size:14px;padding:7px 9px}
  .wahl button{font-size:13.5px;min-height:36px;padding:4px 11px}
}
/* Aushang: Namen nur in diesem Browser */
.ah-hg{position:fixed;inset:0;background:rgba(31,45,54,.45);display:flex;align-items:flex-start;justify-content:center;padding:4vh 10px;z-index:50;overflow:auto}
.ah{background:white;border-radius:22px;width:min(560px,100%);padding:18px 20px;box-shadow:var(--schatten)}
.ah h2{margin:0 0 6px;font-size:20px;font-weight:900;color:var(--nacht);display:flex;justify-content:space-between;align-items:center;gap:8px}
.ah p{font-size:13px;font-weight:700;color:var(--grau);margin:0 0 12px;line-height:1.45}
.ah label{display:block;font-size:12px;font-weight:900;color:var(--nacht);margin:10px 0 4px}
.ah input[type=text]{width:100%;font:700 15px "Nunito",sans-serif;border:2px solid var(--linie);border-radius:12px;padding:9px 11px;color:var(--text)}
.ah input[type=text]:focus{outline:0;border-color:var(--meer)}
.ah-namen{display:grid;grid-template-columns:64px 1fr;gap:6px 10px;align-items:center;margin-top:4px}
.ah-namen b{font-weight:900;color:#3d2c6e;font-size:15px}
.ah-fuss{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;align-items:center}
.ah-fuss .weg{margin-left:auto;background:none;border:0;color:var(--grau);font:800 12.5px "Nunito",sans-serif;cursor:pointer;text-decoration:underline}
.zurueck{text-align:center;margin-top:20px}.zurueck a{color:var(--nacht);font-weight:800;text-decoration:none}
@media print{@page{size:A4 landscape;margin:0 } @media print{ body{ padding:9mm !important; margin:0 !important; box-decoration-break:clone; -webkit-box-decoration-break:clone; } }.kopf,.hinweis,.leiste,.zurueck,.keindruck{display:none!important}body{background:white}.wrap{width:100%;margin:0}.karte{box-shadow:none;padding:0}.tabelle-gross{display:block!important}.tage-handy{display:none!important}.kind{background:#f4f1fb}}
</style>
<link rel="stylesheet" href="marke/mewe.css">
<script src="marke/stimme.js"></script>
</head>
<body>
<div class="wrap">
  <div class="kopf"><h1><i class="fa-solid fa-children"></i> LRS-Kinder · Wochenplan</h1><p>Feste Stunden der Kinder · ob die Stunde schon geplant ist, kommt aus der Kinder-Akte</p></div>
  <div id="altHinweis"></div>
  <div class="leiste">
    <button class="btn hell rund" id="zurueckW" title="Woche zurück"><i class="fa-solid fa-chevron-left"></i></button>
    <div class="woche" id="wocheText"></div>
    <button class="btn hell rund" id="vorW" title="Woche vor"><i class="fa-solid fa-chevron-right"></i></button>
    <button class="btn hell" id="heuteW"><i class="fa-solid fa-calendar-day"></i> Diese Woche</button>
    <button class="btn" id="bearbeiten"><i class="fa-solid fa-pen"></i> Kinder zuordnen</button>
    <button class="btn hell" onclick="window.print()"><i class="fa-solid fa-print"></i> Drucken</button>
    <button class="btn gold" id="aushangKnopf"><i class="fa-solid fa-thumbtack"></i> Aushang Lehrerzimmer</button>
    <span class="status" id="status"></span>
  </div>
  <div id="inhalt"></div>
  <div class="zurueck"><a href="tagesplan.php#stundenplan"><i class="fa-solid fa-calendar-days"></i> Zu „Mein Stundenplan“</a> &nbsp;·&nbsp; <a href="index.php"><i class="fa-solid fa-arrow-left"></i> Zurück zum Leuchtturm</a></div>
</div>
<script>
const SP = <?= json_encode((object)$sp, $JSON) ?>;
const LRS = <?= json_encode((object)$lrs, $JSON) ?>;
const KINDER = <?= json_encode($kinderCodes, $JSON) ?>;
const AUSFALL = <?= json_encode((object)$ausfall, $JSON) ?>;
const CSRF = <?= json_encode($_SESSION["tagesplan_csrf"], $JSON) ?>;
const TAGE = ["", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"], TAGK = ["", "Mo", "Di", "Mi", "Do", "Fr"];
const ARTEN = { lrs: ["LRS", "#7b5cc4", "fa-pen-nib"], foerder: ["Förder", "#c05a96", "fa-hands-holding-child"] };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const vonIso = s => { const [y, m, t] = s.split("-").map(Number); return new Date(y, m - 1, t, 12); };
const plus = (s, n) => { const d = vonIso(s); d.setDate(d.getDate() + n); return iso(d); };
const montag = s => { const d = vonIso(s), w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return iso(d); };
const heute = iso(new Date());
const kw = s => { const d = vonIso(s); d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7); const j = new Date(d.getFullYear(), 0, 4); return 1 + Math.round(((d - j) / 864e5 - 3 + (j.getDay() + 6) % 7) / 7); };
const kurz = s => { const d = vonIso(s); return d.getDate() + "." + (d.getMonth() + 1) + "."; };
let mo = montag(heute), bearbeiten = false;

const zeiten = () => (Array.isArray(SP.zeiten) ? SP.zeiten : []).filter(z => z && z.typ !== "pause");
const eintrag = (wt, zid) => ((SP.tage || {})[wt] || {})[zid] || {};
function abWoche(datum){
    if (!/^\d{4}-\d{2}-\d{2}$/.test(SP.abStart || "")) return "";
    const w = Math.round((vonIso(montag(datum)) - vonIso(montag(SP.abStart))) / (7 * 864e5));
    return ((w % 2) + 2) % 2 === 0 ? "A" : "B";
}
// Stunde an einem Datum: Art + feste Kinder (A/B-Woche beachtet)
function stunde(datum, wt, z){
    let e = eintrag(wt, z.id);
    const ab = abWoche(datum);
    if (e.nurWoche && ab && ab !== e.nurWoche) e = {};
    const istLrs = e.art === "lrs" || e.art === "foerder";
    const feld = e.ab && ab === "B" ? "kinderB" : "kinder";
    const kinder = istLrs && Array.isArray(e[feld]) ? e[feld].filter(k => KINDER.includes(k)) : [];
    return { e, istLrs, feld, kinder, ab: e.ab ? (ab || "?") : "", aus: ((AUSFALL[datum] || {})[z.id]) || "" };
}
function kindStatus(datum, k){
    const l = (LRS[datum] || []).filter(x => x.k === k);
    if (!l.length) return null;
    return l.find(x => x.s === "erledigt") || l.find(x => x.s === "angefangen") || l[0];
}
const STAT = { erledigt: ["gehalten", "✓ gehalten"], angefangen: ["angefangen", "◐ angefangen"], offen: ["geplant", "○ geplant"] };
function kindHtml(datum, k, aus){
    const s = kindStatus(datum, k);
    const [kl, txt] = aus === "aus" ? ["ausfall", "fällt aus"] : s ? (STAT[s.s] || STAT.offen) : ["nicht", "nicht geplant"];
    const href = "lrs.php?stunde=" + encodeURIComponent(k) + (s && s.id ? "&sid=" + encodeURIComponent(s.id) : "");
    return `<a class="kind" href="${href}" title="${s ? "Stunde öffnen" : "Stunde für " + esc(k) + " planen"}">${esc(k)} <span class="st ${kl}">${txt}</span></a>`;
}
function wahlHtml(wt, z, st){
    if (!KINDER.length) return `<div class="leer"><a href="trainingshefte.php">Kinder in den Akten anlegen</a></div>`;
    const e = st.e;
    const zeile = (feld, label) => `${label ? `<span class="ab">${label}</span>` : ""}${KINDER.map(k => { const an = Array.isArray(e[feld]) && e[feld].includes(k); return `<button class="${an ? "an" : ""}" data-wt="${wt}" data-zid="${esc(z.id)}" data-feld="${feld}" data-k="${esc(k)}">${an ? "✓ " : ""}${esc(k)}</button>`; }).join("")}`;
    return `<div class="wahl">${e.ab ? zeile("kinder", "A-Woche") + zeile("kinderB", "B-Woche") : zeile("kinder", "")}</div>`;
}
function zelleHtml(i, z){
    const wt = i + 1, datum = plus(mo, i), st = stunde(datum, wt, z);
    if (!st.istLrs && st.e.art && !bearbeiten) return { td: `<td class="fremd"><div class="zelle-art">${esc(artName(st.e.art))}</div></td>`, leer: true };
    if (!st.istLrs && st.e.art) return { td: `<td class="fremd"><div class="zelle-art">${esc(artName(st.e.art))}</div><div class="leer">belegt</div></td>`, leer: true };
    const a = ARTEN[st.e.art] || ARTEN.lrs;
    const kopf = st.istLrs ? `<div class="zelle-art" style="--f:${a[1]}"><i class="fa-solid ${a[2]}"></i> ${a[0]}${st.ab ? " · " + st.ab + "-Woche" : ""}<span>${esc([st.e.titel, st.e.raum].filter(Boolean).join(" · "))}</span></div>` : "";
    let rumpf;
    if (bearbeiten) rumpf = wahlHtml(wt, z, st);
    else if (st.kinder.length) rumpf = st.kinder.map(k => kindHtml(datum, k, st.aus)).join("");
    else rumpf = st.istLrs ? `<div class="leer">noch kein Kind fest</div>` : "";
    return { td: `<td class="${st.aus === "aus" ? "aus" : ""}">${kopf}${rumpf}</td>`, leer: !st.istLrs && !bearbeiten };
}
function artName(a){ return ({ sozial: "Sozialtraining", lernangebot: "Lernangebot", "lernangebot-neu": "Lernangebot 1/2", vertretung: "Vertretung", unterricht: "Unterricht", aufsicht: "Aufsicht", termin: "Termin", sonstiges: "Sonstiges" })[a] || a; }
const zeitText = z => z.von ? z.von + (z.bis ? "–" + z.bis : "") : "";

function zeichnen(){
    document.getElementById("wocheText").innerHTML = `KW ${kw(mo)}${SP.abStart ? " · " + abWoche(mo) + "-Woche" : ""}<small>${kurz(mo)} – ${kurz(plus(mo, 4))}</small>`;
    const b = document.getElementById("bearbeiten");
    b.className = "btn" + (bearbeiten ? " an" : ""); b.innerHTML = bearbeiten ? '<i class="fa-solid fa-check"></i> Fertig' : '<i class="fa-solid fa-pen"></i> Kinder zuordnen';
    const zz = zeiten();
    if (!zz.length) { document.getElementById("inhalt").innerHTML = `<div class="karte">Noch kein Zeitraster – lege es unter <a href="tagesplan.php#stundenplan">Mein Stundenplan</a> an.</div>`; return; }
    const tabelle = `<table class="plan"><thead><tr><th>Std.</th>${[0, 1, 2, 3, 4].map(i => { const d = plus(mo, i); return `<th class="${d === heute ? "heute" : ""}">${TAGE[i + 1]}<small>${kurz(d)}</small></th>`; }).join("")}</tr></thead><tbody>
        ${zz.map(z => `<tr><td class="std">${esc(z.name)}.<small>${esc(zeitText(z))}</small></td>${[0, 1, 2, 3, 4].map(i => zelleHtml(i, z).td).join("")}</tr>`).join("")}</tbody></table>`;
    const handy = [0, 1, 2, 3, 4].map(i => {
        const d = plus(mo, i);
        const zeilen = zz.map(z => { const c = zelleHtml(i, z); if (c.leer) return ""; return `<div class="zeile-h"><div class="nr">${esc(z.name)}. Std.<small>${esc(zeitText(z))}</small></div><div>${c.td.replace(/^<td[^>]*>|<\/td>$/g, "")}</div></div>`; }).join("");
        return `<div class="tag-h ${d === heute ? "heute" : ""}"><h3>${TAGE[i + 1]} <small>${kurz(d)}</small></h3>${zeilen || `<div class="leer" style="text-align:left">${bearbeiten ? "" : "keine LRS-Stunde"}</div>`}</div>`;
    }).join("");
    // Geplante Stunden dieser Woche, die in keiner festen Stunde stehen
    const extra = [];
    [0, 1, 2, 3, 4].forEach(i => {
        const d = plus(mo, i), fest = zz.flatMap(z => stunde(d, i + 1, z).kinder);
        (LRS[d] || []).forEach(x => { if (!fest.includes(x.k)) extra.push(`<a href="lrs.php?stunde=${encodeURIComponent(x.k)}&sid=${encodeURIComponent(x.id)}">${TAGK[i + 1]} ${kurz(d)} · <b>${esc(x.k)}</b> · ${(STAT[x.s] || STAT.offen)[1]}</a>`); });
    });
    // Kinder-Übersicht: wann ist welches Kind fest?
    const feste = {};
    KINDER.forEach(k => feste[k] = []);
    [1, 2, 3, 4, 5].forEach(wt => zz.forEach(z => { const e = eintrag(wt, z.id); if (e.art !== "lrs" && e.art !== "foerder") return;
        ["kinder", "kinderB"].forEach(f => (Array.isArray(e[f]) ? e[f] : []).forEach(k => { if (feste[k]) feste[k].push(TAGK[wt] + " " + z.name + "." + (e.ab ? (f === "kinderB" ? " (B)" : " (A)") : "")); })); }));
    document.getElementById("inhalt").innerHTML = `
        ${bearbeiten ? `<div class="hinweis gold"><i class="fa-solid fa-hand-pointer"></i><span>Tippe in einer Stunde die Kürzel an, die dort <b>jede Woche</b> fest sind. Eine freie Stunde wird dabei automatisch zur LRS-Stunde. Das gilt auch in „Mein Tag“ und im Handy-Widget.</span></div>` : ""}
        <div class="karte"><div class="tabelle-gross">${tabelle}</div><div class="tage-handy">${handy}</div>
            <div class="legende keindruck"><span class="st gehalten">✓ gehalten</span><span class="st angefangen">◐ angefangen</span><span class="st geplant">○ geplant</span><span class="st nicht">nicht geplant</span><span>· Kürzel antippen = Stunde in der Kinder-Akte öffnen oder planen</span></div></div>
        ${extra.length ? `<div class="karte"><h2><i class="fa-solid fa-circle-exclamation" style="color:var(--gold)"></i> Diese Woche geplant, aber in keiner festen Stunde</h2><div class="extra">${extra.join("")}</div></div>` : ""}
        ${KINDER.length ? `<div class="karte keindruck"><h2><i class="fa-solid fa-children"></i> Kinder und ihre festen Stunden</h2><div class="kinderliste">${KINDER.map(k => `<div class="${feste[k].length ? "" : "ohne"}"><b>${esc(k)}</b>${feste[k].length ? esc(feste[k].join(", ")) : "noch keine feste Stunde"}</div>`).join("")}</div></div>`
            : `<div class="karte">Es gibt noch keine Kinder. Lege sie in den <a href="trainingshefte.php">Kinder-Akten</a> mit Kürzel an – dann kannst du sie hier fest einplanen.</div>`}`;
    document.querySelectorAll("[data-feld]").forEach(b => b.onclick = () => umschalten(+b.dataset.wt, b.dataset.zid, b.dataset.feld, b.dataset.k));
}
function status(t, f){ const s = document.getElementById("status"); s.className = "status" + (f ? " fehler" : ""); s.innerHTML = t; }
async function senden(daten){
    const r = await fetch("tagesplan-speichern.php", { method: "POST", headers: { "Content-Type": "application/json", "X-CSRF": CSRF }, body: JSON.stringify(daten), credentials: "same-origin" });
    let j = null; try { j = await r.json(); } catch (e) {}
    if (!j || !j.ok) throw new Error((j && j.fehler) || "Speichern hat nicht geklappt (Verbindung?).");
    return j;
}
async function kinderSpeichern(wt, zid, feld, liste){
    if (!SP.tage || Array.isArray(SP.tage)) SP.tage = {};
    if (!SP.tage[wt] || Array.isArray(SP.tage[wt])) SP.tage[wt] = {};
    const e = SP.tage[wt][zid] = SP.tage[wt][zid] || {};
    if (!e.art) e.art = "lrs";
    if (liste.length) e[feld] = liste; else delete e[feld];
    const j = await senden({ aktion: "lrs_kinder", wt, zid, woche: feld === "kinderB" ? "B" : "", kinder: liste });
    status('<i class="fa-solid fa-check"></i> Gespeichert ' + (j.zeit || ""));
}
async function umschalten(wt, zid, feld, k){
    const e = eintrag(wt, zid), alt = Array.isArray(e[feld]) ? e[feld] : [];
    const neu = alt.includes(k) ? alt.filter(x => x !== k) : [...alt, k];
    try { await kinderSpeichern(wt, zid, feld, neu); } catch (err) { status(esc(err.message), true); }
    zeichnen();
}

/* Einmalig: Zuordnungen aus dem alten Wochenplan (nur in diesem Browser gespeichert) übernehmen */
function altLesen(){ try { const d = JSON.parse(localStorage.getItem("leuchtturm_stundenplan_v2")); return d && Array.isArray(d.rows) && Array.isArray(d.children) ? d : null; } catch (e) { return null; } }
function altHinweis(){
    const alt = altLesen(), box = document.getElementById("altHinweis");
    if (!alt) { box.innerHTML = ""; return; }
    const zz = zeiten(), treffer = [], fehlt = new Set();
    alt.rows.forEach((r, ri) => (r.days || []).forEach((slot, di) => (slot || []).forEach(x => {
        const c = (alt.children.find(k => k.id === x.id) || {}).code; if (!c) return;
        const k = KINDER.find(y => y.toLowerCase() === c.toLowerCase());
        if (!k) { fehlt.add(c); return; }
        if (zz[ri] && di < 5) treffer.push({ wt: di + 1, zid: zz[ri].id, k });
    })));
    if (!treffer.length && !fehlt.size) { box.innerHTML = ""; return; }
    if (localStorage.getItem("leuchtturm_stundenplan_v2_uebernommen")) {
        box.innerHTML = `<div class="hinweis"><i class="fa-solid fa-check"></i><span>Dein alter Wochenplan ist übernommen. Wenn alles stimmt, kannst du ihn aus diesem Browser löschen.
            <button class="btn hell" id="altWeg" style="margin-top:6px"><i class="fa-solid fa-trash"></i> Alten Plan löschen</button></span></div>`;
        document.getElementById("altWeg").onclick = () => { localStorage.removeItem("leuchtturm_stundenplan_v2"); localStorage.removeItem("leuchtturm_stundenplan_v2_uebernommen"); altHinweis(); };
        return;
    }
    box.innerHTML = `<div class="hinweis gold"><i class="fa-solid fa-box-archive"></i><span>In diesem Browser liegt noch dein alter Wochenplan (${treffer.length} Zuordnung${treffer.length === 1 ? "" : "en"}).
        ${treffer.length ? `<button class="btn gold" id="altUebernehmen" style="margin:6px 6px 0 0"><i class="fa-solid fa-file-import"></i> In den neuen Plan übernehmen</button>` : ""}
        <button class="btn hell" id="altWeg" style="margin-top:6px"><i class="fa-solid fa-trash"></i> Alten Plan löschen</button>
        ${fehlt.size ? `<br>Diese Kürzel gibt es noch nicht in den Kinder-Akten: <b>${[...fehlt].map(esc).join(", ")}</b> – <a href="trainingshefte.php">dort anlegen</a>, dann hier übernehmen.` : ""}</span></div>`;
    const u = document.getElementById("altUebernehmen");
    if (u) u.onclick = async () => {
        u.disabled = true;
        try {
            const gruppen = {};
            treffer.forEach(t => { const key = t.wt + "|" + t.zid; (gruppen[key] = gruppen[key] || { wt: t.wt, zid: t.zid, k: [] }).k.push(t.k); });
            for (const g of Object.values(gruppen)) { const e = eintrag(g.wt, g.zid), alt = Array.isArray(e.kinder) ? e.kinder : []; await kinderSpeichern(g.wt, g.zid, "kinder", [...new Set([...alt, ...g.k])]); }
            try { localStorage.setItem("leuchtturm_stundenplan_v2_uebernommen", "1"); } catch (e) {}
            status('<i class="fa-solid fa-check"></i> Übernommen – bitte kurz prüfen, ob die Stunden stimmen');
        } catch (err) { status(esc(err.message), true); }
        zeichnen(); altHinweis();
    };
    document.getElementById("altWeg").onclick = () => { if (confirm("Den alten Wochenplan aus diesem Browser löschen?")) { localStorage.removeItem("leuchtturm_stundenplan_v2"); altHinweis(); } };
}
/* ---------- Aushang fürs Lehrerzimmer: Klarnamen, ohne Planungsstand ----------
   Die Namen bleiben NUR in diesem Browser (localStorage) – sie gehen nie an den Server. */
const AH_KEY = "leuchtturm_aushang_namen";
function ahLesen(){ try { const d = JSON.parse(localStorage.getItem(AH_KEY)); return d && typeof d === "object" ? d : {}; } catch (e) { return {}; } }
function ahSchreiben(d){ try { localStorage.setItem(AH_KEY, JSON.stringify(d)); } catch (e) {} }
function aushangDialog(){
    const d = ahLesen(), namen = d.namen || {};
    const genutzt = KINDER.filter(k => [1, 2, 3, 4, 5].some(wt => zeiten().some(z => { const e = eintrag(wt, z.id); return (e.art === "lrs" || e.art === "foerder") && [...(e.kinder || []), ...(e.kinderB || [])].includes(k); })));
    const hg = document.createElement("div");
    hg.className = "ah-hg";
    hg.innerHTML = `<div class="ah" role="dialog" aria-label="Aushang Lehrerzimmer">
        <h2><span><i class="fa-solid fa-thumbtack"></i> Aushang Lehrerzimmer</span><button class="btn hell rund" data-zu title="Schließen"><i class="fa-solid fa-xmark"></i></button></h2>
        <p>Die festen LRS-Stunden mit Namen statt Kürzeln – ohne „geplant“, „gehalten“ usw.<br><i class="fa-solid fa-lock"></i> Die Namen werden <b>nur in diesem Browser</b> gespeichert, nicht im Leuchtturm auf dem Server.</p>
        <label for="ahTitel">Überschrift</label>
        <input type="text" id="ahTitel" maxlength="80" value="${esc(d.titel || "LRS-Förderung · feste Stunden")}">
        <label>Namen (z. B. „Max Müller, 5a“) – leer = Kürzel</label>
        ${genutzt.length ? `<div class="ah-namen">${genutzt.map(k => `<b>${esc(k)}</b><input type="text" data-k="${esc(k)}" maxlength="60" value="${esc(namen[k] || "")}" placeholder="Name">`).join("")}</div>` : `<p>Noch kein Kind fest eingeplant – erst über „Kinder zuordnen“ eintragen.</p>`}
        <div class="ah-fuss"><button class="btn" data-drucken><i class="fa-solid fa-print"></i> Drucken</button><button class="weg" data-loeschen>Namen aus diesem Browser löschen</button></div>
    </div>`;
    document.body.appendChild(hg);
    const merken = () => { const n = {}; hg.querySelectorAll("[data-k]").forEach(i => { if (i.value.trim()) n[i.dataset.k] = i.value.trim(); }); ahSchreiben({ titel: hg.querySelector("#ahTitel").value.trim(), namen: n }); };
    const zu = () => { merken(); hg.remove(); };
    hg.onclick = e => { if (e.target === hg) zu(); };
    hg.querySelector("[data-zu]").onclick = zu;
    hg.querySelectorAll("input").forEach(i => i.oninput = merken);
    hg.querySelector("[data-drucken]").onclick = () => { merken(); aushangDrucken(); };
    hg.querySelector("[data-loeschen]").onclick = () => { if (!confirm("Alle eingetragenen Namen aus diesem Browser löschen?")) return; try { localStorage.removeItem(AH_KEY); } catch (e) {} hg.remove(); aushangDialog(); };
}
function aushangDrucken(){
    const d = ahLesen(), namen = d.namen || {}, name = k => namen[k] || k;
    const zz = zeiten();
    const zelle = (wt, z) => {
        const e = eintrag(wt, z.id);
        if (e.art !== "lrs" && e.art !== "foerder") return "";
        const liste = f => (Array.isArray(e[f]) ? e[f] : []).filter(k => KINDER.includes(k)).map(k => `<div class="n">${esc(name(k))}</div>`).join("");
        const kopf = `<div class="a">${e.art === "foerder" ? "Fördergruppe" : "LRS"}${e.nurWoche ? " · nur " + e.nurWoche + "-Woche" : ""}${e.raum ? " · " + esc(e.raum) : ""}</div>`;
        const inhalt = e.ab ? `<div class="w">A-Woche</div>${liste("kinder") || '<div class="n leer">–</div>'}<div class="w">B-Woche</div>${liste("kinderB") || '<div class="n leer">–</div>'}` : liste("kinder");
        return inhalt ? kopf + inhalt : "";
    };
    const zeilen = zz.map(z => ({ z, c: [1, 2, 3, 4, 5].map(wt => zelle(wt, z)) })).filter(r => r.c.some(Boolean));
    if (!zeilen.length) { alert("Es ist noch kein Kind fest eingeplant."); return; }
    const t = new Date(), stand = t.getDate() + "." + (t.getMonth() + 1) + "." + t.getFullYear();
    const html = `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><title>${esc(d.titel || "LRS-Förderung")}</title>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
        <style>@page{size:A4 landscape;margin:0 } @media print{ body{ padding:12mm !important; margin:0 !important; box-decoration-break:clone; -webkit-box-decoration-break:clone; } }*{box-sizing:border-box}html,body{margin:0;font-family:"Nunito",sans-serif;color:#1f2d36;-webkit-print-color-adjust:exact;print-color-adjust:exact}
        h1{font-size:22pt;font-weight:900;margin:0;color:#2f4a1f}.unter{font-size:10pt;font-weight:800;color:#7c8a85;margin:1mm 0 5mm;display:flex;justify-content:space-between}
        table{width:100%;border-collapse:collapse;table-layout:fixed}th{background:#2f4a1f;color:white;font-size:11pt;font-weight:900;padding:2.5mm;border:0.3mm solid #2f4a1f}
        th:first-child{width:22mm}td{border:0.3mm solid #c9d3d8;padding:2mm 2.5mm;vertical-align:top;font-size:11pt}
        td.z{text-align:center;font-weight:900;color:#2f4a1f;background:#f3f7ec}td.z small{display:block;font-size:8.5pt;color:#7c8a85;font-weight:800}
        .a{font-size:8pt;font-weight:900;text-transform:uppercase;letter-spacing:.3px;color:#7b5cc4;margin-bottom:1mm}
        .w{font-size:8pt;font-weight:900;color:#7c8a85;margin-top:1.5mm}.n{font-weight:900;font-size:11.5pt;line-height:1.3}.n.leer{color:#b5c0c5}
        tr{break-inside:avoid}</style></head><body>
        <h1>${esc(d.titel || "LRS-Förderung · feste Stunden")}</h1><div class="unter"><span>Diese Kinder sind in den genannten Stunden bei der LRS-Förderung.</span><span>Stand: ${stand}</span></div>
        <table><thead><tr><th>Stunde</th>${[1, 2, 3, 4, 5].map(wt => `<th>${TAGE[wt]}</th>`).join("")}</tr></thead><tbody>
        ${zeilen.map(r => `<tr><td class="z">${esc(r.z.name)}.<small>${esc(zeitText(r.z))}</small></td>${r.c.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}
        </tbody></table></body></html>`;
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
    document.body.appendChild(f);
    f.contentDocument.open(); f.contentDocument.write(html); f.contentDocument.close();
    let los = false;
    const drucken = () => { if (los) return; los = true; f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 2000); };
    const fonts = f.contentDocument.fonts;
    if (fonts && fonts.load) Promise.all([fonts.load("900 20px Nunito"), fonts.load("800 20px Nunito")]).then(() => setTimeout(drucken, 150), () => setTimeout(drucken, 150));
    setTimeout(drucken, 2500);
}
document.getElementById("aushangKnopf").onclick = aushangDialog;
document.getElementById("zurueckW").onclick = () => { mo = plus(mo, -7); zeichnen(); };
document.getElementById("vorW").onclick = () => { mo = plus(mo, 7); zeichnen(); };
document.getElementById("heuteW").onclick = () => { mo = montag(heute); zeichnen(); };
document.getElementById("bearbeiten").onclick = () => { bearbeiten = !bearbeiten; zeichnen(); };
// Wochenende: gleich die nächste Woche zeigen
if ([0, 6].includes(new Date().getDay())) mo = plus(mo, 7);
zeichnen(); altHinweis();
</script>
</body>
</html>
