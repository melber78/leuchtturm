<?php
/* Klassen-Galerie: alle veröffentlichten Seiten einer Galerie – für die Tafel und für die Schüler (nur mit Galerie-Code). */
require __DIR__ . "/galerie-lib.php";
$code = cg_code($_GET["c"] ?? "");
$liste = cg_lesen();
$i = $code !== "" ? cg_findeCode($liste, $code) : -1;
$g = $i >= 0 ? $liste[$i] : null;
?><!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= $g ? htmlspecialchars($g["name"]) . " · Galerie" : "Klassen-Galerie" ?></title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#12301f;--card:#1a3f2a;--ink:#f1f6f0;--soft:#b6d0c0;--gold:#f0b840;--line:rgba(255,255,255,.14)}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.5 "Atkinson Hyperlegible",system-ui,sans-serif;overflow-x:clip}
button,input{font:inherit}
button{cursor:pointer;min-height:44px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink);padding:6px 14px}
button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
.kopf{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:14px max(3vw,14px);border-bottom:1px solid var(--line)}
.kopf h1{font-size:clamp(24px,3.4vw,38px);line-height:1.1;margin:0 auto 0 0}
.kopf .code{background:var(--gold);color:#2a1d00;border-radius:10px;padding:4px 12px;font-weight:700;letter-spacing:.08em}
.kopf .zahl{color:var(--soft)}
.kopf .adr{font-family:ui-monospace,Consolas,monospace;color:var(--soft);font-size:15px;overflow-wrap:anywhere}
main{padding:18px max(3vw,14px) 60px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:16px}
.karte{background:var(--card);border:2px solid var(--line);border-radius:16px;overflow:hidden;cursor:pointer;text-align:left;padding:0;display:flex;flex-direction:column}
.karte:hover{border-color:var(--gold)}
.mini{position:relative;aspect-ratio:16/10;background:#fff;overflow:hidden}
.mini iframe{position:absolute;top:0;left:0;width:1280px;height:800px;border:0;transform-origin:0 0;transform:scale(var(--s,.22));pointer-events:none}
.karte b{display:block;padding:10px 14px;font-size:19px}
.leer{color:var(--soft);font-size:20px;text-align:center;padding:60px 10px}
.eingabe{max-width:420px;margin:12vh auto;text-align:center}
.eingabe input{width:100%;font-size:28px;text-align:center;letter-spacing:.15em;text-transform:uppercase;padding:10px;border-radius:12px;border:2px solid var(--line);background:#fff;color:#12301f;margin:12px 0}
.gross{position:fixed;inset:0;background:var(--bg);display:none;flex-direction:column;z-index:10}
.gross.an{display:flex}
.gross .leiste{display:flex;align-items:center;gap:10px;padding:8px 12px}
.gross .leiste b{margin-right:auto;font-size:22px}
.gross iframe{flex:1;border:0;background:#fff;width:100%}
</style>
</head>
<body>
<?php if (!$g): ?>
<div class="eingabe">
  <h1>Klassen-Galerie</h1>
  <?php if ($code !== ""): ?><p>Diesen Galerie-Code gibt es nicht.</p><?php else: ?><p>Gib den Galerie-Code ein, den deine Lehrkraft dir sagt.</p><?php endif; ?>
  <form method="get"><input name="c" maxlength="8" autocomplete="off" aria-label="Galerie-Code" required><button type="submit" style="width:100%;background:var(--gold);color:#2a1d00;border-color:var(--gold);font-weight:700">Galerie öffnen</button></form>
</div>
<?php else: ?>
<header class="kopf">
  <h1><?= htmlspecialchars($g["name"]) ?></h1>
  <span class="zahl" id="zahl"></span>
  <span class="adr"><?= htmlspecialchars(cg_ohneSchema(cg_kurzBasis()) . "/g?" . $g["code"]) ?></span>
  <span class="code" title="Galerie-Code">Code: <?= htmlspecialchars($g["code"]) ?></span>
  <button type="button" id="neu">Neu laden</button>
</header>
<main><div class="grid" id="grid"></div></main>
<div class="gross" id="gross" role="dialog" aria-modal="true" aria-label="Seite groß ansehen">
  <div class="leiste"><button type="button" id="vor" aria-label="Vorherige Seite">‹</button><button type="button" id="nach" aria-label="Nächste Seite">›</button><b id="gName"></b><button type="button" id="zu">Schließen</button></div>
  <iframe id="gFrame" title="Schülerseite" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>
</div>
<script>
{
const CODE=<?= json_encode($g["code"]) ?>;
let seiten=<?= json_encode(array_map(fn($s) => $s + ["g" => $g["id"]], cg_seitenOeffentlich($g)), JSON_UNESCAPED_UNICODE) ?>, akt=-1;
const grid=document.getElementById("grid"), gross=document.getElementById("gross"), gFrame=document.getElementById("gFrame");
const url=s=>"seite.php?s="+s.g+"-"+s.id+"&t="+encodeURIComponent(s.zeit);
const ro=new ResizeObserver(es=>{for(const e of es)e.target.style.setProperty("--s",e.contentRect.width/1280)});
function zeichnen(){
  document.getElementById("zahl").textContent=seiten.length===1?"1 Seite":seiten.length+" Seiten";
  grid.replaceChildren();
  if(!seiten.length){const p=document.createElement("p");p.className="leer";p.textContent="Noch keine Seiten. In der Code-Werkstatt auf „Veröffentlichen“ tippen und den Code "+CODE+" eingeben.";grid.append(p);return}
  seiten.forEach((s,i)=>{
    const k=document.createElement("button");k.type="button";k.className="karte";
    const m=document.createElement("div");m.className="mini";
    const f=document.createElement("iframe");f.loading="lazy";f.tabIndex=-1;f.setAttribute("sandbox","");f.title=s.name;f.src=url(s);
    m.append(f);const b=document.createElement("b");b.textContent=s.name;k.append(m,b);
    k.onclick=()=>zeigen(i);grid.append(k);ro.observe(m);
  });
}
function zeigen(i){if(!seiten.length)return;akt=(i+seiten.length)%seiten.length;const s=seiten[akt];document.getElementById("gName").textContent=s.name;gFrame.src=url(s);gross.classList.add("an");document.getElementById("zu").focus()}
document.getElementById("vor").onclick=()=>zeigen(akt-1);
document.getElementById("nach").onclick=()=>zeigen(akt+1);
document.getElementById("zu").onclick=()=>{gross.classList.remove("an");gFrame.src="about:blank"};
addEventListener("keydown",e=>{if(!gross.classList.contains("an"))return;if(e.key==="Escape")document.getElementById("zu").click();if(e.key==="ArrowRight")zeigen(akt+1);if(e.key==="ArrowLeft")zeigen(akt-1)});
async function laden(){try{const r=await fetch("galerie-api.php?a=liste&code="+encodeURIComponent(CODE),{cache:"no-store"});const d=await r.json();if(d.ok){const alt=JSON.stringify(seiten);seiten=d.seiten;if(JSON.stringify(seiten)!==alt)zeichnen()}}catch(e){}}
document.getElementById("neu").onclick=laden;
setInterval(()=>{if(!gross.classList.contains("an"))laden()},20000);
zeichnen();
}
</script>
<?php endif; ?>
</body>
</html>
