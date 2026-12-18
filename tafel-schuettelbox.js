/* ===============================================================
   Tafelbild: Schüttelbox (Klasse 1–4)
   Mathe  – Plättchen schütteln und Zahlen zerlegen:
            Zerlegen · Deckel drauf (Wie viele sind versteckt?) · Zahlenhaus (alle finden)
   Deutsch – Silben, Buchstaben oder Wörter fallen durcheinander aus der Box
            und werden in die richtige Reihenfolge gebracht.
   Schütteln: Knopf, Box antippen, Box mit dem Finger hin und her ziehen
   oder (Tablet/Handy) das Gerät schütteln.
   =============================================================== */
(function(){
"use strict";

/* ---------- Wörter (Silben mit „-“, nach „|“ ein Rätsel als Tipp) ---------- */
const WOERTER = {
    silben: {
        "1": ["So-fa|Darauf sitzt man im Wohnzimmer.", "Ro-se|Eine Blume mit Dornen.", "Na-se|Damit riecht man.", "Ho-se|Die zieht man über die Beine.",
            "I-gel|Ein Tier mit Stacheln.", "E-sel|Ein Tier mit langen Ohren. Es ruft: I-ah!", "Au-to|Es fährt auf der Straße.", "La-ma|Ein Tier mit langem Hals und dickem Fell.",
            "Ta-fel|Daran schreibt die Lehrerin.", "Ha-se|Er hat lange Ohren und hoppelt.", "Ki-no|Dort schaut man Filme.", "Ra-be|Ein großer schwarzer Vogel.",
            "Lö-we|Der König der Tiere.", "Wol-ke|Sie schwebt am Himmel.", "Son-ne|Sie scheint und macht warm.", "Ga-bel|Damit isst man Nudeln.",
            "Pup-pe|Damit spielt man. Sie hat Haare und Kleider.", "Do-se|Eine kleine Büchse aus Blech.", "Mo-tor|Er treibt das Auto an.", "Ku-gel|Sie ist rund und hängt am Weihnachtsbaum.",
            "Tan-ne|Ein Baum, der im Winter grün bleibt.", "Müt-ze|Sie wärmt im Winter den Kopf.", "Ker-ze|Sie brennt und gibt Licht.", "Re-gen|Wasser, das vom Himmel fällt.",
            "Ei-mer|Damit trägt man Wasser.", "Ap-fel|Er wächst am Baum. Er ist rot oder grün.", "Pin-sel|Damit malt man mit Farbe.", "Zie-ge|Sie gibt Milch und meckert.",
            "Ro-del|Ein kleiner Schlitten.", "Bir-ne|Eine Frucht. Sie sieht aus wie eine Glühbirne.", "Hüt-te|Ein kleines Haus aus Holz im Wald.", "Na-del|Damit näht man."],
        "2": ["Ba-na-ne|Eine gelbe, krumme Frucht.", "To-ma-te|Ein rundes, rotes Gemüse.", "Me-lo-ne|Eine große, runde Frucht. Innen ist sie oft rot.",
            "Ro-bo-ter|Eine Maschine, die sich bewegt wie ein Mensch.", "Ra-ke-te|Damit fliegt man ins Weltall.", "Gi-raf-fe|Das Tier mit dem längsten Hals.",
            "E-le-fant|Ein großes graues Tier mit Rüssel.", "Kro-ko-dil|Ein Tier mit vielen spitzen Zähnen. Es lebt am Fluss.", "Zi-tro-ne|Eine gelbe Frucht. Sie schmeckt sauer.",
            "Ka-rot-te|Ein orangefarbenes Gemüse. Hasen mögen es.", "Ka-me-ra|Damit macht man Fotos.", "Pa-pa-gei|Ein bunter Vogel, der sprechen lernen kann.",
            "Scho-ko-la-de|Sie ist süß und meistens braun.", "Schmet-ter-ling|Er war vorher eine Raupe.", "Hand-schu-he|Sie wärmen im Winter die Finger.",
            "Ka-nin-chen|Ein kleines Tier mit langen Ohren. Es wohnt im Stall.", "Ge-schen-ke|Die bekommt man zum Geburtstag.", "Tan-nen-baum|Ihn schmückt man zu Weihnachten.",
            "Lö-wen-zahn|Eine gelbe Blume. Später wird sie zur Pusteblume.", "Sa-la-mi|Eine Wurst. Man legt sie gern auf die Pizza.", "Rie-sen-rad|Ein großes Rad auf dem Jahrmarkt. Man fährt hoch in die Luft.",
            "Re-gen-schirm|Er schützt dich, wenn es regnet.", "Erd-bee-re|Eine rote Frucht mit kleinen Kernen außen.", "Was-ser-ball|Mit ihm spielt man im Schwimmbad.",
            "Te-le-fon|Damit ruft man jemanden an.", "Schnee-flo-cke|Sie fällt im Winter leise vom Himmel.", "Ma-trat-ze|Darauf schläft man im Bett.", "Ku-chen-teig|Daraus backt man einen Kuchen."],
        "34": ["Ta-schen-lam-pe|Mit ihr hat man im Dunkeln Licht.", "Klas-sen-zim-mer|Hier lernt die ganze Klasse.", "Re-gen-bo-gen|Er ist bunt und steht nach dem Regen am Himmel.",
            "Bus-hal-te-stel-le|Hier wartet man auf den Bus.", "Feu-er-wehr-au-to|Es fährt mit Blaulicht zum Brand.", "Son-nen-blu-me|Eine große gelbe Blume. Sie dreht sich zur Sonne.",
            "Zahn-bürs-te|Damit putzt man morgens und abends.", "Schul-ran-zen|Darin trägst du deine Bücher zur Schule.", "Fe-der-map-pe|Darin sind Stifte, Radiergummi und Spitzer.",
            "Hub-schrau-ber|Er fliegt mit einem großen Propeller oben drauf.", "Was-ser-rut-sche|Im Schwimmbad saust man auf ihr ins Becken.", "Pi-ra-ten-schiff|Darauf segeln Seeräuber über das Meer.",
            "Gum-mi-stie-fel|Mit ihnen springt man in Pfützen.", "Ku-schel-tier|Es liegt weich im Bett und ist zum Knuddeln.", "Ad-vents-ka-len-der|Er hat 24 Türchen.",
            "Kar-tof-fel-sa-lat|Ein Salat aus Kartoffeln, gern mit Würstchen.", "Weih-nachts-baum|Er wird mit Kugeln und Lichtern geschmückt.",
            "Eich-hörn-chen|Ein rotbraunes Tier mit buschigem Schwanz. Es sammelt Nüsse.", "Fahr-rad-helm|Er schützt beim Radfahren den Kopf.",
            "Spiel-zeug-kis-te|Darin wird das Spielzeug aufgeräumt.", "Ma-ri-en-kä-fer|Ein kleiner roter Käfer mit schwarzen Punkten.", "Bi-bli-o-thek|Dort leiht man Bücher aus.",
            "Le-se-zei-chen|Es zeigt, bis wohin man im Buch gelesen hat.", "Ge-burts-tags-tor-te|Darauf stehen Kerzen, die man auspustet.", "Schnee-ball-schlacht|Dabei werfen Kinder im Winter mit Schnee.",
            "Wasch-ma-schi-ne|Sie macht die schmutzige Wäsche sauber.", "Ach-ter-bahn|Damit saust man auf dem Jahrmarkt rauf und runter.", "Ü-ber-ra-schung|Damit hat niemand gerechnet!"]
    },
    buchstaben: {
        "1": ["Oma|Die Mama von Mama oder Papa.", "Opa|Der Papa von Mama oder Papa.", "Hut|Den trägt man auf dem Kopf.", "Bus|Mit ihm fahren viele Leute zusammen.",
            "Zug|Er fährt auf Schienen.", "Sofa|Darauf sitzt man im Wohnzimmer.", "Rose|Eine Blume mit Dornen.", "Nase|Damit riecht man.", "Hose|Die zieht man über die Beine.",
            "Igel|Ein Tier mit Stacheln.", "Auto|Es fährt auf der Straße.", "Mond|Er leuchtet in der Nacht.", "Haus|Darin wohnt man.", "Ball|Mit ihm spielt man Fußball.",
            "Baum|Er hat Äste und Blätter.", "Hund|Er bellt.", "Hase|Er hat lange Ohren und hoppelt.", "Kino|Dort schaut man Filme.", "Löwe|Der König der Tiere.",
            "Dose|Eine kleine Büchse aus Blech.", "Mund|Damit isst und spricht man.", "Fuß|Daran ziehst du einen Schuh an.", "Uhr|Sie zeigt die Zeit.",
            "Eule|Ein Vogel, der nachts wach ist.", "Ente|Sie schwimmt auf dem Teich und quakt.", "Kuh|Sie gibt Milch und macht Muh.", "Maus|Ein kleines graues Tier. Die Katze jagt es."],
        "2": ["Blume|Sie wächst im Garten und duftet.", "Apfel|Er wächst am Baum. Er ist rot oder grün.", "Katze|Sie miaut und schnurrt.", "Fisch|Er schwimmt im Wasser.",
            "Wolke|Sie schwebt am Himmel.", "Sonne|Sie scheint und macht warm.", "Tasse|Daraus trinkt man Tee oder Kakao.", "Kerze|Sie brennt und gibt Licht.",
            "Gabel|Damit isst man Nudeln.", "Hexe|Sie fliegt auf einem Besen.", "Pferd|Darauf kann man reiten.", "Zahn|Den putzt man morgens und abends.",
            "Tiger|Eine große Katze mit Streifen.", "Zebra|Es sieht aus wie ein Pferd mit Streifen.", "Vogel|Er hat Federn und kann fliegen.", "Brief|Den bringt die Post.",
            "Puppe|Damit spielt man. Sie hat Haare und Kleider.", "Jacke|Die zieht man an, wenn es kalt ist.", "Frosch|Er quakt am Teich.", "Kuchen|Den gibt es am Geburtstag.",
            "Schuh|Den zieht man an den Fuß.", "Stuhl|Darauf sitzt man am Tisch.", "Raupe|Aus ihr wird ein Schmetterling.", "Brille|Mit ihr sieht man besser.", "Messer|Damit schneidet man."],
        "34": ["Fenster|Durch das schaut man nach draußen.", "Garten|Dort wachsen Blumen und Gemüse.", "Zucker|Er macht den Kuchen süß.", "Schrank|Darin hängen die Kleider.",
            "Laterne|Mit ihr läuft man im Herbst beim Umzug.", "Kalender|Darin stehen alle Tage des Jahres.", "Hamster|Ein kleines Tier mit dicken Backen.",
            "Pinguin|Ein Vogel, der nicht fliegen kann, aber gut schwimmt.", "Treppe|Auf ihr geht man nach oben.", "Wecker|Er klingelt am Morgen.", "Giraffe|Das Tier mit dem längsten Hals.",
            "Kissen|Darauf legt man nachts den Kopf.", "Schaukel|Auf dem Spielplatz fliegt man mit ihr vor und zurück.", "Tomate|Ein rundes, rotes Gemüse.", "Banane|Eine gelbe, krumme Frucht.",
            "Schnecke|Sie trägt ihr Haus auf dem Rücken.", "Schlitten|Damit fährt man im Schnee den Berg hinunter.", "Flugzeug|Es fliegt hoch über den Wolken.",
            "Teppich|Er liegt weich auf dem Boden.", "Gespenst|Es spukt nachts und ruft: Huhu!", "Rucksack|Den trägt man auf dem Rücken.", "Zwiebel|Beim Schneiden muss man weinen.",
            "Krokodil|Ein Tier mit vielen spitzen Zähnen. Es lebt am Fluss.", "Elefant|Ein großes graues Tier mit Rüssel."]
    },
    saetze: {
        "1": ["Mama malt.", "Oma ist da.", "Der Hund rennt.", "Opa lacht.", "Die Maus ist klein.", "Tim isst Eis.", "Lisa liest.", "Das Auto ist rot.",
            "Der Igel schläft.", "Die Sonne scheint.", "Ben hat einen Ball.", "Das Sofa ist neu.", "Emma ruft laut."],
        "2": ["Mia malt ein Bild.", "Opa liest die Zeitung.", "Die Katze schläft im Korb.", "Wir spielen im Garten.", "Ben isst einen Apfel.", "Die Sonne scheint hell.",
            "Lena hat einen roten Ball.", "Der Vogel sitzt im Nest.", "Paul fährt mit dem Rad.", "Emma trinkt warmen Kakao.", "Der Hase frisst eine Möhre.",
            "Max baut eine hohe Burg.", "Die Ente schwimmt im Teich."],
        "34": ["Nach der Schule spielen wir Fußball.", "Der Igel schläft unter dem Laub.", "Im Winter baut Mia einen Schneemann.", "Mein Bruder fährt mit dem Fahrrad zum Sport.",
            "Die Katze klettert auf den hohen Baum.", "Am Wochenende backen wir einen Kuchen.", "In der Pause essen alle ihr Pausenbrot.", "Am Adventskranz brennt schon die erste Kerze.",
            "Lukas hat seine Hausaufgaben vergessen.", "Unser Lehrer liest uns eine Geschichte vor.", "Der Wind weht die bunten Blätter weg.", "Im Zoo füttert der Pfleger die Affen."]
    }
};
const KL_NAME = { "1": "Kl. 1", "2": "Kl. 2", "34": "Kl. 3/4", "eigene": "Eigene" };
const D_NAME = { silben: "Silben", buchstaben: "Buchstaben", saetze: "Sätze" };
const M_NAME = { zerlegen: "Zerlegen", deckel: "Deckel drauf", haus: "Zahlenhaus" };

/* ---------- Zustand ---------- */
const S = { fach: "mathe", mmodus: "zerlegen", n: 7, wenden: true, ordnen: false, mitNull: true,
    dmodus: "silben", kl: "1", farben: null, gross: false, vorlesen: true, klang: true, punkte: true,
    eigene: { silben: "Ro-bo-ter\nSchüt-tel-box\nLeucht-turm", buchstaben: "Box\nLeuchtturm", saetze: "Die Box klappert laut." } };
try { const g = JSON.parse(localStorage.getItem("tb_schuettelbox") || "{}"); Object.assign(S, g); S.eigene = Object.assign({ silben: "", buchstaben: "", saetze: "" }, g.eigene || {}); } catch (x) {}
if (S.farben === null) S.farben = !!(window.LT_SILBEN && window.LT_SILBEN.an && window.LT_SILBEN.an());
if (!M_NAME[S.mmodus]) S.mmodus = "zerlegen";
if (!D_NAME[S.dmodus]) S.dmodus = "silben";
if (!KL_NAME[S.kl]) S.kl = "1";
S.n = Math.max(2, Math.min(20, +S.n || 7));
function merken(){ try { localStorage.setItem("tb_schuettelbox", JSON.stringify(S)); } catch (x) {} }

const R = { phase: "ruhe", punkte: [0, 0], falsch: false, links: 0, letzte: -1, eingabe: ["", ""], feld: 0, deckel: "r", haus: new Set(), denk: null, alleDa: false,
    pl: [], zaehl: { l: 0, r: 0 }, d: null };

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mischen = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const seiten = () => (window.tbSeiten && window.tbSeiten()) || ["Klasse", "🦉 Ella"];
const belohnen = () => { try { if (window.LT_AQUARIUM) window.LT_AQUARIUM.richtig(); } catch (x) {} };

/* ---------- Klang (wird beim ersten Tippen gestartet) ---------- */
let AC = null, rauschBuf = null, letzterKlack = 0;
function ac(){
    if (!S.klang) return null;
    if (!AC){ try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (x) { return null; } }
    if (AC.state === "suspended") AC.resume().catch(() => {});
    return AC;
}
function rausch(a){
    if (!rauschBuf){ rauschBuf = a.createBuffer(1, Math.floor(a.sampleRate * .3), a.sampleRate); const d = rauschBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    return rauschBuf;
}
function klack(laut, hoch){
    const a = ac(); if (!a) return;
    const jetzt = performance.now(); if (jetzt - letzterKlack < 16) return; letzterKlack = jetzt;
    const t = a.currentTime, v = Math.min(1, laut ?? .5), h = hoch || 1;
    const s = a.createBufferSource(); s.buffer = rausch(a);
    const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = (1900 + Math.random() * 1700) * h; f.Q.value = 5;
    const g = a.createGain(); g.gain.setValueAtTime(v * .8, t); g.gain.exponentialRampToValueAtTime(.001, t + .045);
    s.connect(f).connect(g).connect(a.destination); s.start(t, Math.random() * .2, .06);
    const o = a.createOscillator(); o.type = "triangle"; o.frequency.value = (620 + Math.random() * 520) * h;
    const g2 = a.createGain(); g2.gain.setValueAtTime(v * .18, t); g2.gain.exponentialRampToValueAtTime(.001, t + .035);
    o.connect(g2).connect(a.destination); o.start(t); o.stop(t + .05);
}
function ton(f, start, dauer, laut, typ){
    const a = ac(); if (!a) return;
    const t = a.currentTime + start, o = a.createOscillator(), g = a.createGain();
    o.type = typ || "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dauer + .05);
}
const ding = () => { ton(784, 0, .5, .16); ton(988, .09, .5, .14); ton(1319, .18, .8, .12); ton(1319 * 2, .18, .4, .03, "triangle"); };
const tada = () => { [523, 659, 784, 1047].forEach((f, i) => ton(f, i * .11, .7, .13)); ton(1568, .5, 1.1, .08); };
const hmm = () => { ton(330, 0, .22, .12, "triangle"); ton(247, .16, .3, .11, "triangle"); };
const plopp = () => { const a = ac(); if (!a) return; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(520 + Math.random() * 160, t); o.frequency.exponentialRampToValueAtTime(180, t + .09); g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .11); o.connect(g).connect(a.destination); o.start(t); o.stop(t + .12); };
function sprechen(text){
    if (!S.vorlesen || !("speechSynthesis" in window)) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "de-DE"; u.rate = .9; speechSynthesis.speak(u); } catch (x) {}
}

/* ---------- Aussehen ---------- */
const CSS = `
#sb{ position:fixed; inset:0; display:none; flex-direction:column; z-index:12; color:#1f2d36; font-family:"Nunito",sans-serif; user-select:none; -webkit-user-select:none;
  background:radial-gradient(120% 90% at 50% 0%, #fbf8f1 0%, #f3ecdf 60%, #ebe1cf 100%); }
#sb.an{ display:flex; }
.sb-leiste{ display:flex; gap:8px; align-items:center; padding:8px 12px; flex-wrap:wrap; background:rgba(255,255,255,.75); box-shadow:0 1px 0 rgba(47,74,31,.08); position:relative; z-index:6; }
.sb-titel{ font-weight:900; font-size:20px; color:#2f4a1f; white-space:nowrap; display:flex; align-items:center; gap:8px; }
.sb-titel svg{ width:30px; height:30px; }
.sb-k{ font:800 15px "Nunito",sans-serif; border:0; border-radius:999px; padding:0 15px; min-height:44px; cursor:pointer; display:inline-flex; gap:7px; align-items:center; white-space:nowrap; background:rgba(47,74,31,.08); color:#2f4a1f; }
.sb-k:hover{ background:rgba(47,74,31,.14); }
.sb-k.rund{ width:44px; padding:0; justify-content:center; }
.sb-seg{ display:inline-flex; background:rgba(47,74,31,.08); border-radius:999px; padding:4px; gap:3px; flex-wrap:wrap; }
.sb-seg button{ font:800 15px "Nunito",sans-serif; border:0; background:transparent; color:#2f4a1f; border-radius:999px; padding:0 14px; min-height:38px; cursor:pointer; white-space:nowrap; }
.sb-seg button.an{ background:#2f4a1f; color:#fff; box-shadow:0 2px 8px rgba(47,74,31,.25); }
.sb-seg.gold button.an{ background:#d9a23f; color:#2a1d05; }
.sb-unter{ display:flex; gap:10px; align-items:center; justify-content:center; padding:10px 12px 4px; flex-wrap:wrap; }
.sb-zahl{ display:inline-flex; align-items:center; gap:4px; background:#fff; border-radius:999px; padding:4px; box-shadow:0 2px 10px rgba(47,74,31,.1); }
.sb-zahl span{ font-weight:800; color:#7c8a85; padding:0 6px 0 10px; }
.sb-zahl b{ min-width:1.6em; text-align:center; font-size:24px; font-weight:900; color:#2f4a1f; }
.sb-zahl button{ font:900 20px "Nunito",sans-serif; border:0; width:40px; height:40px; border-radius:50%; background:rgba(47,74,31,.08); color:#2f4a1f; cursor:pointer; }
.sb-stand{ display:inline-flex; gap:6px; align-items:center; font-weight:900; font-size:16px; }
.sb-stand span{ background:#fff; border-radius:999px; padding:6px 12px; box-shadow:0 2px 8px rgba(47,74,31,.1); white-space:nowrap; }
.sb-stand span b{ font-size:19px; margin-left:4px; }
.sb-stand span.k b{ color:#2e8b57; } .sb-stand span.e b{ color:#7a5a9e; }
.sb-stand.aus{ display:none; }
.sb-stand span.hopp{ animation:sbHopp .5s ease; }
@keyframes sbHopp{ 40%{ transform:scale(1.25); } }
.sb-buehne{ flex:1; min-height:0; position:relative; overflow:hidden; }

/* ----- Mathe ----- */
.sb-m{ position:absolute; inset:0; display:grid; grid-template-columns:minmax(0,1fr); grid-template-rows:minmax(0,1fr) auto; gap:1.4vmin; padding:1vmin 2vmin 1.6vmin; box-sizing:border-box; }
.sb-m.haus{ grid-template-columns:minmax(0,1fr) minmax(220px, 27vw); }
.sb-m.haus .sb-haus{ grid-column:2; grid-row:1 / span 2; }
.sb-m.haus .sb-boxwrap{ grid-column:1; grid-row:1; } .sb-m.haus .sb-ctrl{ grid-column:1; grid-row:2; }
.sb-boxwrap{ min-height:0; display:flex; align-items:center; justify-content:center; position:relative; }
.sb-boxwrap svg{ width:100%; height:100%; max-width:min(1100px, 100%); overflow:visible; touch-action:none; cursor:grab; display:block; }
.sb-boxwrap svg:active{ cursor:grabbing; }
.sb-hinweis{ position:absolute; left:50%; bottom:2%; transform:translateX(-50%); background:rgba(47,74,31,.85); color:#fff; font-weight:800; padding:6px 14px; border-radius:999px; font-size:clamp(13px,1.9vmin,18px); pointer-events:none; white-space:nowrap; transition:opacity .5s; }
.sb-ctrl{ display:flex; flex-direction:column; align-items:center; gap:1.2vmin; }
.sb-gl{ display:flex; align-items:center; justify-content:center; gap:.28em; font:900 clamp(34px,7.4vmin,92px) "Nunito",sans-serif; color:#2f4a1f; line-height:1; flex-wrap:wrap; }
.sb-gl .zahl{ min-width:1.1em; text-align:center; }
.sb-gl .zahl.r{ color:#c62828; } .sb-gl .zahl.b{ color:#1557b8; }
.sb-feld{ font:900 1em "Nunito",sans-serif; min-width:1.35em; height:1.3em; border-radius:.22em; border:.06em dashed #9fb093; background:#fff; color:#2f4a1f; cursor:pointer; padding:0 .12em; box-shadow:0 .04em .14em rgba(47,74,31,.12) inset; }
.sb-feld.r{ border-color:#e7a3a0; color:#c62828; } .sb-feld.b{ border-color:#9bb8e6; color:#1557b8; }
.sb-feld.aktiv{ border-style:solid; border-color:#d9a23f; box-shadow:0 0 0 .07em rgba(217,162,63,.35); }
.sb-feld.ok{ border-style:solid; border-color:#2e8b57; background:#e5f5ea; }
.sb-feld.nein{ border-style:solid; border-color:#d1342b; background:#fdecea; animation:sbWackel .45s; }
.sb-feld:disabled{ cursor:default; }
@keyframes sbWackel{ 20%{ transform:translateX(-.12em); } 40%{ transform:translateX(.12em); } 60%{ transform:translateX(-.07em); } 80%{ transform:translateX(.07em); } }
.sb-frage{ font-weight:900; font-size:clamp(17px,2.7vmin,32px); color:#2f4a1f; text-align:center; min-height:1.3em; }
.sb-frage.ok{ color:#2e8b57; } .sb-frage.nein{ color:#b23b2e; }
.sb-pad{ display:flex; flex-wrap:wrap; justify-content:center; gap:clamp(5px,.8vmin,10px); max-width:min(1100px, 96vw); }
.sb-pad button{ font:900 clamp(20px,3.4vmin,40px) "Nunito",sans-serif; min-width:clamp(46px,6.4vmin,78px); height:clamp(46px,6.4vmin,78px); border-radius:16px; border:0; background:#fff; color:#2f4a1f; cursor:pointer; box-shadow:0 3px 0 #d8d0bd, 0 4px 12px rgba(47,74,31,.12); }
.sb-pad button:active{ transform:translateY(2px); box-shadow:0 1px 0 #d8d0bd; }
.sb-pad.aus{ opacity:.35; pointer-events:none; }
.sb-aktion{ display:flex; gap:10px; flex-wrap:wrap; justify-content:center; align-items:center; }
.sb-schuettel{ font:900 clamp(18px,2.8vmin,28px) "Nunito",sans-serif; border:0; border-radius:999px; padding:0 28px; min-height:clamp(52px,7vmin,70px); cursor:pointer; background:linear-gradient(#e9b85a,#d9a23f); color:#2a1d05; box-shadow:0 4px 0 #a97a24, 0 8px 20px rgba(169,122,36,.35); display:inline-flex; align-items:center; gap:10px; }
.sb-schuettel:active{ transform:translateY(3px); box-shadow:0 1px 0 #a97a24; }
.sb-schuettel.puls{ animation:sbPuls 1.4s ease-in-out infinite; }
@keyframes sbPuls{ 50%{ transform:scale(1.06); box-shadow:0 4px 0 #a97a24, 0 0 0 10px rgba(217,162,63,.25); } }
.sb-schuettel svg{ width:1.3em; height:1.3em; }
.sb-k2{ font:800 clamp(15px,2vmin,19px) "Nunito",sans-serif; border:0; border-radius:999px; padding:0 18px; min-height:48px; cursor:pointer; background:#fff; color:#2f4a1f; box-shadow:0 2px 10px rgba(47,74,31,.12); display:inline-flex; align-items:center; gap:7px; }
.sb-k2[hidden]{ display:none; }

/* Zahlenhaus */
.sb-haus{ display:flex; flex-direction:column; align-items:center; min-height:0; overflow:auto; padding:4px 0 8px; }
.sb-haus .dach{ width:100%; max-width:300px; position:relative; }
.sb-haus .dach svg{ width:100%; display:block; }
.sb-haus .dach b{ position:absolute; left:50%; top:58%; transform:translate(-50%,-50%); font:900 clamp(30px,5vmin,54px) "Nunito",sans-serif; color:#fff; text-shadow:0 2px 0 rgba(0,0,0,.15); }
.sb-haus table{ border-collapse:separate; border-spacing:0; width:calc(100% - 28px); max-width:272px; background:#fffdf8; border:3px solid #8a5a2e; border-top:0; border-radius:0 0 12px 12px; overflow:hidden; box-shadow:0 6px 18px rgba(90,60,30,.15); }
.sb-haus td{ width:50%; text-align:center; font:900 clamp(20px,3.1vmin,34px) "Nunito",sans-serif; height:clamp(34px,4.6vmin,52px); border-bottom:2px solid #eadfca; cursor:pointer; position:relative; }
.sb-haus td + td{ border-left:3px solid #8a5a2e; }
.sb-haus tr:last-child td{ border-bottom:0; }
.sb-haus td.r{ color:#c62828; } .sb-haus td.b{ color:#1557b8; }
.sb-haus tr.leer td{ color:transparent; background:repeating-linear-gradient(-45deg, transparent 0 8px, rgba(138,90,46,.05) 8px 16px); }
.sb-haus tr.leer:hover td{ background:#fff4dc; }
.sb-haus tr.denk td{ background:#fff0c9; }
.sb-haus tr.neu td{ animation:sbNeu 1s ease; }
.sb-haus tr.tausch td{ box-shadow:inset 0 0 0 3px #d9a23f; }
@keyframes sbNeu{ 0%{ background:#bfe8cb; transform:scale(1.08); } 100%{ background:transparent; transform:scale(1); } }
.sb-haus .info{ margin-top:10px; font-weight:800; color:#5b6a62; text-align:center; font-size:clamp(14px,1.9vmin,18px); line-height:1.35; max-width:290px; }
.sb-haus .info b{ color:#2f4a1f; }

/* ----- Deutsch ----- */
.sb-d{ position:absolute; inset:0; display:flex; flex-direction:column; padding:1vmin 2vmin 1.6vmin; box-sizing:border-box; --fs:56px; }
.sb-oben{ display:flex; flex-direction:column; align-items:center; gap:1.2vmin; padding-top:.6vmin; }
.sb-tipp{ font:700 clamp(18px,3vmin,34px) "Andika","Nunito",sans-serif; color:#2f4a1f; background:#fff7e0; border:2px solid #f0d898; border-radius:16px; padding:.35em .9em; text-align:center; max-width:min(900px,94%); box-shadow:0 4px 14px rgba(217,162,63,.18); }
.sb-tipp[hidden]{ display:none; }
.sb-zeile{ display:flex; flex-wrap:wrap; justify-content:center; align-items:flex-end; gap:calc(var(--fs) * .14); max-width:100%; min-height:calc(var(--fs) * 1.6); padding:calc(var(--fs) * .12) 0; transition:gap .4s; }
.sb-d.buchstaben .sb-zeile{ gap:calc(var(--fs) * .08); }
.sb-slot{ min-width:calc(var(--fs) * .9); height:calc(var(--fs) * 1.42); display:flex; align-items:center; justify-content:center; border-bottom:calc(var(--fs) * .06) solid #b9a77f; border-radius:4px; position:relative; transition:min-width .3s; }
.sb-d.silben .sb-slot{ min-width:calc(var(--fs) * 1.9); }
.sb-d.saetze .sb-slot{ min-width:calc(var(--fs) * 2.1); }
.sb-d .sb-slot.voll{ border-bottom-color:transparent; min-width:0; }
.sb-slot.ziel{ border-bottom-color:#d9a23f; }
.sb-teil{ font:700 var(--fs) "Andika","Nunito",sans-serif; line-height:1; color:#2a3a2a; padding:.12em .2em .18em; border-radius:.2em; cursor:pointer; white-space:nowrap; position:absolute; left:0; top:0;
  background:linear-gradient(#fffdf6, #f4e8cf); border:.035em solid #d8c294; box-shadow:0 .06em 0 #c9ad7a, 0 .14em .4em rgba(70,50,20,.18); transition:transform .55s cubic-bezier(.2,1.25,.4,1), opacity .4s, background .3s, border-color .3s, box-shadow .3s; will-change:transform; touch-action:manipulation; }
.sb-d.saetze .sb-teil{ font-size:calc(var(--fs) * .78); }
.sb-slot .sb-teil{ position:relative; }
.sb-teil.weg{ opacity:0; }
.sb-teil:hover{ border-color:#d9a23f; }
.sb-d.farbig .sb-slot[data-f="g"] .sb-teil, .sb-d.farbig .sb-teil .g{ color:#1d4fd8; }
.sb-d.farbig .sb-slot[data-f="u"] .sb-teil, .sb-d.farbig .sb-teil .u{ color:#c62828; }
.sb-teil.ok{ background:linear-gradient(#f4fcf6, #dcf2e3); border-color:#58b37a; box-shadow:0 .06em 0 #3e9a62, 0 0 .5em rgba(88,179,122,.45); }
.sb-teil.nein{ background:linear-gradient(#fff7f6, #fbdcd8); border-color:#e0534a; animation:sbWackel .45s; }
.sb-d .sb-zeile.geloest{ gap:0; }
.sb-d.saetze .sb-zeile.geloest{ gap:calc(var(--fs) * .22); }
.sb-d:not(.saetze) .sb-zeile.geloest .sb-teil{ border-color:transparent; box-shadow:none; background:transparent; padding-left:.02em; padding-right:.02em; }
.sb-zeile.geloest{ animation:sbJuhu 1s ease; }
.sb-ganz{ font:700 calc(var(--fs) * 1.05) "Andika","Nunito",sans-serif; line-height:1.2; color:#2a3a2a; padding:calc(var(--fs) * .12) .3em; animation:sbGanz .5s ease; white-space:nowrap; }
.sb-d.farbig .sb-ganz .g{ color:#1d4fd8; } .sb-d.farbig .sb-ganz .u{ color:#c62828; }
@keyframes sbGanz{ from{ opacity:.2; letter-spacing:.25em; } }
@keyframes sbJuhu{ 30%{ transform:scale(1.08); } }
.sb-tisch{ flex:1; min-height:0; position:relative; }
.sb-dbox{ position:absolute; left:50%; bottom:0; width:min(34vmin, 300px); transform:translateX(-50%); cursor:pointer; touch-action:none; }
.sb-dbox svg{ width:100%; display:block; overflow:visible; }
.sb-dbox.ruettel{ animation:sbRuettel .9s linear; }
@keyframes sbRuettel{ 0%,100%{ transform:translateX(-50%) rotate(0); } 10%{ transform:translateX(calc(-50% - 14px)) rotate(-5deg); } 20%{ transform:translateX(calc(-50% + 14px)) rotate(5deg); } 30%{ transform:translateX(calc(-50% - 12px)) rotate(-4deg); } 40%{ transform:translateX(calc(-50% + 12px)) rotate(4deg); } 50%{ transform:translateX(calc(-50% - 10px)) rotate(-3deg); } 60%{ transform:translateX(calc(-50% + 10px)) rotate(3deg); } 70%{ transform:translateX(calc(-50% - 6px)) rotate(-2deg); } 80%{ transform:translateX(calc(-50% + 6px)) rotate(2deg); } 90%{ transform:translateX(calc(-50% - 2px)) rotate(-1deg); } }
.sb-fertig{ position:absolute; left:50%; top:46%; transform:translate(-50%,-50%); background:#fff; border-radius:24px; padding:18px 26px; box-shadow:0 20px 60px rgba(47,74,31,.25); text-align:center; z-index:5; display:none; }
.sb-fertig.an{ display:block; animation:sbAuf .5s cubic-bezier(.2,1.4,.4,1); }
.sb-fertig b{ display:block; font-size:clamp(26px,5vmin,54px); font-weight:900; color:#2f4a1f; margin-bottom:10px; }
@keyframes sbAuf{ from{ transform:translate(-50%,-50%) scale(.6); opacity:0; } }

/* Menü */
.sb-menue{ position:absolute; right:12px; top:62px; z-index:8; width:min(440px, calc(100vw - 24px)); max-height:calc(100% - 74px); overflow:auto; background:#fff; border-radius:18px; padding:14px 16px 16px; box-shadow:0 20px 50px rgba(47,74,31,.25); display:none; }
.sb-menue.an{ display:block; }
.sb-menue h4{ margin:14px 0 6px; font-size:12px; letter-spacing:.08em; text-transform:uppercase; color:#7c8a85; }
.sb-menue h4:first-child{ margin-top:0; }
.sb-reihe{ display:flex; flex-wrap:wrap; gap:6px; }
.sb-reihe button{ font:800 14px "Nunito",sans-serif; border:2px solid #e3e8df; background:#fff; color:#2f4a1f; border-radius:999px; padding:7px 12px; cursor:pointer; min-height:40px; }
.sb-reihe button.an{ background:#2f4a1f; border-color:#2f4a1f; color:#fff; }
.sb-menue textarea{ width:100%; box-sizing:border-box; font:700 16px "Andika","Nunito",sans-serif; border:2px solid #e3e8df; border-radius:12px; padding:9px 11px; min-height:110px; resize:vertical; color:#1f2d36; }
.sb-menue p{ margin:5px 0 0; color:#7c8a85; font-size:13px; font-weight:700; line-height:1.4; }
.sb-konfetti{ position:absolute; inset:0; pointer-events:none; z-index:7; }

@media (max-width:760px){
  .sb-txt{ display:none; }
  .sb-titel span{ display:none; }
  .sb-m, .sb-m.haus{ position:absolute; overflow-y:auto; display:flex; flex-direction:column; gap:12px; padding:6px 10px 14px; }
  .sb-boxwrap{ flex:none; height:auto; }
  .sb-boxwrap svg{ height:auto; }
  .sb-haus{ overflow:visible; }
  .sb-seg button{ padding:0 11px; font-size:14px; }
  .sb-dbox{ width:42vw; }
}
@media (max-height:560px) and (min-width:761px){ .sb-pad button{ height:42px; min-width:42px; font-size:20px; } }
`;

/* ---------- Die Box (Holz, von oben) ---------- */
const VB = { w: 900, h: 560, x0: 56, x1: 844, y0: 56, y1: 504, mL: 441, mR: 459 };
function holzMaserung(x, y, w, h, n, farbe){
    let p = "";
    for (let i = 0; i < n; i++){
        const yy = y + h * (i + .5) / n + (Math.random() * 8 - 4), a = 3 + Math.random() * 5, ph = Math.random() * 6;
        let d = `M${x} ${yy.toFixed(1)}`;
        for (let xx = x + 30; xx <= x + w; xx += 30) d += ` Q${(xx - 15).toFixed(0)} ${(yy + a * Math.sin(ph + xx / 70)).toFixed(1)} ${xx} ${(yy + a * .4 * Math.sin(ph + xx / 50)).toFixed(1)}`;
        p += `<path d="${d}" fill="none" stroke="${farbe}" stroke-width="${(1 + Math.random() * 1.6).toFixed(1)}" opacity="${(.12 + Math.random() * .16).toFixed(2)}"/>`;
    }
    return p;
}
const BOX_DEFS = `<defs>
  <linearGradient id="sbHolz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecc78e"/><stop offset=".5" stop-color="#dcae6c"/><stop offset="1" stop-color="#c9955a"/></linearGradient>
  <linearGradient id="sbBoden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7efdc"/><stop offset="1" stop-color="#efe2c4"/></linearGradient>
  <linearGradient id="sbSteg" x1="0" x2="1"><stop offset="0" stop-color="#b98550"/><stop offset=".5" stop-color="#e2b77a"/><stop offset="1" stop-color="#b07a46"/></linearGradient>
  <linearGradient id="sbDeckelH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9824a"/><stop offset=".55" stop-color="#a26d3a"/><stop offset="1" stop-color="#8c5a2d"/></linearGradient>
  <radialGradient id="sbKnauf" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#f3d9a6"/><stop offset=".6" stop-color="#c79352"/><stop offset="1" stop-color="#8a5a2e"/></radialGradient>
  <radialGradient id="sbRot" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#ff7a6b"/><stop offset=".55" stop-color="#e2352b"/><stop offset="1" stop-color="#a81d17"/></radialGradient>
  <radialGradient id="sbBlau" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#6fb1ff"/><stop offset=".55" stop-color="#1f6fe0"/><stop offset="1" stop-color="#0f448f"/></radialGradient>
  <filter id="sbWeich" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="sbSchatten" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#5b3a14" flood-opacity=".28"/></filter>
  <clipPath id="sbRahmen"><rect x="20" y="20" width="860" height="520" rx="36"/></clipPath>
  <clipPath id="sbDeckelClip"><rect x="44" y="44" width="412" height="472" rx="22"/></clipPath>
  <clipPath id="sbInnen"><rect x="${VB.x0}" y="${VB.y0}" width="${VB.x1 - VB.x0}" height="${VB.y1 - VB.y0}" rx="16"/></clipPath>
</defs>`;
function boxSvg(){
    const { x0, x1, y0, y1, mL, mR } = VB;
    return `<svg viewBox="-40 -30 ${VB.w + 80} ${VB.h + 70}" aria-label="Schüttelbox">${BOX_DEFS}
      <ellipse cx="450" cy="548" rx="420" ry="26" fill="#5b3a14" opacity=".14" filter="url(#sbWeich)"/>
      <g id="sbKiste">
        <rect x="20" y="20" width="860" height="520" rx="36" fill="url(#sbHolz)" filter="url(#sbSchatten)"/>
        <g clip-path="url(#sbRahmen)">${holzMaserung(20, 20, 860, 520, 16, "#7a4a1e")}</g>
        <rect x="22" y="22" width="856" height="516" rx="34" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
        <rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="16" fill="url(#sbBoden)"/>
        <g clip-path="url(#sbInnen)">
          ${holzMaserung(x0, y0, x1 - x0, y1 - y0, 12, "#b08850")}
          <rect x="${x0 - 30}" y="${y0 - 30}" width="${x1 - x0 + 60}" height="${y1 - y0 + 60}" rx="40" fill="none" stroke="#6b4318" stroke-opacity=".32" stroke-width="44" filter="url(#sbWeich)"/>
        </g>
        <rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="16" fill="none" stroke="#8a5a2e" stroke-opacity=".45" stroke-width="3"/>
        <rect x="${mL + 4}" y="${y0 + 6}" width="${mR - mL}" height="${y1 - y0}" rx="6" fill="#6b4318" opacity=".25" filter="url(#sbWeich)"/>
        <rect x="${mL}" y="${y0}" width="${mR - mL}" height="${y1 - y0}" rx="5" fill="url(#sbSteg)" stroke="#8a5a2e" stroke-width="1.5"/>
        <g id="sbPl"></g>
        <g id="sbDeckel" style="transition:transform .7s cubic-bezier(.3,1.1,.4,1), opacity .5s; opacity:0;">
          <rect x="44" y="44" width="412" height="472" rx="22" fill="url(#sbDeckelH)" stroke="#6e4422" stroke-width="3"/>
          <g clip-path="url(#sbDeckelClip)">${holzMaserung(44, 44, 412, 472, 11, "#4a2a0e")}</g>
          <rect x="60" y="60" width="380" height="440" rx="14" fill="none" stroke="#5e3a1a" stroke-opacity=".45" stroke-width="3"/>
          <rect x="62" y="62" width="380" height="440" rx="14" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
          <text x="250" y="320" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="170" fill="#5e3a1a" opacity=".35">?</text>
          <text x="248" y="316" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="170" fill="#e8c58f" opacity=".35">?</text>
          <circle cx="250" cy="452" r="22" fill="url(#sbKnauf)" stroke="#6e4422" stroke-width="2"/>
        </g>
      </g></svg>`;
}
function plaettchenSvg(i){
    return `<g data-i="${i}" class="pl"><ellipse class="sch" cx="3" cy="8" rx="26" ry="22" fill="#4a2a0e" opacity=".22"/>
      <g class="fl"><circle class="sc" r="26" fill="url(#sbRot)" stroke="#8f1712" stroke-width="2"/><circle r="19" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>
      <ellipse cx="-8" cy="-11" rx="10" ry="6" fill="#fff" opacity=".38" transform="rotate(-25 -8 -11)"/>
      <text class="nr" y="10" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="28" fill="#fff"></text></g></g>`;
}

/* ---------- Gerüst ---------- */
let el, buehne, konfetti, raf = 0;
const SCHUETTEL_ICON = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="11" width="26" height="18" rx="4" fill="#fff8e6" stroke="currentColor" stroke-width="2.5"/><line x1="20" y1="12" x2="20" y2="28" stroke="currentColor" stroke-width="2"/><circle cx="13" cy="17" r="2.4" fill="#e2352b"/><circle cx="15" cy="23" r="2.4" fill="#e2352b"/><circle cx="26" cy="20" r="2.4" fill="#1f6fe0"/><path d="M3 14 q-2 6 0 12 M37 14 q2 6 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

function aufbauen(){
    if (el) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement("div"); el.id = "sb";
    el.innerHTML = `
      <div class="sb-leiste">
        <button class="sb-k rund" data-a="zu" title="Zurück zur Übersicht"><i class="fa-solid fa-arrow-left"></i></button>
        <span class="sb-titel">${SCHUETTEL_ICON}<span>Schüttelbox</span></span>
        <span class="sb-seg" id="sbFach"><button data-fach="mathe">Mathe</button><button data-fach="deutsch">Deutsch</button></span>
        <span style="flex:1"></span>
        <span class="sb-stand" id="sbStand"></span>
        <button class="sb-k rund" data-a="menue" title="Einstellungen"><i class="fa-solid fa-sliders"></i></button>
        <button class="sb-k rund" data-a="voll" title="Vollbild"><i class="fa-solid fa-expand"></i></button>
      </div>
      <div class="sb-unter" id="sbUnter"></div>
      <div class="sb-menue" id="sbMenue"></div>
      <div class="sb-buehne" id="sbBuehne"></div>
      <canvas class="sb-konfetti" id="sbKonfetti"></canvas>`;
    document.body.appendChild(el);
    buehne = el.querySelector("#sbBuehne"); konfetti = el.querySelector("#sbKonfetti");
    el.addEventListener("click", klick);
    el.addEventListener("input", eingabe);
    window.addEventListener("resize", () => { if (!el.classList.contains("an")) return; if (S.fach === "deutsch") dNeuVerteilen(); });
    window.addEventListener("devicemotion", geraetGeschuettelt);
}

function standZeigen(hopp){
    const st = el.querySelector("#sbStand"), [a, b] = seiten();
    st.classList.toggle("aus", !S.punkte);
    st.innerHTML = `<span class="k">${esc(a)}<b>${R.punkte[0]}</b></span><span class="e">${esc(b)}<b>${R.punkte[1]}</b></span>`;
    if (hopp != null){ const s = st.children[hopp]; if (s){ s.classList.remove("hopp"); void s.offsetWidth; s.classList.add("hopp"); } }
}
function punkt(wer){ R.punkte[wer]++; standZeigen(wer); }

function leisteZeichnen(){
    el.querySelectorAll("[data-fach]").forEach(b => b.classList.toggle("an", b.dataset.fach === S.fach));
    const u = el.querySelector("#sbUnter");
    if (S.fach === "mathe"){
        u.innerHTML = `<span class="sb-seg">${Object.entries(M_NAME).map(([k, t]) => `<button data-mmodus="${k}" class="${S.mmodus === k ? "an" : ""}">${t}</button>`).join("")}</span>
            <span class="sb-zahl"><span>Zahl</span><button data-n="-1" aria-label="kleiner">−</button><b>${S.n}</b><button data-n="1" aria-label="größer">+</button><button data-a="zufallzahl" title="Zufällige Zahl"><i class="fa-solid fa-dice"></i></button></span>`;
    } else {
        u.innerHTML = `<span class="sb-seg">${Object.entries(D_NAME).map(([k, t]) => `<button data-dmodus="${k}" class="${S.dmodus === k ? "an" : ""}">${t}</button>`).join("")}</span>
            <span class="sb-seg gold">${Object.entries(KL_NAME).map(([k, t]) => `<button data-kl="${k}" class="${S.kl === k ? "an" : ""}">${t}</button>`).join("")}</span>`;
    }
    standZeigen();
    menue();
}

/* =====================================================================
   MATHE
   ===================================================================== */
let svg, kiste, plG, deckelG;
const P = { bx: 0, by: 0, rot: 0, vbx: 0, vby: 0, t0: 0, dauer: 1.5, auto: false, ziehen: null, laeuft: false, setzStart: 0, still: 0 };

function radius(){ return S.n > 14 ? 24 : S.n > 10 ? 27 : 32; }

function mAufbauen(){
    buehne.innerHTML = `<div class="sb-m ${S.mmodus === "haus" ? "haus" : ""}" id="sbM">
        <div class="sb-boxwrap" id="sbBoxWrap">${boxSvg()}<div class="sb-hinweis" id="sbHinweis">☝️ Box antippen oder hin und her ziehen</div></div>
        <div class="sb-ctrl" id="sbCtrl"></div>
        ${S.mmodus === "haus" ? `<div class="sb-haus" id="sbHaus"></div>` : ""}
      </div>`;
    svg = buehne.querySelector("svg"); kiste = svg.querySelector("#sbKiste"); plG = svg.querySelector("#sbPl"); deckelG = svg.querySelector("#sbDeckel");
    svg.addEventListener("pointerdown", mDown);
    svg.addEventListener("pointermove", mMove);
    svg.addEventListener("pointerup", mUp);
    svg.addEventListener("pointercancel", mUp);
    mPlaettchenNeu();
}

function mPlaettchenNeu(){
    const r = radius();
    plG.innerHTML = Array.from({ length: S.n }, (_, i) => plaettchenSvg(i)).join("");
    R.pl = [...plG.children].map((g, i) => ({ g, fl: g.querySelector(".fl"), sc: g.querySelector(".sc"), nr: g.querySelector(".nr"), x: 0, y: 0, h: 0, vx: 0, vy: 0, vh: 0, s: "l", farbe: "r", flip: 1, zahl: 0, tx: 0, ty: 0, fx: 0, fy: 0, verz: 0 }));
    R.pl.forEach(p => { p.g.querySelector(".sc").setAttribute("r", r); p.g.querySelector(".sch").setAttribute("rx", r); p.g.querySelector(".sch").setAttribute("ry", r * .85); p.fl.querySelectorAll("circle")[1].setAttribute("r", r * .72); p.nr.setAttribute("font-size", r * 1.08); p.nr.setAttribute("y", r * .38); });
    R.haus = new Set(); R.alleDa = false; R.denk = null;
    // Startbild: schon einmal geschüttelt, aber noch keine Frage
    R.links = zuf(0, S.n); R.letzte = R.links;
    R.deckel = Math.random() < .5 ? "l" : "r";
    zielPositionen(true);
    R.pl.forEach(p => { p.x = p.tx; p.y = p.ty; p.h = 0; });
    farbenSetzen(true);
    zeichnePl();
    R.phase = "ruhe"; R.eingabe = ["", ""]; R.falsch = false;
    deckelSetzen(S.mmodus === "deckel" ? R.deckel : null, true);
    mCtrl(); mHaus();
}

/* Zielpositionen für die aktuelle Aufteilung (verstreut oder als Fünferreihen) */
function zielPositionen(sofort){
    const r = radius(), L = R.links;
    // wer geht nach links? – die, die schon am weitesten links liegen
    const sort = R.pl.slice().sort((a, b) => a.x - b.x);
    sort.forEach((p, i) => { p.s = i < L ? "l" : "r"; });
    ["l", "r"].forEach(seite => {
        const ps = R.pl.filter(p => p.s === seite), pos = S.ordnen ? geordnet(ps.length, seite, r) : verstreut(ps.length, seite, r);
        // jedem Plättchen das nächste freie Ziel geben
        const frei = pos.slice();
        ps.sort((a, b) => (sofort ? 0 : Math.hypot(b.x - 450, b.y - 280) - Math.hypot(a.x - 450, a.y - 280)));
        ps.forEach(p => {
            let best = 0, bd = Infinity;
            frei.forEach((q, k) => { const d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < bd){ bd = d; best = k; } });
            const [q] = frei.splice(best, 1); p.tx = q[0]; p.ty = q[1];
        });
    });
}
function seitenRand(seite, r){ return seite === "l" ? [VB.x0 + r + 10, VB.mL - r - 10] : [VB.mR + r + 10, VB.x1 - r - 10]; }
function verstreut(n, seite, r){
    const [xa, xb] = seitenRand(seite, r), ya = VB.y0 + r + 10, yb = VB.y1 - r - 10;
    const zelle = 2 * r + 14, cols = Math.max(1, Math.floor((xb - xa) / zelle) + 1), rows = Math.max(1, Math.floor((yb - ya) / zelle) + 1);
    const dx = cols > 1 ? (xb - xa) / (cols - 1) : 0, dy = rows > 1 ? (yb - ya) / (rows - 1) : 0;
    const zellen = []; for (let c = 0; c < cols; c++) for (let z = 0; z < rows; z++) zellen.push([xa + c * dx, ya + z * dy]);
    const spiel = Math.max(0, Math.min(dx, dy) - 2 * r - 6) / 2;
    return mischen(zellen).slice(0, n).map(([x, y]) => [x + (Math.random() * 2 - 1) * spiel, y + (Math.random() * 2 - 1) * spiel]);
}
function geordnet(n, seite, r){
    const [xa, xb] = seitenRand(seite, r), mitte = (xa + xb) / 2, ab = 2 * r + 10, reihen = Math.ceil(n / 5);
    const hoehe = (reihen - 1) * ab + (reihen > 2 ? 16 : 0), y0 = (VB.y0 + VB.y1) / 2 - hoehe / 2, out = [];
    for (let i = 0; i < n; i++){ const z = Math.floor(i / 5), sp = i % 5; out.push([mitte + (sp - 2) * ab, y0 + z * ab + (z >= 2 ? 16 : 0)]); }
    return out;
}
function farbenSetzen(sofort){
    R.pl.forEach(p => {
        const soll = S.wenden ? (p.s === "l" ? "r" : "b") : "r";
        if (soll === p.farbe && !sofort) return;
        p.farbe = soll;
        if (sofort){ p.sc.setAttribute("fill", soll === "r" ? "url(#sbRot)" : "url(#sbBlau)"); p.sc.setAttribute("stroke", soll === "r" ? "#8f1712" : "#0b3470"); }
        else p.flipT = performance.now();
    });
}
function zeichnePl(){
    const jetzt = performance.now();
    R.pl.forEach(p => {
        const sk = 1 + p.h / 70;
        let fx = 1;
        if (p.flipT){
            const t = (jetzt - p.flipT) / 320;
            if (t >= 1){ p.flipT = 0; fx = 1; }
            else { fx = Math.abs(Math.cos(t * Math.PI)); if (t > .5 && !p.gewendet){ p.gewendet = true; p.sc.setAttribute("fill", p.farbe === "r" ? "url(#sbRot)" : "url(#sbBlau)"); p.sc.setAttribute("stroke", p.farbe === "r" ? "#8f1712" : "#0b3470"); } }
            if (!p.flipT) p.gewendet = false;
        }
        p.g.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y - p.h * .6).toFixed(1)}) scale(${sk.toFixed(3)})`);
        p.fl.setAttribute("transform", `scale(${Math.max(.04, fx).toFixed(3)} 1)`);
        p.g.firstChild.setAttribute("transform", `translate(${(p.h * .5).toFixed(1)} ${(p.h * .9).toFixed(1)})`);
        p.g.firstChild.setAttribute("opacity", (.22 - Math.min(.12, p.h / 200)).toFixed(3));
    });
    kiste.setAttribute("transform", `translate(${P.bx.toFixed(1)} ${P.by.toFixed(1)}) rotate(${P.rot.toFixed(2)} 450 280)`);
}

function deckelSetzen(seite, sofort){
    if (!deckelG) return;
    if (sofort){ deckelG.style.transition = "none"; requestAnimationFrame(() => { deckelG.style.transition = ""; }); }
    if (!seite){ deckelG.style.opacity = 0; deckelG.style.transform = `translate(${R.deckelAus || -500}px, 0)`; return; }
    deckelG.style.opacity = 1;
    deckelG.style.transform = `translate(${seite === "l" ? 0 : 412}px, 0)`;
}
function deckelAuf(){
    const nach = R.deckel === "l" ? -520 : 932;
    R.deckelAus = nach;
    deckelG.style.transform = `translate(${nach}px, -20px)`; deckelG.style.opacity = 0;
}

/* ---------- Schütteln (Physik) ---------- */
function schuetteln(auto){
    if (P.laeuft && auto) return;
    ac();
    hinweisWeg();
    if (R.denk != null){ R.denk = null; }
    R.phase = "schuetteln"; R.eingabe = ["", ""]; R.feld = 0; R.falsch = false;
    R.zaehl = { l: 0, r: 0 }; R.pl.forEach(p => { p.zahl = 0; p.nr.textContent = ""; });
    if (S.mmodus === "deckel"){ R.deckel = Math.random() < .5 ? "l" : "r"; deckelSetzen(R.deckel); }
    else deckelSetzen(null);
    mCtrl(); mHaus();
    P.auto = !!auto; P.t0 = performance.now(); P.dauer = 1.45; P.still = 0;
    // erster Stoß
    R.pl.forEach(p => { p.vx += (Math.random() * 2 - 1) * 380; p.vy += (Math.random() * 2 - 1) * 300; p.vh = 140 + Math.random() * 160; });
    starten();
}
function starten(){ if (!P.laeuft){ P.laeuft = true; P.letzt = performance.now(); raf = requestAnimationFrame(schritt); } }

function schritt(jetzt){
    const dt = Math.max(0, Math.min(.033, (jetzt - P.letzt) / 1000)); P.letzt = Math.max(P.letzt, jetzt);
    const r = radius();
    let bx = P.bx, by = P.by, rot = P.rot;
    if (R.phase === "schuetteln"){
        if (P.auto){
            const t = Math.max(0, (jetzt - P.t0) / 1000), u = Math.min(1, t / P.dauer), env = Math.pow(Math.sin(Math.PI * u), .7);
            bx = 30 * env * Math.sin(2 * Math.PI * 6.5 * t); by = 12 * env * Math.sin(2 * Math.PI * 8.3 * t + 1); rot = 2.6 * env * Math.sin(2 * Math.PI * 5.2 * t + .4);
            if (u >= 1){ P.still += dt; bx = by = rot = 0; if (P.still > .18) setzen(); }
        } else if (P.ziehen){ bx = P.ziehen.bx; by = P.ziehen.by; rot = P.ziehen.bx / 18; }
    } else if (R.phase !== "setzen"){ bx *= .8; by *= .8; rot *= .8; }
    // Trägheit: Bewegt sich die Box, rutschen die Plättchen in die Gegenrichtung
    const nvx = (bx - P.bx) / Math.max(dt, .001), nvy = (by - P.by) / Math.max(dt, .001);
    const dvx = nvx - P.vbx, dvy = nvy - P.vby;
    P.vbx = nvx; P.vby = nvy; P.bx = bx; P.by = by; P.rot = rot;

    if (R.phase === "schuetteln"){
        const heftig = Math.min(1, Math.hypot(dvx, dvy) / 900);
        R.pl.forEach(p => {
            p.vx -= dvx * .9; p.vy -= dvy * .9;
            if (Math.random() < .06 + heftig * .3){ p.vx += (Math.random() * 2 - 1) * 260; p.vy += (Math.random() * 2 - 1) * 200; if (p.h < 4 && Math.random() < .5) p.vh = 120 + Math.random() * 200 * (.4 + heftig); }
            // Flug
            p.vh -= 1300 * dt; p.h += p.vh * dt;
            if (p.h <= 0){ if (p.vh < -90) klack(Math.min(.7, -p.vh / 500), 1.1); p.h = 0; p.vh = 0; }
            const reib = p.h > 0 ? .995 : .94;
            p.vx *= reib; p.vy *= reib;
            const ax = p.x, nx = p.x + p.vx * dt, ny = p.y + p.vy * dt;
            p.x = nx; p.y = ny;
            // Wände
            if (p.x < VB.x0 + r){ p.x = VB.x0 + r; if (p.vx < -60) klack(Math.min(.8, -p.vx / 900)); p.vx = -p.vx * .55; }
            if (p.x > VB.x1 - r){ p.x = VB.x1 - r; if (p.vx > 60) klack(Math.min(.8, p.vx / 900)); p.vx = -p.vx * .55; }
            if (p.y < VB.y0 + r){ p.y = VB.y0 + r; if (p.vy < -60) klack(Math.min(.8, -p.vy / 900)); p.vy = -p.vy * .55; }
            if (p.y > VB.y1 - r){ p.y = VB.y1 - r; if (p.vy > 60) klack(Math.min(.8, p.vy / 900)); p.vy = -p.vy * .55; }
            // Trennsteg: nur wer hüpft, kommt drüber
            const mitte = (VB.mL + VB.mR) / 2, halb = (VB.mR - VB.mL) / 2 + r;
            if (p.h < 9){
                if (ax <= mitte - halb && p.x > mitte - halb){ p.x = mitte - halb; p.vx = -Math.abs(p.vx) * .5; klack(.35, .9); }
                else if (ax >= mitte + halb && p.x < mitte + halb){ p.x = mitte + halb; p.vx = Math.abs(p.vx) * .5; klack(.35, .9); }
                else if (Math.abs(p.x - mitte) < halb){ p.x = p.x < mitte ? mitte - halb : mitte + halb; }
            }
        });
        // Plättchen schubsen sich gegenseitig
        for (let i = 0; i < R.pl.length; i++) for (let j = i + 1; j < R.pl.length; j++){
            const a = R.pl[i], b = R.pl[j]; if (Math.abs(a.h - b.h) > 14) continue;
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, min = 2 * r * .95;
            if (d < min){ const k = (min - d) / 2, ux = dx / d, uy = dy / d; a.x -= ux * k; a.y -= uy * k; b.x += ux * k; b.y += uy * k;
                const rv = (b.vx - a.vx) * ux + (b.vy - a.vy) * uy; if (rv < 0){ a.vx += ux * rv * .8; a.vy += uy * rv * .8; b.vx -= ux * rv * .8; b.vy -= uy * rv * .8; if (rv < -180) klack(Math.min(.5, -rv / 900), 1.3); } }
        }
    } else if (R.phase === "setzen"){
        let fertig = true;
        R.pl.forEach(p => {
            const t = Math.max(0, Math.min(1, (jetzt - P.setzStart - p.verz) / 520));
            if (t < 1) fertig = false;
            const e = 1 - Math.pow(1 - t, 3);
            p.x = p.fx + (p.tx - p.fx) * e; p.y = p.fy + (p.ty - p.fy) * e; p.h = 34 * Math.sin(Math.PI * t) * (1 - t * .3);
            if (t >= 1 && !p.gelandet){ p.gelandet = true; p.h = 0; klack(.55, 1); const soll = S.wenden ? (p.s === "l" ? "r" : "b") : "r"; if (soll !== p.farbe){ p.farbe = soll; p.flipT = performance.now(); } }
        });
        if (fertig && !R.pl.some(p => p.flipT)) gelandet();
    }
    zeichnePl();
    if (P.laeuft && (R.phase === "schuetteln" || R.phase === "setzen" || Math.abs(P.bx) > .2 || R.pl.some(p => p.flipT))) raf = requestAnimationFrame(schritt);
    else { P.laeuft = false; P.bx = P.by = P.rot = 0; zeichnePl(); }
}

function ergebnisWaehlen(){
    const n = S.n, moeglich = [];
    for (let i = 0; i <= n; i++) moeglich.push(i);
    let kandidaten = moeglich.filter(i => i !== R.letzte || n < 2);
    if (S.mmodus === "haus"){
        if (!S.mitNull) kandidaten = kandidaten.filter(i => i > 0 && i < n);
        const fehlen = kandidaten.filter(i => !R.haus.has(i));
        if (fehlen.length && Math.random() < .65) kandidaten = fehlen;
    }
    if (S.mmodus === "deckel" && n > 2) kandidaten = kandidaten.filter(i => (R.deckel === "l" ? i : n - i) > 0 || Math.random() < .25);
    if (!kandidaten.length) kandidaten = moeglich;
    return kandidaten[Math.floor(Math.random() * kandidaten.length)];
}
function setzen(){
    R.links = ergebnisWaehlen(); R.letzte = R.links;
    zielPositionen(false);
    R.phase = "setzen"; P.setzStart = performance.now();
    R.pl.forEach(p => { p.fx = p.x; p.fy = p.y; p.gelandet = false; p.verz = Math.random() * 160; p.vx = p.vy = p.vh = 0; });
}
function gelandet(){
    if (R.nachSetzen){ R.phase = R.nachSetzen; R.nachSetzen = null; return; }   // nur neu geordnet
    R.phase = "frage"; R.feld = S.mmodus === "deckel" ? (R.deckel === "l" ? 0 : 1) : 0;
    mCtrl(); mHaus();
}

/* Box mit dem Finger festhalten und schütteln */
function svgPunkt(e){ const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 }; const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(m.inverse()); return { x: q.x, y: q.y }; }
function mDown(e){
    if (R.phase === "setzen") return;
    ac();
    const q = svgPunkt(e);
    P.ziehen = { x0: q.x, y0: q.y, bx: 0, by: 0, weg: 0, lx: q.x, ly: q.y, ziel: e.target.closest(".pl"), begonnen: false, id: e.pointerId };
    try { svg.setPointerCapture(e.pointerId); } catch (x) {}
}
function mMove(e){
    const z = P.ziehen; if (!z || e.pointerId !== z.id) return;
    const q = svgPunkt(e);
    z.weg += Math.hypot(q.x - z.lx, q.y - z.ly); z.lx = q.x; z.ly = q.y;
    if (!z.begonnen && z.weg > 24){
        z.begonnen = true; hinweisWeg();
        R.phase = "schuetteln"; P.auto = false; R.eingabe = ["", ""]; R.falsch = false; R.denk = null;
        R.zaehl = { l: 0, r: 0 }; R.pl.forEach(p => { p.zahl = 0; p.nr.textContent = ""; });
        if (S.mmodus === "deckel"){ R.deckel = Math.random() < .5 ? "l" : "r"; deckelSetzen(R.deckel); } else deckelSetzen(null);
        mCtrl(); mHaus(); starten();
    }
    if (z.begonnen){
        const k = v => Math.max(-60, Math.min(60, v));
        z.bx = k((q.x - z.x0) * .45); z.by = k((q.y - z.y0) * .3);
    }
}
function mUp(e){
    const z = P.ziehen; if (!z || e.pointerId !== z.id) return;
    P.ziehen = null;
    if (z.begonnen){
        if (z.weg > 140){ P.auto = true; P.t0 = performance.now() - P.dauer * 1000 * .78; }   // kurz ausklingen lassen, dann landen
        else { P.auto = true; P.t0 = performance.now(); }
        return;
    }
    // Tippen: auf ein Plättchen = mitzählen, sonst schütteln
    if (z.ziel && (R.phase === "frage" || R.phase === "fertig" || R.phase === "ruhe")){
        const p = R.pl[+z.ziel.dataset.i]; if (!p) return;
        if (S.mmodus === "deckel" && R.phase === "frage" && p.s === R.deckel) return;
        if (p.zahl){ return; }
        p.zahl = ++R.zaehl[p.s]; p.nr.textContent = p.zahl; klack(.4, 1.4);
        return;
    }
    schuetteln(true);
}

function geraetGeschuettelt(e){
    if (!el || !el.classList.contains("an")) return;
    const a = e.accelerationIncludingGravity || e.acceleration; if (!a) return;
    const v = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
    if (!geraetGeschuettelt.basis) geraetGeschuettelt.basis = v;
    const ruck = Math.abs(v - geraetGeschuettelt.basis); geraetGeschuettelt.basis = geraetGeschuettelt.basis * .9 + v * .1;
    if (ruck > 14 && performance.now() - (geraetGeschuettelt.t || 0) > 2200){
        geraetGeschuettelt.t = performance.now();
        if (S.fach === "mathe"){ if (R.phase !== "schuetteln" && R.phase !== "setzen") schuetteln(true); }
        else dSchuetteln();
    }
}
function hinweisWeg(){ const h = el.querySelector("#sbHinweis"); if (h) h.style.opacity = 0; }

/* ---------- Gleichung und Zahlenfeld ---------- */
function mCtrl(){
    const c = buehne.querySelector("#sbCtrl"); if (!c) return;
    const n = S.n, L = R.links, Rr = n - L, ph = R.phase, wf = S.wenden;
    const feld = i => {
        const wert = R.eingabe[i], soll = i ? Rr : L, ok = ph === "fertig";
        const cls = ["sb-feld", wf ? (i ? "b" : "r") : "", R.feld === i && ph === "frage" ? "aktiv" : "", ok ? "ok" : "", R.nein && R.nein[i] ? "nein" : ""].join(" ");
        return `<button class="${cls}" data-feld="${i}" ${ph !== "frage" ? "disabled" : ""}>${ok ? soll : (wert === "" ? "&nbsp;" : wert)}</button>`;
    };
    const zahl = (w, i) => `<span class="zahl ${wf ? (i ? "b" : "r") : ""}">${w}</span>`;
    let gl = "", frage = "", padAn = ph === "frage";
    if (R.denk != null){
        const k = R.denk;
        gl = `<span class="zahl">${n}</span>=${zahl(k, 0)}+${feld(1)}`;
        frage = `Überlegt ohne Schütteln: ${k} und wie viele sind ${n}?`;
        padAn = true;
    } else if (ph === "ruhe" || ph === "schuetteln" || ph === "setzen"){
        gl = `<span class="zahl">${n}</span>=<span class="zahl" style="color:#c9bfa8">?</span>+<span class="zahl" style="color:#c9bfa8">?</span>`;
        frage = ph === "ruhe" ? `In der Box liegen ${n} Plättchen. Schüttelt die Box!` : "Es klappert …";
    } else if (S.mmodus === "deckel"){
        const versteckt = R.deckel === "l" ? 0 : 1;
        gl = `<span class="zahl">${n}</span>=${versteckt === 0 ? feld(0) : zahl(L, 0)}+${versteckt === 1 ? feld(1) : zahl(Rr, 1)}`;
        frage = ph === "fertig" ? (R.antwort || "") : `${R.deckel === "l" ? Rr : L} Plättchen seht ihr. Wie viele liegen unter dem Deckel?`;
    } else {
        gl = `<span class="zahl">${n}</span>=${feld(0)}+${feld(1)}`;
        frage = ph === "fertig" ? (R.antwort || "") : (S.wenden ? "Wie viele rote, wie viele blaue?" : "Wie viele liegen links, wie viele rechts?");
    }
    const max = n, pad = Array.from({ length: max + 1 }, (_, i) => `<button data-zahl="${i}">${i}</button>`).join("");
    c.innerHTML = `<div class="sb-gl">${gl}</div>
        <div class="sb-frage ${R.antwortKl || ""}" id="sbFrage">${frage}</div>
        <div class="sb-pad ${padAn ? "" : "aus"}">${pad}</div>
        <div class="sb-aktion">
            <button class="sb-schuettel ${ph === "fertig" || ph === "ruhe" ? "puls" : ""}" data-a="schuetteln">${SCHUETTEL_ICON} Schütteln</button>
            <button class="sb-k2" data-a="ordnen" ${ph === "frage" || ph === "fertig" ? "" : "hidden"}>⠿ Ordnen</button>
        </div>`;
    if (ph !== "fertig"){ R.antwortKl = ""; }
    R.nein = null;
}

function zahlTippen(z){
    if (R.denk != null) return denkAntwort(z);
    if (R.phase !== "frage") return;
    ac();
    R.eingabe[R.feld] = String(z);
    if (S.mmodus === "deckel"){ return pruefen(); }
    if (R.eingabe[0] !== "" && R.eingabe[1] !== "") return pruefen();
    R.feld = R.eingabe[0] === "" ? 0 : 1;
    klack(.3, 1.6); mCtrl();
}
function pruefen(){
    const n = S.n, L = R.links, Rr = n - L;
    let ok, nein = [false, false];
    if (S.mmodus === "deckel"){ const i = R.deckel === "l" ? 0 : 1, soll = i ? Rr : L; ok = +R.eingabe[i] === soll; nein[i] = !ok; }
    else { nein = [+R.eingabe[0] !== L, +R.eingabe[1] !== Rr]; ok = !nein[0] && !nein[1]; }
    if (ok){
        R.phase = "fertig"; ding(); belohnen();
        if (!R.falsch) punkt(0);
        if (S.mmodus === "deckel"){ deckelAuf(); R.antwort = `Richtig! Unter dem Deckel ${R.deckel === "l" ? (L === 1 ? "liegt" : "liegen") : (Rr === 1 ? "liegt" : "liegen")} ${R.deckel === "l" ? L : Rr}.`; }
        else R.antwort = `Richtig! ${n} = ${L} + ${Rr}`;
        R.antwortKl = "ok";
        if (S.mmodus === "haus") hausEintragen(L, false);
        mCtrl(); mHaus();
        return;
    }
    if (!R.falsch){ R.falsch = true; punkt(1); }
    hmm();
    R.antwort = ""; mCtrl();
    const c = buehne.querySelector("#sbCtrl");
    nein.forEach((x, i) => { if (x){ const f = c.querySelector(`[data-feld="${i}"]`); if (f){ f.classList.add("nein"); f.textContent = R.eingabe[i]; } } });
    const fr = c.querySelector("#sbFrage"); fr.className = "sb-frage nein"; fr.textContent = "Noch nicht. Zählt noch einmal – tippt die Plättchen an, dann bekommen sie Nummern.";
    setTimeout(() => { nein.forEach((x, i) => { if (x) R.eingabe[i] = ""; }); R.feld = nein[0] ? 0 : 1; if (R.phase === "frage") { mCtrl(); const f2 = buehne.querySelector("#sbFrage"); if (f2){ f2.className = "sb-frage nein"; f2.textContent = "Noch nicht. Zählt noch einmal – tippt die Plättchen an, dann bekommen sie Nummern."; } } }, 1100);
}
function ordnen(){
    if (R.phase !== "frage" && R.phase !== "fertig") return;
    const merk = S.ordnen; S.ordnen = true;
    const vorher = R.pl.map(p => [p.x, p.y]);
    zielPositionen(true);
    S.ordnen = merk;
    R.pl.forEach((p, i) => { p.x = vorher[i][0]; p.y = vorher[i][1]; });
    // Seiten bleiben gleich – nur neu legen
    const alt = R.phase; R.phase = "setzen"; P.setzStart = performance.now();
    R.pl.forEach(p => { p.fx = p.x; p.fy = p.y; p.gelandet = false; p.verz = Math.random() * 120; });
    R.nachSetzen = alt; starten();
}

/* ---------- Zahlenhaus ---------- */
function hausZeilen(){ const n = S.n, z = []; for (let i = S.mitNull ? 0 : 1; i <= (S.mitNull ? n : n - 1); i++) z.push(i); return z; }
function hausEintragen(L, ueberlegt){
    const neu = !R.haus.has(L);
    R.haus.add(L);
    R.letzteZeile = L; R.ueberlegt = R.ueberlegt || new Set(); if (ueberlegt) R.ueberlegt.add(L);
    const tausch = neu && L !== S.n - L && R.haus.has(S.n - L);
    R.hausInfo = neu ? (tausch ? `Tauschaufgabe! <b>${L} + ${S.n - L}</b> und <b>${S.n - L} + ${L}</b>` : `Neu im Haus: <b>${L} + ${S.n - L}</b>`) : `<b>${L} + ${S.n - L}</b> wohnt schon im Haus. Nochmal schütteln!`;
    R.tausch = tausch ? [L, S.n - L] : null;
    if (hausZeilen().every(i => R.haus.has(i)) && !R.alleDa){ R.alleDa = true; setTimeout(() => { tada(); feiern(); belohnen(); }, 450); }
}
function mHaus(){
    const h = buehne.querySelector("#sbHaus"); if (!h) return;
    const n = S.n, zeilen = hausZeilen(), gefunden = zeilen.filter(i => R.haus.has(i)).length;
    h.innerHTML = `<div class="dach"><svg viewBox="0 0 300 130" aria-hidden="true"><path d="M8 124 L150 10 L292 124 Z" fill="#c0453a" stroke="#8a2a22" stroke-width="5" stroke-linejoin="round"/><path d="M40 112 L150 26 L260 112" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="6"/><rect x="210" y="30" width="26" height="46" fill="#8a5a2e" stroke="#5e3a1a" stroke-width="3"/></svg><b>${n}</b></div>
        <table>${zeilen.map(i => { const da = R.haus.has(i), cls = [da ? "" : "leer", R.denk === i ? "denk" : "", R.letzteZeile === i && da ? "neu" : "", R.ueberlegt && R.ueberlegt.has(i) ? "ueberlegt" : "", R.tausch && R.tausch.includes(i) ? "tausch" : ""].join(" ");
            return `<tr class="${cls}" data-zeile="${i}"><td class="${S.wenden ? "r" : ""}">${da ? i : "·"}</td><td class="${S.wenden ? "b" : ""}">${da ? n - i : "·"}</td></tr>`; }).join("")}</table>
        <div class="info">${R.alleDa ? `🎉 <b>Alle ${zeilen.length} gefunden!</b> Das Haus ist voll.<br><button class="sb-k2" data-a="zufallzahl" style="margin:10px 0 4px">🎲 Neue Zahl</button>` : (R.hausInfo || `Schüttelt, bis alle <b>${zeilen.length}</b> Zerlegungen im Haus wohnen.`)}<br><span style="color:#9aa59f">${gefunden} von ${zeilen.length} · leere Zeile antippen = selbst überlegen</span></div>`;
    R.letzteZeile = null;
}
function denkStart(i){
    if (R.haus.has(i) || R.phase === "schuetteln" || R.phase === "setzen") return;
    R.denk = i; R.falsch = false; R.eingabe = ["", ""]; R.feld = 1;
    mCtrl(); mHaus();
}
function denkAntwort(z){
    const k = R.denk, soll = S.n - k;
    if (+z === soll){
        ding(); belohnen(); if (!R.falsch) punkt(0);
        R.denk = null; hausEintragen(k, true); R.antwort = `Richtig! ${S.n} = ${k} + ${soll}`; R.antwortKl = "ok";
        const alt = R.phase; R.phase = alt === "frage" ? "frage" : alt; mCtrl(); mHaus();
        const fr = buehne.querySelector("#sbFrage"); if (fr){ fr.className = "sb-frage ok"; fr.textContent = R.antwort; }
        return;
    }
    if (!R.falsch){ R.falsch = true; punkt(1); }
    hmm();
    R.eingabe[1] = String(z); mCtrl();
    const f = buehne.querySelector('[data-feld="1"]'); if (f){ f.classList.add("nein"); f.textContent = z; }
    const fr = buehne.querySelector("#sbFrage"); if (fr){ fr.className = "sb-frage nein"; fr.textContent = `${k} + ${z} sind nicht ${S.n}. Probiert es noch einmal!`; }
    setTimeout(() => { R.eingabe[1] = ""; if (R.denk != null) mCtrl(); }, 1100);
}

/* =====================================================================
   DEUTSCH
   ===================================================================== */
const ZIEHER = {};
function dListe(){
    if (S.kl === "eigene"){
        return S.eigene[S.dmodus].split(/\n/).map(x => x.trim()).filter(Boolean);
    }
    const l = WOERTER[S.dmodus][S.kl];
    return [...new Set(l)];
}
function dNaechstes(){
    const key = S.dmodus + S.kl + (S.kl === "eigene" ? S.eigene[S.dmodus] : "");
    let z = ZIEHER[key];
    if (!z || !z.rest.length){ const l = dListe(); z = ZIEHER[key] = { rest: mischen(l) }; if (R.d && l.length > 1 && z.rest[z.rest.length - 1] === R.d.roh) z.rest.unshift(z.rest.pop()); }
    return z.rest.pop();
}
function silbenVon(wort){
    if (wort.includes("-")) return wort.split("-");
    if (window.LT_SILBEN && window.LT_SILBEN.trennen) return window.LT_SILBEN.trennen(wort);
    return [wort];
}
function dAufgabe(roh){
    if (!roh) return null;
    const [text, raetsel] = roh.split("|").map(x => (x || "").trim());
    const gross = s => S.gross ? s.toUpperCase().replace(/ß/g, "ẞ") : s;
    const d = { roh, raetsel: raetsel || "", teile: [], farben: [], wort: "" };
    if (S.dmodus === "saetze"){
        d.teile = text.replace(/-/g, "").split(/\s+/).filter(Boolean).map(gross);
        d.wort = d.teile.join(" ");
    } else {
        const sil = silbenVon(text.replace(/\s+/g, ""));
        d.wort = gross(sil.join(""));
        if (S.dmodus === "silben"){ d.teile = sil.map(gross); d.farben = sil.map((_, i) => i % 2 ? "u" : "g"); }
        else { d.teile = [...d.wort]; sil.forEach((s, i) => { for (let k = 0; k < s.length; k++) d.farben.push(i % 2 ? "u" : "g"); }); }
    }
    return d;
}
function teilHtml(t){
    if (S.dmodus !== "saetze" || !S.farben) return esc(t);
    const m = /^(.*?)([.!?,]?)$/.exec(t), w = m[1], z = m[2];
    const sil = window.LT_SILBEN && window.LT_SILBEN.trennen ? window.LT_SILBEN.trennen(w) : [w];
    return sil.map((s, i) => `<span class="${i % 2 ? "u" : "g"}">${esc(s)}</span>`).join("") + esc(z);
}

function dAufbauen(){
    buehne.innerHTML = `<div class="sb-d ${S.dmodus} ${S.farben ? "farbig" : ""}" id="sbD">
        <div class="sb-oben"><div class="sb-tipp" id="sbTipp" hidden></div><div class="sb-zeile" id="sbZeile"></div>
          <div class="sb-frage" id="sbDFrage"></div>
          <div class="sb-aktion"><button class="sb-schuettel" data-a="dschuetteln">${SCHUETTEL_ICON} Schütteln</button>
            <button class="sb-k2" data-a="raetsel" id="sbRaetselK">💡 Rätsel</button><button class="sb-k2" data-a="hilfe">🪄 Hilfe</button></div></div>
        <div class="sb-tisch" id="sbTisch">
          <div class="sb-dbox" id="sbDBox" data-a="dschuetteln">${kleineBox()}</div>
          <div class="sb-fertig" id="sbDFertig"><b></b><button class="sb-schuettel" data-a="dschuetteln">${SCHUETTEL_ICON} Nächstes</button></div>
        </div></div>`;
    R.d = null;
    dRunde(true);
}
function kleineBox(){
    return `<svg viewBox="0 0 300 190" aria-hidden="true">
      <defs><linearGradient id="sbHolz2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecc78e"/><stop offset="1" stop-color="#c9955a"/></linearGradient>
      <linearGradient id="sbInnen2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2e"/><stop offset="1" stop-color="#c79a62"/></linearGradient></defs>
      <ellipse cx="150" cy="178" rx="140" ry="12" fill="#5b3a14" opacity=".18"/>
      <path d="M22 60 L278 60 L262 172 Q260 180 250 180 L50 180 Q40 180 38 172 Z" fill="url(#sbHolz2)" stroke="#8a5a2e" stroke-width="3"/>
      <path d="M40 92 L260 92 M44 124 L256 124 M47 154 L253 154" stroke="#7a4a1e" stroke-opacity=".18" stroke-width="2"/>
      <path d="M22 60 L278 60 L268 44 Q266 38 258 38 L42 38 Q34 38 32 44 Z" fill="url(#sbInnen2)" stroke="#8a5a2e" stroke-width="3"/>
      <rect x="132" y="104" width="36" height="20" rx="6" fill="#fff4dc" stroke="#8a5a2e" stroke-width="2.5"/>
      <text x="150" y="119" text-anchor="middle" font-family="Andika,Nunito,sans-serif" font-weight="700" font-size="14" fill="#8a5a2e">Aa</text>
    </svg>`;
}
function dGroesse(){
    const d = R.d, zeile = buehne.querySelector("#sbZeile"), D = buehne.querySelector("#sbD");
    if (!d || !zeile) return;
    const w = Math.max(280, buehne.clientWidth - 40), h = buehne.clientHeight;
    let fs;
    if (S.dmodus === "buchstaben") fs = w / (d.teile.length * 1.32 + .6);
    else if (S.dmodus === "silben") fs = w / (d.wort.length * .62 + d.teile.length * 1.0 + .6);
    else fs = Math.min(w / 7, 70);
    fs = Math.max(24, Math.min(fs, h * .11, S.dmodus === "buchstaben" ? 92 : 80));
    D.style.setProperty("--fs", fs.toFixed(0) + "px");
}
function dRunde(sofort){
    const roh = dNaechstes(), d = dAufgabe(roh);
    const zeile = buehne.querySelector("#sbZeile"), tisch = buehne.querySelector("#sbTisch");
    buehne.querySelector("#sbDFertig").classList.remove("an");
    tisch.querySelectorAll(".sb-teil").forEach(t => t.remove());
    zeile.classList.remove("geloest");
    R.falsch = false; R.hilfe = false;
    if (!d){ R.d = null; zeile.innerHTML = ""; dFrage("Hier stehen noch keine eigenen Wörter. Im Menü (Regler oben rechts) eintragen.", ""); return; }
    R.d = d;
    zeile.innerHTML = d.teile.map((_, i) => `<div class="sb-slot" data-slot="${i}" ${d.farben[i] ? `data-f="${d.farben[i]}"` : ""}></div>`).join("");
    dGroesse();
    const tipp = buehne.querySelector("#sbTipp"); tipp.hidden = true; tipp.textContent = d.raetsel;
    buehne.querySelector("#sbRaetselK").hidden = !d.raetsel;
    // Teile: gemischt – nie schon in der richtigen Reihenfolge
    let reihe = d.teile.map((t, i) => ({ t, i })), n = 0;
    do reihe = mischen(reihe); while (d.teile.length > 1 && reihe.map(x => x.t).join("\u0001") === d.teile.join("\u0001") && n++ < 20);
    reihe.forEach((x, k) => {
        const t = document.createElement("div");
        t.className = "sb-teil weg"; t.innerHTML = teilHtml(x.t); t.dataset.t = x.t; t._nr = k;
        tisch.appendChild(t);
    });
    dFrage(S.dmodus === "saetze" ? "Welcher Satz steckt in der Box? Tippt die Wörter der Reihe nach an." : S.dmodus === "silben" ? "Welches Wort steckt in der Box? Tippt die Silben der Reihe nach an." : "Welches Wort steckt in der Box? Tippt die Buchstaben der Reihe nach an.", "");
    requestAnimationFrame(() => dVerteilen(true, sofort));
}
function dFrage(t, kl){ const f = buehne.querySelector("#sbDFrage"); if (f){ f.textContent = t; f.className = "sb-frage " + (kl || ""); } }
function boxMitte(){
    const tisch = buehne.querySelector("#sbTisch"), b = buehne.querySelector("#sbDBox");
    const tr = tisch.getBoundingClientRect(), br = b.getBoundingClientRect();
    return { x: br.left - tr.left + br.width / 2, y: br.top - tr.top + br.height * .45, r: br, t: tr };
}
function dVerteilen(ausDerBox, sofort){
    const tisch = buehne.querySelector("#sbTisch"); if (!tisch) return;
    const teile = [...tisch.querySelectorAll(":scope > .sb-teil")];
    const tw = tisch.clientWidth, th = tisch.clientHeight, m = boxMitte();
    const boxR = { x: m.r.left - m.t.left - 10, y: m.r.top - m.t.top - 10, w: m.r.width + 20, h: m.r.height + 20 };
    const platz = [boxR];
    teile.forEach((t, k) => {
        const w = t.offsetWidth, h = t.offsetHeight;
        let best = null, bestAbst = -Infinity;
        for (let v = 0; v < 220; v++){
            const x = 8 + Math.random() * Math.max(1, tw - w - 16), y = 6 + Math.random() * Math.max(1, th - h - 12);
            let min = Infinity;
            for (const p of platz){
                const dx = Math.max(0, p.x - (x + w), x - (p.x + p.w)), dy = Math.max(0, p.y - (y + h), y - (p.y + p.h));
                min = Math.min(min, dx === 0 && dy === 0 ? -1 : Math.hypot(dx, dy));
            }
            if (min > bestAbst){ bestAbst = min; best = { x, y, w, h }; if (min > 26) break; }
        }
        platz.push(best);
        t._x = best.x; t._y = best.y; t._rot = (Math.random() * 16 - 8).toFixed(1);
        const ziel = `translate(${best.x.toFixed(0)}px, ${best.y.toFixed(0)}px) rotate(${t._rot}deg)`;
        if (ausDerBox){
            t.style.transition = "none";
            t.style.transform = `translate(${(m.x - w / 2).toFixed(0)}px, ${(m.y - h / 2).toFixed(0)}px) scale(.3)`;
            t.classList.add("weg");
            void t.offsetWidth;
            t.style.transition = "";
            setTimeout(() => { t.classList.remove("weg"); t.style.transform = ziel; if (!sofort) setTimeout(plopp, 380); }, sofort ? 40 * k : 90 * k + 60);
        } else t.style.transform = ziel;
    });
}
function dNeuVerteilen(){
    if (!R.d) return;
    dGroesse();
    requestAnimationFrame(() => {
        const tisch = buehne.querySelector("#sbTisch"); if (!tisch) return;
        tisch.querySelectorAll(":scope > .sb-teil").forEach(t => { t.style.transition = "none"; });
        dVerteilen(false, true);
        requestAnimationFrame(() => tisch.querySelectorAll(":scope > .sb-teil").forEach(t => { t.style.transition = ""; }));
    });
}
/* FLIP: Teil an einen neuen Ort im DOM bringen und dorthin gleiten lassen */
function flieg(t, aendern, zielTransform){
    const a = t.getBoundingClientRect();
    aendern();
    t.style.transition = "none"; t.style.transform = zielTransform || "none";
    const b = t.getBoundingClientRect();
    t.style.transform = `translate(${(a.left - b.left).toFixed(1)}px, ${(a.top - b.top).toFixed(1)}px) ${zielTransform || ""}`;
    void t.offsetWidth;
    t.style.transition = "";
    t.style.transform = zielTransform || "none";
}
function teilTippen(t){
    if (!R.d || buehne.querySelector("#sbZeile").classList.contains("geloest")) return;
    ac();
    const slot = t.parentElement.classList.contains("sb-slot") ? t.parentElement : null;
    if (slot){ zurueckAufTisch(t); return; }
    const frei = buehne.querySelector("#sbZeile .sb-slot:not(.voll)"); if (!frei) return;
    inSlot(t, frei);
    plopp();
    if (!buehne.querySelector("#sbZeile .sb-slot:not(.voll)")) setTimeout(dPruefen, 420);
}
function inSlot(t, slot){
    flieg(t, () => { slot.appendChild(t); slot.classList.add("voll"); }, "none");
    t.classList.remove("nein");
}
function zurueckAufTisch(t){
    const slot = t.parentElement, tisch = buehne.querySelector("#sbTisch");
    const ziel = `translate(${(t._x || 20).toFixed(0)}px, ${(t._y || 20).toFixed(0)}px) rotate(${t._rot || 0}deg)`;
    flieg(t, () => { tisch.appendChild(t); slot.classList.remove("voll"); }, ziel);
    t.classList.remove("nein");
    klack(.3, 1.3);
}
function dPruefen(){
    const d = R.d; if (!d) return;
    const slots = [...buehne.querySelectorAll("#sbZeile .sb-slot")];
    const ist = slots.map(s => s.firstElementChild ? s.firstElementChild.dataset.t : null);
    if (ist.some(x => x == null)) return;
    const ok = ist.every((x, i) => x === d.teile[i]);
    if (ok){
        slots.forEach(s => s.firstElementChild.classList.add("ok"));
        setTimeout(() => {
            const zl = buehne.querySelector("#sbZeile"); zl.classList.add("geloest");
            if (S.dmodus !== "saetze"){   // aus den Kärtchen wird ein ganzes Wort
                let k = 0; const farb = d.farben;
                const html = S.dmodus === "silben" ? d.teile.map((t, i) => `<span class="${farb[i]}">${esc(t)}</span>`).join("") : [...d.wort].map(c => `<span class="${farb[k++] || ""}">${esc(c)}</span>`).join("");
                setTimeout(() => { if (R.d === d) zl.innerHTML = `<div class="sb-ganz">${html}</div>`; }, 280);
            }
            ding(); belohnen(); if (!R.falsch && !R.hilfe) punkt(0);
            dFrage(S.dmodus === "saetze" ? "Richtig! Lest den Satz gemeinsam vor." : "Richtig! Lest das Wort gemeinsam vor.", "ok");
            sprechen(d.wort.replace(/ẞ/g, "ß").toLowerCase().replace(/^./, c => c.toUpperCase()));
            const f = buehne.querySelector("#sbDFertig"); f.querySelector("b").textContent = "🎉 Super!";
            setTimeout(() => { if (R.d === d) f.classList.add("an"); }, 1600);
        }, 350);
        return;
    }
    if (!R.falsch){ R.falsch = true; punkt(1); }
    hmm();
    dFrage(S.dmodus === "saetze" ? "Der Satz stimmt noch nicht. Die roten Wörter wandern zurück." : "Das stimmt noch nicht. Die roten Teile wandern zurück.", "nein");
    slots.forEach((s, i) => { const t = s.firstElementChild; if (ist[i] !== d.teile[i]) t.classList.add("nein"); else t.classList.add("ok"); });
    setTimeout(() => {
        slots.forEach((s, i) => { const t = s.firstElementChild; if (t && ist[i] !== d.teile[i]) zurueckAufTisch(t); else if (t) t.classList.remove("ok"); });
    }, 1000);
}
function dHilfe(){
    const d = R.d; if (!d || buehne.querySelector("#sbZeile").classList.contains("geloest")) return;
    ac();
    const slots = [...buehne.querySelectorAll("#sbZeile .sb-slot")];
    const i = slots.findIndex((s, k) => !s.firstElementChild || s.firstElementChild.dataset.t !== d.teile[k]);
    if (i < 0) return;
    const s = slots[i];
    if (s.firstElementChild) zurueckAufTisch(s.firstElementChild);
    const tisch = buehne.querySelector("#sbTisch");
    let t = [...tisch.querySelectorAll(":scope > .sb-teil")].find(x => x.dataset.t === d.teile[i]);
    if (!t){ // steht an einer falschen Stelle in der Zeile
        const k = slots.findIndex((x, j) => j > i && x.firstElementChild && x.firstElementChild.dataset.t === d.teile[i]);
        if (k >= 0){ t = slots[k].firstElementChild; zurueckAufTisch(t); }
    }
    if (!t) return;
    R.hilfe = true;
    setTimeout(() => { inSlot(t, s); t.classList.add("ok"); plopp(); setTimeout(() => { if (!buehne.querySelector("#sbZeile.geloest")) t.classList.remove("ok"); }, 700); if (!buehne.querySelector("#sbZeile .sb-slot:not(.voll)")) setTimeout(dPruefen, 420); }, 260);
}
function dSchuetteln(){
    const box = buehne.querySelector("#sbDBox"); if (!box || box.classList.contains("ruettel")) return;
    ac();
    const tisch = buehne.querySelector("#sbTisch"), m = boxMitte();
    // alte Teile zurück in die Box
    buehne.querySelectorAll(".sb-teil").forEach(t => {
        flieg(t, () => { tisch.appendChild(t); }, `translate(${(t._x || 0).toFixed(0)}px, ${(t._y || 0).toFixed(0)}px) rotate(${t._rot || 0}deg)`);
        requestAnimationFrame(() => { t.style.transform = `translate(${(m.x - t.offsetWidth / 2).toFixed(0)}px, ${(m.y - t.offsetHeight / 2).toFixed(0)}px) scale(.3)`; t.classList.add("weg"); });
    });
    buehne.querySelectorAll("#sbZeile .sb-slot").forEach(s => s.classList.remove("voll"));
    buehne.querySelector("#sbDFertig").classList.remove("an");
    box.classList.remove("ruettel"); void box.offsetWidth; box.classList.add("ruettel");
    dFrage("Es klappert …", "");
    const t0 = performance.now(); (function rassel(){ if (performance.now() - t0 < 820){ klack(.3 + Math.random() * .4, .8 + Math.random() * .5); setTimeout(rassel, 28 + Math.random() * 40); } })();
    setTimeout(() => { box.classList.remove("ruettel"); dRunde(false); }, 900);
}

/* ---------- Konfetti ---------- */
function feiern(){
    const c = konfetti, ctx = c.getContext("2d"), w = c.width = el.clientWidth, h = c.height = el.clientHeight;
    const F = ["#d9a23f", "#557428", "#e2352b", "#1f6fe0", "#f2c14e", "#8bc34a", "#ffffff"];
    const t = Array.from({ length: 140 }, () => ({ x: w / 2 + (Math.random() - .5) * w * .3, y: h * .45, vx: (Math.random() - .5) * 900, vy: -300 - Math.random() * 700, r: 5 + Math.random() * 6, a: Math.random() * 6, va: (Math.random() - .5) * 12, f: F[Math.floor(Math.random() * F.length)] }));
    const s = performance.now(); let l = s;
    (function lauf(j){
        const dt = Math.min(.033, (j - l) / 1000); l = j;
        ctx.clearRect(0, 0, w, h);
        t.forEach(p => { p.vy += 900 * dt; p.vx *= .99; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.f; ctx.fillRect(-p.r, -p.r * .45, p.r * 2, p.r * .9); ctx.restore(); });
        if (j - s < 2600) requestAnimationFrame(lauf); else ctx.clearRect(0, 0, w, h);
    })(s);
}

/* ---------- Menü ---------- */
function menue(){
    const m = el.querySelector("#sbMenue"), g = window.tbGegner ? window.tbGegner() : "ella";
    const reihe = (titel, key, opts) => `<h4>${titel}</h4><div class="sb-reihe">${opts.map(([v, t]) => `<button data-set="${key}" data-v="${v}" class="${String(S[key]) === String(v) ? "an" : ""}">${t}</button>`).join("")}</div>`;
    let h = "";
    if (S.fach === "mathe"){
        h += reihe("Plättchen", "wenden", [[true, "rot / blau (Wendeplättchen)"], [false, "alle rot"]]);
        h += reihe("Nach dem Schütteln", "ordnen", [[false, "verstreut liegen lassen"], [true, "in Fünferreihen ordnen"]]);
        h += reihe("Zahlenhaus", "mitNull", [[true, "mit 0 (0 + 7)"], [false, "ohne 0"]]);
    } else {
        h += reihe("Silbenfarben", "farben", [[true, "blau / rot"], [false, "aus"]]);
        h += reihe("Schrift", "gross", [[false, "normal"], [true, "GROSSBUCHSTABEN"]]);
        h += reihe("Nach dem Lösen", "vorlesen", [[true, "Wort vorlesen"], [false, "nicht vorlesen"]]);
        h += `<h4>Eigene ${D_NAME[S.dmodus]}</h4><textarea id="sbEigene" placeholder="${S.dmodus === "saetze" ? "Ein Satz pro Zeile" : "Ein Wort pro Zeile"}">${esc(S.eigene[S.dmodus])}</textarea>
            <p>${S.dmodus === "saetze" ? "Ein Satz pro Zeile, mit Punkt am Ende." : S.dmodus === "silben" ? "Ein Wort pro Zeile, mit Bindestrich in Silben geteilt: <b>Ro-bo-ter</b>. Ohne Bindestrich wird automatisch getrennt." : "Ein Wort pro Zeile."} Ein Rätsel als Tipp geht mit <b>|</b>: <b>Sofa|Darauf sitzt man.</b> Wählt dann oben „Eigene“.</p>`;
    }
    h += reihe("Klang", "klang", [[true, "an"], [false, "aus"]]);
    h += reihe("Punkte zählen", "punkte", [[true, "an"], [false, "aus"]]);
    if (window.TB_GEGNER) h += `<h4>Wer spielt?</h4><div class="sb-reihe">${["ella", "teams"].filter(k => window.TB_GEGNER[k]).map(k => `<button data-gegner="${k}" class="${g === k ? "an" : ""}">${window.TB_GEGNER[k][2]}</button>`).join("")}<button data-a="punkte0">Punkte auf 0</button></div>`;
    h += `<p style="margin-top:12px">Schütteln geht auch so: Box antippen, Box mit dem Finger hin und her ziehen – oder auf dem Tablet das Gerät schütteln. In Mathe: Plättchen antippen, dann bekommen sie Nummern zum Mitzählen.</p>`;
    m.innerHTML = h;
}
function eingabe(e){
    if (e.target.id === "sbEigene"){ S.eigene[S.dmodus] = e.target.value; merken(); clearTimeout(eingabe.t); if (S.kl === "eigene") eingabe.t = setTimeout(() => dRunde(true), 700); }
}

/* ---------- Klicks ---------- */
function klick(e){
    const tl = e.target.closest(".sb-teil");
    if (tl && buehne.contains(tl)){ teilTippen(tl); return; }
    const zeile = e.target.closest("tr[data-zeile]");
    if (zeile){ denkStart(+zeile.dataset.zeile); return; }
    const t = e.target.closest("button, [data-a]");
    const menueEl = el.querySelector("#sbMenue");
    if (!t){ if (!e.target.closest("#sbMenue")) menueEl.classList.remove("an"); return; }
    if (!t.closest("#sbMenue") && t.dataset.a !== "menue") menueEl.classList.remove("an");
    if (t.dataset.fach){ S.fach = t.dataset.fach; merken(); return zeigen(); }
    if (t.dataset.mmodus){ S.mmodus = t.dataset.mmodus; merken(); return zeigen(); }
    if (t.dataset.dmodus){ S.dmodus = t.dataset.dmodus; merken(); return zeigen(); }
    if (t.dataset.kl){ S.kl = t.dataset.kl; merken(); if (S.kl === "eigene" && !S.eigene[S.dmodus].trim()){ leisteZeichnen(); dAufbauen(); menueEl.classList.add("an"); return; } return zeigen(); }
    if (t.dataset.n){ S.n = Math.max(2, Math.min(20, S.n + +t.dataset.n)); merken(); leisteZeichnen(); return mAufbauen(); }
    if (t.dataset.zahl != null){ return zahlTippen(+t.dataset.zahl); }
    if (t.dataset.feld != null){ if (R.phase === "frage"){ R.feld = +t.dataset.feld; mCtrl(); } return; }
    if (t.dataset.gegner){ if (window.tbGegner) window.tbGegner(t.dataset.gegner); R.punkte = [0, 0]; standZeigen(); return menue(); }
    if (t.dataset.set){
        const k = t.dataset.set, v = t.dataset.v === "true" ? true : t.dataset.v === "false" ? false : t.dataset.v;
        S[k] = v; merken(); menue(); standZeigen();
        if (k === "wenden" && S.fach === "mathe"){ farbenSetzen(false); starten(); mCtrl(); mHaus(); }
        if (k === "mitNull"){ R.alleDa = hausZeilen().every(i => R.haus.has(i)); mHaus(); }
        if (k === "farben") { const D = buehne.querySelector("#sbD"); if (D) D.classList.toggle("farbig", S.farben); buehne.querySelectorAll(".sb-teil").forEach(x => { x.innerHTML = teilHtml(x.dataset.t); }); }
        if (k === "gross" && S.fach === "deutsch") dRunde(true);
        return;
    }
    const a = t.dataset.a;
    if (a === "zu") return schliessen();
    if (a === "voll") return (window.vollbild ? window.vollbild() : null);
    if (a === "menue"){ const ls = el.querySelector(".sb-leiste"); menueEl.style.top = (ls.offsetHeight + 4) + "px"; return menueEl.classList.toggle("an"); }
    if (a === "punkte0"){ R.punkte = [0, 0]; return standZeigen(); }
    if (a === "schuetteln") return schuetteln(true);
    if (a === "ordnen") return ordnen();
    if (a === "zufallzahl"){ let n; do n = zuf(3, S.n > 10 ? 20 : 10); while (n === S.n); S.n = n; merken(); leisteZeichnen(); return mAufbauen(); }
    if (a === "dschuetteln") return dSchuetteln();
    if (a === "raetsel"){ const tp = buehne.querySelector("#sbTipp"); tp.hidden = !tp.hidden; return; }
    if (a === "hilfe") return dHilfe();
}


/* ---------- Öffnen / Schließen ---------- */
function zeigen(){
    cancelAnimationFrame(raf); P.laeuft = false; P.bx = P.by = P.rot = 0;
    leisteZeichnen();
    if (S.fach === "mathe") mAufbauen(); else dAufbauen();
    history.replaceState(null, "", S.fach === "deutsch" ? "#schuettelbox-deutsch" : "#schuettelbox");
}
function oeffnen(fach){
    aufbauen();
    if (fach === "mathe" || fach === "deutsch") S.fach = fach;
    el.classList.add("an");
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "none";
    zeigen();
}
function schliessen(){
    el.classList.remove("an");
    cancelAnimationFrame(raf); P.laeuft = false;
    try { speechSynthesis.cancel(); } catch (x) {}
    const ue = document.getElementById("uebersicht"); if (ue) ue.style.display = "";
    history.replaceState(null, "", location.pathname + location.search);
}
window.tafelSchuettelbox = { oeffnen, schliessen, _S: S, _R: R, _WOERTER: WOERTER, _schuetteln: () => schuetteln(true) };
document.addEventListener("DOMContentLoaded", () => {
    if (location.hash === "#schuettelbox") oeffnen("mathe");
    else if (location.hash === "#schuettelbox-deutsch") oeffnen("deutsch");
});
})();
