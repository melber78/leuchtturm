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
:root{ --tisch:#e9e2d4; --papier:#fffef8; --tinte:#2b2a33; --leise:#6f6a60; --rand:#e06c5f; --linie:#d3dde6;
  --deutsch:#c8473b; --mathe:#2f6ea8; --lernen:#e0a72a; --schrift:"Playwrite DE Grund","Andika",cursive; }
*{ box-sizing:border-box; }
body{ margin:0; font-family:"Nunito",system-ui,sans-serif; color:var(--tinte); background:var(--tisch);
  background-image:radial-gradient(rgba(120,100,70,.06) 1px, transparent 1px); background-size:6px 6px; min-height:100vh; }
a{ color:inherit; }
.leiste{ display:flex; align-items:center; gap:12px; padding:14px 18px; padding-top:max(14px, env(safe-area-inset-top)); }
.leiste .zurueck{ text-decoration:none; font-weight:800; color:var(--leise); white-space:nowrap; }
.leiste h1{ margin:0; font-family:var(--schrift); font-weight:400; font-size:clamp(1.5rem,4vw,2.3rem); flex:1; }
.leiste .verw{ font-size:.85rem; font-weight:800; color:var(--leise); text-decoration:none; border:2px dashed #c9bfae; border-radius:10px; padding:6px 10px; white-space:nowrap; }
main{ max-width:1100px; margin:0 auto; padding:0 16px 60px; }

/* Klassen-Wahl als Register am Ordner */
.klassen{ display:flex; gap:6px; padding-left:8px; }
.klassen{ overflow-x:auto; scrollbar-width:none; }
.klassen button{ flex:none; font:900 1.05rem "Nunito",system-ui,sans-serif,system-ui,sans-serif; border:0; cursor:pointer; padding:10px 22px 12px; border-radius:14px 14px 0 0; background:#d8cfbd; color:#6f6a60; }
.klassen button.an{ background:#f7f1e3; color:var(--tinte); box-shadow:0 -3px 0 #b9ab90 inset; }
.regal{ background:#f7f1e3; border-radius:0 18px 18px 18px; padding:clamp(16px,3vw,28px); box-shadow:0 10px 30px rgba(80,60,20,.12); }

/* Als Nächstes */
.naechstes{ display:flex; gap:14px; align-items:center; flex-wrap:wrap; background:var(--papier); border-radius:14px; padding:14px 16px; margin-bottom:20px;
  background-image:repeating-linear-gradient(var(--papier) 0 31px, var(--linie) 31px 32px); border-left:6px solid var(--rand); }
.naechstes .lbl{ font:900 .8rem "Nunito",system-ui,sans-serif,system-ui,sans-serif; letter-spacing:.08em; color:var(--rand); text-transform:uppercase; }
.naechstes .t{ font-family:var(--schrift); font-size:1.35rem; flex:1 1 240px; line-height:1.5; }

/* Hefte */
.hefte{ display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:clamp(14px,2.5vw,26px); }
.heft{ position:relative; border:0; text-align:left; cursor:pointer; border-radius:6px 16px 16px 6px; min-height:250px; padding:22px 20px 18px 34px; color:#fff;
  background:var(--farbe); box-shadow:inset 12px 0 0 rgba(0,0,0,.16), 0 3px 0 rgba(0,0,0,.18), 0 16px 28px rgba(60,40,10,.18); display:flex; flex-direction:column; gap:10px; font:inherit; transition:transform .15s; }
.heft:hover{ transform:translateY(-4px) rotate(-.6deg); }
.heft.deutsch{ --farbe:var(--deutsch); } .heft.mathe{ --farbe:var(--mathe); } .heft.lernen{ --farbe:var(--lernen); color:#3b2c05; }
.heft .etikett{ background:var(--papier); color:var(--tinte); border-radius:8px; padding:12px 14px; box-shadow:0 2px 0 rgba(0,0,0,.12); }
.heft .etikett b{ display:block; font-family:var(--schrift); font-weight:400; font-size:1.7rem; line-height:1.3; }
.heft .etikett small{ color:var(--leise); font-weight:800; }
.heft .stand{ margin-top:auto; font-weight:800; font-size:.95rem; }
.balken{ height:10px; background:rgba(255,255,255,.35); border-radius:99px; overflow:hidden; margin-top:6px; }
.balken i{ display:block; height:100%; background:#fff; border-radius:99px; }
.heft.lernen .balken{ background:rgba(0,0,0,.15); } .heft.lernen .balken i{ background:#3b2c05; }
.heft .emoji{ position:absolute; right:16px; bottom:14px; font-size:2.4rem; opacity:.9; }

/* Aufgeschlagenes Heft */
.offen{ display:grid; grid-template-columns:minmax(0,1fr); }
.blatt{ position:relative; background-color:var(--papier); border-radius:6px 18px 18px 6px; padding:22px 22px 26px 78px; min-height:60vh;
  box-shadow:0 2px 0 #cbbfa8, 0 16px 34px rgba(60,40,10,.16);
  background-image:linear-gradient(90deg, transparent 58px, var(--rand) 58px, var(--rand) 60px, transparent 60px), repeating-linear-gradient(var(--papier) 0 37px, var(--linie) 37px 38px); }
.blatt.mathe{ background-image:linear-gradient(90deg, transparent 58px, var(--rand) 58px, var(--rand) 60px, transparent 60px), linear-gradient(var(--linie) 1px, transparent 1px), linear-gradient(90deg, var(--linie) 1px, transparent 1px);
  background-size:100% 100%, 19px 19px, 19px 19px; }
.blatt::before{ content:""; position:absolute; left:16px; top:18px; bottom:18px; width:16px; background:radial-gradient(circle, #e9e2d4 5px, #b9ab90 6px, transparent 7px) 0 0/16px 46px repeat-y; }
.blatt .kopfzeile{ display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:10px; }
.blatt .kopfzeile h2{ margin:0; font-family:var(--schrift); font-weight:400; font-size:clamp(1.6rem,4vw,2.4rem); color:var(--farbe); flex:1; }
.blatt.deutsch{ --farbe:var(--deutsch); } .blatt.mathe{ --farbe:var(--mathe); } .blatt.lernen{ --farbe:#a87507; }
.knopf{ font:800 .95rem "Nunito",system-ui,sans-serif,system-ui,sans-serif; border:0; border-radius:12px; padding:10px 14px; cursor:pointer; background:#efe8d8; color:var(--tinte); text-decoration:none; display:inline-flex; align-items:center; gap:7px; }
.knopf.voll{ background:var(--farbe, var(--deutsch)); color:#fff; box-shadow:0 3px 0 rgba(0,0,0,.2); }
.knopf.ok{ background:#e3f1df; color:#2d6a33; }
.kapitel{ display:grid; grid-template-columns:auto 1fr; gap:4px 14px; padding:14px 0 16px; border-bottom:2px dashed #e3dccb; }
.kapitel:last-child{ border-bottom:0; }
.kapitel .nr{ grid-row:span 3; width:46px; height:46px; border-radius:50%; border:3px solid var(--farbe); color:var(--farbe); font:900 1.25rem "Nunito",system-ui,sans-serif,system-ui,sans-serif; display:flex; align-items:center; justify-content:center; background:var(--papier); }
.kapitel.erledigt .nr{ background:var(--farbe); color:#fff; }
.kapitel .tt{ font-family:var(--schrift); font-size:clamp(1.25rem,3vw,1.7rem); line-height:1.4; }
.kapitel .info{ color:var(--leise); font-weight:700; font-size:.95rem; }
.kapitel .tun{ display:flex; gap:8px; flex-wrap:wrap; margin-top:6px; }
.marke{ display:inline-block; font:900 .75rem "Nunito",system-ui,sans-serif,system-ui,sans-serif; letter-spacing:.04em; padding:3px 9px; border-radius:99px; margin-left:6px; vertical-align:middle; }
.marke.next{ background:#fff0c9; color:#7a5300; } .marke.ok{ background:#e3f1df; color:#2d6a33; }
.leer{ font-family:var(--schrift); font-size:1.4rem; color:var(--leise); padding:26px 0; line-height:1.6; }
@media (max-width:600px){
  .blatt{ padding-left:44px; background-image:linear-gradient(90deg, transparent 32px, var(--rand) 32px, var(--rand) 34px, transparent 34px), repeating-linear-gradient(var(--papier) 0 37px, var(--linie) 37px 38px); }
  .blatt.mathe{ background-image:linear-gradient(90deg, transparent 32px, var(--rand) 32px, var(--rand) 34px, transparent 34px), linear-gradient(var(--linie) 1px, transparent 1px), linear-gradient(90deg, var(--linie) 1px, transparent 1px); }
  .blatt::before{ left:6px; width:14px; }
  .kapitel .nr{ width:38px; height:38px; font-size:1.05rem; }
  .leiste .verw span{ display:none; }
}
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
  k1.forEach(a => { const b = k2.find(x => x.thema && x.thema === a.thema); if (b) out.push({ id: a.id + "," + b.id, ids: [a.id, b.id], titel: a.titel + " · " + b.titel, heft: "Kl. 1: " + a.heft + " · Kl. 2: " + b.heft, ziel: "Kl. 1: " + a.ziel + " · Kl. 2: " + b.ziel }); });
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
    <div class="klassen">${[["12", "Klasse 1/2 gemischt"], ["1", "nur Klasse 1"], ["2", "nur Klasse 2"]].map(([k, t]) => `<button data-k="${k}" class="${k === klasse ? "an" : ""}">${t}</button>`).join("")}</div>
    <div class="regal">
      ${next.length ? `<div class="naechstes"><div style="flex:1 1 100%"><span class="lbl">Als Nächstes dran</span></div>${next.map(x => `<div class="t">${x.h.emoji} ${esc(x.s.titel)}</div><a class="knopf voll" style="--farbe:var(--${x.h.key})" href="${url(x.s)}"><i class="fa-solid fa-play"></i> Starten</a>`).join("")}</div>` : ""}
      <div class="hefte">${HEFTE.map(h => { const st = stunden(klasse, h.fach), g = st.filter(s => istGehalten(s)).length;
        return `<button class="heft ${h.key}" data-h="${h.key}"><div class="etikett"><b>${h.titel}</b><small>${klasse === "12" ? "Klasse 1/2" : "Klasse " + klasse} · ${h.buch}</small></div>
          <div class="stand">${st.length ? `${g} von ${st.length} Stunden gehalten<div class="balken"><i style="width:${st.length ? Math.round(g / st.length * 100) : 0}%"></i></div>` : "Stunden kommen bald"}</div><span class="emoji">${h.emoji}</span></button>`; }).join("")}</div>
    </div>`;
  app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { klasse = b.dataset.k; merke("lt-la2-klasse", klasse); zeigeRegal(); });
  app.querySelectorAll("[data-h]").forEach(b => b.onclick = () => { location.hash = "heft/" + klasse + "/" + b.dataset.h; });
}

function zeigeHeft(kl, key){
  const h = HEFTE.find(x => x.key === key) || HEFTE[0];
  const st = stunden(kl, h.fach), next = naechste(kl, h.fach);
  app.innerHTML = `
    <div class="offen"><div class="blatt ${h.key}">
      <div class="kopfzeile"><h2>${h.emoji} ${h.titel} · ${kl === "12" ? "Klasse 1/2" : "Klasse " + kl}</h2><button class="knopf" id="zu"><i class="fa-solid fa-arrow-left"></i> Alle Hefte</button></div>
      ${st.length ? st.map((s, i) => { const g = istGehalten(s);
        return `<div class="kapitel${g ? " erledigt" : ""}"><div class="nr">${g ? "✓" : i + 1}</div>
          <div class="tt">${esc(s.titel)}${g ? `<span class="marke ok">gehalten ${datum(g)}</span>` : s === next ? `<span class="marke next">als Nächstes</span>` : ""}</div>
          <div class="info">${esc(s.heft)} · ${esc(s.ziel)}</div>
          <div class="tun"><a class="knopf voll" href="${url(s)}"><i class="fa-solid fa-play"></i> Stunde starten</a><a class="knopf" href="${url(s, "blatt")}"><i class="fa-solid fa-file-lines"></i> Arbeitsblätter ⭐ / ⭐⭐</a>
            <button class="knopf ${g ? "ok" : ""}" data-geh="${esc(s.ids.join(","))}">${g ? "✓ gehalten" : "☐ als gehalten markieren"}</button></div></div>`; }).join("")
      : `<div class="leer">Für dieses Heft gibt es noch keine Stunden.<br>Sie kommen als Nächstes dazu.</div>`}
    </div></div>`;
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
