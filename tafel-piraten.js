/* ===============================================================
   Piratenschlacht – Quiz-Duell für die Tafel (Mathe, Deutsch, Sachunterricht/Bio & Erdkunde, Englisch, Allgemeinwissen, Medien)
   Richtige Antwort: Kanonenkugel auf das gegnerische Schiff.
   Falsche Antwort: Treffer am eigenen Schiff. Wer geht zuerst unter?
   Klasse 1/2 · 3/4 · 5/6 · 7–9 · Klasse gegen Piraten oder Team gegen Team
   =============================================================== */
(function(){
"use strict";

/* ------------------------------------------------------------------
   Hilfen
   ------------------------------------------------------------------ */
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const wahlAus = a => a[Math.floor(Math.random() * a.length)];
const misch = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const zahl = n => (Math.round(n * 100) / 100).toLocaleString("de-DE");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function zieher(liste){ let topf = []; return () => { if (!topf.length) topf = misch(liste); return topf.pop(); }; }
/* Aufgabe mit zwei falschen Antworten – Ablenker dürfen nicht gleich der Lösung sein */
const minus = x => String(x).replace(/^-/, "−");
function aufgabe(f, r, kandidaten){
    const R = minus(r), falsch = [];
    for (const k of kandidaten){ const K = minus(k); if (K !== R && !falsch.includes(K) && K !== "NaN") falsch.push(K); if (falsch.length === 2) break; }
    let n = 1; while (falsch.length < 2){ const K = minus(isNaN(+r) ? R + n : +r + n * 3); if (K !== R && !falsch.includes(K)) falsch.push(K); n++; }
    return { f, r: R, falsch };
}

/* ------------------------------------------------------------------
   Mathe – Aufgaben werden erzeugt
   ------------------------------------------------------------------ */
const MATHE = {
  "12": [
    () => { const a = zuf(3, 12), b = zuf(2, 20 - a), r = a + b; return aufgabe(`${a} + ${b} = ?`, r, [r + 1, r - 1, r + 2, r - 2]); },
    () => { const a = zuf(9, 20), b = zuf(2, a - 2), r = a - b; return aufgabe(`${a} − ${b} = ?`, r, [r + 1, r - 1, a + b > 20 ? r + 2 : a + b]); },
    () => { const a = zuf(3, 12), r = zuf(2, 20 - a), c = a + r; return aufgabe(`${a} + ? = ${c}`, r, [c, r + 1, r - 1]); },
    () => { const a = zuf(3, 10), r = a * 2; return aufgabe(`Das Doppelte von ${a} ist …`, r, [r + 1, a + 1, r - 2]); },
    () => { const z = zuf(1, 9), e = zuf(1, 9), r = z * 10 + e; return aufgabe(`${z} Zehner und ${e} Einer sind …`, r, [e * 10 + z, z + e, r + 10]); },
    () => { const a = zuf(11, 98); return aufgabe(`Welche Zahl kommt direkt nach ${a}?`, a + 1, [a - 1, a + 10, a + 2]); },
    () => { const a = zuf(6, 9), b = zuf(11 - a, 9), r = a + b; return aufgabe(`${a} + ${b} = ?`, r, [r - 1, r + 1, r - 10]); }
  ],
  "34": [
    () => { const a = zuf(3, 10), b = zuf(3, 10), r = a * b; return aufgabe(`${a} · ${b} = ?`, r, [a * (b + 1), (a - 1) * b, r + 1]); },
    () => { const a = zuf(3, 10), b = zuf(3, 10), c = a * b; return aufgabe(`${c} : ${a} = ?`, b, [b + 1, b - 1, a]); },
    () => { const a = zuf(125, 580), b = zuf(115, 390), r = a + b; return aufgabe(`${a} + ${b} = ?`, r, [r - 10, r + 100, r + 10]); },
    () => { const a = zuf(420, 950), b = zuf(115, 380), r = a - b; return aufgabe(`${a} − ${b} = ?`, r, [r + 10, r - 100, r + 100]); },
    () => { const a = zuf(12, 89), r = a * 10; return aufgabe(`${a} · 10 = ?`, r, [a * 100, a + 10, r + 1]); },
    () => { const r = zuf(13, 49), a = r * 2; return aufgabe(`Die Hälfte von ${a} ist …`, r, [r + 1, r + 10, r - 2]); },
    () => { const m = zuf(2, 9), r = m * 100; return aufgabe(`Wie viele Zentimeter sind ${m} m?`, r + " cm", [m * 10 + " cm", m * 1000 + " cm", (r + 10) + " cm"]); },
    () => { const s = zuf(1, 3), m = wahlAus([15, 20, 30, 45]), r = s * 60 + m; return aufgabe(`Wie viele Minuten sind ${s} h ${m} min?`, r + " min", [(s * 100 + m) + " min", (r + 10) + " min", (s * 60) + " min"]); }
  ],
  "56": [
    () => { const n = wahlAus([2, 3, 4, 5]), z = zuf(1, n - 1) || 1, t = zuf(2, 8) * n, r = t / n * z; return aufgabe(`${z}/${n} von ${t} = ?`, r, [t / n, r + t / n, t - r === r ? r + 1 : t - r]); },
    () => { const a = zuf(11, 49) / 10, b = zuf(11, 49) / 10, r = a + b; return aufgabe(`${zahl(a)} + ${zahl(b)} = ?`, zahl(r), [zahl(r + .1), zahl(r - 1), zahl(r + 1)]); },
    () => { const a = -zuf(2, 9), b = zuf(2, 12), r = a + b; return aufgabe(`(−${-a}) + ${b} = ?`, r, [-r, b - a, r - 1]); },
    () => { const a = zuf(2, 9), b = zuf(2, 6), c = zuf(2, 6), r = a + b * c; return aufgabe(`${a} + ${b} · ${c} = ?`, r, [(a + b) * c, r + 1, a * b + c]); },
    () => { const p = wahlAus([10, 50, 25]), g = p === 25 ? zuf(2, 12) * 40 : zuf(3, 30) * 20, r = g * p / 100; return aufgabe(`${p} % von ${g} = ?`, zahl(r), [zahl(r * 2), zahl(r / 2), zahl(r + 10)]); },
    () => { const a = zuf(4, 12), b = zuf(2, a - 1), r = 2 * (a + b); return aufgabe(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie groß ist der Umfang?`, r + " cm", [a * b + " cm", (a + b) + " cm", (r + 2) + " cm"]); },
    () => { const [z, n, k] = wahlAus([[6, 8, 2], [9, 12, 3], [10, 15, 5], [8, 12, 4], [12, 16, 4], [15, 20, 5], [14, 21, 7]]); return aufgabe(`Kürze so weit wie möglich: ${z}/${n}`, `${z / k}/${n / k}`, [`${z - k}/${n - k}`, `${n / k}/${z / k}`, `${z / k}/${n / k + 1}`]); },
    () => { const a = zuf(2, 9), r = a * a; return aufgabe(`${a}² = ?`, r, [a * 2, r + a, r - 1]); }
  ],
  "79": [
    () => { const x = zuf(2, 9), a = zuf(2, 7), b = zuf(1, 15), c = a * x + b; return aufgabe(`${a}x + ${b} = ${c}   x = ?`, x, [Number.isInteger((c + b) / a) ? (c + b) / a : x + 1, x - 1, c - b]); },
    () => { const p = wahlAus([5, 15, 20, 30, 40]), g = zuf(2, 12) * 20, r = g * p / 100; return aufgabe(`${p} % von ${g} € = ?`, zahl(r) + " €", [zahl(r * 10) + " €", zahl(g - r) + " €", zahl(r + 5) + " €"]); },
    () => { const [b, e] = wahlAus([[2, 5], [2, 6], [3, 3], [3, 4], [5, 3], [10, 3], [4, 3]]), r = Math.pow(b, e); return aufgabe(`${b}${["", "", "²", "³", "⁴", "⁵", "⁶"][e]} = ?`, zahl(r), [zahl(b * e), zahl(Math.pow(e, b)), zahl(r / b)]); },
    () => { const a = zuf(4, 15), r = a; return aufgabe(`√${a * a} = ?`, r, [zahl(a * a / 2), r + 1, r * 2]); },
    () => { const n = zuf(2, 5), p = zuf(3, 9) * .5, m = n + zuf(1, 4), r = p / n * m; return Number.isInteger(r * 100) ? aufgabe(`${n} Hefte kosten ${zahl(p)} €. Was kosten ${m} Hefte?`, zahl(r) + " €", [zahl(p + (m - n)) + " €", zahl(p * m) + " €", zahl(r + .5) + " €"]) : MATHE["79"][0](); },
    () => { const g = zuf(3, 12), h = zuf(2, 10), r = g * h / 2; return aufgabe(`Dreieck: g = ${g} cm, h = ${h} cm. Wie groß ist die Fläche?`, zahl(r) + " cm²", [zahl(g * h) + " cm²", zahl(g + h) + " cm²", zahl(r + g) + " cm²"]); },
    () => { const a = zuf(3, 9), b = zuf(2, 9), r = a * b; return aufgabe(`(−${a}) · (−${b}) = ?`, r, [-r, -(a + b), r + a]); },
    () => { const a = zuf(2, 6), b = zuf(2, 8), c = zuf(1, 9), r = a * (b + c); return aufgabe(`${a} · (${b} + ${c}) = ?`, r, [a * b + c, a + b + c, r + a]); }
  ]
};

/* ------------------------------------------------------------------
   Deutsch – Frage, richtige Antwort, zwei falsche
   ------------------------------------------------------------------ */
const D = (f, r, a, b) => ({ f, r, falsch: [a, b] });
const DEUTSCH = {
  "12": [
    ...[["Hund", "der"], ["Katze", "die"], ["Haus", "das"], ["Sonne", "die"], ["Baum", "der"], ["Auto", "das"], ["Blume", "die"], ["Tisch", "der"], ["Bett", "das"], ["Maus", "die"], ["Ball", "der"], ["Buch", "das"]]
        .map(([w, r]) => D(`Welcher Artikel passt? … ${w}`, r, ...["der", "die", "das"].filter(x => x !== r))),
    ...[["Banane", 3], ["Ball", 1], ["Hase", 2], ["Schokolade", 4], ["Tomate", 3], ["Hund", 1], ["Sonne", 2], ["Krokodil", 3], ["Lokomotive", 5], ["Fenster", 2]]
        .map(([w, r]) => D(`Wie viele Silben hat „${w}“?`, String(r), String(r + 1), String(r === 1 ? 3 : r - 1))),
    D("Was reimt sich auf „Haus“?", "Maus", "Hose", "Hand"), D("Was reimt sich auf „Hund“?", "Mund", "Hand", "Hut"), D("Was reimt sich auf „Tasche“?", "Flasche", "Tasse", "Tafel"),
    D("Was reimt sich auf „Baum“?", "Traum", "Bein", "Bank"), D("Was reimt sich auf „Nase“?", "Hase", "Hose", "Nest"), D("Was reimt sich auf „Kanne“?", "Tanne", "Kamm", "Kinn"),
    D("Mit welchem Buchstaben beginnt „Vogel“?", "V", "F", "W"), D("Mit welchem Buchstaben beginnt „Igel“?", "I", "E", "L"), D("Mit welchem Buchstaben beginnt „Zebra“?", "Z", "S", "C"),
    D("Mit welchem Buchstaben beginnt „Ente“?", "E", "Ä", "A"), D("Mit welchem Buchstaben beginnt „Pinsel“?", "P", "B", "T"), D("Mit welchem Buchstaben beginnt „Dose“?", "D", "T", "B"),
    D("Welches Wort ist ein Nomen (Namenwort)?", "Tisch", "laufen", "rot"), D("Welches Wort ist ein Nomen (Namenwort)?", "Schule", "schreiben", "schön"), D("Welches Wort ist ein Nomen (Namenwort)?", "Garten", "groß", "gießen"),
    D("Welches Wort schreibt man groß?", "Apfel", "springen", "lustig"), D("Welches Wort schreibt man groß?", "Mond", "malen", "müde"),
    D("Welches Wort ist richtig geschrieben?", "Mama", "Mamma", "Mahma"), D("Welches Wort ist richtig geschrieben?", "Sofa", "Sohfa", "Sopha")
  ],
  "34": [
    ...[["springen", "Verb"], ["Freundschaft", "Nomen"], ["langsam", "Adjektiv"], ["schreiben", "Verb"], ["Wolke", "Nomen"], ["mutig", "Adjektiv"], ["erzählen", "Verb"], ["Fahrrad", "Nomen"], ["leise", "Adjektiv"], ["Mut", "Nomen"], ["gewinnen", "Verb"], ["freundlich", "Adjektiv"]]
        .map(([w, r]) => D(`Welche Wortart ist „${w}“?`, r, ...["Nomen", "Verb", "Adjektiv"].filter(x => x !== r))),
    D("Mehrzahl von „Baum“?", "Bäume", "Baume", "Bäumer"), D("Mehrzahl von „Maus“?", "Mäuse", "Mause", "Mäuser"), D("Mehrzahl von „Buch“?", "Bücher", "Buche", "Büchen"),
    D("Mehrzahl von „Apfel“?", "Äpfel", "Apfeln", "Äpfels"), D("Mehrzahl von „Haus“?", "Häuser", "Häuse", "Hauser"), D("Mehrzahl von „Kind“?", "Kinder", "Kinde", "Kinden"),
    D("Heute gehe ich. Gestern … ich.", "ging", "gehte", "gang"), D("Heute laufe ich. Gestern … ich.", "lief", "laufte", "lauf"), D("Heute singen wir. Gestern … wir.", "sangen", "singten", "sungen"),
    D("Heute schreibt er. Gestern … er.", "schrieb", "schreibte", "schrob"), D("Heute bringe ich. Gestern … ich.", "brachte", "bringte", "brang"), D("Heute trinkt sie. Gestern … sie.", "trank", "trinkte", "trunk"),
    D("Welches Wort ist richtig geschrieben?", "Fahrrad", "Farrad", "Fahrad"), D("Welches Wort ist richtig geschrieben?", "Vogel", "Fogel", "Vohgel"), D("Welches Wort ist richtig geschrieben?", "Fenster", "Fänster", "Venster"),
    D("Welches Wort ist richtig geschrieben?", "Schiff", "Schif", "Schieff"), D("Welches Wort ist richtig geschrieben?", "Ziege", "Zige", "Zihge"), D("Welches Wort ist richtig geschrieben?", "Stuhl", "Stul", "Schtuhl"),
    D("Welches Wort ist richtig geschrieben?", "Spiegel", "Schpiegel", "Spigel"), D("Welches Wort ist richtig geschrieben?", "Wald", "Walt", "Wahld"),
    D("Welches Satzzeichen passt? „Wie spät ist es_“", "?", ".", "!"), D("Welches Satzzeichen passt? „Morgen fahren wir ans Meer_“", ".", "?", ","),
    D("groß – größer – …", "am größten", "am großesten", "am größer"), D("gut – … – am besten", "besser", "guter", "güter"), D("viel – mehr – …", "am meisten", "am vielsten", "am mehrsten"),
    D("Welches Wort gehört zur Wortfamilie „fahren“?", "Fahrer", "Farbe", "Feder"), D("Welches Wort gehört zur Wortfamilie „spielen“?", "Spielplatz", "Spiegel", "Spinne")
  ],
  "56": [
    D("„Ich habe gelesen.“ Welche Zeitform?", "Perfekt", "Präteritum", "Präsens"), D("„Sie lief nach Hause.“ Welche Zeitform?", "Präteritum", "Perfekt", "Futur I"),
    D("„Wir werden morgen spielen.“ Welche Zeitform?", "Futur I", "Präsens", "Perfekt"), D("„Er hatte schon gegessen.“ Welche Zeitform?", "Plusquamperfekt", "Perfekt", "Präteritum"),
    D("„Ich schreibe einen Brief.“ Welche Zeitform?", "Präsens", "Präteritum", "Futur I"),
    D("Ich hoffe, … du morgen kommst.", "dass", "das", "was"), D("Das Buch, … auf dem Tisch liegt, gehört mir.", "das", "dass", "was"), D("Ich weiß, … es stimmt.", "dass", "das", "wie"),
    D("Das Fahrrad, … ich mir wünsche, ist rot.", "das", "dass", "den"), D("Er sagt, … er keine Zeit hat.", "dass", "das", "ob"),
    D("Welche Wortart ist „unter“?", "Präposition", "Konjunktion", "Adverb"), D("Welche Wortart ist „weil“?", "Konjunktion", "Präposition", "Pronomen"),
    D("Welche Wortart ist „wir“?", "Pronomen", "Artikel", "Nomen"), D("Welche Wortart ist „schnell“?", "Adjektiv", "Verb", "Pronomen"),
    D("„Der Hund bellt laut.“ Was ist das Subjekt?", "der Hund", "bellt", "laut"), D("„Am Morgen fährt Lisa mit dem Bus.“ Was ist das Subjekt?", "Lisa", "am Morgen", "mit dem Bus"),
    D("„Ich gebe dem Kind ein Buch.“ In welchem Fall steht „dem Kind“?", "Dativ", "Akkusativ", "Genitiv"), D("„Ich sehe den Baum.“ In welchem Fall steht „den Baum“?", "Akkusativ", "Dativ", "Nominativ"),
    D("„Das ist das Haus des Lehrers.“ In welchem Fall steht „des Lehrers“?", "Genitiv", "Dativ", "Akkusativ"),
    D("Welches Wort ist richtig geschrieben?", "Fuß", "Fuss", "Fus"), D("Welches Wort ist richtig geschrieben?", "Wasser", "Waser", "Waßer"), D("Welches Wort ist richtig geschrieben?", "Schlüssel", "Schlüßel", "Schlüsel"),
    D("Welches Wort ist richtig geschrieben?", "Straße", "Strase", "Strahse"), D("Welches Wort ist richtig geschrieben?", "gießen", "giesen", "gihsen"),
    D("Welches Wort ist richtig geschrieben?", "Maschine", "Maschiene", "Machine"), D("Welches Wort ist richtig geschrieben?", "Rätsel", "Rätzel", "Retsel"),
    D("Was ist die Mehrzahl von „Lexikon“?", "Lexika", "Lexikons", "Lexiken"), D("Was ist die Mehrzahl von „Atlas“?", "Atlanten", "Atlasse", "Atlase")
  ],
  "79": [
    D("Wo fehlt ein Komma? „Ich bleibe zu Hause weil es regnet.“", "vor „weil“", "nach „weil“", "vor „zu Hause“"), D("Wo fehlt ein Komma? „Sie lacht obwohl sie traurig ist.“", "vor „obwohl“", "nach „obwohl“", "nach „traurig“"),
    D("Wo fehlt ein Komma? „Der Film den wir gesehen haben war spannend.“", "nach „Film“ und nach „haben“", "nur nach „Film“", "nur nach „haben“"),
    D("„Das Auto wird repariert.“ Aktiv oder Passiv?", "Passiv", "Aktiv", "Imperativ"), D("„Der Mechaniker repariert das Auto.“ Aktiv oder Passiv?", "Aktiv", "Passiv", "Konjunktiv"),
    D("Indirekte Rede: Er sagt, er … krank.", "sei", "seid", "seie"), D("Indirekte Rede: Sie sagt, sie … keine Zeit.", "habe", "hab", "hätten"),
    D("„Ich werde es geschafft haben.“ Welche Zeitform?", "Futur II", "Futur I", "Perfekt"), D("„Wir waren gelaufen.“ Welche Zeitform?", "Plusquamperfekt", "Präteritum", "Perfekt"),
    D("Was bedeutet „Konflikt“?", "Streit", "Vertrag", "Zufall"), D("Was bedeutet „kreativ“?", "einfallsreich", "vorsichtig", "zuverlässig"),
    D("Was bedeutet „Motivation“?", "Antrieb", "Bewegung", "Meinung"), D("Was bedeutet „Argument“?", "Begründung", "Beleidigung", "Frage"), D("Was bedeutet „Toleranz“?", "Duldsamkeit", "Pünktlichkeit", "Strenge"),
    D("„Ich schenke meiner Mutter Blumen.“ Was ist das Akkusativobjekt?", "Blumen", "meiner Mutter", "ich"), D("„Ich schenke meiner Mutter Blumen.“ Was ist das Dativobjekt?", "meiner Mutter", "Blumen", "ich"),
    D("Welche Schreibung ist richtig?", "beim Lesen", "beim lesen", "Beim lesen"), D("Welche Schreibung ist richtig?", "etwas Schönes", "etwas schönes", "Etwas schönes"),
    D("Welche Schreibung ist richtig?", "am Montagabend", "am Montag Abend", "am montagabend"), D("Welche Schreibung ist richtig?", "Rad fahren", "radfahren", "rad fahren"),
    D("Welches Wort ist richtig geschrieben?", "Rhythmus", "Rythmus", "Rhytmus"), D("Welches Wort ist richtig geschrieben?", "Standard", "Standart", "Standarte"),
    D("Welches Wort ist richtig geschrieben?", "endgültig", "entgültig", "endgültich"), D("Welches Wort ist richtig geschrieben?", "nämlich", "nähmlich", "nämlig"),
    D("Welches Wort ist richtig geschrieben?", "wahrscheinlich", "warscheinlich", "wahrscheinlig"), D("Welches Wort ist richtig geschrieben?", "Reparatur", "Reperatur", "Reparatuhr"),
    D("Ein anderes Wort für „rasch“?", "schnell", "leise", "sorgfältig"), D("Gegenteil von „großzügig“?", "geizig", "klein", "freundlich")
  ]
};
/* ------------------------------------------------------------------
   Mehr Abwechslung: viele weitere Aufgabenarten für Mathe und Deutsch
   (Deutsch wird aus großen Wortlisten erzeugt – jedes Mal andere Wörter)
   ------------------------------------------------------------------ */
const KINDER = ["Lena", "Tim", "Paul", "Emma", "Max", "Mia", "Ben", "Lea", "Jonas", "Anna", "Finn", "Lisa", "Tom", "Marie", "Felix", "Sophie", "Lukas", "Hanna"];
const nachbar = (r, d = [1, 2, 10]) => d.flatMap(x => [r + x, r - x]).filter(x => x >= 0);
const vergl = (a, b) => a < b ? "<" : a > b ? ">" : "=";
MATHE["12"].push(
    () => { const a = zuf(2, 9), b = zuf(2, 9), r = a + b; return aufgabe(`? − ${b} = ${a}`, r, [a - b > 0 ? a - b : r + 2, r + 1, r - 1]); },
    () => { const a = zuf(5, 20), b = zuf(5, 20); return aufgabe(`${a} ☐ ${b}   Welches Zeichen passt?`, vergl(a, b), ["<", ">", "="].filter(x => x !== vergl(a, b))); },
    () => { const s = zuf(1, 12), d = wahlAus([2, 2, 3, 5, 10]), r = s + 3 * d; return aufgabe(`Wie geht es weiter? ${s}, ${s + d}, ${s + 2 * d}, …`, r, [r + 1, r - 1, r + d]); },
    () => { const s = zuf(14, 20), d = wahlAus([1, 2, 3]), r = s - 3 * d; return aufgabe(`Wie geht es weiter? ${s}, ${s - d}, ${s - 2 * d}, …`, r, [r + 2 * d, r - 1, r + 1]); },
    () => { const a = zuf(2, 18); return aufgabe(`Welche Zahl liegt zwischen ${a} und ${a + 2}?`, a + 1, [a + 3, a - 1, a + 2]); },
    () => { const a = zuf(2, 10), r = a * 2; return aufgabe(`Die Hälfte von ${r} ist …`, a, [r, a + 1, a - 1]); },
    () => { const n = wahlAus(KINDER), a = zuf(3, 9), b = zuf(2, 8), r = a + b; return aufgabe(`${n} hat ${a} Murmeln und bekommt ${b} dazu. Wie viele sind es jetzt?`, r, [r - 1, r + 1, a > b ? a - b : b - a]); },
    () => { const n = wahlAus(KINDER), a = zuf(9, 18), b = zuf(2, 8), r = a - b; return aufgabe(`${n} hat ${a} Bonbons und verschenkt ${b}. Wie viele bleiben übrig?`, r, [a + b, r + 1, r - 1]); },
    () => { const a = zuf(2, 5), b = wahlAus([2, 5, 10]), r = a * b; return aufgabe(`${a} · ${b} = ?`, r, [r + b, a + b, r - b]); },
    () => { const e = wahlAus([[3, "Dreieck"], [4, "Viereck"], [5, "Fünfeck"], [6, "Sechseck"]]); return aufgabe(`Wie viele Ecken hat ein ${e[1]}?`, e[0], [e[0] + 1, e[0] - 1, e[0] + 2]); },
    () => { const a = zuf(1, 9), b = zuf(1, 9), c = a + b <= 20 ? zuf(1, Math.min(9, 20 - a - b)) : 1, r = a + b + c; return aufgabe(`${a} + ${b} + ${c} = ?`, r, [r + 1, r - 1, r + 10]); },
    () => { const e = zuf(2, 9) * 10, c = zuf(1, 9), r = e + c; return aufgabe(`Wie viel Geld? ${e / 10} Zehn-Cent-Münzen und ${c} Ein-Cent-Münzen`, r + " ct", [(e / 10 + c) + " ct", (r + 10) + " ct", (c * 10 + e / 10) + " ct"]); },
    () => { const a = zuf(3, 9) * 10, b = zuf(1, 9 - a / 10) * 10 || 10, r = a + b; return aufgabe(`${a} + ${b} = ?`, r, [r + 10, r - 10, r + 1]); },
    () => { const h = zuf(1, 12); return aufgabe(`Der kleine Zeiger steht auf ${h}, der große auf 12. Wie spät ist es?`, `${h} Uhr`, [`${h % 12 + 1} Uhr`, `12 Uhr`, `halb ${h}`].filter(x => x !== `${h} Uhr`)); },
    () => { const a = zuf(11, 19), r = a - 10; return aufgabe(`${a} − 10 = ?`, r, [r + 1, a + 10, r + 10]); },
    () => { const a = zuf(6, 9), r = zuf(11, 17), b = r - a; return aufgabe(`${a} + ☐ = ${r}`, b, [b + 1, b - 1, r]); }
);
MATHE["34"].push(
    () => { const a = zuf(3, 9), b = zuf(3, 9), c = a * b; return aufgabe(`${a} · ☐ = ${c}`, b, [b + 1, b - 1, c - a]); },
    () => { const a = zuf(120, 980); const r = Math.round(a / 10) * 10; return aufgabe(`Runde ${a} auf Zehner.`, r, [r + 10, r - 10, Math.round(a / 100) * 100 === r ? r + 100 : Math.round(a / 100) * 100]); },
    () => { const a = zuf(1100, 9800); const r = Math.round(a / 100) * 100; return aufgabe(`Runde ${a} auf Hunderter.`, r, [r + 100, r - 100, Math.round(a / 10) * 10]); },
    () => { const h = zuf(1, 9), z = zuf(0, 9), e = zuf(1, 9), r = h * 100 + z * 10 + e; return aufgabe(`${h} H  ${z} Z  ${e} E = ?`, r, [h * 100 + e * 10 + z, e * 100 + z * 10 + h, r + 100]); },
    () => { const a = zuf(200, 999), b = zuf(200, 999); return a === b ? MATHE["34"][0]() : aufgabe(`${a} ☐ ${b}   Welches Zeichen passt?`, vergl(a, b), ["<", ">", "="].filter(x => x !== vergl(a, b))); },
    () => { const s = zuf(2, 9) * 25, d = wahlAus([25, 50, 100, 250]), r = s + 3 * d; return aufgabe(`Wie geht es weiter? ${s}, ${s + d}, ${s + 2 * d}, …`, r, [r + 25, r - d, r + d]); },
    () => { const n = wahlAus(KINDER), p = zuf(3, 9), s = wahlAus([4, 5, 6]), r = p * s; return aufgabe(`${n} kauft ${s} Hefte zu je ${p} €. Wie viel kostet das?`, r + " €", [(p + s) + " €", (r + p) + " €", (r - s) + " €"]); },
    () => { const k = zuf(3, 8), t = k * zuf(3, 9); return aufgabe(`${t} Kinder werden in Gruppen zu je ${k} geteilt. Wie viele Gruppen gibt es?`, t / k, [t / k + 1, t - k, t / k - 1]); },
    () => { const e = zuf(2, 9), c = wahlAus([5, 10, 20, 50]), r = e * 100 + c; return aufgabe(`${e} € ${c} ct sind wie viel Cent?`, r + " ct", [(e * 10 + c) + " ct", (e + c) + " ct", (r + 100) + " ct"]); },
    () => { const kg = zuf(2, 9), r = kg * 1000; return aufgabe(`Wie viel Gramm sind ${kg} kg?`, r + " g", [kg * 100 + " g", kg * 10 + " g", kg * 10000 + " g"]); },
    () => { const s = zuf(7, 15), d = wahlAus([15, 30, 45]), m = zuf(0, 3) * 15; const ende = s * 60 + m + d, h = Math.floor(ende / 60), mi = ende % 60;
            const t = (H, M) => `${H}:${String(M).padStart(2, "0")} Uhr`; return aufgabe(`Es ist ${t(s, m)}. In ${d} Minuten ist es …`, t(h, mi), [t(h, (mi + 15) % 60), t(s + 1, m), t(h, Math.abs(mi - 15))]); },
    () => { const b = zuf(2, 7), a = zuf(b + 1, 12), r = (a + b) * 2; return aufgabe(`Ein Rechteck: ${a} cm lang, ${b} cm breit. Umfang?`, r + " cm", [a * b + " cm", (a + b) + " cm", (r + 2) + " cm"]); },
    () => { const a = zuf(3, 9), b = zuf(2, 9), r = a * b; return aufgabe(`Ein Rechteck aus Kästchen: ${a} Reihen mit je ${b} Kästchen. Wie viele Kästchen?`, r, [a + b, r + a, r - b]); },
    () => { const a = zuf(4, 9) * 100, b = zuf(1, 9) * 10, r = a - b; return aufgabe(`${a} − ${b} = ?`, r, [r + 20, a - b * 10, r - 100]); },
    () => { const a = zuf(12, 48), r = a * 2; return aufgabe(`Das Doppelte von ${a} ist …`, r, [r + 2, r - 10, a + 2]); },
    () => { const t = zuf(2, 9), r = t * 7; return aufgabe(`Wie viele Tage haben ${t} Wochen?`, r, [t * 5, r + 7, r - 1]); },
    () => { const a = zuf(31, 59), r = 100 - a; return aufgabe(`Wie viel fehlt von ${a} bis 100?`, r, [r + 10, r - 1, 100 - r === a ? r + 1 : 100 - r]); },
    () => { const a = zuf(6, 9), b = zuf(6, 9), r = a * b; return aufgabe(`${a} · ${b} = ?`, r, [r - a, r + b, (a + 1) * (b - 1)]); },
    () => { const z = zuf(2, 9), r = z * 1000; return aufgabe(`Wie viele Meter sind ${z} km?`, r + " m", [z * 100 + " m", z * 10 + " m", (r + 100) + " m"]); }
);
MATHE["56"].push(
    () => { const a = zuf(12, 99), b = zuf(11, 19), r = a * b; return aufgabe(`${a} · ${b} = ?`, r, [r + a, r - b * 10, r + 10]); },
    () => { const d = zuf(3, 9), r = zuf(12, 99), a = d * r; return aufgabe(`${a} : ${d} = ?`, r, [r + 1, r - 10, r + 10]); },
    () => { const n = wahlAus([4, 5, 8, 10]), z = zuf(1, n - 1); const r = zahl(z / n); return aufgabe(`Schreibe ${z}/${n} als Dezimalzahl.`, r, [zahl(z / 10), zahl(n / 100 + z / 10), zahl(z / n + .1)]); },
    () => { const [z1, n1, z2, n2] = wahlAus([[1, 2, 2, 4], [3, 4, 6, 8], [2, 3, 4, 6], [1, 3, 3, 9], [3, 5, 6, 10], [1, 4, 2, 8], [2, 5, 4, 10]]); return aufgabe(`Welcher Bruch ist gleich groß wie ${z1}/${n1}?`, `${z2}/${n2}`, [`${z1 + 1}/${n1 + 1}`, `${z1}/${n2}`, `${z2}/${n1}`]); },
    () => { const a = zuf(2, 9) / 10 + zuf(1, 9), b = zuf(2, 9) / 10, r = a - b; return aufgabe(`${zahl(a)} − ${zahl(b)} = ?`, zahl(r), [zahl(r + 1), zahl(r - .1), zahl(a - b * 10)]); },
    () => { const b = zuf(2, 7), a = zuf(b + 1, 12), r = a * b; return aufgabe(`Ein Rechteck ist ${a} m lang und ${b} m breit. Flächeninhalt?`, r + " m²", [2 * (a + b) + " m²", (a + b) + " m²", (r + a) + " m²"]); },
    () => { const a = zuf(2, 5), r = a * a * a; return aufgabe(`Ein Würfel hat die Kantenlänge ${a} cm. Volumen?`, r + " cm³", [a * a + " cm³", a * 3 + " cm³", a * 6 + " cm³"]); },
    () => { const z = wahlAus([12, 18, 24, 30, 36, 20]), tl = [...Array(z).keys()].map(i => i + 1).filter(i => z % i === 0 && i > 1 && i < z), r = wahlAus(tl);
            const nicht = [5, 7, 8, 9, 11].filter(x => z % x !== 0); return aufgabe(`Welche Zahl ist ein Teiler von ${z}?`, r, misch(nicht)); },
    () => { const a = wahlAus([4, 6, 8, 9, 10, 12]), b = wahlAus([6, 8, 9, 12, 15]); const kgv = (x, y) => { let m = Math.max(x, y); while (m % x || m % y) m++; return m; }; const r = kgv(a, b); return a === b ? MATHE["56"][1]() : aufgabe(`Kleinstes gemeinsames Vielfaches von ${a} und ${b}?`, r, [a * b === r ? r * 2 : a * b, r + a, r / 2 % 1 === 0 && r / 2 >= Math.max(a, b) ? r + b : r - 1]); },
    () => { const p = wahlAus([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]), n = misch([4, 6, 9, 15, 21, 27, 25, 33]).slice(0, 2); return aufgabe("Welche Zahl ist eine Primzahl?", p, n); },
    () => { const v = zuf(40, 90) / 10, r = Math.round(v); return Number.isInteger(v) ? MATHE["56"][1]() : aufgabe(`Runde ${zahl(v)} auf Ganze.`, r, [Math.floor(v) === r ? r + 1 : r - 1, zahl(v * 10), r + 10]); },
    () => { const a = zuf(2, 9), b = zuf(10, 20), r = b - a * 2; return aufgabe(`${b} − 2 · ${a} = ?`, r, [(b - 2) * a, b - a + 2, r + 2]); },
    () => { const w = wahlAus([[90, "rechter"], [45, "spitzer"], [120, "stumpfer"], [180, "gestreckter"]]); return aufgabe(`Ein Winkel mit ${w[0]}° ist ein …`, w[1] + " Winkel", ["rechter", "spitzer", "stumpfer", "gestreckter"].filter(x => x !== w[1]).map(x => x + " Winkel")); },
    () => { const n = wahlAus(KINDER), s = zuf(3, 6), z = misch([zuf(2, 5), zuf(2, 5), zuf(2, 5), zuf(2, 5)]).slice(0, s > 4 ? 4 : s); const sum = z.reduce((x, y) => x + y, 0); if (sum % z.length) return MATHE["56"][3]();
            return aufgabe(`${n} hat Noten: ${z.join(", ")}. Wie ist der Durchschnitt?`, sum / z.length, [sum, sum / z.length + 1, z.length]); },
    () => { const a = zuf(3, 12), r = -a; return aufgabe(`${zuf(0, 0) || 2} − ${a + 2} = ?`, r, [a, r - 1, r + 2]); }
);
MATHE["79"].push(
    () => { const x = zuf(2, 9), a = zuf(2, 5), b = zuf(2, 9), c = a * x - b; return aufgabe(`${a}x − ${b} = ${c}   x = ?`, x, [x + 1, (c - b) / a % 1 === 0 ? (c - b) / a : x - 1, c + b]); },
    () => { const a = wahlAus([3, 5, 6, 8, 9, 12]), b = wahlAus([4, 12, 8, 15, 40]); const r = Math.sqrt(a * a + b * b); return Number.isInteger(r) ? aufgabe(`Rechtwinkliges Dreieck: Katheten ${a} cm und ${b} cm. Hypotenuse?`, r + " cm", [(a + b) + " cm", (r + 1) + " cm", (r - 2) + " cm"]) : aufgabe("Rechtwinkliges Dreieck: Katheten 3 cm und 4 cm. Hypotenuse?", "5 cm", ["7 cm", "6 cm"]); },
    () => { const r = zuf(2, 9); return aufgabe(`Kreis mit Radius ${r} cm. Wie groß ist der Durchmesser?`, 2 * r + " cm", [r * r + " cm", zahl(r * 3.14) + " cm", (r + 2) + " cm"]); },
    () => { const k = zuf(2, 9) * 100, p = wahlAus([2, 3, 4, 5]), r = k * p / 100; return aufgabe(`${k} € werden ein Jahr mit ${p} % verzinst. Wie viel Zinsen gibt es?`, zahl(r) + " €", [zahl(r * 10) + " €", zahl(k + r) + " €", zahl(p) + " €"]); },
    () => { const alt = zuf(4, 9) * 10, p = wahlAus([10, 20, 25, 50]), r = alt * (100 - p) / 100; return aufgabe(`Ein Pullover kostet ${alt} €. Er wird um ${p} % billiger. Neuer Preis?`, zahl(r) + " €", [zahl(alt - p) + " €", zahl(alt * p / 100) + " €", zahl(r + 5) + " €"]); },
    () => { const a = zuf(2, 7), b = zuf(2, 9); return aufgabe(`Vereinfache: ${a}x + ${b}x`, `${a + b}x`, [`${a * b}x`, `${a + b}x²`, `${a}x${b}`]); },
    () => { const a = zuf(2, 6), b = zuf(2, 9); return aufgabe(`Multipliziere aus: ${a}(x + ${b})`, `${a}x + ${a * b}`, [`${a}x + ${b}`, `x + ${a * b}`, `${a + b}x`]); },
    () => { const m = zuf(2, 5), b = zuf(1, 9), x = zuf(1, 4), r = m * x + b; return aufgabe(`f(x) = ${m}x + ${b}. Was ist f(${x})?`, r, [m + x + b, m * (x + b), r + m]); },
    () => { const [a, b] = wahlAus([[2, 3], [3, 4], [5, 2], [4, 5], [2, 5]]); return aufgabe(`Wahrscheinlichkeit: Aus ${a} roten und ${b} blauen Kugeln wird eine gezogen. P(rot) = ?`, `${a}/${a + b}`, [`${a}/${b}`, `${b}/${a + b}`, `1/${a}`]); },
    () => { const s = zuf(40, 90), t = wahlAus([2, 3]), r = s * t; return aufgabe(`Ein Zug fährt ${s} km/h. Wie weit kommt er in ${t} Stunden?`, r + " km", [(s + t) + " km", (r + s) + " km", Math.round(s / t) + " km"]); },
    () => { const z = wahlAus([[0.5, "50 %"], [0.25, "25 %"], [0.75, "75 %"], [0.1, "10 %"], [0.2, "20 %"], [0.05, "5 %"]]); return aufgabe(`${zahl(z[0])} sind wie viel Prozent?`, z[1], [zahl(z[0]) + " %", (z[0] * 1000) + " %", (100 - z[0] * 100) + " %"]); },
    () => { const e = wahlAus([[3, 1000], [4, 10000], [5, 100000], [6, 1000000]]); return aufgabe(`10${["", "", "²", "³", "⁴", "⁵", "⁶"][e[0]]} = ?`, e[1].toLocaleString("de-DE"), [(e[1] / 10).toLocaleString("de-DE"), (e[0] * 10).toLocaleString("de-DE"), (e[1] * 10).toLocaleString("de-DE")]); },
    () => { const a = zuf(2, 9), b = zuf(2, 9); return aufgabe(`(${a} + ${b})² = ?`, (a + b) ** 2, [a * a + b * b, 2 * (a + b), (a + b) ** 2 + 1]); },
    () => { const z = zuf(3, 8), w = zuf(2, 4) * z; return aufgabe(`${w} Schüler, Verhältnis Mädchen : Jungen = 1 : ${w / z - 1}. Wie viele Mädchen?`, z, [w / z, w - z, z + 1]); }
);

/* Deutsch: Aufgaben aus Wortlisten (jede Frage zieht neue Wörter) */
const WL = {
    der: ["Hund", "Baum", "Tisch", "Ball", "Apfel", "Stuhl", "Mond", "Vogel", "Hut", "Schuh", "Fisch", "Igel", "Bär", "Löffel", "Zug", "Schrank", "Teller", "Garten", "Käse", "Regen", "Wald", "Frosch", "Turm", "Brief", "Kuchen", "Schlüssel", "Rucksack", "Pinsel", "Hase", "Esel"],
    die: ["Katze", "Sonne", "Blume", "Maus", "Tasse", "Lampe", "Tür", "Uhr", "Banane", "Gabel", "Kerze", "Hose", "Brille", "Schule", "Ente", "Wolke", "Biene", "Schere", "Tasche", "Nase", "Puppe", "Tomate", "Gurke", "Ziege", "Krone", "Flasche", "Mütze", "Feder", "Leiter", "Schnecke"],
    das: ["Haus", "Auto", "Bett", "Buch", "Pferd", "Schaf", "Ei", "Fenster", "Brot", "Glas", "Heft", "Schiff", "Zelt", "Messer", "Kissen", "Rad", "Bild", "Kind", "Tor", "Seil", "Nest", "Lineal", "Sofa", "Krokodil", "Eis", "Boot", "Huhn", "Herz", "Spiel", "Flugzeug"],
    silben: [["Ball", 1], ["Hund", 1], ["Maus", 1], ["Zug", 1], ["Hase", 2], ["Sonne", 2], ["Tasche", 2], ["Kerze", 2], ["Fenster", 2], ["Banane", 3], ["Tomate", 3], ["Giraffe", 3], ["Elefant", 3], ["Kartoffel", 3], ["Schokolade", 4], ["Marmelade", 4], ["Fahrradhelm", 3], ["Lokomotive", 5], ["Krokodil", 3], ["Erdbeere", 3], ["Kindergarten", 4], ["Schmetterling", 3], ["Schneemann", 2], ["Regenbogen", 4], ["Igel", 2], ["Ameise", 3], ["Badewanne", 4], ["Wasser", 2], ["Pinguin", 3], ["Zitrone", 3]],
    reim: [["Haus", "Maus"], ["Hund", "Mund"], ["Tasche", "Flasche"], ["Baum", "Traum"], ["Nase", "Hase"], ["Kanne", "Tanne"], ["Hose", "Rose"], ["Schuh", "Kuh"], ["Stein", "Bein"], ["Fisch", "Tisch"], ["Wal", "Schal"], ["Katze", "Tatze"], ["Ziege", "Fliege"], ["Glocke", "Socke"], ["Kopf", "Topf"], ["Sand", "Hand"], ["Bett", "Brett"], ["Eis", "Kreis"], ["Kerze", "Herz"], ["Stern", "Kern"], ["Buch", "Tuch"], ["Igel", "Spiegel"], ["Wand", "Strand"], ["Zelt", "Geld"]],
    gegenteil: [["groß", "klein"], ["laut", "leise"], ["hell", "dunkel"], ["warm", "kalt"], ["schnell", "langsam"], ["alt", "neu"], ["voll", "leer"], ["dick", "dünn"], ["nass", "trocken"], ["hoch", "tief"], ["stark", "schwach"], ["früh", "spät"], ["lang", "kurz"], ["oben", "unten"], ["hart", "weich"], ["fröhlich", "traurig"], ["mutig", "ängstlich"], ["schwer", "leicht"], ["sauber", "schmutzig"], ["fleißig", "faul"], ["süß", "sauer"], ["innen", "außen"], ["teuer", "billig"], ["breit", "schmal"]],
    ober: [["Obst", ["Apfel", "Birne", "Kirsche", "Banane", "Pflaume"]], ["Gemüse", ["Gurke", "Möhre", "Erbse", "Paprika", "Lauch"]], ["Tiere", ["Hund", "Katze", "Pferd", "Igel", "Fuchs"]], ["Möbel", ["Tisch", "Stuhl", "Schrank", "Bett", "Sofa"]],
           ["Kleidung", ["Hose", "Jacke", "Mütze", "Rock", "Pullover"]], ["Fahrzeuge", ["Auto", "Bus", "Zug", "Fahrrad", "Roller"]], ["Blumen", ["Rose", "Tulpe", "Nelke", "Veilchen", "Lilie"]], ["Werkzeug", ["Hammer", "Säge", "Zange", "Bohrer", "Feile"]]],
    verben: ["laufen", "springen", "malen", "lesen", "schreiben", "singen", "lachen", "spielen", "tanzen", "rufen", "bauen", "essen", "trinken", "schwimmen", "klettern", "rechnen", "kochen", "werfen", "fangen", "schlafen", "träumen", "helfen", "denken", "fahren"],
    adjektive: ["rot", "groß", "lustig", "leise", "schnell", "müde", "hungrig", "warm", "bunt", "freundlich", "mutig", "nass", "weich", "klug", "frech", "ehrlich", "glücklich", "langsam", "stark", "dunkel"],
    nomen: ["Tisch", "Freund", "Schule", "Garten", "Sonne", "Hund", "Mut", "Pause", "Lehrerin", "Fahrrad", "Wolke", "Ferien", "Angst", "Zimmer", "Stadt", "Brot", "Spiel", "Wald", "Glück", "Fenster"],
    mehrzahl: [["Baum", "Bäume", "Baume"], ["Maus", "Mäuse", "Mause"], ["Buch", "Bücher", "Buchs"], ["Apfel", "Äpfel", "Apfeln"], ["Haus", "Häuser", "Hause"], ["Kind", "Kinder", "Kinds"], ["Hand", "Hände", "Hands"], ["Fuß", "Füße", "Fußen"], ["Ei", "Eier", "Eis"], ["Blatt", "Blätter", "Blatte"], ["Zahn", "Zähne", "Zahns"], ["Glas", "Gläser", "Glase"], ["Vogel", "Vögel", "Vogels"], ["Wurm", "Würmer", "Wurme"], ["Rad", "Räder", "Rads"], ["Nuss", "Nüsse", "Nussen"], ["Stuhl", "Stühle", "Stuhls"], ["Gans", "Gänse", "Ganse"], ["Dorf", "Dörfer", "Dorfe"], ["Topf", "Töpfe", "Topfs"], ["Frau", "Frauen", "Fraue"], ["Tag", "Tage", "Täge"], ["Hemd", "Hemden", "Hemde"], ["Zug", "Züge", "Zuge"]],
    praet: [["gehen", "ging", "gehte"], ["laufen", "lief", "laufte"], ["singen", "sang", "singte"], ["schreiben", "schrieb", "schreibte"], ["bringen", "brachte", "bringte"], ["trinken", "trank", "trinkte"], ["essen", "aß", "esste"], ["sehen", "sah", "sehte"], ["fahren", "fuhr", "fahrte"], ["kommen", "kam", "kommte"], ["finden", "fand", "findete"], ["schwimmen", "schwamm", "schwimmte"], ["springen", "sprang", "springte"], ["lesen", "las", "leste"], ["geben", "gab", "gebte"], ["nehmen", "nahm", "nehmte"], ["denken", "dachte", "denkte"], ["fliegen", "flog", "fliegte"], ["rufen", "rief", "rufte"], ["sitzen", "saß", "sitzte"], ["stehen", "stand", "stehte"], ["schlafen", "schlief", "schlafte"], ["werfen", "warf", "werfte"], ["helfen", "half", "helfte"]],
    schreib12: [["Mama", "Mamma"], ["Sofa", "Sohfa"], ["Hose", "Hohse"], ["Nase", "Nahse"], ["Limo", "Lihmo"], ["Igel", "Iegel"], ["Rose", "Rohse"], ["Tomate", "Tommate"], ["Esel", "Ehsel"], ["Lama", "Lamma"], ["Dose", "Dohse"], ["Tafel", "Taffel"], ["Name", "Nahme"], ["Wolke", "Wolcke"], ["Sonne", "Sone"], ["Puppe", "Pupe"], ["Mond", "Mont"], ["Hund", "Hunt"], ["Bus", "Buss"], ["Ofen", "Ofn"]],
    schreib34: [["Fahrrad", "Farrad"], ["Vogel", "Fogel"], ["Fenster", "Fänster"], ["Schiff", "Schif"], ["Ziege", "Zige"], ["Stuhl", "Stul"], ["Spiegel", "Schpiegel"], ["Wald", "Walt"], ["Käfer", "Kefer"], ["Bäume", "Beume"], ["Sommer", "Somer"], ["Kiste", "Kieste"], ["Biene", "Bine"], ["Hexe", "Hechse"], ["Zahn", "Zan"], ["Glück", "Glük"], ["Katze", "Kaze"], ["Pferd", "Pfert"], ["Mädchen", "Medchen"], ["König", "Könich"], ["Straße", "Strase"], ["Brücke", "Brüke"], ["Tier", "Tir"], ["Hand", "Hant"], ["fliegen", "fligen"], ["Gras", "Graß"], ["Sturm", "Schturm"], ["Wiese", "Wise"], ["Häuser", "Heuser"], ["Uhr", "Ur"]],
    auslaut: [["Hund", "d", "Hunde"], ["Wald", "d", "Wälder"], ["Kind", "d", "Kinder"], ["Bild", "d", "Bilder"], ["Zwerg", "g", "Zwerge"], ["Berg", "g", "Berge"], ["Korb", "b", "Körbe"], ["Dieb", "b", "Diebe"], ["Zug", "g", "Züge"], ["Rad", "d", "Räder"], ["Pferd", "d", "Pferde"], ["Brot", "t", "Brote"], ["Blatt", "t", "Blätter"], ["Stab", "b", "Stäbe"], ["Weg", "g", "Wege"], ["Mund", "d", "Münder"], ["Hut", "t", "Hüte"], ["Sieb", "b", "Siebe"]],
    eae: [["Bäume", "Baum"], ["Hände", "Hand"], ["Äpfel", "Apfel"], ["Gläser", "Glas"], ["Räder", "Rad"], ["Wälder", "Wald"], ["Häuser", "Haus"], ["Bäcker", "backen"], ["Läufer", "laufen"], ["Träume", "Traum"], ["Mäuse", "Maus"], ["Kälte", "kalt"], ["länger", "lang"], ["Blätter", "Blatt"]],
    zusammen: [["Haus", "Tür", "Haustür"], ["Schnee", "Mann", "Schneemann"], ["Sonne", "Blume", "Sonnenblume"], ["Fuß", "Ball", "Fußball"], ["Apfel", "Baum", "Apfelbaum"], ["Schul", "Tasche", "Schultasche"], ["Regen", "Schirm", "Regenschirm"], ["Zahn", "Bürste", "Zahnbürste"], ["Spiel", "Platz", "Spielplatz"], ["Hand", "Schuh", "Handschuh"], ["Feuer", "Wehr", "Feuerwehr"], ["Kinder", "Garten", "Kindergarten"], ["Vogel", "Nest", "Vogelnest"], ["Bett", "Decke", "Bettdecke"]],
    steig: [["klein", "kleiner", "am kleinsten"], ["schnell", "schneller", "am schnellsten"], ["alt", "älter", "am ältesten"], ["warm", "wärmer", "am wärmsten"], ["hoch", "höher", "am höchsten"], ["lang", "länger", "am längsten"], ["jung", "jünger", "am jüngsten"], ["stark", "stärker", "am stärksten"], ["nah", "näher", "am nächsten"], ["gern", "lieber", "am liebsten"], ["kurz", "kürzer", "am kürzesten"], ["dick", "dicker", "am dicksten"]],
    fremd: [["Biografie", "Lebensbeschreibung", "Zeitungsartikel", "Gedicht"], ["Experiment", "Versuch", "Erfindung", "Vortrag"], ["Prognose", "Vorhersage", "Rückblick", "Meinung"], ["Kompromiss", "Einigung", "Streit", "Befehl"], ["Initiative", "eigener Anstoß", "Pause", "Zufall"], ["Konsequenz", "Folge", "Ursache", "Frage"], ["Kritik", "Beurteilung", "Lob", "Frage"], ["Ignorieren", "nicht beachten", "loben", "ärgern"], ["Respekt", "Achtung", "Angst", "Neid"], ["Fazit", "Ergebnis", "Anfang", "Beispiel"], ["Hypothese", "Vermutung", "Beweis", "Regel"], ["Perspektive", "Sichtweise", "Ziel", "Grund"], ["Information", "Auskunft", "Meinung", "Gerücht"], ["Diskussion", "Gespräch", "Streit", "Vortrag"]],
    synonym: [["schnell", "rasch", "laut", "spät"], ["schön", "hübsch", "teuer", "nett"], ["sprechen", "reden", "hören", "rennen"], ["beginnen", "anfangen", "aufhören", "warten"], ["schauen", "gucken", "hören", "fühlen"], ["froh", "glücklich", "müde", "mutig"], ["klug", "schlau", "stark", "groß"], ["Pferd", "Ross", "Rind", "Reh"], ["rennen", "laufen", "liegen", "lesen"], ["leise", "still", "langsam", "hell"], ["Furcht", "Angst", "Wut", "Freude"], ["einkaufen", "besorgen", "verkaufen", "verlieren"]],
};
const abc = w => w.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
const artikelVon = w => ["der", "die", "das"].find(a => WL[a].includes(w));
const DGEN = {
  "12": [
    () => { const a = wahlAus(["der", "die", "das"]), w = wahlAus(WL[a]); return D(`Welcher Artikel passt? … ${w}`, a, ...["der", "die", "das"].filter(x => x !== a)); },
    () => { const [w, n] = wahlAus(WL.silben.filter(x => x[1] <= 3)); return D(`Wie viele Silben hat „${w}“?`, String(n), String(n + 1), String(n === 1 ? 3 : n - 1)); },
    () => { const [a, b] = wahlAus(WL.reim), andere = misch(WL.reim.filter(x => x[0] !== a)).slice(0, 2).map(x => x[1]); return D(`Was reimt sich auf „${a}“?`, b, ...andere); },
    () => { const w = wahlAus([...WL.der, ...WL.die, ...WL.das].filter(x => /^[A-ZÄÖÜ][a-zäöüß]+$/.test(x) && !/^(Sch|Ch|Pf|Qu|Ei|Au|Eu|St|Sp)/.test(x)));
            const k = { B: ["P", "D"], P: ["B", "T"], D: ["T", "B"], T: ["D", "K"], G: ["K", "J"], K: ["G", "C"], F: ["V", "W"], V: ["F", "W"], W: ["V", "F"], M: ["N", "W"], N: ["M", "H"], E: ["Ä", "I"], I: ["E", "J"], Ä: ["E", "A"], S: ["Z", "C"], Z: ["S", "C"], L: ["I", "R"], R: ["L", "N"], H: ["N", "K"], A: ["E", "O"], O: ["U", "A"], U: ["O", "Ü"], Ü: ["U", "I"], Ö: ["O", "E"], J: ["G", "I"] }[w[0]] || ["P", "T"];
            return D(`Mit welchem Buchstaben beginnt „${w}“?`, w[0], ...k); },
    () => { const w = wahlAus([...WL.der, ...WL.die, ...WL.das].filter(x => x.length <= 6)); const e = w[w.length - 1].toUpperCase();
            const f = misch(["E", "N", "T", "L", "R", "S", "D"].filter(x => x !== e)).slice(0, 2); return D(`Mit welchem Buchstaben endet „${w}“?`, e, ...f); },
    () => { const n = wahlAus(WL.nomen.slice(0, 12)), v = wahlAus(WL.verben), a = wahlAus(WL.adjektive); return D("Welches Wort ist ein Nomen (Namenwort)?", n, v, a); },
    () => { const n = wahlAus(WL.nomen.slice(0, 12)), v = wahlAus(WL.verben), a = wahlAus(WL.adjektive); return D("Welches Wort schreibt man groß?", n, v, a); },
    () => { const v = wahlAus(WL.verben), n = wahlAus(WL.nomen), a = wahlAus(WL.adjektive); return D("Welches Wort ist ein Tuwort (Verb)?", v, n, a); },
    () => { const [r, f] = wahlAus(WL.schreib12); const f2 = r.length > 3 ? r.slice(0, -1) + r.slice(-1).toUpperCase() === r ? r + "e" : r.toLowerCase() : r + "e"; return D("Welches Wort ist richtig geschrieben?", r, f, f2 === r ? r + "h" : f2); },
    () => { const [a, b] = wahlAus(WL.gegenteil.slice(0, 16)), f = misch(WL.gegenteil.filter(x => x[0] !== a)).slice(0, 2).map(x => x[1]); return D(`Was ist das Gegenteil von „${a}“?`, b, ...f); },
    () => { const w = misch([...WL.der, ...WL.die].filter(x => x.length <= 6)).slice(0, 3), s = w.slice().sort((x, y) => abc(x) < abc(y) ? -1 : 1); return D(`Welches Wort steht im ABC ganz vorne: ${w.join(", ")}?`, s[0], s[1], s[2]); },
    () => { const w = wahlAus([...WL.der, ...WL.die, ...WL.das].filter(x => x.length >= 3 && x.length <= 7 && !/(sch|ch|ei|au|eu|ie|ck|pf)/i.test(x))); return D(`Wie viele Buchstaben hat „${w}“?`, String(w.length), String(w.length + 1), String(w.length - 1)); },
    () => { const [o, l] = wahlAus(WL.ober.slice(0, 6)), [, fremd] = wahlAus(WL.ober.filter(x => x[0] !== o)); const drin = misch(l).slice(0, 2); return D(`Was passt NICHT zu: ${o}?`, wahlAus(fremd), ...drin); },
    () => { const s = wahlAus(["Lena spielt im Garten", "Tim hat einen Hund", "Wie heißt du", "Die Sonne scheint", "Wo ist mein Ball", "Hast du Hunger", "Ich male ein Bild", "Kommst du mit"]); const r = /^(Wie|Wo|Hast|Kommst)/.test(s) ? "?" : "."; return D(`Welches Zeichen kommt ans Ende? „${s}_“`, r, r === "?" ? "." : "?", ","); }
  ],
  "34": [
    () => { const pool = [["Nomen", WL.nomen], ["Verb", WL.verben], ["Adjektiv", WL.adjektive]], [r, l] = wahlAus(pool); return D(`Welche Wortart ist „${wahlAus(l)}“?`, r, ...["Nomen", "Verb", "Adjektiv"].filter(x => x !== r)); },
    () => { const [e, m, f] = wahlAus(WL.mehrzahl), f2 = m.endsWith("er") ? m.slice(0, -2) + "en" : m + "n"; return D(`Was ist die Mehrzahl von „${e}“?`, m, f, f2 === m ? m + "s" : f2); },
    () => { const [inf, p, f] = wahlAus(WL.praet), n = wahlAus(KINDER); const f2 = p.endsWith("te") ? p.slice(0, -2) : p + "te"; return D(`Heute will ${n} ${inf}. Gestern … ${n}.`, p, f, f2); },
    () => { const [r, f] = wahlAus(WL.schreib34), f2 = r.replace(/([aeiouäöü])/i, "$1h"); return D("Welches Wort ist richtig geschrieben?", r, f, f2 === r || f2 === f ? r + "e" : f2); },
    () => { const [w, b, v] = wahlAus(WL.auslaut), f = { d: "t", t: "d", g: "k", b: "p" }[b]; return D(`${w.slice(0, -1)}_ – Was gehört in die Lücke? (Tipp: verlängere!)`, b, f, wahlAus(["d", "t", "g", "k", "b", "p"].filter(x => x !== b && x !== f))); },
    () => { const [w, s] = wahlAus(WL.eae), luecke = w.replace(/[äÄ]/, "_"); return D(`${luecke} – ä oder e?`, "ä", "e", "ö"); },
    () => { const [a, b, r] = wahlAus(WL.zusammen); return D(`${a} + ${b} = ?`, r, a + " " + b, (a + b).toLowerCase() === r.toLowerCase() ? b + a.toLowerCase() : a + b.toLowerCase()); },
    () => { const [g, k, s] = wahlAus(WL.steig); return Math.random() < .5 ? D(`${g} – ${k} – …`, s, "am " + k, "am meisten " + g) : D(`${g} – … – ${s}`, k, "mehr " + g, k + "er"); },
    () => { const [a, b] = wahlAus(WL.gegenteil), f = misch(WL.gegenteil.filter(x => x[0] !== a && x[1] !== b)).slice(0, 2).map(x => x[1]); return D(`Gegenteil von „${a}“?`, b, ...f); },
    () => { const [w, r, f1, f2] = wahlAus(WL.synonym); return D(`Welches Wort bedeutet fast dasselbe wie „${w}“?`, r, f1, f2); },
    () => { const w = misch([...WL.der, ...WL.die, ...WL.das]).filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i).slice(0, 4), s = w.slice().sort((x, y) => abc(x) < abc(y) ? -1 : 1);
            return D(`Welches Wort kommt im ABC zuletzt: ${w.join(", ")}?`, s[3], s[0], s[1]); },
    () => { const w = misch(WL.der.concat(WL.die)).filter(x => x.length > 3).slice(0, 3), s = w.slice().sort((x, y) => abc(x) < abc(y) ? -1 : 1); return w[0][0] === w[1][0] || w[1][0] === w[2][0] ? D(`Welches Wort steht im Wörterbuch zuerst: ${w.join(", ")}?`, s[0], s[1], s[2]) : D(`Welches Wort steht im Wörterbuch zuerst: ${w.join(", ")}?`, s[0], s[1], s[2]); },
    () => { const [o, l] = wahlAus(WL.ober), drin = misch(l).slice(0, 3), andere = WL.ober.filter(x => x[0] !== o).map(x => x[0]); return D(`Oberbegriff für ${drin.join(", ")}?`, o, ...misch(andere).slice(0, 2)); },
    () => { const n = wahlAus(KINDER), s = wahlAus([["sagt", "Komm mit!"], ["ruft", "Pass auf!"], ["fragt", "Kommst du mit?"], ["flüstert", "Ich habe ein Geheimnis."]]); return D(`Wo stehen die Redezeichen richtig?`, `${n} ${s[0]}: „${s[1]}“`, `${n} „${s[0]}: ${s[1]}“`, `„${n} ${s[0]}“: ${s[1]}`); },
    () => { const [v, p, f] = wahlAus([["laufen", "läuft", "lauft"], ["fahren", "fährt", "fahrt"], ["schlafen", "schläft", "schlaft"], ["essen", "isst", "esst"], ["lesen", "liest", "lest"], ["helfen", "hilft", "helft"], ["werfen", "wirft", "werft"], ["fangen", "fängt", "fangt"], ["sehen", "sieht", "seht"], ["geben", "gibt", "gebt"], ["nehmen", "nimmt", "nehmt"], ["tragen", "trägt", "tragt"]]); const n = wahlAus(KINDER);
            return D(`Heute … ${n} gern. (${v})`, p, f, v); }
  ],
  "56": [
    () => { const [inf, p] = wahlAus(WL.praet), n = wahlAus(KINDER), z = wahlAus([[`${n} ${p}.`, "Präteritum"], [`${n} wird ${inf}.`, "Futur I"]]); return D(`„${z[0]}“ Welche Zeitform?`, z[1], ...["Präsens", "Perfekt", "Präteritum", "Futur I"].filter(x => x !== z[1]).slice(0, 2)); },
    () => { const s = wahlAus([["Ich glaube, … du recht hast.", "dass"], ["Das Spiel, … wir spielen, ist neu.", "das"], ["Es ist schön, … du da bist.", "dass"], ["Siehst du das Haus, … dort steht?", "das"], ["Ich weiß, … er kommt.", "dass"], ["Das Pferd, … dort grast, ist alt.", "das"], ["Sie hofft, … es klappt.", "dass"], ["Das Lied, … sie singt, kenne ich.", "das"]]); return D(s[0], s[1], s[1] === "das" ? "dass" : "das", "was"); },
    () => { const [inf] = wahlAus(WL.praet), n = wahlAus(KINDER), w = wahlAus(["Präsens", "Präteritum", "Perfekt", "Futur I"]); const f = { Präsens: "Präteritum", Präteritum: "Perfekt", Perfekt: "Präsens", "Futur I": "Perfekt" }; return D(`Welche Zeitform beschreibt, was in der Zukunft passiert?`, "Futur I", "Perfekt", "Präteritum"); },
    () => { const s = wahlAus([["Der Hund", "Der Hund jagt die Katze."], ["Die Kinder", "Die Kinder spielen im Hof."], ["Mein Bruder", "Mein Bruder kauft ein Buch."], ["Lena", "Gestern hat Lena gewonnen."], ["Der Bus", "Um acht Uhr kommt der Bus."]]); const t = s[1].replace(/\.$/, "").split(" "); const f = misch(t.filter(x => !s[0].split(" ").includes(x) && !/^(der|die|das|ein|im|um)$/i.test(x))).slice(0, 2);
            return D(`„${s[1]}“ Was ist das Subjekt?`, s[0], ...f); },
    () => { const s = wahlAus([["Ich helfe dem Mann.", "dem Mann", "Dativ"], ["Ich sehe den Mann.", "den Mann", "Akkusativ"], ["Das Auto des Mannes ist rot.", "des Mannes", "Genitiv"], ["Wir danken der Lehrerin.", "der Lehrerin", "Dativ"], ["Ich suche meinen Schlüssel.", "meinen Schlüssel", "Akkusativ"], ["Er gibt dem Kind ein Eis.", "dem Kind", "Dativ"], ["Sie liest einen Krimi.", "einen Krimi", "Akkusativ"]]);
            return D(`„${s[0]}“ – In welchem Fall steht „${s[1]}“?`, s[2], ...["Nominativ", "Genitiv", "Dativ", "Akkusativ"].filter(x => x !== s[2]).slice(0, 2)); },
    () => { const p = wahlAus([["Fuß", "Fuss"], ["Straße", "Strasse"], ["Wasser", "Waßer"], ["Klasse", "Klaße"], ["gießen", "giesen"], ["Schloss", "Schloß"], ["groß", "gross"], ["Fluss", "Fluß"], ["Kuss", "Kuß"], ["heißen", "heissen"], ["Gruß", "Gruss"], ["müssen", "müßen"], ["Spaß", "Spass"], ["Biss", "Biß"]]); const k = [p[0].replace(/ß|ss/, "s"), p[0].replace(/ie/, "i"), p[0].replace(/([aeiouäöü])/, "$1h")].find(x => x !== p[0] && x !== p[1]); return D("Welches Wort ist richtig geschrieben?", p[0], p[1], k); },
    () => { const w = wahlAus([["unter", "Präposition"], ["weil", "Konjunktion"], ["wir", "Pronomen"], ["neben", "Präposition"], ["aber", "Konjunktion"], ["ihr", "Pronomen"], ["hinter", "Präposition"], ["obwohl", "Konjunktion"], ["sie", "Pronomen"], ["zwischen", "Präposition"], ["und", "Konjunktion"], ["mich", "Pronomen"]]); return D(`Welche Wortart ist „${w[0]}“?`, w[1], ...["Präposition", "Konjunktion", "Pronomen", "Adverb"].filter(x => x !== w[1]).slice(0, 2)); },
    () => { const [w, r, f1, f2] = wahlAus(WL.synonym); return D(`Synonym für „${w}“?`, r, f1, f2); },
    () => { const [w, r, f1, f2] = wahlAus(WL.fremd.slice(0, 8)); return D(`Was bedeutet „${w}“?`, r, f1, f2); },
    () => { const [a, b, r] = wahlAus(WL.zusammen); return D(`Was ist das Grundwort von „${r}“? (Es bestimmt den Artikel.)`, b, a, wahlAus(WL.zusammen.filter(x => x[1] !== b && x[0] !== a))[1]); },
    () => { const s = wahlAus([["Wörtliche Rede", "Er sagt: „Ich komme.“"], ["Aufforderung", "Komm sofort her!"], ["Fragesatz", "Kommst du heute?"], ["Aussagesatz", "Ich komme heute."]]); return D(`„${s[1]}“ – Was ist das?`, s[0], ...["Wörtliche Rede", "Aufforderung", "Fragesatz", "Aussagesatz"].filter(x => x !== s[0]).slice(0, 2)); },
    () => { const w = wahlAus([["das Laufen", "Nomen"], ["beim Spielen", "Nomen"], ["zum Lesen", "Nomen"], ["wir laufen", "Verb"], ["sie spielen", "Verb"], ["ihr lest", "Verb"]]); return D(`„${w[0]}“ – Ist das unterstrichene Wort hier Nomen oder Verb?`, w[1], w[1] === "Nomen" ? "Verb" : "Nomen", "Adjektiv"); }
  ],
  "79": [
    () => { const s = wahlAus([["Ich komme mit", "wenn du willst", "wenn"], ["Er lernt", "damit er die Prüfung schafft", "damit"], ["Wir gehen raus", "obwohl es regnet", "obwohl"], ["Sie lacht", "weil der Witz gut ist", "weil"], ["Ich weiß nicht", "ob er kommt", "ob"], ["Er rennt", "als ob es brennt", "als"]]); return D(`Wo fehlt das Komma? „${s[0]} ${s[1]}.“`, `vor „${s[2]}“`, `nach „${s[2]}“`, `am Satzende`); },
    () => { const [w, r, f1, f2] = wahlAus(WL.fremd); return D(`Was bedeutet „${w}“?`, r, f1, f2); },
    () => { const s = wahlAus([["Der Brief wird geschrieben.", "Passiv"], ["Das Haus wurde gebaut.", "Passiv"], ["Die Tür wird geöffnet.", "Passiv"], ["Paul schreibt den Brief.", "Aktiv"], ["Die Firma baut das Haus.", "Aktiv"], ["Der Hund wurde gefüttert.", "Passiv"]]); return D(`„${s[0]}“ – Aktiv oder Passiv?`, s[1], s[1] === "Aktiv" ? "Passiv" : "Aktiv", "Konjunktiv"); },
    () => { const s = wahlAus([["Er sagt, er … müde.", "sei", "ist"], ["Sie meint, sie … keine Zeit.", "habe", "hat"], ["Er behauptet, er … das nicht.", "wisse", "weiß"], ["Sie sagt, sie … morgen.", "komme", "kommt"], ["Er erklärt, er … gern.", "lese", "liest"]]); return D(`Indirekte Rede (Konjunktiv I): ${s[0]}`, s[1], s[2], s[1] + "n"); },
    () => { const p = wahlAus([["Rhythmus", "Rythmus"], ["Standard", "Standart"], ["endgültig", "entgültig"], ["nämlich", "nähmlich"], ["wahrscheinlich", "warscheinlich"], ["Reparatur", "Reperatur"], ["Maschine", "Maschiene"], ["seit Montag", "seid Montag"], ["Ihr seid toll.", "Ihr seit toll."], ["interessant", "interresant"], ["Gebühr", "Gebür"], ["tolerant", "tollerant"], ["Kandidat", "Kanditat"], ["Atmosphäre", "Athmosphäre"], ["Lizenz", "Lizens"]]);
            return D("Was ist richtig geschrieben?", p[0], p[1], p[0].replace(/[aeiou]/, m => m + m)); },
    () => { const s = wahlAus([["beim Lesen", "beim lesen"], ["etwas Schönes", "etwas schönes"], ["am Montagabend", "am Montag Abend"], ["Rad fahren", "radfahren"], ["das Beste", "das beste"], ["heute Morgen", "heute morgen"], ["zum Schwimmen", "zum schwimmen"], ["nichts Neues", "nichts neues"], ["im Allgemeinen", "im allgemeinen"]]); const k = [s[0][0].toUpperCase() + s[0].slice(1).toLowerCase(), s[0].toLowerCase(), s[0].replace(" ", "")].find(x => x !== s[0] && x !== s[1]); return D("Welche Schreibung ist richtig?", s[0], s[1], k); },
    () => { const s = wahlAus([["Metapher", "Er hat ein Herz aus Stein.", "Er ist so stark wie ein Bär."], ["Vergleich", "Sie ist schnell wie der Wind.", "Sie ist eine Rakete."], ["Personifikation", "Der Wind flüstert.", "Der Wind ist kalt."], ["Alliteration", "Milch macht müde Männer munter.", "Der Tag war lang."]]);
            return D(`Welches Stilmittel? „${s[1]}“`, s[0], ...["Metapher", "Vergleich", "Personifikation", "Alliteration"].filter(x => x !== s[0]).slice(0, 2)); },
    () => { const s = wahlAus([["Ich schenke meiner Mutter Blumen.", "Blumen", "meiner Mutter", "Akkusativobjekt"], ["Er gibt dem Hund einen Knochen.", "einen Knochen", "dem Hund", "Akkusativobjekt"], ["Sie hilft ihrem Bruder.", "ihrem Bruder", "sie", "Dativobjekt"], ["Wir zeigen den Gästen den Garten.", "den Gästen", "den Garten", "Dativobjekt"]]);
            return D(`„${s[0]}“ – Was ist das ${s[3]}?`, s[1], s[2], s[0].split(" ")[0]); },
    () => { const w = wahlAus([["Präambel", "Einleitung", "Schluss"], ["Resümee", "Zusammenfassung", "Einleitung"], ["These", "Behauptung", "Beleg"], ["Beleg", "Beweis für eine These", "Gegenargument"], ["Appell", "Aufforderung", "Bericht"]]); return D(`Was ist ein(e) „${w[0]}“?`, w[1], w[2], "Überschrift"); },
    () => { const [g, k, s] = wahlAus(WL.steig), n = wahlAus(KINDER); return D(`${n} ist … als sein Bruder.`, k, "mehr " + g, s.replace("am ", "")); }
  ]
};
Object.keys(DGEN).forEach(st => DEUTSCH[st].push(...DGEN[st]));

/* Nichts doppelt: zuletzt gestellte Fragen (auch über mehrere Spiele) werden übersprungen */
const ZULETZT_KEY = "lt-piraten-zuletzt";
let zuletzt = []; try { zuletzt = JSON.parse(localStorage.getItem(ZULETZT_KEY) || "[]"); } catch (x) {}
function neuGenug(q){
    if (zuletzt.includes(q.f + "|" + q.r)) return false;
    zuletzt.push(q.f + "|" + q.r); if (zuletzt.length > 150) zuletzt = zuletzt.slice(-150);
    try { localStorage.setItem(ZULETZT_KEY, JSON.stringify(zuletzt)); } catch (x) {}
    return true;
}
const VERRAET = /(Nomen|Namenwort|Wortart|groß|Tuwort|Verb)/;
const LABELS = /^(Nomen|Verb|Adjektiv|Präposition|Konjunktion|Pronomen|Adverb|Artikel)$/;
function neutral(q){
    if (!VERRAET.test(q.f) || /Grundwort|Subjekt|Zeitform/.test(q.f)) return q;
    const k = x => LABELS.test(x) || /\s/.test(x) ? x : x.toLowerCase();
    return { f: q.f.replace(/„([^“]+)“/g, (m, w) => LABELS.test(w) ? m : "„" + w.toLowerCase() + "“"), r: k(q.r), falsch: q.falsch.map(k) };
}
const holeD = st => { const x = ziehD[st](); return neutral(typeof x === "function" ? x() : x); };
const ziehD = {}; Object.keys(DEUTSCH).forEach(k => ziehD[k] = zieher(DEUTSCH[k]));
const ziehM = {}; Object.keys(MATHE).forEach(k => ziehM[k] = zieher(MATHE[k]));

/* ------------------------------------------------------------------
   Weitere Fächer: Sachunterricht/Bio & Erdkunde, Englisch,
   Allgemeinwissen, Medien & Informatik – je Klassenstufe
   ------------------------------------------------------------------ */
const W = {};
W.sach = {
  "12": [
    D("Wie viele Beine hat eine Spinne?", "8", "6", "10"), D("Wie viele Beine hat ein Käfer?", "6", "8", "4"),
    D("Welches Tier hält Winterschlaf?", "Igel", "Fuchs", "Reh"), D("Wie heißt ein junger Frosch?", "Kaulquappe", "Raupe", "Made"),
    D("Aus einer Raupe wird ein …", "Schmetterling", "Käfer", "Marienkäfer"), D("Welche Jahreszeit kommt nach dem Winter?", "Frühling", "Sommer", "Herbst"),
    D("Wann fallen die Blätter von den Bäumen?", "im Herbst", "im Frühling", "im Sommer"), D("Welches Tier legt Eier?", "Huhn", "Kuh", "Schaf"),
    D("Wie heißt das Junge vom Pferd?", "Fohlen", "Kalb", "Lamm"), D("Wie heißt das Junge von der Kuh?", "Kalb", "Fohlen", "Ferkel"),
    D("Wie heißt das Junge vom Schaf?", "Lamm", "Kalb", "Küken"), D("Womit riechst du?", "mit der Nase", "mit der Zunge", "mit den Ohren"),
    D("Womit schmeckst du?", "mit der Zunge", "mit der Nase", "mit den Augen"), D("Was wird aus Wasser, wenn es sehr kalt ist?", "Eis", "Dampf", "Nebel"),
    D("Wohin gehört eine Bananenschale?", "Biotonne", "Gelbe Tonne", "Papiertonne"), D("Wohin gehört ein Joghurtbecher?", "Gelbe Tonne", "Biotonne", "Papiertonne"),
    D("Wohin gehört eine alte Zeitung?", "Papiertonne", "Gelbe Tonne", "Biotonne"), D("Welcher Vogel kann nicht fliegen?", "Pinguin", "Amsel", "Spatz"),
    D("Wo geht die Sonne auf?", "im Osten", "im Westen", "im Norden"), D("Welche Nummer rufst du, wenn es brennt?", "112", "110", "111"),
    D("Wo wächst die Kartoffel?", "in der Erde", "am Baum", "am Strauch"), D("Womit klopft der Specht?", "mit dem Schnabel", "mit den Füßen", "mit den Flügeln"),
    D("Welches Tier hat einen Rüssel?", "Elefant", "Nashorn", "Nilpferd"), D("Bei welcher Ampelfarbe darfst du gehen?", "Grün", "Gelb", "Rot"),
    D("Was frisst eine Kuh?", "Gras", "Fleisch", "Fisch"), D("Welches Tier lebt im Wald?", "Reh", "Kamel", "Pinguin"),
    D("Wo baut die Biene ihre Waben?", "im Bienenstock", "im Nest am Boden", "in der Höhle"), D("Was brauchen Pflanzen zum Wachsen?", "Licht und Wasser", "Sand und Steine", "Dunkelheit und Kälte"),
    D("Wo hält der Bär seine Winterruhe?", "in einer Höhle", "in einem Nest", "im Wasser"), D("Welches Tier sammelt im Herbst Nüsse?", "Eichhörnchen", "Igel", "Maulwurf")
  ],
  "34": [
    D("Wie heißt die Hauptstadt von Deutschland?", "Berlin", "Hamburg", "München"), D("Wie heißt die Landeshauptstadt von Sachsen-Anhalt?", "Magdeburg", "Halle", "Dessau"),
    D("Welcher Fluss fließt durch Weißenfels?", "Saale", "Elbe", "Mulde"), D("Wie viele Bundesländer hat Deutschland?", "16", "12", "18"),
    D("Bei wie viel Grad gefriert Wasser?", "0 °C", "10 °C", "−10 °C"), D("Bei wie viel Grad kocht Wasser?", "100 °C", "50 °C", "200 °C"),
    D("Was braucht ein Feuer zum Brennen?", "Sauerstoff", "Kohlendioxid", "Wasserdampf"), D("Welches Tier ist ein Allesfresser?", "Wildschwein", "Reh", "Hase"),
    D("Wasser in der Pfütze verschwindet in der Sonne. Es …", "verdunstet", "schmilzt", "gefriert"), D("Welches Organ pumpt das Blut?", "Herz", "Lunge", "Leber"),
    D("Mit welchem Organ atmen wir?", "Lunge", "Magen", "Niere"), D("Wohin zeigt die Kompassnadel?", "nach Norden", "nach Süden", "nach Osten"),
    D("Was zeigt ein Thermometer an?", "Temperatur", "Luftdruck", "Windstärke"), D("Welcher Baum hat Nadeln?", "Fichte", "Buche", "Eiche"),
    D("Welche Früchte trägt die Eiche?", "Eicheln", "Bucheckern", "Kastanien"), D("Um welchen Stern kreist die Erde?", "Sonne", "Polarstern", "Mond"),
    D("Wie lange braucht die Erde für eine Runde um die Sonne?", "ein Jahr", "einen Tag", "einen Monat"), D("Wie lange braucht die Erde, um sich einmal zu drehen?", "einen Tag", "eine Woche", "ein Jahr"),
    D("Was zieht ein Magnet an?", "Eisen", "Kupfer", "Aluminium"), D("Welcher Stoff leitet Strom gut?", "Kupfer", "Holz", "Gummi"),
    D("Welches Tier ist kein Insekt?", "Spinne", "Ameise", "Biene"), D("Wie viele Beine hat ein Insekt?", "6", "8", "4"),
    D("Welches Tier ist ein Säugetier?", "Wal", "Hai", "Pinguin"), D("Was ist eine Fledermaus?", "Säugetier", "Vogel", "Insekt"),
    D("Was entsteht aus einer Blüte?", "Frucht", "Wurzel", "Blatt"), D("Auf welchem Kontinent liegt Deutschland?", "Europa", "Asien", "Afrika"),
    D("Welches Meer grenzt an Deutschland?", "Nordsee", "Mittelmeer", "Schwarzes Meer"), D("Wie heißt der höchste Berg Deutschlands?", "Zugspitze", "Brocken", "Feldberg"),
    D("Wie heißt der höchste Berg in Sachsen-Anhalt?", "Brocken", "Zugspitze", "Fichtelberg"), D("Welche Form hat das Stoppschild?", "achteckig", "rund", "dreieckig"),
    D("Welcher Fluss fließt durch Magdeburg?", "Elbe", "Saale", "Havel"), D("Wo wird das Essen zuerst zerkleinert?", "im Mund", "im Magen", "im Darm")
  ],
  "56": [
    D("Woraus bestehen alle Lebewesen?", "aus Zellen", "aus Fasern", "aus Kristallen"), D("Was stellen Pflanzen bei der Fotosynthese her?", "Zucker", "Salz", "Kalk"),
    D("Welches Gas geben Pflanzen bei Licht ab?", "Sauerstoff", "Kohlenstoffdioxid", "Stickstoff"), D("Wie viele Kammern hat das menschliche Herz?", "4", "2", "3"),
    D("Zu welcher Tierklasse gehört der Frosch?", "Amphibien", "Reptilien", "Fische"), D("Zu welcher Tierklasse gehört die Eidechse?", "Reptilien", "Amphibien", "Säugetiere"),
    D("Womit atmet ein Wal?", "mit der Lunge", "mit Kiemen", "über die Haut"), D("Welches Tier ist wechselwarm?", "Eidechse", "Hund", "Amsel"),
    D("Was tragen Insekten von Blüte zu Blüte?", "Pollen", "Samen", "Wurzeln"), D("Welche Blutzellen transportieren Sauerstoff?", "rote Blutkörperchen", "weiße Blutkörperchen", "Blutplättchen"),
    D("Wofür sind weiße Blutkörperchen da?", "Abwehr von Erregern", "Sauerstofftransport", "Wundverschluss"), D("Wo gelangen die Nährstoffe vor allem ins Blut?", "im Dünndarm", "im Magen", "in der Speiseröhre"),
    D("Welches ist das größte Organ des Menschen?", "Haut", "Leber", "Lunge"), D("Welches ist der größte Kontinent?", "Asien", "Afrika", "Nordamerika"),
    D("Welches ist der größte Ozean?", "Pazifik", "Atlantik", "Indischer Ozean"), D("Welche Linie teilt die Erde in Nord- und Südhalbkugel?", "Äquator", "Nullmeridian", "Wendekreis"),
    D("Durch welche Stadt verläuft der Nullmeridian?", "London", "Paris", "Berlin"), D("Wie heißt die Hauptstadt von Frankreich?", "Paris", "Lyon", "Marseille"),
    D("Wie heißt die Hauptstadt von Polen?", "Warschau", "Krakau", "Danzig"), D("Wie heißt die Hauptstadt von Österreich?", "Wien", "Salzburg", "Graz"),
    D("Wie heißt die Hauptstadt von Italien?", "Rom", "Mailand", "Venedig"), D("Wie heißt der höchste Berg der Alpen?", "Montblanc", "Matterhorn", "Zugspitze"),
    D("Maßstab 1 : 100 000 – 1 cm auf der Karte sind …", "1 km", "100 m", "10 km"), D("Auf welchem Kontinent liegt die Sahara?", "Afrika", "Asien", "Australien"),
    D("Welches Gebirge liegt in Sachsen-Anhalt?", "Harz", "Erzgebirge", "Schwarzwald"), D("Welcher Fluss fließt durch Köln?", "Rhein", "Main", "Elbe"),
    D("Wie nennt man Tiere mit Wirbelsäule?", "Wirbeltiere", "Weichtiere", "Gliederfüßer"), D("Wozu gehört die Schnecke?", "Weichtiere", "Insekten", "Würmer"),
    D("Wie viele Zähne hat ein Erwachsener (mit Weisheitszähnen)?", "32", "28", "24"), D("In welchem Teil der Pflanze wird Wasser aufgenommen?", "Wurzel", "Blatt", "Blüte")
  ],
  "79": [
    D("Wo ist die Erbinformation gespeichert?", "in der DNA", "im ATP", "im Hämoglobin"), D("Wie heißen die „Kraftwerke“ der Zelle?", "Mitochondrien", "Ribosomen", "Vakuolen"),
    D("Was haben Pflanzenzellen, Tierzellen aber nicht?", "Zellwand", "Zellmembran", "Zellkern"), D("Welches Hormon senkt den Blutzucker?", "Insulin", "Adrenalin", "Melatonin"),
    D("Welches Organ bildet Insulin?", "Bauchspeicheldrüse", "Leber", "Milz"), D("Welches Hormon wird bei Stress ausgeschüttet?", "Adrenalin", "Insulin", "Melatonin"),
    D("Was steht am Anfang jeder Nahrungskette?", "Produzenten", "Konsumenten", "Destruenten"), D("Wer zersetzt tote Lebewesen?", "Destruenten", "Produzenten", "Konsumenten"),
    D("Was erforschte Gregor Mendel?", "Vererbung", "Evolution", "Impfungen"), D("Wer begründete die Evolutionstheorie?", "Charles Darwin", "Gregor Mendel", "Robert Koch"),
    D("Wogegen wirken Antibiotika?", "gegen Bakterien", "gegen Viren", "gegen Allergien"), D("Wie heißt eine Nervenzelle?", "Neuron", "Nephron", "Alveole"),
    D("Wie heißen die Lungenbläschen?", "Alveolen", "Zotten", "Nephrone"), D("Welche Blutgruppe ist Universalspender?", "0 negativ", "AB positiv", "A negativ"),
    D("Welches Treibhausgas setzt der Mensch am meisten frei?", "Kohlenstoffdioxid", "Sauerstoff", "Stickstoff"), D("Wo entstehen die meisten Erdbeben?", "an Plattengrenzen", "an Flussmündungen", "in Wüsten"),
    D("Was sorgt für das milde Klima in Westeuropa?", "Golfstrom", "Monsun", "Passat"), D("Wie nennt man das Wetter im Durchschnitt über 30 Jahre?", "Klima", "Witterung", "Wetterlage"),
    D("In welcher Klimazone liegt Deutschland?", "gemäßigte Zone", "Tropen", "Subtropen"), D("Wie viele Einwohner hat Deutschland ungefähr?", "84 Millionen", "50 Millionen", "120 Millionen"),
    D("Welches Land hat die meisten Einwohner?", "Indien", "China", "USA"), D("Wie viele Mitgliedsstaaten hat die EU?", "27", "25", "30"),
    D("Wie heißt die Hauptstadt von Spanien?", "Madrid", "Barcelona", "Sevilla"), D("Wie heißt die Hauptstadt von Tschechien?", "Prag", "Brünn", "Pilsen"),
    D("Wie heißt die Hauptstadt der USA?", "Washington", "New York", "Los Angeles"), D("Wie heißt die Hauptstadt von Japan?", "Tokio", "Osaka", "Kyoto"),
    D("Was bewirkt eine Impfung?", "Sie trainiert die Abwehr", "Sie tötet alle Bakterien", "Sie ersetzt Blut"), D("Wie heißt die äußerste Schicht der Erde?", "Erdkruste", "Erdmantel", "Erdkern"),
    D("Welcher Teil des Auges stellt scharf?", "Linse", "Netzhaut", "Iris"), D("Wo liegt das Gleichgewichtsorgan?", "im Innenohr", "im Mittelohr", "in der Nase")
  ]
};
W.englisch = {
  "12": [
    ...[["dog", "Hund", "Katze", "Pferd"], ["cat", "Katze", "Hund", "Vogel"], ["bird", "Vogel", "Fisch", "Hase"], ["horse", "Pferd", "Kuh", "Schwein"],
        ["cow", "Kuh", "Pferd", "Schaf"], ["pig", "Schwein", "Kuh", "Hund"], ["red", "rot", "blau", "gelb"], ["blue", "blau", "grün", "rot"],
        ["green", "grün", "gelb", "blau"], ["yellow", "gelb", "grün", "rot"], ["black", "schwarz", "weiß", "braun"], ["white", "weiß", "schwarz", "grau"],
        ["brown", "braun", "schwarz", "grau"], ["one", "eins", "zwei", "drei"], ["two", "zwei", "zehn", "drei"], ["three", "drei", "acht", "zwei"],
        ["four", "vier", "fünf", "sechs"], ["five", "fünf", "vier", "neun"], ["six", "sechs", "sieben", "acht"], ["ten", "zehn", "zwei", "elf"],
        ["tree", "Baum", "Blume", "Haus"], ["car", "Auto", "Bus", "Fahrrad"], ["chair", "Stuhl", "Tisch", "Bett"], ["table", "Tisch", "Stuhl", "Schrank"],
        ["door", "Tür", "Fenster", "Dach"], ["window", "Fenster", "Tür", "Wand"], ["thank you", "danke", "bitte", "hallo"], ["please", "bitte", "danke", "tschüss"],
        ["goodbye", "tschüss", "hallo", "danke"], ["eyes", "Augen", "Ohren", "Haare"], ["ear", "Ohr", "Auge", "Mund"], ["juice", "Saft", "Milch", "Tee"]]
      .map(([e, r, a, b]) => D(`Was heißt „${e}“?`, r, a, b))
  ],
  "34": [
    D("Wie fragst du: Wie geht es dir?", "How are you?", "Who are you?", "Where are you?"), D("Wie fragst du: Wie alt bist du?", "How old are you?", "How are you old?", "What old are you?"),
    D("Was heißt „Donnerstag“?", "Thursday", "Tuesday", "Wednesday"), D("Was heißt „Mittwoch“?", "Wednesday", "Thursday", "Tuesday"),
    D("Was heißt „Dienstag“?", "Tuesday", "Thursday", "Sunday"), D("Was heißt „Weihnachten“?", "Christmas", "Easter", "Halloween"),
    D("Was heißt „Ostern“?", "Easter", "Christmas", "Birthday"), D("Was heißt „Herbst“?", "autumn", "spring", "summer"),
    D("Was heißt „Frühling“?", "spring", "summer", "autumn"), D("Was heißt „Küche“?", "kitchen", "bathroom", "bedroom"),
    D("Was heißt „Badezimmer“?", "bathroom", "bedroom", "kitchen"), D("Was heißt „Hose“?", "trousers", "shirt", "socks"),
    D("Was heißt „zwölf“?", "twelve", "twenty", "eleven"), D("Was heißt „zwanzig“?", "twenty", "twelve", "thirty"),
    D("Was heißt „elf“?", "eleven", "seven", "twelve"), D("Was heißt „Tante“?", "aunt", "uncle", "cousin"),
    D("Was heißt „Onkel“?", "uncle", "aunt", "grandpa"), D("„I like pizza.“ heißt …", "Ich mag Pizza.", "Ich esse Pizza.", "Ich koche Pizza."),
    D("„Can I go to the toilet, please?“ heißt …", "Darf ich bitte zur Toilette?", "Wo ist die Toilette?", "Ist die Toilette frei?"), D("„What's the time?“ heißt …", "Wie spät ist es?", "Was ist das?", "Wie heißt du?"),
    D("„Open your books.“ heißt …", "Öffnet eure Bücher.", "Schließt eure Bücher.", "Lest eure Bücher."), D("„Be quiet, please.“ heißt …", "Seid bitte leise.", "Steht bitte auf.", "Hört bitte zu."),
    D("He … a dog.", "has", "have", "is"), D("I … ten years old.", "am", "is", "are"), D("They … my friends.", "are", "is", "am"),
    D("Mehrzahl von „child“?", "children", "childs", "childes"), D("Gegenteil von „big“?", "small", "long", "tall"),
    D("Was heißt „hungry“?", "hungrig", "müde", "durstig"), D("Was heißt „tired“?", "müde", "hungrig", "traurig"), D("Was heißt „thirsty“?", "durstig", "hungrig", "müde")
  ],
  "56": [
    D("Vergangenheit von „go“?", "went", "goed", "gone"), D("Vergangenheit von „see“?", "saw", "seed", "seen"),
    D("Vergangenheit von „buy“?", "bought", "buyed", "brought"), D("Vergangenheit von „have“?", "had", "haved", "has"),
    D("She … to school every day.", "goes", "go", "going"), D("Yesterday I … football.", "played", "play", "plays"),
    D("Look! It …", "is raining", "rains", "rain"), D("Mehrzahl von „mouse“?", "mice", "mouses", "mices"),
    D("Mehrzahl von „foot“?", "feet", "foots", "feets"), D("Mehrzahl von „woman“?", "women", "womans", "womens"),
    D("good – … – best", "better", "gooder", "more good"), D("bad – worse – …", "the worst", "the baddest", "the worse"),
    D("big – … – biggest", "bigger", "more big", "biger"), D("„Do you like pizza?“ – Kurze Antwort:", "Yes, I do.", "Yes, I like.", "Yes, I am."),
    D("… do you live?", "Where", "What", "Who"), D("… is your birthday?", "When", "Where", "Who"),
    D("How … apples have you got?", "many", "much", "more"), D("Does he … tennis?", "play", "plays", "played"),
    D("„Ich habe Hunger.“ heißt …", "I'm hungry.", "I have hunger.", "I'm hunger."), D("„Ich bin zwölf.“ heißt …", "I'm twelve.", "I have twelve years.", "I'm twelve years."),
    D("„Viertel nach drei“ heißt …", "quarter past three", "quarter to three", "half past three"), D("„halb vier“ (3:30) heißt …", "half past three", "half past four", "quarter to four"),
    D("Was heißt „become“?", "werden", "bekommen", "bequem"), D("Was heißt „gift“?", "Geschenk", "Gift", "Feier"),
    D("Was heißt „chef“?", "Koch", "Chef", "Kellner"), D("„Handy“ auf britischem Englisch?", "mobile phone", "handy", "phone box"),
    D("There … two cats in the garden.", "are", "is", "be"), D("I … my homework now.", "am doing", "do", "does"),
    D("We didn't … the film.", "like", "liked", "likes"), D("Was heißt „library“?", "Bücherei", "Buchhandlung", "Labor")
  ],
  "79": [
    D("I have never … to London.", "been", "went", "go"), D("I've lived here … 2020.", "since", "for", "ago"),
    D("I've lived here … three years.", "for", "since", "ago"), D("If I … rich, I would travel.", "were", "am", "will be"),
    D("If it rains, we … at home.", "will stay", "would stay", "stayed"), D("The cake … by my mum yesterday.", "was made", "made", "is make"),
    D("The boy … lives next door is nice.", "who", "which", "whose"), D("The book … I'm reading is great.", "which", "who", "whose"),
    D("She sings …", "beautifully", "beautiful", "more beautiful"), D("He drives very …", "carefully", "careful", "care"),
    D("I enjoy …", "reading", "to read", "read"), D("„You mustn't do that.“ heißt …", "Du darfst das nicht.", "Du musst das nicht.", "Du solltest das."),
    D("„You needn't do that.“ heißt …", "Du musst das nicht.", "Du darfst das nicht.", "Du kannst das nicht."), D("Was heißt „eventually“?", "schließlich", "eventuell", "ewig"),
    D("Was heißt „actually“?", "eigentlich", "aktuell", "sofort"), D("Was heißt „sensible“?", "vernünftig", "sensibel", "empfindlich"),
    D("Was heißt „to borrow“?", "sich ausleihen", "verleihen", "besorgen"), D("It's cold, …?", "isn't it", "is it", "doesn't it"),
    D("You like pizza, …?", "don't you", "do you", "aren't you"), D("Look at those clouds! It … rain.", "is going to", "will to", "goes to"),
    D("Every morning she … coffee.", "drinks", "is drinking", "drink"), D("„Ich freue mich auf die Ferien.“", "I'm looking forward to the holidays.", "I'm happy on the holidays.", "I'm glad for the holidays."),
    D("„Ich habe recht.“", "I'm right.", "I have right.", "I have the right."), D("She said that she … tired.", "was", "were", "be"),
    D("I wish I … more time.", "had", "have", "will have"), D("He asked me where I …", "lived", "do live", "did live"),
    D("Was heißt „to apply for a job“?", "sich bewerben", "einen Job anwenden", "einen Job applaudieren"), D("Was heißt „brave“?", "mutig", "brav", "bravourös")
  ]
};
W.allgemein = {
  "12": [
    D("Wie viele Tage hat eine Woche?", "7", "6", "8"), D("Wann ist Nikolaus?", "6. Dezember", "24. Dezember", "1. Dezember"),
    D("Wann ist Heiligabend?", "24. Dezember", "25. Dezember", "6. Dezember"), D("Welche Farben hat die deutsche Flagge?", "Schwarz-Rot-Gold", "Schwarz-Weiß-Rot", "Blau-Weiß-Rot"),
    D("Was macht eine Bäckerin?", "Brot backen", "Autos reparieren", "Häuser bauen"), D("Wie viele Minuten hat eine Stunde?", "60", "100", "30"),
    D("Wie viele Stunden hat ein Tag?", "24", "12", "20"), D("Welches Instrument hat Tasten?", "Klavier", "Gitarre", "Trommel"),
    D("Welcher Monat ist der erste im Jahr?", "Januar", "Dezember", "März"), D("Wer schläft im Märchen 100 Jahre?", "Dornröschen", "Schneewittchen", "Rotkäppchen"),
    D("Wen trifft Rotkäppchen im Wald?", "den Wolf", "den Bären", "den Fuchs"), D("Wie viele Zwerge hat Schneewittchen?", "7", "5", "9"),
    D("Woraus ist das Haus der Hexe bei Hänsel und Gretel?", "aus Lebkuchen", "aus Stroh", "aus Glas"), D("Welches Fahrzeug fährt auf Schienen?", "Zug", "Bus", "Lastwagen"),
    D("Welches Tier ruft „Kikeriki“?", "Hahn", "Ente", "Gans"), D("In welcher Jahreszeit ist Weihnachten?", "im Winter", "im Herbst", "im Frühling"),
    D("Was macht eine Tierärztin?", "kranke Tiere behandeln", "Tiere verkaufen", "Tiere füttern"), D("Wie viele Monate hat ein Jahr?", "12", "10", "14"),
    D("Welcher Tag kommt nach Freitag?", "Samstag", "Donnerstag", "Sonntag"), D("Welcher Tag kommt vor Mittwoch?", "Dienstag", "Donnerstag", "Montag"),
    D("Wie heißt der Monat nach April?", "Mai", "März", "Juni"), D("Was zeigt eine Uhr?", "die Zeit", "das Wetter", "den Weg"),
    D("Wo landen Flugzeuge?", "am Flughafen", "am Bahnhof", "am Hafen"), D("Wer bringt die Briefe?", "die Post", "die Müllabfuhr", "die Feuerwehr")
  ],
  "34": [
    D("Wie viele Spieler einer Fußballmannschaft sind auf dem Feld?", "11", "10", "12"), D("Wie viele Ringe hat die olympische Flagge?", "5", "4", "6"),
    D("Wer sammelte „Hänsel und Gretel“?", "die Brüder Grimm", "Hans Christian Andersen", "Wilhelm Busch"), D("Wer erfand den Buchdruck mit beweglichen Buchstaben?", "Johannes Gutenberg", "Martin Luther", "Albert Einstein"),
    D("Was übersetzte Martin Luther ins Deutsche?", "die Bibel", "das Grundgesetz", "Märchen"), D("Wie viele Saiten hat eine Gitarre meistens?", "6", "4", "8"),
    D("Wie viele Tage hat ein Schaltjahr?", "366", "365", "364"), D("Welche Farbe entsteht aus Blau und Gelb?", "Grün", "Lila", "Orange"),
    D("Welche Farbe entsteht aus Rot und Gelb?", "Orange", "Grün", "Braun"), D("Welcher Feiertag ist am 31. Oktober in Sachsen-Anhalt?", "Reformationstag", "Tag der Deutschen Einheit", "Pfingsten"),
    D("Wann ist der Tag der Deutschen Einheit?", "3. Oktober", "9. November", "1. Mai"), D("Wie lange dauert ein Fußballspiel ohne Nachspielzeit?", "90 Minuten", "60 Minuten", "120 Minuten"),
    D("Welches Tier ist im Bundeswappen?", "Adler", "Löwe", "Bär"), D("Welches Landtier ist am schnellsten?", "Gepard", "Löwe", "Pferd"),
    D("Welches ist das größte Tier der Welt?", "Blauwal", "Elefant", "Pottwal"), D("In welcher Stadt steht das Brandenburger Tor?", "Berlin", "Potsdam", "Brandenburg"),
    D("Was misst man mit einer Waage?", "Gewicht", "Länge", "Zeit"), D("Wie viele Buchstaben hat das Alphabet?", "26", "24", "28"),
    D("Wer betrat als erster Mensch den Mond?", "Neil Armstrong", "Juri Gagarin", "Sigmund Jähn"), D("Welcher Planet ist der Sonne am nächsten?", "Merkur", "Venus", "Mars"),
    D("Welcher Planet ist der größte?", "Jupiter", "Saturn", "Neptun"), D("Wie heißt unser Nachbarland im Süden mit Bergen und Käse?", "Schweiz", "Belgien", "Dänemark"),
    D("Wie viele Sekunden hat eine Minute?", "60", "100", "30"), D("Welche Stadt heißt „Lutherstadt“?", "Wittenberg", "Weißenfels", "Naumburg")
  ],
  "56": [
    D("In welchem Jahr fiel die Berliner Mauer?", "1989", "1990", "1961"), D("In welchem Jahr wurde die Mauer gebaut?", "1961", "1949", "1989"),
    D("In welchem Jahr war die Wiedervereinigung?", "1990", "1989", "1991"), D("Wer komponierte „Für Elise“?", "Beethoven", "Mozart", "Bach"),
    D("In welcher Stadt wurde Georg Friedrich Händel geboren?", "Halle (Saale)", "Leipzig", "Magdeburg"), D("Wo war Johann Sebastian Bach Thomaskantor?", "Leipzig", "Dresden", "Halle"),
    D("Welcher Planet heißt „Roter Planet“?", "Mars", "Venus", "Jupiter"), D("Wie viele Planeten hat unser Sonnensystem?", "8", "9", "7"),
    D("Welche Währung hat Großbritannien?", "Pfund", "Euro", "Dollar"), D("Seit wann gibt es Euro-Bargeld?", "2002", "1999", "2010"),
    D("Wie viele Spieler einer Handballmannschaft sind auf dem Feld?", "7", "6", "11"), D("Wie oft finden Olympische Sommerspiele statt?", "alle 4 Jahre", "alle 2 Jahre", "alle 5 Jahre"),
    D("Wer malte die Mona Lisa?", "Leonardo da Vinci", "Michelangelo", "Raffael"), D("Was schützt uns vor zu viel UV-Strahlung?", "Ozonschicht", "Wolkendecke", "Magnetfeld"),
    D("Welches Bundesland hat die meisten Einwohner?", "Nordrhein-Westfalen", "Bayern", "Baden-Württemberg"), D("Welches Bundesland ist am größten?", "Bayern", "Niedersachsen", "Brandenburg"),
    D("Wer war der erste Bundeskanzler?", "Konrad Adenauer", "Willy Brandt", "Helmut Kohl"), D("Wie heißt das deutsche Parlament?", "Bundestag", "Bundesrat", "Landtag"),
    D("Wie heißt die Verfassung Deutschlands?", "Grundgesetz", "Strafgesetzbuch", "Bürgerliches Gesetzbuch"), D("Ab welchem Alter darf man den Bundestag wählen?", "18", "16", "21"),
    D("Ab welchem Alter ist man in Deutschland strafmündig?", "14", "12", "16"), D("Wie heißt der Fluss, der durch Hamburg fließt?", "Elbe", "Weser", "Oder"),
    D("Welches Tier ist das Wappentier von Berlin?", "Bär", "Adler", "Löwe"), D("Wie heißt die längste Nacht des Jahres?", "Wintersonnenwende", "Tagundnachtgleiche", "Sommersonnenwende")
  ],
  "79": [
    D("Wann begann der Erste Weltkrieg?", "1914", "1918", "1939"), D("Wann begann der Zweite Weltkrieg?", "1939", "1933", "1945"),
    D("Wann endete der Zweite Weltkrieg in Europa?", "1945", "1944", "1949"), D("Wann wurden BRD und DDR gegründet?", "1949", "1945", "1961"),
    D("Wer entwickelte die Relativitätstheorie?", "Albert Einstein", "Isaac Newton", "Max Planck"), D("Wer entdeckte die Röntgenstrahlen?", "Wilhelm Conrad Röntgen", "Robert Koch", "Marie Curie"),
    D("Was ist die Legislative?", "Gesetzgebung", "Rechtsprechung", "Ausführung"), D("Was ist die Judikative?", "Rechtsprechung", "Gesetzgebung", "Verwaltung"),
    D("Wer wählt den Bundeskanzler?", "der Bundestag", "der Bundesrat", "das Volk direkt"), D("Wer ist Staatsoberhaupt in Deutschland?", "Bundespräsident", "Bundeskanzler", "Bundestagspräsident"),
    D("Wie viele Stimmen hat man bei der Bundestagswahl?", "2", "1", "3"), D("Wo haben die Vereinten Nationen ihren Hauptsitz?", "New York", "Genf", "Brüssel"),
    D("Wo hat die NATO ihren Hauptsitz?", "Brüssel", "Genf", "Washington"), D("Chemische Formel von Wasser?", "H₂O", "CO₂", "O₂"),
    D("Chemisches Zeichen für Gold?", "Au", "Go", "Ag"), D("Wie schnell ist Licht ungefähr?", "300 000 km/s", "300 km/s", "3 000 km/s"),
    D("Einheit der Kraft?", "Newton", "Watt", "Joule"), D("Einheit der Stromstärke?", "Ampere", "Volt", "Ohm"),
    D("Wer schrieb „Faust“?", "Goethe", "Schiller", "Lessing"), D("Wer schrieb „Wilhelm Tell“?", "Schiller", "Goethe", "Lessing"),
    D("Was bedeutet Inflation?", "Preise steigen allgemein", "Preise sinken allgemein", "Löhne werden gesenkt"), D("Was bleibt vom Lohn nach Steuern und Abgaben?", "Netto", "Brutto", "Rente"),
    D("Wann begann die Reformation?", "1517", "1492", "1618"), D("Wann erreichte Kolumbus Amerika?", "1492", "1517", "1789"),
    D("Wann begann die Französische Revolution?", "1789", "1848", "1492"), D("Wann wurde das Wahlrecht für Frauen in Deutschland eingeführt?", "1918", "1949", "1871")
  ]
};
W.medien = {
  "12": [
    D("Womit tippst du Buchstaben am Computer?", "Tastatur", "Maus", "Bildschirm"), D("Womit bewegst du den Zeiger?", "Maus", "Tastatur", "Lautsprecher"),
    D("Was bringt Text aufs Papier?", "Drucker", "Bildschirm", "Tastatur"), D("Woraus kommt der Ton?", "Lautsprecher", "Mikrofon", "Kamera"),
    D("Womit nimmst du deine Stimme auf?", "Mikrofon", "Lautsprecher", "Drucker"), D("Womit machst du ein Foto?", "Kamera", "Mikrofon", "Tastatur"),
    D("Welche Taste macht große Buchstaben?", "Umschalttaste", "Leertaste", "Entertaste"), D("Welche Taste macht Platz zwischen Wörtern?", "Leertaste", "Entertaste", "Umschalttaste"),
    D("Welche Taste löscht den letzten Buchstaben?", "Rücktaste", "Leertaste", "Umschalttaste"), D("Was darfst du im Internet nicht verraten?", "deine Adresse", "dein Lieblingstier", "deine Lieblingsfarbe"),
    D("Im Internet macht dir etwas Angst. Was tust du?", "Erwachsenen Bescheid sagen", "Weiterklicken", "Es geheim halten"), D("Ein Fremder im Spiel will dich treffen. Was tust du?", "Eltern Bescheid sagen", "Treffpunkt ausmachen", "Foto schicken"),
    D("Wer darf dein Passwort kennen?", "nur du und deine Eltern", "alle Freunde", "die ganze Klasse"), D("Was brauchst du, um im Internet zu surfen?", "Internetverbindung", "Drucker", "Kopfhörer")
  ],
  "34": [
    D("Welches Passwort ist am sichersten?", "Mond!Rad7#Kiste", "123456", "deinName2015"), D("Wie heißt das weltweite Netz aus Computern?", "Internet", "Intranet", "Kabelnetz"),
    D("Darfst du Fotos von anderen einfach ins Netz stellen?", "Nur wenn sie es erlauben", "Ja, immer", "Ja, wenn das Foto schön ist"), D("Was ist ein Browser?", "Programm für Internetseiten", "ein Computervirus", "ein Drucker"),
    D("Welche Suchmaschine ist extra für Kinder?", "fragFINN", "Wikipedia", "Instagram"), D("Was tust du mit einem Kettenbrief?", "Löschen, nicht weiterschicken", "An 10 Freunde schicken", "Ausdrucken"),
    D("Was ist Cybermobbing?", "Jemanden im Internet fertigmachen", "Computer reparieren", "Online lernen"), D("Womit gehst du ohne Kabel ins Internet?", "WLAN", "USB", "HDMI"),
    D("Was macht Strg + C?", "kopieren", "einfügen", "löschen"), D("Was macht Strg + V?", "einfügen", "kopieren", "ausschneiden"),
    D("Was macht Strg + Z?", "rückgängig", "speichern", "drucken"), D("Was macht Strg + S?", "speichern", "suchen", "schließen"),
    D("Du nimmst ein Bild aus dem Internet fürs Referat. Was gibst du an?", "die Quelle", "dein Alter", "die Uhrzeit"), D("Wo speichert der Computer Dateien dauerhaft?", "Festplatte", "Bildschirm", "Tastatur"),
    D("Woran erkennst du Werbung oft?", "am Hinweis „Anzeige“", "an der Uhrzeit", "an der Schriftfarbe"), D("Ein Gewinnspiel will deine Adresse. Was tust du?", "Nichts eingeben, Eltern fragen", "Schnell ausfüllen", "Adresse der Freundin eingeben")
  ],
  "56": [
    D("Was ist Phishing?", "Betrug mit gefälschten Nachrichten", "Ein Online-Angelspiel", "Besonders schnelles Internet"), D("Was ist Zwei-Faktor-Anmeldung?", "Passwort plus zweiter Nachweis", "Zwei Passwörter auf einem Zettel", "Zwei Konten pro Person"),
    D("Wofür steht KI?", "Künstliche Intelligenz", "Kluge Information", "Kommunikations-Internet"), D("Was sind Fake News?", "Falschnachrichten", "Eilmeldungen", "Sportnachrichten"),
    D("Woran erkennst du eine verschlüsselte Webseite?", "https und Schloss-Symbol", "viele bunte Bilder", "ein großes Logo"), D("Was bedeutet das Recht am eigenen Bild?", "Ich bestimme über Fotos von mir", "Ich darf alle Fotos nutzen", "Fotos gehören dem Fotografen"),
    D("Was ist ein Algorithmus?", "eine genaue Schrittfolge", "ein Computervirus", "eine Rechenmaschine"), D("Welche Ziffern nutzt der Binärcode?", "0 und 1", "1 und 2", "0 bis 9"),
    D("Wie viele Bit hat ein Byte?", "8", "10", "2"), D("Was ist das „Gehirn“ des Computers?", "Prozessor", "Netzteil", "Festplatte"),
    D("Was ist ein Cookie im Internet?", "kleine Datei, die Webseiten speichern", "ein Werbebanner", "ein Passwort"), D("Was ist Clickbait?", "Überschrift, die nur Klicks will", "ein Mausfehler", "ein Lernspiel"),
    D("Welche Endung hat oft ein Foto?", ".jpg", ".mp3", ".docx"), D("Welche Endung hat oft ein Musikstück?", ".mp3", ".jpg", ".pdf"),
    D("Wem gehört ein Song im Internet?", "dem, der ihn gemacht hat", "allen im Internet", "der Plattform"), D("Womit verdienen Influencer meist Geld?", "Werbung für Firmen", "Steuern", "Spenden vom Staat")
  ],
  "79": [
    D("Wofür steht DSGVO?", "Datenschutz-Grundverordnung", "Digitale Sicherheitsverordnung", "Daten-Speicher-Gesetz"), D("Was macht ein VPN?", "verschlüsselte Verbindung", "schnelleres WLAN", "Virensuche"),
    D("Was ist Malware?", "Schadsoftware", "ein Werbefilter", "ein Update"), D("Was macht Ransomware?", "Daten verschlüsseln und Geld fordern", "Werbung anzeigen", "Spam sortieren"),
    D("Was ist ein Deepfake?", "mit KI gefälschtes Video oder Bild", "ein unscharfes Foto", "ein geheimer Chat"), D("Was ist ein Bot?", "ein automatisches Programm", "ein echter Mensch", "ein Computerteil"),
    D("Was ist eine IP-Adresse?", "Adresse eines Geräts im Netz", "deine Wohnadresse", "deine E-Mail-Adresse"), D("Wofür ist HTML?", "Inhalt und Aufbau einer Webseite", "Gestaltung mit Farben", "Bilder bearbeiten"),
    D("Wofür ist CSS?", "Gestaltung einer Webseite", "Inhalt einer Webseite", "Datenbanken"), D("Wofür steht WWW?", "World Wide Web", "World Wide Wireless", "Web World Wide"),
    D("Was ist eine Filterblase?", "Man sieht nur Passendes zur eigenen Meinung", "ein Spamordner", "ein Werbeblocker"), D("Ab welchem Alter darf man nach DSGVO in Deutschland selbst in Datennutzung einwilligen?", "16", "13", "18"),
    D("Was ist ein Prompt?", "Eingabe an eine KI", "ein Computerfehler", "ein Dateityp"), D("Eine KI „halluziniert“. Was heißt das?", "Sie erfindet falsche Infos", "Sie wird langsam", "Sie stürzt ab"),
    D("Was ist Spam?", "unerwünschte Massen-Nachrichten", "ein Computervirus", "wichtige Mails"), D("Was bedeutet Open Source?", "Quellcode ist offen einsehbar", "Software kostet Geld", "Software läuft ohne Internet"),
    D("Was ist eine Cloud?", "Speicher auf Servern im Internet", "eine Wetter-App", "ein USB-Stick")
  ]
};
const ziehW = {}; Object.keys(W).forEach(f => { ziehW[f] = {}; Object.keys(W[f]).forEach(k => ziehW[f][k] = zieher(W[f][k])); });
const FACHNAME = st => ({ mathe: "Mathe", deutsch: "Deutsch", sach: st === "56" || st === "79" ? "Bio & Erdkunde" : "Sachunterricht", englisch: "Englisch", allgemein: "Allgemeinwissen", medien: "Medien & Informatik" });
const ALLE_FAECHER = ["mathe", "deutsch", "sach", "englisch", "allgemein", "medien"];
let faecherTopf = [];

/* ------------------------------------------------------------------
   Zeichnungen
   ------------------------------------------------------------------ */
const FARBEN = { rot: ["#d1342b", "#8f1d16"], blau: ["#2f78d0", "#174a8a"], pirat: ["#2b2b30", "#0d0d10"] };
function schiff(seite, art){
    const [c1, c2] = FARBEN[art], id = "s" + seite;
    const wappen = art === "pirat"
        ? `<g transform="translate(-20 -262)"><circle r="34" fill="#1d1d22"/><g fill="#f4efe2"><ellipse cx="0" cy="-6" rx="17" ry="16"/><rect x="-9" y="6" width="18" height="10" rx="3"/></g><g fill="#1d1d22"><circle cx="-6" cy="-6" r="4.5"/><circle cx="6" cy="-6" r="4.5"/><path d="M0 0 l-2.5 5 h5z"/></g><path d="M-24 18 L24 30 M24 18 L-24 30" stroke="#f4efe2" stroke-width="5" stroke-linecap="round"/></g>`
        : `<g transform="translate(-20 -262)"><circle r="34" fill="${c1}"/><circle r="34" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M0 -20 L0 20 M-14 -6 Q0 30 14 -6 M-10 -14 h20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
    return `
    <defs>
      <linearGradient id="${id}Holz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8703a"/><stop offset=".5" stop-color="#7a4a22"/><stop offset="1" stop-color="#4a2a12"/></linearGradient>
      <linearGradient id="${id}Deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c48a4c"/><stop offset="1" stop-color="#8a5a2b"/></linearGradient>
      <linearGradient id="${id}Segel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${art === "pirat" ? "#5a5a62" : "#fffaf0"}"/><stop offset=".6" stop-color="${art === "pirat" ? "#3e3e46" : "#f3e6c8"}"/><stop offset="1" stop-color="${art === "pirat" ? "#2a2a30" : "#d9c79e"}"/></linearGradient>
      <linearGradient id="${id}Band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <linearGradient id="${id}Mast" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3418"/><stop offset=".5" stop-color="#9a6a3a"/><stop offset="1" stop-color="#4a2a12"/></linearGradient>
    </defs>
    <g class="pk-tau" stroke="#3a2412" stroke-width="2.2" opacity=".7" fill="none">
      <path d="M-180 -110 L0 -410 L230 -100"/><path d="M0 -410 L130 -320 L240 -96"/><path d="M-150 -112 L0 -300"/>
    </g>
    <rect x="-8" y="-415" width="16" height="345" fill="url(#${id}Mast)"/>
    <rect x="124" y="-330" width="13" height="255" fill="url(#${id}Mast)"/>
    <path d="M-18 -398 h36 l-4 22 h-28z" fill="#6b4320"/>
    <path class="pk-fahne" d="M8 -412 C40 -424 60 -400 92 -410 L92 -372 C60 -362 40 -386 8 -374Z" fill="${art === "pirat" ? "#16161a" : c1}"/>
    ${art === "pirat" ? `<g transform="translate(50 -392) scale(.42)" fill="#f4efe2"><ellipse cx="0" cy="-6" rx="17" ry="16"/><rect x="-9" y="6" width="18" height="10" rx="3"/></g>` : ""}
    <path d="M-100 -360 Q-20 -380 60 -360 Q74 -270 60 -186 Q-20 -170 -100 -186 Q-116 -270 -100 -360Z" fill="url(#${id}Segel)"/>
    <path d="M-100 -360 Q-20 -380 60 -360" stroke="#7a5a32" stroke-width="5" fill="none"/><path d="M-100 -186 Q-20 -170 60 -186" stroke="#7a5a32" stroke-width="5" fill="none"/>
    ${wappen}
    <path d="M84 -300 Q130 -316 186 -300 Q196 -236 186 -170 Q130 -158 84 -170 Q74 -236 84 -300Z" fill="url(#${id}Segel)"/>
    <path d="M140 -326 L250 -150 L148 -150Z" fill="url(#${id}Segel)" opacity=".95"/>
    <g class="pk-segelriss" fill="#1d2a3a">
      <path class="riss" d="M-60 -300 l14 8 l-6 12 l16 4 l-20 6 l-8 -12z"/><path class="riss" d="M120 -250 l10 6 l-4 10 l12 2 l-14 6 l-6 -10z"/><path class="riss" d="M10 -230 l16 6 l-8 12 l14 6 l-22 2 l-4 -14z"/>
    </g>
    <path d="M-230 -118 L-140 -118 L-140 -76 L-226 -76Z" fill="url(#${id}Holz)"/>
    <path d="M-236 -124 H-136" stroke="url(#${id}Band)" stroke-width="8" stroke-linecap="round"/>
    <path d="M-238 -80 L250 -96 Q236 -30 190 14 Q20 34 -170 14 Q-222 -20 -238 -80Z" fill="url(#${id}Holz)"/>
    <path d="M-230 -62 L244 -76 M-222 -40 L236 -54 M-206 -16 L220 -30 M-186 4 L196 -8" stroke="#3a200c" stroke-width="2" opacity=".55"/>
    <path d="M-236 -78 L250 -94" stroke="url(#${id}Band)" stroke-width="10"/>
    <path d="M-232 -56 L244 -70" stroke="#e9c46a" stroke-width="3" opacity=".8"/>
    ${[-150, -70, 10, 90].map(x => `<rect x="${x}" y="${-48 - x * .028}" width="26" height="20" rx="3" fill="#1c1208"/><rect x="${x + 4}" y="${-44 - x * .028}" width="18" height="12" rx="2" fill="#2a1a0c"/>`).join("")}
    <g class="pk-kanone"><rect x="196" y="-122" width="60" height="16" rx="7" fill="#2a2a2e" transform="rotate(-14 196 -114)"/><circle cx="200" cy="-108" r="13" fill="#3a2a1a"/></g>
    <g class="pk-loecher"></g>
    <g class="pk-feuer"></g>`;
}
/* Treffer-Stellen am Rumpf und Deck (lokale Koordinaten) */
const LOCH = [[-40, -50], [120, -58], [-150, -40], [40, -24], [190, -60], [-90, -20], [-200, -60], [80, -46], [150, -30], [-120, -56]];
const FEUER = [[-60, -110], [100, -112], [-180, -128], [30, -110], [170, -120]];

/* ------------------------------------------------------------------
   Klang (Kanone & Platschen), selbst erzeugt
   ------------------------------------------------------------------ */
let ac = null;
const tonAn = () => { try { return localStorage.getItem("lt-piraten-ton") !== "0"; } catch (x) { return true; } };
function knall(stark){
    if (!tonAn()) return;
    try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        const len = ac.sampleRate * (stark ? 1.1 : .5), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, stark ? 2.2 : 3.5);
        const q = ac.createBufferSource(); q.buffer = buf;
        const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = stark ? 380 : 900;
        const g = ac.createGain(); g.gain.value = stark ? .9 : .35;
        q.connect(f); f.connect(g); g.connect(ac.destination); q.start();
    } catch (x) {}
}

/* ------------------------------------------------------------------
   Stil
   ------------------------------------------------------------------ */
const CSS = `
#pk{ position:fixed; inset:0; z-index:9000; display:none; flex-direction:column; background:#0e2a44; font-family:"Nunito",system-ui,sans-serif; color:#16324a; overflow:hidden; }
#pk.an{ display:flex; }
#pk .pk-szene{ position:relative; flex:1 1 auto; min-height:0; overflow:hidden; }
#pk .pk-szene > svg{ position:absolute; inset:0; width:100%; height:100%; display:block; }
#pk .pk-leiste{ position:absolute; top:0; left:0; right:0; z-index:20; display:flex; align-items:center; gap:8px; padding:10px 12px; }
#pk .pk-titel{ font-weight:900; font-size:clamp(16px,2.4vmin,24px); color:#fff; text-shadow:0 2px 8px rgba(0,0,0,.35); margin-right:auto; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
#pk .pk-rund{ width:44px; height:44px; flex:none; border:0; border-radius:50%; background:rgba(255,255,255,.22); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); color:#fff; font-size:18px; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:inset 0 1px 0 rgba(255,255,255,.35); }
#pk .pk-rund:hover{ background:rgba(255,255,255,.34); }
#pk .pk-rund .sf{ font-weight:900; font-size:13px; }
#pk .pk-leben{ position:absolute; top:64px; z-index:15; display:flex; flex-direction:column; gap:6px; padding:8px 14px; border-radius:16px; background:rgba(255,255,255,.2); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); color:#fff; font-weight:900; font-size:clamp(14px,2.1vmin,20px); text-shadow:0 1px 4px rgba(0,0,0,.35); box-shadow:inset 0 1px 0 rgba(255,255,255,.35); transition:box-shadow .3s, background .3s; }
#pk .pk-leben.l{ left:14px; } #pk .pk-leben.r{ right:14px; text-align:right; align-items:flex-end; }
#pk .pk-leben.dran{ background:rgba(255,255,255,.34); box-shadow:inset 0 1px 0 rgba(255,255,255,.45), 0 0 0 3px #ffd24a; }
#pk .pk-punkte{ display:flex; gap:4px; }
#pk .pk-punkte i{ width:clamp(12px,1.8vmin,18px); height:clamp(12px,1.8vmin,18px); border-radius:4px; background:linear-gradient(#ffe27a,#e8a91c); box-shadow:0 1px 3px rgba(0,0,0,.3); transition:all .4s; }
#pk .pk-punkte i.weg{ background:rgba(0,0,0,.28); box-shadow:none; transform:scale(.8); }

#pk .pk-panel{ position:relative; z-index:10; flex:none; padding:16px clamp(14px,3vw,40px) calc(16px + env(safe-area-inset-bottom)); background:linear-gradient(180deg,rgba(255,252,244,.97),#fff7e6); border-top:4px solid #c48a4c; box-shadow:0 -10px 30px rgba(0,0,0,.25); }
#pk .pk-dran{ display:inline-flex; align-items:center; gap:8px; font-weight:900; font-size:clamp(13px,1.8vmin,17px); letter-spacing:.05em; text-transform:uppercase; color:#8a5a2b; margin-bottom:4px; }
#pk .pk-dran b{ display:inline-block; width:12px; height:12px; border-radius:50%; }
#pk .pk-frage{ font-weight:900; font-size:clamp(22px,4vmin,46px); line-height:1.2; color:#16324a; margin:2px 0 14px; }
#pk .pk-antw{ display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }
#pk .pk-antw button{ font:800 clamp(18px,3vmin,34px) "Nunito",sans-serif; color:#16324a; background:#fff; border:3px solid #e3d2b0; border-radius:18px; padding:14px 10px; min-height:64px; cursor:pointer; box-shadow:0 4px 0 #e3d2b0; transition:transform .1s, background .2s, border-color .2s; }
#pk .pk-antw button:hover:not(:disabled){ transform:translateY(-2px); border-color:#c48a4c; }
#pk .pk-antw button:active:not(:disabled){ transform:translateY(2px); box-shadow:0 2px 0 #e3d2b0; }
#pk .pk-antw button.ok{ background:#e6f6ea; border-color:#2e8b57; box-shadow:0 4px 0 #2e8b57; color:#1f6b39; }
#pk .pk-antw button.nein{ background:#fdecea; border-color:#d1342b; box-shadow:0 4px 0 #d1342b; color:#a8261d; }
#pk .pk-antw button:disabled{ cursor:default; }
#pk .pk-unten{ display:flex; align-items:center; gap:12px; margin-top:12px; min-height:52px; }
#pk .pk-rueck{ font-weight:900; font-size:clamp(16px,2.4vmin,26px); flex:1; }
#pk .pk-rueck.ok{ color:#1f6b39; } #pk .pk-rueck.nein{ color:#a8261d; }
#pk .pk-weiter{ font:900 clamp(16px,2.2vmin,22px) "Nunito",sans-serif; border:0; border-radius:999px; padding:13px 26px; background:#2f4a1f; color:#fff; cursor:pointer; box-shadow:0 4px 14px rgba(47,74,31,.35); }
#pk .pk-weiter[hidden]{ display:none; }

#pk .pk-karte{ position:absolute; inset:0; z-index:30; display:flex; align-items:center; justify-content:center; padding:16px; background:rgba(8,24,40,.45); backdrop-filter:blur(3px); -webkit-backdrop-filter:blur(3px); }
#pk .pk-karte[hidden]{ display:none; }
#pk .pk-karte > div{ width:min(620px,100%); max-height:calc(100% - 20px); overflow:auto; background:rgba(255,252,244,.97); border-radius:26px; padding:24px clamp(18px,3vw,34px); box-shadow:0 20px 60px rgba(0,0,0,.35); text-align:center; }
#pk .pk-karte h2{ margin:0 0 4px; font-size:clamp(26px,4.4vmin,44px); font-weight:900; color:#16324a; }
#pk .pk-karte p{ margin:4px 0 14px; color:#5a6876; font-weight:700; font-size:clamp(14px,1.9vmin,18px); }
#pk .pk-karte h4{ margin:16px 0 8px; font-size:13px; letter-spacing:.12em; text-transform:uppercase; color:#8a5a2b; }
#pk .pk-chips{ display:flex; flex-wrap:wrap; gap:8px; justify-content:center; }
#pk .pk-chips button{ font:800 clamp(14px,1.9vmin,18px) "Nunito",sans-serif; padding:10px 16px; border-radius:999px; border:2px solid #e3d2b0; background:#fff; color:#16324a; cursor:pointer; }
#pk .pk-chips button.an{ background:#2f4a1f; border-color:#2f4a1f; color:#fff; }
#pk .pk-los{ margin-top:20px; font:900 clamp(18px,2.6vmin,26px) "Nunito",sans-serif; border:0; border-radius:999px; padding:14px 34px; background:linear-gradient(#e8a91c,#c97f0c); color:#fff; cursor:pointer; box-shadow:0 6px 18px rgba(201,127,12,.45); }
#pk .pk-pokal{ font-size:clamp(60px,10vmin,110px); line-height:1; margin-bottom:6px; animation:pkPlopp .8s cubic-bezier(.3,1.5,.5,1) both; }

/* Szene */
#pk .pk-schiff{ transition:transform 1.2s cubic-bezier(.45,.05,.25,1); }
#pk .pk-wiegen{ transform-box:fill-box; transform-origin:50% 90%; animation:pkWiegen 5s ease-in-out infinite; }
#pk .pk-r .pk-wiegen{ animation-delay:-2.5s; }
#pk .pk-ruck{ transform-box:fill-box; transform-origin:50% 90%; }
#pk .pk-ruck.an{ animation:pkRuck .5s ease-out; }
#pk .pk-fahne{ transform-box:fill-box; transform-origin:0% 50%; animation:pkFahne 1.6s ease-in-out infinite; }
#pk .pk-welle{ animation:pkWelle 9s linear infinite; }
#pk .pk-welle.b{ animation-duration:13s; animation-direction:reverse; }
#pk .pk-wolke{ animation:pkZiehen 120s linear infinite; }
#pk .riss{ opacity:0; transition:opacity .4s; }
#pk .pk-flamme{ transform-box:fill-box; transform-origin:50% 100%; animation:pkFlamme .5s ease-in-out infinite alternate; }
#pk .pk-rauch{ transform-box:fill-box; transform-origin:50% 100%; animation:pkRauch 3s ease-out infinite; }
#pk .pk-sinkt{ transition:transform 3.4s cubic-bezier(.55,0,.8,.6) !important; }
#pk .pk-blase{ animation:pkBlase 2.2s ease-out infinite; }
@keyframes pkWiegen{ 0%,100%{ transform:translateY(0) rotate(-1.2deg); } 50%{ transform:translateY(8px) rotate(1.2deg); } }
@keyframes pkRuck{ 0%{ transform:translateX(0) rotate(0); } 20%{ transform:translateX(-10px) rotate(-3deg); } 50%{ transform:translateX(7px) rotate(2deg); } 100%{ transform:translateX(0) rotate(0); } }
@keyframes pkFahne{ 0%,100%{ transform:skewY(0) scaleX(1); } 50%{ transform:skewY(-5deg) scaleX(.92); } }
@keyframes pkWelle{ from{ transform:translateX(0); } to{ transform:translateX(-400px); } }
@keyframes pkZiehen{ from{ transform:translateX(-400px); } to{ transform:translateX(2000px); } }
@keyframes pkFlamme{ from{ transform:scale(1,1); } to{ transform:scale(.85,1.18); } }
@keyframes pkRauch{ 0%{ transform:translateY(0) scale(.6); opacity:.65; } 100%{ transform:translateY(-140px) scale(1.8); opacity:0; } }
@keyframes pkBlase{ 0%{ transform:translateY(0); opacity:.9; } 100%{ transform:translateY(-90px); opacity:0; } }
@keyframes pkPlopp{ 0%{ transform:scale(0); } 60%{ transform:scale(1.15); } 100%{ transform:scale(1); } }

@media (max-aspect-ratio: 1/1){
  #pk .pk-szene{ flex:none; height:38vh; }
  #pk .pk-unten{ flex-direction:column; align-items:stretch; text-align:center; gap:8px; }
  #pk .pk-panel{ flex:1 1 auto; overflow:auto; }
  #pk .pk-antw{ grid-template-columns:1fr; gap:9px; }
  #pk .pk-antw button{ min-height:54px; padding:10px; }
  #pk .pk-leben{ top:auto; bottom:10px; padding:6px 10px; }
}`;

/* ------------------------------------------------------------------
   Spiel
   ------------------------------------------------------------------ */
const E = { fach: "beides", stufe: "34", modus: "klasse", leben: 5 };
try { Object.assign(E, JSON.parse(localStorage.getItem("lt-piraten") || "{}")); } catch (x) {}
const sichern = () => { try { localStorage.setItem("lt-piraten", JSON.stringify(E)); } catch (x) {} };
let el = null, Z = null, laeuft = false, wechsel = 0;

const NAMEN = () => E.modus === "klasse" ? ["Klasse", "Piraten"] : ["Team Rot", "Team Blau"];
const ARTEN = () => E.modus === "klasse" ? ["blau", "pirat"] : ["rot", "blau"];

function frageHolen(){
    let fach = E.fach;
    if (fach === "beides") fach = wechsel++ % 2 ? "deutsch" : "mathe";
    else if (fach === "alles"){ if (!faecherTopf.length) faecherTopf = misch(ALLE_FAECHER); fach = faecherTopf.pop(); }
    else if (!ALLE_FAECHER.includes(fach)) fach = "mathe";
    const hole = () => fach === "mathe" ? ziehM[E.stufe]()() : fach === "deutsch" ? holeD(E.stufe) : ziehW[fach][E.stufe]();
    let q = hole();
    for (let v = 0; v < 25 && !neuGenug(q); v++) q = hole();
    return { f: q.f, r: q.r, opts: misch([q.r, ...q.falsch]), fach };
}

function szene(){
    const A = ARTEN();
    const wellen = (y, c, o, k) => `<g class="pk-welle ${k}"><path d="M-400 ${y} ${Array.from({ length: 12 }, (_, i) => `q 50 -16 100 0 t 100 0`).join(" ")} V 1000 H -400Z" fill="${c}" opacity="${o}"/></g>`;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pkHimmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8fd0"/><stop offset=".5" stop-color="#8fc8ec"/><stop offset=".8" stop-color="#f6dfb4"/><stop offset="1" stop-color="#ffd59a"/></linearGradient>
        <radialGradient id="pkSonne" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
        <linearGradient id="pkMeer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a9ccc"/><stop offset=".4" stop-color="#1f74a8"/><stop offset="1" stop-color="#0c3c66"/></linearGradient>
        <linearGradient id="pkMeerV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a86ba"/><stop offset="1" stop-color="#0b3358"/></linearGradient>
        <radialGradient id="pkWolke" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e3eef7"/></radialGradient>
        <linearGradient id="pkInsel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa86a"/><stop offset="1" stop-color="#3f7448"/></linearGradient>
        <radialGradient id="pkKugel" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#7a7a80"/><stop offset="1" stop-color="#141418"/></radialGradient>
        <radialGradient id="pkBumm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffc23a"/><stop offset=".7" stop-color="#f0602a" stop-opacity=".8"/><stop offset="1" stop-color="#c02a10" stop-opacity="0"/></radialGradient>
        <radialGradient id="pkQualm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8e4dc" stop-opacity=".9"/><stop offset="1" stop-color="#b8b0a4" stop-opacity="0"/></radialGradient>
        <linearGradient id="pkFeuer" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffdf5a"/><stop offset=".5" stop-color="#ff8a1a"/><stop offset="1" stop-color="#e0301a" stop-opacity="0"/></linearGradient>
        <filter id="pkWeich" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
        <filter id="pkFern"><feGaussianBlur stdDeviation="2"/></filter>
      </defs>
      <rect width="1600" height="900" fill="url(#pkHimmel)"/>
      <circle cx="1240" cy="170" r="160" fill="url(#pkSonne)"/><circle cx="1240" cy="170" r="58" fill="#fff8dc"/>
      ${[[150, 140, 1], [620, 90, .75], [1000, 220, .6], [1400, 120, .8]].map(([x, y, s], i) => `<g class="pk-wolke" style="animation-delay:${-i * 30}s;animation-duration:${110 + i * 25}s"><g transform="translate(${x} ${y}) scale(${s})" opacity=".95"><ellipse cx="0" cy="20" rx="120" ry="32" fill="url(#pkWolke)"/><circle cx="-40" cy="2" r="42" fill="url(#pkWolke)"/><circle cx="20" cy="-16" r="54" fill="url(#pkWolke)"/><circle cx="74" cy="8" r="36" fill="url(#pkWolke)"/></g></g>`).join("")}
      <g filter="url(#pkFern)" opacity=".9">
        <path d="M620 560 Q700 470 800 480 Q900 470 980 560Z" fill="url(#pkInsel)"/>
        <path d="M740 560 Q780 520 830 524 Q870 530 890 560Z" fill="#e9d29a"/>
        <path d="M790 500 C786 450 792 420 804 396" stroke="#6b4a2a" stroke-width="7" fill="none"/>
        <g fill="#3f7a3a"><path d="M804 396 q-46 -6 -72 22 q34 -14 72 -10z"/><path d="M804 396 q40 -16 74 6 q-36 -4 -74 2z"/><path d="M804 396 q-18 -34 -50 -40 q26 18 44 44z"/><path d="M804 396 q20 -32 54 -32 q-30 14 -50 36z"/></g>
        <path d="M860 520 C858 488 862 468 872 452" stroke="#6b4a2a" stroke-width="5" fill="none"/>
        <g fill="#4a8a42"><path d="M872 452 q-32 -4 -50 16 q24 -10 50 -8z"/><path d="M872 452 q28 -10 50 6 q-24 -4 -50 0z"/><path d="M872 452 q14 -24 38 -24 q-22 10 -36 26z"/></g>
      </g>
      <g class="pk-vogel" fill="none" stroke="#2a3a4a" stroke-width="3" stroke-linecap="round" opacity=".6"><path d="M420 260 q12 -10 24 0 q12 -10 24 0"/><path d="M470 230 q9 -8 18 0 q9 -8 18 0"/></g>
      <rect y="555" width="1600" height="345" fill="url(#pkMeer)"/>
      <path d="M0 556 H1600" stroke="#cfeaf7" stroke-width="2" opacity=".6"/>
      <path d="M1100 575 h260 M1150 600 h180 M1180 628 h120" stroke="#fff3c8" stroke-width="5" stroke-linecap="round" opacity=".45"/>
      ${wellen(600, "#2a8cc0", .55, "b")}
      <g class="pk-schiff pk-l" data-s="0" style="transform:translate(420px,640px)"><g class="pk-ruck"><g class="pk-wiegen">${schiff(0, A[0])}</g></g></g>
      <g class="pk-schiff pk-r" data-s="1" style="transform:translate(1180px,640px) scale(-1,1)"><g class="pk-ruck"><g class="pk-wiegen">${schiff(1, A[1])}</g></g></g>
      <g class="pk-fx"></g>
      ${wellen(650, "#1f74a8", .92, "")}
      <rect y="690" width="1600" height="210" fill="url(#pkMeerV)"/>
      ${wellen(700, "#1a6496", .9, "b")}
      <path d="M200 760 q40 -8 80 0 M900 800 q50 -10 100 0 M1300 740 q40 -8 80 0 M560 840 q50 -10 100 0" stroke="#bfe6f7" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/>
    </svg>`;
}

function aufbauen(){
    if (el) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement("div"); el.id = "pk";
    document.body.appendChild(el);
    el.addEventListener("click", klick);
    document.addEventListener("keydown", e => {
        if (!el.classList.contains("an")) return;
        if (e.key === "Escape") return schliessen();
        if (!el.querySelector(".pk-karte").hidden) return;
        if (/^[1-3]$/.test(e.key)){ const b = el.querySelectorAll(".pk-antw button")[+e.key - 1]; if (b && !b.disabled) b.click(); }
        if ((e.key === "Enter" || e.key === " ") && !el.querySelector(".pk-weiter").hidden){ e.preventDefault(); el.querySelector(".pk-weiter").click(); }
    });
}

function rahmen(){
    const N = NAMEN(), A = ARTEN();
    el.innerHTML = `<div class="pk-szene">${szene()}
        <div class="pk-leiste"><div class="pk-titel">🏴‍☠️ Piratenschlacht</div>
          ${E.stufe === "12" && window.LT_SILBEN ? `<button class="pk-rund" data-a="silben" title="Silbenfarben ein/aus"><span class="sf"><span class="s0">Sil</span><span class="s1">ben</span></span></button>` : ""}
          <button class="pk-rund" data-a="ton" title="Ton an/aus">${tonAn() ? "🔊" : "🔇"}</button>
          <button class="pk-rund" data-a="einst" title="Einstellungen / neues Spiel">⚙️</button>
          <button class="pk-rund" data-a="voll" title="Vollbild">⛶</button>
          <button class="pk-rund" data-a="zu" title="Schließen">✕</button></div>
        <div class="pk-leben l"><span>${A[0] === "pirat" ? "🏴‍☠️" : "⚓"} ${N[0]}</span><div class="pk-punkte" data-s="0">${"<i></i>".repeat(E.leben)}</div></div>
        <div class="pk-leben r"><span>${A[1] === "pirat" ? "🏴‍☠️" : "⚓"} ${N[1]}</span><div class="pk-punkte" data-s="1">${"<i></i>".repeat(E.leben)}</div></div>
      </div>
      <div class="pk-panel"><div class="pk-dran"></div><div class="pk-frage"></div><div class="pk-antw"></div>
        <div class="pk-unten"><div class="pk-rueck"></div><button class="pk-weiter" hidden>Nächste Frage ▶</button></div></div>
      <div class="pk-karte" hidden><div></div></div>`;
}

function einstellungen(erster){
    const k = el.querySelector(".pk-karte"); k.hidden = false;
    const chips = (key, liste) => `<div class="pk-chips">${liste.map(([v, t]) => `<button data-e="${key}" data-v="${v}" class="${String(E[key]) === String(v) ? "an" : ""}">${t}</button>`).join("")}</div>`;
    k.firstElementChild.innerHTML = `<div class="pk-pokal">🏴‍☠️</div><h2>Piratenschlacht</h2>
        <p>Richtige Antwort: Die Kanone feuert auf das gegnerische Schiff. Falsche Antwort: Treffer am eigenen Schiff. Welches Schiff geht zuerst unter?</p>
        <h4>Fach</h4>${chips("fach", [...ALLE_FAECHER.map(f => [f, FACHNAME(E.stufe)[f]]), ["beides", "Mathe & Deutsch im Wechsel"], ["alles", "Alles gemischt"]])}
        <h4>Klasse</h4>${chips("stufe", [["12", "1/2"], ["34", "3/4"], ["56", "5/6"], ["79", "7–9"]])}
        <h4>Wer spielt?</h4>${chips("modus", [["klasse", "Klasse gegen Piraten"], ["teams", "Team Rot gegen Team Blau"]])}
        <h4>Treffer bis zum Untergang</h4>${chips("leben", [[3, "3 – kurz"], [5, "5"], [7, "7 – lang"]])}
        <button class="pk-los" data-a="los">${erster ? "⚓ Leinen los!" : "⚓ Neues Spiel"}</button>`;
}

function neuesSpiel(){
    Z = { leben: [E.leben, E.leben], dran: 0, q: null, gesperrt: false, ende: false };
    rahmen(); anpassen(); naechste();
}

function naechste(){
    Z.q = frageHolen(); Z.gesperrt = false;
    const N = NAMEN();
    const dran = el.querySelector(".pk-dran");
    dran.innerHTML = E.modus === "teams" ? `<b style="background:${FARBEN[ARTEN()[Z.dran]][0]}"></b>${N[Z.dran]} ist dran` : FACHNAME(E.stufe)[Z.q.fach];
    el.querySelectorAll(".pk-leben").forEach((l, i) => l.classList.toggle("dran", E.modus === "teams" && i === Z.dran));
    el.querySelector(".pk-frage").textContent = Z.q.f;
    el.querySelector(".pk-antw").innerHTML = Z.q.opts.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join("");
    el.querySelector(".pk-rueck").textContent = ""; el.querySelector(".pk-rueck").className = "pk-rueck";
    el.querySelector(".pk-weiter").hidden = true;
    if (E.stufe === "12" && window.LT_SILBEN && LT_SILBEN.an()) LT_SILBEN.faerben(el.querySelector(".pk-frage"), el.querySelector(".pk-antw"));
}

function antwort(b){
    if (Z.gesperrt || Z.ende) return;
    Z.gesperrt = true;
    const ok = b.dataset.o === Z.q.r;
    el.querySelectorAll(".pk-antw button").forEach(x => { x.disabled = true; if (x.dataset.o === Z.q.r) x.classList.add("ok"); else if (x === b) x.classList.add("nein"); });
    const N = NAMEN(), r = el.querySelector(".pk-rueck");
    const schuetze = ok ? Z.dran : 1 - Z.dran, ziel = 1 - schuetze;
    if (ok){ r.textContent = E.modus === "klasse" ? "Richtig! Feuer auf die Piraten! 💥" : `Richtig! ${N[Z.dran]} feuert! 💥`; r.className = "pk-rueck ok"; if (window.LT_AQUARIUM) window.LT_AQUARIUM.richtig(); }
    else { r.textContent = `Leider falsch – richtig ist „${Z.q.r}“. Treffer am eigenen Schiff!`; r.className = "pk-rueck nein"; }
    schuss(schuetze, ziel, () => {
        Z.leben[ziel] = Math.max(0, Z.leben[ziel] - 1);
        schaden(ziel);
        if (Z.leben[ziel] === 0){ Z.ende = true; setTimeout(() => sinken(ziel), 400); return; }
        if (E.modus === "teams") Z.dran = 1 - Z.dran;
        el.querySelector(".pk-weiter").hidden = false;
    });
}

/* Kanonenkugel von Schiff a nach Schiff b */
const SCHIFF_X = [420, 1180];
function welt(s, lx, ly){ return { x: SCHIFF_X[s] + (s ? -lx : lx), y: 640 + ly }; }
function schuss(a, b, fertig){
    const svg = el.querySelector(".pk-szene svg"), fx = svg.querySelector(".pk-fx"), NS = "http://www.w3.org/2000/svg";
    const mund = welt(a, 262, -128), stelle = LOCH[(E.leben - Z.leben[b]) % LOCH.length], ziel = welt(b, stelle[0], stelle[1]);
    knall(true);
    const blitz = document.createElementNS(NS, "g");
    blitz.innerHTML = `<circle cx="${mund.x}" cy="${mund.y}" r="38" fill="url(#pkBumm)"/><circle cx="${mund.x + (a ? -30 : 30)}" cy="${mund.y - 10}" r="46" fill="url(#pkQualm)"/>`;
    blitz.style.transformBox = "fill-box"; blitz.style.transformOrigin = "50% 50%";
    fx.appendChild(blitz);
    blitz.animate([{ opacity: 1, transform: "scale(.6)" }, { opacity: 0, transform: "scale(1.6)" }], { duration: 900, easing: "ease-out", fill: "forwards" }).onfinish = () => blitz.remove();
    const kugel = document.createElementNS(NS, "circle"); kugel.setAttribute("r", 13); kugel.setAttribute("fill", "url(#pkKugel)"); fx.appendChild(kugel);
    const dauer = 1100, t0 = performance.now(), hoch = 260;
    let spur = 0;
    const flug = t => {
        const p = Math.min(1, (t - t0) / dauer);
        const x = mund.x + (ziel.x - mund.x) * p, y = mund.y + (ziel.y - mund.y) * p - hoch * 4 * p * (1 - p);
        kugel.setAttribute("cx", x); kugel.setAttribute("cy", y);
        if (++spur % 3 === 0){ const q = document.createElementNS(NS, "circle"); q.setAttribute("cx", x); q.setAttribute("cy", y); q.setAttribute("r", 9); q.setAttribute("fill", "#f2eee6"); q.setAttribute("opacity", ".55"); fx.insertBefore(q, kugel);
            q.style.transformBox = "fill-box"; q.style.transformOrigin = "50% 50%"; q.animate([{ opacity: .55, transform: "scale(1)" }, { opacity: 0, transform: "scale(2.4)" }], { duration: 700, fill: "forwards" }).onfinish = () => q.remove(); }
        if (p < 1) return requestAnimationFrame(flug);
        kugel.remove(); einschlag(ziel, b); fertig();
    };
    requestAnimationFrame(flug);
}
function einschlag(p, s){
    const fx = el.querySelector(".pk-fx"), NS = "http://www.w3.org/2000/svg";
    knall(false);
    const g = document.createElementNS(NS, "g");
    g.innerHTML = `<circle class="bumm" cx="${p.x}" cy="${p.y}" r="90" fill="url(#pkBumm)" style="transform-box:fill-box;transform-origin:50% 50%"/>` + Array.from({ length: 9 }, (_, i) => `<rect class="splitter" x="${p.x - 5}" y="${p.y - 3}" width="${8 + i % 3 * 4}" height="5" rx="1.5" fill="${i % 2 ? "#7a4a22" : "#a8703a"}"/>`).join("");
    fx.appendChild(g);
    g.firstElementChild.animate([{ opacity: 1, transform: "scale(.2)" }, { opacity: 0, transform: "scale(1.3)" }], { duration: 700, easing: "ease-out", fill: "forwards" });
    g.querySelectorAll(".splitter").forEach((sp, i) => {
        const w = (i / 9) * Math.PI * 2 - Math.PI / 2, d = 80 + (i * 37) % 70;
        sp.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${Math.cos(w) * d}px, ${Math.sin(w) * d + 60}px) rotate(${i * 80}deg)`, opacity: 0 }], { duration: 900, easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" });
    });
    setTimeout(() => g.remove(), 1000);
    const ruck = el.querySelector(`.pk-schiff[data-s="${s}"] .pk-ruck`); ruck.classList.remove("an"); void ruck.getBoundingClientRect(); ruck.classList.add("an");
}
function schaden(s){
    const sch = el.querySelector(`.pk-schiff[data-s="${s}"]`), weg = E.leben - Z.leben[s], anteil = weg / E.leben;
    el.querySelectorAll(`.pk-punkte[data-s="${s}"] i`).forEach((p, i) => p.classList.toggle("weg", i >= Z.leben[s]));
    const L = sch.querySelector(".pk-loecher"), st = LOCH[(weg - 1) % LOCH.length];
    L.insertAdjacentHTML("beforeend", `<g transform="translate(${st[0]} ${st[1]})"><path d="M-16 -2 L-8 -14 L4 -12 L16 -4 L12 10 L-2 14 L-14 8Z" fill="#140c06"/><path d="M-16 -2 L-24 -6 M16 -4 L26 -10 M12 10 L20 18 M-14 8 L-22 14" stroke="#c48a4c" stroke-width="3" stroke-linecap="round"/></g>`);
    sch.querySelectorAll(".riss").forEach((r, i) => { if (anteil >= (i + 1) / 4) r.style.opacity = 1; });
    const F = sch.querySelector(".pk-feuer");
    const feuerZahl = anteil >= .4 ? Math.min(FEUER.length, Math.ceil((anteil - .3) * FEUER.length * 1.4)) : 0;
    while (F.children.length < feuerZahl){ const [x, y] = FEUER[F.children.length];
        F.insertAdjacentHTML("beforeend", `<g transform="translate(${x} ${y})"><ellipse class="pk-rauch" cx="0" cy="-40" rx="26" ry="22" fill="url(#pkQualm)" style="animation-delay:${-F.children.length * .7}s"/><path class="pk-flamme" d="M0 0 C-22 -10 -16 -40 -4 -60 C-2 -40 10 -44 8 -64 C24 -40 24 -12 0 0Z" fill="url(#pkFeuer)"/><path class="pk-flamme" d="M0 0 C-10 -6 -8 -22 -1 -32 C2 -22 8 -22 6 -34 C14 -20 12 -6 0 0Z" fill="#fff3b0" style="animation-delay:-.2s"/></g>`); }
    const neig = anteil * 6, tief = anteil * 26;
    sch.style.transform = s ? `translate(1180px, ${640 + tief}px) scale(-1, 1) rotate(${-neig}deg)` : `translate(420px, ${640 + tief}px) rotate(${-neig}deg)`;
}
function sinken(s){
    const sch = el.querySelector(`.pk-schiff[data-s="${s}"]`), fx = el.querySelector(".pk-fx");
    knall(true);
    sch.classList.add("pk-sinkt");
    sch.style.transition = "transform 3.4s cubic-bezier(.55,0,.8,.6)";
    const x = SCHIFF_X[s];
    void sch.getBoundingClientRect();
    sch.style.transform = s ? `translate(${x}px, 1060px) scale(-1, 1) rotate(28deg)` : `translate(${x}px, 1060px) rotate(-28deg)`;
    for (let i = 0; i < 12; i++) fx.insertAdjacentHTML("beforeend", `<circle class="pk-blase" cx="${x - 120 + (i * 53) % 240}" cy="${650 + (i * 17) % 40}" r="${5 + i % 4 * 3}" fill="#e6f6ff" opacity=".8" style="animation-delay:${i * .18}s"/>`);
    setTimeout(ende, 3300);
}
function ende(){
    const N = NAMEN(), sieger = Z.leben[0] > 0 ? 0 : 1, k = el.querySelector(".pk-karte");
    let t, u;
    if (E.modus === "klasse"){ t = sieger === 0 ? "Die Klasse gewinnt!" : "Die Piraten gewinnen …"; u = sieger === 0 ? "Das Piratenschiff ist untergegangen. Großartig gekämpft!" : "Das Schiff der Klasse ist gesunken. Revanche?"; }
    else { t = `${N[sieger]} gewinnt!`; u = `Das Schiff von ${N[1 - sieger]} ist untergegangen.`; }
    k.firstElementChild.innerHTML = `<div class="pk-pokal">${sieger === 0 || E.modus === "teams" ? "🏆" : "🏴‍☠️"}</div><h2>${t}</h2><p>${u}</p>
        <button class="pk-los" data-a="nochmal">⚓ Noch eine Schlacht</button><div style="margin-top:10px"><button class="pk-chips" style="all:unset;cursor:pointer;color:#8a5a2b;font-weight:800" data-a="einst">Einstellungen ändern</button></div>`;
    k.hidden = false;
}

/* Hochformat: Ausschnitt so wählen, dass beide Schiffe ganz zu sehen sind */
function anpassen(){
    const svg = el && el.querySelector(".pk-szene svg"); if (!svg) return;
    const hoch = window.innerHeight > window.innerWidth;
    svg.setAttribute("viewBox", hoch ? "150 205 1300 530" : "0 0 1600 900");
    svg.setAttribute("preserveAspectRatio", hoch ? "xMidYMid meet" : "xMidYMid slice");
}

function klick(e){
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.o !== undefined && t.closest(".pk-antw")) return antwort(t);
    if (t.dataset.e){ E[t.dataset.e] = t.dataset.e === "leben" ? +t.dataset.v : t.dataset.v; sichern(); t.parentElement.querySelectorAll("button").forEach(b => b.classList.toggle("an", b === t)); if (t.dataset.e === "stufe"){ const sb = el.querySelector('[data-e="fach"][data-v="sach"]'); if (sb) sb.textContent = FACHNAME(E.stufe).sach; } return; }
    const a = t.dataset.a;
    if (a === "los" || a === "nochmal"){ neuesSpiel(); return; }
    if (a === "einst"){ einstellungen(false); return; }
    if (a === "zu") return schliessen();
    if (a === "ton"){ try { localStorage.setItem("lt-piraten-ton", tonAn() ? "0" : "1"); } catch (x) {} t.textContent = tonAn() ? "🔊" : "🔇"; return; }
    if (a === "voll"){ try { if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen(); } catch (x) {} return; }
    if (a === "silben"){ LT_SILBEN.setzen(!LT_SILBEN.an()); const f = el.querySelector(".pk-frage"), an = el.querySelector(".pk-antw"); f.textContent = Z.q.f; an.querySelectorAll("button").forEach(b => b.textContent = b.dataset.o); if (LT_SILBEN.an()) LT_SILBEN.faerben(f, an); return; }
    if (t.classList.contains("pk-weiter")) return naechste();
}

function oeffnen(){
    aufbauen();
    el.classList.add("an"); document.documentElement.style.overflow = "hidden";
    Z = { leben: [E.leben, E.leben], dran: 0, q: { f: "", r: "", opts: [] }, gesperrt: true, ende: false };
    rahmen(); anpassen(); einstellungen(true);
    if (location.hash !== "#piraten") history.replaceState(null, "", "#piraten");
    laeuft = true;
}
function schliessen(){
    if (!el) return;
    el.classList.remove("an"); document.documentElement.style.overflow = "";
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (x) {}
    if (location.hash === "#piraten") history.replaceState(null, "", location.pathname + location.search);
    laeuft = false;
}
window.addEventListener("resize", () => { if (laeuft) anpassen(); });
document.addEventListener("DOMContentLoaded", () => { if (location.hash === "#piraten") oeffnen(); });
window.tafelPiraten = { oeffnen, schliessen, _E: E, _Z: () => Z };
})();
