/* ============================================================
   Leuchtturm – Weitere Aufmerksamkeits-Blätter für Klasse 5–9
   Klasse 5–6 und Klasse 7–9 bekommen eigene Blätter, damit sich
   die beiden Stufen wirklich unterscheiden. Alltagsnahe Aufgaben
   (Stundenplan, Speiseplan, Nachrichten), Buchstaben und Wörter statt Rechnen – nichts Kindliches.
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

/* ---------- Kalender lesen ---------- */
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const WT = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], WT_LANG = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
function ay_kalender(ctx){
    const g = gross(ctx), jahr = 2026 + zufallsZahl(0, 1), m = zufallsZahl(0, 11);
    const tage = new Date(jahr, m + 1, 0).getDate(), erster = (new Date(jahr, m, 1).getDay() + 6) % 7;
    const wt = d => (erster + d - 1) % 7;
    const termine = {}; const T = ["Mathearbeit", "Wandertag", "Zahnarzt", "Training", "Elternabend", "Geburtstag Oma", "Bibliothek", "Schwimmen", "Projekttag", "Ferienbeginn"];
    mische(T).slice(0, g ? 7 : 5).forEach(t => { let d; do { d = zufallsZahl(1, tage); } while (termine[d]); termine[d] = t; });
    const td = Object.entries(termine).map(([d, t]) => [Number(d), t]);
    const zellen = [...Array(erster).fill(null), ...[...Array(tage).keys()].map(k => k + 1)];
    while (zellen.length % 7) zellen.push(null);
    const kal = `<table class="rs-tabelle" style="font-size:13px; margin-bottom:8px;"><thead><tr>${WT.map(w => `<th style="padding:3px;">${w}</th>`).join("")}</tr></thead><tbody>${[...Array(zellen.length / 7).keys()].map(r => `<tr>${zellen.slice(r * 7, r * 7 + 7).map(d => `<td style="height:38px; vertical-align:top; padding:2px 4px; ${d && wt(d) >= 5 ? "background:#F3F6EE;" : ""}"><b>${d || ""}</b>${d && termine[d] ? `<div style="font-size:10px; line-height:1.15;">${termine[d]}</div>` : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const F = [];
    for (let k = 0; k < 6; k++){ const d = zufallsZahl(1, tage); F.push([`Welcher Wochentag ist der ${d}. ${MONATE[m]}?`, WT_LANG[wt(d)]]); }
    td.forEach(([d, t]) => { F.push([`An welchem Datum ist „${t}“?`, `${d}. ${MONATE[m].slice(0, 3)}.`]); F.push([`Was ist am ${WT_LANG[wt(d)]}, dem ${d}.?`, t]); });
    if (g){
        td.forEach(([d, t]) => F.push([`Welcher Termin liegt in derselben Woche wie „${t}“? (einen nennen)`, td.filter(([e]) => e !== d && Math.floor((e - 1 + erster) / 7) === Math.floor((d - 1 + erster) / 7)).map(([, x]) => x)[0] || "keiner"]));
        F.push([`Welcher Termin liegt auf einem Samstag oder Sonntag? (einen nennen)`, (td.find(([d]) => wt(d) >= 5) || [0, "keiner"])[1]]);
    }
    const ziehen = fragenZiehen(F);
    const zeile = i => { const [f, a] = ziehen(); return frage(i, ws_esc(f), a, 130); };
    return { titel: `Kalender lesen: ${MONATE[m]} ${jahr}`, zeile, html: `
        ${ws_aufgabe(1, "Lies jede Frage genau und such die Antwort im Kalender. Fahre mit dem Finger die Spalte bzw. Zeile entlang. Schreibe die Antwort ins Kästchen.")}
        ${kal}<div class="fs-reihen fs-fuell" style="gap:5px;"></div>` };
}

/* ---------- Stundenplan (Kl. 5–6) ---------- */
const FAECHER = ["Deutsch", "Mathe", "Englisch", "Bio", "Geografie", "Geschichte", "Sport", "Musik", "Kunst", "Ethik", "Technik", "Physik"];
const RAEUME = ["101", "102", "104", "Turnhalle", "Musikraum", "Kunstraum", "203", "205", "Werkraum"];
function ay_stundenplan(ctx){
    const s = st(ctx), stunden = 6, tage = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"];
    const plan = tage.map(() => [...Array(stunden)].map(() => zufallsElement(FAECHER)));
    plan[zufallsZahl(0, 4)][5] = "–"; plan[zufallsZahl(0, 4)][5] = "–";
    const raum = f => f === "Sport" ? "Turnhalle" : f === "Musik" ? "Musikraum" : f === "Kunst" ? "Kunstraum" : f === "Technik" ? "Werkraum" : RAEUME[(FAECHER.indexOf(f) % 5)];
    const ZEIT = ["7:45", "8:35", "9:40", "10:30", "11:35", "12:25"];
    const tab = `<table class="rs-tabelle" style="font-size:13px; margin-bottom:8px;"><thead><tr><th style="width:62px;">Stunde</th>${tage.map(t => `<th>${t}</th>`).join("")}</tr></thead><tbody>${[...Array(stunden).keys()].map(h => `<tr><td style="padding:3px;"><b>${h + 1}.</b> <span style="font-size:11px;">${ZEIT[h]}</span></td>${tage.map((_, d) => `<td style="padding:3px;">${plan[d][h]}${plan[d][h] !== "–" && s >= 1 ? `<div style="font-size:10px; color:#6a7a86;">${raum(plan[d][h])}</div>` : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const F = [];
    tage.forEach((t, d) => { const h = zufallsZahl(0, 5); if (plan[d][h] !== "–") F.push([`Was hast du am ${t} in der ${h + 1}. Stunde?`, plan[d][h]]); });
    tage.forEach((t, d) => F.push([`Welches Fach hast du am ${t} in der letzten Stunde?`, [...plan[d]].reverse().find(x => x !== "–")]));
    tage.forEach((t, d) => { const h = zufallsZahl(1, 5); if (plan[d][h] !== "–" && plan[d][h - 1] !== "–") F.push([`Was hast du am ${t} direkt vor ${plan[d][h]}?`, plan[d][h - 1]]); });
    if (s >= 1) tage.forEach((t, d) => { const h = zufallsZahl(0, 4); if (plan[d][h] !== "–") F.push([`In welchem Raum bist du am ${t} um ${ZEIT[h]} Uhr?`, raum(plan[d][h])]); });
    const f1 = zufallsElement(FAECHER); const tagMit = tage.filter((_, d) => plan[d].includes(f1)); F.push([`An welchen Tagen hast du ${f1}? (Anfangsbuchstaben)`, tagMit.length ? tagMit.map(t => t.slice(0, 2)).join(", ") : "keinen"]);
    const ziehen = fragenZiehen(F);
    const zeile = i => { const [f, a] = ziehen(); return frage(i, ws_esc(f), a, 130); };
    return { titel: "Stundenplan lesen", zeile, html: `
        ${ws_aufgabe(1, "Das ist der Stundenplan einer 6. Klasse. Lies jede Frage genau und such die Antwort im Plan. Zeig mit dem Finger auf Zeile und Spalte.")}
        ${tab}<div class="fs-reihen fs-fuell" style="gap:5px;"></div>` };
}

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

/* ---------- Speiseplan lesen (Kl. 7–9) ---------- */
const HAUPT = ["Spaghetti Bolognese", "Hähnchen mit Reis", "Kartoffelsuppe mit Würstchen", "Fischstäbchen mit Kartoffelbrei", "Gulasch mit Nudeln", "Schnitzel mit Pommes", "Hackbraten mit Gemüse", "Chili con Carne"];
const VEGI = ["Gemüsepfanne mit Reis", "Käsespätzle", "Milchreis mit Kirschen", "Tomatensuppe mit Brot", "Pfannkuchen mit Apfelmus", "Gemüselasagne", "Kartoffelpuffer", "Linseneintopf"];
const NACH = ["Pudding", "Obstsalat", "Joghurt", "Apfel", "Quarkspeise", "Banane", "Grießbrei"];
function ay_speiseplan(ctx){
    const s = st(ctx), tage = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"];
    const h = mische(HAUPT.slice()).slice(0, 5), v = mische(VEGI.slice()).slice(0, 5), n = tage.map(() => zufallsElement(NACH));
    const tab = `<table class="rs-tabelle" style="font-size:13px; margin-bottom:8px;"><thead><tr><th style="width:92px;">Tag</th><th>Menü 1</th><th>Menü 2 (vegetarisch)</th><th style="width:110px;">Nachtisch</th></tr></thead><tbody>${tage.map((t, d) => `<tr><td style="padding:4px;"><b>${t}</b></td><td style="padding:4px; text-align:left;">${h[d]}</td><td style="padding:4px; text-align:left;">${v[d]}</td><td style="padding:4px;">${n[d]}</td></tr>`).join("")}</tbody></table>`;
    const F = [];
    tage.forEach((t, d) => { F.push([`Was gibt es am ${t} als Nachtisch?`, n[d]]); F.push([`Welches vegetarische Gericht gibt es am ${t}?`, v[d]]); F.push([`An welchem Tag gibt es „${h[d]}“?`, t]); F.push([`An welchem Tag gibt es „${v[d]}“?`, t]); });
    tage.forEach((t, d) => { const nt = n.filter(x => x === n[d]).length === 1; if (nt) F.push([`Welches Menü 1 gibt es an dem Tag mit ${n[d]}?`, h[d]]); });
    tage.slice(0, 4).forEach((t, d) => F.push([`Was gibt es am Tag nach ${t} als Menü 1?`, h[d + 1]]));
    if (s >= 2) tage.slice(1).forEach((t, d) => F.push([`Was gab es am Tag vor ${t} als vegetarisches Menü?`, v[d]]));
    const ziehen = fragenZiehen(F);
    const zeile = i => { const [f, a] = ziehen(); return frage(i, ws_esc(f), a, 190); };
    return { titel: "Speiseplan lesen", zeile, html: `
        ${ws_aufgabe(1, "Das ist der Speiseplan der Schulmensa. Lies jede Frage genau – auf „vor“, „nach“ und „vegetarisch“ achten! – und schreibe die Antwort ins Kästchen.")}
        ${tab}<div class="fs-reihen fs-fuell" style="gap:5px;"></div>` };
}

/* ---------- Wortliste abgleichen (Kl. 7–9) ---------- */
function ay_wortliste(ctx){
    const s = st(ctx), n = [4, 5, 5, 6][s];
    const zeile = i => {
        const gruppen = mische(AEHNLICH_GROSS.concat(AEHNLICH).slice()).slice(0, n), orig = gruppen.map(g => zufallsElement(g));
        const f = zufallsZahl(0, 2), stellen = mische([...orig.keys()]).slice(0, f), kopie = orig.map((w, k) => stellen.includes(k) ? zufallsElement(gruppen[k].filter(x => x !== w)) : w);
        const spalte = (liste, mark) => liste.map((w, k) => `<div>${mark && stellen.includes(k) ? M(ws_esc(w)) : ws_esc(w)}</div>`).join("");
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><div class="fs-reihe-inhalt" style="display:grid; grid-template-columns:1fr 1fr; gap:0 14px; font:400 16px/1.45 var(--ws-schrift);"><div>${spalte(orig)}</div><div style="border-left:2px dashed #b3c69a; padding-left:12px;">${spalte(kopie, true)}</div></div><div class="fs-zaehl">${L(f)}</div></div>`;
    };
    return { titel: "Wortlisten abgleichen", zeile, html: `
        ${ziel("Links steht die Originalliste, rechts eine Kopie. In der Kopie wurden manche Wörter durch ein <b>ähnlich aussehendes</b> Wort ersetzt.")}
        ${ws_aufgabe(1, "Vergleiche Zeile für Zeile. Markiere in der Kopie jedes Wort, das nicht genau gleich ist, und schreibe die Anzahl ins Kästchen.")}
        <div class="fs-reihen fs-fuell" style="display:grid; grid-template-columns:1fr 1fr; gap:8px;"></div>` };
}

/* ---------- Anmelden: wird im Hauptskript an die Kataloge angehängt ---------- */
window.AU_MEHR = {
    beide: [["Buchstabenpaare", "ie oder ei? / Buchstabenpaare suchen", ay_buchstabenpaar, "konz"], ["Doppelte Wörter", "Doppelte Wörter finden", ay_doppelteWoerter, "vergleichen"], ["Kalender", "Kalender lesen", ay_kalender, "logik"]],
    k56: [["Stundenplan", "Stundenplan lesen", ay_stundenplan, "logik"], ["Buchstaben zählen", "Buchstaben im Satz zählen", ay_buchstabenZaehlen, "suchen"]],
    k79: [["Abschrift prüfen", "Abschrift prüfen (Nachrichten)", ay_abschrift, "vergleichen"], ["Speiseplan", "Speiseplan lesen", ay_speiseplan, "logik"], ["Wortlisten", "Wortlisten abgleichen", ay_wortliste, "vergleichen"]],
};
})();
