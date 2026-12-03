<?php $LT_GAST_BEREICH = "lernangebot-neu"; require __DIR__ . "/gast-zugang.php";
/* ============================================================
   Leuchtturm – Lernangebot 2.0 (eigener Aufbau, eigenes Layout)
   Statt Stundenliste wie beim Sozialtraining: pro Klasse ein Regal mit
   Heften (Deutsch · Mathe · Lernen lernen). Im Heft stehen die fertigen
   Stunden der Reihe nach wie Kapitel – mit „als Nächstes“ und „gehalten“.
   Gehaltene Stunden: material-daten/lernangebot2.json (Gäste: eigener Ordner)
   ============================================================ */
$datei = lt_daten("lernangebot2.json");
$daten = is_file($datei) ? (json_decode(file_get_contents($datei), true) ?: []) : [];
if (!isset($daten["gehalten"]) || !is_array($daten["gehalten"])) $daten["gehalten"] = [];
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    header("Content-Type: application/json; charset=utf-8");
    $in = json_decode(file_get_contents("php://input"), true) ?: [];
    $id = preg_replace('/[^a-z0-9\-]/', '', (string)($in["std"] ?? ""));
    if ($id === "") { echo json_encode(["ok" => false]); exit; }
    if (!empty($in["gehalten"])) $daten["gehalten"][$id] = date("Y-m-d"); else unset($daten["gehalten"][$id]);
    $ok = file_put_contents($datei, json_encode($daten, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
    echo json_encode(["ok" => $ok, "gehalten" => $daten["gehalten"]]); exit;
}
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Lernangebot · Leuchtturm</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📚</text></svg>">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>
@font-face{ font-family:"Playwrite DE Grund"; font-weight:400; font-display:swap; src:url("schriften/playwrite-de-grund-400.woff2") format("woff2"); }
:root{ --grund:#f5f3ef; --karte:#fff; --tinte:#26252b; --leise:#8a857c; --linie:#ebe7df;
  --deutsch:#c8473b; --mathe:#2f6ea8; --lernen:#b07c10; --schrift:"Playwrite DE Grund","Andika",cursive; }
*{ box-sizing:border-box; }
body{ margin:0; font-family:"Nunito",system-ui,sans-serif; color:var(--tinte); background:var(--grund); min-height:100vh; }
a{ color:inherit; }
.leiste{ display:flex; align-items:center; gap:14px; padding:14px 20px; padding-top:max(14px, env(safe-area-inset-top)); background:#fff; border-bottom:1px solid var(--linie); }
.leiste .zurueck{ text-decoration:none; font-weight:800; color:var(--leise); white-space:nowrap; }
.leiste h1{ margin:0; font-weight:900; font-size:clamp(1.3rem,3.4vw,1.8rem); flex:1; letter-spacing:-.01em; }
.leiste .verw{ font-size:.85rem; font-weight:800; color:var(--leise); text-decoration:none; border:1px solid var(--linie); border-radius:99px; padding:7px 12px; white-space:nowrap; }
main{ max-width:1040px; margin:0 auto; padding:22px 18px 60px; }
.klassen{ display:inline-flex; gap:4px; background:#fff; border:1px solid var(--linie); border-radius:99px; padding:4px; margin-bottom:22px; max-width:100%; overflow-x:auto; scrollbar-width:none; }
.klassen button{ flex:none; font:800 .95rem "Nunito",system-ui,sans-serif; border:0; cursor:pointer; padding:9px 16px; border-radius:99px; background:transparent; color:var(--leise); }
.klassen button.an{ background:var(--tinte); color:#fff; }
.titel{ font:900 .78rem "Nunito",system-ui,sans-serif; letter-spacing:.1em; text-transform:uppercase; color:var(--leise); margin:0 0 10px; }
.naechstes{ display:grid; gap:10px; margin-bottom:28px; }
.naechstes .zeile{ display:flex; align-items:center; gap:14px; background:#fff; border-radius:18px; padding:14px 16px; box-shadow:0 1px 2px rgba(0,0,0,.04); border-left:5px solid var(--farbe); }
.naechstes .zeile .t{ flex:1; font-weight:800; font-size:1.05rem; } .naechstes .zeile small{ display:block; color:var(--leise); font-weight:700; }
.hefte{ display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:16px; }
.heft{ text-align:left; cursor:pointer; border:0; font:inherit; color:var(--tinte); background:#fff; border-radius:22px; padding:20px; display:flex; flex-direction:column; gap:14px; box-shadow:0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.04); transition:transform .15s, box-shadow .15s; }
.heft:hover{ transform:translateY(-3px); box-shadow:0 1px 2px rgba(0,0,0,.04), 0 14px 30px rgba(0,0,0,.08); }
.heft.deutsch{ --farbe:var(--deutsch); } .heft.mathe{ --farbe:var(--mathe); } .heft.lernen{ --farbe:var(--lernen); }
.heft .ico{ width:52px; height:52px; border-radius:16px; background:color-mix(in srgb, var(--farbe) 12%, #fff); display:flex; align-items:center; justify-content:center; font-size:1.7rem; }
.heft b{ font-size:1.35rem; font-weight:900; } .heft small{ color:var(--leise); font-weight:700; margin-top:-10px; }
.heft .stand{ margin-top:auto; font-weight:800; font-size:.9rem; color:var(--leise); }
.balken{ height:8px; background:var(--linie); border-radius:99px; overflow:hidden; margin-top:6px; }
.balken i{ display:block; height:100%; background:var(--farbe); border-radius:99px; }
.blatt{ background:#fff; border-radius:24px; padding:clamp(18px,3vw,30px); box-shadow:0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.04); }
.blatt.deutsch{ --farbe:var(--deutsch); } .blatt.mathe{ --farbe:var(--mathe); } .blatt.lernen{ --farbe:var(--lernen); }
.blatt .kopfzeile{ display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:6px; }
.blatt .kopfzeile h2{ margin:0; font-weight:900; font-size:clamp(1.4rem,3.4vw,1.9rem); flex:1; color:var(--farbe); }
.knopf{ font:800 .92rem "Nunito",system-ui,sans-serif; border:0; border-radius:12px; padding:10px 14px; cursor:pointer; background:#f1eee8; color:var(--tinte); text-decoration:none; display:inline-flex; align-items:center; gap:7px; }
.knopf.voll{ background:var(--farbe, var(--tinte)); color:#fff; }
.knopf.ok{ background:#e6f3e4; color:#2d6a33; }
.kapitel{ display:grid; grid-template-columns:auto 1fr; gap:3px 14px; padding:16px 0; border-top:1px solid var(--linie); }
.kapitel .nr{ grid-row:span 3; width:40px; height:40px; border-radius:12px; background:color-mix(in srgb, var(--farbe) 12%, #fff); color:var(--farbe); font:900 1.05rem "Nunito",system-ui,sans-serif; display:flex; align-items:center; justify-content:center; }
.kapitel.erledigt .nr{ background:var(--farbe); color:#fff; }
.kapitel .tt{ font-weight:900; font-size:1.12rem; }
.kapitel .info{ color:var(--leise); font-weight:700; font-size:.9rem; line-height:1.5; }
.kapitel .info .kl{ display:inline-block; font-size:.72rem; font-weight:900; padding:1px 7px; border-radius:99px; background:#f1eee8; color:var(--tinte); }
.kapitel .tun{ display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
.marke{ display:inline-block; font:900 .72rem "Nunito",system-ui,sans-serif; padding:3px 9px; border-radius:99px; margin-left:6px; vertical-align:middle; }
.marke.next{ background:#fff1c7; color:#7a5300; } .marke.ok{ background:#e6f3e4; color:#2d6a33; }
.leer{ color:var(--leise); font-weight:700; padding:20px 0; }
@media (max-width:600px){ .klassen{ display:flex; width:100%; } .klassen button{ flex:1 1 auto; padding:9px 10px; font-size:.88rem; } .leiste .verw span{ display:none; } .naechstes .zeile{ flex-wrap:wrap; } }
</style>
</head>
<body>
<div class="leiste">
  <a class="zurueck" href="index.php"><i class="fa-solid fa-arrow-left"></i> Leuchtturm</a>
  <h1>Lernangebot</h1>
  <a class="verw" href="sozial-stunden.php?bereich=lernangebot-neu#jahresplan" title="Jahresplan und weitere Themen"><i class="fa-solid fa-calendar-days"></i> <span>Jahresplan</span></a>
</div>
<main id="app"></main>
<script src="la-stunden.js?v=<?= @filemtime(__DIR__ . "/la-stunden.js") ?: 1 ?>"></script>
<script src="la-stunden-2.js?v=<?= @filemtime(__DIR__ . "/la-stunden-2.js") ?: 1 ?>"></script>
<script>
(function(){
const ALLE = window.LA_STUNDEN || [];
let GEH = <?= json_encode((object)$daten["gehalten"], JSON_UNESCAPED_UNICODE) ?>;
const HEFTE = [
  { key: "deutsch", fach: "Deutsch", titel: "Deutsch", buch: "nach Flex und Flora", emoji: "✏️" },
  { key: "mathe", fach: "Mathe", titel: "Mathe", buch: "nach Flex und Flo", emoji: "🧮" },
  { key: "lernen", fach: "Lernen lernen", titel: "Lernen lernen", buch: "Tricks fürs Lernen", emoji: "🦉" }
];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const lade = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const merke = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
let klasse = lade("lt-la2-klasse", "12");
const app = document.getElementById("app");
// Mischklasse 1/2: Stunden mit gleichem Thema laufen zusammen (ids = "k1-…,k2-…")
const stunden = (kl, fach) => {
  const einzeln = k => ALLE.filter(s => s.klasse === k && (s.fach || "Deutsch") === fach);
  if (kl !== "12") return einzeln(kl).map(s => Object.assign({ ids: [s.id] }, s));
  const k1 = einzeln("1"), k2 = einzeln("2"), out = [];
  k1.forEach(a => { const b = k2.find(x => x.thema && x.thema === a.thema); if (b) out.push({ id: a.id + "," + b.id, ids: [a.id, b.id], titel: a.titel + " · " + b.titel, heft: a.heft, ziel: a.ziel, ziele: [a.ziel, b.ziel] }); });
  return out;
};
const istGehalten = s => s.ids.every(id => GEH[id]) ? (GEH[s.ids[s.ids.length - 1]]) : "";
const datum = d => { const [y, m, t] = String(d).split("-"); return t ? `${+t}.${+m}.` : ""; };
const naechste = (kl, fach) => stunden(kl, fach).find(s => !istGehalten(s));
const url = (s, ph) => "lernangebot-stunde.php?std=" + encodeURIComponent(s.id) + (ph ? "&phase=" + ph : "");

function zeigeRegal(){
  location.hash = "";
  const next = HEFTE.map(h => ({ h, s: naechste(klasse, h.fach) })).filter(x => x.s);
  app.innerHTML = `
    <div class="klassen">${[["12", "Kl. 1/2 gemischt"], ["1", "nur Kl. 1"], ["2", "nur Kl. 2"]].map(([k, t]) => `<button data-k="${k}" class="${k === klasse ? "an" : ""}">${t}</button>`).join("")}</div>
    ${next.length ? `<p class="titel">Als Nächstes dran</p><div class="naechstes">${next.map(x => `<div class="zeile" style="--farbe:var(--${x.h.key})"><div class="t">${x.h.emoji} ${esc(x.s.titel)}<small>${x.h.titel}</small></div><a class="knopf voll" href="${url(x.s)}"><i class="fa-solid fa-play"></i> Starten</a></div>`).join("")}</div>` : ""}
    <p class="titel">Fächer</p>
    <div class="hefte">${HEFTE.map(h => { const st = stunden(klasse, h.fach), g = st.filter(s => istGehalten(s)).length;
      return `<button class="heft ${h.key}" data-h="${h.key}"><span class="ico">${h.emoji}</span><b>${h.titel}</b><small>${klasse === "12" ? "Klasse 1/2" : "Klasse " + klasse} · ${h.buch}</small>
        <div class="stand">${st.length ? `${g} von ${st.length} Themen gehalten<div class="balken"><i style="width:${Math.round(g / st.length * 100)}%"></i></div>` : "Themen kommen bald"}</div></button>`; }).join("")}</div>`;
  app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { klasse = b.dataset.k; merke("lt-la2-klasse", klasse); zeigeRegal(); });
  app.querySelectorAll("[data-h]").forEach(b => b.onclick = () => { location.hash = "heft/" + klasse + "/" + b.dataset.h; });
}

function zeigeHeft(kl, key){
  const h = HEFTE.find(x => x.key === key) || HEFTE[0];
  const st = stunden(kl, h.fach), next = naechste(kl, h.fach);
  app.innerHTML = `
    <div class="blatt ${h.key}">
      <div class="kopfzeile"><h2>${h.emoji} ${h.titel} · ${kl === "12" ? "Klasse 1/2" : "Klasse " + kl}</h2><button class="knopf" id="zu"><i class="fa-solid fa-arrow-left"></i> Alle Fächer</button></div>
      ${st.length ? st.map((s, i) => { const g = istGehalten(s);
        return `<div class="kapitel${g ? " erledigt" : ""}"><div class="nr">${g ? "✓" : i + 1}</div>
          <div class="tt">${esc(s.titel)}${g ? `<span class="marke ok">gehalten ${datum(g)}</span>` : s === next ? `<span class="marke next">als Nächstes</span>` : ""}</div>
          <div class="info">${s.ziele ? s.ziele.map((z, k) => `<span class="kl">Kl. ${k + 1}</span> ${esc(z)}`).join("<br>") : esc(s.ziel)}</div>
          <div class="tun"><a class="knopf voll" href="${url(s)}"><i class="fa-solid fa-play"></i> Stunde starten</a><a class="knopf" href="${url(s, "blatt")}"><i class="fa-solid fa-file-lines"></i> Arbeitsblätter ⭐ / ⭐⭐</a>
            <button class="knopf ${g ? "ok" : ""}" data-geh="${esc(s.ids.join(","))}">${g ? "✓ gehalten" : "☐ als gehalten markieren"}</button></div></div>`; }).join("")
      : `<div class="leer">Für dieses Fach gibt es noch keine Themen.</div>`}
    </div>`;
  document.getElementById("zu").onclick = () => { location.hash = ""; };
  app.querySelectorAll("[data-geh]").forEach(b => b.onclick = async () => {
    const ids = b.dataset.geh.split(","), an = !ids.every(id => GEH[id]);
    ids.forEach(id => { if (an) GEH[id] = new Date().toISOString().slice(0, 10); else delete GEH[id]; });
    zeigeHeft(kl, key);
    try { let j; for (const id of ids) { const r = await fetch("lernangebot2.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ std: id, gehalten: an }) }); j = await r.json(); } if (j && j.gehalten) { GEH = Array.isArray(j.gehalten) ? {} : j.gehalten; zeigeHeft(kl, key); } } catch (e) {}
  });
}
function route(){
  const m = location.hash.match(/^#heft\/(\d+)\/(\w+)/);
  if (m) { klasse = m[1]; zeigeHeft(m[1], m[2]); } else zeigeRegal();
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
})();
</script>
</body>
</html>
