/* ============================================================
   Leuchtturm – Silbenfarben (Lesehilfe für die Kleinen)
   Färbt Wörter Silbe für Silbe abwechselnd blau und rot.
   · LT_SILBEN.an() / LT_SILBEN.setzen(true|false) – Einstellung pro Gerät
   · LT_SILBEN.faerben(element, …) – färbt den Text in den Elementen
   · LT_SILBEN.trennen("Schmetterling") → ["Schmet", "ter", "ling"]
   Die Trennung folgt den Grundregeln (ein Mitlaut zur nächsten Silbe,
   bei mehreren der letzte; ch, ck, sch, ph, qu bleiben zusammen) –
   eine Lesehilfe, kein Wörterbuch.
   ============================================================ */
(function(){
if (window.LT_SILBEN) return;
const KEY = "lt-silbenfarben";
const VOK = "aeiouäöüy";
const ZWIE = ["aa", "ee", "oo", "ie", "ei", "ai", "au", "eu", "äu", "ui"];
const EINHEIT = ["sch", "ch", "ck", "ph", "qu", "th"];
// Wörter, bei denen die Regel danebenliegt (zusammengesetzte Wörter u. a.)
const AUSNAHMEN = { geburtstag: "Ge-burts-tag", eisenbahn: "Ei-sen-bahn", regenbogen: "Re-gen-bo-gen", kindergarten: "Kin-der-gar-ten", badewanne: "Ba-de-wan-ne",
    taschenlampe: "Ta-schen-lam-pe", hubschrauber: "Hub-schrau-ber", pfannkuchen: "Pfann-ku-chen", regenschirm: "Re-gen-schirm", apfelbaum: "Ap-fel-baum", gartenzaun: "Gar-ten-zaun",
    spielplätze: "Spiel-plät-ze", weihnachten: "Weih-nach-ten", ameise: "A-mei-se", eule: "Eu-le", igel: "I-gel", ofen: "O-fen", uhr: "Uhr", oma: "O-ma", opa: "O-pa", auto: "Au-to",
    abend: "A-bend", eimer: "Ei-mer", eis: "Eis", esel: "E-sel", insel: "In-sel", wochenende: "Wo-chen-en-de", schultage: "Schul-ta-ge", donnerstag: "Don-ners-tag", mittwoch: "Mitt-woch",
    sonntag: "Sonn-tag", samstag: "Sams-tag", dienstag: "Diens-tag", montag: "Mon-tag", freitag: "Frei-tag", frühling: "Früh-ling", überall: "ü-ber-all", übermorgen: "ü-ber-mor-gen", vorgestern: "vor-ges-tern",
    zwanzigerfeld: "Zwan-zi-ger-feld", hunderterfeld: "Hun-der-ter-feld", zahlenstrahl: "Zah-len-strahl", schüttelbox: "Schüt-tel-box", erdbeereneis: "Erd-bee-ren-eis", fahrradhelme: "Fahr-rad-hel-me",
    papierflieger: "Pa-pier-flie-ger", wassermelone: "Was-ser-me-lo-ne", bilderbücher: "Bil-der-bü-cher", ferienzeit: "Fe-ri-en-zeit", theater: "The-a-ter", museum: "Mu-se-um", pinguin: "Pin-gu-in" };
const istVok = c => VOK.includes(c);
function trennen(wort){
    const aus = AUSNAHMEN[wort.toLowerCase()];
    if (aus){ // Groß-/Kleinschreibung des Originals behalten
        let i = 0; return aus.split("-").map(t => { const s = wort.slice(i, i + t.length); i += t.length; return s; });
    }
    const w = wort.toLowerCase(), n = w.length;
    // Silbenkerne finden (Selbstlaut-Gruppen, Doppellaute zusammen)
    const kerne = []; let i = 0;
    while (i < n){
        if (istVok(w[i]) && !(w[i] === "u" && w[i - 1] === "q")){
            let j = i + 1;
            while (j < n && istVok(w[j])){ const paar = w.slice(j - 1, j + 1); if (!ZWIE.includes(paar) || j - i >= 2) break; j++; }
            kerne.push([i, j]); i = j;
        } else i++;
    }
    if (kerne.length < 2) return [wort];
    const grenzen = [];
    for (let k = 0; k < kerne.length - 1; k++){
        const a = kerne[k][1], b = kerne[k + 1][0], cl = w.slice(a, b);
        if (!cl.length){ grenzen.push(a); continue; }
        // Mitlaute in Einheiten zerlegen
        const teile = []; let p = 0;
        while (p < cl.length){ const e = EINHEIT.find(x => cl.startsWith(x, p)); teile.push(e || cl[p]); p += e ? e.length : 1; }
        const letzter = teile[teile.length - 1];
        // Mitlaut + l/r (bl, br, dr, fl, gr, kr, pl, tr …) gehören zusammen in die nächste Silbe: Zi-tro-ne, Ver-glei-chen
        const paar = teile.length >= 2 ? teile[teile.length - 2] + letzter : "";
        const zusammen = paar.length === 2 && /^[bdfgkpt][lr]$/.test(paar) && !/^[dt]l$/.test(paar);
        grenzen.push(teile.length === 1 ? a : b - (zusammen ? 2 : letzter.length));
    }
    const teile = []; let start = 0;
    grenzen.forEach(g => { teile.push(wort.slice(start, g)); start = g; }); teile.push(wort.slice(start));
    return teile.filter(Boolean);
}
const an = () => { try { return localStorage.getItem(KEY) === "1"; } catch (x) { return false; } };
const setzen = v => { try { localStorage.setItem(KEY, v ? "1" : "0"); } catch (x) {} };
const SKIP = "b, strong, i, svg, input, textarea, select, button.rs-luecke, .rs-b, .gap, .rot, .ew-rot, .ew-b, .ew-o, .lsg.zu, .kein-sf, .sf, code, .k12-wahl, .rs-silben, .rs-silbe, .kb-k, .ls-k, .mg-pruef, .rs-pruef, .swt-pruef, .k12-hoer, .ms-knoepfe, .ek-knoepfe, .ew-k, .tb-k, .ew-tab, .ek-tab";
function css(){
    if (document.getElementById("lt-sf-css")) return;
    const s = document.createElement("style"); s.id = "lt-sf-css";
    s.textContent = `.sf .s0{ color:#1d5fa8 !important; } .sf .s1{ color:#d1342b !important; }
        .ek.kreide .sf .s0, .kreide .sf .s0{ color:#9cc8ff !important; } .ek.kreide .sf .s1, .kreide .sf .s1{ color:#ff9b8f !important; }`;
    document.head.appendChild(s);
}
function faerben(...elemente){
    css();
    elemente.flat().forEach(root => {
        if (!root) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: t => {
            const p = t.parentElement; if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
            return /[A-Za-zÄÖÜäöüß]{2,}/.test(t.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        } });
        const knoten = []; while (walker.nextNode()) knoten.push(walker.currentNode);
        knoten.forEach(t => {
            const frag = document.createDocumentFragment();
            t.nodeValue.split(/([A-Za-zÄÖÜäöüß]+)/).forEach((teil, k) => {
                if (k % 2 === 0 || teil.length < 2){ if (teil) frag.appendChild(document.createTextNode(teil)); return; }
                const span = document.createElement("span"); span.className = "sf";
                trennen(teil).forEach((s, j) => { const x = document.createElement("span"); x.className = "s" + (j % 2); x.textContent = s; span.appendChild(x); });
                frag.appendChild(span);
            });
            t.parentNode.replaceChild(frag, t);
        });
    });
}
window.LT_SILBEN = { an, setzen, faerben, trennen };
})();
