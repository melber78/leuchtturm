<?php $LT_GAST_BEREICH = "stundenplan"; require __DIR__ . "/gast-zugang.php"; ?>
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
<title>Stundenplan · Leuchtturm</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
<style>
:root{--nacht:#2f4a1f;--meer:#557428;--gold:#d9a23f;--schaum:#f7f4ec;--text:#1f2d36;--grau:#7c8a85;--linie:#e3e8ea;--schatten:0 6px 24px rgba(47,74,31,.1)}
*{box-sizing:border-box}body{margin:0;background:var(--schaum);color:var(--text);font-family:"Nunito",sans-serif}
.sp-wrap{width:min(1200px,96%);margin:24px auto 60px}
.sp-header{background:linear-gradient(135deg,var(--nacht),var(--meer));border-radius:24px;color:white;padding:22px 28px;box-shadow:var(--schatten);margin-bottom:16px}
.sp-header h1{font-size:28px;font-weight:900;margin:0}.sp-header p{font-size:14px;opacity:.9;font-weight:700;margin:4px 0 0}
.sp-hinweis{background:#f3f7ec;border:2px solid #dbe6cc;border-radius:16px;padding:11px 16px;font-size:13px;font-weight:700;color:var(--nacht);margin-bottom:16px;display:flex;gap:10px;align-items:flex-start}
.sp-toolbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px}
.sp-titel-feld{flex:1;min-width:220px;border:2px solid var(--linie);border-radius:14px;padding:11px 16px;font:900 19px "Nunito",sans-serif;color:var(--text);background:white}
.sp-btn{border:0;border-radius:999px;padding:10px 17px;font:800 13px "Nunito",sans-serif;cursor:pointer;transition:.15s;color:white;display:inline-flex;gap:7px;align-items:center}
.sp-btn:hover{transform:translateY(-1px)}.sp-btn.nacht{background:var(--nacht)}.sp-btn.meer{background:var(--meer)}.sp-btn.gold{background:var(--gold);color:var(--nacht)}.sp-btn.hell{background:white;color:var(--nacht);box-shadow:0 3px 10px rgba(47,74,31,.08)}
.sp-panel,.sp-card{background:white;border-radius:20px;box-shadow:var(--schatten);padding:17px 19px;margin-bottom:16px}
.sp-panel h3{font-size:13px;text-transform:uppercase;letter-spacing:.4px;color:var(--grau);margin:0 0 10px;font-weight:900}
.sp-namen-eingabe{display:flex;gap:8px;margin-bottom:11px}.sp-namen-eingabe input{flex:1;min-width:0;border:2px solid var(--linie);border-radius:12px;padding:9px 13px;font:700 14px "Nunito",sans-serif}
.sp-chips{display:flex;gap:8px;flex-wrap:wrap}.sp-chip{display:inline-flex;align-items:center;gap:8px;background:#f3f7ec;color:var(--meer);border:2px solid #dbe6cc;border-radius:999px;padding:6px 11px;font-weight:900;font-size:13px;cursor:pointer}
.sp-chip.aktiv{background:var(--nacht);border-color:var(--nacht);color:white}.sp-chip button{border:0;background:transparent;color:inherit;padding:0 1px;cursor:pointer;font-size:14px}
.sp-hilfe{font-size:12px;color:var(--grau);font-weight:700;margin:9px 0 0}
.sp-card{overflow-x:auto}.sp-card h2{font-weight:900;font-size:23px;margin:0 0 14px;text-align:center;color:var(--nacht)}
table.sp-tabelle{width:100%;border-collapse:collapse;table-layout:fixed;min-width:760px}
.sp-tabelle th{background:#eef3f6;font-size:12px;text-transform:uppercase;letter-spacing:.3px;color:var(--nacht);padding:10px 5px;text-align:center;font-weight:900;border:1px solid var(--linie)}
.sp-tabelle th:first-child{width:10%}.sp-tabelle td{border:1px solid var(--linie);padding:7px;vertical-align:top}
.sp-std{text-align:center;font-weight:900;color:var(--nacht);background:#fafbfa;padding:8px 4px!important}.sp-std .nr{font-size:16px}
.sp-std input{display:block;width:100%;margin-top:5px;border:1px solid transparent;border-radius:6px;background:transparent;text-align:center;font:700 11px "Nunito",sans-serif;color:var(--grau);padding:4px 1px}
.sp-std input:focus{outline:2px solid var(--meer)}
.sp-std .weg{cursor:pointer;opacity:.35;margin-left:5px;font-size:12px}.sp-std .weg:hover{opacity:1;color:#c0392b}
.sp-slot{min-height:75px;cursor:pointer}.sp-slot.ausgewaehlt{background:#f5f8ef;outline:2px dashed var(--meer);outline-offset:-3px}
.sp-slot-hilfe{font-size:11px;color:#a0a8a5;font-weight:700;text-align:center;padding:8px 2px}
.sp-kind{display:flex;align-items:center;justify-content:space-between;gap:5px;padding:5px 6px;margin:3px 0;border-radius:9px;background:#f3f7ec;font-size:12px;font-weight:900}
.sp-kind .kuerzel{color:var(--nacht);overflow-wrap:anywhere}
.sp-status{border:0;border-radius:999px;padding:4px 7px;font:900 10px "Nunito",sans-serif;cursor:pointer;white-space:nowrap}
.sp-status.geplant{background:#dff1df;color:#246b35}.sp-status.offen{background:#fce8e6;color:#a33b32}
.sp-entfernen{border:0;background:transparent;color:#9aa39f;cursor:pointer;padding:2px 3px;font-size:11px}
.sp-fusszeile{margin-top:12px;font-size:12px;color:#a0a8a5;font-weight:700;text-align:center}
.sp-back{text-align:center;margin-top:22px}.sp-back a{display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:var(--nacht);font-weight:800;font-size:14px}
@media(max-width:700px){.sp-header{padding:18px}.sp-header h1{font-size:23px}.sp-panel,.sp-card{padding:13px}.sp-toolbar .sp-btn{flex:1;justify-content:center}}
@media print{@page{size:A4 landscape;margin:10mm}.sp-header,.sp-hinweis,.sp-toolbar,.sp-panel,.sp-back,.sp-fusszeile,.weg,.sp-entfernen{display:none!important}body{background:white}.sp-wrap{width:100%;margin:0}.sp-card{box-shadow:none;padding:0;overflow:visible}.sp-tabelle{min-width:0!important}.sp-tabelle th{print-color-adjust:exact;-webkit-print-color-adjust:exact}.sp-status{border:0!important}}
</style>
<style id="lt-druckschutz">html{-webkit-text-size-adjust:100%;-moz-text-size-adjust:100%;text-size-adjust:100%}</style>
<link rel="stylesheet" href="marke/mewe.css">
<script src="marke/stimme.js"></script>
</head>
<body>
<div class="sp-wrap">
  <div class="sp-header"><h1><i class="fa-solid fa-table-cells"></i> Stundenplan</h1><p>Feste Kinderkürzel · wöchentliche Planung · Status direkt ändern</p></div>
  <div class="sp-hinweis"><i class="fa-solid fa-lock"></i><span>Deine Kürzel und Planungsstände werden nur lokal in diesem Browser gespeichert – nicht auf dem Leuchtturm-Server. Verwende deshalb Kürzel statt vollständiger Namen. Auf einem anderen Gerät sind die Einträge nicht automatisch verfügbar.</span></div>
  <div class="sp-toolbar">
    <input type="text" id="titelFeld" class="sp-titel-feld" value="LRS-Kinder" placeholder="Bezeichnung des Stundenplans">
    <button class="sp-btn nacht" onclick="window.print()"><i class="fa-solid fa-print"></i> Drucken / PDF</button>
    <button class="sp-btn meer" onclick="zeileHinzufuegen()"><i class="fa-solid fa-plus"></i> Stunde hinzufügen</button>
    <button class="sp-btn hell" onclick="allesLeeren()"><i class="fa-solid fa-rotate-left"></i> Zurücksetzen</button>
  </div>
  <section class="sp-panel">
    <h3><i class="fa-solid fa-user-group"></i> Feste Kinderkürzel</h3>
    <div class="sp-namen-eingabe"><input type="text" id="neuerName" maxlength="24" placeholder="Kürzel eingeben (z. B. AB)"><button class="sp-btn meer" onclick="nameHinzufuegen()"><i class="fa-solid fa-plus"></i> Kürzel anlegen</button></div>
    <div class="sp-chips" id="chipListe"></div>
    <p class="sp-hilfe">Kürzel auswählen und anschließend auf das gewünschte Stundenfeld klicken. Ein Kürzel wird dort fest zugeordnet. Mit dem Statusknopf wechselst du zwischen „Geplant“ und „Nicht geplant“.</p>
  </section>
  <div class="sp-card">
    <h2 id="titelAnzeige">LRS-Kinder</h2>
    <table class="sp-tabelle"><thead><tr><th>Std.</th><th>Montag</th><th>Dienstag</th><th>Mittwoch</th><th>Donnerstag</th><th>Freitag</th></tr></thead><tbody id="planKoerper"></tbody></table>
    <div class="sp-fusszeile">Leuchtturm · Stundenplan</div>
  </div>
  <div class="sp-back"><a href="index.php"><i class="fa-solid fa-arrow-left"></i> Zurück zum Leuchtturm</a></div>
</div>
<script>
const STORAGE_KEY = "leuchtturm_stundenplan_v2";
const planKoerper = document.getElementById("planKoerper");
const titelFeld = document.getElementById("titelFeld");
const titelAnzeige = document.getElementById("titelAnzeige");
const chipListe = document.getElementById("chipListe");
const neuerName = document.getElementById("neuerName");
let ausgewaehltesKind = null;
let daten = ladeDaten();

function neueDaten(){return {title:"LRS-Kinder",children:[],rows:Array.from({length:6},()=>({time:"",days:[[],[],[],[],[]]}))};}
function ladeDaten(){
  try{
    const gespeichert=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(gespeichert && Array.isArray(gespeichert.children) && Array.isArray(gespeichert.rows)){
      gespeichert.rows.forEach(r=>{if(!Array.isArray(r.days))r.days=[[],[],[],[],[]];while(r.days.length<5)r.days.push([]);});
      return gespeichert;
    }
  }catch(e){console.warn("Stundenplan konnte nicht geladen werden",e);}
  return neueDaten();
}
function speichern(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(daten));}
  catch(e){alert("Der Browser konnte nicht speichern. Möglicherweise ist der lokale Speicher voll oder deaktiviert.");}
}
function idNeu(){return "k"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function nameHinzufuegen(){
  const code=neuerName.value.trim().replace(/\s+/g," ").toUpperCase();
  if(!code)return;
  if(daten.children.some(k=>k.code.toLowerCase()===code.toLowerCase())){alert("Dieses Kürzel gibt es bereits.");return;}
  daten.children.push({id:idNeu(),code});neuerName.value="";ausgewaehltesKind=daten.children[daten.children.length-1].id;speichern();render();
  neuerName.focus();
}
neuerName.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();nameHinzufuegen();}});
titelFeld.addEventListener("input",()=>{daten.title=titelFeld.value;titelAnzeige.textContent=daten.title||"Stundenplan";speichern();});
function kindEntfernen(id){
  const kind=daten.children.find(k=>k.id===id);if(!kind)return;
  if(!confirm("Kürzel "+kind.code+" aus der Liste und allen Stunden entfernen?"))return;
  daten.children=daten.children.filter(k=>k.id!==id);
  daten.rows.forEach(r=>r.days.forEach((slot,i)=>r.days[i]=slot.filter(e=>e.id!==id)));
  if(ausgewaehltesKind===id)ausgewaehltesKind=null;speichern();render();
}
function statusWechseln(ri,di,id){
  const eintrag=daten.rows[ri].days[di].find(e=>e.id===id);if(!eintrag)return;
  eintrag.status=eintrag.status==="geplant"?"offen":"geplant";speichern();render();
}
function ausStundeEntfernen(ri,di,id){
  daten.rows[ri].days[di]=daten.rows[ri].days[di].filter(e=>e.id!==id);speichern();render();
}
function zuordnen(ri,di){
  if(!ausgewaehltesKind){alert("Bitte zuerst oben ein Kinderkürzel auswählen.");return;}
  const slot=daten.rows[ri].days[di];
  if(slot.some(e=>e.id===ausgewaehltesKind)){ausgewaehltesKind=null;render();return;}
  slot.push({id:ausgewaehltesKind,status:"offen"});speichern();render();
}
function element(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
function renderChips(){
  chipListe.replaceChildren();
  daten.children.forEach(kind=>{
    const chip=element("div","sp-chip"+(ausgewaehltesKind===kind.id?" aktiv":""));
    const label=element("span","",kind.code);label.addEventListener("click",()=>{ausgewaehltesKind=ausgewaehltesKind===kind.id?null:kind.id;render();});
    const del=element("button","","×");del.type="button";del.title="Kürzel und Zuordnungen löschen";del.addEventListener("click",e=>{e.stopPropagation();kindEntfernen(kind.id);});
    chip.append(label,del);chip.addEventListener("click",()=>{ausgewaehltesKind=ausgewaehltesKind===kind.id?null:kind.id;render();});chipListe.append(chip);
  });
}
function render(){
  titelFeld.value=daten.title||"";titelAnzeige.textContent=daten.title||"Stundenplan";renderChips();planKoerper.replaceChildren();
  daten.rows.forEach((row,ri)=>{
    const tr=document.createElement("tr"),std=element("td","sp-std");
    const nr=element("span","nr",String(ri+1));const weg=element("i","fa-solid fa-xmark weg");weg.title="Stunde löschen";weg.addEventListener("click",()=>{if(confirm("Diese Stundenzeile löschen?")){daten.rows.splice(ri,1);speichern();render();}});
    const time=element("input");time.type="text";time.placeholder="Uhrzeit";time.value=row.time||"";time.setAttribute("aria-label","Uhrzeit Stunde "+(ri+1));time.addEventListener("input",()=>{row.time=time.value;speichern();});
    std.append(nr,weg,time);tr.append(std);
    for(let di=0;di<5;di++){
      const td=element("td","sp-slot");if(ausgewaehltesKind)td.classList.add("ausgewaehlt");
      td.title=ausgewaehltesKind?"Ausgewähltes Kürzel dieser Stunde zuordnen":"Kürzel auswählen und hier klicken";
      td.addEventListener("click",()=>zuordnen(ri,di));
      const slot=row.days[di]||[];
      if(!slot.length)td.append(element("div","sp-slot-hilfe",ausgewaehltesKind?"＋ Kürzel hier ablegen":"—"));
      slot.forEach(entry=>{
        const kind=daten.children.find(k=>k.id===entry.id);if(!kind)return;
        const line=element("div","sp-kind");
        const code=element("span","kuerzel",kind.code);
        const status=element("button","sp-status "+(entry.status==="geplant"?"geplant":"offen"),entry.status==="geplant"?"Geplant":"Nicht geplant");
        status.type="button";status.addEventListener("click",e=>{e.stopPropagation();statusWechseln(ri,di,entry.id);});
        const del=element("button","sp-entfernen","×");del.type="button";del.title="Aus dieser Stunde entfernen";del.addEventListener("click",e=>{e.stopPropagation();ausStundeEntfernen(ri,di,entry.id);});
        line.append(code,status,del);td.append(line);
      });
      tr.append(td);
    }
    planKoerper.append(tr);
  });
}
function zeileHinzufuegen(){daten.rows.push({time:"",days:[[],[],[],[],[]]});speichern();render();}
function allesLeeren(){
  if(!confirm("Den Stundenplan wirklich vollständig zurücksetzen? Kinderkürzel, Zuordnungen und Uhrzeiten werden gelöscht."))return;
  daten=neueDaten();ausgewaehltesKind=null;speichern();render();
}
render();
</script>
</body>
</html>
