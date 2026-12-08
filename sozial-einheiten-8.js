/* ============================================================
   Leuchtturm – Sozialtraining: „Klartext“ Teil 3 – NUR Kl. 3/4
   Reihe „Auf Mutter gehen“: Familien-Beleidigungen und sexualisierte
   Schimpfwörter. Stunden, die aufeinander aufbauen:
   1. Warum trifft das so? – Cool-bleiben-Plan
   1b. Auf Mutter gehen (2): die 3 Sekunden davor (Warnzeichen, Zündschnur)
   1c. Auf Mutter gehen (3): die andere Seite (Spruch-Macher, Zuschauer, Wiedergutmachen)
   2. Was Schimpfwörter wirklich sagen
   3. Unsere Sprach-Regel (Vertrag + was tun, wenn's doch passiert)
   4. Wer am Boden liegt – Schluss! (Kopftritte, absolute Grenzen, Zuschauer)
   Die Wörter selbst stehen nirgends auf dem Papier („das H-Wort“).
   ============================================================ */
(function () {
const KAT = "Klartext (Kl. 3/4)";
if (window.SOZIAL_KATEGORIEN && !window.SOZIAL_KATEGORIEN.includes(KAT)) {
    const i = window.SOZIAL_KATEGORIEN.indexOf("Sonstiges");
    window.SOZIAL_KATEGORIEN.splice(i < 0 ? window.SOZIAL_KATEGORIEN.length : i, 0, KAT);
}
function K(o){
    o.kategorie = KAT; o.nur34 = true; o.dauer = 40; o.ziel12 = "";
    o.lerntext12 = { titel: "", text: "" }; o.ab12 = { titel: "", aufgaben: [] };
    o.uebungen = (o.uebungen || []).map(u => Object.assign({ fuer: "34" }, u));
    o.verlauf = [
        { zeit: "0–5",   phase: "Ankommen",     k12: "–", k34: "Begrüßung, Gefühlsbarometer (ein Satz)" },
        { zeit: "5–13",  phase: "Lerntext",     k12: "–", k34: "Fall „" + o.lerntext34.titel + "“ lesen, Fragen besprechen" },
        { zeit: "13–25", phase: "Übung",        k12: "–", k34: o.uebungen.map(u => u.titel).join(", ") },
        { zeit: "25–35", phase: "Arbeitsblatt", k12: "–", k34: "AB 3/4: " + o.ab34.titel },
        { zeit: "35–40", phase: "Abschluss",    k12: "–", k34: "„Heute habe ich gelernt …“, Applauswelle" }
    ];
    return o;
}

window.SOZIAL_VORLAGEN.push(

/* ------------------------------------------------------------ */
K({
    id: "k-mutter",
    titel: "Auf Mutter gehen – warum trifft das so hart?",
    ziel34: "Verstehen, warum Sprüche über die Familie so treffen, und mit einem eigenen Cool-bleiben-Plan reagieren (Körper bremsen – Kopf-Satz – kurz antworten – weggehen), ohne auszurasten",
    material: "Alles kommt über die Tafel – du brauchst nichts extra.\nZum Ausdrucken für die Mappen (optional): siehe Arbeitsmaterial\nHinweis für dich: Die Wörter selbst werden nicht ausgesprochen und nicht angeschrieben – wir sagen „ein Spruch über die Mutter“ oder „das H-Wort“.",
    materialIds: ["schutzsaetze-familie"],
    lerntext34: { titel: "Der Spruch", text:
`Mittwoch, Hofpause. Anton und Kevin streiten sich, wer beim Fußball dran ist. Kevin merkt, dass er verliert. Da sagt er einen Spruch über Antons Mutter – einen von der übelsten Sorte. Ein paar Jungs johlen.

Anton sieht rot. Er stürzt sich auf Kevin, schlägt zu, immer wieder. Zwei Lehrer müssen ihn wegziehen. Kevin hat Nasenbluten.

Am nächsten Tag sitzt Antons Mutter im Büro der Schulleitung. Anton wird für drei Tage vom Unterricht ausgeschlossen. Als sie rausgehen, weint seine Mutter. „Ich musste mir heute freinehmen. Mein Chef war sauer. Und du sagst, du hast das für mich gemacht?“

Anton versteht die Welt nicht mehr. Er wollte seine Mutter verteidigen. Und jetzt ist sie es, die traurig ist.

Später sagt ihm sein Onkel: „Kevin kennt deine Mutter gar nicht. Der Spruch hat sie nicht getroffen. Aber was du danach gemacht hast – das hat sie getroffen.“

**Fragen zum Gespräch:**
1. Warum hat Kevin ausgerechnet einen Spruch über die Mutter gesagt?
2. Was wollte Kevin damit erreichen? Hat es geklappt?
3. Wen hat der Spruch wirklich getroffen – und wen hat Antons Reaktion getroffen?
4. Was meint der Onkel mit seinem Satz?
5. Was würde deine Mutter (oder wer für dich wichtig ist) sich wünschen, wie du reagierst?` },
    uebungen: [
        { titel: "Warum trifft das so?", dauer: "5 Min",
          text: "Auf der Folie stehen die Gründe, warum ein Spruch über die Mutter so wehtut. Lies sie einzeln vor und frag nach jedem: **Kennt ihr das?** (Daumen hoch, wer das kennt – niemand muss etwas erzählen.)\n\n- 💛 **Sie ist mir am wichtigsten.** Die Mutter ist für viele der wichtigste Mensch – wer sie angreift, trifft das Wichtigste.\n- 🛡️ **Ich will sie beschützen.** Sie ist nicht da und kann sich nicht wehren – also fühle ich mich zuständig.\n- 👀 **Alle haben es gehört.** Vor Zuschauern fühlt es sich an, als müsste ich sofort etwas tun, sonst bin ich der Verlierer.\n- 🔥 **Es geht um Ehre.** Viele haben gelernt: Wer so etwas stehen lässt, ist schwach.\n- 🤐 **Ich kann nichts beweisen.** Der Spruch ist Quatsch – aber dagegen reden hilft nicht. Das macht hilflos und wütend.\n- 🎯 **Und wer weiß genau, dass das dein wunder Punkt ist?** Der, der den Spruch macht. Er will dich steuern.\n\nZum Schluss die entscheidende Frage: **Wer weiß genau, dass das euer wunder Punkt ist?** → Der, der den Spruch macht. Er sucht den Knopf, der am schnellsten wirkt – nicht weil er etwas über deine Mutter weiß, sondern weil er **dich** steuern will.",
          quiz: "liste",
          folie: "Warum tut ein **Spruch über die Mutter** so weh – mehr als jede andere Beleidigung? 🤔",
          kern: ["34"],
          emoji: "🧊",
          warum: "Wir verstehen, warum Sprüche über die Familie so wehtun." },
        { titel: "Stimmt das?", dauer: "4 Min",
          text: "Auf den nächsten Folien kommt je ein Satz über die Geschichte. Du liest ihn vor, auf „3-2-1“ zeigen alle gleichzeitig Daumen hoch (stimmt) oder runter (stimmt nicht). Dann tippst du auf „Auflösen“ und lässt ein Kind kurz begründen.\n\n- Kevin kennt Antons Mutter.\n- Kevin wollte, dass Anton ausrastet.\n- Durch den Spruch ist Antons Mutter jetzt ein schlechterer Mensch.\n- Als Anton zugeschlagen hat, hat Kevin bekommen, was er wollte.\n- Wer ausrastet, beschützt seine Mutter.\n- Wer cool bleibt, hat entschieden – nicht der, der den Spruch gemacht hat.",
          quiz: "daumen",
          antworten: ["👍 stimmt", "👎 stimmt nicht"],
          loesungen: ["2", "1", "2", "1", "2", "1"],
          folie: "Gleich kommen **6 Sätze** über Anton und Kevin.\n\n👍 **Daumen hoch** = stimmt · 👎 **Daumen runter** = stimmt nicht\n\nAlle zeigen gleichzeitig – dann lösen wir auf.",
          kern: ["34"],
          emoji: "🤔",
          warum: "6 Sätze über Anton und Kevin: Stimmt das – oder nicht?" },
        { titel: "Mein Cool-bleiben-Plan", dauer: "5 Min",
          text: "Lange, kluge Sätze kommen in der Wut nicht raus – und wirken auf dem Hof oft schwach. Was hilft, ist ein kurzer Plan in **4 Schritten**, den man vorher kennt. Gehe die Schritte mit der Gruppe durch, jeder Schritt wird einmal **gemeinsam gemacht** (nicht nur besprochen):\n\n- ✊ **Körper bremsen:** Hände in die Hosentaschen oder hinter den Rücken, einen Schritt zurück, ganz lange ausatmen.\n- 🧠 **Kopf-Satz – nur in Gedanken:** „Der kennt meine Mutter gar nicht.“ · „Der will, dass ich ausraste.“ · „Wer cool bleibt, gewinnt.“\n- 😐 **Kurz und lässig antworten – oder gar nicht:** „Okay.“ · „Mhm.“ · „Langweilig.“ · Schulterzucken. Kein Wort über seine Familie!\n- 🚶 **Respekt-Abgang:** umdrehen, weggehen, zur Aufsicht oder zu jemandem, der dir guttut.\n\nDann sucht sich jedes Kind **seinen** Kopf-Satz und **seine** Kurz-Antwort aus und sagt sie einmal laut (die Kurz-Antwort mit Schulterzucken). Wichtig zu sagen: **Weggehen ist nicht feige.** Wer weggeht, hat entschieden – nicht der, der den Spruch gemacht hat.",
          quiz: "liste",
          folie: "Wer auf deine Familie geht, will dich **ausrasten** sehen. 🧊 Gib ihm das nicht – mit diesen 4 Schritten:",
          kern: ["34"],
          emoji: "🧊",
          warum: "Wir machen einen Plan, mit dem du cool bleibst – auch wenn's um deine Familie geht." },
        { titel: "Training mit dem Quatsch-Spruch", dauer: "6 Min",
          text: "Geübt wird **nie** mit einem echten Spruch – sondern mit einem Quatsch-Spruch, der niemandem wehtut. Du schreibst ihn an die Tafel, z. B. **„Deine Mutter trägt Socken!“** oder **„Deine Oma isst Nudeln!“**.\n\nEin Kind kommt nach vorn (freiwillig, per Glücksrad). **Du** sagst den Quatsch-Spruch – möglichst fies betont. Das Kind macht seinen Plan: Hände weg – ausatmen – Kurz-Antwort – Respekt-Abgang zur Tür. Die anderen achten auf **einen** Punkt: War der Körper ruhig?\n\nRunde 2 (für Mutige): Du legst nach („Hast du nicht gehört? Socken!“) – das Kind bleibt beim Plan und geht trotzdem. Applaus für jeden Abgang.\n\nZum Schluss: **Was war schwer?** Meist ist es der Moment, in dem die anderen johlen – genau das ist der Augenblick, in dem der Plan zählt.",
          quiz: "keine",
          folie: "🎤 Ich sage den Spruch: **„Deine Mutter trägt Socken!“**\n\n🙋 Du machst deinen Plan: ✊ Hände weg · 🌬️ ausatmen · 😐 „Okay.“ · 🚶 **Respekt-Abgang**\n\n👀 Alle anderen schauen genau hin: **War der Körper ruhig?**",
          emoji: "🧦",
          warum: "Wer traut sich nach vorn? Der Spruch ist extra Quatsch – er tut niemandem weh." }
    ],
    ab34: { titel: "Meine Familie kriegst du nicht", aufgaben: [
        { typ: "ankreuzen", text: "Warum trifft ein Spruch über die Mutter so hart? Kreuze an, was für dich stimmt.", optionen: ["Sie ist mir am wichtigsten.", "Ich will sie beschützen.", "Es ist vor allen peinlich.", "Es geht um Ehre.", "Ich weiß nicht, was ich sagen soll."] },
        { typ: "tabelle", text: "Was passiert dann? Schreib in jede Spalte, was danach passieren kann.", spalten: ["Wenn ich ausraste …", "Wenn ich ruhig bleibe …"], zeilen: [["", ""], ["", ""]] },
        { typ: "luecken", text: "Mein Cool-bleiben-Plan:", nummern: false, saetze: ["✊ So bremse ich meinen Körper: ___", "🧠 Mein Kopf-Satz: ___", "😐 Meine Kurz-Antwort: ___", "🚶 Dahin gehe ich danach: ___"] },
        { typ: "schreiben", text: "Was würde deine Mutter (oder wer für dich wichtig ist) sich wünschen, wie du reagierst?", zeilen: 3 }
    ]}
}),

/* ------------------------------------------------------------ */
K({
    id: "k-mutter-2",
    titel: "Auf Mutter gehen (2) – die 3 Sekunden davor",
    ziel34: "Die eigenen Warnzeichen kennen, merken, wie schnell die Wut kommt und wo die eigene Zündschnur am kürzesten ist – und in den ersten Sekunden bremsen",
    material: "Alles kommt über die Tafel – du brauchst nichts extra.\nZahlenkarten 1–4 und rot/grün (Antwortkarten-Set)\nZum Ausdrucken für die Mappen (optional): siehe Arbeitsmaterial\nHinweis für dich: Baut auf „Auf Mutter gehen – warum trifft das so hart?“ auf. Die Wörter selbst werden weiter nicht ausgesprochen und nicht angeschrieben.",
    lerntext34: { titel: "Zurückspulen", text:
`Wieder Hofpause. Diesmal trifft es Jonas. Er hat Kevin beim Tischtennis gerade 10:2 geschlagen. Kevin knallt den Schläger auf die Platte und sagt einen Spruch über Jonas' Mutter. Laut. Alle drehen sich um.

Jetzt läuft alles in Zeitlupe:

**Sekunde 1:** Jonas wird heiß im Gesicht. Sein Herz hämmert. Seine Hände werden zu Fäusten.
**Sekunde 2:** Jemand ruft „Uuuh!“. Ein anderer lacht. In Jonas' Kopf brüllt eine Stimme: „Das kannst du nicht stehen lassen!“
**Sekunde 3:** Jonas macht einen Schritt auf Kevin zu …

**Stopp! Zurückspulen.**

Gleiche Szene. **Sekunde 1:** Jonas merkt die heißen Ohren und die Fäuste. Er kennt das – das ist sein Warnzeichen. **Sekunde 2:** Er steckt die Hände in die Jackentaschen und atmet ganz lange aus. Die Stimme im Kopf brüllt immer noch. Aber Jonas denkt: „Der hat gerade 10:2 verloren. Darum geht's.“ **Sekunde 3:** Er zuckt mit den Schultern, sagt „Zehn zu zwei“ und geht zu seinen Freunden.

Kevin steht allein mit seinem Schläger da. Keiner lacht mehr. Einer sagt: „Alter, du hast halt verloren.“

**Fragen zum Gespräch:**
1. Woran hat Jonas gemerkt, dass die Wut kommt – noch bevor er etwas getan hat?
2. Was hat das „Uuuh!“ der Zuschauer mit Jonas gemacht?
3. In welcher Sekunde hat Jonas beim zweiten Mal gebremst – und wie?
4. Warum lacht am Ende keiner über Jonas – sondern eher über Kevin?
5. Wie viele Sekunden hast du, bevor du ausrastest?` },
    uebungen: [
        { titel: "Meine Warnzeichen", dauer: "5 Min",
          text: "Bevor jemand ausrastet, schickt der Körper fast immer Warnzeichen – oft schneller, als man denken kann. Lies die Zeichen einzeln vor und frag nach jedem: **Kennt ihr das?** (Daumen hoch – niemand muss etwas erzählen.)\n\n- 🔥 **Heißes Gesicht, heiße Ohren**\n- 💓 **Das Herz hämmert**\n- ✊ **Fäuste ballen, Zähne zusammenbeißen**\n- 😤 **Schnell und laut atmen**\n- 🦵 **Die Beine wollen sofort los**\n- 🌪️ **Im Kopf wird alles rot oder leer**\n\nDann sagt jedes Kind vom Platz einen Satz: **„Mein Warnzeichen ist …“** Wichtig zu sagen: Das Warnzeichen ist nichts Schlimmes – es ist deine **Alarmanlage**. Wer sie hört, kann bremsen.",
          quiz: "liste",
          folie: "Bevor du ausrastest, schickt dein Körper **Warnzeichen**. 🚨\n\nWelche kennst du von dir?",
          kern: ["34"],
          emoji: "🚨",
          warum: "Dein Körper warnt dich, bevor du ausrastest. Wir finden deine Warnzeichen." },
        { titel: "Meine Zündschnur", dauer: "6 Min",
          text: "Jetzt geht es um ehrliche Selbsteinschätzung – es gibt **kein Richtig oder Falsch**. Du liest eine Situation vor, alle zeigen gleichzeitig ihre Zahlenkarte: Wie schnell würde ich hochgehen?\n\n- Jemand sagt den Spruch ganz leise, nur zu dir.\n- Jemand sagt ihn laut vor der ganzen Klasse.\n- Dein bester Freund sagt ihn – mit Grinsen, „nur Spaß“.\n- Jemand schreibt ihn in den Gruppenchat.\n- Jemand sagt etwas über deine Oma oder deine Schwester.\n- Ein jüngeres Kind sagt ihn zu dir.\n\nNach jeder Situation fragst du kurz: **Wer hat eine andere Zahl – und warum?** Zum Schluss: **Wo ist eure Zündschnur am kürzesten?** Genau da brauchst du deinen Cool-bleiben-Plan am meisten. Meist ist es dort, wo **Zuschauer** dabei sind.",
          quiz: "zahlen",
          antworten: ["1️⃣ bleibe ruhig", "2️⃣ es brodelt", "3️⃣ kurz vorm Platzen", "4️⃣ explodiere sofort"],
          folie: "Wie **schnell** würdest du hochgehen? 🧨\n\n**1** = bleibe ruhig · **2** = es brodelt · **3** = kurz vorm Platzen · **4** = explodiere sofort\n\nAlle zeigen **gleichzeitig** ihre Zahlenkarte – ehrlich!",
          kern: ["34"],
          emoji: "🧨",
          warum: "Wie lang ist deine Zündschnur? Sei ehrlich – es gibt kein Falsch." },
        { titel: "Stimmt das?", dauer: "4 Min",
          text: "Du liest je einen Satz vor, auf „3-2-1“ zeigen alle Daumen hoch (stimmt) oder runter (stimmt nicht). Dann „Auflösen“ und ein Kind begründet kurz.\n\n- Der Körper merkt die Wut oft schneller als der Kopf.\n- Die Wut kommt langsam – man hat viel Zeit zum Überlegen.\n- Wenn alle „Uuuh!“ rufen, muss ich etwas tun.\n- Wer seine Warnzeichen kennt, kann früher bremsen.\n- Wer richtig wütend ist, kann nicht mehr selbst entscheiden.\n- Schon ein langes Ausatmen kann eine Prügelei verhindern.\n\nZur Auflösung: Die Wut kommt in **einer** Sekunde – darum muss der Plan vorher sitzen. Das „Uuuh!“ will eine Show sehen, es entscheidet nicht für dich. Und auch in großer Wut kann man noch entscheiden – es ist nur schwer. Genau das üben wir.",
          quiz: "daumen",
          antworten: ["👍 stimmt", "👎 stimmt nicht"],
          loesungen: ["1", "2", "2", "1", "2", "1"],
          folie: "Gleich kommen **6 Sätze** über die Wut.\n\n👍 **Daumen hoch** = stimmt · 👎 **Daumen runter** = stimmt nicht\n\nAlle zeigen gleichzeitig – dann lösen wir auf.",
          kern: ["34"],
          emoji: "🤔",
          warum: "6 Sätze über die Wut: Stimmt das – oder nicht?" }
    ],
    ab34: { titel: "Meine Zündschnur", aufgaben: [
        { typ: "ankreuzen", text: "Meine Warnzeichen – kreuze an, was du von dir kennst.", optionen: ["heißes Gesicht", "Herz hämmert", "Fäuste ballen", "schnell atmen", "Beine wollen los", "Kopf wird rot oder leer"], nebeneinander: true },
        { typ: "tabelle", text: "Die 3 Sekunden: Was passiert bei dir – und was kannst du dann tun?", spalten: ["", "Das passiert bei mir", "Das mache ich dagegen"], zeilen: [["Sekunde 1", "", ""], ["Sekunde 2", "", ""], ["Sekunde 3", "", ""]] },
        { typ: "luecken", text: "", nummern: false, saetze: ["Meine Zündschnur ist am kürzesten, wenn ___", "Mein wichtigstes Warnzeichen ist ___"] },
        { typ: "schreiben", text: "Erinnere dich an ein Mal, als du trotz Wut ruhig geblieben bist. Was hat dir geholfen?", zeilen: 3 }
    ]}
}),

/* ------------------------------------------------------------ */
K({
    id: "k-mutter-3",
    titel: "Auf Mutter gehen (3) – die andere Seite",
    ziel34: "Verstehen, warum jemand auf Mutter geht, wie Zuschauer den Streit anheizen oder löschen – und wie man es wiedergutmacht, wenn einem selbst ein Spruch rausgerutscht ist",
    material: "Alles kommt über die Tafel – du brauchst nichts extra.\nRot/grün (Antwortkarten-Set)\nZum Ausdrucken für die Mappen (optional): siehe Arbeitsmaterial\nHinweis für dich: Niemand muss sagen, ob er selbst schon so etwas gesagt hat. Frag nicht „Wer von euch …?“ – die Gründe werden allgemein besprochen. Die Wörter selbst werden nicht ausgesprochen und nicht angeschrieben.",
    lerntext34: { titel: "Kevin erzählt", text:
`Nach der Sache mit Anton muss auch Kevin zum Gespräch bei Herrn Becker, dem Schulsozialarbeiter. Kevin sitzt da mit verschränkten Armen. „Ich hab doch gar nichts gemacht. Anton hat zugeschlagen, nicht ich.“

Herr Becker fragt nur: „Warum hast du den Spruch gesagt?“

Kevin zuckt mit den Schultern. Dann redet er doch. „Ich hab verloren. Und alle haben geguckt. Ich wollte nicht der Verlierer sein.“ Er überlegt. „Und das sagen doch alle. Mein großer Bruder sagt das zehnmal am Tag zu mir.“

„Und wie ist das, wenn dein Bruder das zu dir sagt?“, fragt Herr Becker.

Kevin ist eine Weile still. „Blöd“, sagt er dann. „Ist ja auch meine Mutter.“

Am Abend fragt Kevins Mutter, was in der Schule los war. Er erzählt es. Sie sagt erst nichts. Dann: „So redest du über die Mutter von einem anderen Kind?“ Kevin schaut auf seinen Teller.

In der Schule spielt Anton nicht mehr mit ihm. Ein paar andere auch nicht.

**Fragen zum Gespräch:**
1. Kevin sagt: „Ich hab doch gar nichts gemacht.“ Stimmt das?
2. Welche Gründe hatte Kevin für den Spruch? Sind das Gründe – oder Ausreden?
3. Was merkt Kevin, als es um seinen großen Bruder geht?
4. Wer hat am Ende verloren – nur Anton oder auch Kevin?
5. Was könnte Kevin jetzt tun, um es wiedergutzumachen?` },
    uebungen: [
        { titel: "Warum gehen Leute auf Mutter?", dauer: "5 Min",
          text: "Auf der Folie stehen Gründe, warum jemand einen Spruch über die Mutter macht. Lies sie einzeln vor und frag nach jedem: **Ist das ein Grund – oder eine Ausrede?** (Niemand muss sagen, ob er selbst schon so etwas gesagt hat.)\n\n- 🏆 **Ich verliere gerade.** Der Spruch soll den anderen kleiner machen, damit ich nicht der Verlierer bin.\n- 😂 **Die anderen sollen lachen.** Ich will cool wirken.\n- 🔁 **Hab ich selbst schon oft gehört** – zu Hause, im Netz, auf dem Hof. Also sag ich's auch.\n- 🎯 **Es wirkt am schnellsten.** Ich weiß, dass der andere sofort hochgeht.\n- 😤 **Ich bin selbst wütend oder verletzt** und will, dass es dem anderen auch so geht.\n\nZum Schluss die wichtigste Erkenntnis: **Der Spruch sagt nichts über die Mutter – aber viel über den, der ihn sagt:** Er weiß in dem Moment nicht weiter.",
          quiz: "liste",
          folie: "Warum macht jemand einen **Spruch über die Mutter**? 🤔\n\nIst das ein **Grund** – oder eine **Ausrede**?",
          kern: ["34"],
          emoji: "🔄",
          warum: "Wir schauen auf die andere Seite: Warum sagt jemand so einen Spruch?" },
        { titel: "Heizt an oder löscht?", dauer: "5 Min",
          text: "Ohne Publikum gäbe es viele Sprüche gar nicht. Du liest vor, was Zuschauer tun können. Alle zeigen gleichzeitig: 🔴 rot = **heizt an** · 🟢 grün = **löscht**. Dann „Auflösen“.\n\n- Laut lachen und „Uuuh!“ rufen\n- Das Handy rausholen und filmen\n- Zum Angegriffenen sagen: „Komm, lass uns gehen.“\n- Einfach danebenstehen und zuschauen\n- Zum Spruch-Macher sagen: „Lass seine Familie raus.“\n- Den Spruch später den anderen weitererzählen\n- Ruhig die Aufsicht holen\n\nBesonders bei „danebenstehen“ nachfragen: Warum heizt das auch an? → Wer dasteht, ist **Publikum**. Und für das Publikum wird die Show gemacht.",
          quiz: "ampel",
          antworten: ["🔴 heizt an", "🟢 löscht"],
          loesungen: ["1", "1", "2", "1", "2", "1", "2"],
          folie: "Was machen die **Zuschauer**? 👀\n\n🔴 **Rot** = heizt an · 🟢 **Grün** = löscht\n\nAlle zeigen **gleichzeitig** ihre Karte.",
          kern: ["34"],
          emoji: "🧯",
          warum: "Zuschauer können anheizen – oder löschen. Was ist was?" },
        { titel: "Wieder gut machen", dauer: "6 Min",
          text: "Jedem kann mal ein Spruch rausrutschen. Entscheidend ist, was danach passiert. Du liest eine Situation vor, die Kinder überlegen: **Was kannst du jetzt tun, damit es wieder gut wird?**\n\n- Dir ist beim Fußball ein Spruch über die Mutter von jemandem rausgerutscht. Er ist sauer.\n- Du hast im Gruppenchat einen Mutter-Witz geschickt. Alle haben gelacht – nur einer nicht.\n- Du hast einen Spruch gesagt, der andere hat zugeschlagen. Jetzt habt ihr beide Ärger.\n- Dein Freund macht einen Spruch über die Mutter von jemandem und schaut dich an, damit du lachst.\n\nGute Ideen an der Tafel festhalten: kurz und ehrlich entschuldigen – **ohne „aber“** („Das mit deiner Mutter war mies. Sorry.“) · im Chat löschen und sich entschuldigen · zugeben, dass man angefangen hat · nicht mitlachen.",
          quiz: "karten",
          frage: "Was kannst du jetzt tun, damit es wieder gut wird?",
          folie: "Jedem kann mal ein Spruch **rausrutschen**.\n\nEntscheidend ist, was **danach** passiert. 🔧",
          kern: ["34"],
          emoji: "🔧",
          warum: "Ein Spruch ist rausgerutscht – wie machst du es wieder gut?" }
    ],
    ab34: { titel: "Die andere Seite", aufgaben: [
        { typ: "ankreuzen", text: "Warum hat Kevin den Spruch gesagt? Kreuze an, was in der Geschichte steht.", optionen: ["Er hatte verloren.", "Alle haben geguckt.", "Anton hatte ihn vorher beleidigt.", "Sein Bruder sagt das oft zu ihm.", "Er kannte Antons Mutter."] },
        { typ: "tabelle", text: "Was können Zuschauer tun? Schreibe je zwei Beispiele.", spalten: ["🔥 Das heizt an", "🧯 Das löscht"], zeilen: [["", ""], ["", ""]] },
        { typ: "luecken", text: "", nummern: false, saetze: ["Wenn mir ein Spruch rausrutscht, sage ich: „___“", "Wenn ich Zuschauer bin, mache ich: ___"] },
        { typ: "schreiben", text: "Was würdest du Kevin raten?", zeilen: 3 }
    ]}
}),

/* ------------------------------------------------------------ */
K({
    id: "k-schimpfwoerter",
    titel: "Was Schimpfwörter wirklich sagen",
    ziel34: "Erkennen, wen Schimpfwörter eigentlich treffen – auch die, die man „einfach so“ sagt – und andere Wörter für Wut finden",
    material: "Alles kommt über die Tafel – du brauchst nichts extra.\nPro Kind ein kleiner Zettel (anonym)\nZum Ausdrucken für die Mappen (optional): siehe Arbeitsmaterial\nHinweis für dich: Die Zettel liest du NICHT vor und schreibst die Wörter nicht an. Du ordnest sie nur den Feldern zu und zählst.",
    lerntext34: { titel: "Was heißt das eigentlich?", text:
`In der 4a sagen viele Jungs ständig das H-Wort. Beim Fußball, im Chat, sogar zu ihren besten Freunden. „Ist doch normal“, sagt Till.

Eines Tages fragt die Lehrerin ganz ruhig: „Was bedeutet das Wort eigentlich?“ Es wird still. Keiner will es erklären. Till grinst verlegen. Dann sagt Jule: „Das heißt, dass die Mutter von dem anderen eine Frau ist, die für Sex Geld bekommt. Man beleidigt damit gar nicht den Jungen – man beleidigt seine Mutter.“

Die Jungs schauen sich an. Jule sagt weiter: „Und wenn ihr das die ganze Zeit sagt, dann redet ihr über Mütter und Frauen, als wären sie Dreck. Auch über eure eigenen Schwestern und Mütter.“

Till sagt nichts mehr. Später im Chat schreibt er: „Hab nie drüber nachgedacht.“

**Fragen zum Gespräch:**
1. Warum wollte niemand erklären, was das Wort bedeutet?
2. Wen beleidigt das H-Wort eigentlich?
3. Was meint Jule mit „als wären sie Dreck“?
4. Warum sagen Menschen Wörter, deren Bedeutung sie gar nicht genau kennen?
5. Macht es einen Unterschied, ob man ein Schimpfwort „im Spaß“ sagt?` },
    uebungen: [
        { titel: "Wörter-Check (anonym)", dauer: "7 Min",
          text: "Jedes Kind schreibt auf einen Zettel ein Schimpfwort, das es oft hört – ohne Namen. Du sammelst ein, liest NICHTS vor und machst bei jedem Zettel einen Strich in einem der fünf Felder an der Tafel: **Familie · Mädchen & Frauen · Behinderung · Herkunft · Aussehen**.\n\nDann schaut ihr gemeinsam auf die Striche: Welche Gruppe wird am meisten beleidigt? Wer davon sitzt vielleicht mit im Raum oder ist mit uns verwandt? Zettel danach sofort wegwerfen.",
          folie: "Schreib ein Schimpfwort auf, das du oft hörst – **ohne Namen**.\n\nNiemand liest es vor. Wir schauen nur: **Wen trifft es?**",
          kern: ["34"],
          emoji: "🔍",
          warum: "Wir schauen, wen Schimpfwörter wirklich treffen." },
        { titel: "Andere Wörter für Wut", dauer: "5 Min",
          text: "Wut muss raus – aber es geht auch ohne jemanden zu beleidigen. Sammelt zwei Listen:\n\n- **Frust-Wörter**, die niemanden treffen: „Mann ey!“, „Das nervt!“, „Ich raste gleich aus!“, „Boah!“\n- **Fantasie-Schimpfwörter**, die eher zum Lachen bringen als zum Prügeln: „Du Gurkenkopf“, „Du Socken-Dieb“, „Du Wasserkocher“.\n\nAbstimmung: Welches Fantasie-Wort wird unser Gruppenwort?",
          quiz: "aufdecken",
          folie: "Wut muss raus – aber ohne jemanden zu beleidigen.\n\nWelche **Frust-Wörter** und **Fantasie-Schimpfwörter** fallen dir ein? 😄",
          emoji: "😄",
          warum: "Wut muss raus – wir finden andere Wörter dafür." }
    ],
    ab34: { titel: "Wen trifft das eigentlich?", aufgaben: [
        { typ: "zuordnen", text: "Schimpfwörter treffen oft ganze Gruppen. Verbinde.", links: ["Sprüche über die Mutter", "Wörter für Frauen", "„Spast“, „behindert“", "Sprüche über das Land"], rechts: ["Menschen mit Behinderung", "Familien", "Menschen anderer Herkunft", "Mädchen und Frauen"] },
        { typ: "ankreuzen", text: "Was stimmt?", optionen: ["Viele sagen Schimpfwörter, ohne die Bedeutung zu kennen.", "„Im Spaß“ gesagt tut es niemandem weh.", "Das H-Wort beleidigt eigentlich die Mutter.", "Wer beleidigt, zeigt etwas über sich selbst.", "Wörter können genauso wehtun wie Schläge."] },
        { typ: "luecken", text: "", nummern: false, saetze: ["Wenn ich wütend bin, sage ich stattdessen: ___", "Mein Fantasie-Schimpfwort: ___"] },
        { typ: "schreiben", text: "Was hast du heute über Schimpfwörter gelernt?", zeilen: 3 }
    ]}
}),

/* ------------------------------------------------------------ */
K({
    id: "k-sprachregel",
    titel: "Unsere Sprach-Regel: Familie ist tabu",
    ziel34: "Gemeinsam eine verbindliche Sprach-Regel aufstellen und festlegen, was passiert, wenn sie gebrochen wird",
    material: "Alles kommt über die Tafel – du brauchst nichts extra.\nZum Ausdrucken für die Mappen (optional): siehe Arbeitsmaterial",
    materialIds: ["gruppenregeln-leer", "schutzsaetze-familie", "rot-gruen"],
    lerntext34: { titel: "Die 4b macht einen Deal", text:
`In der 4b gab es fast jeden Tag Prügeleien. Fast immer fing es mit einem Spruch über die Familie an. Die Lehrerin schlug vor: „Macht ihr selbst eine Regel. Ich schreibe nur mit.“

Die Klasse diskutierte lange. Am Ende stand auf dem Plakat: **„Familie ist tabu. Keine Sprüche über Mütter, Väter, Geschwister – auch nicht im Spaß.“** Darunter: Was passiert, wenn es doch jemand sagt? Erstens: Der andere sagt „Tabu!“ und geht weg. Zweitens: Wer den Spruch gesagt hat, muss sich am selben Tag entschuldigen. Drittens: Wer zurückschlägt, hat genauso Ärger wie der, der den Spruch gesagt hat.

Alle unterschrieben. Nach vier Wochen zählten sie: Statt fast jeden Tag gab es nur noch zwei Prügeleien – und beide Male hatte jemand nicht „Tabu!“ gesagt, sondern sofort zugeschlagen.

**Fragen zum Gespräch:**
1. Warum hat die Lehrerin die Regel nicht einfach selbst gemacht?
2. Warum steht „auch nicht im Spaß“ in der Regel?
3. Ist es fair, dass der, der zurückschlägt, genauso Ärger bekommt?
4. Was bringt das Wort „Tabu!“?
5. Würde so eine Regel bei uns funktionieren? Was müsste anders sein?` },
    uebungen: [
        { titel: "Regel aushandeln", dauer: "8 Min",
          text: "Jetzt macht ihr eure eigene Regel – du schreibst nur mit. Schritt für Schritt:\n\n- Was genau ist verboten? (Formulierung gemeinsam finden)\n- Was sagt man, wenn es doch passiert? (Stopp-Wort wie „Tabu!“)\n- Was passiert mit dem, der den Spruch gesagt hat?\n- Was passiert, wenn jemand zurückschlägt?\n\nAbstimmung mit dem Daumen. Erst wenn alle 👍 zeigen (oder wenigstens keiner 👎), gilt die Regel. Am Ende unterschreiben alle.",
          quiz: "liste",
          folie: "Wir machen **unsere eigene Regel**. 📜\n\nZum Schluss: Zeig es mit dem Daumen: 👍 = grün · 👎 = rot. Erst wenn keiner Rot zeigt, kommt sie aufs Plakat.",
          kern: ["34"],
          emoji: "📜",
          warum: "Wir machen gemeinsam unsere eigene Regel." },
        { titel: "Tabu-Training", dauer: "4 Min",
          text: "Kurzes Training vom Platz aus: Du sagst „Stell dir vor, jemand sagt einen Spruch über deine Familie.“ (Du sagst KEINEN Spruch!) Das Kind antwortet laut „Tabu!“, dreht sich weg und sagt, wohin es jetzt geht (Aufsicht, anderer Spielplatz …). Zwei, drei Kinder probieren es.",
          folie: "Stell dir vor, jemand sagt einen Spruch über deine Familie.\n\nDu sagst laut **„Tabu!“**, drehst dich weg und sagst, wohin du jetzt gehst.",
          emoji: "🛑",
          warum: "Wir üben, was du tust, wenn die Regel gebrochen wird." }
    ],
    ab34: { titel: "Unser Deal", aufgaben: [
        { typ: "luecken", text: "Unsere Sprach-Regel:", nummern: false, saetze: ["Bei uns ist verboten: ___", "Unser Stopp-Wort: ___"] },
        { typ: "tabelle", text: "Wenn es doch passiert: Was gilt dann für wen? Schreib es daneben.", spalten: ["Wer?", "Was passiert dann?"], zeilen: [["Wer den Spruch sagt", ""], ["Wer ihn hört", ""], ["Wer zurückschlägt", ""]] },
        { typ: "luecken", text: "Mein persönliches Versprechen:", nummern: false, saetze: ["Ich achte darauf, dass ich ___", "Wenn ich doch ausraste, mache ich es wieder gut, indem ich ___"] },
        { typ: "schreiben", text: "Unterschrift und Datum:", zeilen: 1 }
    ]}
})
,
/* ------------------------------------------------------------ */
K({
    id: "k-am-boden",
    titel: "Wer am Boden liegt – Schluss!",
    ziel34: "Begreifen, wie gefährlich Schläge und Tritte gegen den Kopf sind, die absolute Grenze kennen und als Zuschauer Hilfe holen",
    material: "Alles kommt über die Tafel – du brauchst nichts extra.\nZum Ausdrucken für die Mappen (optional): siehe Arbeitsmaterial\nHinweis für dich: Keine Kampfszenen nachspielen. Wenn Kinder von eigenen schweren Prügeleien erzählen, nicht vertiefen – nach der Stunde ansprechen und mit Schulleitung/Schulsozialarbeit abstimmen.",
    materialIds: ["grenzen-gewalt"],
    materialien: { ohneAuto: true },
    lerntext34: { titel: "Ein Tritt zu viel", text:
`Nach der Schule an der Bushaltestelle. Erst gibt es Sprüche, dann fliegen Fäuste. Jason stolpert und fällt hin. Sein Gegner Marco tritt nach – einmal gegen den Rücken, dann gegen den Kopf. Die anderen stehen drumherum. Einige filmen.

Jason steht nicht mehr auf. Er ist kurz bewusstlos, dann übergibt er sich. Ein Erwachsener ruft den Rettungswagen. Im Krankenhaus stellen die Ärzte eine Gehirnerschütterung und eine Blutung im Kopf fest. Jason muss eine Woche bleiben. Noch Monate später hat er Kopfschmerzen und kann sich in der Schule schlecht konzentrieren.

Marco sagt später: „Ich wollte ihn nicht so schlimm verletzen. Ich war einfach so wütend.“ Trotzdem kommt die Polizei, das Jugendamt, und er muss die Schule wechseln. Und einer der Jungs, die zugeschaut haben, sagt leise: „Wir hätten früher was machen müssen.“

**Fragen zum Gespräch:**
1. Ab welchem Moment war aus einer Prügelei etwas Lebensgefährliches geworden?
2. Warum ist ein Tritt gegen den Kopf viel gefährlicher als ein Schlag gegen den Arm?
3. Marco sagt, er wollte das nicht. Ändert das etwas für Jason?
4. Was hätten die Zuschauer tun können – und wann?
5. Wo ist für euch die Grenze, die man NIE überschreitet?` },
    uebungen: [
        { titel: "Was passiert im Kopf?", dauer: "6 Min",
          text: "Du erklärst sachlich (Tafel): Das Gehirn schwimmt im Kopf wie ein Ei in einem Glas Wasser. Bei einem Schlag oder Tritt prallt es gegen den harten Schädel. Folgen können sein: Gehirnerschütterung, Blutung im Kopf, bleibende Schäden beim Lernen, Sprechen, Bewegen – im schlimmsten Fall Tod. **Wer am Boden liegt, kann sich nicht schützen.** Darum gilt überall auf der Welt, auch im Kampfsport: Kopf und am Boden sind tabu.\n\nFrage an die Kinder: Was war euch davon neu?",
          folie: "Das Gehirn schwimmt im Kopf wie ein **Ei im Wasserglas**. 🥚\n\nWas passiert bei einem Schlag oder Tritt?\n\n**Wer am Boden liegt, kann sich nicht schützen.**",
          emoji: "🧠",
          warum: "Wir verstehen, warum Schläge gegen den Kopf so gefährlich sind." },
        { titel: "Die absoluten Grenzen", dauer: "7 Min",
          text: "Gemeinsam die Grenzen festlegen, die bei euch NIE überschritten werden, und aufs Plakat schreiben. Vorschlag:\n\n- Nie gegen den Kopf schlagen oder treten.\n- Wer am Boden liegt: sofort Schluss.\n- Keine Gegenstände, keine Waffen.\n- Nie zu mehreren auf einen.\n\nDann der Zuschauer-Plan: **Nicht filmen – laut „Stopp!“ rufen – sofort einen Erwachsenen holen – wenn jemand nicht mehr reagiert: 112.** Jedes Kind sagt einmal laut vom Platz, was es als Zuschauer tun würde.",
          quiz: "aufdecken",
          folie: "Welche Grenzen gelten bei uns **immer**? 🛑\n\nUnd was tust du als Zuschauer?",
          kern: ["34"],
          emoji: "🛑",
          warum: "Wir legen Grenzen fest, die immer gelten." }
    ],
    ab34: { titel: "Die absoluten Grenzen", kontext: "Zum Fall: Bei einer Prügelei liegt Jason am Boden. Marco tritt ihm gegen den Kopf. Jason muss eine Woche ins Krankenhaus.", aufgaben: [
        { typ: "ankreuzen", text: "Was kann ein Tritt gegen den Kopf auslösen?", optionen: ["Gehirnerschütterung", "Blutung im Kopf", "Probleme beim Lernen", "bleibende Schäden", "nur eine Beule"], nebeneinander: true },
        { typ: "luecken", text: "Unsere absoluten Grenzen:", nummern: true, saetze: ["___", "___", "___"] },
        { typ: "luecken", text: "Ich bin Zuschauer bei einer Prügelei. Ich mache:", nummern: true, saetze: ["___", "___", "Wenn jemand nicht mehr reagiert, rufe ich: ___"] },
        { typ: "schreiben", text: "Was würdest du Marco sagen, bevor er zutritt?", zeilen: 2 }
    ]}
})

);
})();
