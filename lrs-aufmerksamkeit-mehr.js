/* ============================================================
   Leuchtturm – Weitere Aufmerksamkeits-Blätter für Klasse 5–9
   Klasse 5–6 und Klasse 7–9 bekommen eigene Blätter, damit sich
   die beiden Stufen wirklich unterscheiden. Alltagsnahe Aufgaben
   (Stundenplan, Fahrplan, Lieferschein, Kantine), nichts Kindliches.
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
const fragenZiehen = liste => { let v = []; return () => { if (!v.length) v = mische(liste.slice()); return v.pop(); }; };

/* ---------- Zehner-Paare (Summen-Suche) ---------- */
function ay_summen(ctx){
    const g = gross(ctx), s = st(ctx), laenge = [22, 24, 26, 28][s], Z = g ? 15 : 10, drei = g;
    const zeile = i => {
        const r = [...Array(laenge)].map(() => zufallsZahl(1, 9));
        // ein paar Treffer sicher einbauen
        for (let k = 0; k < 2 + (s >= 2 ? 1 : 0); k++){ const p = zufallsZahl(0, laenge - 3); if (drei){ const a = zufallsZahl(2, 8), b = zufallsZahl(Math.max(1, Z - a - 9), Math.min(9, Z - a - 1)); r[p] = a; r[p + 1] = b; r[p + 2] = Z - a - b; } else { const a = zufallsZahl(1, 9); r[p] = a; r[p + 1] = Z - a; } }
        const n = drei ? r.slice(0, -2).filter((_, k) => r[k] + r[k + 1] + r[k + 2] === Z).length : r.slice(0, -1).filter((_, k) => r[k] + r[k + 1] === Z).length;
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><div class="fs-reihe-inhalt" style="font:700 22px/1.6 monospace; letter-spacing:5px;">${r.join("")}</div><div class="fs-zaehl">${L(n)}</div></div>`;
    };
    return { titel: drei ? "Summen-Suche: drei ergeben 15" : "Summen-Suche: zwei ergeben 10", zeile, html: `
        ${ziel(drei ? "Gesucht sind <b>drei Ziffern direkt nebeneinander</b>, die zusammen <b>15</b> ergeben. Treffer dürfen sich überlappen." : "Gesucht sind <b>zwei Ziffern direkt nebeneinander</b>, die zusammen <b>10</b> ergeben. Treffer dürfen sich überlappen (z. B. 3 7 3).")}
        ${ws_aufgabe(1, "Arbeite Zeile für Zeile von links nach rechts. Verbinde jeden Treffer mit einem Bogen und schreibe die Anzahl ins Kästchen. Nicht zurückspringen!")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Doppelte Zahlen ---------- */
function ay_doppelt(ctx){
    const g = gross(ctx), s = st(ctx), anzahl = [14, 16, 18, 20][s], doppel = [2, 2, 3, 3][s];
    const zahl = () => g ? zufallsZahl(100, 999) : zufallsZahl(10, 99);
    const zeile = i => {
        const set = new Set(); while (set.size < anzahl - doppel) set.add(zahl());
        let liste = [...set];
        // Fallen: Zahlendreher (z. B. 47/74) zählen nicht als doppelt
        const doppelte = mische(liste).slice(0, doppel); liste = mische(liste.concat(doppelte));
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><div class="fs-reihe-inhalt" style="font:700 ${g ? 19 : 21}px/1.7 monospace; display:flex; flex-wrap:wrap; gap:0 ${g ? 12 : 14}px;">${liste.map(z => `<span>${doppelte.includes(z) ? LM(String(z)) : z}</span>`).join("")}</div><div class="fs-zaehl">${L(doppel)}</div></div>`;
    };
    return { titel: "Doppelte Zahlen finden", zeile, html: `
        ${ziel(`In jeder Zeile kommen einige Zahlen <b>zweimal</b> vor. Vorsicht: ${g ? "438 und 483" : "47 und 74"} sind <b>nicht</b> gleich!`)}
        ${ws_aufgabe(1, "Kreise beide Zahlen eines Paares ein. Schreibe ins Kästchen, wie viele Zahlen doppelt vorkommen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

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
    [0, 1, 2, 3, 4].forEach(w => F.push([`Wie viele ${WT_LANG[w]}e hat der ${MONATE[m]}?`, [...Array(tage).keys()].filter(k => wt(k + 1) === w).length]));
    if (g){
        for (let k = 0; k < 4; k++){ const [a, b] = mische(td).slice(0, 2).sort((x, y) => x[0] - y[0]); F.push([`Wie viele Tage liegen zwischen „${a[1]}“ und „${b[1]}“? (Tage dazwischen)`, b[0] - a[0] - 1]); }
        const we = td.filter(([d]) => wt(d) >= 5).length; F.push([`Wie viele Termine liegen auf einem Wochenende?`, we]);
        const d = zufallsZahl(1, tage - 10), plus = zufallsZahl(5, 10); F.push([`Welches Datum ist ${plus} Tage nach dem ${d}.?`, `${d + plus}.`]);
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
    ["Mathe", "Deutsch", "Englisch", "Sport"].forEach(f => F.push([`Wie oft hast du in der Woche ${f}?`, plan.flat().filter(x => x === f).length]));
    tage.forEach((t, d) => F.push([`Wie viele Stunden hast du am ${t}?`, plan[d].filter(x => x !== "–").length]));
    if (s >= 1) tage.forEach((t, d) => { const h = zufallsZahl(0, 4); if (plan[d][h] !== "–") F.push([`In welchem Raum bist du am ${t} um ${ZEIT[h]} Uhr?`, raum(plan[d][h])]); });
    const f1 = zufallsElement(FAECHER); const tagMit = tage.filter((_, d) => plan[d].includes(f1)); F.push([`An welchen Tagen hast du ${f1}? (Anfangsbuchstaben)`, tagMit.length ? tagMit.map(t => t.slice(0, 2)).join(", ") : "keinen"]);
    const ziehen = fragenZiehen(F);
    const zeile = i => { const [f, a] = ziehen(); return frage(i, ws_esc(f), a, 130); };
    return { titel: "Stundenplan lesen", zeile, html: `
        ${ws_aufgabe(1, "Das ist der Stundenplan einer 6. Klasse. Lies jede Frage genau und such die Antwort im Plan. Zeig mit dem Finger auf Zeile und Spalte.")}
        ${tab}<div class="fs-reihen fs-fuell" style="gap:5px;"></div>` };
}

/* ---------- Einkaufszettel rechnen (Kl. 5–6) ---------- */
const WAREN = [["Brot", 250], ["Milch", 110], ["Butter", 230], ["Äpfel (1 kg)", 280], ["Käse", 320], ["Joghurt", 60], ["Eier (10)", 290], ["Nudeln", 140], ["Saft", 190], ["Bananen", 170], ["Müsli", 350], ["Quark", 90], ["Tomaten", 220], ["Reis", 160]];
function ay_einkauf(ctx){
    const s = st(ctx), ganz = s <= 1, liste = mische(WAREN).slice(0, 10).map(([n, p]) => [n, ganz ? Math.round(p / 100) * 100 || 100 : p]);
    const preis = `<table class="rs-tabelle" style="font-size:14px; margin-bottom:8px; width:70%;"><thead><tr><th>Ware</th><th>Preis</th></tr></thead><tbody>${liste.map(([n, p]) => `<tr><td style="padding:3px 6px;">${n}</td><td style="padding:3px 6px;">${euro(p)}</td></tr>`).join("")}</tbody></table>`;
    const zeile = i => {
        const k = zufallsZahl(2, s >= 2 ? 4 : 3), w = mische(liste).slice(0, k).map(([n, p]) => [n, p, zufallsZahl(1, s >= 1 ? 3 : 2)]);
        const sum = w.reduce((a, [, p, m]) => a + p * m, 0);
        return frage(i, w.map(([n, , m]) => `${m} × ${ws_esc(n)}`).join(" + "), euro(sum), 110);
    };
    return { titel: "Einkaufszettel rechnen", zeile, html: `
        ${ws_aufgabe(1, "Such zu jedem Einkauf die Preise in der Liste und rechne aus, was alles zusammen kostet. Hake jede Ware ab, die du schon gerechnet hast.")}
        ${preis}<div class="fs-reihen fs-fuell" style="gap:5px;"></div>` };
}

/* ---------- Fahrplan lesen (Kl. 7–9) ---------- */
const HALTE = ["Bahnhof", "Marktplatz", "Schule", "Krankenhaus", "Freibad", "Rathaus", "Sportplatz", "Gewerbegebiet", "Friedhof", "Waldweg"];
function ay_fahrplan(ctx){
    const s = st(ctx), halt = HALTE.slice(0, 7), fahrten = 6, start = zufallsZahl(6, 7) * 60 + zufallsZahl(0, 3) * 5;
    const abst = [0, 3, 5, 4, 6, 3, 4].map((x, k) => k === 0 ? 0 : x + zufallsZahl(0, 2));
    const fahrt = [...Array(fahrten)].map((_, f) => { let t = start + f * (s >= 2 ? zufallsZahl(17, 23) : 20); const ausfall = f === 3 && s >= 2 ? 2 : -1;
        return halt.map((_, h) => { t += abst[h]; return h === ausfall ? null : t; }); });
    const uhr = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
    const tab = `<table class="rs-tabelle" style="font-size:13px; margin-bottom:4px;"><thead><tr><th style="width:134px;">Linie 4</th>${fahrt.map((_, f) => `<th>${f + 1}</th>`).join("")}</tr></thead><tbody>${halt.map((n, h) => `<tr><td style="padding:3px 6px; text-align:left;">${n}</td>${fahrt.map(F => `<td style="padding:3px;">${F[h] == null ? "|" : uhr(F[h])}</td>`).join("")}</tr>`).join("")}</tbody></table>
        <div style="font-size:11px; color:#5a6a76; margin-bottom:8px;">| = hält hier nicht &nbsp;·&nbsp; Fahrtnummer oben</div>`;
    const Fr = [];
    for (let k = 0; k < 6; k++){ const f = zufallsZahl(0, fahrten - 1), a = zufallsZahl(0, 3), b = zufallsZahl(a + 1, 6); if (fahrt[f][a] == null || fahrt[f][b] == null) continue;
        Fr.push([`Fahrt ${f + 1}: Wie lange dauert es von ${halt[a]} bis ${halt[b]}?`, `${fahrt[f][b] - fahrt[f][a]} min`]); }
    for (let k = 0; k < 6; k++){ const h = zufallsZahl(1, 6), ziel = fahrt[zufallsZahl(1, fahrten - 1)][h]; if (ziel == null) continue; const spaet = ziel - zufallsZahl(1, 8);
        const f = fahrt.map((F, i) => [F[h], i]).filter(([t]) => t != null && t >= spaet)[0]; if (f) Fr.push([`Du bist um ${uhr(spaet)} an der Haltestelle ${halt[h]}. Wann kommt der nächste Bus?`, uhr(f[0])]); }
    for (let k = 0; k < 5; k++){ const h = zufallsZahl(3, 6), soll = fahrt[zufallsZahl(1, fahrten - 1)][h]; if (soll == null) continue; const sp = soll + zufallsZahl(2, 9);
        const f = fahrt.map((F, i) => [F[h], F[0]]).filter(([t]) => t != null && t <= sp).pop(); if (f) Fr.push([`Du willst spätestens um ${uhr(sp)} am ${halt[h]} sein. Wann musst du spätestens am Bahnhof losfahren?`, uhr(f[1])]); }
    if (s >= 2) Fr.push([`Welche Haltestelle lässt Fahrt 4 aus?`, halt[2]]);
    Fr.push([`Wie viele Minuten fährt der Bus insgesamt vom ${halt[0]} bis ${halt[6]}? (Fahrt 1)`, `${fahrt[0][6] - fahrt[0][0]} min`]);
    const ziehen = fragenZiehen(Fr);
    const zeile = i => { const [f, a] = ziehen(); return frage(i, ws_esc(f), a, 100); };
    return { titel: "Fahrplan lesen", zeile, html: `
        ${ws_aufgabe(1, "Lies den Busfahrplan genau: Jede Spalte ist eine Fahrt, jede Zeile eine Haltestelle. Beantworte die Fragen und schreibe die Uhrzeit oder Dauer ins Kästchen.")}
        ${tab}<div class="fs-reihen fs-fuell" style="gap:5px;"></div>` };
}

/* ---------- Lieferschein prüfen (Kl. 7–9) ---------- */
const ARTIKEL = ["Schrauben M6", "Dübel 8 mm", "Kabelbinder", "Klebeband", "Handschuhe", "Schleifpapier", "Holzleim", "Malerkrepp", "Akku-Pack", "Bohrer-Set", "Schutzbrille", "Messband", "Kabeltrommel", "Gehörschutz", "Winkel", "Muttern M6"];
function ay_lieferschein(ctx){
    const s = st(ctx), n = [8, 9, 10, 11][s];
    const zeile = i => {
        const pos = mische(ARTIKEL).slice(0, 3).map(a => ({ a, nr: `${zufallsZahl(10, 99)}-${zufallsZahl(1000, 9999)}`, m: zufallsZahl(2, 60) }));
        const lief = pos.map(p => ({ ...p })); let f = 0;
        lief.forEach((p, k) => { if (Math.random() >= (s >= 2 ? .35 : .28)) return; f++;
            if (Math.random() < .5){ const d = String(p.m); let m = d.length === 2 && d[0] !== d[1] ? Number(d[1] + d[0]) : p.m + zufallsElement([-1, 1, 10]); if (m === pos[k].m || m <= 0) m = p.m + 1; p.m = m; }
            else { const t = p.nr.split(""), i = zufallsZahl(3, 6); t[i] = String((Number(t[i]) + zufallsZahl(1, 8)) % 10); p.nr = t.join(""); } });
        const z = (x, mark) => `<div${mark ? ' class="fs-lm"' : ""} style="display:grid; width:100%; border-radius:4px; grid-template-columns:66px minmax(0,1fr) 46px; gap:5px; font-size:12.5px; line-height:1.55;"><span style="font:700 12.5px monospace;">${x.nr}</span><span>${ws_esc(x.a)}</span><span style="font:700 12.5px monospace; text-align:right;">${x.m} St.</span></div>`;
        return `<div class="fs-reihe"><div class="fs-reihe-nr">${i + 1}</div><div class="fs-reihe-inhalt" style="flex:1; min-width:0; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:4px 14px;"><div><div style="font-size:11px; font-weight:700; color:#557428;">BESTELLT</div>${pos.map(z).join("")}</div><div style="border-left:2px dashed #b3c69a; padding-left:12px;"><div style="font-size:11px; font-weight:700; color:#557428;">GELIEFERT</div>${lief.map((x, k) => z(x, x.m !== pos[k].m || x.nr !== pos[k].nr)).join("")}</div></div><div class="fs-zaehl">${L(f)}</div></div>`;
    };
    return { titel: "Lieferschein prüfen", zeile, html: `
        ${ziel("Du arbeitest im Lager. Vergleiche jede Bestellung mit dem Lieferschein: Stimmen <b>Artikelnummer</b> und <b>Stückzahl</b> genau überein?")}
        ${ws_aufgabe(1, "Prüfe Zeile für Zeile, Zeichen für Zeichen. Markiere jede fehlerhafte Lieferzeile und schreibe die Anzahl der Fehler ins Kästchen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Kantinen-Kasse (Kl. 7–9) ---------- */
const KANTINE = [["Nudeln mit Tomatensoße", 380], ["Schnitzel mit Pommes", 520], ["Gemüsesuppe", 290], ["Salatteller", 340], ["Kartoffelsuppe", 310], ["Pizzastück", 240], ["Wrap", 330], ["Wasser 0,5 l", 90], ["Apfelschorle", 140], ["Kakao", 120], ["Obstbecher", 180], ["Pudding", 110], ["Brötchen belegt", 210], ["Müsliriegel", 80]];
function ay_kantine(ctx){
    const s = st(ctx), liste = mische(KANTINE).slice(0, 10);
    const karte = `<table class="rs-tabelle" style="font-size:13px; margin-bottom:8px;"><thead><tr><th style="text-align:left;">Speiseplan</th><th style="width:80px;">Preis</th><th style="text-align:left;">Speiseplan</th><th style="width:80px;">Preis</th></tr></thead><tbody>${[0, 1, 2, 3, 4].map(r => `<tr>${[liste[r], liste[r + 5]].map(([n, p]) => `<td style="padding:3px 6px; text-align:left;">${n}</td><td style="padding:3px;">${euro(p)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const zeile = i => {
        const k = zufallsZahl(2, 3), w = mische(liste).slice(0, k), sum = w.reduce((a, [, p]) => a + p, 0);
        const rabatt = s >= 3 && Math.random() < .5;
        const ges = rabatt ? Math.round(sum * 0.9) : sum;
        return `<div class="fs-karte" style="padding:7px 12px;"><div class="fs-reihe-nr">${i + 1}</div><span style="flex:1; font-size:15px;">${w.map(([n]) => ws_esc(n)).join(" + ")}${rabatt ? " <b>(10 % Schülerrabatt)</b>" : ""} · bezahlt mit ${euro(Math.ceil(ges / 500) * 500)}</span><span style="font-size:12px;">Summe</span>${BOX(L(euro(ges), "font-size:13px;"), 82, 36)}<span style="font-size:12px;">zurück</span>${BOX(L(euro(Math.ceil(ges / 500) * 500 - ges), "font-size:13px;"), 82, 36)}</div>`;
    };
    return { titel: "Kantinen-Kasse", zeile, html: `
        ${ws_aufgabe(1, "Du sitzt an der Kasse der Schulkantine. Such die Preise im Speiseplan, rechne die Summe aus und gib das Wechselgeld richtig heraus. Kein Taschenrechner!")}
        ${karte}<div class="fs-reihen fs-fuell" style="gap:5px;"></div>` };
}

/* ---------- Anmelden: wird im Hauptskript an die Kataloge angehängt ---------- */
window.AU_MEHR = {
    beide: [["Summen-Suche", "Summen-Suche (Ziffern nebeneinander)", ay_summen, "konz"], ["Doppelte Zahlen", "Doppelte Zahlen finden", ay_doppelt, "suchen"], ["Kalender", "Kalender lesen", ay_kalender, "logik"]],
    k56: [["Stundenplan", "Stundenplan lesen", ay_stundenplan, "logik"], ["Einkaufszettel", "Einkaufszettel rechnen", ay_einkauf, "logik"]],
    k79: [["Fahrplan", "Fahrplan lesen", ay_fahrplan, "logik"], ["Lieferschein", "Lieferschein prüfen", ay_lieferschein, "vergleichen"], ["Kantinen-Kasse", "Kantinen-Kasse", ay_kantine, "logik"]],
};
})();
