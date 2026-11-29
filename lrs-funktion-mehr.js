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

/* ---------- Anmelden: wird im Hauptskript an FS_SERIEN angehängt ---------- */
window.FX_MEHR = {
    optdiff: [["Fantasiewörter", "Fantasiewörter vergleichen", fyO_fantasie], ["Gleiche Form", "Die gleiche Form finden", fyO_gleicheForm], ["Ziffern-Suchbild", "Ziffern-Suchbild", fyO_zahlenSuch], ["Kennzeichen", "Autokennzeichen vergleichen", fyO_kennzeichen]],
    optged: [["Bilder merken", "Bilder merken", fyG_bilder], ["Farbenfolge", "Farbenfolge merken", fyG_farben], ["Pfeile merken", "Pfeile merken", fyG_pfeile], ["Kennzeichen merken", "Kennzeichen merken", fyG_kennzeichen]],
    optser: [["Zahlen-Lücken", "Zahlenreihen mit Lücken", fyS_zahlenLuecken], ["Tage & Monate", "Tage und Monate ordnen", fyS_kalender], ["Nachbarn", "Nachbarn finden", fyS_nachbarn], ["Abschreiben", "Zeichen genau abschreiben", fyS_abschreiben]],
    akdiff: [["Echt/erfunden", "Echtes Wort oder erfunden?", fyA_echt], ["Weich/hart", "Weich oder hart? (d/t · b/p · g/k)", fyA_hartWeich], ["Länger?", "Welches Wort ist länger?", fyA_laenger], ["Starke Silbe", "Welche Silbe klingt stark?", fyA_betont]],
    akged: [["Wortpaare", "Wortpaare merken", fyH_paare], ["Telefonnummern", "Telefonnummern merken", fyH_telefon], ["Hören & malen", "Hören und malen", fyH_anweisung]],
    akser: [["Silbenketten", "Silbenketten", fyR_silbenkette], ["Bilder-Reihenfolge", "In welcher Reihenfolge?", fyR_bildfolge], ["Lautsynthese", "Laute zum Wort verbinden", fyR_lautsynthese]],
    koerper: [["Körper-Rätsel", "Körper-Rätsel", fyK_raetsel], ["Kleidung", "Was trägt man wo?", fyK_kleidung], ["Figur ergänzen", "Was fehlt der Figur?", fyK_figur]],
    raum: [["Gitter-Diktat", "Gitter-Diktat", fyRa_gitterdiktat], ["b/d/p/q-Lage", "Wohin zeigt der Bauch?", fyRa_lage], ["Lagewörter", "Stimmt das? Lagewörter", fyRa_lagesaetze]],
};
})();
