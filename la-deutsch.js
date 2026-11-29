/* ============================================================
   Leuchtturm – Lernangebot Deutsch: Themen für die Übungsstunde
   Je Klasse (1–4) Themen mit
   · erklaer: Schritte für „Ella erklärt“ (einzeln aufdecken)
   · merke:   Merksatz
   · aufgabe(stufe): erzeugt eine Aufgabe, stufe 1 = leicht, 2 = mittel, 3 = knifflig
   Aufgabe: { f: Frage, bild?, hoer?: vorlesen, opts: [..], r: richtige(r) Index/Indizes,
              erkl?: Erklärung nach dem Lösen, tippen?: true = Wörter im Satz antippen }
   Antworten sind so gebaut, dass sie sich nicht verraten (z. B. alles klein
   geschrieben, wenn nach dem Nomen gefragt wird).
   ============================================================ */
(function(){
const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const misch = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const eins = a => a[Math.floor(Math.random() * a.length)];
// Antwortmöglichkeiten mischen, richtige merken
function wahl(f, richtig, falsch, extra){
    const opts = misch([richtig, ...falsch.filter(x => x !== richtig)]);
    return Object.assign({ f, opts, r: opts.indexOf(richtig) }, extra || {});
}
const BILD = { Affe: "🐒", Ball: "⚽", Banane: "🍌", Ente: "🦆", Fisch: "🐟", Hund: "🐶", Igel: "🦔", Katze: "🐱", Löwe: "🦁", Maus: "🐭", Nase: "👃",
    Pilz: "🍄", Rose: "🌹", Sonne: "☀️", Tomate: "🍅", Uhr: "⌚", Wal: "🐳", Zebra: "🦓", Mond: "🌙", Tasse: "☕", Buch: "📖", Kuh: "🐮", Rakete: "🚀",
    Hase: "🐰", Dino: "🦕", Pferd: "🐴", Apfel: "🍎", Haus: "🏠", Hose: "👖", Mund: "👄", Hand: "✋", Eis: "🍦", Ei: "🥚", Bus: "🚌", Kuchen: "🍰",
    Mais: "🌽", Elefant: "🐘", Schmetterling: "🦋", Marienkäfer: "🐞", Krokodil: "🐊", Ananas: "🍍", Kaninchen: "🐇", Schildkröte: "🐢", Erdbeere: "🍓", Giraffe: "🦒",
    Hubschrauber: "🚁", Regenschirm: "☂️", Schneemann: "⛄", Auto: "🚗", Zitrone: "🍋", Kartoffel: "🥔", Käse: "🧀", Stern: "⭐", Baum: "🌳", Herz: "❤️", Kerze: "🕯️",
    Brot: "🍞", Glocke: "🔔", Hut: "👒", Schuh: "👟", Socke: "🧦", Fuß: "🦶", Ohr: "👂", Schaf: "🐑", Frosch: "🐸", Biene: "🐝", Schnecke: "🐌",
    Zug: "🚂", Tanne: "🌲", Schiff: "🚢", Bett: "🛏️", Brille: "👓", Suppe: "🥣", Löffel: "🥄", Koffer: "🧳" };
Object.assign(BILD, { Ampel: "🚦", Ameise: "🐜", Insel: "🏝️", Oma: "👵", Sofa: "🛋️", Säge: "🪚", Leiter: "🪜", Wolke: "☁️", Ufo: "🛸", Pinguin: "🐧", Tiger: "🐯",
    Gurke: "🥒", Dose: "🥫", Vase: "🏺", Stein: "🪨", Schwein: "🐷", Bein: "🦵", Tatze: "🐾", Zelt: "⛺", Geld: "💶", Welt: "🌍", Spiegel: "🪞", Schal: "🧣",
    Zahn: "🦷", Hahn: "🐓", Kreis: "⭕", Grille: "🦗", Kanne: "🫖" });
const bild = w => BILD[w] || "";

/* ====================== KLASSE 1 ====================== */
// Stufe 1: gut hörbare, dehnbare Anlaute (Selbstlaute, M, S, L, R, N, F, W) – Stufe 2: leicht verwechselbare (B/P, D/T, G/K, H, Z)
const ANLAUT1 = ["Affe", "Ampel", "Ameise", "Ente", "Igel", "Insel", "Oma", "Ohr", "Maus", "Mond", "Mais", "Sonne", "Sofa", "Säge", "Löwe", "Leiter", "Rose", "Rakete", "Nase", "Fisch", "Fuß", "Wal", "Wolke", "Ufo"];
const ANLAUT2 = ["Ball", "Banane", "Buch", "Baum", "Pilz", "Pferd", "Pinguin", "Dino", "Tomate", "Tasse", "Tiger", "Giraffe", "Glocke", "Gurke", "Katze", "Kuh", "Kerze", "Kuchen", "Hund", "Hase", "Haus", "Zebra", "Zug", "Zitrone", "Herz"];
const ANLAUT = ANLAUT1.concat(ANLAUT2);
const AEHNLICH = { M: ["N", "W"], N: ["M", "L"], B: ["P", "D"], P: ["B", "T"], D: ["T", "B"], T: ["D", "K"], G: ["K", "D"], K: ["G", "T"], F: ["W", "V"], W: ["F", "V"], L: ["N", "R"], R: ["L", "N"], S: ["Z", "F"], Z: ["S", "T"], H: ["K", "F"], A: ["E", "O"], E: ["I", "A"], I: ["E", "U"], O: ["A", "U"], U: ["O", "I"] };
const anlaut = w => w[0].toUpperCase();
const SILBEN = [["Ball"], ["Hund"], ["Maus"], ["Fisch"], ["Kuh"], ["Brot"], ["Stern"], ["Herz"], ["Baum"], ["Schuh"],
    ["Son", "ne"], ["Na", "se"], ["Kat", "ze"], ["Wol", "ke"], ["Ha", "se"], ["Tas", "se"], ["I", "gel"], ["Ap", "fel"], ["Au", "to"], ["Ker", "ze"], ["Schnee", "mann"], ["Bie", "ne"],
    ["Ba", "na", "ne"], ["To", "ma", "te"], ["Ra", "ke", "te"], ["E", "le", "fant"], ["Schmet", "ter", "ling"], ["Kro", "ko", "dil"], ["A", "na", "nas"], ["Ka", "nin", "chen"], ["Schild", "krö", "te"],
    ["Erd", "bee", "re"], ["Gi", "raf", "fe"], ["Hub", "schrau", "ber"], ["Re", "gen", "schirm"], ["Zi", "tro", "ne"], ["Kar", "tof", "fel"], ["Ma", "ri", "en", "kä", "fer"]];
// nur Wörter mit eindeutigem Bild – die Kinder hören die Wörter (🔊), lesen müssen sie nicht
const REIME = [["Haus", "Maus"], ["Hose", "Rose", "Dose"], ["Nase", "Hase", "Vase"], ["Socke", "Glocke"], ["Hund", "Mund"], ["Bein", "Stein", "Schwein"], ["Kuh", "Schuh"],
    ["Katze", "Tatze"], ["Zelt", "Geld", "Welt"], ["Igel", "Spiegel"], ["Wal", "Schal"], ["Zahn", "Hahn"], ["Eis", "Mais", "Kreis"], ["Brille", "Grille"], ["Tanne", "Kanne"]];
const LESEN = [["Hase", "Nase", "Hose", "Rose"], ["Maus", "Haus", "Mais"], ["Hund", "Mund", "Mond"], ["Ei", "Eis", "Uhr"], ["Ball", "Bus", "Buch"], ["Kuh", "Schuh", "Uhr"], ["Hand", "Hut", "Herz"], ["Fisch", "Frosch", "Fuß"], ["Käse", "Kuchen", "Kerze"], ["Tanne", "Tasse", "Tomate"]];

const K1 = [
{ id: "d1-anlaut", klasse: "1", titel: "Anlaute hören", ziel: "Den ersten Laut eines Wortes hören und dem Buchstaben zuordnen",
  merke: "Ich spreche das Wort langsam und höre genau auf den ersten Laut.",
  erklaer: ["Sprich das Wort ganz langsam: **Mmmmaus**.", "Hörst du den ersten Laut? **Mmm**!", "Der Laut **M** gehört zum Buchstaben **M m**.", "Also: **Maus** fängt mit **M** an."],
  aufgabe(st){
    if (st === 3) {   // Welches Bild fängt mit … an? Nur Bilder, Wörter hört man über 🔊
        const w = eins(ANLAUT), L = anlaut(w), aehnl = (AEHNLICH[L] || []);
        const nah = misch(ANLAUT.filter(x => aehnl.includes(anlaut(x)))), fern = misch(ANLAUT.filter(x => anlaut(x) !== L && !aehnl.includes(anlaut(x))));
        const falsch = nah.slice(0, 1).concat(fern).filter((x, i, a) => a.findIndex(y => anlaut(y) === anlaut(x)) === i).slice(0, 2);
        const o = wahl(`Welches Bild fängt mit **${L} ${L.toLowerCase()}** an?`, w, falsch, { wort: w, hoer: `Welches Wort fängt mit ${L} an?`, erkl: `**${w}** fängt mit **${L}** an.` });
        o.bilder = o.opts.map(bild); o.nurBild = true; o.optsVorlesen = true; o.hoer += " " + o.opts.join(", "); return o;
    }
    const w = eins(st === 1 ? ANLAUT1 : ANLAUT2), L = anlaut(w);
    const pool = st === 2 ? (AEHNLICH[L] || []).concat(misch(Object.keys(AEHNLICH))).filter(x => x !== L) : misch(Object.keys(AEHNLICH).filter(x => x !== L && !(AEHNLICH[L] || []).includes(x)));
    const falsch = [...new Set(pool)].slice(0, 2);
    // Das Wort steht NICHT da – sonst sieht man den Anfangsbuchstaben. Bild ansehen, Wort hören (🔊).
    const o = wahl("Womit fängt das Wort an? Schau das Bild an und hör genau hin.", L, falsch, { wort: w, bild: bild(w), hoer: `Womit fängt ${w} an?`, erkl: `**${w[0]}**${w.slice(1)} – der erste Laut ist **${L}**.` });
    o.opts = o.opts.map(x => x + " " + x.toLowerCase()); return o;
  } },
{ id: "d1-silben", klasse: "1", titel: "Silben klatschen", ziel: "Wörter in Silben sprechen, klatschen und die Silben zählen",
  merke: "Ich spreche das Wort und schwinge mit: Jeder Schwung ist eine Silbe.",
  erklaer: ["Sprich das Wort und klatsche dazu: **Ba – na – ne**.", "Bei jedem Klatscher macht dein Mund auf: Das ist eine **Silbe**.", "**Ba – na – ne** hat **3** Silben.", "**Ball** hat nur **1** Silbe – ein Klatscher."],
  aufgabe(st){
    const pool = SILBEN.filter(s => st === 1 ? s.length <= 2 : st === 2 ? s.length >= 2 && s.length <= 3 : s.length >= 3);
    const s = eins(pool), w = s.join(""), n = s.length;
    const opts = st === 3 ? [3, 4, 5] : [1, 2, 3];
    return { wort: w, f: `Wie viele Silben hat **${w}**?`, bild: bild(w), hoer: `Wie viele Silben hat ${w}?`, opts: opts.map(String), r: opts.indexOf(n), erkl: `**${s.join(" – ")}** → ${n} ${n === 1 ? "Silbe" : "Silben"}` };
  } },
{ id: "d1-reime", klasse: "1", titel: "Reime finden", ziel: "Hören, ob sich zwei Wörter reimen",
  merke: "Wörter reimen sich, wenn sie hinten gleich klingen: Haus – Maus.",
  erklaer: ["Hör genau auf das **Ende** der Wörter.", "H**aus** – M**aus**: Das Ende klingt gleich. Das ist ein **Reim**!", "H**aus** – H**und**: Der Anfang ist gleich, aber das Ende nicht. **Kein Reim.**", "Für Reime zählt nur das Ende."],
  aufgabe(st){
    const g = eins(REIME), [a, b] = misch(g);
    const andere = REIME.filter(x => x !== g).flat();
    if (st === 3) {   // Welches reimt sich nicht?
        const gross = REIME.filter(x => x.length >= 3), g3 = eins(gross), drei = misch(g3).slice(0, 2);
        const andere3 = REIME.filter(x => x !== g3).flat(), gleich = andere3.filter(x => x[0] === drei[0][0]);
        const fremd = eins(gleich.length ? gleich : andere3);
        const o = wahl("Welches Wort reimt sich **nicht**?", fremd, drei, { wort: fremd + drei.join(), hoer: "Welches Wort reimt sich nicht? " , erkl: `**${drei.join(" – ")}** reimen sich. **${fremd}** passt nicht.` });
        o.hoer += o.opts.join(", "); o.bilder = o.opts.map(bild); o.nurBild = true; o.optsVorlesen = true; return o;
    }
    // Stufe 2: falsche Antworten fangen gleich an wie das Wort (nicht vom Anfang ablenken lassen!)
    const gleicherAnfang = andere.filter(x => x[0] === a[0] && x !== a);
    const falsch = misch(st === 2 && gleicherAnfang.length ? gleicherAnfang.concat(andere) : andere).filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 2);
    const o = wahl(`Was reimt sich auf **${a}**?`, b, falsch, { wort: a, bild: bild(a), hoer: `Was reimt sich auf ${a}?`, erkl: `**${a} – ${b}**: Das Ende klingt gleich.` });
    o.hoer += " " + o.opts.join(", "); o.bilder = o.opts.map(bild); o.nurBild = true; o.optsVorlesen = true; return o;
  } },
{ id: "d1-lesen", klasse: "1", titel: "Wörter lesen", ziel: "Kurze Wörter lesen und dem passenden Bild zuordnen",
  merke: "Ich lese Buchstabe für Buchstabe und schleife sie zusammen.",
  erklaer: ["Lies jeden Buchstaben: **M – a – u – s**.", "Jetzt **zusammenschleifen**: Mmmaaauuus …", "Schneller: **Maus**!", "Achtung: **Maus** und **Haus** sehen fast gleich aus – schau auf den **ersten** Buchstaben."],
  aufgabe(st){
    if (st === 1) {
        const w = eins(["Ball", "Mond", "Eis", "Hut", "Uhr", "Bus", "Hund", "Fisch", "Kuh", "Ei", "Buch", "Herz"]);
        const falsch = misch(["Sonne", "Apfel", "Auto", "Banane", "Stern", "Baum", "Katze", "Igel"]).slice(0, 2);
        const o = wahl(`Lies: **${w}**`, w, falsch, { leseWort: true, erkl: `Das Wort heißt **${w}**.` }); o.bilder = o.opts.map(bild); o.nurBild = true; return o;
    }
    const g = eins(LESEN), w = eins(g), falsch = misch(g.filter(x => x !== w)).slice(0, 2);
    if (st === 3) {
        const satz = { Hase: "Der Hase hoppelt.", Nase: "Ich putze mir die Nase.", Hose: "Die Hose ist blau.", Rose: "Die Rose ist rot.", Maus: "Die Maus frisst Käse.", Haus: "Das Haus hat ein Dach.",
            Mais: "Der Mais ist gelb.", Hund: "Der Hund bellt.", Mund: "Ich öffne den Mund.", Mond: "Der Mond scheint.", Ei: "Das Ei ist im Nest.", Eis: "Das Eis ist kalt.", Uhr: "Die Uhr tickt.",
            Ball: "Der Ball rollt.", Bus: "Der Bus hält an.", Buch: "Ich lese ein Buch.", Kuh: "Die Kuh gibt Milch.", Schuh: "Der Schuh ist zu klein.", Hand: "Ich hebe die Hand.", Hut: "Opa trägt einen Hut.",
            Herz: "Ich male ein Herz.", Fisch: "Der Fisch schwimmt.", Frosch: "Der Frosch quakt.", Fuß: "Mein Fuß tut weh.", Käse: "Der Käse hat Löcher.", Kuchen: "Der Kuchen schmeckt.",
            Tasse: "Die Tasse ist heiß.", Tomate: "Die Tomate ist rot.", Kerze: "Die Kerze brennt." }[w];
        const o = wahl(`Lies den Satz: **${satz}**`, w, falsch, { leseWort: true, erkl: `Im Satz steht **${w}**.` }); o.bilder = o.opts.map(bild); o.nurBild = true; return o;
    }
    const o = wahl(`Lies: **${w}**`, w, falsch, { leseWort: true, erkl: `Das Wort heißt **${w}** – schau auf jeden Buchstaben.` }); o.bilder = o.opts.map(bild); o.nurBild = true; return o;
  } }
];

/* ====================== KLASSE 2 ====================== */
const TRENN = [["Ta", "sche"], ["Fens", "ter"], ["Blu", "me"], ["Kat", "ze"], ["Lö", "we"], ["Ga", "bel"], ["Son", "ne"], ["Ha", "se"], ["Kis", "te"], ["Tel", "ler"], ["Mut", "ter"], ["Gar", "ten"],
    ["Ba", "na", "ne"], ["To", "ma", "te"], ["Ka", "rot", "te"], ["Kro", "ko", "dil"], ["Pa", "pier", "korb"], ["Scho", "ko", "la", "de"], ["Ap", "fel", "baum"], ["Fuß", "ball"],
    ["Zu", "cker"], ["Ku", "chen"], ["Wa", "sche"], ["Ja", "cke"], ["Kas", "ten"], ["Hüt", "te"], ["Tre", "ppe"].slice(0, 0), ["Lö", "ffel"].slice(0, 0)].filter(x => x.length);
const NOMEN2 = ["hund", "tisch", "blume", "auto", "schule", "brot", "fenster", "katze", "garten", "mädchen", "lehrerin", "buch", "ball", "stift", "baum", "freund"];
const VERB2 = ["laufen", "malen", "lesen", "springt", "schreibt", "lacht", "spielen", "singt", "rennt", "essen", "trinkt", "baut"];
const ADJ2 = ["schnell", "rot", "warm", "leise", "müde", "lustig", "kalt", "klein", "laut", "nett", "bunt", "weich"];
// Sätze ganz klein geschrieben, genau ein Nomen (nicht am Satzanfang)
const SAETZE_NOMEN = [["die katze schläft lange.", 1], ["der ball rollt weg.", 1], ["morgen kommt oma.", 2], ["wir malen ein bild.", 3], ["dort steht ein baum.", 3], ["ich trinke milch.", 2],
    ["leise schleicht der fuchs.", 3], ["schnell fährt der bus.", 3], ["gestern las ich ein buch.", 4], ["heute scheint die sonne.", 3], ["laut bellt der hund.", 3], ["wir spielen mit dem ball.", 4]];
const ARTIKEL = { Baum: "der", Haus: "das", Maus: "die", Hand: "die", Ball: "der", Kind: "das", Hund: "der", Buch: "das", Apfel: "der", Blume: "die", Katze: "die", Auto: "das", Stuhl: "der", Vogel: "der", Fuß: "der", Glas: "das", Kuh: "die", Zahn: "der", Brot: "das", Nuss: "die" };
const PLURAL = [["Baum", "Bäume", ["Baume", "Bäumer"]], ["Haus", "Häuser", ["Hause", "Häuse"]], ["Maus", "Mäuse", ["Mauser", "Mausen"]], ["Hand", "Hände", ["Handen", "Händer"]], ["Ball", "Bälle", ["Balls", "Ballen"]],
    ["Kind", "Kinder", ["Kinde", "Kindern"]], ["Hund", "Hunde", ["Hunder", "Hünde"]], ["Buch", "Bücher", ["Buche", "Büche"]], ["Apfel", "Äpfel", ["Apfeln", "Apfels"]], ["Blume", "Blumen", ["Blumer", "Blümen"]],
    ["Katze", "Katzen", ["Katzer", "Kätze"]], ["Auto", "Autos", ["Auten", "Autoe"]], ["Stuhl", "Stühle", ["Stuhle", "Stühlen"]], ["Vogel", "Vögel", ["Vogeln", "Vögels"]], ["Fuß", "Füße", ["Fuße", "Füßer"]],
    ["Glas", "Gläser", ["Glase", "Gläse"]], ["Kuh", "Kühe", ["Kuhen", "Kuhs"]], ["Nuss", "Nüsse", ["Nusse", "Nüssen"]], ["Zahn", "Zähne", ["Zahne", "Zähnen"]], ["Brot", "Brote", ["Bröte", "Broten"]]];
const ZEICHEN = { punkt: ["Der Hund schläft im Korb", "Mia malt ein Bild", "Heute regnet es", "Wir gehen in den Park", "Opa liest die Zeitung", "Die Katze trinkt Milch", "Ich habe einen Bruder", "Der Bus kommt um acht Uhr"],
    wfrage: ["Wo ist mein Schuh", "Wann kommt der Bus", "Wer hat das gemalt", "Warum weinst du", "Wie spät ist es", "Was gibt es zum Essen", "Wohin fährst du", "Wie heißt dein Hund"],
    ausruf: ["Pass auf", "Komm sofort her", "Hilfe", "Vorsicht, heiß", "Hör auf damit", "Halt, stopp", "Lauf schnell weg"],
    frage: ["Kommst du mit", "Hast du Hunger", "Ist das dein Ball", "Magst du Eis", "Darf ich mitspielen", "Kannst du schwimmen", "Bist du müde"] };

const K2 = [
{ id: "d2-trennen", klasse: "2", titel: "Silben trennen", ziel: "Wörter richtig nach Silben trennen",
  merke: "Ich trenne so, wie ich beim langsamen Sprechen schwinge. ck, ch und sch bleiben zusammen.",
  erklaer: ["Sprich langsam und schwinge mit: **Fens – ter**.", "Dort, wo du schwingst, kommt der **Trennstrich** hin.", "Vorsicht bei **ck**, **ch** und **sch**: Sie bleiben zusammen – **Zu-cker**, **Ku-chen**, **Ta-sche**.", "Ein einzelner Buchstabe allein wird am Zeilenende nicht abgetrennt."],
  aufgabe(st){
    const pool = TRENN.filter(t => st === 1 ? t.length === 2 && !/ck|ch|sch/.test(t.join("")) : st === 2 ? t.length >= 3 : /ck|ch|sch|st/.test(t.join("")) || t.length >= 3);
    const t = eins(pool), w = t.join(""), richtig = t.join("-");
    const falsch = new Set();
    let versuch = 0;
    while (falsch.size < 2 && versuch++ < 40) {
        const g = []; let pos = 0; t.slice(0, -1).forEach(s => { pos += s.length; g.push(pos); });
        const k = z(0, g.length - 1), neu = g.slice(); neu[k] += Math.random() < .5 ? -1 : 1;
        if (neu[k] <= 0 || neu[k] >= w.length || (k > 0 && neu[k] <= neu[k - 1]) || (k < neu.length - 1 && neu[k] >= neu[k + 1])) continue;
        let s = "", last = 0; neu.forEach(p => { s += w.slice(last, p) + "-"; last = p; }); s += w.slice(last);
        if (s !== richtig) falsch.add(s);
    }
    return wahl(`Wie trennt man **${w}**?`, richtig, [...falsch], { hoer: `Wie trennt man ${w}?`, erkl: `Sprich mit: **${t.join(" – ")}**` });
  } },
{ id: "d2-nomen", klasse: "2", titel: "Nomen erkennen", ziel: "Nomen (Namenwörter) erkennen und wissen: Nomen schreibt man groß",
  merke: "Nomen sind Menschen, Tiere, Pflanzen und Dinge. Vor ein Nomen passt der, die oder das. Nomen schreibe ich groß.",
  erklaer: ["**Nomen** sind Namen für Menschen, Tiere, Pflanzen und Dinge.", "Der Trick: Passt **der, die** oder **das** davor? → **der** Hund ✔ · **der** laufen ✘", "Nomen schreibt man immer **groß**.", "Hier ist alles klein geschrieben – du musst selbst prüfen!"],
  aufgabe(st){
    if (st === 1) {
        const n = eins(NOMEN2), v = eins(VERB2), a = eins(ADJ2);
        return wahl("Welches Wort ist ein **Nomen**?", n, [v, a], { erkl: `der/die/das **${n}** passt – also ein Nomen: **${n[0].toUpperCase() + n.slice(1)}**.` });
    }
    if (st === 2) {
        const n = eins(NOMEN2), falsch = misch(VERB2.concat(ADJ2)).slice(0, 3);
        return wahl("Welches Wort schreibt man **groß**?", n, falsch, { erkl: `**${n[0].toUpperCase() + n.slice(1)}** ist ein Nomen – Nomen schreibt man groß.` });
    }
    const [satz, idx] = eins(SAETZE_NOMEN), s = satz.split(" ");
    return { f: "Tippe das **Nomen** an – das Wort, das man groß schreiben muss (außer dem Satzanfang).", opts: s, r: idx, tippen: true, erkl: `**${s[idx].replace(".", "")}** ist das Nomen → groß.` };
  } },
{ id: "d2-mehrzahl", klasse: "2", titel: "Einzahl und Mehrzahl", ziel: "Zu Nomen die Mehrzahl bilden – auch mit ä, ö, ü",
  merke: "Einzahl: ein Baum. Mehrzahl: viele Bäume. Manchmal wird aus a ein ä, aus o ein ö, aus u ein ü.",
  erklaer: ["**Einzahl**: ein Ding – **ein Hund**.", "**Mehrzahl**: viele Dinge – **viele Hunde**.", "Manchmal verändert sich ein Buchstabe: **Baum → Bäume**, **Buch → Bücher**.", "Sprich es laut: Klingt es richtig?"],
  aufgabe(st){
    const [e, m, falsch] = eins(PLURAL.filter(p => st === 1 ? !/[äöü]/.test(p[1]) : st === 2 ? /[äöü]/.test(p[1]) : true));
    return wahl(`**${ARTIKEL[e]} ${e}** – viele …?`, m, falsch, { erkl: `${ARTIKEL[e]} ${e} – die **${m}**` });
  } },
{ id: "d2-zeichen", klasse: "2", titel: "Satzzeichen", ziel: "Am Satzende den Punkt, das Fragezeichen oder das Ausrufezeichen setzen",
  merke: "Aussage: Punkt. Frage: Fragezeichen. Ausruf oder Befehl: Ausrufezeichen.",
  erklaer: ["Ein **Aussagesatz** erzählt etwas → **Punkt .**", "Ein **Fragesatz** will etwas wissen → **Fragezeichen ?**", "Ein **Ausruf** oder Befehl ist laut oder dringend → **Ausrufezeichen !**", "Lies den Satz laut – deine Stimme verrät dir das Zeichen."],
  aufgabe(st){
    const arten = st === 1 ? ["punkt", "wfrage"] : st === 2 ? ["punkt", "wfrage", "ausruf"] : ["punkt", "frage", "ausruf", "wfrage"];
    const art = eins(arten), satz = eins(ZEICHEN[art]), zeichen = { punkt: ".", wfrage: "?", frage: "?", ausruf: "!" }[art];
    const opts = st === 1 ? [".", "?"] : [".", "?", "!"];
    return { f: `Welches Zeichen fehlt? **${satz} ▢**`, hoer: satz, opts, r: opts.indexOf(zeichen), erkl: `**${satz}${zeichen}** – ${art === "punkt" ? "Aussage" : art === "ausruf" ? "Ausruf/Befehl" : "Frage"}.` };
  } }
];

/* ====================== KLASSE 3 ====================== */
const WA = { nomen: ["Freude", "Garten", "Fahrrad", "Hunger", "Schule", "Wolke", "Spiel", "Angst", "Ferien", "Lehrer"], verb: ["springen", "denken", "lachen", "schwimmen", "erzählen", "fragen", "bauen", "träumen", "wachsen", "helfen"], adj: ["fröhlich", "mutig", "leise", "hungrig", "spannend", "dunkel", "freundlich", "schwer", "frisch", "ehrlich"] };
const FAMILIEN = [["Freude", "freuen", "fröhlich"].slice(0, 0), ["Spiel", "spielen", "verspielt"], ["Mut", "mutig", "ermutigen"].slice(0, 0), ["Hunger", "hungern", "hungrig"], ["Kälte", "frieren", "kalt"], ["Glück", "glücken", "glücklich"], ["Lärm", "lärmen", "laut"], ["Angst", "ängstigen", "ängstlich"], ["Sonne", "sonnen", "sonnig"], ["Fleiß", "arbeiten", "fleißig"], ["Freund", "befreunden", "freundlich"]].filter(x => x.length);
const SATZ_WA = [["Der", "kleine", "Hund", "bellt."], ["Die", "müde", "Katze", "schläft."], ["Ein", "roter", "Ball", "rollt."], ["Der", "laute", "Wecker", "klingelt."], ["Die", "warme", "Sonne", "scheint."], ["Das", "kalte", "Wasser", "spritzt."], ["Ein", "schneller", "Zug", "fährt."], ["Der", "alte", "Baum", "wackelt."], ["Die", "bunte", "Blume", "blüht."], ["Das", "kluge", "Mädchen", "rechnet."]];
const VERL = [["Hun", "d", "t", "Hunde"], ["Wal", "d", "t", "Wälder"], ["Bil", "d", "t", "Bilder"], ["Kin", "d", "t", "Kinder"], ["Ra", "d", "t", "Räder"], ["Pfer", "d", "t", "Pferde"], ["Mun", "d", "t", "Münder"], ["Hem", "d", "t", "Hemden"],
    ["Bro", "t", "d", "Brote"], ["Zel", "t", "d", "Zelte"], ["Hu", "t", "d", "Hüte"], ["Wel", "t", "d", "Welten"], ["Ber", "g", "k", "Berge"], ["Zu", "g", "k", "Züge"], ["We", "g", "k", "Wege"], ["Ta", "g", "k", "Tage"], ["Zwer", "g", "k", "Zwerge"], ["Bur", "g", "k", "Burgen"],
    ["Schran", "k", "g", "Schränke"], ["Ban", "k", "g", "Bänke"], ["Geschen", "k", "g", "Geschenke"], ["Kor", "b", "p", "Körbe"], ["Die", "b", "p", "Diebe"], ["Kal", "b", "p", "Kälber"], ["Sie", "b", "p", "Siebe"],
    ["run", "d", "t", "runde"], ["gel", "b", "p", "gelbe"], ["klu", "g", "k", "kluge"], ["wil", "d", "t", "wilde"], ["kal", "t", "d", "kalte"], ["lie", "b", "p", "liebe"], ["star", "k", "g", "starke"]];
const DOPPELT = [["Sonne", "Sone"], ["Tanne", "Tane"], ["Kanne", "Kane"], ["Puppe", "Pupe"], ["Mappe", "Mape"], ["Teller", "Teler"], ["Koffer", "Kofer"], ["Himmel", "Himel"], ["Wasser", "Waser"], ["Mutter", "Muter"],
    ["Brille", "Brile"], ["Suppe", "Supe"], ["Kissen", "Kisen"], ["Löffel", "Löfel"], ["Schiff", "Schif"], ["Bett", "Bet"]];
const EINFACH = [["Hase", "Hasse"], ["Rose", "Rosse"], ["Nase", "Nasse"], ["Name", "Namme"], ["Tafel", "Taffel"], ["Schule", "Schulle"], ["Hose", "Hosse"], ["Igel", "Iggel"], ["Esel", "Essel"], ["Ofen", "Offen"].slice(0, 0)].filter(x => x.length);
const LUECKE_DOPP = [["Der Hund spielt mit dem Ba▢.", "l", "ll", "Ball – das a ist kurz"], ["Die Ka▢e schläft.", "tz", "z", "Katze – nach kurzem a: tz"], ["Ich trinke aus der Ta▢e.", "ss", "s", "Tasse – das a ist kurz"],
    ["Wir essen Su▢e.", "pp", "p", "Suppe – das u ist kurz"], ["Der Bä▢er backt Brot.", "ck", "k", "Bäcker – nach kurzem ä: ck"], ["Die Ro▢e blüht.", "s", "ss", "Rose – das o ist lang"], ["Ich mag den Ha▢en.", "s", "ss", "Hasen – das a ist lang"],
    ["Das Schi▢ fährt.", "ff", "f", "Schiff – das i ist kurz"], ["Die Sonne geht unter, es wird do▢ dunkel.", "ch", "chh", "doch – ch bleibt"].slice(0, 0), ["Der Ko▢er ist schwer.", "ff", "f", "Koffer – das o ist kurz"], ["Wir sitzen auf der Ba▢.", "nk", "ngk", "Bank"].slice(0, 0)].filter(x => x.length);
const PRAET = [["gehen", "ging", ["gehte", "gegangen"]], ["laufen", "lief", ["laufte", "gelaufen"]], ["essen", "aß", ["esste", "gegessen"]], ["trinken", "trank", ["trinkte", "getrunken"]], ["schreiben", "schrieb", ["schreibte", "geschrieben"]],
    ["lesen", "las", ["leste", "gelesen"]], ["singen", "sang", ["singte", "gesungen"]], ["schwimmen", "schwamm", ["schwimmte", "geschwommen"]], ["fahren", "fuhr", ["fahrte", "gefahren"]], ["sehen", "sah", ["sehte", "gesehen"]],
    ["kommen", "kam", ["kommte", "gekommen"]], ["finden", "fand", ["findete", "gefunden"]], ["rufen", "rief", ["rufte", "gerufen"]], ["schlafen", "schlief", ["schlafte", "geschlafen"]], ["springen", "sprang", ["springte", "gesprungen"]],
    ["spielen", "spielte", ["spielt", "gespielt"]], ["malen", "malte", ["malt", "gemalt"]], ["lachen", "lachte", ["lacht", "gelacht"]], ["bauen", "baute", ["baut", "gebaut"]]];
const PRAET_SATZ = ["Gestern ▢ ich zur Oma.", "Letzte Woche ▢ ich ein tolles Buch.", "Am Montag ▢ ich lange.", "Früher ▢ ich oft im See.", "Gestern Abend ▢ ich ein Bild."];
const PRAET_PASST = { gehen: 0, laufen: 0, fahren: 0, kommen: 0, lesen: 1, schreiben: 1, finden: 1, schlafen: 2, singen: 2, lachen: 2, schwimmen: 3, malen: 4 };

const K3 = [
{ id: "d3-wortarten", klasse: "3", titel: "Wortarten", ziel: "Nomen, Verben und Adjektive sicher unterscheiden",
  merke: "Nomen: der/die/das passt davor. Verb: ich … / wir … passt davor. Adjektiv: Wie ist es? – der … Hund.",
  erklaer: ["**Nomen** – Probe: Passt **der, die, das** davor? → **die** Freude", "**Verb** – Probe: Passt **ich** oder **wir** davor? → **wir** lachen", "**Adjektiv** – Probe: **Wie** ist etwas? Passt es zwischen der und Nomen? → der **fröhliche** Junge", "Mach immer die Probe – nicht raten!"],
  aufgabe(st){
    const arten = ["nomen", "verb", "adj"], name = { nomen: "Nomen", verb: "Verb", adj: "Adjektiv" };
    if (st === 3) {
        const s = eins(SATZ_WA), art = eins(arten), idx = art === "nomen" ? 2 : art === "adj" ? 1 : 3;
        return { f: `Tippe das **${name[art]}** an.`, opts: s, r: idx, tippen: true, erkl: `**${s[idx].replace(".", "")}** ist das ${name[art]}.` };
    }
    const art = eins(arten);
    if (st === 2) {   // Wörter aus derselben Familie – genau hinschauen
        const fam = eins(FAMILIEN), w = fam[arten.indexOf(art)];
        const o = wahl(`Welches Wort ist ein **${name[art]}**?`, w.toLowerCase(), fam.filter(x => x !== w).map(x => x.toLowerCase()), { erkl: `**${w}** – ${art === "nomen" ? "die/der/das passt davor" : art === "verb" ? "wir … passt davor" : "der ___ Junge passt"}.` });
        return o;
    }
    const w = eins(WA[art]), falsch = arten.filter(a => a !== art).map(a => eins(WA[a]).toLowerCase());
    return wahl(`Welches Wort ist ein **${name[art]}**?`, w.toLowerCase(), falsch, { erkl: `**${w}** ist ein ${name[art]}.` });
  } },
{ id: "d3-verlaengern", klasse: "3", titel: "Verlängern: d oder t, g oder k, b oder p?", ziel: "Am Wortende durch Verlängern den richtigen Buchstaben finden",
  merke: "Am Ende klingt d wie t, g wie k und b wie p. Ich verlängere das Wort – dann höre ich es.",
  erklaer: ["Sprich **Hund**: Am Ende hörst du ein **t** – aber man schreibt **d**!", "Der Trick: **Verlängern**. Mach die Mehrzahl oder füge ein **e** an: **Hun-de**.", "Jetzt hörst du deutlich: **d**.", "Das klappt auch bei **g/k** (Zü-ge) und **b/p** (Kör-be)."],
  aufgabe(st){
    const pool = VERL.filter(v => st === 1 ? v[1] === "d" || v[1] === "t" : st === 2 ? ["g", "k"].includes(v[1]) || ["b"].includes(v[1]) : true);
    const [anf, r, f, verl] = eins(pool);
    const o = wahl(`**${anf}▢** – welcher Buchstabe fehlt?`, r, [f], { erkl: `Verlängern: **${verl}** → also **${anf}${r}**` });
    return o;
  } },
{ id: "d3-doppelt", klasse: "3", titel: "Doppelte Mitlaute", ziel: "Nach kurzem Selbstlaut den Mitlaut verdoppeln (auch ck und tz)",
  merke: "Nach einem kurzen Selbstlaut kommen oft zwei Mitlaute: Sonne, Ball. Statt kk schreibe ich ck, statt zz schreibe ich tz.",
  erklaer: ["Sprich **Sonne**: Das **o** ist **kurz** – wie ein kleiner Hüpfer.", "Nach einem kurzen Selbstlaut kommt oft ein **doppelter Mitlaut**: So**nn**e.", "Sprich **Hase**: Das **a** ist **lang** – da bleibt es bei einem **s**.", "Statt **kk** schreibt man **ck** (Bäcker), statt **zz** schreibt man **tz** (Katze)."],
  aufgabe(st){
    if (st === 3) {
        const [satz, r, f, erkl] = eins(LUECKE_DOPP);
        return wahl(`Was gehört in die Lücke? **${satz}**`, r, [f], { erkl: `**${erkl}**` });
    }
    const pool = st === 1 ? DOPPELT : DOPPELT.concat(EINFACH);
    const [richtig, falsch] = eins(pool);
    return wahl("Welches Wort ist **richtig** geschrieben?", richtig, [falsch], { hoer: richtig, erkl: EINFACH.some(e => e[0] === richtig) ? `**${richtig}** – der Selbstlaut ist lang, also nur ein Mitlaut.` : `**${richtig}** – der Selbstlaut ist kurz, also doppelt.` });
  } },
{ id: "d3-vergangenheit", klasse: "3", titel: "Vergangenheit (Präteritum)", ziel: "Verben in die Vergangenheit setzen – auch die unregelmäßigen",
  merke: "Viele Verben bekommen -te: ich spielte. Viele wichtige Verben ändern sich ganz: ich gehe → ich ging.",
  erklaer: ["Heute **spiele** ich. Gestern **spielte** ich. → Viele Verben bekommen **-te**.", "Aber Vorsicht: Heute **gehe** ich. Gestern **ging** ich – nicht ‚gehte‘!", "Bei diesen Verben ändert sich der Selbstlaut: **singen → sang**, **lesen → las**.", "Sprich den Satz: Klingt er richtig?"],
  aufgabe(st){
    const pool = PRAET.filter(p => st === 1 ? true : st === 2 ? !p[1].endsWith("te") : PRAET_PASST[p[0]] != null);
    const [inf, praet, falsch] = eins(pool);
    if (st === 3) {
        const satz = PRAET_SATZ[PRAET_PASST[inf]];
        return wahl(`**${inf}**: ${satz.replace("▢", "**▢**")}`, praet, falsch, { erkl: `**${satz.replace("▢", praet)}**` });
    }
    return wahl(`Heute: ich **${inf.replace(/en$/, "e")}**. Gestern: ich …?`, praet, falsch, { erkl: `**${inf}** → gestern: ich **${praet}**` });
  } }
];

/* ====================== KLASSE 4 ====================== */
const DASDASS = { das: [["▢ Buch liegt auf dem Tisch.", "Artikel: das Buch"], ["Ich sehe ▢ Auto.", "Artikel: das Auto"], ["▢ ist mein Fahrrad.", "dieses ist mein Fahrrad"], ["Hast du ▢ gesehen?", "Hast du dieses gesehen?"], ["Wir kaufen ▢ Brot beim Bäcker.", "Artikel: das Brot"]],
    das2: [["Das Kind, ▢ dort spielt, ist mein Bruder.", "welches dort spielt"], ["Wo ist das Heft, ▢ ich gekauft habe?", "welches ich gekauft habe"], ["Das Bild, ▢ an der Wand hängt, ist von mir.", "welches an der Wand hängt"], ["Ich mag das Spiel, ▢ wir gestern gespielt haben.", "welches wir gespielt haben"]],
    dass: [["Ich weiß, ▢ du kommst.", "dieses/welches passt nicht → dass"], ["Mama sagt, ▢ wir gleich essen.", "→ dass"], ["Ich hoffe, ▢ es morgen schneit.", "→ dass"], ["Es ist schön, ▢ du da bist.", "→ dass"], ["Er glaubt, ▢ er gewinnt.", "→ dass"], ["Ich freue mich, ▢ bald Ferien sind.", "→ dass"]] };
const SUBJEKTE = [
    [["Der", "Hund", "bellt", "laut."], [0, 1], [2]], [["Lena", "malt", "ein", "Bild."], [0], [1]], [["Die", "Kinder", "spielen", "Fußball."], [0, 1], [2]], [["Mein", "Opa", "liest", "die", "Zeitung."], [0, 1], [2]],
    [["Heute", "spielt", "Tom", "Fußball."], [2], [1]], [["Im", "Garten", "blühen", "die", "Blumen."], [3, 4], [2]], [["Morgen", "fährt", "unsere", "Klasse", "ins", "Museum."], [2, 3], [1]], [["Am", "Abend", "kommt", "der", "Postbote."], [3, 4], [2]],
    [["Leise", "schleicht", "die", "Katze", "durchs", "Haus."], [2, 3], [1]], [["Jeden", "Morgen", "kräht", "der", "Hahn."], [3, 4], [2]]];
const ZEIT = [["spielen", "spiele", "spielte", "habe", "gespielt", "Fußball"], ["lesen", "lese", "las", "habe", "gelesen", "ein Buch"], ["schwimmen", "schwimme", "schwamm", "bin", "geschwommen", "im See"], ["essen", "esse", "aß", "habe", "gegessen", "einen Apfel"],
    ["fahren", "fahre", "fuhr", "bin", "gefahren", "mit dem Rad"], ["malen", "male", "malte", "habe", "gemalt", "ein Bild"], ["singen", "singe", "sang", "habe", "gesungen", "ein Lied"], ["laufen", "laufe", "lief", "bin", "gelaufen", "zur Schule"]];
const AEUEU = [["H▢ser", "äu", "eu", "Haus → Häuser"], ["M▢se", "äu", "eu", "Maus → Mäuse"], ["B▢me", "äu", "eu", "Baum → Bäume"], ["Tr▢me", "äu", "eu", "Traum → Träume"], ["er l▢ft", "äu", "eu", "laufen → läuft"],
    ["L▢te", "eu", "äu", "kein verwandtes Wort mit au → eu"], ["h▢te", "eu", "äu", "kein verwandtes Wort mit au → eu"], ["F▢er", "eu", "äu", "kein verwandtes Wort mit au → eu"], ["Fr▢nd", "eu", "äu", "kein verwandtes Wort mit au → eu"], ["E▢le", "u", "äu", "Eule"].slice(0, 0)].filter(x => x.length);
const AE_E = [["H▢nde", "ä", "e", "Hand → Hände"], ["W▢lder", "ä", "e", "Wald → Wälder"], ["K▢lte", "ä", "e", "kalt → Kälte"], ["L▢nge", "ä", "e", "lang → Länge"], ["G▢rten", "ä", "e", "Garten → Gärten"], ["er f▢hrt", "ä", "e", "fahren → fährt"], ["B▢lle", "ä", "e", "Ball → Bälle"],
    ["F▢lder", "e", "ä", "kein verwandtes Wort mit a → e"], ["B▢tten", "e", "ä", "kein verwandtes Wort mit a → e"], ["H▢fte", "e", "ä", "kein verwandtes Wort mit a → e"], ["W▢tter", "e", "ä", "kein verwandtes Wort mit a → e"], ["B▢rge", "e", "ä", "kein verwandtes Wort mit a → e"]];

const K4 = [
{ id: "d4-dasdass", klasse: "4", titel: "das oder dass?", ziel: "Mit der Ersatzprobe entscheiden, ob das oder dass richtig ist",
  merke: "Kann ich „dieses“ oder „welches“ einsetzen, schreibe ich das. Sonst schreibe ich dass.",
  erklaer: ["**das** ist ein Artikel (das Buch) oder steht für ein Wort (**das** ist toll).", "**dass** verbindet Sätze: Ich weiß, **dass** du kommst.", "Die **Ersatzprobe**: Setze **dieses** oder **welches** ein.", "Passt es → **das**. Passt es nicht → **dass**."],
  aufgabe(st){
    const art = st === 1 ? eins(["das", "dass"]) : st === 2 ? eins(["das2", "dass"]) : eins(["das", "das2", "dass"]);
    const [satz, erkl] = eins(DASDASS[art]), r = art === "dass" ? "dass" : "das";
    const einsetzen = satz.startsWith("▢") ? satz.replace("▢", r[0].toUpperCase() + r.slice(1)) : satz.replace("▢", r);
    return { f: satz.replace("▢", "**▢**"), opts: ["das", "dass"], r: r === "das" ? 0 : 1, erkl: `**${einsetzen}** – ${erkl}` };
  } },
{ id: "d4-subjekt", klasse: "4", titel: "Subjekt und Prädikat", ziel: "Mit der Frage Wer oder was? das Subjekt und mit Was tut …? das Prädikat finden",
  merke: "Subjekt: Wer oder was tut etwas? Prädikat: Was tut jemand? Das Prädikat steht im Aussagesatz an zweiter Stelle.",
  erklaer: ["Frag: **Wer oder was** bellt? → **der Hund**. Das ist das **Subjekt**.", "Frag: **Was tut** der Hund? → **bellt**. Das ist das **Prädikat**.", "Das Subjekt steht nicht immer vorn: Heute spielt **Tom** Fußball.", "Das Prädikat steht im Aussagesatz an **zweiter Stelle**."],
  aufgabe(st){
    const pool = st === 1 ? SUBJEKTE.slice(0, 4) : SUBJEKTE.slice(4);
    const [s, subj, praed] = eins(st === 3 ? SUBJEKTE : pool), nachPraed = st === 3 && Math.random() < .5;
    const r = nachPraed ? praed : subj;
    return { f: nachPraed ? "Tippe das **Prädikat** an. (Was tut …?)" : "Tippe das **Subjekt** an. (Wer oder was?)", opts: s, r, tippen: true,
        erkl: nachPraed ? `Prädikat: **${s[praed[0]].replace(".", "")}**` : `Subjekt: **${subj.map(i => s[i]).join(" ").replace(".", "")}**` };
  } },
{ id: "d4-zeitformen", klasse: "4", titel: "Zeitformen", ziel: "Präsens, Präteritum, Perfekt und Futur erkennen",
  merke: "Präsens: jetzt (ich spiele). Präteritum: früher (ich spielte). Perfekt: früher, mit haben/sein (ich habe gespielt). Futur: später, mit werden (ich werde spielen).",
  erklaer: ["**Präsens** – jetzt: Ich **spiele**.", "**Präteritum** – vergangen, ein Wort: Ich **spielte**.", "**Perfekt** – vergangen, zwei Teile: Ich **habe** … **gespielt**.", "**Futur** – Zukunft, mit **werden**: Ich **werde** … **spielen**."],
  aufgabe(st){
    const [inf, pr, pt, hilf, pp, obj] = eins(ZEIT);
    const formen = { "Präsens": `Ich ${pr} ${obj}.`, "Präteritum": `Ich ${pt} ${obj}.`, "Perfekt": `Ich ${hilf} ${obj} ${pp}.`, "Futur": `Ich werde ${obj} ${inf}.` };
    const namen = st === 1 ? ["Präsens", "Präteritum"] : st === 2 ? ["Präsens", "Präteritum", "Perfekt"] : ["Präsens", "Präteritum", "Perfekt", "Futur"];
    const r = eins(namen);
    return { f: `Welche Zeitform? **${formen[r]}**`, opts: namen, r: namen.indexOf(r), erkl: `**${formen[r]}** → ${r}` };
  } },
{ id: "d4-ableiten", klasse: "4", titel: "ä oder e, äu oder eu?", ziel: "Durch Ableiten vom Wortstamm entscheiden: ä/äu oder e/eu",
  merke: "Gibt es ein verwandtes Wort mit a oder au, schreibe ich ä oder äu. Sonst schreibe ich e oder eu.",
  erklaer: ["Hörst du **ä** oder **e**? Das klingt fast gleich!", "Der Trick: **Ableiten**. Suche ein verwandtes Wort.", "**Hände** – kommt von **Hand** → also **ä**. **Häuser** – kommt von **Haus** → **äu**.", "Findest du kein Wort mit **a/au** → schreibe **e/eu**: Felder, Leute."],
  aufgabe(st){
    const pool = st === 1 ? AE_E : st === 2 ? AEUEU : AE_E.concat(AEUEU);
    const [w, r, f, erkl] = eins(pool);
    return wahl(`Was fehlt? **${w}**`, r, [f], { erkl: `**${w.replace("▢", r)}** – ${erkl}` });
  } }
];

window.LA_DEUTSCH = K1.concat(K2, K3, K4);
})();
