/* ===============================================================
   Piratenschlacht – Quiz-Duell für die Tafel (Deutsch & Mathe)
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
const ziehD = {}; Object.keys(DEUTSCH).forEach(k => ziehD[k] = zieher(DEUTSCH[k]));
const ziehM = {}; Object.keys(MATHE).forEach(k => ziehM[k] = zieher(MATHE[k]));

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
    const fach = E.fach === "beides" ? (wechsel++ % 2 ? "deutsch" : "mathe") : E.fach;
    const q = fach === "mathe" ? ziehM[E.stufe]()() : ziehD[E.stufe]();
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
        <h4>Fach</h4>${chips("fach", [["mathe", "Mathe"], ["deutsch", "Deutsch"], ["beides", "Beides im Wechsel"]])}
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
    dran.innerHTML = E.modus === "teams" ? `<b style="background:${FARBEN[ARTEN()[Z.dran]][0]}"></b>${N[Z.dran]} ist dran` : (Z.q.fach === "mathe" ? "Mathe" : "Deutsch");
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
    if (t.dataset.e){ E[t.dataset.e] = t.dataset.e === "leben" ? +t.dataset.v : t.dataset.v; sichern(); t.parentElement.querySelectorAll("button").forEach(b => b.classList.toggle("an", b === t)); return; }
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
