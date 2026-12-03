/* ============================================================
   Leuchtturm – Lernangebot 2.0: weitere fertige Stunden (Kl. 1 und 2)
   Immer als Paar mit gleichem Thema (thema), damit die Mischklasse 1/2
   beide Stunden zusammen spielen kann.
   Aufbau wie la-stunden.js: einstieg · erklaer · tafel[3 Runden] · blatt (⭐ "1" / ⭐⭐ "2")
   Die Blatt-Aufgaben stehen in derselben Reihenfolge wie die Tafel-Runden.
   W(frage, richtig, falsch1, falsch2[, bild]) – Antworten werden fest (nicht zufällig) gemischt,
   damit Blatt, Tafel-Ausschnitt und Ausdruck immer gleich aussehen.
   ============================================================ */
(function(){
const hash = t => { let h = 7; for (const c of String(t)) h = (h * 31 + c.codePointAt(0)) % 9973; return h; };
const W = (frage, richtig, ...rest) => {
    const bild = rest.length > 2 ? rest.pop() : undefined;
    const opts = ["*" + richtig, ...rest.map(String)];
    const k = hash(frage + "|" + richtig + "|" + (bild || "") + "|" + rest.join()) % opts.length; const o = opts.slice(k).concat(opts.slice(0, k));
    return bild ? [frage, o, bild] : [frage, o];
};
const J = (t, ja) => [t, ja ? ["*👍", "👎"] : ["👍", "*👎"]];
const G = (t, gut) => [t, gut ? ["*🟢", "🔴"] : ["🟢", "*🔴"]];

const NEU = [
/* ======================= DEUTSCH · Laute ======================= */
{ id: "k1-anlaute", thema: "laute", klasse: "1", fach: "Deutsch", heft: "Flex und Flora 1 · Anlaute",
  titel: "Anlaute hören", dauer: 40, ziel: "Den ersten Laut eines Wortes hören und dem Buchstaben zuordnen",
  merke: "Ich spreche das Wort langsam und höre auf den **ersten Laut**: **M**ond fängt mit **M** an.",
  einstieg: { bild: "🌙", text: "Mmmmond", frage: "Sprecht das Wort ganz langsam. Was hört ihr ganz am Anfang?", loesung: "Am Anfang hören wir **M**." },
  erklaer: ["Wir sprechen ein Wort **ganz langsam**: Mmmm-ond.", "Der **erste Laut** ist der **Anlaut**. Bei **Mond** ist es das **M**.", "Manche Laute kann man lang ziehen: **Mmm**, **Sss**, **Lll**, **Aaa**.", "Aufpassen bei ähnlichen Lauten: **M** und **N** klingen fast gleich.", "Zu jedem Laut gehört ein **Buchstabe**: groß **M** und klein **m**."],
  tafel: [
    { format: "wahl", titel: "Womit fängt es an?", sym: "👂", auftrag: "Sprecht das Bild langsam. Womit fängt es an?", woerter: [W("", "M", "N", "W", "🐭"), W("", "S", "Z", "F", "☀️"), W("", "L", "R", "N", "🦁"), W("", "A", "O", "E", "🍎"), W("", "E", "A", "I", "🦆"), W("", "R", "L", "N", "🚀"), W("", "O", "U", "A", "👂"), W("", "I", "E", "U", "🦔")] },
    { format: "wahl", titel: "Welches Bild passt?", sym: "🔍", auftrag: "Welches Bild fängt mit diesem Buchstaben an?", woerter: [W("**M m**", "🌙", "🐟", "🦁"), W("**S s**", "☀️", "🍎", "🐭"), W("**L l**", "🦙", "🌹", "🐟"), W("**A a**", "🐒", "🦆", "🦔"), W("**R r**", "🌹", "🦁", "🌙"), W("**F f**", "🐟", "🚀", "🐭"), W("**E e**", "🐘", "🐒", "🦔"), W("**O o**", "👵", "🍎", "🦆")] },
    { format: "wahl", titel: "Erste Wörter lesen", sym: "📖", auftrag: "Lest das Wort zusammen. Welches Bild passt?", woerter: [W("Mama", "👩", "👵", "👧"), W("Oma", "👵", "👩", "👴"), W("Eis", "🍦", "🥚", "🍎"), W("Lama", "🦙", "🐑", "🐮"), W("Mais", "🌽", "🍌", "🍦"), W("Rose", "🌹", "🌻", "🌷"), W("Sofa", "🛋️", "🛏️", "🪑"), W("Ei", "🥚", "🍦", "🐣")] }
  ],
  blatt: { titel: "Anlaute", extra: "Male ein Ding, das mit deinem Anfangsbuchstaben anfängt.", stufen: {
    "1": [ { format: "wahl", text: "Womit fängt es an? Kreise den Buchstaben ein.", woerter: [W("", "M", "N", "W", "🌙"), W("", "S", "Z", "F", "🛋️"), W("", "A", "O", "E", "🐒"), W("", "L", "R", "N", "🦙"), W("", "R", "L", "M", "🌹")] },
           { format: "wahl", text: "Welches Bild fängt so an? Kreise ein.", woerter: [W("**M m**", "🐭", "🐟", "🦔"), W("**E e**", "🦆", "🍎", "🌹"), W("**S s**", "☀️", "🌙", "🦁"), W("**O o**", "👂", "🦆", "🐟")] },
           { format: "wahl", text: "Lies das Wort. Kreise das passende Bild ein.", woerter: [W("Mama", "👩", "👴", "👵"), W("Eis", "🍦", "🥚", "🌽"), W("Oma", "👵", "👧", "👩"), W("Rose", "🌹", "🌻", "🌷")] } ],
    "2": [ { format: "wahl", text: "Womit fängt es an? Kreise den Buchstaben ein.", woerter: [W("", "N", "M", "W", "👃"), W("", "F", "W", "S", "🐟"), W("", "I", "E", "U", "🦔"), W("", "W", "M", "V", "🐳"), W("", "T", "D", "P", "🍅")] },
           { format: "wahl", text: "Welches Bild fängt so an? Kreise ein.", woerter: [W("**N n**", "👃", "🐭", "🌙"), W("**T t**", "🍅", "🐟", "🦆"), W("**W w**", "🐳", "🦁", "🌹"), W("**I i**", "🦔", "🦆", "🍎")] },
           { format: "wahl", text: "Lies das Wort. Kreise das passende Bild ein.", woerter: [W("Lama", "🦙", "🐑", "🐮"), W("Sofa", "🛋️", "🛏️", "🪑"), W("Mais", "🌽", "🍌", "🍦"), W("Ei", "🥚", "🍦", "🐣")] } ] } }
},
{ id: "k2-mitsprechen", thema: "laute", klasse: "2", fach: "Deutsch", heft: "Flex und Flora 2 · Richtig schreiben",
  titel: "Mitsprechwörter", dauer: 40, ziel: "Wörter deutlich mitsprechen und alle Laute aufschreiben",
  merke: "Bei **Mitsprechwörtern** spreche ich langsam mit und schreibe **jeden Laut**, den ich höre: **W-o-l-k-e**.",
  einstieg: { bild: "☁️", text: "Wol_e", frage: "Welcher Buchstabe fehlt? Sprecht das Wort ganz langsam mit.", loesung: "Es fehlt das **k**: **Wolke**." },
  erklaer: ["Viele Wörter schreibt man so, wie man sie **spricht**.", "Wir sprechen **langsam** und **deutlich** mit: **W – o – l – k – e**.", "Für jeden Laut schreiben wir einen **Buchstaben**.", "Laute in der **Mitte** überhört man leicht – da genau hinhören!", "Zum Schluss lesen wir das Wort noch einmal und **prüfen**: Fehlt etwas?"],
  tafel: [
    { format: "wahl", titel: "Welcher Buchstabe fehlt?", sym: "🔤", auftrag: "Sprecht das Wort langsam mit. Welcher Buchstabe fehlt?", woerter: [W("Ho_e", "s", "n", "r", "👖"), W("B_ot", "r", "l", "o", "🍞"), W("Gur_e", "k", "g", "t", "🥒"), W("St_rn", "e", "a", "i", "⭐"), W("Pil_", "z", "s", "t", "🍄"), W("Ka_el", "m", "n", "l", "🐪"), W("Ker_e", "z", "s", "t", "🕯️"), W("Fr_sch", "o", "a", "u", "🐸")] },
    { format: "wahl", titel: "Wo hörst du das L?", sym: "👂", auftrag: "Sprecht das Wort. Wo hört ihr das L?", woerter: [W("Lama", "vorne", "Mitte", "hinten", "🦙"), W("Stuhl", "hinten", "vorne", "Mitte", "🪑"), W("Eule", "Mitte", "vorne", "hinten", "🦉"), W("Lineal", "vorne", "Mitte", "hinten", "📏"), W("Kamel", "hinten", "vorne", "Mitte", "🐪"), W("Melone", "Mitte", "hinten", "vorne", "🍉")] },
    { format: "wahl", titel: "Welches Wort ist richtig?", sym: "✅", auftrag: "Nur ein Wort ist richtig geschrieben. Welches?", woerter: [W("", "Blume", "Bume", "Blme", "🌸"), W("", "Frosch", "Fosch", "Frsch", "🐸"), W("", "Tomate", "Tomte", "Tmate", "🍅"), W("", "Pinsel", "Pisel", "Pinel", "🖌️"), W("", "Kerze", "Kerz", "Kreze", "🕯️"), W("", "Stern", "Sten", "Strn", "⭐")] }
  ],
  blatt: { titel: "Mitsprechwörter", extra: "Schreibe drei eigene Mitsprechwörter auf.", stufen: {
    "1": [ { format: "wahl", text: "Welcher Buchstabe fehlt? Kreise ein.", woerter: [W("Ho_e", "s", "n", "r", "👖"), W("Wol_e", "k", "g", "t", "☁️"), W("Ma_s", "i", "e", "u", "🌽"), W("Na_e", "s", "z", "f", "👃"), W("Am_el", "p", "b", "d", "🚦")] },
           { format: "wahl", text: "Wo hörst du das R? Kreise ein.", woerter: [W("Rose", "vorne", "Mitte", "hinten", "🌹"), W("Tür", "hinten", "vorne", "Mitte", "🚪"), W("Birne", "Mitte", "vorne", "hinten", "🍐"), W("Rad", "vorne", "hinten", "Mitte", "🚲")] },
           { format: "wahl", text: "Welches Wort ist richtig? Kreise ein.", woerter: [W("", "Nase", "Nas", "Nse", "👃"), W("", "Hund", "Hnd", "Hud", "🐶"), W("", "Kamel", "Kmel", "Kame", "🐪"), W("", "Sofa", "Sfa", "Sof", "🛋️")] } ],
    "2": [ { format: "wahl", text: "Welcher Buchstabe fehlt? Kreise ein.", woerter: [W("Schn_cke", "e", "a", "i", "🐌"), W("Ban_ne", "a", "e", "o", "🍌"), W("Pi_guin", "n", "m", "l", "🐧"), W("Kr_kodil", "o", "a", "u", "🐊"), W("Zit_one", "r", "l", "n", "🍋")] },
           { format: "wahl", text: "Wo hörst du das M? Kreise ein.", woerter: [W("Maus", "vorne", "Mitte", "hinten", "🐭"), W("Baum", "hinten", "vorne", "Mitte", "🌳"), W("Tomate", "Mitte", "vorne", "hinten", "🍅"), W("Turm", "hinten", "Mitte", "vorne", "🗼")] },
           { format: "wahl", text: "Welches Wort ist richtig? Kreise ein.", woerter: [W("", "Schrank", "Schank", "Scharnk", "🚪"), W("", "Pflanze", "Planze", "Pflanse", "🪴"), W("", "Krokodil", "Kokodil", "Krokdil", "🐊"), W("", "Brille", "Brile", "Bille", "👓")] } ] } }
},

/* ======================= DEUTSCH · Nomen ======================= */
{ id: "k1-namenwoerter", thema: "nomen", klasse: "1", fach: "Deutsch", heft: "Flex und Flora 1 · Wörter",
  titel: "Namen für Dinge: der, die, das", dauer: 40, ziel: "Begleiter der, die, das zu Dingen und Tieren finden",
  merke: "Dinge, Tiere und Menschen haben einen **Namen**. Davor steht ein **Begleiter**: **der**, **die** oder **das**.",
  einstieg: { bild: "🐶", text: "der Hund", frage: "Wie sagen wir: der, die oder das Hund?", loesung: "**der** Hund" },
  erklaer: ["Alles hat einen **Namen**: der **Hund**, die **Sonne**, das **Auto**.", "Vor dem Namen steht ein **Begleiter**: **der**, **die** oder **das**.", "Wir finden ihn durch **Sprechen**: Klingt **der Hund** oder **die Hund** richtig?", "Namen schreibt man mit einem **großen** Anfangsbuchstaben: **H**und.", "Tipp: Sag den Begleiter immer laut mit."],
  tafel: [
    { format: "wahl", titel: "der, die oder das?", sym: "🗣️", auftrag: "Sagt es laut: der, die oder das?", woerter: [W("", "die", "der", "das", "☀️"), W("", "das", "der", "die", "🚗"), W("", "der", "die", "das", "🌳"), W("", "die", "der", "das", "🐱"), W("", "das", "die", "der", "🏠"), W("", "der", "das", "die", "🌙"), W("", "die", "das", "der", "🌹"), W("", "das", "der", "die", "🥚")] },
    { format: "wahl", titel: "Groß oder klein?", sym: "🔠", auftrag: "Namen schreibt man groß. Welches Wort ist richtig?", woerter: [W("", "Igel", "igel", "iGel", "🦔"), W("", "Maus", "maus", "mAus", "🐭"), W("", "Ente", "ente", "enTe", "🦆"), W("", "Mond", "mond", "moNd", "🌙"), W("", "Lama", "lama", "laMa", "🦙"), W("", "Eis", "eis", "eIs", "🍦")] },
    { format: "wahl", titel: "Was ist ein Name?", sym: "🏷️", auftrag: "Welches Wort ist ein Name für ein Ding oder Tier?", woerter: [W("", "Ball", "laufen", "rot"), W("", "Hund", "schnell", "lachen"), W("", "Tasse", "malen", "groß"), W("", "Oma", "essen", "leise"), W("", "Eis", "süß", "sitzen"), W("", "Auto", "singen", "nass")] }
  ],
  blatt: { titel: "der, die, das", extra: "Male drei Dinge aus deinem Zimmer und sage den Begleiter dazu.", stufen: {
    "1": [ { format: "wahl", text: "der, die oder das? Kreise ein.", woerter: [W("", "der", "die", "das", "🦊"), W("", "die", "der", "das", "🦆"), W("", "das", "der", "die", "🐑"), W("", "die", "das", "der", "☕"), W("", "der", "die", "das", "🪑")] },
           { format: "wahl", text: "Welches Wort ist richtig? Kreise ein.", woerter: [W("", "Ei", "ei", "eI", "🥚"), W("", "Rose", "rose", "roSe", "🌹"), W("", "Oma", "oma", "oMa", "👵"), W("", "Sofa", "sofa", "soFa", "🛋️")] },
           { format: "wahl", text: "Welches Wort ist ein Name? Kreise ein.", woerter: [W("", "Mama", "malen", "müde"), W("", "Eis", "essen", "eilig"), W("", "Lama", "laufen", "leise"), W("", "Sonne", "sitzen", "süß")] } ],
    "2": [ { format: "wahl", text: "der, die oder das? Kreise ein.", woerter: [W("", "das", "der", "die", "📖"), W("", "der", "die", "das", "🌙"), W("", "die", "der", "das", "👓"), W("", "das", "die", "der", "🚲"), W("", "die", "das", "der", "🍌")] },
           { format: "wahl", text: "Welches Wort ist richtig? Kreise ein.", woerter: [W("", "Nase", "nase", "naSe", "👃"), W("", "Mais", "mais", "maIs", "🌽"), W("", "Esel", "esel", "eSel", "🐴"), W("", "Lampe", "lampe", "laMpe", "💡")] },
           { format: "wahl", text: "Welches Wort ist ein Name? Kreise ein.", woerter: [W("", "Tisch", "tanzen", "toll"), W("", "Blume", "bunt", "bellen"), W("", "Apfel", "alt", "anmalen"), W("", "Kuh", "kalt", "kochen")] } ] } }
},
{ id: "k2-nomen", thema: "nomen", klasse: "2", fach: "Deutsch", heft: "Flex und Flora 2 · Wortarten",
  titel: "Nomen und Begleiter", dauer: 40, ziel: "Nomen mit der Begleiter-Probe erkennen, groß schreiben und die Mehrzahl bilden",
  merke: "**Nomen** sind Namen für Menschen, Tiere, Pflanzen und Dinge. Sie haben einen **Begleiter** und werden **groß** geschrieben.",
  einstieg: { bild: "🍎", text: "apfel oder Apfel?", frage: "Wie schreibt man das Wort richtig? Woran erkennt ihr das?", loesung: "**der Apfel** – mit Begleiter, also **groß**." },
  erklaer: ["**Nomen** sind Namen für **Menschen**, **Tiere**, **Pflanzen** und **Dinge**.", "Die **Begleiter-Probe**: Passt **der**, **die** oder **das** davor? Dann ist es ein Nomen.", "**der Apfel** passt – **der laufen** passt nicht. Also ist **Apfel** ein Nomen.", "Nomen schreiben wir **groß**: **A**pfel, **K**atze, **H**aus.", "Nomen gibt es in der **Einzahl** und **Mehrzahl**: der Apfel – die **Äpfel**."],
  tafel: [
    { format: "wahl", titel: "Begleiter-Probe", sym: "🔍", auftrag: "Macht die Begleiter-Probe. Welches Wort ist ein Nomen?", woerter: [W("", "Garten", "spielen", "laut"), W("", "Freund", "lachen", "nett"), W("", "Fenster", "schreiben", "hell"), W("", "Schule", "rennen", "müde"), W("", "Wolke", "fliegen", "weich"), W("", "Kuchen", "backen", "lecker"), W("", "Ferien", "freuen", "lustig"), W("", "Bruder", "rufen", "groß")] },
    { format: "wahl", titel: "Der richtige Begleiter", sym: "🗣️", auftrag: "Welcher Begleiter passt?", woerter: [W("___ Fenster", "das", "der", "die"), W("___ Schule", "die", "der", "das"), W("___ Tisch", "der", "die", "das"), W("___ Blume", "die", "das", "der"), W("___ Fahrrad", "das", "die", "der"), W("___ Löffel", "der", "das", "die")] },
    { format: "wahl", titel: "Einzahl und Mehrzahl", sym: "👥", auftrag: "Wie heißt die Mehrzahl?", woerter: [W("der Baum", "die Bäume", "die Baume", "die Baums", "🌳"), W("das Haus", "die Häuser", "die Hause", "die Haus", "🏠"), W("die Maus", "die Mäuse", "die Mause", "die Mäusen", "🐭"), W("der Ball", "die Bälle", "die Balle", "die Balls", "⚽"), W("das Buch", "die Bücher", "die Buche", "die Buchs", "📖"), W("die Hand", "die Hände", "die Handen", "die Hands", "✋")] }
  ],
  blatt: { titel: "Nomen", extra: "Schreibe fünf Nomen aus deinem Klassenzimmer mit Begleiter auf.", stufen: {
    "1": [ { format: "wahl", text: "Welches Wort ist ein Nomen? Kreise ein.", woerter: [W("", "Katze", "kratzen", "klein"), W("", "Sonne", "scheinen", "warm"), W("", "Stift", "schreiben", "spitz"), W("", "Ball", "werfen", "rund"), W("", "Mama", "malen", "müde")] },
           { format: "wahl", text: "Welcher Begleiter passt? Kreise ein.", woerter: [W("___ Auto", "das", "der", "die"), W("___ Hund", "der", "die", "das"), W("___ Tasse", "die", "das", "der"), W("___ Bett", "das", "der", "die")] },
           { format: "wahl", text: "Wie heißt die Mehrzahl? Kreise ein.", woerter: [W("der Hut", "die Hüte", "die Huts", "die Hute", "👒"), W("die Kuh", "die Kühe", "die Kuhs", "die Kuhe", "🐮"), W("der Stuhl", "die Stühle", "die Stuhls", "die Stuhle", "🪑"), W("das Rad", "die Räder", "die Rade", "die Rads", "🚲")] } ],
    "2": [ { format: "wahl", text: "Welches Wort ist ein Nomen? Kreise ein.", woerter: [W("", "Angst", "ängstlich", "angeln"), W("", "Freude", "freuen", "fröhlich"), W("", "Mut", "mutig", "machen"), W("", "Spiel", "spielen", "spannend"), W("", "Wut", "wütend", "wackeln")] },
           { format: "wahl", text: "Welcher Begleiter passt? Kreise ein.", woerter: [W("___ Mädchen", "das", "die", "der"), W("___ Schrank", "der", "das", "die"), W("___ Zeitung", "die", "der", "das"), W("___ Messer", "das", "die", "der")] },
           { format: "wahl", text: "Wie heißt die Mehrzahl? Kreise ein.", woerter: [W("der Zahn", "die Zähne", "die Zahne", "die Zahns", "🦷"), W("die Nuss", "die Nüsse", "die Nusse", "die Nuss", "🥜"), W("das Glas", "die Gläser", "die Glase", "die Glass", "🥛"), W("der Topf", "die Töpfe", "die Topfe", "die Topfs", "🍲")] } ] } }
},

/* ======================= MATHE · Plus ======================= */
{ id: "k1-plus10", thema: "plus", klasse: "1", fach: "Mathe", heft: "Flex und Flo 1 · Plus",
  titel: "Plus bis 10", dauer: 40, ziel: "Plusaufgaben bis 10 legen, rechnen und Tauschaufgaben finden",
  merke: "Bei **Plus** kommt etwas **dazu**: **3 + 2 = 5**. Die **Tauschaufgabe** hat dasselbe Ergebnis: **2 + 3 = 5**.",
  einstieg: { bild: "", text: "🍎🍎🍎 + 🍎🍎", frage: "3 Äpfel liegen da, 2 kommen dazu. Wie viele sind es jetzt?", loesung: "**3 + 2 = 5**" },
  erklaer: ["Hier liegen **3** Äpfel. Es kommen **2** dazu.", "Wir schreiben: **3 + 2**. Das **+** heißt **plus** – es kommt etwas dazu.", "Zusammen sind es **5**: **3 + 2 = 5**.", "Wir können auch tauschen: **2 + 3** ist auch **5**. Das ist die **Tauschaufgabe**.", "Tipp: Fang bei der **größeren** Zahl an und zähle weiter."],
  tafel: [
    { format: "wahl", titel: "Wie viele sind es?", sym: "🍎", auftrag: "Zählt zusammen. Welche Zahl stimmt?", woerter: [W("🐞🐞 + 🐞🐞🐞", "5", "4", "6"), W("🍎🍎🍎🍎 + 🍎", "5", "6", "4"), W("⭐⭐⭐ + ⭐⭐⭐", "6", "5", "7"), W("🐟 + 🐟🐟🐟🐟🐟🐟", "7", "6", "8"), W("🎈🎈🎈🎈 + 🎈🎈🎈🎈", "8", "7", "9"), W("🌸🌸🌸🌸🌸 + 🌸🌸🌸🌸", "9", "8", "10")] },
    { format: "rechnen", titel: "Plus rechnen", sym: "➕", auftrag: "Rechnet. Welches Ergebnis stimmt?", woerter: [["4 + 3 = ?", 7], ["2 + 6 = ?", 8], ["5 + 5 = ?", 10], ["1 + 8 = ?", 9], ["3 + 3 = ?", 6], ["6 + 2 = ?", 8], ["7 + 3 = ?", 10], ["2 + 2 = ?", 4]] },
    { format: "wahl", titel: "Tauschaufgaben", sym: "🔄", auftrag: "Welche Aufgabe ist die Tauschaufgabe?", woerter: [W("**2 + 5**", "5 + 2", "5 + 5", "2 + 2"), W("**1 + 6**", "6 + 1", "6 + 6", "1 + 1"), W("**3 + 4**", "4 + 3", "4 + 4", "3 + 3"), W("**7 + 2**", "2 + 7", "7 + 7", "2 + 2"), W("**4 + 5**", "5 + 4", "4 + 4", "5 + 5"), W("**8 + 1**", "1 + 8", "8 + 8", "1 + 1")] }
  ],
  blatt: { titel: "Plus bis 10", extra: "Finde alle Plusaufgaben mit dem Ergebnis 6.", stufen: {
    "1": [ { format: "wahl", text: "Zähle zusammen. Kreise die Zahl ein.", woerter: [W("🍎🍎 + 🍎", "3", "2", "4"), W("⭐⭐ + ⭐⭐", "4", "3", "5"), W("🐞🐞🐞 + 🐞🐞", "5", "4", "6"), W("🐟🐟🐟🐟 + 🐟🐟", "6", "5", "7"), W("🎈🎈🎈 + 🎈🎈🎈🎈", "7", "6", "8")] },
           { format: "wahl", text: "Rechne. Kreise das Ergebnis ein.", woerter: [W("2 + 3 =", "5", "4", "6"), W("4 + 4 =", "8", "7", "9"), W("1 + 5 =", "6", "5", "7"), W("3 + 6 =", "9", "8", "10")] },
           { format: "wahl", text: "Welche Aufgabe ist die Tauschaufgabe? Kreise ein.", woerter: [W("**1 + 4**", "4 + 1", "4 + 4", "1 + 1"), W("**2 + 6**", "6 + 2", "6 + 6", "2 + 2"), W("**5 + 3**", "3 + 5", "3 + 3", "5 + 5"), W("**3 + 7**", "7 + 3", "7 + 7", "3 + 3")] } ],
    "2": [ { format: "wahl", text: "Zähle zusammen. Kreise die Zahl ein.", woerter: [W("🍎🍎🍎🍎🍎 + 🍎🍎🍎", "8", "7", "9"), W("⭐⭐⭐⭐ + ⭐⭐⭐⭐⭐", "9", "8", "10"), W("🐞🐞🐞🐞🐞🐞 + 🐞🐞🐞🐞", "10", "9", "8"), W("🐟🐟 + 🐟🐟🐟🐟🐟", "7", "8", "6"), W("🎈🎈🎈🎈🎈🎈 + 🎈🎈", "8", "9", "7")] },
           { format: "rechnen", text: "Rechne. Schreibe das Ergebnis ins Kästchen.", woerter: [["5 + 4 = ?", 9], ["3 + 7 = ?", 10], ["6 + 2 = ?", 8], ["? + 3 = 7", 4], ["2 + ? = 9", 7], ["? + 5 = 10", 5]] },
           { format: "wahl", text: "Welche Aufgabe hat dasselbe Ergebnis? Kreise ein.", woerter: [W("**4 + 2**", "3 + 3", "4 + 4", "2 + 2"), W("**5 + 3**", "4 + 4", "5 + 5", "3 + 3"), W("**6 + 4**", "5 + 5", "6 + 6", "4 + 4"), W("**2 + 7**", "5 + 4", "2 + 2", "7 + 7")] } ] } }
},
{ id: "k2-zehner-rechnen", thema: "plus", klasse: "2", fach: "Mathe", heft: "Flex und Flo 2 · Plus und Minus",
  titel: "Plus und Minus mit Zehnern", dauer: 40, ziel: "Zehnerzahlen addieren und subtrahieren und Einer dazurechnen",
  merke: "Mit Zehnern rechne ich wie mit Einern: **3 + 4 = 7**, also **30 + 40 = 70**.",
  einstieg: { bild: "", text: "🟦🟦🟦 + 🟦🟦🟦🟦", frage: "3 Zehnerstangen und 4 Zehnerstangen. Wie viel ist das zusammen?", loesung: "**30 + 40 = 70**" },
  erklaer: ["Eine **Zehnerstange** 🟦 ist **10**.", "**3** Stangen plus **4** Stangen sind **7** Stangen.", "Also: **30 + 40 = 70**. Das ist wie **3 + 4 = 7** – nur mit Zehnern.", "Bei **Minus** genauso: **80 − 30 = 50**, wie **8 − 3 = 5**.", "Kommen **Einer** dazu, bleiben die Zehner gleich: **40 + 5 = 45**."],
  tafel: [
    { format: "rechnen", titel: "Zehner plus Zehner", sym: "🟦", auftrag: "Denkt an die kleine Aufgabe. Was ist das Ergebnis?", woerter: [["30 + 40 = ?", 70], ["20 + 50 = ?", 70], ["60 + 30 = ?", 90], ["10 + 70 = ?", 80], ["40 + 40 = ?", 80], ["50 + 50 = ?", 100], ["20 + 20 = ?", 40], ["70 + 20 = ?", 90]] },
    { format: "rechnen", titel: "Zehner minus Zehner", sym: "➖", auftrag: "Rechnet minus mit Zehnern.", woerter: [["80 − 30 = ?", 50], ["90 − 40 = ?", 50], ["60 − 20 = ?", 40], ["100 − 50 = ?", 50], ["70 − 60 = ?", 10], ["50 − 30 = ?", 20], ["40 − 10 = ?", 30], ["90 − 70 = ?", 20]] },
    { format: "wahl", titel: "Welche kleine Aufgabe hilft?", sym: "💡", auftrag: "Welche kleine Aufgabe hilft bei der großen?", woerter: [W("**60 + 30**", "6 + 3", "6 + 30", "60 + 3"), W("**80 − 50**", "8 − 5", "80 − 5", "8 − 50"), W("**20 + 70**", "2 + 7", "20 + 7", "2 + 70"), W("**90 − 60**", "9 − 6", "90 − 6", "9 − 60"), W("**40 + 50**", "4 + 5", "40 + 5", "4 + 50"), W("**70 − 30**", "7 − 3", "70 − 3", "7 − 30")] }
  ],
  blatt: { titel: "Rechnen mit Zehnern", extra: "Finde drei Aufgaben mit Zehnern, die 100 ergeben.", stufen: {
    "1": [ { format: "rechnen", text: "Rechne. Schreibe das Ergebnis ins Kästchen.", woerter: [["20 + 30 = ?", 50], ["40 + 50 = ?", 90], ["10 + 60 = ?", 70], ["30 + 30 = ?", 60], ["50 + 20 = ?", 70], ["60 + 40 = ?", 100]] },
           { format: "rechnen", text: "Rechne minus.", woerter: [["70 − 20 = ?", 50], ["90 − 30 = ?", 60], ["50 − 40 = ?", 10], ["80 − 60 = ?", 20], ["60 − 30 = ?", 30], ["100 − 70 = ?", 30]] },
           { format: "wahl", text: "Welche kleine Aufgabe hilft? Kreise ein.", woerter: [W("**50 + 40**", "5 + 4", "50 + 4", "5 + 40"), W("**70 − 20**", "7 − 2", "70 − 2", "7 − 20"), W("**30 + 60**", "3 + 6", "30 + 6", "3 + 60"), W("**80 − 40**", "8 − 4", "80 − 4", "8 − 40")] } ],
    "2": [ { format: "rechnen", text: "Rechne. Schreibe die fehlende Zahl ins Kästchen.", woerter: [["30 + ? = 80", 50], ["? + 40 = 70", 30], ["60 + ? = 100", 40], ["? + 20 = 90", 70], ["45 + 30 = ?", 75], ["26 + 50 = ?", 76]] },
           { format: "rechnen", text: "Rechne minus.", woerter: [["90 − ? = 40", 50], ["? − 30 = 50", 80], ["100 − ? = 20", 80], ["78 − 40 = ?", 38], ["65 − 20 = ?", 45], ["99 − 50 = ?", 49]] },
           { format: "wahl", text: "Welche kleine Aufgabe hilft? Kreise ein.", woerter: [W("**47 + 30**", "4 + 3", "47 + 3", "7 + 3"), W("**86 − 40**", "8 − 4", "86 − 4", "6 − 4"), W("**52 + 20**", "5 + 2", "52 + 2", "2 + 2"), W("**93 − 60**", "9 − 6", "93 − 6", "3 − 6")] } ] } }
},

/* ======================= MATHE · Formen ======================= */
{ id: "k1-formen", thema: "formen", klasse: "1", fach: "Mathe", heft: "Flex und Flo 1 · Formen",
  titel: "Formen entdecken", dauer: 40, ziel: "Kreis, Dreieck, Viereck erkennen und in der Umwelt finden",
  merke: "Ein **Kreis** ist rund. Ein **Dreieck** hat **3** Ecken. Ein **Viereck** hat **4** Ecken.",
  einstieg: { bild: "", text: "🔴 🔺 🟦", frage: "Welche Formen seht ihr? Wie heißen sie?", loesung: "**Kreis**, **Dreieck**, **Viereck**" },
  erklaer: ["Der **Kreis** ist ganz **rund**. Er hat **keine** Ecken.", "Das **Dreieck** hat **3** Ecken und **3** Seiten.", "Das **Viereck** hat **4** Ecken und **4** Seiten.", "Ein **Quadrat** ist ein Viereck mit **4 gleich langen** Seiten.", "Formen finden wir überall: Die Uhr ist ein **Kreis**, die Tafel ein **Viereck**."],
  tafel: [
    { format: "wahl", titel: "Wie heißt die Form?", sym: "🔺", auftrag: "Wie heißt diese Form?", woerter: [W("🔺", "Dreieck", "Kreis", "Viereck"), W("🔵", "Kreis", "Dreieck", "Viereck"), W("🟩", "Viereck", "Kreis", "Dreieck"), W("🟡", "Kreis", "Viereck", "Dreieck"), W("🔻", "Dreieck", "Viereck", "Kreis"), W("🟥", "Viereck", "Dreieck", "Kreis")] },
    { format: "wahl", titel: "Wie viele Ecken?", sym: "📐", auftrag: "Zählt die Ecken.", woerter: [W("🔺", "3", "4", "0"), W("🟦", "4", "3", "0"), W("🔴", "0", "3", "4"), W("⬛", "4", "0", "3"), W("🔻", "3", "0", "4"), W("🟠", "0", "4", "3")] },
    { format: "wahl", titel: "Formen in der Welt", sym: "🌍", auftrag: "Welches Ding hat diese Form?", woerter: [W("**Kreis**", "⚽", "📖", "⛺"), W("**Dreieck**", "⛺", "⚽", "🚪"), W("**Viereck**", "🚪", "🌕", "🍕"), W("**Kreis**", "🕐", "📺", "🔺"), W("**Viereck**", "📖", "🍩", "⛺"), W("**Dreieck**", "🍕", "📺", "🍪")] }
  ],
  blatt: { titel: "Formen", extra: "Male ein Haus nur aus Dreiecken und Vierecken.", stufen: {
    "1": [ { format: "wahl", text: "Wie heißt die Form? Kreise ein.", woerter: [W("🔵", "Kreis", "Dreieck", "Viereck"), W("🔺", "Dreieck", "Viereck", "Kreis"), W("🟩", "Viereck", "Dreieck", "Kreis"), W("🟠", "Kreis", "Viereck", "Dreieck")] },
           { format: "wahl", text: "Wie viele Ecken? Kreise ein.", woerter: [W("🟥", "4", "3", "0"), W("🔺", "3", "4", "0"), W("🟡", "0", "3", "4"), W("🔻", "3", "0", "4")] },
           { format: "wahl", text: "Welches Ding hat diese Form? Kreise ein.", woerter: [W("**Kreis**", "🍪", "🚪", "⛺"), W("**Dreieck**", "⛺", "📖", "🍩"), W("**Viereck**", "📺", "🌕", "🍕"), W("**Kreis**", "⚽", "📖", "⛺")] } ],
    "2": [ { format: "wahl", text: "Wie heißt die Form? Kreise ein.", woerter: [W("⬛", "Quadrat", "Dreieck", "Kreis"), W("🔻", "Dreieck", "Quadrat", "Kreis"), W("🔵", "Kreis", "Quadrat", "Dreieck"), W("🟪", "Quadrat", "Kreis", "Dreieck")] },
           { format: "wahl", text: "Wie viele Ecken haben beide Formen zusammen? Kreise ein.", woerter: [W("🔺 🔺", "6", "3", "8"), W("🟦 🔺", "7", "6", "8"), W("🟦 🟦", "8", "4", "7"), W("🔴 🔺", "3", "4", "0")] },
           { format: "wahl", text: "Welches Ding hat diese Form? Kreise ein.", woerter: [W("**Dreieck**", "🍕", "🕐", "📖"), W("**Kreis**", "🕐", "🚪", "⛺"), W("**Viereck**", "🖼️", "⚽", "🍕"), W("**Kreis**", "🍩", "📺", "⛺")] } ] } }
},
{ id: "k2-formen-ecken", thema: "formen", klasse: "2", fach: "Mathe", heft: "Flex und Flo 2 · Geometrie",
  titel: "Ecken, Seiten und Formen", dauer: 40, ziel: "Flächenformen nach Ecken und Seiten unterscheiden, Quadrat und Rechteck erkennen",
  merke: "Ein **Rechteck** hat **4 Ecken**, gegenüberliegende Seiten sind **gleich lang**. Beim **Quadrat** sind **alle 4 Seiten** gleich lang.",
  einstieg: { bild: "", text: "🟦  ▬", frage: "Beide Formen haben 4 Ecken. Was ist der Unterschied?", loesung: "Beim **Quadrat** sind alle Seiten gleich lang, beim **Rechteck** nicht." },
  erklaer: ["**Ecken** sind die Spitzen einer Form. **Seiten** sind die geraden Linien.", "Ein **Dreieck** hat **3 Ecken** und **3 Seiten**.", "Ein **Rechteck** hat **4 Ecken**. Die **gegenüberliegenden** Seiten sind gleich lang.", "Ein **Quadrat** ist ein besonderes Rechteck: **alle 4 Seiten** sind gleich lang.", "Ein **Kreis** hat **keine** Ecken und **keine** geraden Seiten."],
  tafel: [
    { format: "wahl", titel: "Welche Form ist das?", sym: "🔎", auftrag: "Lest genau. Welche Form ist gemeint?", woerter: [W("3 Ecken, 3 Seiten", "Dreieck", "Quadrat", "Kreis"), W("4 gleich lange Seiten", "Quadrat", "Rechteck", "Dreieck"), W("keine Ecken, ganz rund", "Kreis", "Dreieck", "Rechteck"), W("4 Ecken, zwei lange und zwei kurze Seiten", "Rechteck", "Quadrat", "Dreieck"), W("6 Ecken", "Sechseck", "Fünfeck", "Viereck"), W("5 Ecken", "Fünfeck", "Sechseck", "Viereck")] },
    { format: "wahl", titel: "Ecken zählen", sym: "📐", auftrag: "Wie viele Ecken hat die Form?", woerter: [W("⬠ Fünfeck", "5", "4", "6"), W("⬡ Sechseck", "6", "5", "8"), W("▬ Rechteck", "4", "2", "6"), W("🔺 Dreieck", "3", "4", "2"), W("⬛ Quadrat", "4", "3", "8"), W("🔴 Kreis", "0", "1", "4")] },
    { format: "rechnen", titel: "Ecken zusammenzählen", sym: "➕", auftrag: "Wie viele Ecken sind es zusammen?", woerter: [["🔺 + 🔺 = ? Ecken", 6], ["⬛ + 🔺 = ? Ecken", 7], ["⬛ + ⬛ = ? Ecken", 8], ["⬡ + 🔺 = ? Ecken", 9], ["⬠ + ⬠ = ? Ecken", 10], ["🔺 + 🔺 + 🔺 = ? Ecken", 9]] }
  ],
  blatt: { titel: "Ecken und Seiten", extra: "Suche im Klassenzimmer ein Quadrat und ein Rechteck und schreibe sie auf.", stufen: {
    "1": [ { format: "wahl", text: "Welche Form ist gemeint? Kreise ein.", woerter: [W("3 Ecken", "Dreieck", "Viereck", "Kreis"), W("4 gleich lange Seiten", "Quadrat", "Dreieck", "Kreis"), W("keine Ecken", "Kreis", "Quadrat", "Dreieck"), W("4 Ecken, nicht alle Seiten gleich lang", "Rechteck", "Quadrat", "Kreis")] },
           { format: "wahl", text: "Wie viele Ecken? Kreise ein.", woerter: [W("▬", "4", "2", "6"), W("⬠", "5", "4", "6"), W("🔺", "3", "4", "2"), W("⬡", "6", "5", "4")] },
           { format: "rechnen", text: "Wie viele Ecken sind es zusammen?", woerter: [["🔺 + 🔺 = ?", 6], ["⬛ + ⬛ = ?", 8], ["🔺 + ⬛ = ?", 7], ["⬠ + 🔺 = ?", 8]] } ],
    "2": [ { format: "wahl", text: "Welche Form ist gemeint? Kreise ein.", woerter: [W("5 Ecken und 5 Seiten", "Fünfeck", "Sechseck", "Viereck"), W("4 Ecken, alle Seiten gleich", "Quadrat", "Rechteck", "Fünfeck"), W("6 Seiten", "Sechseck", "Fünfeck", "Dreieck"), W("3 Seiten", "Dreieck", "Viereck", "Kreis")] },
           { format: "wahl", text: "Wie viele Seiten? Kreise ein.", woerter: [W("⬡", "6", "5", "8"), W("⬛", "4", "8", "2"), W("⬠", "5", "6", "4"), W("🔴", "0", "1", "4")] },
           { format: "rechnen", text: "Wie viele Ecken sind es zusammen?", woerter: [["⬡ + ⬡ = ?", 12], ["⬠ + ⬛ = ?", 9], ["🔺 + ⬡ = ?", 9], ["⬛ + ⬛ + 🔺 = ?", 11]] } ] } }
},

/* ======================= LERNEN LERNEN · Zuhören ======================= */
{ id: "k1-zuhoeren", thema: "zuhoeren", klasse: "1", fach: "Lernen lernen", heft: "Lernen lernen · Zuhören",
  titel: "Gut zuhören", dauer: 40, ziel: "Wissen, wie gutes Zuhören geht, und kurze Aufträge genau behalten",
  merke: "Gut zuhören: **anschauen** 👀, **leise sein** 🤫, **im Kopf mitsprechen** 💭 und **nachfragen**, wenn etwas unklar ist.",
  einstieg: { bild: "👂", text: "Ohren auf!", frage: "Woran merkt man, dass jemand gut zuhört?", loesung: "Er **schaut** her, ist **leise** und kann es **nachsagen**." },
  erklaer: ["Gute Zuhörer **schauen** die Person an, die spricht.", "Sie sind **leise** und machen nichts anderes nebenbei.", "Sie **sprechen im Kopf mit** – so bleibt der Auftrag hängen.", "Wenn etwas unklar ist, **fragen** sie nach.", "Heute trainieren wir unsere **Zuhör-Ohren**!"],
  tafel: [
    { format: "wahl", titel: "Guter Zuhörer?", sym: "👂", auftrag: "Hört gut zu. Ist das ein guter Zuhörer?", woerter: [J("Er schaut die Lehrerin an.", true), J("Sie spielt mit dem Stift.", false), J("Er ist leise.", true), J("Sie redet mit dem Nachbarn.", false), J("Er fragt nach.", true), J("Sie schaut aus dem Fenster.", false)] },
    { format: "wahl", titel: "Hör genau hin", sym: "🎧", auftrag: "Die Lehrerin liest vor: „Lea hat einen roten Ball und einen Hund.“ Was stimmt?", woerter: [W("Was hat Lea?", "⚽", "🧸", "🚲"), W("Welches Tier hat Lea?", "🐶", "🐱", "🐰"), W("Welche Farbe hat der Ball?", "🔴", "🔵", "🟡"), W("Wer hat den Ball?", "Lea", "Tom", "Oma"), W("Wie viele Tiere hat Lea?", "1", "2", "3"), W("Ist der Ball blau?", "nein", "ja", "weiß nicht")] },
    { format: "wahl", titel: "Was kommt zuerst?", sym: "1️⃣", auftrag: "Hört den Auftrag. Was macht ihr zuerst?", woerter: [W("Hol das Heft, dann den Stift.", "📒", "✏️", "🎒"), W("Erst Hände waschen, dann essen.", "🧼", "🍎", "🥤"), W("Zieh die Jacke an, dann die Mütze.", "🧥", "🧢", "👟"), W("Erst lesen, dann malen.", "📖", "🖍️", "✂️"), W("Erst aufstehen, dann frühstücken.", "🛏️", "🥣", "🎒"), W("Erst Zähne putzen, dann schlafen.", "🪥", "😴", "📖")] }
  ],
  blatt: { titel: "Gut zuhören", extra: "Male dich, wie du gut zuhörst.", stufen: {
    "1": [ { format: "wahl", text: "Ist das ein guter Zuhörer? Kreise ein.", woerter: [J("anschauen 👀", true), J("dazwischenrufen 📢", false), J("leise sein 🤫", true), J("herumzappeln 🤸", false)] },
           { format: "wahl", text: "Hör zu: „Ben hat eine grüne Mütze und eine Katze.“ Kreise ein.", woerter: [W("Was hat Ben?", "🧢", "👟", "🧤"), W("Welche Farbe?", "🟢", "🔴", "🔵"), W("Welches Tier?", "🐱", "🐶", "🐭"), W("Wer?", "Ben", "Lea", "Opa")] },
           { format: "wahl", text: "Hör zu: Was machst du zuerst? Kreise ein.", woerter: [W("Erst Schuhe, dann Jacke.", "👟", "🧥", "🧢"), W("Erst trinken, dann spielen.", "🥤", "⚽", "🧸"), W("Erst malen, dann schneiden.", "🖍️", "✂️", "📖"), W("Erst Ranzen packen, dann losgehen.", "🎒", "🚶", "🏫")] } ],
    "2": [ { format: "wahl", text: "Ist das ein guter Zuhörer? Kreise ein.", woerter: [J("Ich schaue die Person an.", true), J("Ich rede gleich dazwischen.", false), J("Ich spreche im Kopf mit.", true), J("Ich male nebenbei.", false), J("Ich frage nach, wenn ich etwas nicht verstehe.", true)] },
           { format: "wahl", text: "Hör zu: „Opa fährt mit dem Bus zum Bäcker und kauft drei Brötchen.“ Kreise ein.", woerter: [W("Wer?", "Opa", "Oma", "Ben"), W("Womit?", "🚌", "🚲", "🚗"), W("Was kauft er?", "🥖", "🍰", "🥛"), W("Wie viele?", "3", "2", "4")] },
           { format: "wahl", text: "Hör zu: Was machst du als Zweites? Kreise ein.", woerter: [W("Heft holen, Seite aufschlagen, Namen schreiben.", "📄", "📒", "✍️"), W("Hände waschen, essen, aufräumen.", "🍎", "🧼", "🧹"), W("Jacke an, Mütze auf, Schuhe zu.", "🧢", "🧥", "👟"), W("Lesen, malen, abgeben.", "🖍️", "📖", "📤")] } ] } }
},
{ id: "k2-zuhoeren", thema: "zuhoeren", klasse: "2", fach: "Lernen lernen", heft: "Lernen lernen · Zuhören",
  titel: "Zuhören wie ein Profi", dauer: 40, ziel: "Wichtige Informationen heraushören und Aufträge in der richtigen Reihenfolge behalten",
  merke: "Profi-Zuhörer achten auf **Wer? Was? Wann? Wo?** und merken sich die **Reihenfolge**: erst – dann – zum Schluss.",
  einstieg: { bild: "📢", text: "Durchsage!", frage: "Bei einer Durchsage ist viel los. Was müsst ihr euch merken?", loesung: "**Wer? Was? Wann? Wo?**" },
  erklaer: ["Beim Zuhören fragen wir uns: **Wer?** **Was?** **Wann?** **Wo?**", "Diese **W-Fragen** helfen, das **Wichtige** zu finden.", "Bei Aufträgen achten wir auf die **Reihenfolge**: **erst**, **dann**, **zum Schluss**.", "Wir wiederholen den Auftrag **im Kopf**.", "Wer etwas vergessen hat, **fragt** nach – das ist schlau!"],
  tafel: [
    { format: "wahl", titel: "Die W-Fragen", sym: "❓", auftrag: "Hört zu: „Morgen um 8 Uhr gehen wir in den Zoo. Treffpunkt ist das Schultor.“", woerter: [W("Wohin?", "Zoo", "Kino", "Schwimmbad"), W("Wann?", "8 Uhr", "9 Uhr", "10 Uhr"), W("Wo ist der Treffpunkt?", "Schultor", "Bahnhof", "Turnhalle"), W("Welcher Tag?", "morgen", "heute", "Freitag"), W("Wer geht?", "wir", "die Eltern", "nur Ben"), W("Was ist der Treffpunkt?", "das Schultor", "der Bus", "das Klassenzimmer")] },
    { format: "wahl", titel: "Die richtige Reihenfolge", sym: "🔢", auftrag: "Hört den Auftrag. Was kommt als Zweites?", woerter: [W("Erst Heft holen, dann Datum schreiben, zum Schluss Aufgabe 1.", "Datum schreiben", "Heft holen", "Aufgabe 1"), W("Erst lesen, dann unterstreichen, zum Schluss abschreiben.", "unterstreichen", "lesen", "abschreiben"), W("Erst Hände waschen, dann Tisch decken, zum Schluss essen.", "Tisch decken", "essen", "Hände waschen"), W("Erst rechnen, dann vergleichen, zum Schluss abgeben.", "vergleichen", "rechnen", "abgeben"), W("Erst Jacke, dann Schal, zum Schluss Mütze.", "Schal", "Mütze", "Jacke"), W("Erst aufräumen, dann Ranzen packen, zum Schluss Stuhl hochstellen.", "Ranzen packen", "aufräumen", "Stuhl hochstellen")] },
    { format: "wahl", titel: "Profi oder nicht?", sym: "🏅", auftrag: "Ist das Zuhören wie ein Profi?", woerter: [J("Ich wiederhole den Auftrag im Kopf.", true), J("Ich antworte, bevor die Frage fertig ist.", false), J("Ich achte auf die W-Fragen.", true), J("Ich denke an die Pause.", false), J("Ich frage nach, wenn ich etwas vergessen habe.", true), J("Ich rate einfach.", false)] }
  ],
  blatt: { titel: "Profi-Zuhören", extra: "Schreibe auf, wann dir Zuhören schwerfällt und was dir hilft.", stufen: {
    "1": [ { format: "wahl", text: "Hör zu: „Am Freitag backen wir in der Küche Kekse.“ Kreise ein.", woerter: [W("Wann?", "Freitag", "Montag", "heute"), W("Wo?", "Küche", "Turnhalle", "Garten"), W("Was?", "Kekse", "Pizza", "Brot"), W("Wer?", "wir", "Oma", "der Bäcker")] },
           { format: "wahl", text: "Was kommt als Zweites? Kreise ein.", woerter: [W("Erst malen, dann schneiden, zum Schluss kleben.", "schneiden", "malen", "kleben"), W("Erst Schuhe, dann Jacke, zum Schluss Mütze.", "Jacke", "Mütze", "Schuhe"), W("Erst lesen, dann malen, zum Schluss zeigen.", "malen", "zeigen", "lesen"), W("Erst aufstehen, dann waschen, zum Schluss essen.", "waschen", "essen", "aufstehen")] },
           { format: "wahl", text: "Profi oder nicht? Kreise ein.", woerter: [J("Ich schaue hin.", true), J("Ich rede dazwischen.", false), J("Ich frage nach.", true), J("Ich spiele nebenbei.", false)] } ],
    "2": [ { format: "wahl", text: "Hör zu: „Am Dienstag um 9 Uhr kommt die Zahnärztin in die 2b.“ Kreise ein.", woerter: [W("Wer kommt?", "Zahnärztin", "Polizistin", "Bäckerin"), W("Um wie viel Uhr?", "9 Uhr", "8 Uhr", "10 Uhr"), W("In welche Klasse?", "2b", "1a", "2a"), W("An welchem Tag?", "Dienstag", "Donnerstag", "Mittwoch")] },
           { format: "wahl", text: "Lies genau. Was kommt zuerst? Kreise ein.", woerter: [W("Zum Schluss abgeben, vorher prüfen, am Anfang rechnen.", "rechnen", "prüfen", "abgeben"), W("Nach dem Lesen markieren, danach erzählen.", "lesen", "markieren", "erzählen"), W("Vor dem Fegen die Stühle hoch.", "Stühle hoch", "fegen", "Licht aus"), W("Erst das Datum, aber davor den Namen.", "Namen", "Datum", "Aufgabe 1")] },
           { format: "wahl", text: "Profi oder nicht? Kreise ein.", woerter: [J("Ich achte auf die W-Fragen.", true), J("Ich höre nur halb hin.", false), J("Ich wiederhole im Kopf.", true), J("Ich rate einfach.", false)] } ] } }
},

/* ======================= LERNEN LERNEN · Genau hinschauen ======================= */
{ id: "k1-hinschauen", thema: "konzentration", klasse: "1", fach: "Lernen lernen", heft: "Lernen lernen · Konzentration",
  titel: "Genau hinschauen", dauer: 40, ziel: "Konzentriert vergleichen, Unterschiede finden und zählen",
  merke: "Beim genauen Hinschauen gehe ich **Stück für Stück** vor, von **links nach rechts**, und **prüfe** noch einmal.",
  einstieg: { bild: "", text: "🐶🐶🐱🐶", frage: "Ein Tier ist anders. Welches?", loesung: "Die **Katze** 🐱 ist anders." },
  erklaer: ["Unsere Augen sind schnell – manchmal **zu** schnell.", "Wir schauen **Stück für Stück**, von **links nach rechts**.", "Wir zeigen mit dem **Finger** mit.", "Zum Schluss **prüfen** wir noch einmal.", "So finden wir jeden Unterschied!"],
  tafel: [
    { format: "wahl", titel: "Was ist anders?", sym: "🔍", auftrag: "Ein Bild ist anders. Welches?", woerter: [W("🍎🍎🍐🍎", "🍐", "🍎", "🍌"), W("⭐⭐⭐🌙", "🌙", "⭐", "☀️"), W("🐟🐠🐟🐟", "🐠", "🐟", "🐳"), W("🚗🚗🚕🚗", "🚕", "🚗", "🚌"), W("🌷🌷🌷🌹", "🌹", "🌷", "🌻"), W("🐤🐥🐤🐤", "🐥", "🐤", "🐔")] },
    { format: "wahl", titel: "Zähle genau", sym: "🔢", auftrag: "Wie oft siehst du den Stern ⭐?", woerter: [W("⭐🌙⭐☀️⭐", "3", "2", "4"), W("🌙⭐🌙🌙", "1", "2", "3"), W("⭐⭐🌙⭐⭐", "4", "3", "5"), W("☀️⭐☀️⭐", "2", "1", "3"), W("⭐🌙⭐⭐🌙⭐", "4", "3", "5"), W("🌙☀️🌙", "0", "1", "2")] },
    { format: "wahl", titel: "Welcher Buchstabe ist anders?", sym: "🔤", auftrag: "Ein Buchstabe ist anders. Welcher?", woerter: [W("b b d b", "d", "b", "p"), W("M M M W", "W", "M", "N"), W("a a o a", "o", "a", "e"), W("E E F E", "F", "E", "L"), W("n n u n", "u", "n", "m"), W("p q p p", "q", "p", "b")] }
  ],
  blatt: { titel: "Genau hinschauen", extra: "Male zwei Bilder, die sich in einer Kleinigkeit unterscheiden.", stufen: {
    "1": [ { format: "wahl", text: "Was ist anders? Kreise ein.", woerter: [W("🐱🐱🐶🐱", "🐶", "🐱", "🐭"), W("🍌🍌🍌🍎", "🍎", "🍌", "🍐"), W("🚲🚲🛴🚲", "🛴", "🚲", "🚗"), W("☀️🌙☀️☀️", "🌙", "☀️", "⭐")] },
           { format: "wahl", text: "Wie oft siehst du den Apfel 🍎? Kreise ein.", woerter: [W("🍎🍐🍎", "2", "1", "3"), W("🍎🍎🍎🍐", "3", "2", "4"), W("🍐🍎🍐🍐", "1", "2", "0"), W("🍎🍐🍎🍎🍎", "4", "3", "5")] },
           { format: "wahl", text: "Welcher Buchstabe ist anders? Kreise ein.", woerter: [W("O O O Q", "Q", "O", "C"), W("i i l i", "l", "i", "j"), W("S S S Z", "Z", "S", "C"), W("m m m n", "n", "m", "w")] } ],
    "2": [ { format: "wahl", text: "Was ist anders? Kreise ein.", woerter: [W("🐟🐟🐟🐠🐟", "🐠", "🐟", "🐡"), W("🌲🌳🌲🌲🌲", "🌳", "🌲", "🌴"), W("😀😀😃😀", "😃", "😀", "😁"), W("🔵🔵🔵🟣🔵", "🟣", "🔵", "🟢")] },
           { format: "wahl", text: "Wie oft siehst du den Stern ⭐? Kreise ein.", woerter: [W("⭐🌟⭐⭐🌟⭐", "4", "3", "6"), W("🌟⭐🌟🌟", "1", "2", "3"), W("⭐⭐🌟⭐🌟⭐⭐", "5", "4", "6"), W("🌟🌟🌟", "0", "1", "3")] },
           { format: "wahl", text: "Welches Wort ist anders? Kreise ein.", woerter: [W("Haus Haus Maus Haus", "Maus", "Haus", "Laus"), W("Ball Ball Bell Ball", "Bell", "Ball", "Bild"), W("Nase Hase Nase Nase", "Hase", "Nase", "Vase"), W("Tor Tor Tor Ton", "Ton", "Tor", "Tal")] } ] } }
},
{ id: "k2-hinschauen", thema: "konzentration", klasse: "2", fach: "Lernen lernen", heft: "Lernen lernen · Konzentration",
  titel: "Konzentriert bleiben", dauer: 40, ziel: "Wissen, was beim Konzentrieren hilft, und genau vergleichen und zählen",
  merke: "Konzentriert arbeiten: **Tisch frei**, **eine Aufgabe nach der anderen**, **genau hinschauen** und **zum Schluss prüfen**.",
  einstieg: { bild: "", text: "b d b p b q", frage: "Wie oft steht hier das b? Achtung, Fallen!", loesung: "**3** mal – d, p und q sind Fallen." },
  erklaer: ["Konzentration ist wie ein **Scheinwerfer**: Er leuchtet auf **eine** Sache.", "Ein **freier Tisch** hilft: nur das, was ich brauche.", "Ich mache **eine Aufgabe nach der anderen**.", "Ich schaue **Stück für Stück** – mit dem Finger.", "Zum Schluss **prüfe** ich noch einmal."],
  tafel: [
    { format: "wahl", titel: "Fallen-Buchstaben", sym: "🔍", auftrag: "Wie oft steht das b? Achtung: d, p und q sind Fallen!", woerter: [W("b d b p b", "3", "2", "4"), W("d b d d b", "2", "3", "1"), W("p b q b b b", "4", "3", "5"), W("b b d b p", "3", "4", "2"), W("d d p q b", "1", "2", "0"), W("b q b b d b", "4", "3", "5")] },
    { format: "wahl", titel: "Was hilft beim Konzentrieren?", sym: "💡", auftrag: "Hilft das beim Konzentrieren?", woerter: [J("Der Tisch ist aufgeräumt.", true), J("Das Handy liegt daneben.", false), J("Ich trinke einen Schluck Wasser.", true), J("Ich mache drei Sachen gleichzeitig.", false), J("Ich mache eine kurze Pause.", true), J("Ich quatsche mit dem Nachbarn.", false)] },
    { format: "wahl", titel: "Welches Wort ist anders?", sym: "🔤", auftrag: "Ein Wort ist anders. Welches?", woerter: [W("Hund Hund Hand Hund", "Hand", "Hund", "Mund"), W("Tisch Fisch Tisch Tisch", "Fisch", "Tisch", "Tasche"), W("Baum Baum Raum Baum", "Raum", "Baum", "Bauch"), W("Kerze Kerze Kerze Kreuze", "Kreuze", "Kerze", "Kerne"), W("Nest Rest Nest Nest", "Rest", "Nest", "Test"), W("Wolke Wolle Wolke Wolke", "Wolle", "Wolke", "Wolf")] }
  ],
  blatt: { titel: "Konzentriert bleiben", extra: "Schreibe auf: Was hilft DIR am meisten beim Konzentrieren?", stufen: {
    "1": [ { format: "wahl", text: "Wie oft steht das b? Kreise ein.", woerter: [W("b d b", "2", "1", "3"), W("b b d b", "3", "2", "4"), W("d d b", "1", "2", "0"), W("b p b b", "3", "2", "4")] },
           { format: "wahl", text: "Hilft das beim Konzentrieren? Kreise ein.", woerter: [J("Tisch frei machen", true), J("Spielzeug auf dem Tisch", false), J("Wasser trinken", true), J("herumlaufen", false)] },
           { format: "wahl", text: "Welches Wort ist anders? Kreise ein.", woerter: [W("Maus Maus Mais Maus", "Mais", "Maus", "Mus"), W("Rose Hose Rose Rose", "Hose", "Rose", "Dose"), W("Eis Eis Ei Eis", "Ei", "Eis", "Eins"), W("Mond Mund Mond Mond", "Mund", "Mond", "Hund")] } ],
    "2": [ { format: "wahl", text: "Wie oft steht das b? Achtung, Fallen! Kreise ein.", woerter: [W("b d p b q b d b", "4", "3", "5"), W("d b b p d q b", "3", "2", "4"), W("q p b d b b b d", "4", "3", "5"), W("p q d b p q", "1", "2", "0")] },
           { format: "wahl", text: "Hilft das beim Konzentrieren? Kreise ein.", woerter: [J("eine Aufgabe nach der anderen", true), J("Musik mit Gesang nebenbei", false), J("mit dem Finger mitzeigen", true), J("schnell, schnell, fertig", false), J("am Ende noch einmal prüfen", true)] },
           { format: "wahl", text: "Welches Wort ist anders? Kreise ein.", woerter: [W("Blume Blume Bluse Blume", "Bluse", "Blume", "Blase"), W("Tasse Tasche Tasse Tasse", "Tasche", "Tasse", "Kasse"), W("Stern Stein Stern Stern", "Stein", "Stern", "Stirn"), W("Birne Birne Biene Birne", "Biene", "Birne", "Bühne")] } ] } }
},

/* ======================= LERNEN LERNEN · Hilfe holen ======================= */
{ id: "k1-hilfe", thema: "hilfe", klasse: "1", fach: "Lernen lernen", heft: "Lernen lernen · Hilfe holen",
  titel: "Ich weiß nicht weiter", dauer: 40, ziel: "Die Hilfe-Treppe kennen und passende Hilfe holen",
  merke: "Die **Hilfe-Treppe**: 1. **noch mal schauen** 👀 · 2. **Hilfsmittel** 🧰 · 3. **Nachbarn leise fragen** 🤫 · 4. **Hand heben** ✋",
  einstieg: { bild: "🤔", text: "Hilfe!", frage: "Was machst du, wenn du bei einer Aufgabe nicht weiterkommst?", loesung: "Wir gehen die **Hilfe-Treppe** hoch." },
  erklaer: ["Jeder kommt mal nicht weiter – das ist **normal**.", "Stufe 1: **Noch einmal genau schauen** oder zuhören.", "Stufe 2: Ein **Hilfsmittel** nehmen, zum Beispiel die Buchstabentabelle.", "Stufe 3: Den **Nachbarn leise fragen**.", "Stufe 4: **Hand heben** und warten."],
  tafel: [
    { format: "wahl", titel: "Gute Idee?", sym: "🚦", auftrag: "Du weißt nicht weiter. Ist das eine gute Idee?", woerter: [G("noch einmal genau hinschauen", true), G("weinen und aufhören", false), G("den Nachbarn leise fragen", true), G("laut in die Klasse rufen", false), G("Hand heben und warten", true), G("vom Nachbarn abschreiben", false)] },
    { format: "wahl", titel: "Welche Stufe?", sym: "🪜", auftrag: "Welche Stufe der Hilfe-Treppe ist das?", woerter: [W("👀 noch mal schauen", "1", "2", "4"), W("🧰 Hilfsmittel nehmen", "2", "1", "3"), W("🤫 Nachbarn fragen", "3", "4", "1"), W("✋ Hand heben", "4", "3", "2"), W("🔤 in die Buchstabentabelle schauen", "2", "4", "1"), W("👂 Auftrag noch mal anhören", "1", "3", "4")] },
    { format: "wahl", titel: "Was hilft?", sym: "🧰", auftrag: "Welches Hilfsmittel hilft hier?", woerter: [W("Wie sieht das M aus?", "🔤 Buchstabentabelle", "📏 Lineal", "✂️ Schere"), W("Ich muss eine Linie ziehen.", "📏 Lineal", "🔤 Buchstabentabelle", "🧴 Kleber"), W("Wie viel ist 4 + 3?", "🧮 Rechenkette", "✂️ Schere", "🖍️ Wachsmalstift"), W("Ich weiß nicht mehr, was ich tun soll.", "👂 Auftrag noch mal anhören", "😴 schlafen", "🧸 spielen"), W("Ich muss etwas ausschneiden.", "✂️ Schere", "📏 Lineal", "🧮 Rechenkette"), W("Wie viele sind 6 und 2?", "🧮 Rechenkette", "🧴 Kleber", "🔤 Buchstabentabelle")] }
  ],
  blatt: { titel: "Die Hilfe-Treppe", extra: "Male dich auf deiner Lieblings-Stufe der Hilfe-Treppe.", stufen: {
    "1": [ { format: "wahl", text: "Gute Idee? Kreise ein.", woerter: [G("noch mal schauen 👀", true), G("aufgeben 😭", false), G("Hand heben ✋", true), G("abschreiben 👀📄", false)] },
           { format: "wahl", text: "Welche Stufe ist das? Kreise ein.", woerter: [W("👀", "1", "3", "4"), W("✋", "4", "2", "1"), W("🤫", "3", "1", "4"), W("🧰", "2", "4", "3")] },
           { format: "wahl", text: "Was hilft? Kreise ein.", woerter: [W("Linie ziehen", "📏", "✂️", "🧴"), W("Buchstaben finden", "🔤", "📏", "🖍️"), W("rechnen", "🧮", "✂️", "📏"), W("ausschneiden", "✂️", "🧮", "🔤")] } ],
    "2": [ { format: "wahl", text: "Gute Idee? Kreise ein.", woerter: [G("die Aufgabe noch einmal lesen", true), G("einfach irgendwas hinschreiben", false), G("die Wörterliste benutzen", true), G("mit dem Stuhl kippeln", false), G("leise fragen", true)] },
           { format: "wahl", text: "Welche Stufe kommt danach? Kreise ein.", woerter: [W("nach 👀 noch mal schauen", "🧰", "✋", "🤫"), W("nach 🧰 Hilfsmittel", "🤫", "👀", "✋"), W("nach 🤫 Nachbarn fragen", "✋", "👀", "🧰"), W("ganz am Anfang", "👀", "✋", "🤫")] },
           { format: "wahl", text: "Was hilft? Kreise ein.", woerter: [W("Wie schreibt man das Wort?", "Wörterliste", "Lineal", "Schere"), W("Ich verrechne mich.", "Rechenkette", "Kleber", "Buntstift"), W("Was soll ich tun?", "Auftrag lesen", "Pause", "Heft zu"), W("Linie ziehen", "Lineal", "Wörterliste", "Kleber")] } ] } }
},
{ id: "k2-hilfe", thema: "hilfe", klasse: "2", fach: "Lernen lernen", heft: "Lernen lernen · Hilfe holen",
  titel: "Gute Fragen stellen", dauer: 40, ziel: "Die Hilfe-Treppe nutzen und genaue Fragen stellen",
  merke: "Eine **gute Frage** ist **genau**: „Was bedeutet **unterstreichen** in Aufgabe 2?“ statt „Ich versteh nix.“",
  einstieg: { bild: "🙋", text: "„Ich versteh das nicht!“", frage: "Kann die Lehrerin mit diesem Satz helfen? Was wäre besser?", loesung: "Besser ist eine **genaue Frage**: Welche Aufgabe? Welches Wort?" },
  erklaer: ["Zuerst gehen wir die **Hilfe-Treppe**: schauen, Hilfsmittel, Nachbar, Hand heben.", "Wenn wir fragen, fragen wir **genau**.", "Eine genaue Frage sagt: **welche Aufgabe** und **was** unklar ist.", "„Was heißt **ergänze** in Aufgabe 3?“ – so kann man schnell helfen.", "Fragen ist **schlau** – nicht peinlich!"],
  tafel: [
    { format: "wahl", titel: "Genau oder ungenau?", sym: "🎯", auftrag: "Ist das eine genaue Frage?", woerter: [J("Was bedeutet „ergänze“ in Aufgabe 2?", true), J("Ich versteh nix.", false), J("Muss ich bei Aufgabe 3 in ganzen Sätzen antworten?", true), J("Was soll ich machen?", false), J("Stimmt mein Ergebnis 48 bei Aufgabe 1?", true), J("Hilfe!", false)] },
    { format: "wahl", titel: "Die Hilfe-Treppe", sym: "🪜", auftrag: "Was ist der richtige nächste Schritt?", woerter: [W("Ich habe die Aufgabe noch einmal gelesen. Ich weiß es immer noch nicht.", "Hilfsmittel nehmen", "aufgeben", "Hand heben"), W("Die Wörterliste hilft nicht.", "Nachbarn leise fragen", "rufen", "abschreiben"), W("Auch der Nachbar weiß es nicht.", "Hand heben", "aufgeben", "laut fragen"), W("Ich weiß nicht, wie man „Fahrrad“ schreibt.", "Wörterliste", "Lineal", "Nachbar ärgern"), W("Die Lehrerin hilft gerade einem anderen Kind.", "weiterarbeiten und warten", "rufen", "gehen"), W("Ich habe den Auftrag nicht verstanden.", "noch einmal lesen", "einfach anfangen", "aufhören")] },
    { format: "wahl", titel: "Welche Frage ist besser?", sym: "💬", auftrag: "Welche Frage hilft der Lehrerin am meisten?", woerter: [W("Bei Mathe Aufgabe 2:", "Muss ich hier plus oder minus rechnen?", "Ich kann das nicht.", "Mathe ist doof."), W("Beim Lesen:", "Was bedeutet das Wort „Ufer“?", "Der Text ist komisch.", "Ich will nicht lesen."), W("Beim Schreiben:", "Schreibt man „Hund“ mit d oder t?", "Wie geht das?", "Ich bin fertig."), W("Bei der Aufgabe:", "Soll ich die Wörter abschreiben oder nur einkreisen?", "Was?", "Hä?"), W("Beim Malen:", "Soll ich das ganze Bild anmalen?", "Malen ist langweilig.", "Ich hab keinen Stift."), W("Bei der Hausaufgabe:", "Müssen wir die Seite 12 ganz machen?", "Was ist auf?", "Keine Lust.")] }
  ],
  blatt: { titel: "Gute Fragen", extra: "Schreibe eine genaue Frage zu einer Aufgabe, die dir schwerfällt.", stufen: {
    "1": [ { format: "wahl", text: "Genaue Frage? Kreise ein.", woerter: [J("Was heißt „unterstreichen“?", true), J("Ich versteh nix.", false), J("Muss ich bei Aufgabe 2 malen?", true), J("Was?", false)] },
           { format: "wahl", text: "Was ist der nächste Schritt? Kreise ein.", woerter: [W("Ich habe noch mal geschaut.", "Hilfsmittel", "aufgeben", "rufen"), W("Das Hilfsmittel hilft nicht.", "Nachbarn fragen", "abschreiben", "aufgeben"), W("Der Nachbar weiß es nicht.", "Hand heben", "rufen", "aufgeben"), W("Ganz am Anfang:", "noch mal schauen", "Hand heben", "rufen")] },
           { format: "wahl", text: "Welche Frage ist besser? Kreise ein.", woerter: [W("Beim Rechnen:", "Plus oder minus?", "Ich kann das nicht.", "Doof."), W("Beim Lesen:", "Was heißt „Ufer“?", "Komisch.", "Langweilig."), W("Beim Schreiben:", "Groß oder klein?", "Wie geht das?", "Fertig."), W("Bei der Aufgabe:", "Einkreisen oder abschreiben?", "Was?", "Hä?")] } ],
    "2": [ { format: "wahl", text: "Genaue Frage? Kreise ein.", woerter: [J("Was bedeutet „begründe“ in Aufgabe 4?", true), J("Ich komme nicht weiter.", false), J("Darf ich bei Aufgabe 1 die Wörterliste benutzen?", true), J("Wie geht das?", false)] },
           { format: "wahl", text: "Was ist der nächste Schritt? Kreise ein.", woerter: [W("Wie schreibt man „Fenster“?", "Wörterliste", "raten", "aufhören"), W("Die Lehrerin ist beschäftigt.", "weiterarbeiten", "rufen", "aufstehen"), W("Ich habe den Auftrag vergessen.", "noch einmal lesen", "raten", "aufgeben"), W("Ich habe alles versucht.", "Hand heben", "abschreiben", "aufgeben")] },
           { format: "wahl", text: "Welche Frage ist besser? Kreise ein.", woerter: [W("Aufgabe 3:", "In Sätzen antworten?", "Was soll das?", "Keine Lust."), W("Text:", "Wer ist „er“ in Zeile 2?", "Doofer Text.", "Fertig!"), W("Rechnen:", "Erst die Zehner?", "Kann ich nicht.", "Hä?"), W("Schreiben:", "„Rad“ mit d oder t?", "Wie geht das?", "Egal.")] } ] } }
}
];
window.LA_STUNDEN = (window.LA_STUNDEN || []).concat(NEU);
})();
