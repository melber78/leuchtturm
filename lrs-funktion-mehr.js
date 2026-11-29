/* ============================================================
   Leuchtturm – Zusätzliche Blattarten fürs Funktionstraining
   damit sich die Stunden nicht ständig wiederholen.
   Jede Funktion bekommt 3–4 neue Blattarten; alle passen sich wie
   die anderen an Klasse und Schwierigkeit an (fs_st) und füllen
   genau eine A4-Seite (Zeilen in .fs-fuell).
   Nur Papier und Stift – wo nötig, liest die Lehrkraft vor; niemand
   muss etwas vormachen. Keine falsch geschriebenen echten Wörter.
   Wird vor dem Hauptskript geladen und dort an FS_SERIEN angehängt.
   ============================================================ */
(function(){
const kreuz = (an) => fs_kreuzBox(an);
const BOX = (inhalt, gr = 40) => `<span class="fs-box" style="width:${gr}px; height:${gr}px;">${inhalt}</span>`;
const nummer = i => `<div class="fs-reihe-nr">${i + 1}</div>`;
const schrift = (px = 24, extra = "") => `font-family:var(--ws-schrift); font-size:${px}px; ${extra}`;
const bilder = () => (window.LT_BILDER ? Object.keys(LT_BILDER).filter(k => /^[A-ZÄÖÜ][a-zäöüß]+$/.test(LT_BILDER[k][0]) && LT_BILDER[k][0].length <= 9) : []);
const bildImg = (k, gr = 46) => `<img src="${bild_url(k)}" alt="" style="width:${gr}px; height:${gr}px; vertical-align:middle;">`;

/* =================== Optische Differenzierung =================== */
const VERWECHSLE = { b: "d", d: "b", p: "q", q: "p", m: "n", n: "m", u: "n", e: "a", a: "o", o: "a", i: "l", t: "f", f: "t", h: "k", k: "h", r: "n", s: "z", w: "v" };
function fyO_fantasie(ctx){
    const st = fs_st(ctx);
    const zeile = () => {
        const a = fx_fantasiewort(Math.min(3, st + 1)), gleich = Math.random() < .4;
        let b = a;
        if (!gleich){ const k = [...a].map((z, i) => VERWECHSLE[z] ? i : -1).filter(i => i >= 0); const i = k.length ? zufallsElement(k) : zufallsZahl(0, a.length - 1); b = a.slice(0, i) + (VERWECHSLE[a[i]] || "e") + a.slice(i + 1); }
        return `<tr><td style="${schrift(26, "letter-spacing:2px;")}">${ws_esc(a)}</td><td style="${schrift(26, "letter-spacing:2px;")}">${ws_esc(b)}</td><td>${kreuz(a === b)}</td><td>${kreuz(a !== b)}</td></tr>`;
    };
    return { titel: "Fantasiewörter vergleichen", zeile, html: `
        ${ws_aufgabe(1, "Das sind erfundene Wörter – du kannst sie also nicht raten. Vergleiche Buchstabe für Buchstabe: Sind beide Wörter genau gleich? Kreuze an.")}
        <table class="fs-vergleich"><thead><tr><th>Wort 1</th><th>Wort 2</th><th>gleich</th><th>verschieden</th></tr></thead><tbody class="fs-fuell"></tbody></table>` };
}
function fyO_gleicheForm(ctx){
    const st = fs_st(ctx), n = [4, 5, 6, 6][st];
    const zeile = i => {
        const form = zufallsElement(FS_FORMEN), farbe = zufallsElement(FS_FARBEN), gr = 34;
        const opts = [{ form, farbe: farbe.c, gr, ok: true }];
        while (opts.length < n){
            const art = zufallsElement(st >= 1 ? ["form", "farbe", "gross"] : ["form", "farbe"]);
            const o = { form, farbe: farbe.c, gr, ok: false };
            if (art === "form") o.form = zufallsElement(FS_FORMEN.filter(f => f !== form));
            if (art === "farbe") o.farbe = zufallsElement(FS_FARBEN.filter(f => f.c !== farbe.c)).c;
            if (art === "gross") o.gr = st >= 2 ? 28 : 24;
            if (!opts.some(x => x.form === o.form && x.farbe === o.farbe && x.gr === o.gr)) opts.push(o);
        }
        const html = mische(opts).map(o => { const f = `<span style="display:inline-flex; width:44px; height:44px; align-items:center; justify-content:center;">${fs_form(o.form, o.farbe, o.gr)}</span>`; return o.ok ? LM(f) : f; }).join("");
        return `<div class="fs-kachel-reihe">${nummer(i)}<div class="fs-vorlage">${fs_form(form, farbe.c, gr)}</div><div class="fs-optionen">${html}</div></div>`;
    };
    return { titel: "Die gleiche Form finden", zeile, html: `
        ${ws_aufgabe(1, "Links steht eine Form. Rechts ist sie genau <b>einmal</b> gleich – gleiche Form, gleiche Farbe, gleiche Größe. Kreise sie ein.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyO_zahlenSuch(ctx){
    const st = fs_st(ctx), laenge = [14, 18, 22, 26][st];
    const SETS = [["6", "9"], ["3", "8"], ["1", "7"], ["6", "9", "0"], ["5", "2", "3"], ["1", "7", "4"]];
    const zeile = i => {
        const set = zufallsElement(st === 0 ? SETS.slice(0, 3) : SETS), ziel = set[0];
        const reihe = [...Array(laenge)].map(() => Math.random() < .3 ? ziel : zufallsElement(set.slice(1).concat(st >= 2 ? [zufallsZahl(0, 9) + ""] : [])));
        const anzahl = reihe.filter(z => z === ziel).length;
        return fx_karte(i, `<span style="${schrift(30, "color:#557428; min-width:36px; text-align:center;")}">${ziel}</span><span style="${schrift(st >= 2 ? 22 : 26, "letter-spacing:4px; flex:1; word-break:break-all;")}">${reihe.map(z => z === ziel ? LM(z) : z).join("")}</span>${BOX(L(anzahl, "font-size:18px;"), 42)}`);
    };
    return { titel: "Ziffern-Suchbild", zeile, html: `
        ${ws_aufgabe(1, "Links steht eine Ziffer. Kreise sie in der Reihe überall ein und schreibe ins Kästchen, wie oft du sie gefunden hast.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const KREISE = ["WSF", "HAL", "BLK", "MQ", "SK", "L", "B", "DE", "NMB", "ZE"];
function kennzeichen(){ const b = "ABCDEFGHKLMNPRSTUVWXZ"; return `${zufallsElement(KREISE)}-${b[zufallsZahl(0, b.length - 1)]}${b[zufallsZahl(0, b.length - 1)]} ${zufallsZahl(1, 9)}${zufallsZahl(0, 9)}${Math.random() < .6 ? zufallsZahl(0, 9) : ""}`; }
function fyO_kennzeichen(ctx){
    const zeile = () => {
        const a = kennzeichen(), gleich = Math.random() < .4;
        let b = a;
        if (!gleich){ const t = [...a], k = t.map((z, i) => /[A-Z0-9]/.test(z) ? i : -1).filter(i => i >= 0), i = zufallsElement(k);
            const ers = { 0: "8", 8: "0", 6: "9", 9: "6", 1: "7", 7: "1", 3: "8", 5: "6", B: "8", O: "D", D: "O", E: "F", F: "E", M: "N", N: "M", W: "V", V: "W", P: "R", R: "P", K: "X", H: "N", L: "I", S: "5", Z: "2", A: "4", C: "G", G: "C", T: "I", U: "V", X: "K" };
            t[i] = ers[t[i]] || "8"; b = t.join(""); }
        const s = "font-family:'Atkinson Hyperlegible', Arial, sans-serif; font-weight:700; font-size:22px; letter-spacing:2px; border:2px solid #2d3530; border-radius:6px; padding:2px 10px; background:#fff;";
        return `<tr><td><span style="${s}">${ws_esc(a)}</span></td><td><span style="${s}">${ws_esc(b)}</span></td><td>${kreuz(a === b)}</td><td>${kreuz(a !== b)}</td></tr>`;
    };
    return { titel: "Autokennzeichen vergleichen", zeile, html: `
        ${ws_aufgabe(1, "Ein Zeuge hat sich ein Kennzeichen notiert. Stimmt es genau mit dem echten überein? Prüfe jedes Zeichen und kreuze an.")}
        <table class="fs-vergleich"><thead><tr><th>Kennzeichen</th><th>Notiz</th><th>gleich</th><th>verschieden</th></tr></thead><tbody class="fs-fuell"></tbody></table>` };
}

/* =================== Optisches Gedächtnis =================== */
const FALTE = `<div style="flex:none; width:0; align-self:stretch; border-left:2px dashed #b3c69a; margin:0 6px;" title="hier falten"></div>`;
function fyG_bilder(ctx){
    const st = fs_st(ctx), k = [3, 4, 5, 6][st], extra = [2, 3, 3, 4][st];
    const pool = bilder();
    const zeile = i => {
        const alle = mische(pool).slice(0, k + extra), merk = alle.slice(0, k);
        return fx_karte(i, `<div style="display:flex; gap:6px; flex-wrap:wrap; min-width:${k * 52}px;">${merk.map(b => bildImg(b, 44)).join("")}</div>${FALTE}<div style="display:flex; gap:6px; flex-wrap:wrap; flex:1;">${mische(alle).map(b => merk.includes(b) ? LM(bildImg(b, 40)) : bildImg(b, 40)).join("")}</div>`);
    };
    return { titel: "Bilder merken", zeile, html: `
        ${ws_aufgabe(1, "Falte das Blatt an der gestrichelten Linie. Schau dir links die Bilder an und merk sie dir. Klappe um: Kreise rechts alle Bilder ein, die du gesehen hast.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyG_farben(ctx){
    const st = fs_st(ctx), k = [3, 4, 5, 7][st];
    const zeile = i => {
        const f = [...Array(k)].map(() => zufallsElement(FS_FARBEN));
        const punkt = c => `<span style="display:inline-block; width:30px; height:30px; border-radius:50%; background:${c}; margin:2px;"></span>`;
        const leer = n => `<span style="display:inline-flex; width:30px; height:30px; border-radius:50%; border:2px solid #555; margin:2px; align-items:center; justify-content:center; font-size:9px;">${L(n.slice(0, 2), "font-size:10px;")}</span>`;
        return fx_karte(i, `<div style="min-width:${k * 36}px;">${f.map(x => punkt(x.c)).join("")}</div>${FALTE}<div style="flex:1;">${f.map(x => leer(x.n)).join("")}</div>`);
    };
    return { titel: "Farbenfolge merken", zeile, html: `
        ${ws_aufgabe(1, "Falte das Blatt. Merk dir links die Farben <b>in ihrer Reihenfolge</b>. Klappe um und male die Kreise rechts genauso an. Du brauchst Buntstifte.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyG_pfeile(ctx){
    const st = fs_st(ctx), k = [3, 4, 6, 7][st], P = st === 0 ? ["←", "↑", "→", "↓"] : ["←", "↑", "→", "↓", "↖", "↗", "↘", "↙"];
    const zeile = i => {
        const p = [...Array(k)].map(() => zufallsElement(P));
        return fx_karte(i, `<span style="font-size:30px; letter-spacing:6px; min-width:${k * 34}px;">${p.join("")}</span>${FALTE}${fx_boxen(p)}`);
    };
    return { titel: "Pfeile merken", zeile, html: `
        ${ws_aufgabe(1, "Falte das Blatt. Merk dir die Pfeile mit ihrer Richtung und Reihenfolge. Klappe um und zeichne sie in die Kästchen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyG_kennzeichen(ctx){
    const zeile = i => { const a = kennzeichen(); return fx_karte(i, `<span style="font-family:'Atkinson Hyperlegible', Arial, sans-serif; font-weight:700; font-size:22px; letter-spacing:2px; border:2px solid #2d3530; border-radius:6px; padding:2px 10px; background:#fff; min-width:170px; text-align:center;">${ws_esc(a)}</span>${FALTE}${fx_linie(a, 20)}`); };
    return { titel: "Kennzeichen merken", zeile, html: `
        ${ws_aufgabe(1, "Falte das Blatt. Präge dir das Kennzeichen ein – zum Beispiel in Teilen: Kreis, Buchstaben, Zahl. Klappe um und schreibe es aus dem Kopf auf.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* =================== Optische Serialität =================== */
function fyS_zahlenLuecken(ctx){
    const st = fs_st(ctx);
    const zeile = i => {
        const start = zufallsZahl(1, [10, 20, 50, 100][st]), art = zufallsElement(st === 0 ? ["+"] : st === 1 ? ["+", "−"] : ["+", "−", "·", "+-"]);
        const d = zufallsZahl(2, [3, 6, 9, 12][st]), n = 7, r = [start];
        for (let k = 1; k < n; k++){ const x = r[k - 1]; r.push(art === "+" ? x + d : art === "−" ? x - d + (x - d < 0 ? 100 : 0) : art === "·" ? (k < 4 ? x * 2 : x + d) : (k % 2 ? x + d : x - 1)); }
        const luecken = mische([1, 2, 3, 4, 5, 6]).slice(0, st >= 2 ? 3 : 2);
        return fx_karte(i, `<div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; ${schrift(24)}">${r.map((z, k) => luecken.includes(k) ? BOX(L(z, "font-size:17px;"), 48) : `<span style="min-width:40px; text-align:center;">${z}</span>`).join("")}</div>`);
    };
    return { titel: "Zahlenreihen mit Lücken", zeile, html: `
        ${ws_aufgabe(1, "Finde die Regel der Zahlenreihe und fülle die Lücken. Tipp: Was passiert von einer Zahl zur nächsten?")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
function fyS_kalender(ctx){
    const st = fs_st(ctx), k = [3, 4, 5, 6][st];
    const zeile = i => {
        const liste = st === 0 || Math.random() < .4 ? TAGE : MONATE, s = zufallsZahl(0, liste.length - 1);
        const folge = [...Array(k)].map((_, j) => liste[(s + j) % liste.length]);
        return fx_karte(i, `<div style="display:flex; flex-direction:column; gap:2px; min-width:170px; ${schrift(19)}">${mische(folge).map(w => `<span>${ws_esc(w)}</span>`).join("")}</div><div style="flex:1; display:flex; flex-direction:column; gap:4px;">${folge.map((w, j) => `<div style="display:flex; gap:6px; align-items:flex-end;"><b style="font-family:Nunito,sans-serif;">${j + 1}.</b>${fx_linie(w, 17)}</div>`).join("")}</div>`);
    };
    return { titel: "Tage und Monate ordnen", zeile, html: `
        ${ws_aufgabe(1, "Die Wochentage oder Monate sind durcheinander. Schreibe sie in der richtigen Reihenfolge auf – sie folgen direkt aufeinander.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyS_nachbarn(ctx){
    const st = fs_st(ctx), ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const zeile = i => {
        const zahlen = st >= 1 && Math.random() < .5;
        const teile = [0, 1, 2].map(() => { if (zahlen){ const z = zufallsZahl(2, [20, 100, 1000, 1000][st]); return [z - 1, z, z + 1]; } const k = zufallsZahl(1, 24); return [ABC[k - 1], ABC[k], ABC[k + 1]]; });
        return fx_karte(i, `<div style="display:flex; gap:22px; flex-wrap:wrap; ${schrift(24)}">${teile.map(([a, b, c]) => `<span style="display:inline-flex; gap:6px; align-items:center;">${BOX(L(a, "font-size:16px;"), 44)}<b style="min-width:40px; text-align:center;">${b}</b>${BOX(L(c, "font-size:16px;"), 44)}</span>`).join("")}</div>`);
    };
    return { titel: "Nachbarn finden", zeile, html: `
        ${ws_aufgabe(1, "Was kommt direkt <b>davor</b>, was direkt <b>danach</b>? Schreibe den Nachbarn links und rechts ins Kästchen – im ABC oder bei den Zahlen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyS_abschreiben(ctx){
    const st = fs_st(ctx), k = [5, 6, 8, 10][st], Z = st === 0 ? "▲●■★◆" : st === 1 ? "bdpqmn" : "bdpq69ilI1";
    const zeile = i => {
        const f = [...Array(k)].map(() => Z[zufallsZahl(0, Z.length - 1)]);
        return fx_karte(i, `<div style="display:flex; flex-direction:column; gap:6px; flex:1;"><div style="display:flex; gap:5px;">${f.map(z => `<span style="width:30px; text-align:center; ${schrift(24)}">${ws_esc(z)}</span>`).join("")}</div><div style="display:flex; gap:5px;">${f.map(z => BOX(L(ws_esc(z), "font-size:15px;"), 30)).join("")}</div></div>`);
    };
    return { titel: "Zeichen genau abschreiben", zeile, html: `
        ${ws_aufgabe(1, "Schreibe die Zeichen in genau dieser Reihenfolge in die Kästchen darunter. Fahre mit dem Finger mit, damit du keins überspringst.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* =================== Akustische Differenzierung (Lehrkraft liest vor) =================== */
const ECHT = ["Lampe", "Tasche", "Garten", "Wolke", "Brücke", "Fenster", "Kerze", "Gabel", "Mantel", "Tunnel", "Kissen", "Leiter", "Stern", "Blume", "Spiegel", "Nadel", "Wagen", "Rätsel"];
function fyA_echt(ctx){
    const st = fs_st(ctx);
    const zeile = i => { const echt = Math.random() < .5, w = echt ? zufallsElement(ECHT) : fx_fantasiewort(Math.min(3, st + 1)).replace(/^./, c => c.toUpperCase());
        return `<tr><td>${i + 1}.</td><td>${fx_ansage("Lehrkraft sagt", ws_esc(w))}</td><td>${kreuz(echt)}</td><td>${kreuz(!echt)}</td></tr>`; };
    return { titel: "Echtes Wort oder erfunden?", zeile, html: `
        ${ws_aufgabe(1, "Hör genau zu: Die Lehrkraft sagt ein Wort. Gibt es das Wort wirklich – oder ist es erfunden? Kreuze an.")}
        <table class="fs-vergleich"><thead><tr><th></th><th>Wort</th><th>echt</th><th>erfunden</th></tr></thead><tbody class="fs-fuell"></tbody></table>` };
}
const HARTWEICH = [["d", "t", ["Dose", "Dach", "Dino", "Daumen", "Decke", "Dorf", "Tasse", "Tisch", "Tante", "Tomate", "Tunnel", "Teller"]], ["b", "p", ["Ball", "Banane", "Birne", "Bus", "Bett", "Puppe", "Pinsel", "Pilz", "Paket", "Post", "Pirat"]], ["g", "k", ["Gabel", "Garten", "Gurke", "Geld", "Gans", "Kamm", "Kerze", "Kuchen", "Kiste", "Kanne", "Koffer"]]];
function fyA_hartWeich(ctx){
    const zeile = i => { const [a, b, w] = zufallsElement(HARTWEICH), wort = zufallsElement(w), r = wort[0].toLowerCase();
        return `<tr><td>${i + 1}.</td><td>${fx_ansage("Lehrkraft sagt", ws_esc(wort))}</td><td style="${schrift(24)}">${a} ${kreuz(r === a)}</td><td style="${schrift(24)}">${b} ${kreuz(r === b)}</td></tr>`; };
    return { titel: "Weich oder hart? (d/t · b/p · g/k)", zeile, html: `
        ${ws_aufgabe(1, "Hör auf den <b>ersten Laut</b>: Klingt er weich (d, b, g) oder hart (t, p, k)? Leg die Hand an den Hals – beim weichen Laut brummt es. Kreuze an.")}
        <table class="fs-vergleich"><thead><tr><th></th><th>Wort</th><th>weich</th><th>hart</th></tr></thead><tbody class="fs-fuell"></tbody></table>` };
}
function fyA_laenger(ctx){
    const pool = [["Ball", "Luftballon"], ["Hund", "Hundehütte"], ["Ei", "Osterei"], ["Bus", "Schulbus"], ["Rad", "Fahrrad"], ["Haus", "Baumhaus"], ["Zug", "Eisenbahn"], ["Maus", "Fledermaus"], ["Schuh", "Turnschuh"], ["Tor", "Fußballtor"], ["Brot", "Butterbrot"], ["Hut", "Zauberhut"], ["Fisch", "Goldfisch"], ["Uhr", "Wecker"], ["Kuh", "Elefant"], ["Pilz", "Erdbeere"]];
    const zeile = i => { const [k, l] = zufallsElement(pool), lang2 = Math.random() < .5, w = lang2 ? [k, l] : [l, k];
        return `<tr><td>${i + 1}.</td><td>${fx_ansage("Lehrkraft sagt", `1: ${ws_esc(w[0])} · 2: ${ws_esc(w[1])}`)}</td><td>${kreuz(!lang2)}</td><td>${kreuz(lang2)}</td></tr>`; };
    return { titel: "Welches Wort ist länger?", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt zwei Wörter. Welches Wort ist <b>länger</b>? Hör auf das Wort, nicht auf das Ding: Ein Elefant ist groß – aber ist das Wort lang? Klatsch mit!")}
        <table class="fs-vergleich"><thead><tr><th></th><th>Wörter</th><th>Wort 1</th><th>Wort 2</th></tr></thead><tbody class="fs-fuell"></tbody></table>` };
}
const BETONT = [["To-ma-te", 1], ["Ba-na-ne", 1], ["Pa-pa-gei", 2], ["Me-lo-ne", 1], ["Ra-ke-te", 1], ["Gi-tar-re", 1], ["Kro-ko-dil", 2], ["Ka-nin-chen", 1], ["E-le-fant", 2], ["Te-le-fon", 2], ["Ka-mel", 1], ["Pi-rat", 1], ["Ka-rot-te", 1], ["Li-mo-na-de", 2],
    ["Son-ne", 0], ["Ta-sche", 0], ["Fens-ter", 0], ["Ha-se", 0], ["Ap-fel", 0], ["Blu-me", 0], ["Kat-ze", 0], ["Bir-ne", 0], ["Wol-ke", 0], ["Gar-ten", 0], ["Schmet-ter-ling", 0], ["Re-gen-bo-gen", 0], ["Ge-schenk", 1], ["Pa-ket", 1], ["Pa-pier", 1], ["Spa-ghet-ti", 1]];
function fyA_betont(ctx){
    const zeile = i => { const [w, b] = zufallsElement(BETONT), sb = w.split("-");
        return fx_karte(i, `${fx_ansage("Lehrkraft sagt", ws_esc(sb.join("")))}<div style="display:flex; gap:8px; flex:1; justify-content:center;">${sb.map((_, k) => `<span style="width:56px; height:44px; border:2px solid #557428; border-radius:22px; display:inline-flex; align-items:center; justify-content:center;">${k === b ? L("●", "font-size:20px;") : ""}</span>`).join("")}</div>`); };
    return { titel: "Welche Silbe klingt stark?", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt ein Wort. Jede Silbe ist ein Kreis. Eine Silbe klingt lauter und stärker als die anderen – male diesen Kreis aus. Tipp: Ruf das Wort, als würdest du jemanden rufen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* =================== Akustisches Gedächtnis =================== */
const PAARE = ["Hund", "Ball", "Sonne", "Hut", "Apfel", "Auto", "Baum", "Buch", "Tasse", "Schuh", "Stern", "Fisch", "Kuchen", "Brille", "Mond", "Kerze", "Blume", "Pferd", "Uhr", "Schal", "Boot", "Zelt", "Gabel", "Keks"];
function fyH_paare(ctx){
    const st = fs_st(ctx), k = [2, 3, 4, 5][st];
    const zeile = i => { const w = mische(PAARE).slice(0, k * 2), paare = [...Array(k)].map((_, j) => [w[2 * j], w[2 * j + 1]]);
        return `<div class="fs-karte" style="align-items:stretch;">${fx_ansage("Lehrkraft liest vor", paare.map(p => p.join(" – ")).join(" · ") + "<br><i>dann nur die ersten Wörter nennen</i>")}<div style="flex:1; display:flex; flex-direction:column; gap:4px;">${mische(paare).map(([a, b]) => `<div style="display:flex; gap:8px; align-items:flex-end;"><span style="min-width:90px; font-family:var(--ws-schrift); font-size:19px;">${ws_esc(a)} –</span>${fx_linie(b, 17)}</div>`).join("")}</div></div>`; };
    return { titel: "Wortpaare merken", zeile, html: `
        ${ws_aufgabe(1, "Hör gut zu: Die Lehrkraft liest Wortpaare vor, zum Beispiel „Hund – Ball“. Danach sagt sie nur das erste Wort. Schreibe das passende zweite Wort dazu.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyH_telefon(ctx){
    const st = fs_st(ctx);
    const zeile = i => { const k = [5, 6, 8, 10][st], z = [...Array(k)].map(() => zufallsZahl(0, 9)).join(""), g = z.replace(/(\d{3})(?=\d)/g, "$1 ");
        return `<div class="fs-karte">${fx_ansage("Lehrkraft sagt", g)}${fx_linie(g, 20)}</div>`; };
    return { titel: "Telefonnummern merken", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt eine Telefonnummer <b>einmal</b> in Päckchen vor. Sprich sie leise nach und schreibe sie dann auf.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const UMRISS = { kreis: '<circle cx="22" cy="22" r="17"/>', quadrat: '<rect x="6" y="6" width="32" height="32" rx="3"/>', dreieck: '<path d="M22 5 L40 38 L4 38 Z"/>', stern: '<path d="M22 4 L27 16 L40 17 L30 26 L33 39 L22 32 L11 39 L14 26 L4 17 L17 16 Z"/>', herz: '<path d="M22 38 C6 26 4 16 10 10 C15 5 20 8 22 12 C24 8 29 5 34 10 C40 16 38 26 22 38 Z"/>' };
const UM_NAME = { kreis: "Kreis", quadrat: "Quadrat", dreieck: "Dreieck", stern: "Stern", herz: "Herz" };
function fyH_anweisung(ctx){
    const st = fs_st(ctx), n = [5, 6, 7, 8][st], auftraege = [1, 2, 2, 3][st];
    const ORD = ["ersten", "zweiten", "dritten", "vierten", "fünften", "sechsten", "siebten", "achten"];
    const zeile = i => {
        const formen = [...Array(n)].map(() => zufallsElement(Object.keys(UMRISS)));
        const auswahl = mische([...formen.keys()]).slice(0, auftraege), farben = mische(FS_FARBEN).slice(0, auftraege);
        const saetze = auswahl.map((p, j) => { const vor = formen.slice(0, p + 1).filter(f => f === formen[p]).length; return `Male den ${ORD[vor - 1]} ${UM_NAME[formen[p]]} ${farben[j].n} an.`; });
        return `<div class="fs-karte" style="align-items:center;">${fx_ansage("Lehrkraft liest vor", saetze.join(" "))}<div style="display:flex; gap:6px; flex:1; justify-content:center; flex-wrap:wrap;">${formen.map((f, p) => { const j = auswahl.indexOf(p);
            return `<span style="display:inline-flex; flex-direction:column; align-items:center;"><svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="#2d3530" stroke-width="2.4">${UMRISS[f]}</svg>${j >= 0 ? L(farben[j].n, "font-size:11px;") : "<span style='height:12px'></span>"}</span>`; }).join("")}</div></div>`;
    };
    return { titel: "Hören und malen", zeile, html: `
        ${ws_aufgabe(1, "Hör gut zu: Die Lehrkraft liest den Auftrag <b>einmal</b> vor. Male erst an, wenn sie fertig ist. Du brauchst Buntstifte.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* =================== Akustische Serialität =================== */
function silbe(st){ const K = "bdfgklmnprstw", V = "aeiou"; return K[zufallsZahl(0, K.length - 1)] + V[zufallsZahl(0, 4)] + (st >= 2 && Math.random() < .3 ? "n" : ""); }
function fyR_silbenkette(ctx){
    const st = fs_st(ctx);
    const zeile = i => { const k = [3, 4, 5, 6][st] + (i > 6 ? 1 : 0), s = [...Array(Math.min(7, k))].map(() => silbe(st));
        return `<div class="fs-karte">${fx_ansage("Lehrkraft sagt", s.join(" – "))}${fx_boxen(s)}</div>`; };
    return { titel: "Silbenketten", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt Fantasie-Silben, zum Beispiel „ma – lo – ti“. Schreibe jede Silbe in der gehörten Reihenfolge in ein Kästchen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyR_bildfolge(ctx){
    const st = fs_st(ctx), k = [3, 4, 5, 6][st];
    const zeile = i => { const b = mische(bilder()).slice(0, k), zeigen = mische(b);
        return `<div class="fs-karte">${fx_ansage("Lehrkraft sagt", b.map(x => LT_BILDER[x][0]).join(" – "))}<div style="display:flex; gap:10px; flex:1; justify-content:center; flex-wrap:wrap;">${zeigen.map(x => `<span style="display:inline-flex; flex-direction:column; align-items:center; gap:3px;">${bildImg(x, 44)}${BOX(L(b.indexOf(x) + 1, "font-size:15px;"), 30)}</span>`).join("")}</div></div>`; };
    return { titel: "In welcher Reihenfolge?", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft nennt Dinge nacheinander. Nummeriere die Bilder in der Reihenfolge, in der du sie gehört hast: 1, 2, 3 …")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const SYNTH = ["Hut", "Maus", "Sofa", "Nase", "Rose", "Mond", "Eis", "Oma", "Ball", "Lama", "Tor", "Igel", "Sonne", "Fisch", "Wolke", "Tomate", "Limo", "Esel", "Kamel", "Banane", "Ente", "Hose", "Dose", "Salat"];
function fyR_lautsynthese(ctx){
    const st = fs_st(ctx);
    const zeile = i => { const w = zufallsElement(SYNTH.filter(x => st >= 1 || x.length <= 4)), laute = w.toLowerCase().replace(/sch/g, "§").split("").map(z => z === "§" ? "sch" : z);
        return `<div class="fs-karte">${fx_ansage("Lehrkraft sagt die Laute", laute.join(" – "))}${fx_linie(w, 22)}</div>`; };
    return { titel: "Laute zum Wort verbinden", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft spricht ein Wort in einzelnen Lauten wie ein Roboter: „M – a – u – s“. Verbinde die Laute im Kopf und schreibe das Wort auf.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* =================== Körperschema (nur Papier) =================== */
const RAETSEL = [["Ich sitze zwischen Nase und Kinn.", "Mund"], ["Mit mir hörst du.", "Ohr"], ["Ich verbinde Kopf und Körper.", "Hals"], ["In der Mitte deines Beines kannst du mich beugen.", "Knie"], ["Ich habe fünf Finger.", "Hand"],
    ["Ich bin am Ende deines Armes und du kannst mich drehen.", "Handgelenk"], ["Auf mir stehst du.", "Fuß"], ["Ich bin oben auf dem Kopf und kann lang oder kurz sein.", "Haare"], ["In der Mitte deines Armes kannst du mich beugen.", "Ellenbogen"],
    ["Mit mir riechst du.", "Nase"], ["Ich bin hinten an deinem Körper, wo der Rucksack hängt.", "Rücken"], ["Ich liege über den Augen und bin aus Haaren.", "Augenbraue"], ["Ich bin der dickste Finger.", "Daumen"], ["Ich sitze an deinem Fuß und kann wackeln.", "Zeh"], ["Ich bin vorne am Körper und manchmal knurre ich.", "Bauch"], ["Ich bin oben am Arm, darauf trägst du die Tasche.", "Schulter"]];
function fyK_raetsel(ctx){
    const ziehen = fx_ziehen(RAETSEL);
    const zeile = i => { const [t, l] = ziehen(); return fx_karte(i, `<span style="flex:1.3; font-size:18px;">${ws_esc(t)} Wer bin ich?</span>${fx_linie(l, 19)}`); };
    return { titel: "Körper-Rätsel", zeile, html: `
        ${ws_aufgabe(1, "Lies das Rätsel. Welcher Körperteil ist gemeint? Du darfst ihn an dir suchen und zeigen. Schreibe ihn auf die Linie.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const KLEIDUNG = { socken: "Füße", handschuhe: "Hände", turnschuh: "Fuß", muetze: "Kopf", schal: "Hals", brille: "Augen", hut: "Kopf", hose: "Beine", guertel: "Bauch", rucksack: "Rücken", kopfhoerer: "Ohren", ring: "Finger", stiefel: "Füße", jacke: "Oberkörper", tshirt: "Oberkörper", pullover: "Oberkörper", rollschuh: "Füße" };
function fyK_kleidung(ctx){
    const da = Object.keys(KLEIDUNG).filter(k => window.LT_BILDER && LT_BILDER[k]);
    const ziehen = fx_ziehen(da.length ? da : ["socken"]);
    const zeile = i => { const k = ziehen(); return fx_karte(i, `${LT_BILDER[k] ? bildImg(k, 52) : ""}<span style="min-width:110px; font-family:var(--ws-schrift); font-size:20px;">${ws_esc(LT_BILDER[k] ? LT_BILDER[k][0] : k)}</span><span style="font-weight:700;">gehört an:</span>${fx_linie(KLEIDUNG[k], 19)}`); };
    return { titel: "Was trägt man wo?", zeile, html: `
        ${ws_aufgabe(1, "Wo am Körper trägt man das? Schreibe den Körperteil auf die Linie. Zeig ihn dabei an dir.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const FIGUR_TEILE = { kopf: '<circle cx="50" cy="22" r="14"/>', auge1: '<circle cx="45" cy="19" r="2" fill="#2d3530"/>', auge2: '<circle cx="55" cy="19" r="2" fill="#2d3530"/>', mund: '<path d="M44 28 q6 5 12 0"/>',
    ohr1: '<path d="M36 18 q-5 4 0 8"/>', ohr2: '<path d="M64 18 q5 4 0 8"/>', koerper: '<path d="M50 36 L50 78"/>', arm1: '<path d="M50 46 L30 62"/>', arm2: '<path d="M50 46 L70 62"/>',
    hand1: '<circle cx="28" cy="64" r="3.5"/>', hand2: '<circle cx="72" cy="64" r="3.5"/>', bein1: '<path d="M50 78 L36 104"/>', bein2: '<path d="M50 78 L64 104"/>', fuss1: '<path d="M36 104 L28 106"/>', fuss2: '<path d="M64 104 L72 106"/>', nase: '<path d="M50 20 L50 25"/>' };
const FIGUR_NAME = { auge1: "Auge", auge2: "Auge", mund: "Mund", ohr1: "Ohr", ohr2: "Ohr", arm1: "Arm", arm2: "Arm", hand1: "Hand", hand2: "Hand", bein1: "Bein", bein2: "Bein", fuss1: "Fuß", fuss2: "Fuß", nase: "Nase" };
function fyK_figur(ctx){
    const st = fs_st(ctx), weg = [1, 1, 2, 2][st];
    const zeile = i => {
        const fehlt = mische(Object.keys(FIGUR_NAME)).slice(0, weg);
        const svg = `<svg width="100" height="112" viewBox="0 0 100 112" fill="none" stroke="#2d3530" stroke-width="3" stroke-linecap="round">${Object.entries(FIGUR_TEILE).map(([k, d]) => fehlt.includes(k) ? `<g class="fs-loes" stroke="#C0392B">${d}</g>` : d).join("")}</svg>`;
        return fx_karte(i, `${svg}<span style="font-weight:700;">Es fehlt:</span>${fx_linie(fehlt.map(k => FIGUR_NAME[k]).join(", "), 18)}`);
    };
    return { titel: "Was fehlt der Figur?", zeile, html: `
        ${ws_aufgabe(1, "Bei jeder Figur fehlt etwas. Male es dazu und schreibe auf die Linie, was gefehlt hat.")}
        <div class="fs-reihen fs-fuell" style="display:grid; grid-template-columns:1fr 1fr; gap:10px;"></div>` };
}

/* =================== Raumorientierung =================== */
function fyRa_gitterdiktat(ctx){
    const st = fs_st(ctx), N = 6, schritte = [3, 4, 5, 6][st];
    const zeile = i => {
        let x = zufallsZahl(1, 4), y = zufallsZahl(1, 4); const sx = x, sy = y, weg = [[x, y]], ansage = [];
        const R = [[1, 0, "rechts"], [-1, 0, "links"], [0, -1, "hoch"], [0, 1, "runter"]];
        for (let s = 0; s < schritte; s++){
            for (let v = 0; v < 30; v++){ const [dx, dy, t] = zufallsElement(R), n = zufallsZahl(1, 2), nx = x + dx * n, ny = y + dy * n;
                if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; x = nx; y = ny; weg.push([x, y]); ansage.push(`${n} ${t}`); break; }
        }
        const g = 30, pts = weg.map(([a, b]) => `${a * g + g / 2},${b * g + g / 2}`).join(" ");
        const svg = `<svg width="${N * g}" height="${N * g}" viewBox="0 0 ${N * g} ${N * g}">${[...Array(N + 1)].map((_, k) => `<line x1="${k * g}" y1="0" x2="${k * g}" y2="${N * g}" stroke="#c9d4b8"/><line x1="0" y1="${k * g}" x2="${N * g}" y2="${k * g}" stroke="#c9d4b8"/>`).join("")}
            <g class="fs-loes"><polyline points="${pts}" fill="none" stroke="#C0392B" stroke-width="3"/></g><circle cx="${sx * g + g / 2}" cy="${sy * g + g / 2}" r="7" fill="#557428"/></svg>`;
        return `<div class="fs-karte">${fx_ansage("Lehrkraft liest vor", "Start am Punkt: " + ansage.join(", ") + ".")}${svg}</div>`;
    };
    return { titel: "Gitter-Diktat", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt dir den Weg, zum Beispiel „2 rechts, 1 runter“. Starte am grünen Punkt und zeichne den Weg Kästchen für Kästchen ein.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyRa_lage(ctx){
    const st = fs_st(ctx), n = [8, 10, 12, 14][st], Z = st === 0 ? ["b", "d"] : st === 1 ? ["b", "d", "p"] : ["b", "d", "p", "q"];
    const zeile = i => { const ziel = zufallsElement(Z), r = [...Array(n)].map(() => Math.random() < .35 ? ziel : zufallsElement(Z.filter(z => z !== ziel)));
        return fx_karte(i, `<span style="${schrift(34, "color:#557428; min-width:40px; text-align:center;")}">${ziel}</span><span style="${schrift(30, "letter-spacing:10px; flex:1;")}">${r.map(z => z === ziel ? LM(z) : z).join("")}</span>`); };
    return { titel: "Wohin zeigt der Bauch?", zeile, html: `
        ${ws_aufgabe(1, "Schau genau, wohin der Bauch des Buchstabens zeigt und ob der Strich nach oben oder unten geht. Kreise alle Buchstaben ein, die genauso aussehen wie der grüne.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fyRa_lagesaetze(ctx){
    const st = fs_st(ctx);
    const zeile = i => {
        const b = mische(bilder()).slice(0, 9), pos = k => [k % 3, Math.floor(k / 3)];
        const name = k => LT_BILDER[b[k]][0];
        const aussagen = [...Array([2, 3, 3, 4][st])].map(() => {
            const a = zufallsZahl(0, 8), [ax, ay] = pos(a), opt = [];
            if (ax < 2) opt.push(["rechts neben", a + 1]); if (ax > 0) opt.push(["links neben", a - 1]); if (ay > 0) opt.push(["über", a - 3]); if (ay < 2) opt.push(["unter", a + 3]);
            const [wort, z] = zufallsElement(opt), wahr = Math.random() < .5, andere = zufallsElement([...Array(9).keys()].filter(k => k !== z && k !== a));
            return { t: `${wort[0].toUpperCase() + wort.slice(1)} „${name(a)}“ ist „${name(wahr ? z : andere)}“.`, wahr };
        });
        const gitter = `<div style="display:grid; grid-template-columns:repeat(3, 46px); gap:4px; border:2px solid #b3c69a; border-radius:8px; padding:4px;">${b.map(k => bildImg(k, 44)).join("")}</div>`;
        return `<div class="fs-karte" style="align-items:center;">${gitter}<div style="flex:1; display:flex; flex-direction:column; gap:6px; font-size:16px;">${aussagen.map(a => `<div style="display:flex; gap:8px; align-items:center;"><span style="flex:1;">${ws_esc(a.t)}</span>r ${kreuz(a.wahr)} f ${kreuz(!a.wahr)}</div>`).join("")}</div></div>`;
    };
    return { titel: "Stimmt das? Lagewörter", zeile, html: `
        ${ws_aufgabe(1, "Schau dir das Bilder-Gitter an. Stimmt der Satz? Kreuze r (richtig) oder f (falsch) an. „Über“ heißt direkt darüber, „neben“ heißt direkt daneben.")}
        <div class="fs-reihen fs-fuell"></div>` };
}


/* =================================================================
   Runde 2 – noch mehr Abwechslung (je 2–4 weitere Blattarten)
   ================================================================= */
const FREMD2 = /^(Avocado|Croissant|Hotdog|Donut|Burger|Pommes|Popcorn|Mango|Kiwi|Aubergine|Chili|Ananas|Kokosnuss|Muffin|Lolli|Koala|Panda|Lama|Känguru|Gorilla|Flamingo|T-Rex|Einhorn|Dinosaurier|Tropenfisch|Kugelfisch|Streifenhörnchen|Faultier|Keyboard|Giraffe|Shorts)$/;
const mitTag = tag => (window.LT_BILDER ? Object.keys(LT_BILDER).filter(k => { const [n, t] = LT_BILDER[k]; return (" " + t + " ").includes(" " + tag + " ") && /^[A-ZÄÖÜ][a-zäöüß]+$/.test(n) && n.length <= 10 && !FREMD2.test(n); }) : []);
const nameVon = k => LT_BILDER[k][0];
const klasseVon = ctx => Number((ctx && ctx.g && ctx.g.klasse) || lt_klasse());

/* ---------- Optische Differenzierung ---------- */
function fz2O_schatten(ctx){
    const st = fs_st(ctx), n = [3, 4, 4, 5][st];
    const tags = ["tier", "obst", "fahrzeug", "kleidung", "spiel", "haushalt", "werkzeug", "musik"];
    const schatten = (k, gr = 46) => `<img src="${bild_url(k)}" alt="" style="width:${gr}px; height:${gr}px; filter:brightness(0); opacity:.82;">`;
    const zeile = i => {
        const pool = st >= 2 ? mitTag(zufallsElement(tags)) : bilder();
        const quelle = pool.length > n + 2 ? pool : bilder();
        const alle = mische(quelle).slice(0, n), ziel = alle[0];
        return `<div class="fs-kachel-reihe">${nummer(i)}<div class="fs-vorlage">${bildImg(ziel, 54)}</div><div class="fs-optionen">${mische(alle).map(k => k === ziel ? LM(schatten(k)) : schatten(k)).join("")}</div></div>`;
    };
    return { titel: "Welcher Schatten passt?", zeile, html: `
        ${ws_aufgabe(1, "Links siehst du ein Bild. Rechts sind Schatten. Nur <b>ein</b> Schatten gehört genau zu dem Bild. Kreise ihn ein.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const WORTGRUPPEN = [["Haus", "Maus", "Laus", "Haut"], ["Hund", "Mund", "rund", "Hand"], ["Rose", "Hose", "Dose", "Nase"], ["Bein", "Wein", "Stein", "Schein"], ["Wald", "Wand", "Welt", "Wild"],
    ["Kanne", "Tanne", "Wanne", "Panne"], ["Baum", "Raum", "Saum", "Schaum"], ["Kopf", "Topf", "Zopf", "Knopf"], ["Nadel", "Nudel", "Nabel", "Adel"], ["Biene", "Birne", "Bühne", "Beine"],
    ["Ente", "Ernte", "Rente", "Ende"], ["Tor", "Ohr", "Rohr", "Tier"], ["Kamm", "Lamm", "Damm", "Kram"], ["Rabe", "Robbe", "Rübe", "Rebe"], ["Wiese", "Weise", "Riese", "Reise"],
    ["Seife", "Seite", "Saite", "Reife"], ["Ring", "Rind", "Rang", "Ding"], ["Mond", "Mund", "Mohn", "Mode"], ["Bad", "Bart", "Brot", "Boot"], ["Kind", "Rind", "Wind", "Kinn"],
    ["Hase", "Nase", "Hose", "Vase"], ["Dach", "Bach", "Fach", "Dachs"], ["Fell", "Feld", "Fest", "Feder"]];
const WORTGRUPPEN_GROSS = [["Schlange", "Schlinge", "Schlauch", "Stange"], ["Erfahrung", "Ernährung", "Erfindung", "Erholung"], ["Brücke", "Bücher", "Lücke", "Rücken"],
    ["Kartoffel", "Pantoffel", "Kartei", "Karton"], ["Gewitter", "Gewicht", "Gewinner", "Gewinde"], ["Zeitung", "Zeichnung", "Leitung", "Zeitlupe"], ["Verbindung", "Vermutung", "Verbreitung", "Verbesserung"],
    ["Bremse", "Brause", "Brille", "Bresche"], ["Mitteilung", "Mittelung", "Mitleid", "Mittwoch"], ["Abteilung", "Ableitung", "Anleitung", "Aufteilung"], ["Beobachtung", "Betrachtung", "Bewertung", "Beachtung"]];
const gruppen = st => st >= 2 ? WORTGRUPPEN.concat(WORTGRUPPEN_GROSS, WORTGRUPPEN_GROSS) : WORTGRUPPEN;
function fz2O_wortGleich(ctx){
    const st = fs_st(ctx), laenge = [7, 9, 9, 11][st];
    const zeile = i => {
        const g = zufallsElement(gruppen(st)), ziel = zufallsElement(g);
        const reihe = [...Array(laenge)].map(() => Math.random() < .3 ? ziel : zufallsElement(g.filter(w => w !== ziel)));
        if (!reihe.includes(ziel)) reihe[zufallsZahl(0, laenge - 1)] = ziel;
        const anzahl = reihe.filter(w => w === ziel).length, gr = ziel.length > 8 ? 17 : 20;
        return fx_karte(i, `<span style="${schrift(22, "color:#557428; min-width:110px; font-weight:700;")}">${ws_esc(ziel)}</span><span style="${schrift(gr, "flex:1; display:flex; flex-wrap:wrap; gap:4px 14px;")}">${reihe.map(w => w === ziel ? LM(ws_esc(w)) : ws_esc(w)).join(" ")}</span>${BOX(L(anzahl, "font-size:18px;"), 42)}`);
    };
    return { titel: "Das gleiche Wort finden", zeile, html: `
        ${ws_aufgabe(1, "Die Wörter sehen sich sehr ähnlich. Kreise in der Reihe nur das grüne Wort ein – Buchstabe für Buchstabe prüfen! Schreibe ins Kästchen, wie oft es vorkommt.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Optisches Gedächtnis ---------- */
function fz2G_raster(ctx){
    const st = fs_st(ctx), N = [3, 4, 4, 5][st], k = [3, 4, 6, 8][st], gr = N >= 5 ? 22 : 26;
    const gitter = (voll, loesung) => `<div style="display:grid; grid-template-columns:repeat(${N}, ${gr}px); gap:3px;">${[...Array(N * N)].map((_, z) => `<span style="width:${gr}px; height:${gr}px; border:1.5px solid #8FA3B8; border-radius:4px; display:inline-flex; align-items:center; justify-content:center; ${voll.includes(z) && !loesung ? "background:#557428;" : ""}">${loesung && voll.includes(z) ? L("●", "font-size:16px;") : ""}</span>`).join("")}</div>`;
    const zeile = i => { const voll = mische([...Array(N * N).keys()]).slice(0, k); return fx_karte(i, `${gitter(voll, false)}${FALTE}<div style="flex:1; display:flex; justify-content:center;">${gitter(voll, true)}</div>`); };
    return { titel: "Punkte-Raster merken", zeile, html: `
        ${ws_aufgabe(1, "Falte das Blatt an der gestrichelten Linie. Merk dir links, welche Kästchen grün sind. Klappe um und male rechts genau dieselben Kästchen an.")}
        <div class="fs-reihen fs-fuell" style="display:grid; grid-template-columns:1fr 1fr; gap:10px;"></div>` };
}
function fz2G_wortbild(ctx){
    const st = fs_st(ctx), anz = st >= 2 ? 2 : 1;
    const zeile = i => {
        const gs = mische(gruppen(st)).slice(0, anz), ziele = gs.map(g => zufallsElement(g)), alle = mische(gs.flat());
        return fx_karte(i, `<div style="min-width:${anz * 120}px; display:flex; gap:12px;">${ziele.map(w => `<span style="${schrift(24, "font-weight:700;")}">${ws_esc(w)}</span>`).join("")}</div>${FALTE}<div style="flex:1; display:flex; flex-wrap:wrap; gap:6px 16px; ${schrift(20)}">${alle.map(w => ziele.includes(w) ? LM(ws_esc(w)) : ws_esc(w)).join(" ")}</div>`);
    };
    return { titel: "Wortbild merken", zeile, html: `
        ${ws_aufgabe(1, `Falte das Blatt. Schau dir links ${st >= 2 ? "die Wörter" : "das Wort"} ganz genau an. Klappe um: Rechts stehen sehr ähnliche Wörter. Kreise nur ${st >= 2 ? "die" : "das"} ein, ${st >= 2 ? "die" : "das"} du gesehen hast.`)}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Optische Serialität ---------- */
function fz2S_perlen(ctx){
    const st = fs_st(ctx), einheit = [2, 3, 4, 5][st];
    const perle = (c, leer, n) => leer ? `<span style="display:inline-flex; width:28px; height:28px; border-radius:50%; border:2px solid #555; margin:1px; align-items:center; justify-content:center;">${L(n.slice(0, 2), "font-size:10px;")}</span>`
        : `<span style="display:inline-block; width:28px; height:28px; border-radius:50%; background:${c}; margin:1px;"></span>`;
    const zeile = i => {
        const farben = mische(FS_FARBEN).slice(0, Math.min(einheit, 3 + (st >= 2 ? 1 : 0)));
        const muster = [...Array(einheit)].map((_, j) => j < farben.length ? farben[j] : zufallsElement(farben));
        const zeigen = [...muster, ...muster], weiter = [...muster, ...muster].slice(0, Math.max(4, einheit + 2));
        return fx_karte(i, `<div style="display:flex; align-items:center; flex-wrap:wrap;">${zeigen.map(f => perle(f.c)).join("")}<span style="margin:0 4px; font-size:20px; color:#7c8a94;">…</span>${weiter.map(f => perle(null, true, f.n)).join("")}</div>`);
    };
    return { titel: "Perlenkette fortsetzen", zeile, html: `
        ${ws_aufgabe(1, "Die Perlen kommen immer in derselben Reihenfolge. Finde das Muster und male die leeren Perlen richtig an. Du brauchst Buntstifte.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fz2S_ordnen(ctx){
    const st = fs_st(ctx), n = [5, 6, 6, 7][st];
    const zahlen = () => {
        if (st === 0){ const s = new Set(); while (s.size < n) s.add(zufallsZahl(1, 20)); return [...s]; }
        if (st === 1){ const z = [zufallsZahl(1, 9), zufallsZahl(1, 9)], s = new Set([z[0] * 10 + z[1], z[1] * 10 + z[0]]); while (s.size < n) s.add(zufallsZahl(10, 99)); return [...s]; }
        if (st === 2){ const d = mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), s = new Set(); const p = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; mische(p).forEach(q => s.size < n && s.add(d[q[0]] * 100 + d[q[1]] * 10 + d[q[2]])); while (s.size < n) s.add(zufallsZahl(100, 999)); return [...s]; }
        const g = zufallsZahl(1, 8), s = new Set([g + .5, g + .45, g + .05, g + .54, g + .4, g + .504].map(x => Math.round(x * 1000) / 1000)); while (s.size < n) s.add(Math.round((g + Math.random()) * 100) / 100); return [...s].slice(0, n);
    };
    const f = x => String(x).replace(".", ",");
    const zeile = i => { const z = mische(zahlen()); return fx_karte(i, `<div style="flex:1.2; display:flex; flex-wrap:wrap; gap:6px 16px; ${schrift(22)}">${z.map(f).join("&nbsp;&nbsp; ")}</div>${fx_boxen([...z].sort((a, b) => a - b).map(f))}`); };
    return { titel: "Ordnen: vom Kleinsten zum Größten", zeile, html: `
        ${ws_aufgabe(1, "Ordne die Zahlen der Größe nach. Fang mit der <b>kleinsten</b> an und schreibe sie in die Kästchen. Hake jede Zahl ab, die du schon benutzt hast.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Akustische Differenzierung ---------- */
const EIN_VOKAL = { a: ["Ball", "Glas", "Kamm", "Dach", "Schal", "Gans", "Hand", "Bank", "Sack", "Rad"], e: ["Bett", "Zelt", "Stern", "Netz", "Fell", "Berg", "Pech", "Welt", "Nest"], i: ["Fisch", "Tisch", "Ring", "Kind", "Milch", "Schiff", "Zimt", "Wind"],
    o: ["Topf", "Mond", "Korb", "Rock", "Frosch", "Brot", "Zoo", "Moos", "Dorf"], u: ["Hut", "Bus", "Hund", "Wurm", "Mund", "Turm", "Schuh", "Fuß", "Kuh"], "ä": ["Bär", "Kälte", "Bäcker"], "ö": ["Föhn", "Frösche", "Löffel"], "ü": ["Tür", "Glück", "Mütze"] };
function fz2A_vokal(ctx){
    const st = fs_st(ctx), V = st >= 2 ? ["a", "e", "i", "o", "u", "ä", "ö", "ü"] : ["a", "e", "i", "o", "u"];
    const pool = V.flatMap(v => EIN_VOKAL[v].filter(w => st >= 2 || w.replace(/[^aeiouäöü]/gi, "").replace(/(.)\1/g, "$1").length === 1).map(w => [w, v]));
    const ziehen = fx_ziehen(pool);
    const zeile = i => { const [w, v] = ziehen();
        return fx_karte(i, `${fx_ansage("Lehrkraft sagt", ws_esc(w))}<div style="display:flex; gap:10px; flex:1; justify-content:center;">${V.map(x => `<span style="display:inline-flex; flex-direction:column; align-items:center; gap:2px;"><span style="${schrift(24)}">${x}</span>${kreuz(x === v)}</span>`).join("")}</div>`); };
    return { titel: "Welchen Selbstlaut hörst du?", zeile, html: `
        ${ws_aufgabe(1, `Die Lehrkraft sagt ein Wort. Welchen Selbstlaut hörst du darin${st >= 2 ? " – den ersten, wenn es mehrere sind" : ""}? Sprich das Wort langsam nach und kreuze an.`)}
        <div class="fs-reihen fs-fuell"></div>` };
}
const SILBENWOERTER = ["To-ma-te", "Ba-na-ne", "Me-lo-ne", "Ra-ke-te", "Ka-nin-chen", "Te-le-fon", "Ka-mel", "Pi-rat", "Ka-rot-te", "Son-ne", "Ta-sche", "Fens-ter", "Ha-se", "Ap-fel", "Blu-me", "Kat-ze",
    "Bir-ne", "Wol-ke", "Gar-ten", "Re-gen-bo-gen", "Pa-ket", "Pa-pier", "Lö-we", "Mö-we", "Na-se", "Ro-se", "So-fa", "Li-mo", "Ku-chen", "Kis-sen", "Mon-tag", "Zi-tro-ne", "Do-se", "Ga-bel", "Be-sen", "Le-se-buch", "Scho-ko-la-de", "Ma-ri-en-kä-fer"];
function fz2A_silbeDrin(ctx){
    const st = fs_st(ctx);
    const pool = SILBENWOERTER.filter(w => w.split("-").length <= [3, 4, 5, 5][st]);
    const zeile = i => {
        const w = zufallsElement(pool), sb = w.toLowerCase().split("-"), ja = Math.random() < .5;
        let s;
        if (ja) s = zufallsElement(sb);
        else { for (let v = 0; v < 40; v++){ const t = zufallsElement(zufallsElement(SILBENWOERTER).toLowerCase().split("-")); if (!w.toLowerCase().replace(/-/g, "").includes(t)){ s = t; break; } } s = s || "pu"; }
        return fx_karte(i, `${fx_ansage("Lehrkraft sagt", `Silbe: <b style="display:inline;">${ws_esc(s)}</b> – Wort: ${ws_esc(w.replace(/-/g, ""))}`)}<div style="flex:1; display:flex; gap:28px; justify-content:center; align-items:center; font-weight:700;">ja ${kreuz(ja)} nein ${kreuz(!ja)}</div>`);
    };
    return { titel: "Steckt die Silbe drin?", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt zuerst eine Silbe, dann ein Wort. Hörst du die Silbe in dem Wort? Klatsche das Wort leise in Silben und kreuze ja oder nein an.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Akustisches Gedächtnis ---------- */
const KINDER = [["Lena", "sie", "ihrer"], ["Paul", "er", "seiner"], ["Emma", "sie", "ihrer"], ["Ben", "er", "seiner"], ["Mia", "sie", "ihrer"], ["Jonas", "er", "seiner"], ["Lea", "sie", "ihrer"], ["Finn", "er", "seiner"], ["Hanna", "sie", "ihrer"], ["Tom", "er", "seiner"], ["Marie", "sie", "ihrer"], ["Max", "er", "seiner"]];
const WOCHENTAG = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
const ORTE = [["zum Bäcker", ["Brötchen", "Brezeln", "Kekse"]], ["auf den Markt", ["Äpfel", "Birnen", "Möhren", "Tomaten"]], ["in den Supermarkt", ["Bananen", "Joghurts", "Eier"]], ["in die Bücherei", ["Bücher", "Hefte", "Comics"]], ["in den Bastelladen", ["Stifte", "Pinsel", "Kleber"]]];
const BEGLEITER = ["Oma", "Tante", "Schwester", "Freundin", "Mutter"];
const BEGLEITER_M = ["Opa", "Onkel", "Bruder", "Freund", "Vater"];
const TIERE = ["eine schwarze Katze", "einen braunen Hund", "ein weißes Pferd", "einen kleinen Igel", "eine graue Taube", "ein rotes Eichhörnchen", "eine dicke Ente"];
const ZAHLW = ["zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht"];
function fz2H_geschichte(ctx){
    const st = fs_st(ctx), fragen = [3, 4, 5, 6][st];
    const zeile = i => {
        const [n, er, sein] = zufallsElement(KINDER), tag = zufallsElement(WOCHENTAG), [ort, dinge] = zufallsElement(ORTE), ding = zufallsElement(dinge), z = zufallsElement(ZAHLW), tier = zufallsElement(TIERE);
        const mitM = Math.random() < .5, beg = zufallsElement(mitM ? BEGLEITER_M : BEGLEITER), artikel = mitM ? (sein === "ihrer" ? "ihrem" : "seinem") : sein;
        const uhr = zufallsZahl(2, 6), euro = zufallsZahl(3, 12);
        const satz = [`Am ${tag} geht ${n} mit ${artikel} ${beg} ${ort}.`, `Dort kauft ${er} ${z} ${ding}.`, `Auf dem Heimweg sieht ${er} ${tier}.`];
        if (st >= 1) satz.splice(1, 0, `Sie gehen um ${uhr} Uhr los.`);
        if (st >= 2) satz.splice(satz.length - 1, 0, `Das kostet zusammen ${euro} Euro.`);
        const F = [[`Wohin geht ${n}?`, ort], [`Wie viele ${ding} kauft ${er}?`, z], [`Welches Tier sieht ${er}?`, tier], [`Mit wem geht ${n} los?`, `mit ${artikel} ${beg}`], [`An welchem Tag ist das?`, tag]];
        if (st >= 1) F.push([`Um wie viel Uhr gehen sie los?`, `um ${uhr} Uhr`]);
        if (st >= 2) F.push([`Wie viel kostet der Einkauf?`, `${euro} Euro`]);
        const auswahl = mische(F).slice(0, fragen);
        return `<div class="fs-karte" style="align-items:stretch;"><div class="fs-reihe-nr">${i + 1}</div>${fx_ansage("Lehrkraft liest einmal vor", satz.join(" "))}<div style="flex:1; display:flex; flex-direction:column; gap:2px;">${auswahl.map(([f, a]) => `<div style="display:flex; gap:8px; align-items:flex-end; font-size:15px;"><span style="min-width:190px;">${ws_esc(f)}</span>${fx_linie(a, 15)}</div>`).join("")}</div></div>`;
    };
    return { titel: "Geschichte merken", zeile, html: `
        ${ws_aufgabe(1, "Hör gut zu: Die Lehrkraft liest eine kurze Geschichte <b>einmal</b> vor. Danach liest du die Fragen und schreibst die Antworten auf.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const KAT = [["tier", "Tiere"], ["essen", "Sachen zum Essen"], ["fahrzeug", "Fahrzeuge"], ["kleidung", "Kleidungsstücke"], ["musik", "Instrumente"], ["schule", "Sachen für die Schule"]];
function fz2H_kategorie(ctx){
    const st = fs_st(ctx), n = [6, 8, 10, 12][st], treffer = [2, 3, 4, 5][st];
    const zeile = i => {
        const kats = KAT.filter(([t]) => mitTag(t).length >= 6), [tag, name] = zufallsElement(kats);
        const ja = mische(mitTag(tag)).slice(0, treffer).map(nameVon);
        const andere = mische(kats.filter(([t]) => t !== tag).flatMap(([t]) => mitTag(t))).map(nameVon).filter(w => !ja.includes(w) && !mitTag(tag).map(nameVon).includes(w));
        const liste = mische(ja.concat([...new Set(andere)].slice(0, n - treffer)));
        return `<div class="fs-karte">${fx_ansage("Lehrkraft liest vor", liste.join(" · "))}<div style="flex:1;"><div style="font-weight:700; margin-bottom:2px;">Nur ${ws_esc(name)}:</div>${fx_linie(liste.filter(w => ja.includes(w)).join(", "), 16)}</div></div>`;
    };
    return { titel: "Nur die … merken", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft liest eine Wortliste vor. Merk dir dabei nur die Wörter, die zu der Gruppe auf deiner Karte passen, und schreibe nur diese auf.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fz2H_sortiert(ctx){
    const st = fs_st(ctx), k = [3, 4, 5, 6][st];
    const zeile = i => {
        const s = new Set(); while (s.size < k) s.add(st >= 2 ? zufallsZahl(10, 99) : zufallsZahl(1, 9));
        const z = [...s];
        return `<div class="fs-karte">${fx_ansage("Lehrkraft sagt", z.join(" – "))}${fx_boxen([...z].sort((a, b) => a - b))}</div>`;
    };
    return { titel: "Zahlen hören und ordnen", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt Zahlen einmal vor. Merk sie dir im Kopf und schreibe sie <b>der Größe nach</b> auf – die kleinste zuerst. Erst schreiben, wenn sie fertig ist!")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Akustische Serialität ---------- */
function fz2R_silbenRueck(ctx){
    const st = fs_st(ctx), pool = SILBENWOERTER.filter(w => { const n = w.split("-").length; return n >= 2 && n <= [2, 3, 4, 5][st] + 0; });
    const zeile = i => { const w = zufallsElement(pool), sb = w.split("-");
        return `<div class="fs-karte">${fx_ansage("Lehrkraft sagt", sb.join(" – "))}${fx_boxen([...sb].reverse().map(s => s.toLowerCase()))}</div>`; };
    return { titel: "Silben rückwärts", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt ein Wort in Silben, zum Beispiel „Ba – na – ne“. Schreibe die Silben <b>rückwärts</b> in die Kästchen: „ne – na – ba“.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fz2R_silbenPuzzle(ctx){
    const st = fs_st(ctx), pool = SILBENWOERTER.filter(w => { const n = w.split("-").length; return n >= [2, 3, 3, 4][st] && n <= [3, 3, 4, 5][st]; });
    const zeile = i => { const w = zufallsElement(pool), sb = w.toLowerCase().split("-"); let m = mische(sb); for (let v = 0; v < 10 && m.join() === sb.join(); v++) m = mische(sb);
        return `<div class="fs-karte">${fx_ansage("Lehrkraft sagt", m.join(" – "))}${fx_linie(w.replace(/-/g, ""), 22)}</div>`; };
    return { titel: "Silben-Puzzle hören", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt die Silben eines Wortes durcheinander, zum Beispiel „te – ma – to“. Welches Wort ist es? Setze die Silben im Kopf richtig zusammen und schreibe es auf.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const GEHEIM = ["Hut", "Tor", "Rad", "Mut", "Dose", "Rose", "Nase", "Hose", "Sofa", "Limo", "Oma", "Opa", "Ofen", "Igel", "Esel", "Gabel", "Tomate", "Nudel", "Kamel", "Rabe", "Lupe", "Tal", "Mond", "Zelt", "Ball", "Kino", "Wolke", "Hafen", "Pilot", "Roller"];
function fz2R_geheimwort(ctx){
    const st = fs_st(ctx);
    const start = {}; bilder().map(nameVon).filter(w => !/^(Sch|Ch|St|Sp|Ph|Qu|Ei|Eu|Au|Äu|Y|C|J|V)/.test(w) && !FREMD2.test(w)).forEach(w => { const a = w[0].toLowerCase(); (start[a] = start[a] || []).push(w); });
    const moeglich = GEHEIM.filter(g => [...g.toLowerCase()].every(z => start[z]) && g.length <= [3, 4, 5, 6][st] && g.length >= (st >= 2 ? 4 : 3));
    const ziehen = fx_ziehen(moeglich.length ? moeglich : ["Hut"]);
    const zeile = i => { const g = ziehen(), woerter = [...g.toLowerCase()].map(z => zufallsElement(start[z] || ["?"]));
        return `<div class="fs-karte">${fx_ansage("Lehrkraft sagt", woerter.join(" – "))}<div style="flex:1; display:flex; align-items:center; gap:12px;">${fx_boxen([...g.toLowerCase()])}<span style="font-weight:700;">=</span>${fx_linie(g, 20)}</div></div>`; };
    return { titel: "Geheimwort aus Anlauten", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft sagt mehrere Wörter. Schreibe von jedem Wort nur den <b>ersten Laut</b> in ein Kästchen – in der gehörten Reihenfolge. Zusammen ergeben sie ein Geheimwort!")}
        <div class="fs-reihen fs-fuell"></div>` };
}
function fz2R_stelle(ctx){
    const st = fs_st(ctx), k = [4, 5, 6, 7][st], fragen = st >= 2 ? 2 : 1, ORD = ["erste", "zweite", "dritte", "vierte", "fünfte", "sechste", "siebte"];
    const zeile = i => { const w = mische(bilder()).slice(0, k).map(nameVon), pos = mische([...Array(k).keys()]).slice(0, fragen);
        return `<div class="fs-karte" style="align-items:stretch;">${fx_ansage("Lehrkraft liest vor", w.join(" – ") + "<br><i>dann die Frage stellen</i>")}<div style="flex:1; display:flex; flex-direction:column; gap:2px;">${pos.map(p => `<div style="display:flex; gap:8px; align-items:flex-end;"><span style="min-width:170px; font-size:15px;">Das ${ORD[p]} Wort war:</span>${fx_linie(w[p], 17)}</div>`).join("")}</div></div>`; };
    return { titel: "Das wievielte Wort?", zeile, html: `
        ${ws_aufgabe(1, "Die Lehrkraft liest Wörter vor. Merk dir die Reihenfolge! Danach fragt sie zum Beispiel: „Welches Wort war das dritte?“ Schreibe es auf. Tipp: Zähle beim Zuhören leise an den Fingern mit.")}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Körperschema ---------- */
const OBEN_UNTEN_GS = ["Haare", "Auge", "Nase", "Mund", "Hals", "Bauch", "Knie", "Fuß"];
const OBEN_UNTEN_GROSS = ["Haare", "Stirn", "Augenbraue", "Auge", "Nase", "Mund", "Kinn", "Hals", "Schlüsselbein", "Brust", "Bauchnabel", "Hüfte", "Oberschenkel", "Knie", "Schienbein", "Knöchel", "Ferse"];
function fz2K_ordnen(ctx){
    const st = fs_st(ctx), quelle = st >= 1 ? OBEN_UNTEN_GROSS : OBEN_UNTEN_GS, k = [4, 5, 6, 7][st];
    const zeile = i => { const idx = mische([...quelle.keys()]).slice(0, k).sort((a, b) => a - b), zeigen = mische(idx);
        return fx_karte(i, `<div style="flex:1; display:flex; flex-wrap:wrap; gap:8px 18px; justify-content:center;">${zeigen.map(j => `<span style="display:inline-flex; align-items:center; gap:6px;">${BOX(L(idx.indexOf(j) + 1, "font-size:15px;"), 30)}<span style="${schrift(19)}">${ws_esc(quelle[j])}</span></span>`).join("")}</div>`); };
    return { titel: "Von Kopf bis Fuß", zeile, html: `
        ${ws_aufgabe(1, "Stell dich gerade hin. Welcher Körperteil ist am weitesten <b>oben</b>? Nummeriere von oben (1) nach unten. Du darfst an dir nachfühlen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const WIEVIELE = [["Wie viele Finger hast du an einer Hand?", 5], ["Wie viele Zehen hast du insgesamt?", 10], ["Wie viele Ohren hast du?", 2], ["Wie viele Ellenbogen hast du?", 2], ["Wie viele Knie hast du?", 2],
    ["Wie viele Daumen hast du?", 2], ["Wie viele Nasenlöcher hast du?", 2], ["Wie viele Fingernägel hast du insgesamt?", 10], ["Wie viele Glieder hat dein Zeigefinger? (Fühl die Knicke!)", 3], ["Wie viele Glieder hat dein Daumen?", 2],
    ["Wie viele Augenbrauen hast du?", 2], ["Wie viele Finger hast du an beiden Händen zusammen?", 10], ["Wie viele Handgelenke hast du?", 2], ["Wie viele Fersen hast du?", 2], ["Wie viele Zehen hast du an einem Fuß?", 5],
    ["Wie viele Arme und Beine hast du zusammen?", 4], ["Wie viele Augen, Ohren und Nasen hast du zusammen?", 5], ["Wie viele Knöchel hast du an den Füßen? (innen und außen)", 4], ["Wie viele Finger und Zehen hast du zusammen?", 20], ["Wie viele Schultern hast du?", 2]];
function fz2K_wieviele(ctx){
    // ab Klasse 5 nur die kniffligen Fragen (Glieder, Knöchel, Summen) – nichts Kindliches
    const ziehen = fx_ziehen(fs_st(ctx) >= 1 ? WIEVIELE.filter(([f]) => /Glieder|Knöchel|zusammen|insgesamt|Fersen|Handgelenke/.test(f)) : WIEVIELE);
    const zeile = i => { const [f, a] = ziehen(); return fx_karte(i, `<span style="flex:1; font-size:18px;">${ws_esc(f)}</span>${BOX(L(a, "font-size:18px;"), 44)}`); };
    return { titel: "Wie viele hast du?", zeile, html: `
        ${ws_aufgabe(1, "Zähle an deinem eigenen Körper nach – nicht raten! Schreibe die Zahl ins Kästchen.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const KTEIL = [["Stirn", 0], ["Kinn", 0], ["Wange", 0], ["Ohr", 0], ["Augenbraue", 0], ["Lippe", 0], ["Bauch", 1], ["Rücken", 1], ["Brust", 1], ["Bauchnabel", 1], ["Hüfte", 1], ["Po", 1],
    ["Ellenbogen", 2], ["Handgelenk", 2], ["Daumen", 2], ["Oberarm", 2], ["Unterarm", 2], ["Handfläche", 2], ["Knie", 3], ["Ferse", 3], ["Wade", 3], ["Oberschenkel", 3], ["Knöchel", 3], ["Zeh", 3], ["Schienbein", 3], ["Fußsohle", 3]];
function fz2K_sortieren(ctx){
    const ziehen = fx_ziehen(KTEIL);
    const zeile = () => { const [w, z] = ziehen(); return `<tr><td style="${schrift(20)}">${ws_esc(w)}</td>${[0, 1, 2, 3].map(k => `<td>${kreuz(k === z)}</td>`).join("")}</tr>`; };
    return { titel: "Wo sitzt der Körperteil?", zeile, html: `
        ${ws_aufgabe(1, "Gehört der Körperteil zum Kopf, zum Rumpf, zum Arm oder zum Bein? Fühl an dir nach und kreuze an.")}
        <table class="fs-vergleich"><thead><tr><th>Körperteil</th><th>Kopf</th><th>Rumpf</th><th>Arm</th><th>Bein</th></tr></thead><tbody class="fs-fuell"></tbody></table>` };
}

/* ---------- Raumorientierung ---------- */
function fz2Ra_ankommen(ctx){
    const st = fs_st(ctx), N = 4, schritte = [1, 2, 3, 3][st], fragen = [2, 2, 2, 3][st];
    const R = [[1, 0, "nach rechts"], [-1, 0, "nach links"], [0, -1, "nach oben"], [0, 1, "nach unten"]];
    const zeile = i => {
        const b = mische(bilder()).slice(0, N * N);
        const aufg = [...Array(fragen)].map(() => {
            let x = zufallsZahl(0, 3), y = zufallsZahl(0, 3); const start = b[y * N + x], t = [];
            for (let s = 0; s < schritte; s++) for (let v = 0; v < 30; v++){ const [dx, dy, w] = zufallsElement(R), n = zufallsZahl(1, 2), nx = x + dx * n, ny = y + dy * n; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; x = nx; y = ny; t.push(`${n} ${w}`); break; }
            return { t: `Start: ${nameVon(start)}. Geh ${t.join(", dann ")}.`, a: nameVon(b[y * N + x]) };
        });
        const gitter = `<div style="display:grid; grid-template-columns:repeat(${N}, 40px); gap:3px; border:2px solid #b3c69a; border-radius:8px; padding:4px; flex:none;">${b.map(k => bildImg(k, 38)).join("")}</div>`;
        return `<div class="fs-karte" style="align-items:center;">${gitter}<div style="flex:1; display:flex; flex-direction:column; gap:6px;">${aufg.map(a => `<div><div style="font-size:15px;">${ws_esc(a.t)}</div><div style="display:flex; gap:8px; align-items:flex-end;"><span style="font-weight:700;">Ziel:</span>${fx_linie(a.a, 16)}</div></div>`).join("")}</div></div>`;
    };
    return { titel: "Wo kommst du an?", zeile, html: `
        ${ws_aufgabe(1, "Setze deinen Finger auf das Start-Bild und geh die Schritte im Gitter. Ein Schritt ist ein Bild weiter. Bei welchem Bild kommst du an? Schreibe es auf.")}
        <div class="fs-reihen fs-fuell"></div>` };
}
const HAND = (() => {
    const teile = `<rect x="17" y="42" width="42" height="48" rx="15"/><rect x="18" y="14" width="10" height="42" rx="5"/><rect x="29" y="7" width="10" height="46" rx="5"/><rect x="40" y="11" width="10" height="42" rx="5"/><rect x="51" y="23" width="9" height="32" rx="4.5"/><rect x="6" y="44" width="11" height="32" rx="5.5" transform="rotate(-32 12 76)"/>`;
    const naegel = [[23, 20], [34, 13], [45, 17], [55.5, 29]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="4" fill="#fff" stroke="#b98" stroke-width="1.4"/>`).join("") + `<ellipse cx="11.5" cy="50" rx="3" ry="4" fill="#fff" stroke="#b98" stroke-width="1.4" transform="rotate(-32 12 76)"/>`;
    return `<g stroke="#2d3530" stroke-width="5" stroke-linejoin="round">${teile}</g><g fill="#F6E3D3">${teile}</g>${naegel}`;
})();
function fz2Ra_hand(ctx){
    const st = fs_st(ctx), n = [4, 5, 6, 6][st], DREH = st === 0 ? [0] : st === 1 ? [0, 90, 270] : [0, 90, 180, 270];
    const zeile = i => {
        const haende = [...Array(n)].map(() => ({ rechts: Math.random() < .5, dreh: zufallsElement(DREH) }));
        return fx_karte(i, `<div style="flex:1; display:flex; gap:12px; justify-content:space-around;">${haende.map(h => `<span style="display:inline-flex; flex-direction:column; align-items:center; gap:4px;"><svg width="66" height="80" viewBox="0 0 72 100" style="transform:rotate(${h.dreh}deg)${h.rechts ? "" : " scaleX(-1)"};">${HAND}</svg><span style="font-size:13px;">L ${kreuz(!h.rechts)} R ${kreuz(h.rechts)}</span></span>`).join("")}</div>`);
    };
    return { titel: "Linke oder rechte Hand?", zeile, html: `
        ${ws_aufgabe(1, `Du siehst Hände von oben, also den Handrücken mit den Fingernägeln. Ist es eine linke (L) oder eine rechte (R) Hand? Leg deine Hände zum Vergleich auf den Tisch${st >= 1 ? " – manche Hände sind gedreht" : ""}.`)}
        <div class="fs-reihen fs-fuell"></div>` };
}
const SPIEGELW = ["Hund", "Sonne", "Blume", "Fenster", "Garten", "Tasche", "Brot", "Lampe", "Kerze", "Wolke", "Regen", "Schule", "Pferd", "Mantel", "Zebra", "Tafel", "Ampel", "Insel", "Kiste", "Nebel"];
const SPIEGELW_GROSS = ["Bahnhof", "Fahrrad", "Bleistift", "Turnhalle", "Kühlschrank", "Wochenende", "Schlüssel", "Geburtstag", "Taschenlampe", "Mittagspause", "Gewitter", "Rucksack", "Pausenhof"];
function fz2Ra_spiegelschrift(ctx){
    const st = fs_st(ctx), pool = st >= 2 ? SPIEGELW.concat(SPIEGELW_GROSS) : SPIEGELW, ziehen = fx_ziehen(pool);
    const zeile = i => { const w = ziehen(), kopf = st >= 3 && Math.random() < .4;
        return fx_karte(i, `<span style="${schrift(28, `display:inline-block; min-width:220px; transform:${kopf ? "scaleY(-1)" : "scaleX(-1)"};`)}">${ws_esc(w)}</span>${fx_linie(w, 22)}`); };
    return { titel: "Spiegelschrift lesen", zeile, html: `
        ${ws_aufgabe(1, `Diese Wörter stehen in Spiegelschrift${st >= 3 ? " – manche stehen sogar auf dem Kopf" : ""}. Entschlüssle sie Buchstabe für Buchstabe und schreibe sie richtig auf die Linie. Ein kleiner Spiegel hilft beim Nachprüfen.`)}
        <div class="fs-reihen fs-fuell"></div>` };
}

/* ---------- Anmelden: wird im Hauptskript an FS_SERIEN angehängt ---------- */
window.FX_MEHR = {
    optdiff: [["Fantasiewörter", "Fantasiewörter vergleichen", fyO_fantasie], ["Gleiche Form", "Die gleiche Form finden", fyO_gleicheForm], ["Ziffern-Suchbild", "Ziffern-Suchbild", fyO_zahlenSuch], ["Kennzeichen", "Autokennzeichen vergleichen", fyO_kennzeichen], ["Schatten", "Welcher Schatten passt?", fz2O_schatten], ["Gleiches Wort", "Das gleiche Wort finden", fz2O_wortGleich]],
    optged: [["Bilder merken", "Bilder merken", fyG_bilder], ["Farbenfolge", "Farbenfolge merken", fyG_farben], ["Pfeile merken", "Pfeile merken", fyG_pfeile], ["Kennzeichen merken", "Kennzeichen merken", fyG_kennzeichen], ["Punkte-Raster", "Punkte-Raster merken", fz2G_raster], ["Wortbild", "Wortbild merken", fz2G_wortbild]],
    optser: [["Zahlen-Lücken", "Zahlenreihen mit Lücken", fyS_zahlenLuecken], ["Tage & Monate", "Tage und Monate ordnen", fyS_kalender], ["Nachbarn", "Nachbarn finden", fyS_nachbarn], ["Abschreiben", "Zeichen genau abschreiben", fyS_abschreiben], ["Perlenkette", "Perlenkette fortsetzen", fz2S_perlen], ["Ordnen", "Ordnen: vom Kleinsten zum Größten", fz2S_ordnen]],
    akdiff: [["Echt/erfunden", "Echtes Wort oder erfunden?", fyA_echt], ["Weich/hart", "Weich oder hart? (d/t · b/p · g/k)", fyA_hartWeich], ["Länger?", "Welches Wort ist länger?", fyA_laenger], ["Starke Silbe", "Welche Silbe klingt stark?", fyA_betont], ["Selbstlaut", "Welchen Selbstlaut hörst du?", fz2A_vokal], ["Silbe drin?", "Steckt die Silbe drin?", fz2A_silbeDrin]],
    akged: [["Wortpaare", "Wortpaare merken", fyH_paare], ["Telefonnummern", "Telefonnummern merken", fyH_telefon], ["Hören & malen", "Hören und malen", fyH_anweisung], ["Geschichte", "Geschichte merken", fz2H_geschichte], ["Nur die …", "Nur die … merken (Gruppe)", fz2H_kategorie], ["Zahlen ordnen", "Zahlen hören und ordnen", fz2H_sortiert]],
    akser: [["Silbenketten", "Silbenketten", fyR_silbenkette], ["Bilder-Reihenfolge", "In welcher Reihenfolge?", fyR_bildfolge], ["Lautsynthese", "Laute zum Wort verbinden", fyR_lautsynthese], ["Silben rückwärts", "Silben rückwärts", fz2R_silbenRueck], ["Silben-Puzzle", "Silben-Puzzle hören", fz2R_silbenPuzzle], ["Geheimwort", "Geheimwort aus Anlauten", fz2R_geheimwort], ["Das wievielte?", "Das wievielte Wort?", fz2R_stelle]],
    koerper: [["Körper-Rätsel", "Körper-Rätsel", fyK_raetsel], ["Kleidung", "Was trägt man wo?", fyK_kleidung], ["Figur ergänzen", "Was fehlt der Figur?", fyK_figur], ["Kopf bis Fuß", "Von Kopf bis Fuß", fz2K_ordnen], ["Wie viele?", "Wie viele hast du?", fz2K_wieviele], ["Kopf/Rumpf/Arm/Bein", "Wo sitzt der Körperteil?", fz2K_sortieren]],
    raum: [["Gitter-Diktat", "Gitter-Diktat", fyRa_gitterdiktat], ["b/d/p/q-Lage", "Wohin zeigt der Bauch?", fyRa_lage], ["Lagewörter", "Stimmt das? Lagewörter", fyRa_lagesaetze], ["Wo kommst du an?", "Wo kommst du an?", fz2Ra_ankommen], ["Linke/rechte Hand", "Linke oder rechte Hand?", fz2Ra_hand], ["Spiegelschrift", "Spiegelschrift lesen", fz2Ra_spiegelschrift]],
};
})();
