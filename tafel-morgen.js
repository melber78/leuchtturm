/* ============================================================
   Leuchtturm – Tafelbild „Guten Morgen!“ (Stundenanfang)
   Alles Wichtige für den Tag auf einen Blick: Begrüßung, Datum,
   Wetter, Stundenplan (Fach + Lehrkraft), was auspacken, was beachten.
   Klassenstufengerecht: Kl. 1/2 mit großen Bildern und wenig Text,
   Kl. 3/4 mit Uhrzeiten, vollem Datum und Temperaturen.
   Daten (Klassen, Stundenplan, Material, Hinweise) werden über
   tafelbilder-speichern.php im Leuchtturm gespeichert.
   ============================================================ */
"use strict";
(function () {

// Uhrzeit vom Server statt von der Tafel: Geht die Uhr des Tafel-PCs falsch, stimmt die Anzeige trotzdem.
// Startwert kommt mit der Seite, danach wird alle 15 Minuten über den Server nachgestellt.
let zeitVersatz = window.TAFEL_SERVERZEIT ? window.TAFEL_SERVERZEIT - window.TAFEL_GELADEN : 0;
const jetztD = () => new Date(Date.now() + zeitVersatz);
async function zeitAbgleichen(){
    try {
        const t0 = Date.now(), r = await fetch(location.pathname + "?zeit=" + t0, { method: "HEAD", cache: "no-store" }), t1 = Date.now();
        const hdr = r.headers.get("Date"); if (!hdr) return;
        const server = Date.parse(hdr) + 500;               // Date-Kopf hat nur ganze Sekunden
        if (!isNaN(server) && t1 - t0 < 3000) zeitVersatz = server - (t0 + t1) / 2;
    } catch (x) { /* offline: alter Wert bleibt */ }
}
zeitAbgleichen(); setInterval(zeitAbgleichen, 15 * 60 * 1000);

// Vorgaben – werden beim ersten Öffnen in die gespeicherten Daten übernommen und sind danach frei bearbeitbar
const DEF_FAECHER = {
    deutsch:   { n: "Deutsch", e: "📖", f: "#e2574c", m: ["fibel", "heft"] },
    mathe:     { n: "Mathe", e: "🔢", f: "#557428", m: ["mathebuch", "heft", "lineal"] },
    sachunterricht: { n: "Sachunterricht", e: "🌱", f: "#3f9a5a", m: [] },
    englisch:  { n: "Englisch", e: "🇬🇧", f: "#6c5ce7", m: ["heft"] },
    kunst:     { n: "Kunst", e: "🎨", f: "#e67e22", m: ["malkasten", "schere", "kleber"] },
    musik:     { n: "Musik", e: "🎵", f: "#c0398b", m: [] },
    religion:  { n: "Religion", e: "🕊️", f: "#8e7cc3", m: [] },
    lernangebot: { n: "Lernangebot", e: "🦉", f: "#2f6b50", m: [] },
    sozial:    { n: "Sozialtraining", e: "💛", f: "#d4a017", m: [] },
    foerder:   { n: "IFZ", e: "⭐", f: "#5b8def", m: [] },
    arbeitszeit: { n: "Arbeitszeit", e: "🗂️", f: "#607d8b", m: ["lernpfad"] },
    ueberraschung: { n: "Überraschungsstunde", e: "🎁", f: "#c2185b", m: [] },
    ausflug:   { n: "Ausflug", e: "🚌", f: "#ef6c00", m: ["trinkflasche", "fruehstueck"] },
    frei:      { n: "frei", e: "🏠", f: "#9aa5ad", m: [] },
};
const DEF_MATERIAL = {
    verhaltenshefter: { e: "🚦", n: "Verhaltenshefter" }, federmappe: { e: "✏️", n: "Federmappe" }, hausaufgabenheft: { e: "📔", n: "Hausaufgabenheft" }, postmappe: { e: "📨", n: "Postmappe" },
    ordner_gelb: { e: "📁", n: "Gelber Ordner", farbe: "#f4c430" }, ordner_rot: { e: "📁", n: "Roter Ordner", farbe: "#d63b30" }, ordner_schwarz: { e: "📁", n: "Schwarzer Ordner", farbe: "#2d2d2d" },
    lernpfad: { e: "🗺️", n: "Lernpfad" }, heft: { e: "📒", n: "Heft" }, fibel: { e: "📗", n: "Fibel" }, lesebuch: { e: "📖", n: "Lesebuch" }, mathebuch: { e: "📘", n: "Mathebuch" },
    arbeitsheft: { e: "📓", n: "Arbeitsheft" }, lineal: { e: "📏", n: "Lineal" }, schere: { e: "✂️", n: "Schere" }, kleber: { e: "🧴", n: "Kleber" }, malkasten: { e: "🎨", n: "Malkasten" },
    buntstifte: { e: "🖍️", n: "Buntstifte" }, sportbeutel: { e: "🎽", n: "Sportbeutel" }, trinkflasche: { e: "🥤", n: "Trinkflasche" }, fruehstueck: { e: "🍎", n: "Frühstück" },
    tablet: { e: "📱", n: "Tablet" }, woerterbuch: { e: "📕", n: "Wörterbuch" },
};
const DEF_IMMER = ["verhaltenshefter", "federmappe", "hausaufgabenheft"];
// Klasse 5–9: weitere Fächer, Material und Startklar-Listen
const SEK_FAECHER = {
    geschichte: { n: "Geschichte", e: "🏛️", f: "#8d6e63", m: ["hefter"] }, geografie: { n: "Geografie", e: "🌍", f: "#00897b", m: ["hefter", "atlas"] },
    biologie: { n: "Biologie", e: "🧬", f: "#43a047", m: ["hefter"] }, physik: { n: "Physik", e: "⚛️", f: "#3949ab", m: ["hefter", "taschenrechner"] },
    chemie: { n: "Chemie", e: "🧪", f: "#8e24aa", m: ["hefter"] }, informatik: { n: "Informatik", e: "💻", f: "#455a64", m: [] },
    ethik: { n: "Ethik", e: "🤝", f: "#7e57c2", m: ["hefter"] }, sport: { n: "Sport", e: "🏃", f: "#f4511e", m: ["sportzeug"] },
    technik: { n: "Technik", e: "🔧", f: "#6d4c41", m: [] }, wirtschaft: { n: "Wirtschaft", e: "📊", f: "#00838f", m: ["hefter"] },
    sozialkunde: { n: "Sozialkunde", e: "🗳️", f: "#5c6bc0", m: ["hefter"] }, lernbuero: { n: "Lernbüro", e: "🗂️", f: "#2f7d6d", m: ["lernpfad"] },
    hwi: { n: "HWi", e: "🍳", f: "#d9822b", m: ["hefter"] }, it: { n: "IT", e: "🖥️", f: "#37474f", m: [] }, lernwerkstatt: { n: "Lernwerkstatt", e: "🛠️", f: "#7b5ea7", m: [] }, klassenleiter: { n: "Klassenleiterstunde", e: "🗣️", f: "#78909c", m: [] },
};
const SEK_MATERIAL = { hefter: { e: "🗂️", n: "Hefter" }, taschenrechner: { e: "🧮", n: "Taschenrechner" }, geodreieck: { e: "📐", n: "Geodreieck" }, zirkel: { e: "⭕", n: "Zirkel" },
    atlas: { e: "🗺️", n: "Atlas" }, sportzeug: { e: "👟", n: "Sportzeug" }, laptop: { e: "💻", n: "Laptop" }, vokabelheft: { e: "📒", n: "Vokabelheft" } };
const SEK_IMMER = ["federmappe", "hausaufgabenheft"];
const SEK_TAGSTART = [{ e: "📵", t: "Handy aus und in die Tasche" }, { e: "🧥", t: "Jacke an den Haken" }, { e: "📔", t: "Hausaufgaben bereitlegen" }, { e: "🗓️", t: "Termine checken: Test? Abgabe?" }, { e: "🪑", t: "Platz frei – startklar sitzen" }];
const SEK_STUNDESTART = [{ e: "🧹", t: "Tisch frei bis auf das Material" }, { e: "📚", t: "Hefter und Material der Stunde raus" }, { e: "📵", t: "Handy weg" }, { e: "👀", t: "Ruhe – Blick nach vorn" }];
const SEK_ENDE = [{ e: "📔", t: "Hausaufgaben notieren" }, { e: "🧹", t: "Platz aufräumen, Stuhl hoch" }];
// In der letzten Stunde (abhakbar, bearbeitbar)
const DEF_ENDE = [{ e: "🚦", t: "Verhaltenshefter schreiben" }, { e: "✍️", t: "Verhaltenshefter von der Lehrkraft unterschreiben lassen" }, { e: "🧹", t: "Klassendienste erledigen" }];
// Startklar: Was die Kinder vor dem Tag bzw. vor jeder Stunde erledigen (abhakbar, bearbeitbar)
const DEF_TAGSTART = [{ e: "🧥", t: "Jacke aufhängen" }, { e: "🎒", t: "Ranzen an den Platz" }, { e: "🚦", t: "Verhaltenshefter auf den Tisch" }, { e: "📔", t: "Hausaufgaben rauslegen" }, { e: "🥤", t: "Trinkflasche hinstellen" }, { e: "🪑", t: "Leise hinsetzen und ankommen" }];
const DEF_STUNDESTART = [{ e: "🧹", t: "Tisch frei räumen" }, { e: "✏️", t: "Federmappe auf den Tisch" }, { e: "📚", t: "Material der Stunde bereitlegen" }, { e: "🤫", t: "Leise sein und nach vorn schauen" }];
// Bilder zum Auswählen (eigene Emojis kann man zusätzlich eintippen)
const ICONS = {
    "Schule": "✏️ 🖊️ 🖍️ 📏 📐 ✂️ 🧴 📒 📓 📔 📕 📗 📘 📙 📚 📖 📁 📂 🗂️ 📄 📝 📋 📌 📎 🎒 🧮 🔢 🔤 🗺️ 🌍 🖥️ 💻 📱 🎨 🖌️ 🎵 🎶 🥁 🎻 🔬 🧪 🧲 💡 🗓️ ⏰ 🕐 🔔 📢 🏫 🧑‍🏫 👩‍🏫 👨‍🏫 🚦 🦉 ⭐ 🌟 🏆 🥇 🎯",
    "Gesichter": "😀 😃 😄 😁 😊 🙂 😉 😍 🥰 🤩 😎 🤓 🤔 🤗 🤫 🤭 😮 😲 😴 🥱 😌 😐 😕 😟 😢 😭 😠 😡 😳 😨 😱 🤒 🤕 🥳 😇 🙃 🫡 👍 👎 👏 🙌 👋 ✋ 🖐️ 🙋 🤝 💪 ✌️ 🤞 👀 👂 ❤️ 💛 💚 💙 💜",
    "Tiere & Natur": "🐶 🐱 🐭 🐰 🦊 🐻 🐼 🦁 🐯 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🦆 🦉 🐝 🦋 🐞 🐢 🐟 🐬 🐳 🦔 🦒 🐘 🦓 🌱 🌳 🌲 🌷 🌻 🌹 🍂 🍁 ☀️ 🌤️ ⛅ ☁️ 🌧️ ❄️ ⛄ 🌈 ⚡ 🌙 ⭐",
    "Essen & Trinken": "🍎 🍏 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🥕 🥒 🥨 🥐 🍞 🧀 🥚 🥪 🍕 🍝 🥗 🍦 🍪 🧁 🍰 🥤 🧃 🥛 🍵 💧 🍽️ 🥄",
    "Sport & Freizeit": "⚽ 🏀 🏐 🎾 🏓 🏸 🥅 🤸 🏃 🚴 🏊 🧗 🛝 🎽 👟 🩳 🧢 🎮 🎲 🧩 🪁 🎈 🎉 🎁 🎂 🎭 🎬 🎤 🚌 🚗 🚲 🚂 ✈️ 🏕️",
    "Kleidung & Dinge": "🧥 🧤 🧣 👕 👖 👗 👟 🥾 🧦 🎒 ☂️ 🕶️ 👓 🪑 🛏️ 🧸 🧹 🧽 🧺 🗑️ ♻️ 🪟 🚪 🔑 🪴 🧼 🪥 🩹 💊 🧯 🔦 🕯️ 📦 🛒 💶 🪙",
    "Zeichen": "✅ ☑️ ✔️ ❌ ⛔ 🚫 ⚠️ ❗ ❓ ❕ ❔ ➡️ ⬅️ ⬆️ ⬇️ 🔁 🔄 ➕ ➖ ✖️ ➗ 🟢 🟡 🔴 🔵 🟣 🟠 ⚫ ⚪ 🔶 🔷 💬 💭 🗣️ 📣 🔇 🔈 🔊 🆕 🆗 🆒 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣"
};
const DEF_DIENSTE = [{ e: "🧽", n: "Tafeldienst" }, { e: "🧹", n: "Ordnungsdienst" }, { e: "🪴", n: "Blumendienst" }, { e: "📄", n: "Austeildienst" }, { e: "♻️", n: "Müll & Papier" }, { e: "🪟", n: "Fenster & Licht" }];
// Namen früherer Vorgabe-Fächer (falls sie noch im Stundenplan stehen)
const ALT_FAECHER = { sport: ["Sport", "⚽"], ethik: ["Ethik", "🤝"], werken: ["Werken", "🔨"], schwimmen: ["Schwimmen", "🏊"], klassenrat: ["Klassenrat", "🗣️"], wochenplan: ["Lernpfad", "🗺️"] };
let FAECHER = {}, MATERIAL = {};
const kopie = o => JSON.parse(JSON.stringify(o));
function fachInfo(key){ return FAECHER[key] || (ALT_FAECHER[key] ? { n: ALT_FAECHER[key][0], e: ALT_FAECHER[key][1], f: "#9aa5ad", m: [] } : { n: key, e: "📌", f: "#9aa5ad", m: [] }); }
// Bild für ein Ding: farbige Ordner als gezeichneter Ordner, sonst Emoji
function dingBild(key){
    const m = MATERIAL[key]; if (!m) return "❔";
    if (m.farbe) return `<svg class="mg-ordner" viewBox="0 0 64 52" aria-hidden="true"><path d="M3 9q0-5 5-5h16l6 6h26q5 0 5 5v29q0 5-5 5H8q-5 0-5-5z" fill="${esc(m.farbe)}" stroke="rgba(0,0,0,.35)" stroke-width="2"/><path d="M3 17h58v27q0 5-5 5H8q-5 0-5-5z" fill="${esc(m.farbe)}" stroke="rgba(0,0,0,.35)" stroke-width="2"/><rect x="10" y="24" width="18" height="10" rx="2" fill="rgba(255,255,255,.75)"/></svg>`;
    return esc(m.e || "❔");
}
const WETTER = {
    sonnig: ["☀️", "sonnig"], heiter: ["🌤️", "heiter"], wolkig: ["⛅", "wolkig"], bedeckt: ["☁️", "bewölkt"], nebel: ["🌫️", "neblig"],
    niesel: ["🌦️", "Nieselregen"], regen: ["🌧️", "Regen"], schnee: ["❄️", "Schnee"], gewitter: ["⛈️", "Gewitter"], wind: ["🌬️", "windig"],
};
// Buchstabe der Woche: Anlautbild (Bild + Wort)
const ANLAUT = { a: ["🐒", "Affe"], b: ["🍌", "Banane"], c: ["🤡", "Clown"], d: ["🦖", "Dino"], e: ["🦆", "Ente"], f: ["🐟", "Fisch"], g: ["🦒", "Giraffe"], h: ["🐇", "Hase"],
    i: ["🦔", "Igel"], j: ["🧥", "Jacke"], k: ["🐈", "Katze"], l: ["🦁", "Löwe"], m: ["🐭", "Maus"], n: ["👃", "Nase"], o: ["👂", "Ohr"], p: ["🐧", "Pinguin"], q: ["🪼", "Qualle"], qu: ["🪼", "Qualle"],
    r: ["🌹", "Rose"], s: ["☀️", "Sonne"], t: ["🍅", "Tomate"], u: ["🦉", "Uhu"], v: ["🐦", "Vogel"], w: ["🐋", "Wal"], x: ["🎷", "Saxofon"], y: ["🧘", "Yoga"], z: ["🦓", "Zebra"],
    "ä": ["🍏", "Äpfel"], "ö": ["🛢️", "Öl"], "ü": ["🎁", "Überraschung"], "ß": ["⚽", "Fußball"], au: ["🚗", "Auto"], ei: ["🥚", "Ei"], eu: ["🦉", "Eule"], ie: ["🐝", "Biene"],
    sch: ["🐑", "Schaf"], ch: ["🐉", "Drache"], sp: ["🕷️", "Spinne"], st: ["⭐", "Stern"], pf: ["🐴", "Pferd"], ck: ["🔔", "Glocke"], ng: ["💍", "Ring"], nk: ["🏦", "Bank"] };
const grossK = b => b === "ß" ? "" : b.charAt(0).toUpperCase() + b.slice(1);
// Wort mit hervorgehobenem Buchstaben
function wortMarkiert(wort, b){ const i = wort.toLowerCase().indexOf(b); return i < 0 ? esc(wort) : esc(wort.slice(0, i)) + `<em>${esc(wort.slice(i, i + b.length))}</em>` + esc(wort.slice(i + b.length)); }
const HINWEIS_ICONS = ["📢", "⚠️", "🎂", "✉️", "📝", "🏃", "🍎", "🎉", "🧑‍🏫", "🏫", "🚌", "⏰", "💡", "❤️"];
const TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
const TAGE_FARBE = ["#e2574c", "#557428", "#e67e22", "#3f9a5a", "#8e44ad", "#d4a017", "#e2574c"];
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const JAHRESZEIT = m => m <= 1 || m === 11 ? ["⛄", "Winter"] : m <= 4 ? ["🌷", "Frühling"] : m <= 7 ? ["🌻", "Sommer"] : ["🍂", "Herbst"];
// Unterrichtszeiten der Schule (Vorgabe für neue Klassen)
const ZEITEN = [["07:30", "08:10"], ["08:25", "09:05"], ["09:10", "09:50"], ["10:10", "10:50"], ["10:55", "11:35"], ["11:55", "12:35"], ["12:40", "13:20"]];
const PAUSEN = [{ nach: 1, name: "Frühstück", e: "🍎" }, { nach: 3, name: "Hofpause", e: "🛝" }, { nach: 5, name: "Hofpause / Mittag", e: "🍽️" }];
const ALT_ZEITEN = '[["07:45","08:30"],["08:35","09:20"],["09:40","10:25"],["10:30","11:15"],["11:35","12:20"],["12:25","13:10"]]';

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const neueId = () => Math.random().toString(36).slice(2, 9);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function kw(d){ const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const tag = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - tag); const j = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - j) / 864e5 + 1) / 7); }

function neueKlasse(name, stufe){
    if (stufe === "sek") { const k = neueKlasse(name, "34"); k.stufe = "sek"; k.immer = SEK_IMMER.slice(); k.v2 = true;
        k.tagStart = SEK_TAGSTART.map(x => Object.assign({ id: neueId() }, x)); k.stundeStart = SEK_STUNDESTART.map(x => Object.assign({ id: neueId() }, x));
        k.ende = SEK_ENDE.map(x => Object.assign({ id: neueId() }, x)); k.impuls = true; k.termine = [];
        k.pausen = [{ nach: 1, name: "Pause", e: "☕" }, { nach: 3, name: "Hofpause", e: "🚶" }, { nach: 5, name: "Mittagspause", e: "🍽️" }];
        k.material = { mathe: ["hefter", "taschenrechner", "geodreieck"], deutsch: ["hefter"], englisch: ["hefter", "vokabelheft"] }; return k; }
    return { id: neueId(), name: name || "1a", stufe: stufe || "12", lehrkraft: "", anrede: "", ort: { name: "Weißenfels", lat: 51.2, lon: 11.97 },
        zeiten: ZEITEN.map(z => z.slice()), pausen: PAUSEN.map(p => Object.assign({}, p)),
        plan: { 1: [], 2: [], 3: [], 4: [], 5: [] }, material: {}, extra: {}, immer: DEF_IMMER.slice(), hinweise: [] };
}
let D = window.TAFEL_DATEN && window.TAFEL_DATEN.morgen;
if (!D || !Array.isArray(D.klassen) || !D.klassen.length) {
    try { D = JSON.parse(localStorage.getItem("tb_morgen") || "null"); } catch (x) { D = null; }
}
if (!D || !Array.isArray(D.klassen) || !D.klassen.length) { const k = neueKlasse("1a", "12"); k.beispiel = true;
    k.plan = { 1: [{ f: "deutsch", l: "" }, { f: "mathe", l: "" }, { f: "sachunterricht", l: "" }, { f: "musik", l: "" }], 2: [{ f: "mathe", l: "" }, { f: "deutsch", l: "" }, { f: "kunst", l: "" }, { f: "kunst", l: "" }], 3: [{ f: "deutsch", l: "" }, { f: "mathe", l: "" }, { f: "musik", l: "" }, { f: "lernangebot", l: "" }], 4: [{ f: "mathe", l: "" }, { f: "deutsch", l: "" }, { f: "englisch", l: "" }, { f: "arbeitszeit", l: "" }], 5: [{ f: "deutsch", l: "" }, { f: "mathe", l: "" }, { f: "religion", l: "" }] };
    D = { klassen: [k], aktiv: k.id }; }
// Fächer und Material: einmal angelegt, danach gespeichert und bearbeitbar
if (!D.katalog || typeof D.katalog !== "object") D.katalog = {};
if (!D.katalog.faecher || Array.isArray(D.katalog.faecher)) D.katalog.faecher = kopie(DEF_FAECHER);
if (!D.katalog.material || Array.isArray(D.katalog.material)) D.katalog.material = kopie(DEF_MATERIAL);
FAECHER = D.katalog.faecher; MATERIAL = D.katalog.material;
// Fächer und Material für Klasse 5–9 einmal ergänzen
// Lernwerkstatt nachträglich ergänzen
if (!D.katalog.lw) { if (!FAECHER.lernwerkstatt) FAECHER.lernwerkstatt = kopie(SEK_FAECHER.lernwerkstatt); D.katalog.lw = true; }
// Überraschungsstunde nachträglich ergänzen
if (!D.katalog.ueb) { if (!FAECHER.ueberraschung) FAECHER.ueberraschung = kopie(DEF_FAECHER.ueberraschung); D.katalog.ueb = true; }
// HWi und IT nachträglich ergänzen
if (!D.katalog.hwi) { ["hwi", "it"].forEach(f => { if (!FAECHER[f]) FAECHER[f] = kopie(SEK_FAECHER[f]); }); D.katalog.hwi = true; }
// Lernbüro nachträglich ergänzen
if (!D.katalog.lb) { if (!FAECHER.lernbuero) FAECHER.lernbuero = kopie(SEK_FAECHER.lernbuero); D.katalog.lb = true; }
if (!D.katalog.sek) { Object.entries(SEK_FAECHER).forEach(([key, f]) => { if (!FAECHER[key]) FAECHER[key] = kopie(f); }); Object.entries(SEK_MATERIAL).forEach(([key, m]) => { if (!MATERIAL[key]) MATERIAL[key] = kopie(m); }); D.katalog.sek = true; }
if (!D.katalog.v2) { if (!MATERIAL.verhaltenshefter) MATERIAL.verhaltenshefter = kopie(DEF_MATERIAL.verhaltenshefter); D.katalog.v2 = true; }
// Frühere Namen umstellen (Federtasche → Federmappe, Wochenplan → Lernpfad, Lesezeit → Lernangebot)
const UMBENANNT = { federtasche: "federmappe", wochenplan: "lernpfad" };
D.klassen.forEach(k => {
    if (!Array.isArray(k.immer) || k.immer.join() === "federmappe,hausaufgabenheft,postmappe") k.immer = DEF_IMMER.slice();
    if (!k.v2 && k.stufe !== "sek") { if (!k.immer.includes("verhaltenshefter")) k.immer.unshift("verhaltenshefter"); k.v2 = true; }
    if (!Array.isArray(k.termine)) k.termine = [];
    if (!Array.isArray(k.ende)) k.ende = DEF_ENDE.map(x => Object.assign({ id: neueId() }, x));
    if (!Array.isArray(k.dienste)) k.dienste = [];
    if (!Array.isArray(k.tagStart)) k.tagStart = DEF_TAGSTART.map(x => Object.assign({ id: neueId() }, x));
    if (!Array.isArray(k.stundeStart)) k.stundeStart = DEF_STUNDESTART.map(x => Object.assign({ id: neueId() }, x));
    if (k.startZeigen === undefined) k.startZeigen = true;
    if (!k.aenderungen || Array.isArray(k.aenderungen)) k.aenderungen = Object.assign({}, k.aenderungen || {});
    const um = l => [...new Set((l || []).map(m => UMBENANNT[m] || m))].filter(m => MATERIAL[m]);
    if (k.material && !Array.isArray(k.material)) Object.keys(k.material).forEach(f => { k.material[f] = um(k.material[f]).filter(m => !k.immer.includes(m)); });
    if (k.extra && !Array.isArray(k.extra)) Object.keys(k.extra).forEach(t => { k.extra[t] = um(k.extra[t]); });
    Object.values(k.plan || {}).forEach(tag => (tag || []).forEach(st => { if (st && st.f === "lesen") st.f = "lernangebot"; }));
});
// Ältere Speicherungen: leere Objekte kamen als [] zurück – wieder zu Objekten machen
D.klassen.forEach(k => ["plan", "material", "extra", "wetterManuell"].forEach(f => { if (!k[f] || Array.isArray(k[f])) k[f] = Object.assign({}, k[f] || {}); }));
// Begrüßung: früher ganzer Satz, jetzt nur die Anrede (die Tageszeit kommt automatisch)
D.klassen.forEach(k => { if (k.gruss && !k.anrede) { k.anrede = k.gruss.replace(/^\s*(guten\s+(morgen|tag|abend)|hallo|moin)[,!\s]*/i, "").trim(); } delete k.gruss; });
// Klassen mit den alten Vorgabezeiten auf die Schulzeiten umstellen
D.klassen.forEach(k => {
    if (JSON.stringify(k.zeiten) === ALT_ZEITEN) { k.zeiten = ZEITEN.map(z => z.slice()); k.pausen = PAUSEN.map(p => Object.assign({}, p)); }
    // 6. und 7. Stunde ergänzen, wenn sie noch fehlen
    else if (JSON.stringify(k.zeiten.slice(0, 5)) === JSON.stringify(ZEITEN.slice(0, 5))) for (let i = 5; i < ZEITEN.length; i++) if (!k.zeiten[i] || !k.zeiten[i][0]) k.zeiten[i] = ZEITEN[i].slice();
});
// Klassendienste: Namen rücken einen Dienst weiter (von Hand oder automatisch jeden Montag)
function diensteRuecken(k, schritte){
    const d = k.dienste || []; if (d.length < 2) return;
    const namen = d.map(x => x.kind || "");
    d.forEach((x, i) => { x.kind = namen[((i - schritte) % d.length + d.length) % d.length]; });
}
function wocheNr(d){ return d.getFullYear() * 100 + kw(d); }
let autoGerueckt = false;
D.klassen.forEach(k => {
    if (!k.dienstAuto || !(k.dienste || []).length) return;
    const jetzt = wocheNr(jetztD());
    if (k.dienstWoche && jetzt > k.dienstWoche) { const diff = Math.round((jetztD() - montagVon(k.dienstWoche)) / (7 * 864e5)); if (diff > 0) { diensteRuecken(k, diff); autoGerueckt = true; } }
    if (k.dienstWoche !== jetzt) { k.dienstWoche = jetzt; autoGerueckt = true; }
});
function montagVon(wn){ const j = Math.floor(wn / 100), w = wn % 100; const d = new Date(j, 0, 4); const tag = d.getDay() || 7; d.setDate(d.getDate() - tag + 1 + (w - 1) * 7); return d; }
let tagVersatz = 0, wetterLive = null, abgehakt = {}, startModus = "";
const klasse = () => D.klassen.find(k => k.id === D.aktiv) || D.klassen[0];
const tag = () => { const d = jetztD(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + tagVersatz); return d; };

/* ---------- Speichern ---------- */
let speicherTimer = null, ungesichert = false, speicherFehler = "";
function statusZeigen(text, gut){
    const st = document.getElementById("mgStatus"); if (st) { st.textContent = text; st.style.color = gut ? "#2e9e5b" : "#c0392b"; }
    const w = document.getElementById("mgWarnung"); if (w) { w.hidden = gut; w.textContent = gut ? "" : text; }
}
async function senden(keepalive){
    clearTimeout(speicherTimer); speicherTimer = null;
    try {
        const r = await fetch("tafelbilder-speichern.php", { method: "POST", credentials: "same-origin", keepalive: !!keepalive, headers: { "Content-Type": "application/json", "X-CSRF": window.TAFEL_CSRF || "" }, body: JSON.stringify({ bild: "morgen", daten: D }) });
        const j = await r.json();
        if (j.ok) { ungesichert = false; speicherFehler = ""; statusZeigen("✓ im Leuchtturm gespeichert " + (j.zeit ? "(" + j.zeit + " Uhr)" : ""), true); }
        else { speicherFehler = j.fehler || "nicht gespeichert"; statusZeigen("⚠ " + speicherFehler, false); }
    } catch (x) { speicherFehler = "offline"; statusZeigen("⚠ Nicht im Leuchtturm gespeichert (keine Verbindung) – nur auf diesem Gerät", false); }
}
function speichern(sofort){
    try { localStorage.setItem("tb_morgen", JSON.stringify(D)); } catch (x) {}
    ungesichert = true; statusZeigen("… speichert", true);
    clearTimeout(speicherTimer);
    if (sofort) return senden();
    speicherTimer = setTimeout(senden, 500);
}
// Beim Verlassen der Seite noch ausstehende Änderungen sichern
window.addEventListener("pagehide", () => { if (ungesichert) senden(true); });

/* ---------- Wetter (Open-Meteo, ohne Anmeldung) ---------- */
function wetterAusCode(c){
    if (c === 0) return "sonnig"; if (c === 1) return "heiter"; if (c === 2) return "wolkig"; if (c === 3) return "bedeckt";
    if (c === 45 || c === 48) return "nebel"; if (c >= 51 && c <= 57) return "niesel"; if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) return "regen";
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return "schnee"; if (c >= 95) return "gewitter"; return "wolkig";
}
async function wetterLaden(){
    const k = klasse(), o = k.ort || {};
    if (!o.lat || tagVersatz < -1 || tagVersatz > 6) { wetterLive = null; return; }
    try {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${o.lat}&longitude=${o.lon}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FBerlin&forecast_days=8`);
        const j = await r.json();
        const i = Math.max(0, tagVersatz);
        wetterLive = { art: tagVersatz === 0 && j.current ? wetterAusCode(j.current.weather_code) : wetterAusCode(j.daily.weather_code[i]),
            jetzt: tagVersatz === 0 && j.current ? Math.round(j.current.temperature_2m) : null, wind: j.current ? j.current.wind_speed_10m : 0,
            max: Math.round(j.daily.temperature_2m_max[i]), min: Math.round(j.daily.temperature_2m_min[i]), regen: j.daily.precipitation_probability_max ? j.daily.precipitation_probability_max[i] : null };
        if (wetterLive.wind >= 35 && ["sonnig", "heiter", "wolkig", "bedeckt"].includes(wetterLive.art)) wetterLive.art = "wind";
    } catch (x) { wetterLive = null; }
    zeichnen();
}
function wetterHeute(){
    const k = klasse(), manuell = (k.wetterManuell || {})[iso(tag())];
    if (manuell) return Object.assign({}, wetterLive || {}, { art: manuell, manuell: true });
    return wetterLive;
}
function kleidung(w){
    if (!w) return null;
    const t = w.jetzt != null ? w.jetzt : w.max;
    if (["regen", "niesel", "gewitter"].includes(w.art) || (w.regen != null && w.regen >= 60)) return ["☂️", "Regenjacke"];
    if (w.art === "schnee" || (t != null && t <= 3)) return ["🧤", "Mütze & Handschuhe"];
    if (t != null && t <= 12) return ["🧥", "Jacke anziehen"];
    if (t != null && t >= 25) return ["🧢", "Sonnenschutz & viel trinken"];
    return null;
}

/* ---------- Anzeige ---------- */
// Stunden des Tages: Wochenplan + Änderungen nur für diesen Tag (Vertretung, Ausfall, zusätzliche Stunde)
function basisStunde(k, wt, i){ return ((k.plan[wt] || [])[i]) || { f: "", l: "" }; }
function stundenHeute(k, d){
    const wt = d.getDay(); if (wt === 0 || wt === 6) return [];
    const aend = (k.aenderungen || {})[iso(d)] || {};
    const n = Math.max((k.plan[wt] || []).length, ...Object.keys(aend).map(Number), 0);
    const liste = [];
    for (let i = 0; i < n; i++) {
        const b = basisStunde(k, wt, i), a = aend[i + 1];
        const s = Object.assign({ nr: i + 1, von: (k.zeiten[i] || [])[0] || "", bis: (k.zeiten[i] || [])[1] || "" }, b);
        if (a) { if (a.ausfall) s.ausfall = true; else { s.f = a.f; s.l = a.l; s.geaendert = a.f !== b.f ? "geändert" : "Vertretung"; } }
        if (s.f) liste.push(s);
    }
    return liste;
}
const minuten = hm => { const m = /^(\d{1,2}):(\d{2})$/.exec(hm || ""); return m ? +m[1] * 60 + +m[2] : null; };
// Ablauf des Tages mit Uhrzeiten: Stunden und Pausen, jeweils vorbei / jetzt / kommt noch
function ablauf(k, d){
    const st = stundenHeute(k, d), pausen = k.pausen || [], liste = [];
    st.forEach((s, i) => {
        liste.push(Object.assign({ art: "stunde" }, s, { v: minuten(s.von), b: minuten(s.bis) }));
        const p = pausen.find(x => +x.nach === s.nr && (st.some(y => y.nr > s.nr) || /mittag/i.test(x.name)));
        if (p) { const v = minuten(s.bis), naechste = k.zeiten[s.nr] && minuten(k.zeiten[s.nr][0]);
            liste.push({ art: "pause", name: p.name, e: p.e, v, b: naechste && naechste > v ? naechste : (v != null ? v + 20 : null), von: s.bis, bis: naechste && naechste > v ? k.zeiten[s.nr][0] : "" }); }
    });
    const n = jetztD(), jetzt = n.getHours() * 60 + n.getMinutes();
    if (tagVersatz === 0) liste.forEach(x => { x.status = x.v == null ? "" : jetzt >= x.b ? "vorbei" : jetzt >= x.v ? "jetzt" : ""; });
    // während einer Pause / vor Schulbeginn: die nächste Stunde ist „gleich dran“
    if (tagVersatz === 0 && !liste.some(x => x.status === "jetzt")) { const g = liste.find(x => x.art === "stunde" && !x.ausfall && x.status === ""); if (g) g.status = "gleich"; }
    else if (tagVersatz === 0) { const j = liste.find(x => x.status === "jetzt"); if (j && j.art === "pause") { const g = liste.find(x => x.art === "stunde" && !x.ausfall && x.v >= j.v && x.status === ""); if (g) g.status = "gleich"; } }
    return liste;
}
function fachMaterial(k, f){ return (k.material[f] || fachInfo(f).m || []).filter(m => MATERIAL[m]); }
// Was gerade auf den Tisch gehört: zum Tagesbeginn das Tägliche (+ 1. Stunde), danach das Material der aktuellen bzw. nächsten Stunde
function materialJetzt(k, d){
    const ab = ablauf(k, d), stunden = ab.filter(x => x.art === "stunde" && !x.ausfall), immer = (k.immer || []).filter(m => MATERIAL[m]);
    const extra = (k.extra[d.getDay()] || []).filter(m => MATERIAL[m]);
    const vereint = (...l) => [...new Set(l.flat())];
    if (tagVersatz !== 0 || !stunden.length) return { titel: null, liste: vereint(immer, extra, ...stunden.map(s => fachMaterial(k, s.f))), ganzerTag: true };
    const bezug = stunden.find(s => s.status === "jetzt") || stunden.find(s => s.status === "gleich");
    if (!bezug) return { titel: "Schulschluss", e: "🎒", liste: vereint(immer, MATERIAL.postmappe ? ["postmappe"] : []), schluss: true, letzte: true };
    const letzte = bezug === stunden[stunden.length - 1] && stunden.length > 1;
    // „Zum Tagesbeginn“ nur bis die 1. Stunde anfängt – danach läuft die Karte mit dem Stundenplan mit
    if (bezug === stunden[0] && bezug.status !== "jetzt") return { titel: "Zum Tagesbeginn", e: "🌅", liste: vereint(immer, extra, fachMaterial(k, bezug.f)), stunde: bezug };
    return { titel: fachInfo(bezug.f).n, e: fachInfo(bezug.f).e, liste: vereint(fachMaterial(k, bezug.f), letzte && k.stufe !== "sek" && MATERIAL.verhaltenshefter ? ["verhaltenshefter"] : []), stunde: bezug, letzte };
}
function hinweiseHeute(k, d){
    const t = iso(d), wt = String(d.getDay());
    return (k.hinweise || []).filter(h => h.wann === "immer" || h.wann === t || h.wann === "wt" + wt);
}
// Begrüßung je nach Uhrzeit: bis 10 Uhr „Guten Morgen“, bis 17 Uhr „Guten Tag“, danach „Guten Abend“
function tageszeit(){
    const n = jetztD(), m = n.getHours() * 60 + n.getMinutes();
    if (tagVersatz !== 0 || m < 10 * 60) return ["Guten Morgen", "🌅"];
    if (m < 17 * 60) return ["Guten Tag", "☀️"];
    return ["Guten Abend", "🌙"];
}
function anrede(k){ return k.anrede || (k.stufe === "sek" ? k.name : "liebe Klasse " + k.name); }
function gruss(k){ const a = anrede(k).replace(/[!.]+$/, ""); return tageszeit()[0] + ", " + a + "!"; }

// A-/B-Woche aus der Kalenderwoche (k.ab = "gerade" oder "ungerade": in diesen Wochen ist A-Woche)
function abWoche(k, d){ if (!k.ab) return ""; const g = kw(d) % 2 === 0; return (k.ab === "gerade") === g ? "A" : "B"; }
// Kommende Termine (Tests, Abgaben …) mit „heute / morgen / in 3 Tagen“
function termineBald(k, d){
    const h = iso(d);
    return (k.termine || []).filter(t => t.d >= h).sort((a, b) => a.d < b.d ? -1 : 1).slice(0, 5).map(t => {
        const tage = Math.round((new Date(t.d + "T12:00:00") - new Date(h + "T12:00:00")) / 864e5);
        const wd = TAGE[new Date(t.d + "T12:00:00").getDay()];
        return Object.assign({ tage, wann: tage === 0 ? "heute" : tage === 1 ? "morgen" : tage < 7 ? wd : "in " + tage + " Tagen", datum: new Date(t.d + "T12:00:00").toLocaleDateString("de-DE", { day: "numeric", month: "numeric" }) }, t);
    });
}
// Impuls des Tages: jeden Schultag eine andere Art und ein anderer Inhalt (für alle Tafeln gleich)
let impulsAuf = false, impulsTag = "";
function impulsHeute(d){
    const I = window.TAFEL_IMPULSE; if (!I) return null;
    const n = Math.floor(new Date(iso(d) + "T12:00:00").getTime() / 864e5);
    const arten = ["wort", "denk", "wissen", "rede"], art = arten[n % 4], liste = I[art] || [];
    if (!liste.length) return null;
    const x = liste[Math.floor(n / 4) % liste.length];
    return { art, x };
}
function impulsKarte(d){
    const im = impulsHeute(d); if (!im) return "";
    const T = { wort: ["💬", "Wort des Tages"], denk: ["🧩", "Denk-Nuss"], wissen: ["💡", "Wusstest du?"], rede: ["🗨️", "Redewendung"] }[im.art];
    let inhalt = "";
    if (im.art === "wort") inhalt = `<div class="mg-imp-gross">${esc(im.x[0])}</div><div class="mg-imp-text">${esc(im.x[1])}</div>`;
    if (im.art === "wissen") inhalt = `<div class="mg-imp-text gross">${esc(im.x)}</div>`;
    if (im.art === "rede") inhalt = `<div class="mg-imp-gross klein">„${esc(im.x[0])}“</div><div class="mg-imp-text">${impulsAuf ? "= " + esc(im.x[1]) : "Was bedeutet das? <button class=\"mg-k hell klein\" data-impuls>Auflösen</button>"}</div>`;
    if (im.art === "denk") inhalt = `<div class="mg-imp-text gross">${esc(im.x[0])}</div><div class="mg-imp-loes">${impulsAuf ? "💡 " + esc(im.x[1]) : `<button class="mg-k hell klein" data-impuls>Lösung zeigen</button>`}</div>`;
    return `<section class="mg-karte mg-impuls mg-imp-${im.art}"><h2>${T[0]} ${T[1]}</h2>${inhalt}</section>`;
}
const TERMIN_ARTEN = { test: ["📝", "Test"], ka: ["📄", "Klassenarbeit"], lk: ["✅", "Leistungskontrolle"], abgabe: ["📥", "Abgabe"], vortrag: ["🎤", "Vortrag"], nach: ["🔁", "Nachschreiben"], ausflug: ["🚌", "Ausflug"], sonst: ["📌", "Termin"] };
function terminBild(x){ return x.a && TERMIN_ARTEN[x.a] ? TERMIN_ARTEN[x.a][0] : (x.e || "📝"); }
function terminText(x){
    if (!x.a) return x.t || "";
    const art = TERMIN_ARTEN[x.a] ? TERMIN_ARTEN[x.a][1] : "", fach = x.f ? fachInfo(x.f).n : "";
    return (fach ? fach + " · " : "") + art + (x.t ? ": " + x.t : "");
}
function termineKarte(k, d){
    const t = termineBald(k, d);
    return `<section class="mg-karte mg-termine"><h2 class="mg-h2-knopf">📅 Tests &amp; Termine<button class="mg-k hell klein" data-termin="neu" title="Test oder Termin eintragen">＋</button></h2>
        ${t.length ? `<ul class="mg-tliste">${t.map(x => `<li class="${x.tage <= 1 ? "bald" : ""}" data-termin="${esc(x.id)}" ${x.f ? `style="--ff:${esc(fachInfo(x.f).f)}"` : ""}><span class="mg-tw">${esc(x.wann)}<small>${esc(x.datum)}</small></span><span class="mg-tt">${terminBild(x)} ${esc(terminText(x))}${x.w ? `<small class="mg-twer">✍️ ${esc(x.w)}</small>` : ""}</span></li>`).join("")}</ul>`
          : `<div class="mg-leer klein">Keine Tests oder Abgaben in Sicht 🙂<br><button class="mg-k hell klein" data-termin="neu" style="margin-top:8px">＋ eintragen</button></div>`}
    </section>`;
}
// Nächster Schultag mit diesem Fach laut Stundenplan
function naechsteStunde(k, f){
    for (let i = 1; i <= 28; i++){ const d = tag(); d.setDate(d.getDate() + i); const wt = d.getDay(); if (wt && wt < 6 && (k.plan[wt] || []).some(s => s && s.f === f)) return iso(d); }
    return "";
}
// Test oder Termin direkt an der Tafel eintragen / ändern
function terminDialog(id){
    const k = klasse(); k.termine = k.termine || [];
    const alt = k.termine.find(x => x.id === id);
    const x = alt ? Object.assign({ a: "sonst", f: "", w: "" }, alt) : { id: neueId(), a: "test", f: "", t: "", w: "", d: "" };
    if (alt && !alt.a){ x.a = "sonst"; }
    const imPlan = [...new Set(Object.values(k.plan || {}).flat().filter(s => s && s.f).map(s => s.f))];
    const fachOpt = `<option value="">– kein Fach –</option>` + [...imPlan, ...Object.keys(FAECHER).filter(f => !imPlan.includes(f))].map(f => `<option value="${f}" ${f === x.f ? "selected" : ""}>${fachInfo(f).e} ${esc(fachInfo(f).n)}</option>`).join("");
    const plus = n => { const d = tag(); d.setDate(d.getDate() + n); return iso(d); };
    const o = overlay(`<div class="mg-tdialog"><h2>${alt ? "✏️ Termin ändern" : "📅 Test oder Termin eintragen"}</h2>
        <label>Was?</label><div class="mg-reihe mg-wrap" data-arten>${Object.entries(TERMIN_ARTEN).map(([a, v]) => `<button type="button" class="mg-chip ${a === x.a ? "an" : ""}" data-art="${a}">${v[0]} ${v[1]}</button>`).join("")}</div>
        <div class="mg-felder" style="margin-top:10px">
          <div><label>Fach</label><select data-tf>${fachOpt}</select></div>
          <div><label>Thema / Was genau?</label><input data-tt value="${esc(alt && !alt.a ? alt.t : x.t || "")}" maxlength="80" placeholder="z. B. Brüche, Buchvorstellung"></div>
        </div>
        <label style="margin-top:10px">Wann?</label>
        <div class="mg-reihe mg-wrap"><input type="date" data-td value="${esc(x.d || plus(7))}" min="${iso(tag())}" style="font-size:18px">
          <button type="button" class="mg-k hell klein" data-plus="1">morgen</button><button type="button" class="mg-k hell klein" data-plus="7">in 1 Woche</button><button type="button" class="mg-k hell klein" data-plus="14">in 2 Wochen</button>
          <button type="button" class="mg-k hell klein" data-naechste hidden></button></div>
        <label style="margin-top:10px">Wer schreibt?</label>
        <div class="mg-reihe mg-wrap"><button type="button" class="mg-chip ${!x.w ? "an" : ""}" data-alle>alle</button><input data-tw value="${esc(x.w || "")}" maxlength="80" placeholder="z. B. Gruppe A, Kurs Englisch E, Nachschreiber: Ben, Lea" style="flex:1; min-width:220px"></div>
        <div class="mg-reihe" style="margin-top:16px"><button class="mg-k" data-tok>✓ Speichern</button>${alt ? `<button class="mg-k rot" data-tloesch>🗑 Löschen</button>` : ""}<button class="mg-k hell" data-zu>Abbrechen</button></div></div>`);
    const fSel = o.querySelector("[data-tf]"), dIn = o.querySelector("[data-td]"), nb = o.querySelector("[data-naechste]"), wIn = o.querySelector("[data-tw]"), alleB = o.querySelector("[data-alle]");
    const naechsteZeigen = () => { const f = fSel.value, n = f ? naechsteStunde(k, f) : ""; nb.hidden = !n; if (n){ nb.dataset.datum = n; nb.textContent = `nächste ${fachInfo(f).n}-Stunde (${new Date(n + "T12:00:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" })})`; } };
    naechsteZeigen();
    fSel.addEventListener("change", naechsteZeigen);
    o.querySelectorAll("[data-art]").forEach(b => b.addEventListener("click", () => { x.a = b.dataset.art; o.querySelectorAll("[data-art]").forEach(c => c.classList.toggle("an", c === b)); }));
    o.querySelectorAll("[data-plus]").forEach(b => b.addEventListener("click", () => { dIn.value = plus(+b.dataset.plus); }));
    nb.addEventListener("click", () => { dIn.value = nb.dataset.datum; });
    alleB.addEventListener("click", () => { wIn.value = ""; alleB.classList.add("an"); });
    wIn.addEventListener("input", () => alleB.classList.toggle("an", !wIn.value.trim()));
    o.querySelector("[data-tok]").addEventListener("click", () => {
        if (!dIn.value) { alert("Bitte ein Datum wählen."); return; }
        const neu = { id: x.id, a: x.a, f: fSel.value, t: o.querySelector("[data-tt]").value.trim(), w: wIn.value.trim(), d: dIn.value };
        if (alt) Object.keys(alt).forEach(key => delete alt[key]), Object.assign(alt, neu); else k.termine.push(neu);
        o.remove(); speichern(); zeichnen(); if (document.getElementById("mgEditor").classList.contains("an")) bearbeiten("termine");
    });
    const lo = o.querySelector("[data-tloesch]"); if (lo) lo.addEventListener("click", () => { k.termine = k.termine.filter(y => y.id !== x.id); o.remove(); speichern(); zeichnen(); if (document.getElementById("mgEditor").classList.contains("an")) bearbeiten("termine"); });
}

function zeichnen(){
    const wurzel = document.getElementById("morgen"); if (!wurzel || !wurzel.classList.contains("an")) return;
    const k = klasse(), d = tag(), klein = k.stufe === "12", sek = k.stufe === "sek", wt = d.getDay();
    wurzel.classList.toggle("klein", klein); wurzel.classList.toggle("sek", sek);
    if (sek && impulsTag !== iso(d)) { impulsAuf = false; impulsTag = iso(d); }
    const st = stundenHeute(k, d), ab = ablauf(k, d), mj = materialJetzt(k, d), mat = mj.liste, hin = hinweiseHeute(k, d);
    const w = wetterHeute(), wi = w ? WETTER[w.art] : null, kl = kleidung(w), jz = JAHRESZEIT(d.getMonth());
    const pausen = k.pausen || [];
    const wochenende = wt === 0 || wt === 6;
    const istHeute = tagVersatz === 0;
    document.getElementById("mgInhalt").innerHTML = `
    <div class="mg-warnung" id="mgWarnung" ${speicherFehler ? "" : "hidden"}>${speicherFehler ? "⚠ Nicht im Leuchtturm gespeichert: " + esc(speicherFehler) : ""}</div>
    <div class="mg-gruss">${sek ? "" : `<span class="mg-sonne ${tageszeit()[1] === "☀️" ? "dreht" : ""}">${wochenende ? "🎈" : tageszeit()[1]}</span>`}<h1>${esc(gruss(k))}</h1>${k.sdw ? `<div class="mg-sdw" title="${esc(k.sdwTitel || "Schüler der Woche")}"><span>⭐</span><div><small>${esc(k.sdwTitel || "Schüler der Woche")}</small><b>${esc(k.sdw)}</b></div></div>` : ""}<div class="mg-uhr" id="mgUhr"></div></div>
    <div class="mg-raster">
      <div class="mg-spalte">
        <section class="mg-karte mg-datum" style="--tf:${TAGE_FARBE[wt]}">
          <div class="mg-kopfzeile"><button class="mg-pfeil" data-tag="-1" title="Tag zurück">‹</button><h2>${istHeute ? "Heute ist" : tagVersatz === 1 ? "Morgen ist" : tagVersatz === -1 ? "Gestern war" : "Am"}</h2><button class="mg-pfeil" data-tag="1" title="Tag vor">›</button></div>
          <div class="mg-wtag">${TAGE[wt]}</div>
          <div class="mg-tagzahl"><b>${d.getDate()}.</b> <span>${MONATE[d.getMonth()]}${klein ? "" : " " + d.getFullYear()}</span></div>
          ${klein ? `<div class="mg-woche">${[1, 2, 3, 4, 5].map(i => `<span class="${i === wt ? "an" : ""}" style="--tf:${TAGE_FARBE[i]}">${TAGE[i].slice(0, 2)}</span>`).join("")}</div>${k.buchstabe ? "" : `<div class="mg-jz"><span>${jz[0]}</span>${jz[1]}</div>`}`
                  : `<div class="mg-info">${sek ? "" : jz[0] + " " + jz[1] + " · "}Kalenderwoche ${kw(d)}${abWoche(k, d) ? ` · <b class="mg-ab">${abWoche(k, d)}-Woche</b>` : ""}</div>`}
          ${!istHeute ? `<button class="mg-heute" data-tag="0">↺ zurück zu heute</button>` : ""}
        </section>
        ${k.buchstabe && !sek ? (() => { const liste = buchstabenDerWoche(k), mehr = liste.length > 1;
            return `<section class="mg-karte mg-bdw ${mehr ? "mehrere n" + liste.length : ""}" title="Antippen: im Buchstabenkurs üben">
            <h2>${mehr ? "Buchstaben der Woche" : "Buchstabe der Woche"}</h2>
            <div class="mg-bdw-reihe">${liste.map(b => { const an = ANLAUT[b];
                return `<div class="mg-bdw-teil" data-bdw="${esc(b)}"><div class="mg-bdw-b ${b.length > 1 ? "lang" : ""}">${esc(grossK(b))}<span>${esc(b)}</span></div>
                ${an ? `<div class="mg-bdw-bild"><span>${an[0]}</span><b>${wortMarkiert(an[1], b)}</b></div>` : ""}</div>`; }).join("")}</div></section>`; })() : ""}
        <section class="mg-karte mg-wetter ${(k.buchstabe && !sek) || sek ? "kompakt" : ""}" data-wetter>
          <h2>Das Wetter</h2>
          ${wi ? `<div class="mg-wbild">${wi[0]}</div><div class="mg-wtext">${esc(wi[1])}${w.jetzt != null && !klein ? ` · ${w.jetzt} °C` : ""}</div>
            ${w.max != null ? `<div class="mg-temp">${klein ? `🌡️ ${w.jetzt != null ? w.jetzt : w.max} Grad` : `↓ ${w.min} °C &nbsp; ↑ ${w.max} °C`}</div>` : ""}
            ${kl ? `<div class="mg-kleidung">${kl[0]} ${kl[1]}</div>` : ""}`
               : `<div class="mg-wbild">❔</div><div class="mg-wtext">Wie ist das Wetter?</div><div class="mg-tipp">antippen und auswählen</div>`}
        </section>
        <section class="mg-karte mg-achtung">
          <h2>${klein ? "Denk daran!" : "Heute beachten"}</h2>
          ${hin.length ? `<ul class="mg-hinweise">${hin.map(h => `<li><span>${esc(h.e || "📢")}</span>${esc(h.t)}</li>`).join("")}</ul>` : `<div class="mg-leer klein">Heute nichts Besonderes 🙂</div>`}
        </section>
        ${sek || (k.termine || []).length ? termineKarte(k, d) : ""}
      </div>
      <section class="mg-karte mg-plan">
        <h2 class="mg-h2-knopf">${klein ? "Unser Tag" : "Stundenplan"}${!wochenende ? `<button class="mg-k hell klein" data-aendern="0" title="Vertretung, Ausfall oder zusätzliche Stunde – nur für ${istHeute ? "heute" : "diesen Tag"}">✏️ ${istHeute ? "Heute" : "Tag"} ändern</button>` : ""}</h2>
        ${wochenende ? `<div class="mg-leer">🎈 Heute ist keine Schule.<br>Schönes Wochenende!</div>` : !st.length ? `<div class="mg-leer">Für ${TAGE[wt]} ist noch kein Stundenplan eingetragen.<br><button class="mg-k" data-bearbeiten="plan">✏️ Stundenplan eintragen</button></div>` :
          `<ol class="mg-stunden">${ab.map(x => {
            if (x.art === "pause") return `<li class="mg-pause ${x.status}"><span>${esc(x.e || "🛝")}</span> ${esc(x.name)}${!klein && x.von ? ` <small>${x.bis ? esc(x.von) + "–" + esc(x.bis) : "ab " + esc(x.von)}</small>` : ""}${x.status === "jetzt" ? ` <b class="mg-jetzt klein">jetzt</b>` : ""}</li>`;
            const f = fachInfo(x.f);
            return `<li class="${x.status} ${x.ausfall ? "ausfall" : ""} ${x.f === "ueberraschung" ? "mg-ueb" : ""}" style="--ff:${f.f}" data-stunde="${x.nr}">
              <span class="mg-nr">${x.nr}</span><span class="mg-fe">${f.e}</span>
              <span class="mg-fach"><b>${esc(f.n)}</b>${x.l ? `<small>${esc(x.l)}</small>` : ""}</span>
              ${x.ausfall ? `<span class="mg-marke rot">fällt aus</span>` : x.geaendert ? `<span class="mg-marke">${x.geaendert}</span>` : ""}
              ${!klein && x.von ? `<span class="mg-zeit">${esc(x.von)}–${esc(x.bis)}</span>` : ""}
              ${x.status === "jetzt" ? `<span class="mg-jetzt">${klein ? "👉 jetzt" : "jetzt"}</span>` : x.status === "gleich" ? `<span class="mg-jetzt gleich">gleich</span>` : ""}</li>`; }).join("")}</ol>`}
      </section>
      <div class="mg-spalte">
        ${k.startZeigen && ((k.tagStart || []).length || (k.stundeStart || []).length) ? startKarte(k, d) : ""}
        <section class="mg-karte mg-pack">
          <h2>${mj.ganzerTag ? (klein ? "Das brauche ich" : "Bitte mitbringen") : mj.schluss ? (klein ? "Einpacken!" : "Bitte einpacken") : (klein ? "Das brauche ich jetzt" : "Bitte auspacken")}</h2>
          ${mj.titel ? `<div class="mg-fuer" style="--ff:${mj.stunde ? fachInfo(mj.stunde.f).f : "#8a7a60"}"><span>${mj.e || ""}</span>${mj.stunde && mj.titel !== "Zum Tagesbeginn" ? (klein ? "Für " : "Für die " + mj.stunde.nr + ". Stunde: ") + esc(mj.titel) : esc(mj.titel)}</div>` : ""}
          ${mat.length ? `<div class="mg-dinge ${mat.length > 9 ? "sehr-viele" : mat.length > 6 ? "viele" : ""}">${mat.map(m => { const key = m + "|" + (mj.stunde ? mj.stunde.nr : "t"); return `<button class="mg-ding ${abgehakt[key] ? "ok" : ""}" data-ding="${key}"><span>${dingBild(m)}</span><b>${esc(MATERIAL[m].n)}</b></button>`; }).join("")}</div>`
            : `<div class="mg-leer klein">${mj.stunde ? "Nichts Besonderes – Federmappe reicht 🙂" : "–"}</div>`}
          ${mj.letzte && (k.ende || []).length ? `<div class="mg-schluss"><h3>${mj.schluss ? "Vor dem Nachhausegehen" : "In der letzten Stunde"}</h3>${k.ende.map(x => { const key = "ende|" + x.id; return `<button class="mg-check ${abgehakt[key] ? "ok" : ""}" data-ding="${key}"><span>${esc(x.e)}</span>${esc(x.t)}</button>`; }).join("")}</div>` : ""}
        </section>
        ${sek && k.impuls !== false ? impulsKarte(d) : ""}
        ${k.diensteZeigen && (k.dienste || []).length ? `<section class="mg-karte mg-dienste"><h2>Klassendienste</h2><div class="mg-dliste">${k.dienste.map(x => `<div class="mg-dienst"><span>${esc(x.e)}</span><div><small>${esc(x.n)}</small><b>${esc(x.kind || "–")}</b></div></div>`).join("")}</div></section>` : ""}
      </div>
    </div>`;
    uhr();
    einpassen();
}
/* ---------- Startklar: vor dem Tag / vor der Stunde ---------- */
// Automatisch: vor und in der 1. Stunde „für den Tag“, danach „für die Stunde“ – antippen wechselt von Hand
function startArt(k, d){
    if (startModus) return startModus;
    if (tagVersatz !== 0) return "tag";
    const st = ablauf(k, d).filter(x => x.art === "stunde" && !x.ausfall);
    const jetzt = st.find(x => x.status === "jetzt") || st.find(x => x.status === "gleich");
    return !jetzt || jetzt === st[0] ? "tag" : "stunde";
}
const START_TITEL = { tag: ["☀️", "Startklar für den Tag"], stunde: ["🔔", "Startklar für die Stunde"] };
function startListe(k, art){ return (art === "tag" ? k.tagStart : k.stundeStart) || []; }
function startKarte(k, d){
    const art = startArt(k, d), liste = startListe(k, art), ander = art === "tag" ? "stunde" : "tag";
    return `<section class="mg-karte mg-start">
        <h2 class="mg-h2-knopf"><span>${START_TITEL[art][0]} ${START_TITEL[art][1]}</span><span class="mg-start-knoepfe"><button class="mg-k hell klein" data-startart="${ander}" title="${START_TITEL[ander][1]}">${START_TITEL[ander][0]}</button><button class="mg-k hell klein" data-startgross="${art}" title="Groß anzeigen">⤢</button></span></h2>
        <div class="mg-startliste">${liste.map(x => { const key = "start|" + art + "|" + x.id; return `<button class="mg-check ${abgehakt[key] ? "ok" : ""}" data-ding="${key}"><span>${esc(x.e)}</span>${esc(x.t)}</button>`; }).join("") || `<div class="mg-leer klein">Noch nichts eingetragen – ✏️ Bearbeiten → Startklar</div>`}</div>
    </section>`;
}
// Groß für die ganze Klasse: antippen = erledigt, alles erledigt = Applaus
function startGross(art){
    const k = klasse(); art = art || startArt(k, tag());
    const liste = startListe(k, art);
    const o = overlay(`<div class="mg-sg"><h2>${START_TITEL[art][0]} ${START_TITEL[art][1]}</h2>
        <div class="mg-sg-liste">${liste.map(x => { const key = "start|" + art + "|" + x.id; return `<button class="mg-sg-punkt ${abgehakt[key] ? "ok" : ""}" data-sg="${key}"><span>${esc(x.e)}</span><b>${esc(x.t)}</b><i>✓</i></button>`; }).join("")}</div>
        <div class="mg-sg-fertig" hidden>🎉 Alle startklar – los geht's!</div>
        <div class="mg-reihe"><button class="mg-k hell" data-sgart="${art === "tag" ? "stunde" : "tag"}">${START_TITEL[art === "tag" ? "stunde" : "tag"][0]} ${START_TITEL[art === "tag" ? "stunde" : "tag"][1]}</button><button class="mg-k hell" data-sgneu>↺ alles zurücksetzen</button><button class="mg-k" data-zu>Schließen</button></div></div>`);
    o.querySelector(".mg-dialog").classList.add("gross");
    const pruefen = () => { const alle = [...o.querySelectorAll("[data-sg]")]; o.querySelector(".mg-sg-fertig").hidden = !(alle.length && alle.every(b => b.classList.contains("ok"))); };
    o.querySelectorAll("[data-sg]").forEach(b => b.addEventListener("click", () => { abgehakt[b.dataset.sg] = !abgehakt[b.dataset.sg]; b.classList.toggle("ok"); pruefen(); zeichnen(); }));
    o.querySelector("[data-sgneu]").addEventListener("click", () => { liste.forEach(x => delete abgehakt["start|" + art + "|" + x.id]); o.remove(); zeichnen(); startGross(art); });
    o.querySelector("[data-sgart]").addEventListener("click", ev => { o.remove(); startGross(ev.currentTarget.dataset.sgart); });
    pruefen();
}

/* ---------- Bild auswählen (Emoji) ---------- */
function iconWahl(aktuell, fertig){
    const gruppen = Object.keys(ICONS);
    const o = overlay(`<h2>Bild auswählen</h2>
        <div class="mg-reiter mg-iw-reiter">${gruppen.map((g, i) => `<button class="${i ? "" : "an"}" data-iwg="${i}">${esc(g)}</button>`).join("")}</div>
        ${gruppen.map((g, i) => `<div class="mg-iw" data-iwl="${i}" ${i ? "hidden" : ""}>${ICONS[g].split(" ").filter(Boolean).map(e => `<button data-iw="${esc(e)}" class="${e === aktuell ? "an" : ""}">${e}</button>`).join("")}</div>`).join("")}
        <div class="mg-reihe" style="margin-top:12px"><span class="mg-hilfe">oder selbst eintippen:</span><input data-iweigen value="${esc(aktuell || "")}" maxlength="8" style="width:90px;font-size:26px;text-align:center"><button class="mg-k" data-iwok>✓ Übernehmen</button><button class="mg-k hell" data-zu>Abbrechen</button></div>`);
    o.querySelectorAll("[data-iwg]").forEach(b => b.addEventListener("click", () => { o.querySelectorAll("[data-iwg]").forEach(x => x.classList.toggle("an", x === b)); o.querySelectorAll("[data-iwl]").forEach(l => l.hidden = l.dataset.iwl !== b.dataset.iwg); }));
    o.querySelectorAll("[data-iw]").forEach(b => b.addEventListener("click", () => { o.remove(); fertig(b.dataset.iw); }));
    o.querySelector("[data-iwok]").addEventListener("click", () => { const v = o.querySelector("[data-iweigen]").value.trim(); if (v) { o.remove(); fertig(v); } });
}
// Alle Bild-Felder im Editor: statt Tippen ein Knopf mit Auswahl
function iconKnoepfe(p){
    p.querySelectorAll("input.mg-emoji").forEach(i => {
        if (i.dataset.knopf) return; i.dataset.knopf = "1"; i.hidden = true;
        const b = document.createElement("button"); b.type = "button"; b.className = "mg-iconbtn"; b.title = "Bild auswählen"; b.textContent = i.value || "＋";
        b.addEventListener("click", () => iconWahl(i.value, v => { i.value = v; b.textContent = v; i.dispatchEvent(new Event("change", { bubbles: true })); }));
        i.parentNode.insertBefore(b, i);
    });
}
// Neues Material anlegen – mit Bild, optional als farbiger Ordner, gleich zuordnen
function materialNeu(ziel){
    const k = klasse();
    const o = overlay(`<h2>🎒 Neues Material</h2>
        <div class="mg-felder"><div><label>Name</label><input data-mnn maxlength="30" placeholder="z. B. Blauer Ordner, Knete, Leseheft"></div>
        <div><label>Bild</label><div class="mg-reihe"><input class="mg-emoji" data-mne value="📦" maxlength="8"><label class="mg-farbwahl"><input type="checkbox" data-mno> als farbiger Ordner</label><input type="color" data-mnf value="#557428" hidden></div></div></div>
        <label>Gleich eintragen bei</label>
        <div class="mg-reihe mg-wrap"><label class="mg-schalter"><input type="checkbox" data-mnz="immer" ${ziel && ziel.immer ? "checked" : ""}> jeden Tag</label>
        ${Object.entries(FAECHER).filter(([fk]) => fk !== "frei").map(([fk, f]) => `<label class="mg-schalter"><input type="checkbox" data-mnz="f|${fk}" ${ziel && ziel.fach === fk ? "checked" : ""}> ${esc(f.e)} ${esc(f.n)}</label>`).join("")}
        ${[1, 2, 3, 4, 5].map(t => `<label class="mg-schalter"><input type="checkbox" data-mnz="t|${t}" ${ziel && +ziel.tag === t ? "checked" : ""}> ${TAGE[t]}</label>`).join("")}</div>
        <div class="mg-reihe" style="margin-top:14px"><button class="mg-k" data-mnok>✓ Anlegen</button><button class="mg-k hell" data-zu>Abbrechen</button></div>`);
    iconKnoepfe(o);
    const ord = o.querySelector("[data-mno]"), farbe = o.querySelector("[data-mnf]"), name = o.querySelector("[data-mnn]");
    ord.addEventListener("change", () => farbe.hidden = !ord.checked);
    name.addEventListener("input", () => { if (/ordner/i.test(name.value) && !ord.dataset.getippt) { ord.checked = true; farbe.hidden = false; } });
    ord.addEventListener("click", () => ord.dataset.getippt = "1");
    name.focus();
    o.querySelector("[data-mnok]").addEventListener("click", () => {
        const n = name.value.trim(); if (!n) { name.focus(); return; }
        const key = "m" + neueId();
        MATERIAL[key] = { e: o.querySelector("[data-mne]").value || "📦", n: n.slice(0, 30) };
        if (ord.checked) { MATERIAL[key].e = "📁"; MATERIAL[key].farbe = farbe.value; }
        o.querySelectorAll("[data-mnz]:checked").forEach(c => { const [a, b] = c.dataset.mnz.split("|");
            if (a === "immer") (k.immer = k.immer || []).push(key);
            else if (a === "f") k.material[b] = (k.material[b] || fachInfo(b).m || []).concat(key);
            else (k.extra[b] = k.extra[b] || []).push(key); });
        o.remove(); speichern(); bearbeiten(); zeichnen();
    });
}

// Alles soll auf einen Bildschirm passen: Begrüßung in einer Zeile, Karten ohne abgeschnittenen Inhalt
function einpassen(){
    if (window.matchMedia("(max-width:900px)").matches) {   // Handy: Seite scrollt, nichts verkleinern
        document.querySelectorAll("#mgInhalt .mg-karte").forEach(k => k.classList.remove("eng", "sehr-eng"));
        const h = document.querySelector("#mgInhalt .mg-gruss h1"); if (h) h.style.fontSize = ""; return; }
    const h1 = document.querySelector("#mgInhalt .mg-gruss h1");
    if (h1) { h1.style.fontSize = ""; let g = parseFloat(getComputedStyle(h1).fontSize), n = 0;
        while (h1.scrollWidth > h1.clientWidth + 1 && g > 18 && n++ < 40) { g -= 2; h1.style.fontSize = g + "px"; } }
    const karten = () => document.querySelectorAll("#mgInhalt .mg-karte").forEach(k => {
        k.classList.remove("eng", "sehr-eng");
        if (k.scrollHeight > k.clientHeight + 2) { k.classList.add("eng"); if (k.scrollHeight > k.clientHeight + 2) k.classList.add("sehr-eng"); }
    });
    document.querySelectorAll("#mgInhalt .mg-spalte").forEach(sp => sp.classList.remove("eng", "sehr-eng"));
    karten();
    // Reicht das nicht, wird die ganze Spalte kompakter (Startklar, Dienste …) und danach noch einmal geprüft
    const voll = sp => sp.scrollHeight > sp.clientHeight + 2 || [...sp.querySelectorAll(".mg-karte")].some(k => k.scrollHeight > k.clientHeight + 2);
    document.querySelectorAll("#mgInhalt .mg-spalte").forEach(sp => {
        if (!voll(sp) && !sp.querySelector(".mg-karte.sehr-eng")) return;   // lieber alles etwas kleiner als Material ohne Namen
        sp.classList.add("eng"); karten();
        if (voll(sp)) { sp.classList.add("sehr-eng"); karten(); }
    });
}
// Nach dem Laden der Schrift neu einpassen (vorher sind die Maße noch falsch)
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const m = document.getElementById("morgen"); if (m && m.classList.contains("an")) einpassen(); });
window.addEventListener("resize", () => { if (document.getElementById("morgen") && document.getElementById("morgen").classList.contains("an")) einpassen(); });
function uhr(){
    const el = document.getElementById("mgUhr"); if (!el) return;
    const n = jetztD();
    el.textContent = String(n.getHours()).padStart(2, "0") + ":" + String(n.getMinutes()).padStart(2, "0");
}

/* ---------- Bedienung auf der Tafel ---------- */
function klick(ev){
    const t = ev.target.closest("[data-termin],[data-impuls],[data-tag],[data-wetter],[data-ding],[data-bearbeiten],[data-bdw],[data-aendern],[data-stunde],[data-startart],[data-startgross]"); if (!t) return;
    if (t.dataset.termin) { terminDialog(t.dataset.termin === "neu" ? "" : t.dataset.termin); return; }
    if (t.hasAttribute("data-impuls")) { impulsAuf = true; zeichnen(); return; }
    if (t.dataset.startart) { startModus = t.dataset.startart; zeichnen(); return; }
    if (t.dataset.startgross) { startGross(t.dataset.startgross); return; }
    if (t.dataset.aendern !== undefined || t.dataset.stunde) { tagAendern(+(t.dataset.stunde || 0)); return; }
    if (t.dataset.bdw) { if (window.kursMitBuchstabe) window.kursMitBuchstabe(t.dataset.bdw); return; }
    if (t.dataset.tag !== undefined) { tagVersatz = t.dataset.tag === "0" ? 0 : tagVersatz + +t.dataset.tag; abgehakt = {}; startModus = ""; wetterLive = null; zeichnen(); wetterLaden(); return; }
    if (t.dataset.ding) { abgehakt[t.dataset.ding] = !abgehakt[t.dataset.ding]; t.classList.toggle("ok"); return; }
    if (t.dataset.bearbeiten) { bearbeiten(t.dataset.bearbeiten); return; }
    if (t.hasAttribute("data-wetter")) wetterWahl();
}
// Stundenplan nur für einen Tag ändern (Vertretung, Ausfall, zusätzliche Stunde) – der Wochenplan bleibt
function tagAendern(fokus){
    const k = klasse(), d = tag(), wt = d.getDay(), t = iso(d);
    const aend = (k.aenderungen || {})[t] || {};
    const n = Math.max((k.plan[wt] || []).length + 1, ...Object.keys(aend).map(Number), 1);
    const opt = sel => `<option value="">– keine Stunde –</option>` + Object.entries(FAECHER).map(([key, f]) => `<option value="${key}" ${key === sel ? "selected" : ""}>${f.e} ${esc(f.n)}</option>`).join("") + (sel && !FAECHER[sel] ? `<option value="${esc(sel)}" selected>${esc(fachInfo(sel).n)}</option>` : "");
    const zeilen = [];
    for (let i = 0; i < Math.min(n, Math.max(k.zeiten.length, n)); i++) {
        const b = basisStunde(k, wt, i), a = aend[i + 1], f = a && !a.ausfall ? a.f : b.f, l = a && !a.ausfall ? a.l : b.l;
        zeilen.push(`<tr class="${fokus === i + 1 ? "fokus" : ""}"><td><b>${i + 1}.</b><br><small>${esc((k.zeiten[i] || [])[0] || "")}</small></td>
            <td><select data-af="${i + 1}">${opt(f)}</select><input data-al="${i + 1}" value="${esc(l || "")}" placeholder="Lehrkraft"></td>
            <td><label class="mg-ausfall"><input type="checkbox" data-aa="${i + 1}" ${a && a.ausfall ? "checked" : ""}> fällt aus</label>
            ${b.f ? `<small class="mg-hilfe">sonst: ${esc(fachInfo(b.f).n)}${b.l ? ", " + esc(b.l) : ""}</small>` : `<small class="mg-hilfe">sonst frei</small>`}</td></tr>`);
    }
    const o = overlay(`<h2>✏️ ${TAGE[wt]}, ${d.toLocaleDateString("de-DE")} ändern</h2>
        <p class="mg-hilfe" style="margin-top:-6px">Nur für diesen Tag – der Wochen-Stundenplan bleibt, wie er ist. Geänderte Stunden sind an der Tafel markiert.</p>
        <div class="mg-tabelle mg-aendern"><table>${zeilen.join("")}</table></div>
        <div class="mg-reihe" style="margin-top:12px"><button class="mg-k" data-aspeichern>✓ Für diesen Tag speichern</button>${Object.keys(aend).length ? `<button class="mg-k hell" data-azurueck>↺ wieder wie im Stundenplan</button>` : ""}<button class="mg-k hell" data-zu>Abbrechen</button></div>`);
    const fk = o.querySelector("tr.fokus select"); if (fk) fk.focus();
    o.querySelectorAll("[data-af]").forEach(sel => sel.addEventListener("change", () => {   // Lehrkraft beim gleichen Fach vorschlagen
        const li = o.querySelector(`[data-al="${sel.dataset.af}"]`); const g = Object.values(k.plan).flat().find(s => s && s.f === sel.value && s.l); if (g && !li.dataset.getippt) li.value = g.l; }));
    o.querySelectorAll("[data-al]").forEach(i => i.addEventListener("input", () => i.dataset.getippt = "1"));
    o.querySelector("[data-aspeichern]").addEventListener("click", () => {
        const neu = {};
        o.querySelectorAll("[data-af]").forEach(sel => { const nr = +sel.dataset.af, b = basisStunde(k, wt, nr - 1);
            const f = sel.value, l = o.querySelector(`[data-al="${nr}"]`).value.trim(), aus = o.querySelector(`[data-aa="${nr}"]`).checked;
            if (aus && b.f) neu[nr] = { ausfall: true };
            else if (f !== (b.f || "") || (f && l !== (b.l || ""))) neu[nr] = { f, l }; });
        k.aenderungen = k.aenderungen || {};
        if (Object.keys(neu).length) k.aenderungen[t] = neu; else delete k.aenderungen[t];
        aufraeumen(k); speichern(true); o.remove(); zeichnen();
    });
    const az = o.querySelector("[data-azurueck]"); if (az) az.addEventListener("click", () => { delete k.aenderungen[t]; speichern(true); o.remove(); zeichnen(); });
}
function wetterWahl(){
    const k = klasse(), heute = iso(tag());
    const o = overlay(`<h2>Wie ist das Wetter?</h2><div class="mg-wwahl">${Object.entries(WETTER).map(([key, [e, n]]) => `<button data-w="${key}"><span>${e}</span>${n}</button>`).join("")}</div>
        <div class="mg-reihe"><button class="mg-k hell" data-w="">🔄 automatisch (Wetterdienst)</button><button class="mg-k hell" data-zu>Schließen</button></div>`);
    o.querySelectorAll("[data-w]").forEach(b => b.addEventListener("click", () => {
        k.wetterManuell = k.wetterManuell || {};
        if (b.dataset.w) k.wetterManuell[heute] = b.dataset.w; else delete k.wetterManuell[heute];
        Object.keys(k.wetterManuell).forEach(x => { if (x < iso(new Date((Date.now() + zeitVersatz) - 7 * 864e5))) delete k.wetterManuell[x]; });
        speichern(); o.remove(); zeichnen();
    }));
}
function overlay(html){
    const o = document.createElement("div"); o.className = "mg-overlay";
    o.innerHTML = `<div class="mg-dialog">${html}</div>`;
    o.addEventListener("click", ev => { if (ev.target === o || ev.target.closest("[data-zu]")) o.remove(); });
    document.getElementById("morgen").appendChild(o);
    return o;
}

/* ---------- Bearbeiten ---------- */
let reiter = "klasse";
function bearbeiten(r){
    if (r) reiter = r;
    const p = document.getElementById("mgEditor"); p.classList.add("an");
    const k = klasse();
    const R = { klasse: "🏫 Klasse", plan: "🗓️ Stundenplan", material: "🎒 Auspacken", startklar: "✅ Startklar", termine: "📅 Termine & Impuls", dienste: "🧹 Dienste & Schüler der Woche", faecher: "📚 Fächer", hinweise: "📢 Hinweise" };
    const fachOpt = sel => `<option value="">–</option>` + Object.entries(FAECHER).map(([key, f]) => `<option value="${key}" ${key === sel ? "selected" : ""}>${f.e} ${esc(f.n)}</option>`).join("");
    let html = `<div class="mg-ed-kopf"><div class="mg-reiter">${Object.entries(R).map(([key, n]) => `<button class="${key === reiter ? "an" : ""}" data-reiter="${key}">${n}</button>`).join("")}</div>
        <span id="mgStatus" class="mg-status">${speicherFehler ? "⚠ " + esc(speicherFehler) : ungesichert ? "" : "✓ gespeichert"}</span><button class="mg-k" data-schliessen>✓ Fertig</button></div><div class="mg-ed-inhalt">`;
    if (reiter === "klasse") {
        html += `<label>Klasse</label><div class="mg-reihe">${D.klassen.map(x => `<button class="mg-chip ${x.id === k.id ? "an" : ""}" data-klasse="${x.id}">${esc(x.name)}</button>`).join("")}<button class="mg-chip" data-neu>+ neue Klasse</button></div>
        <div class="mg-felder">
          <div><label>Name der Klasse</label><input data-feld="name" value="${esc(k.name)}" maxlength="20"></div>
          <div><label>Klassenstufe (Darstellung)</label><select data-feld="stufe"><option value="12" ${k.stufe === "12" ? "selected" : ""}>Klasse 1/2 – große Bilder, wenig Text</option><option value="34" ${k.stufe === "34" ? "selected" : ""}>Klasse 3/4 – mit Uhrzeiten und Temperaturen</option><option value="sek" ${k.stufe === "sek" ? "selected" : ""}>Klasse 5–9 – sachlich, mit Terminen und Impuls des Tages</option></select></div>
          <div style="grid-column:1/-1"><label>Anrede in der Begrüßung</label><input data-feld="anrede" value="${esc(k.anrede || "")}" maxlength="60" placeholder="${k.stufe === "sek" ? esc(k.name) : "liebe Klasse " + esc(k.name)}"><small class="mg-hilfe">Die Begrüßung passt sich der Uhrzeit an: bis 10 Uhr „Guten Morgen, …“, bis 17 Uhr „Guten Tag, …“, danach „Guten Abend, …“. Leer = „liebe Klasse ${esc(k.name)}“. Beispiel: „ihr Füchse“.</small></div>
          <div><label>Buchstaben der Woche (leer = Feld ausblenden)</label><div class="mg-reihe"><input data-feld="buchstabe" value="${esc(k.buchstabe || "")}" maxlength="24" placeholder="z. B. m, a" style="flex:1">${kursBuchstabe() ? `<button class="mg-k hell" data-ausKurs>+ aus dem Buchstabenkurs: ${esc(kursBuchstabe())}</button>` : ""}</div><small class="mg-hilfe">Mehrere mit Komma trennen (bis zu 4), z. B. „m, a“ oder „ei, sch“. Antippen eines Buchstabens auf der Tafel öffnet ihn im Buchstabenkurs.</small></div>
          <div><label>Ort fürs Wetter</label><div class="mg-reihe"><input data-ort value="${esc((k.ort || {}).name || "")}" style="flex:1"><button class="mg-k hell" data-ortsuche>suchen</button></div><small class="mg-hilfe" id="mgOrt">${k.ort && k.ort.lat ? `📍 ${esc(k.ort.name)} (${(+k.ort.lat).toFixed(2)}, ${(+k.ort.lon).toFixed(2)})` : ""}</small></div>
        </div>
        ${window.TAFEL_LINKS_ERLAUBT ? `<div class="mg-info-box" style="margin-top:14px; background:#eef4fb; color:#2f4a1f;">📺 <b>Auf der Tafel installieren</b> – die Tafel zeigt dann <b>nur diese Morgentafel</b> (Klasse ${esc(k.name)}), ohne Login und ohne Zugriff auf den Rest des Leuchtturms. Termine und Hinweise, die du am Handy einträgst, erscheinen dort automatisch.
            <div class="mg-reihe" style="margin-top:8px"><input data-tafelname placeholder="Name der Tafel, z. B. Raum 204" maxlength="40" style="flex:1"><button class="mg-k" data-tafelneu>Tafel-Link erstellen</button></div>
            <div data-tafelausgabe></div><div data-tafelliste style="margin-top:8px"></div></div>` : ""}
        ${D.klassen.length > 1 ? `<button class="mg-k rot" data-loeschen>🗑 Klasse ${esc(k.name)} löschen</button>` : ""}`;
    } else if (reiter === "plan") {
        html += `<div class="mg-info-box">🗓️ <b>Das ist euer Wochen-Stundenplan.</b> Einmal ausfüllen – er wird im Leuchtturm gespeichert und gilt jede Woche. Die Tafel zeigt automatisch den Plan des heutigen Wochentags.</div>
        <p class="mg-hilfe">Fach und Lehrkraft je Stunde. Leere Stunden werden nicht angezeigt. Die aktuelle Stunde wird nach der Uhrzeit hervorgehoben.</p>
        <div class="mg-tabelle"><table><tr><th>Std.</th><th>Zeit</th>${[1, 2, 3, 4, 5].map(i => `<th>${TAGE[i]}</th>`).join("")}</tr>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<tr><td><b>${i + 1}.</b></td><td class="mg-zeiten"><input data-zeit="${i}|0" value="${esc((k.zeiten[i] || [])[0] || "")}" placeholder="08:00"><input data-zeit="${i}|1" value="${esc((k.zeiten[i] || [])[1] || "")}" placeholder="08:45"></td>
            ${[1, 2, 3, 4, 5].map(t => { const s = (k.plan[t] || [])[i] || {}; return `<td><select data-plan="${t}|${i}|f">${fachOpt(s.f)}</select><input data-plan="${t}|${i}|l" value="${esc(s.l || "")}" placeholder="Lehrkraft" maxlength="30"></td>`; }).join("")}</tr>`).join("")}
        </table></div>
        <label>Pausen (nach welcher Stunde?)</label>
        <div class="mg-pausen">${(k.pausen || []).map((p, i) => `<div class="mg-reihe"><span>nach der</span><select data-pause="${i}|nach">${[1, 2, 3, 4, 5, 6, 7].map(n => `<option ${+p.nach === n ? "selected" : ""}>${n}</option>`).join("")}</select><span>. Stunde:</span><input class="mg-emoji" data-pause="${i}|e" value="${esc(p.e || "")}" maxlength="8"><input data-pause="${i}|name" value="${esc(p.name)}" style="flex:1"><button class="mg-k hell" data-pauseweg="${i}">✕</button></div>`).join("")}
        <button class="mg-k hell" data-pauseplus>+ Pause</button></div>`;
    } else if (reiter === "material") {
        const chips = (aktiv, attr, ziel) => Object.entries(MATERIAL).map(([m, x]) => `<button class="mg-mini ${aktiv.includes(m) ? "an" : ""}" ${attr(m)} title="${esc(x.n)}"><span>${dingBild(m)}</span><small>${esc(x.n)}</small></button>`).join("") + `<button class="mg-mini mg-mini-neu" data-mneu="${ziel || ""}" title="Eigenes Material anlegen"><span>＋</span><small>eigenes</small></button>`;
        const imPlan = [...new Set(Object.values(k.plan).flat().map(x => x && x.f).filter(Boolean))];
        html += `<div class="mg-info-box">🎒 Einmal festlegen – alles wird im Leuchtturm gespeichert und gilt jeden Tag automatisch. Auf der Tafel erscheint: was jeden Tag gebraucht wird, plus das Material der Fächer des Tages.</div>
        <label>Jeden Tag</label>
        <div class="mg-mat breit"><div class="mg-chips">${chips(k.immer || [], m => `data-immer="${m}"`, "immer")}</div></div>
        <label>Je nach Fach</label>
        <div class="mg-matliste">${imPlan.concat(Object.keys(FAECHER)).filter((v, i, a) => a.indexOf(v) === i && v !== "frei").map(fk => { const f = fachInfo(fk), an = k.material[fk] || f.m || [];
            return `<div class="mg-mat"><b>${esc(f.e)} ${esc(f.n)}${imPlan.includes(fk) ? "" : ' <small class="mg-hilfe">(nicht im Stundenplan)</small>'}</b><div class="mg-chips">${chips(an, m => `data-mat="${fk}|${m}"`, "f|" + fk)}</div></div>`; }).join("")}</div>
        <label>Zusätzlich an bestimmten Tagen</label>
        <div class="mg-matliste">${[1, 2, 3, 4, 5].map(t => `<div class="mg-mat"><b>${TAGE[t]}</b><div class="mg-chips">${chips(k.extra[t] || [], m => `data-extra="${t}|${m}"`, "t|" + t)}</div></div>`).join("")}</div>
        <label>In der letzten Stunde (zum Abhaken auf der Tafel)</label>
        <div class="mg-liste">${(k.ende || []).map((x, i) => `<div class="mg-reihe mg-eintrag"><input class="mg-emoji" data-ee="${i}" value="${esc(x.e)}" maxlength="8"><input data-et="${i}" value="${esc(x.t)}" maxlength="80" style="flex:1"><button class="mg-k hell" data-eweg="${i}">✕</button></div>`).join("")}</div>
        <button class="mg-k hell" data-eplus style="margin-top:8px">+ Punkt</button>
        <label>Material-Liste bearbeiten (für alle Klassen)</label>
        <div class="mg-liste">${Object.entries(MATERIAL).map(([m, x]) => `<div class="mg-reihe mg-eintrag"><span class="mg-vorschau">${dingBild(m)}</span>
            <input data-mname="${m}" value="${esc(x.n)}" maxlength="30" style="flex:1">
            <input class="mg-emoji" data-memoji="${m}" value="${esc(x.e)}" maxlength="8">
            <label class="mg-farbwahl" title="als farbiger Ordner"><input type="checkbox" data-mordner="${m}" ${x.farbe ? "checked" : ""}> Ordner</label>
            ${x.farbe ? `<input type="color" data-mfarbe="${m}" value="${esc(x.farbe)}">` : ""}
            <button class="mg-k hell" data-mweg="${m}" title="entfernen">✕</button></div>`).join("")}
        </div><button class="mg-k hell" data-mplus style="margin-top:8px">+ Neues Material</button>`;
    } else if (reiter === "termine") {
        html += `<div class="mg-info-box">📅 <b>Tests &amp; Termine</b> – Tests, Klassenarbeiten, Abgaben, Vorträge, Ausflüge. Mit Fach, Datum und wer schreibt (alle, eine Gruppe oder Nachschreiber). Die Tafel zeigt die nächsten fünf mit „heute“, „morgen“ oder Wochentag – vergangene verschwinden von allein. Eintragen geht auch direkt an der Tafel mit ＋.</div>
        <button class="mg-k" data-termin="neu">＋ Test oder Termin eintragen</button>
        <div class="mg-liste" style="margin-top:8px">${(k.termine || []).slice().sort((a, b) => a.d < b.d ? -1 : 1).map(x => `<div class="mg-reihe mg-eintrag" data-termin="${esc(x.id)}" style="cursor:pointer"><span style="font-size:24px">${terminBild(x)}</span><b style="min-width:90px">${new Date(x.d + "T12:00:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" })}</b><span style="flex:1">${esc(terminText(x))}${x.w ? ` <small class="mg-hilfe">✍️ ${esc(x.w)}</small>` : ""}</span><span class="mg-k hell klein">✏️</span></div>`).join("") || `<p class="mg-hilfe">Noch keine Termine.</p>`}</div>
        <label style="margin-top:16px">A-/B-Woche</label>
        <select data-feld="ab"><option value="" ${!k.ab ? "selected" : ""}>nicht anzeigen</option><option value="gerade" ${k.ab === "gerade" ? "selected" : ""}>A-Woche = gerade Kalenderwoche</option><option value="ungerade" ${k.ab === "ungerade" ? "selected" : ""}>A-Woche = ungerade Kalenderwoche</option></select>
        <small class="mg-hilfe">Diese Woche ist KW ${kw(tag())} (${kw(tag()) % 2 ? "ungerade" : "gerade"}).</small>
        ${k.stufe === "sek" ? `<label style="margin-top:16px">Impuls des Tages</label><label class="mg-schalter"><input type="checkbox" data-impzeigen ${k.impuls !== false ? "checked" : ""}> Jeden Tag im Wechsel: Wort des Tages, Denk-Nuss, Wusstest du?, Redewendung</label>` : ""}`;
    } else if (reiter === "startklar") {
        const liste = (art, titel, hilfe) => `<label>${titel}</label><p class="mg-hilfe" style="margin:0 0 6px">${hilfe}</p>
        <div class="mg-liste">${(k[art] || []).map((x, i) => `<div class="mg-reihe mg-eintrag"><input class="mg-emoji" data-se="${art}|${i}" value="${esc(x.e)}" maxlength="8"><input data-st="${art}|${i}" value="${esc(x.t)}" maxlength="80" style="flex:1" placeholder="z. B. Jacke aufhängen"><button class="mg-k hell" data-shoch="${art}|${i}" title="nach oben" ${i ? "" : "disabled"}>↑</button><button class="mg-k hell" data-sweg="${art}|${i}" title="entfernen">✕</button></div>`).join("")}</div>
        <button class="mg-k hell" data-splus="${art}" style="margin-top:8px">+ Punkt</button>`;
        html += `<div class="mg-info-box">✅ <b>Startklar</b> – was die Kinder erledigen, bevor es losgeht. Erscheint auf der Tafel als Liste zum Abhaken: vor und in der 1. Stunde „für den Tag“, danach „für die Stunde“. Mit ⤢ kommt die Liste groß an die Tafel.</div>
        <label class="mg-schalter"><input type="checkbox" data-szeigen ${k.startZeigen ? "checked" : ""}> Startklar-Liste auf der Tafel anzeigen</label>
        ${liste("tagStart", "☀️ Startklar für den Tag", "Morgens beim Ankommen – bevor der Unterricht beginnt.")}
        ${liste("stundeStart", "🔔 Startklar für die Stunde", "Vor jeder Stunde – z. B. nach der Pause.")}`;
    } else if (reiter === "dienste") {
        html += `<label>Schüler der Woche</label>
        <div class="mg-felder"><div><small class="mg-hilfe">Name (nur Vorname) – leer = nicht anzeigen</small><input data-feld="sdw" value="${esc(k.sdw || "")}" maxlength="30" placeholder="z. B. Mia"></div>
          <div><small class="mg-hilfe">Überschrift</small><input data-feld="sdwTitel" value="${esc(k.sdwTitel || "")}" maxlength="30" placeholder="Schüler der Woche"></div></div>
        <label>Klassendienste</label>
        <label class="mg-schalter"><input type="checkbox" data-dzeigen ${k.diensteZeigen ? "checked" : ""}> Klassendienste auf der Tafel anzeigen</label>
        ${(k.dienste || []).length ? "" : `<button class="mg-k hell" data-dvorlage>Vorschlag übernehmen: ${DEF_DIENSTE.map(x => x.e + " " + esc(x.n)).join(", ")}</button>`}
        <div class="mg-liste" style="margin-top:8px">${(k.dienste || []).map((x, i) => `<div class="mg-reihe mg-eintrag">
            <input class="mg-emoji" data-de="${i}" value="${esc(x.e)}" maxlength="8">
            <input data-dn="${i}" value="${esc(x.n)}" maxlength="30" style="flex:1" placeholder="Dienst">
            <input data-dk="${i}" value="${esc(x.kind || "")}" maxlength="40" style="flex:1" placeholder="Kind(er), z. B. Ben & Lea">
            <button class="mg-k hell" data-dweg="${i}" title="entfernen">✕</button></div>`).join("")}</div>
        <div class="mg-reihe" style="margin-top:8px"><button class="mg-k hell" data-dplus>+ Dienst</button>${(k.dienste || []).length > 1 ? `<button class="mg-k hell" data-drueck>↻ Namen einen Dienst weiterrücken</button>` : ""}</div>
        <label class="mg-schalter" style="margin-top:10px"><input type="checkbox" data-dauto ${k.dienstAuto ? "checked" : ""}> Jeden Montag automatisch weiterrücken</label>`;
    } else if (reiter === "faecher") {
        html += `<div class="mg-info-box">📚 Eure Fächer – Name, Bild und Farbe ändern, Fächer löschen oder neue anlegen. Gilt für alle Klassen und den Stundenplan.</div>
        <div class="mg-liste">${Object.entries(FAECHER).map(([fk, f]) => `<div class="mg-reihe mg-eintrag" style="border-left:8px solid ${esc(f.f)}">
            <input class="mg-emoji" data-femoji="${fk}" value="${esc(f.e)}" maxlength="8">
            <input data-fname="${fk}" value="${esc(f.n)}" maxlength="30" style="flex:1">
            <input type="color" data-ffarbe="${fk}" value="${esc(f.f)}" title="Farbe">
            <button class="mg-k hell" data-fweg="${fk}" title="löschen">✕</button></div>`).join("")}
        </div><button class="mg-k hell" data-fplus style="margin-top:8px">+ Neues Fach</button>`;
    } else {
        const heute = iso(tag());
        html += `<p class="mg-hilfe">Hinweise erscheinen unter „${k.stufe === "12" ? "Denk daran!" : "Heute beachten"}“ – nur an einem Tag, jede Woche am selben Tag oder immer. Kurze Sätze sind für Erstklässler am besten.</p>
        <div class="mg-neuhinweis"><input class="mg-emoji" id="mgHE" value="📢" maxlength="8"><input id="mgHT" placeholder="z. B. Elternbrief abgeben" maxlength="80">
          <select id="mgHW"><option value="${heute}">nur am ${tag().toLocaleDateString("de-DE")}</option>${[1, 2, 3, 4, 5].map(t => `<option value="wt${t}">jeden ${TAGE[t]}</option>`).join("")}<option value="immer">immer</option></select>
          <button class="mg-k" data-hplus>+ Hinzufügen</button></div>
        <ul class="mg-hliste">${(k.hinweise || []).map(h => `<li><span>${esc(h.e)}</span><b>${esc(h.t)}</b><small>${h.wann === "immer" ? "immer" : h.wann.startsWith("wt") ? "jeden " + TAGE[+h.wann.slice(2)] : new Date(h.wann + "T12:00").toLocaleDateString("de-DE")}</small><button class="mg-k hell" data-hweg="${h.id}">✕</button></li>`).join("") || "<li class='mg-hilfe'>Noch keine Hinweise.</li>"}</ul>`;
    }
    p.innerHTML = html + "</div>";
    editorAktivieren(p, k);
}
function editorAktivieren(p, k){
    const neu = () => { speichern(); bearbeiten(); zeichnen(); };
    iconKnoepfe(p);
    if (p.querySelector("[data-tafelliste]")) tafelLinks(p, k);
    const iz = p.querySelector("[data-impzeigen]"); if (iz) iz.addEventListener("change", () => { k.impuls = iz.checked; speichern(); zeichnen(); });
    const sz = p.querySelector("[data-szeigen]"); if (sz) sz.addEventListener("change", () => { k.startZeigen = sz.checked; speichern(); zeichnen(); });
    p.querySelectorAll("[data-se],[data-st]").forEach(i => i.addEventListener("change", () => { const [art, n] = (i.dataset.se || i.dataset.st).split("|"); k[art][+n][i.dataset.se ? "e" : "t"] = i.value.trim(); speichern(); zeichnen(); }));
    p.querySelectorAll("[data-sweg]").forEach(b => b.addEventListener("click", () => { const [art, n] = b.dataset.sweg.split("|"); k[art].splice(+n, 1); neu(); }));
    p.querySelectorAll("[data-shoch]").forEach(b => b.addEventListener("click", () => { const [art, n] = b.dataset.shoch.split("|"), l = k[art], i = +n; if (i > 0) [l[i - 1], l[i]] = [l[i], l[i - 1]]; neu(); }));
    p.querySelectorAll("[data-splus]").forEach(b => b.addEventListener("click", () => { k[b.dataset.splus].push({ id: neueId(), e: "✅", t: "" }); neu(); setTimeout(() => { const l = p.querySelectorAll(`[data-st^="${b.dataset.splus}|"]`); if (l.length) l[l.length - 1].focus(); }, 50); }));
    p.querySelectorAll("[data-mneu]").forEach(b => b.addEventListener("click", () => { const z = b.dataset.mneu; materialNeu(z === "immer" ? { immer: true } : z.startsWith("f|") ? { fach: z.slice(2) } : z.startsWith("t|") ? { tag: z.slice(2) } : null); }));
    p.querySelectorAll("[data-reiter]").forEach(b => b.addEventListener("click", () => bearbeiten(b.dataset.reiter)));
    p.querySelector("[data-schliessen]").addEventListener("click", () => { if (ungesichert) senden(); p.classList.remove("an"); zeichnen(); });
    p.querySelectorAll("[data-klasse]").forEach(b => b.addEventListener("click", () => { D.aktiv = b.dataset.klasse; abgehakt = {}; wetterLive = null; neu(); wetterLaden(); }));
    const nb = p.querySelector("[data-neu]"); if (nb) nb.addEventListener("click", () => { const name = prompt("Name der neuen Klasse (z. B. 2b):"); if (!name) return; const x = neueKlasse(name.trim().slice(0, 20), klasse().stufe); x.ort = Object.assign({}, klasse().ort); x.zeiten = klasse().zeiten.map(z => z.slice()); D.klassen.push(x); D.aktiv = x.id; neu(); });
    const lb = p.querySelector("[data-loeschen]"); if (lb) lb.addEventListener("click", () => { if (!confirm(`Klasse ${k.name} mit Stundenplan und Hinweisen löschen?`)) return; D.klassen = D.klassen.filter(x => x.id !== k.id); D.aktiv = D.klassen[0].id; neu(); });
    p.querySelectorAll("[data-feld]").forEach(i => i.addEventListener("change", () => { k[i.dataset.feld] = i.dataset.feld === "buchstabe" ? i.value.trim().toLowerCase() : i.value.trim(); delete k.beispiel; speichern(); zeichnen(); }));
    p.querySelectorAll("[data-ee],[data-et]").forEach(i => i.addEventListener("change", () => { const n = +(i.dataset.ee ?? i.dataset.et); k.ende[n][i.dataset.ee !== undefined ? "e" : "t"] = i.value.trim(); speichern(); zeichnen(); }));
    p.querySelectorAll("[data-eweg]").forEach(b => b.addEventListener("click", () => { k.ende.splice(+b.dataset.eweg, 1); neu(); }));
    const ep = p.querySelector("[data-eplus]"); if (ep) ep.addEventListener("click", () => { k.ende.push({ id: neueId(), e: "✅", t: "" }); neu(); });
    const dz = p.querySelector("[data-dzeigen]"); if (dz) dz.addEventListener("change", () => { k.diensteZeigen = dz.checked; if (dz.checked && !k.dienste.length) k.dienste = DEF_DIENSTE.map(x => Object.assign({ kind: "" }, x)); neu(); });
    const dv = p.querySelector("[data-dvorlage]"); if (dv) dv.addEventListener("click", () => { k.dienste = DEF_DIENSTE.map(x => Object.assign({ kind: "" }, x)); k.diensteZeigen = true; neu(); });
    p.querySelectorAll("[data-de],[data-dn],[data-dk]").forEach(i => i.addEventListener("change", () => { const feld = i.dataset.de !== undefined ? "e" : i.dataset.dn !== undefined ? "n" : "kind"; k.dienste[+(i.dataset.de ?? i.dataset.dn ?? i.dataset.dk)][feld] = i.value.trim(); speichern(); zeichnen(); }));
    p.querySelectorAll("[data-dweg]").forEach(b => b.addEventListener("click", () => { k.dienste.splice(+b.dataset.dweg, 1); neu(); }));
    const dp = p.querySelector("[data-dplus]"); if (dp) dp.addEventListener("click", () => { k.dienste.push({ e: "⭐", n: "", kind: "" }); neu(); });
    const dr = p.querySelector("[data-drueck]"); if (dr) dr.addEventListener("click", () => { diensteRuecken(k, 1); neu(); });
    const da = p.querySelector("[data-dauto]"); if (da) da.addEventListener("change", () => { k.dienstAuto = da.checked; k.dienstWoche = wocheNr(jetztD()); speichern(); });
    const ak = p.querySelector("[data-ausKurs]"); if (ak) ak.addEventListener("click", () => { const neu = kursBuchstabe(), l = buchstabenDerWoche(k); if (!l.includes(neu)) l.push(neu); k.buchstabe = l.slice(-4).join(", "); p.querySelector('[data-feld="buchstabe"]').value = k.buchstabe; speichern(); zeichnen(); });
    const os = p.querySelector("[data-ortsuche]");
    if (os) os.addEventListener("click", async () => {
        const name = p.querySelector("[data-ort]").value.trim(); if (!name) return;
        const info = p.querySelector("#mgOrt"); info.textContent = "suche …";
        try { const r = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=de&name=" + encodeURIComponent(name)); const j = await r.json(); const t = j.results && j.results[0];
            if (!t) { info.textContent = "Ort nicht gefunden."; return; }
            k.ort = { name: t.name, lat: t.latitude, lon: t.longitude }; info.textContent = `📍 ${t.name} (${t.admin1 || ""})`; speichern(); wetterLaden();
        } catch (x) { info.textContent = "Wetterdienst nicht erreichbar."; }
    });
    p.querySelectorAll("[data-zeit]").forEach(i => i.addEventListener("change", () => { const [z, s] = i.dataset.zeit.split("|").map(Number); while (k.zeiten.length <= z) k.zeiten.push(["", ""]); k.zeiten[z][s] = i.value.trim(); speichern(); }));
    p.querySelectorAll("[data-plan]").forEach(i => i.addEventListener("change", () => {
        const [t, z, feld] = i.dataset.plan.split("|"); const l = k.plan[t] = k.plan[t] || [];
        while (l.length <= +z) l.push({ f: "", l: "" });
        l[+z][feld] = i.value.trim(); delete k.beispiel;
        // Lehrkraft beim Fach merken und in leeren Feldern vorschlagen
        if (feld === "f" && !l[+z].l) { const gleich = Object.values(k.plan).flat().find(s => s && s.f === i.value && s.l); if (gleich) { l[+z].l = gleich.l; const li = p.querySelector(`[data-plan="${t}|${z}|l"]`); if (li) li.value = gleich.l; } }
        while (l.length && !l[l.length - 1].f && !l[l.length - 1].l) l.pop();
        speichern(); zeichnen();
    }));
    p.querySelectorAll("[data-pause]").forEach(i => i.addEventListener("change", () => { const [n, feld] = i.dataset.pause.split("|"); k.pausen[+n][feld] = feld === "nach" ? +i.value : i.value.trim(); speichern(); zeichnen(); }));
    p.querySelectorAll("[data-pauseweg]").forEach(b => b.addEventListener("click", () => { k.pausen.splice(+b.dataset.pauseweg, 1); neu(); }));
    const pp = p.querySelector("[data-pauseplus]"); if (pp) pp.addEventListener("click", () => { (k.pausen = k.pausen || []).push({ nach: 3, name: "Hofpause", e: "🛝" }); neu(); });
    p.querySelectorAll("[data-mat]").forEach(b => b.addEventListener("click", () => { const [f, m] = b.dataset.mat.split("|"); const l = k.material[f] = (k.material[f] || fachInfo(f).m || []).slice(); const i = l.indexOf(m); i >= 0 ? l.splice(i, 1) : l.push(m); b.classList.toggle("an"); speichern(); }));
    p.querySelectorAll("[data-immer]").forEach(b => b.addEventListener("click", () => { const m = b.dataset.immer, l = k.immer = k.immer || []; const i = l.indexOf(m); i >= 0 ? l.splice(i, 1) : l.push(m); b.classList.toggle("an"); speichern(); }));
    p.querySelectorAll("[data-mname]").forEach(i => i.addEventListener("change", () => { MATERIAL[i.dataset.mname].n = i.value.trim() || MATERIAL[i.dataset.mname].n; neu(); }));
    p.querySelectorAll("[data-memoji]").forEach(i => i.addEventListener("change", () => { MATERIAL[i.dataset.memoji].e = i.value.trim() || "❔"; neu(); }));
    p.querySelectorAll("[data-mordner]").forEach(i => i.addEventListener("change", () => { const x = MATERIAL[i.dataset.mordner]; if (i.checked) x.farbe = x.farbe || "#557428"; else delete x.farbe; neu(); }));
    p.querySelectorAll("[data-mfarbe]").forEach(i => i.addEventListener("change", () => { MATERIAL[i.dataset.mfarbe].farbe = i.value; neu(); }));
    p.querySelectorAll("[data-mweg]").forEach(b => b.addEventListener("click", () => { const m = b.dataset.mweg; if (!confirm(`„${MATERIAL[m].n}“ aus der Liste löschen? Es verschwindet auch bei allen Fächern.`)) return;
        delete MATERIAL[m]; D.klassen.forEach(x => { x.immer = (x.immer || []).filter(y => y !== m); Object.keys(x.material).forEach(f => x.material[f] = x.material[f].filter(y => y !== m)); Object.keys(x.extra).forEach(t => x.extra[t] = x.extra[t].filter(y => y !== m)); });
        Object.values(FAECHER).forEach(f => f.m = (f.m || []).filter(y => y !== m)); neu(); }));
    const mp = p.querySelector("[data-mplus]"); if (mp) mp.addEventListener("click", () => materialNeu(null));
    p.querySelectorAll("[data-fname]").forEach(i => i.addEventListener("change", () => { FAECHER[i.dataset.fname].n = i.value.trim() || FAECHER[i.dataset.fname].n; neu(); }));
    p.querySelectorAll("[data-femoji]").forEach(i => i.addEventListener("change", () => { FAECHER[i.dataset.femoji].e = i.value.trim() || "📌"; neu(); }));
    p.querySelectorAll("[data-ffarbe]").forEach(i => i.addEventListener("change", () => { FAECHER[i.dataset.ffarbe].f = i.value; neu(); }));
    p.querySelectorAll("[data-fweg]").forEach(b => b.addEventListener("click", () => { const fk = b.dataset.fweg, imPlan = D.klassen.some(x => Object.values(x.plan).flat().some(s => s && s.f === fk));
        if (!confirm(`Fach „${FAECHER[fk].n}“ löschen?` + (imPlan ? " Es wird auch aus dem Stundenplan entfernt." : ""))) return;
        delete FAECHER[fk]; D.klassen.forEach(x => { Object.values(x.plan).forEach(t => (t || []).forEach(s => { if (s && s.f === fk) { s.f = ""; s.l = ""; } })); delete x.material[fk]; }); neu(); }));
    const fp = p.querySelector("[data-fplus]"); if (fp) fp.addEventListener("click", () => { const n = prompt("Name des neuen Fachs:"); if (!n || !n.trim()) return; FAECHER["f" + neueId()] = { n: n.trim().slice(0, 30), e: "📌", f: "#607d8b", m: [] }; neu(); });
    p.querySelectorAll("[data-extra]").forEach(b => b.addEventListener("click", () => { const [t, m] = b.dataset.extra.split("|"); const l = k.extra[t] = k.extra[t] || []; const i = l.indexOf(m); i >= 0 ? l.splice(i, 1) : l.push(m); b.classList.toggle("an"); speichern(); }));
    const hp = p.querySelector("[data-hplus]");
    if (hp) hp.addEventListener("click", () => { const t = p.querySelector("#mgHT").value.trim(); if (!t) return; (k.hinweise = k.hinweise || []).push({ id: neueId(), e: p.querySelector("#mgHE").value, t, wann: p.querySelector("#mgHW").value }); aufraeumen(k); neu(); });
    p.querySelectorAll("[data-hweg]").forEach(b => b.addEventListener("click", () => { k.hinweise = k.hinweise.filter(h => h.id !== b.dataset.hweg); neu(); }));
}
// Buchstaben der Woche: „m, a“ → ["m", "a"] (bis zu 4)
function buchstabenDerWoche(k){ return [...new Set(String(k.buchstabe || "").toLowerCase().split(/[\s,;\/+&]+|\bund\b/).map(x => x.trim()).filter(x => x && x.length <= 3))].slice(0, 4); }
// Buchstabe der Stunde aus dem Buchstabenkurs (auf diesem Gerät)
function kursBuchstabe(){ try { return (JSON.parse(localStorage.getItem("tb_buchstabenkurs") || "{}").aktuell) || ""; } catch (x) { return ""; } }
// Alte Tages-Hinweise (älter als 2 Wochen) entfernen
function aufraeumen(k){ const grenze = iso(new Date((Date.now() + zeitVersatz) - 14 * 864e5)); k.hinweise = (k.hinweise || []).filter(h => !/^\d{4}-/.test(h.wann) || h.wann >= grenze);
    Object.keys(k.aenderungen || {}).forEach(t => { if (t < grenze) delete k.aenderungen[t]; });
    k.termine = (k.termine || []).filter(t => t.d >= grenze); }

/* ---------- Tafel-App installieren ---------- */
let installAngebot = null;
const alsApp = () => window.matchMedia("(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)").matches || navigator.standalone;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installAngebot = e; const b = document.getElementById("mgInstall"); if (b && !alsApp()) b.hidden = false; });
window.addEventListener("appinstalled", () => { installAngebot = null; const b = document.getElementById("mgInstall"); if (b) b.hidden = true; });
async function installieren(){
    if (installAngebot) { installAngebot.prompt(); try { await installAngebot.userChoice; } catch (x) {} installAngebot = null; return; }
    const ua = navigator.userAgent, edge = /Edg\//.test(ua), android = /Android/.test(ua), chrome = /Chrome\//.test(ua) && !edge;
    overlay(`<h2>📲 Morgentafel auf der Tafel einrichten</h2>
        <div class="mg-info-box" style="background:#eef4fb;color:#2f4a1f">Je nach Tafel heißt der Menüpunkt etwas anders. Wichtig ist nur: Die Seite soll als Symbol auf der Tafel liegen.</div>
        <div class="mg-anl ${edge ? "an" : ""}"><b>Microsoft Edge</b> (Windows): oben rechts <b>⋯</b> → <b>Apps</b> → <b>„Diese Website als App installieren“</b> → Installieren.</div>
        <div class="mg-anl ${chrome && !android ? "an" : ""}"><b>Google Chrome</b> (Windows): oben rechts <b>⋮</b> → <b>„Streamen, speichern und teilen“</b> → <b>„Seite als App installieren …“</b> (in älteren Versionen direkt: „Guten Morgen installieren“).</div>
        <div class="mg-anl ${android ? "an" : ""}"><b>Android-Tafel</b> (z. B. mit eigenem Tafel-Browser oder Chrome): Menü <b>⋮</b> → <b>„Zum Startbildschirm hinzufügen“</b> bzw. <b>„App installieren“</b>. Fehlt der Punkt: als <b>Lesezeichen</b> speichern oder die Seite als <b>Startseite</b> des Browsers festlegen.</div>
        <div class="mg-anl"><b>Geht gar nichts?</b> Kein Problem – dann diese Seite einfach offen lassen oder als Lesezeichen bzw. Startseite speichern und mit <b>⤢ Vollbild</b> (oben rechts oder Taste <b>F11</b>) anzeigen. Die Tafel bleibt freigeschaltet, auch ohne App.</div>
        <div class="mg-reihe" style="margin-top:12px"><button class="mg-k" data-zu>OK</button></div>`);
}

/* ---------- Tafel-Links: die Morgentafel als eigene App auf der digitalen Tafel ---------- */
async function tafelApi(daten){
    const r = await fetch("morgen/zugang.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-CSRF": window.TAFEL_CSRF || "" }, body: JSON.stringify(daten) });
    return r.json();
}
function tafelLinks(p, k){
    const liste = p.querySelector("[data-tafelliste]"), aus = p.querySelector("[data-tafelausgabe]");
    const zeigen = l => { liste.innerHTML = (l || []).length ? `<small class="mg-hilfe">Freigeschaltete Tafeln:</small>` + l.map(t => `<div class="mg-reihe mg-eintrag"><span>📺</span><b style="flex:1">${esc(t.name)}</b><small class="mg-hilfe">${esc((D.klassen.find(x => x.id === t.klasse) || {}).name || "")} · seit ${esc(new Date(t.erstellt + "T12:00:00").toLocaleDateString("de-DE"))}</small><button class="mg-k hell klein" data-tafelweg="${esc(t.id)}" title="Diese Tafel sperren">sperren</button></div>`).join("") : "";
        liste.querySelectorAll("[data-tafelweg]").forEach(b => b.addEventListener("click", async () => { if (!confirm("Diese Tafel sperren? Sie zeigt die Morgentafel dann nicht mehr.")) return; const j = await tafelApi({ aktion: "loeschen", id: b.dataset.tafelweg }); if (j.ok) zeigen(j.liste); })); };
    tafelApi({ aktion: "liste" }).then(j => { if (j.ok) zeigen(j.liste); }).catch(() => {});
    p.querySelector("[data-tafelneu]").addEventListener("click", async () => {
        const name = p.querySelector("[data-tafelname]").value.trim() || "Tafel " + k.name;
        try {
            const j = await tafelApi({ aktion: "neu", name, klasse: k.id });
            if (!j.ok) { alert(j.fehler || "Nicht möglich."); return; }
            zeigen(j.liste);
            aus.innerHTML = `<div class="mg-tafellink"><b>So geht's auf der Tafel:</b>
                <ol><li>Auf der Tafel im Browser diese Adresse eintippen:<div class="mg-tadr">${esc(j.adresse)}</div></li>
                <li>Den Tafel-Code eingeben:<div class="mg-tcode">${esc(j.code)}</div></li>
                <li>Oben auf der Tafel auf <b>„📲 Als App installieren“</b> tippen – dort steht genau, wie es auf diesem Gerät geht. Fertig: Das Symbol <b>„Guten Morgen“</b> öffnet die Morgentafel im Vollbild.</li></ol>
                <small class="mg-hilfe">Der Code gilt nur für die Morgentafel und muss auf jeder Tafel nur einmal eingegeben werden. Groß-/Kleinschreibung und Bindestrich sind egal.</small></div>`;
        } catch (x) { alert("Keine Verbindung zum Leuchtturm."); }
    });
}

/* ---------- Öffnen / Schließen ---------- */
function oeffnen(stufe){
    if (window.TB_ERLAUBT && !window.TB_ERLAUBT.morgen) return;
    // Kachel „für die Großen“: eine Klasse 5–9 wählen – gibt es noch keine, wird eine angelegt
    if (stufe === "sek" && klasse().stufe !== "sek") {
        let s = D.klassen.find(x => x.stufe === "sek");
        if (!s) { s = neueKlasse("7a", "sek"); s.beispiel = true; D.klassen.push(s); }
        D.aktiv = s.id; speichern();
    } else if (stufe === "gs" && klasse().stufe === "sek") { const g = D.klassen.find(x => x.stufe !== "sek"); if (g) { D.aktiv = g.id; speichern(); } }
    const w = document.getElementById("morgen");
    w.classList.add("an"); document.getElementById("uebersicht").style.display = "none";
    if (!window.TAFEL_APP) history.replaceState(null, "", location.pathname + location.search + (klasse().stufe === "sek" ? "#morgen-sek" : "#morgen"));
    D.klassen.forEach(aufraeumen);
    if (autoGerueckt) { autoGerueckt = false; speichern(); }
    zeichnen(); wetterLaden();
    if (klasse().beispiel) setTimeout(() => bearbeiten("klasse"), 400);
}
function schliessen(){ if (window.TAFEL_APP && /^(morgen|morgen-sek|)$/.test(window.TAFEL_APP.baustein || "")) return; document.getElementById("morgen").classList.remove("an"); document.getElementById("uebersicht").style.display = ""; history.replaceState(null, "", location.pathname); }
document.addEventListener("DOMContentLoaded", () => {
    const w = document.getElementById("morgen"); if (!w) return;
    w.addEventListener("click", klick);
    let letzteMinute = -1;   // jede Minute neu zeichnen: Stundenwechsel, blasse Stunden, Material der Stunde
    setInterval(() => { if (!w.classList.contains("an")) return; uhr(); const m = jetztD().getMinutes(); if (m !== letzteMinute) { if (letzteMinute >= 0) zeichnen(); letzteMinute = m; } }, 1000);
    setInterval(() => { if (w.classList.contains("an")) wetterLaden(); }, 30 * 60 * 1000);
    // Tafel-App: Klasse, für die der Tafel-Code erstellt wurde
    if (window.TAFEL_APP && window.TAFEL_APP.klasse && D.klassen.some(k => k.id === window.TAFEL_APP.klasse)) D.aktiv = window.TAFEL_APP.klasse;
    const tb = window.TAFEL_APP ? (window.TAFEL_APP.baustein || "morgen-alt") : "";
    if (tb === "morgen-alt" || tb === "morgen" || tb === "morgen-sek") {
        // Tafel-App: immer die Morgentafel
        if (tb === "morgen-alt") oeffnen(); else oeffnen(window.TAFEL_APP.klasse ? undefined : (tb === "morgen-sek" ? "sek" : "gs"));
        // Bildschirm nicht ausgehen lassen, solange die Tafel offen ist
        const wach = () => { try { if (navigator.wakeLock && document.visibilityState === "visible") navigator.wakeLock.request("screen").catch(() => {}); } catch (x) {} };
        wach(); document.addEventListener("visibilitychange", wach);
        const ib = document.getElementById("mgInstall"); if (ib && !alsApp()) ib.hidden = false;
        // einmal pro Stunde neu laden: Änderungen vom Handy (Termine, Hinweise) kommen so auf die Tafel
        setInterval(() => { if (!document.getElementById("mgEditor").classList.contains("an") && !document.querySelector(".mg-overlay")) location.reload(); }, 60 * 60 * 1000);
    }
    else if (!tb && location.hash === "#morgen") oeffnen(); else if (!tb && location.hash === "#morgen-sek") oeffnen("sek");
    window.addEventListener("hashchange", () => { if (location.hash === "#morgen") oeffnen(); else if (location.hash === "#morgen-sek") oeffnen("sek"); });
});
window.tafelMorgen = { installieren, oeffnen, schliessen, bearbeiten: () => bearbeiten(), startklar: art => { oeffnen(); setTimeout(() => startGross(art), 150); } };
})();
