/* ============================================================
   Leuchtturm – Weitere Aufmerksamkeits-Blätter für Klasse 5–9
   Klasse 5–6 und Klasse 7–9 bekommen eigene Blätter, damit sich
   die beiden Stufen wirklich unterscheiden.
   Buchstaben, Wortbausteine und genaues Lesen/Abschreiben – passend zum LRS-Training, nichts Kindliches.
   Jedes Blatt füllt genau eine A4-Seite (.fs-fuell).
   Wird vor dem Hauptskript geladen und dort an die Kataloge angehängt.
   ============================================================ */
(function(){
const kl = ctx => Number((ctx && ctx.g && ctx.g.klasse) || lt_klasse());
const gross = ctx => kl(ctx) >= 7;
const st = ctx => Math.min(3, Math.max(0, ({ leicht: -1, mittel: 0, schwer: 1 }[(ctx && ctx.g && ctx.g.schwierigkeit) || "mittel"] || 0) + (gross(ctx) ? 1 : 0) + (fs_profi(ctx) ? 1 : 0) + 1));
const BOX = (inhalt, b = 52, h = 42) => `<span class="fs-box" style="width:${b}px; height:${h}px; flex:none;">${inhalt}</span>`;
const ziel = t => `<div class="fs-ziel ax-ziel">${t}</div>`;
const euro = c => (c / 100).toFixed(2).replace(".", ",") + " €";
const frage = (i, text, loesung, breit = 120) => `<div class="fs-karte" style="padding:7px 12px;"><div class="fs-reihe-nr">${i + 1}</div><span style="flex:1; font-size:16px;">${text}</span>${BOX(L(ws_esc(String(loesung)), "font-size:15px;"), breit, 38)}</div>`;
const M = x => `<span class="ay-m">${x}</span>`;   // Lösungsmarke ohne Platzbedarf (verrät nichts auf dem Kinderblatt)
const fragenZiehen = liste => { let v = []; return () => { if (!v.length) v = mische(liste.slice()); return v.pop(); }; };

/* ---------- ie oder ei? (Buchstaben-Suche) ---------- */
const PAARE = [["ie", "ei"], ["ei", "ie"], ["ck", "kc"], ["tz", "zt"], ["ss", "sß"], ["pf", "fp"], ["ch", "hc"], ["eu", "ue"]];
function ay_buchstabenpaar(ctx){
    const g = gross(ctx), s = st(ctx), laenge = [24, 26, 26, 28][s];
    const ZUFALL = "abdeghiklmnorstu";
    const zeile = i => {
        const [ziel, falle] = g ? zufallsElement(PAARE) : (i % 2 ? PAARE[1] : PAARE[0]);
        const r = [...Array(laenge)].map(() => ZUFALL[zufallsZahl(0, ZUFALL.length - 1)]);
        const setze = (paar, k) => { const p = zufallsZahl(0, laenge - 2); r[p] = paar[0]; r[p + 1] = paar[1]; };
        for (let k = 0; k < zufallsZahl(2, 4); k++) setze(ziel); for (let k = 0; k < zufallsZahl(2, 4); k++) setze(falle);
        const t = r.join(""); let html = "", n = 0;
        for (let k = 0; k < t.length; k++){ if (t.slice(k, k + 2) === ziel){ html += M(ziel); n++; k++; } else html += t[k]; }
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><span style="font:700 26px/1 var(--ws-schrift); color:#557428; min-width:46px; text-align:center;">${ziel}</span><div class="fs-reihe-inhalt" style="font:600 21px/1.6 var(--ws-schrift); letter-spacing:2px; min-width:0; overflow-wrap:anywhere;"><span>${html}</span></div><div class="fs-zaehl">${L(n)}</div></div>`;
    };
    return { titel: g ? "Buchstabenpaare suchen" : "ie oder ei?", zeile, html: `
        ${ziel(g ? "Links steht das gesuchte Buchstabenpaar. In der Reihe versteckt sich auch der Verdreher (z. B. <b>kc</b> statt <b>ck</b>) – der zählt nicht!" : "Gesucht ist nur das grüne Paar: in manchen Zeilen <b>ie</b>, in anderen <b>ei</b>. Der Verdreher zählt nicht!")}
        ${ws_aufgabe(1, "Lies jede Reihe langsam von links nach rechts. Kreise das gesuchte Buchstabenpaar ein und schreibe die Anzahl ins Kästchen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Doppelte Wörter ---------- */
const AEHNLICH = [["Haus", "Maus", "Laus", "Haut"], ["Hund", "Mund", "rund", "Hand"], ["Rose", "Hose", "Dose", "Nase"], ["Bein", "Wein", "Stein", "Schein"], ["Wald", "Wand", "Welt", "Wild"], ["Kanne", "Tanne", "Wanne", "Panne"],
    ["Kopf", "Topf", "Zopf", "Knopf"], ["Biene", "Birne", "Bühne", "Beine"], ["Ente", "Ernte", "Rente", "Ende"], ["Wiese", "Weise", "Riese", "Reise"], ["Seife", "Seite", "Saite", "Reife"], ["Ring", "Rind", "Rang", "Ding"]];
const AEHNLICH_GROSS = [["Schlange", "Schlinge", "Schlauch", "Stange"], ["Erfahrung", "Ernährung", "Erfindung", "Erholung"], ["Zeitung", "Zeichnung", "Leitung", "Zeitlupe"], ["Verbindung", "Vermutung", "Verbreitung", "Verbesserung"],
    ["Abteilung", "Ableitung", "Anleitung", "Aufteilung"], ["Beobachtung", "Betrachtung", "Bewertung", "Beachtung"], ["Gewitter", "Gewicht", "Gewinner", "Gewinde"], ["Kartoffel", "Pantoffel", "Kartei", "Karton"], ["Bremse", "Brause", "Brille", "Brise"]];
function ay_doppelteWoerter(ctx){
    const g = gross(ctx), s = st(ctx), anzahl = [9, 10, 11, 12][s];
    const zeile = i => {
        const pool = mische((g ? AEHNLICH_GROSS : AEHNLICH).slice()).slice(0, 3).flat();
        const basis = mische(pool).slice(0, anzahl - 2), doppelt = mische(basis).slice(0, s >= 2 ? 2 : 1);
        const liste = mische(basis.concat(doppelt, s >= 2 ? [] : [zufallsElement(pool.filter(w => !basis.includes(w)))]).filter(Boolean));
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><div class="fs-reihe-inhalt" style="font:400 ${g ? 18 : 20}px/1.7 var(--ws-schrift); display:flex; flex-wrap:wrap; gap:0 16px;">${liste.map(w => `<span>${doppelt.includes(w) ? M(ws_esc(w)) : ws_esc(w)}</span>`).join("")}</div><div class="fs-zaehl">${L(doppelt.length)}</div></div>`;
    };
    return { titel: "Doppelte Wörter finden", zeile, html: `
        ${ziel("In jeder Zeile steht mindestens ein Wort <b>zweimal</b>. Die anderen sehen nur ähnlich aus – Buchstabe für Buchstabe prüfen!")}
        ${ws_aufgabe(1, "Kreise beide gleichen Wörter ein. Schreibe ins Kästchen, wie viele Wörter doppelt vorkommen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Buchstaben im Satz zählen (Kl. 5–6) ---------- */
function ay_buchstabenZaehlen(ctx){
    const s = st(ctx), quelle = FX_SAETZE[s >= 2 ? 2 : 1].concat(s >= 2 ? FX_SAETZE[1] : []), ziehen = fragenZiehen(quelle);
    const zeile = i => {
        const satz = ziehen(), kand = ["e", "n", "r", "s", "t", "a", "i", "h", "l"].filter(b => satz.toLowerCase().split(b).length > 2), b = zufallsElement(kand.length ? kand : ["e"]);
        let n = 0; const html = [...satz].map(z => z.toLowerCase() === b ? (n++, M(z)) : ws_esc(z)).join("");
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><span style="font:700 24px/1 var(--ws-schrift); color:#557428; min-width:46px; text-align:center;">${b}</span><div class="fs-reihe-inhalt" style="font:400 19px/1.6 var(--ws-schrift);"><span>${html}</span></div><div class="fs-zaehl">${L(n)}</div></div>`;
    };
    return { titel: "Buchstaben im Satz zählen", zeile, html: `
        ${ziel("Groß und klein zählen beide: Bei <b>e</b> zählt also auch <b>E</b>.")}
        ${ws_aufgabe(1, "Lies den Satz und tippe dabei jeden Buchstaben mit dem Stift an. Kreise den grünen Buchstaben überall ein und schreibe ins Kästchen, wie oft er vorkommt.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Abschrift prüfen (Kl. 7–9) ---------- */
const NACHRICHT = [
    ["Das {a} am {tag} fällt aus. Bitte bringt stattdessen {ding} mit und kommt in die {ort}.", { a: ["Training", "Schwimmen", "Theaterprojekt", "Chortreffen"] }],
    ["Am {tag} treffen wir uns um {zahl} Uhr vor der {ort}. Vergesst eure {ding} nicht.", {}],
    ["Wegen der {grund} beginnt der Unterricht am {tag} erst in der {stunde} Stunde. Wir treffen uns in der {ort}.", {}],
    ["Die {a} wird auf {tag} verschoben. Wer {ding} braucht, meldet sich bis {zahl} Uhr im Sekretariat.", { a: ["Klassenfahrt", "Projektwoche", "Exkursion", "Lesenacht"] }],
];
const SLOTS = { tag: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"], zahl: ["sieben", "acht", "neun", "zehn", "elf", "zwölf"], ort: ["Turnhalle", "Aula", "Bibliothek", "Mensa", "Schulküche"],
    ding: ["Sportzeug", "Turnschuhe", "Trinkflaschen", "Schülerausweise", "Regenjacken", "Taschenrechner"], grund: ["Zeugniskonferenz", "Dienstberatung", "Feueralarmprobe", "Personalversammlung"], stunde: ["zweiten", "dritten", "vierten"] };
function ay_abschrift(ctx){
    const s = st(ctx);
    const zeile = i => {
        const [tpl, extra] = zufallsElement(NACHRICHT), S = { ...SLOTS, ...extra }, wahl = {};
        const keys = [...tpl.matchAll(/\{(\w+)\}/g)].map(m => m[1]); keys.forEach(k => wahl[k] = zufallsElement(S[k]));
        const fehler = zufallsZahl(0, Math.min(keys.length, s >= 3 ? 3 : 2)), aendern = mische(keys).slice(0, fehler), kopie = { ...wahl };
        aendern.forEach(k => kopie[k] = zufallsElement(S[k].filter(x => x !== wahl[k])));
        const text = (w, mark) => tpl.replace(/\{(\w+)\}/g, (_, k) => mark && aendern.includes(k) ? M(ws_esc(w[k])) : ws_esc(w[k]));
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><div class="fs-reihe-inhalt" style="display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:4px 14px; font-size:14px; line-height:1.45;"><div><div style="font-size:11px; font-weight:700; color:#557428;">ORIGINAL</div>${text(wahl)}</div><div style="border-left:2px dashed #b3c69a; padding-left:12px;"><div style="font-size:11px; font-weight:700; color:#557428;">ABSCHRIFT</div>${text(kopie, true)}</div></div><div class="fs-zaehl">${L(fehler)}</div></div>`;
    };
    return { titel: "Abschrift prüfen", zeile, html: `
        ${ziel("Jemand hat Nachrichten für die Schul-Website abgeschrieben. Dabei sind manchmal <b>ganze Wörter</b> vertauscht worden – 0, 1, 2 oder mehr.")}
        ${ws_aufgabe(1, "Vergleiche Wort für Wort. Unterstreiche in der Abschrift jedes Wort, das anders ist als im Original, und schreibe die Anzahl ins Kästchen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Wortliste abgleichen (Kl. 7–9) ---------- */
function ay_wortliste(ctx){
    const s = st(ctx), n = [4, 5, 5, 6][s];
    const zeile = i => {
        const gruppen = mische(AEHNLICH_GROSS.concat(AEHNLICH).slice()).slice(0, n), orig = gruppen.map(g => zufallsElement(g));
        const f = zufallsZahl(0, 2), stellen = mische([...orig.keys()]).slice(0, f), kopie = orig.map((w, k) => stellen.includes(k) ? zufallsElement(gruppen[k].filter(x => x !== w)) : w);
        const spalte = (liste, mark) => liste.map((w, k) => `<div>${mark && stellen.includes(k) ? M(ws_esc(w)) : ws_esc(w)}</div>`).join("");
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><div class="fs-reihe-inhalt" style="display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:0 14px; font:400 17px/1.5 var(--ws-schrift);"><div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:0 10px;">${spalte(orig)}</div><div style="border-left:2px dashed #b3c69a; padding-left:12px; display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:0 10px;">${spalte(kopie, true)}</div></div><div class="fs-zaehl">${L(f)}</div></div>`;
    };
    return { titel: "Wortlisten abgleichen", zeile, html: `
        ${ziel("Links steht die Originalliste, rechts eine Kopie. In der Kopie wurden manche Wörter durch ein <b>ähnlich aussehendes</b> Wort ersetzt.")}
        ${ws_aufgabe(1, "Vergleiche Zeile für Zeile. Markiere in der Kopie jedes Wort, das nicht genau gleich ist, und schreibe die Anzahl ins Kästchen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Wortbausteine suchen (ver/fer, ig/lich …) ---------- */
const BAUSTEIN_VORNE = {
    ver: ["verlieren", "verstecken", "vergessen", "verkaufen", "verbinden", "verraten", "Verkehr", "Verband", "verschieden", "verletzen", "verstehen", "Versuch"],
    vor: ["vorlesen", "Vorhang", "Vorsicht", "vorbei", "vorher", "Vortrag", "Vorname", "vorsichtig", "Vorteil", "vorstellen"],
    fer: ["Ferien", "Fernseher", "Ferkel", "fertig", "Ferse", "fern"],
    for: ["Forelle", "Form", "Forscher", "fordern", "Forst"],
    ge: ["Geschenk", "Gewitter", "gesund", "Gemüse", "Gesicht", "Geduld", "Gefahr", "Gebirge"],
    andere: ["Fenster", "Vogel", "Vater", "Feder", "Ventil", "Vase", "voll", "Fabrik", "Garten", "Gabel", "fallen", "Faden"] };
const BAUSTEIN_HINTEN = {
    ig: ["lustig", "König", "fertig", "mutig", "Honig", "eilig", "richtig", "wichtig", "Essig", "ruhig", "geduldig", "zwanzig"],
    lich: ["freundlich", "ehrlich", "glücklich", "gefährlich", "deutlich", "pünktlich", "plötzlich", "herrlich", "täglich", "ängstlich"],
    ung: ["Zeitung", "Rechnung", "Wohnung", "Übung", "Meinung", "Lösung", "Hoffnung", "Erfahrung", "Bewegung", "Werbung"],
    heit: ["Freiheit", "Gesundheit", "Kindheit", "Schönheit", "Krankheit", "Wahrheit", "Dummheit", "Sicherheit"],
    keit: ["Freundlichkeit", "Fähigkeit", "Möglichkeit", "Pünktlichkeit", "Ehrlichkeit", "Schwierigkeit", "Höflichkeit", "Fröhlichkeit"],
    andere: ["Tiger", "Leiter", "Schlitten", "Brille", "Kissen", "Pinsel", "Löffel", "Bäcker", "Kaktus", "Teppich", "Rettich"] };
const FALLEN_VORNE = { ver: "fer", vor: "for", fer: "ver", for: "vor", ge: "andere" }, FALLEN_HINTEN = { ig: "lich", lich: "ig", ung: "andere", heit: "keit", keit: "heit" };
function ay_bausteine(ctx){
    const g = gross(ctx), s = st(ctx), n = [8, 9, 10, 11][s], B = g ? BAUSTEIN_HINTEN : BAUSTEIN_VORNE, F = g ? FALLEN_HINTEN : FALLEN_VORNE;
    const ziele = Object.keys(B).filter(k => k !== "andere" && (g || ["ver", "vor", "ge"].includes(k)));
    const passt = (w, z) => g ? w.toLowerCase().endsWith(z) : w.toLowerCase().startsWith(z);
    const zeile = i => {
        const z = ziele[i % ziele.length], treffer = zufallsZahl(2, Math.min(4, n - 3));
        const ja = mische(B[z].slice()).slice(0, treffer), falle = mische(B[F[z]].slice()).slice(0, Math.min(3, n - treffer - 1));
        const rest = mische(Object.values(B).flat().filter(w => !passt(w, z) && !falle.includes(w))).slice(0, n - treffer - falle.length);
        const liste = mische(ja.concat(falle, rest)), anz = liste.filter(w => passt(w, z)).length;
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><span style="font:700 22px/1 var(--ws-schrift); color:#557428; min-width:62px; text-align:center;">${g ? "-" + z : z + "-"}</span><div class="fs-reihe-inhalt" style="font:400 ${g ? 17 : 19}px/1.7 var(--ws-schrift);"><span style="display:inline-flex; flex-wrap:wrap; gap:0 16px;">${liste.map(w => `<span>${passt(w, z) ? M(ws_esc(w)) : ws_esc(w)}</span>`).join("")}</span></div><div class="fs-zaehl">${L(anz)}</div></div>`;
    };
    return { titel: g ? "Endungen suchen" : "Vorsilben suchen", zeile, html: `
        ${ziel(g ? "Links steht die gesuchte Endung. Achtung: <b>-ig</b> und <b>-lich</b> klingen am Wortende oft ähnlich, ebenso <b>-heit</b> und <b>-keit</b>. Nur die genau passende Endung zählt!" : "Links steht der gesuchte Wortanfang. Achtung: <b>Ferien</b> klingt wie „ver“, wird aber mit <b>F</b> geschrieben, <b>Forelle</b> klingt wie „vor“. Nur der genau passende Anfang zählt!")}
        ${ws_aufgabe(1, `Lies jedes Wort genau. Kreise alle Wörter ein, die ${g ? "mit der grünen Endung aufhören" : "mit dem grünen Baustein anfangen"}, und schreibe die Anzahl ins Kästchen.`)}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Anmelden: wird im Hauptskript an die Kataloge angehängt ---------- */
window.AU_MEHR = {
    beide: [["Buchstabenpaare", "ie oder ei? / Buchstabenpaare suchen", ay_buchstabenpaar, "konz"], ["Doppelte Wörter", "Doppelte Wörter finden", ay_doppelteWoerter, "vergleichen"], ["Wortbausteine", "Wortbausteine suchen (ver/fer · ig/lich · heit/keit)", ay_bausteine, "suchen"]],
    k56: [["Buchstaben zählen", "Buchstaben im Satz zählen", ay_buchstabenZaehlen, "suchen"]],
    k79: [["Abschrift prüfen", "Abschrift prüfen (Nachrichten)", ay_abschrift, "vergleichen"], ["Wortlisten", "Wortlisten abgleichen", ay_wortliste, "vergleichen"]],
};
})();
