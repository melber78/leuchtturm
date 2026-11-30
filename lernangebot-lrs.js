/* Leuchtturm – LRS-Arbeitsblattvarianten für den Lernangebot-Generator
   AFS-Funktionen plus Lesen und Rechtschreibstrategien.
   Schwierigkeit wächst mit der gewählten Klassenstufe (1–7).
   Hörimpulse sind nur auf dem Lösungs-/Lehrkraftblatt sichtbar. */
window.LRS_UEBUNGEN = function(H){
    const {esc,z,wahl,mischen,L} = H;
    const klassen = [1,2,3,4,5,6,7];
    const pool = {
        kurz:["Ball","Maus","Haus","Fisch","Sonne","Tasse","Kiste","Blume","Wolke","Katze","Treppe","Kanne"],
        mittel:["Schmetterling","Regenbogen","Schulranzen","Abenteuer","Geheimnis","Laterne","Fernglas","Freundschaft","Werkzeug","Geburtstag","Schnecke","Bibliothek"],
        lang:["Verantwortung","Lieblingsbeschäftigung","Entscheidung","Wahrscheinlichkeit","Zusammenarbeit","Schulveranstaltung","Entdeckungsreise","Missverständnis","Lieblingsgeschichte","Konzentrationsfähigkeit"]
    };
    const woerter = k => k<=2 ? pool.kurz : k<=4 ? [...pool.kurz,...pool.mittel] : [...pool.mittel,...pool.lang];
    const buchstaben = ["b","d","p","q","m","n","u","v","f","t","ei","ie","au","eu"];
    const buchstabenMix = k => k<=2 ? ["b","d","m","n","u","v"] : k<=4 ? buchstaben.slice(0,10) : buchstaben;
    const zeichen = (n, set) => Array.from({length:n},()=>wahl(set));
    const box = (v,breit=false) => L(v,breit);
    const zeile = s => `<div class="ae" style="white-space:normal;flex-wrap:wrap;gap:.45em">${s}</div>`;
    const loesung = s => `<span class="lsg">${esc(s)}</span>`;
    const tabelle = (rows, headers) => `<table class="tab"><tr>${headers.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
    const HORT = s => `<span class="lsg" style="font-size:.72em;color:#557428">Vorleseimpuls für die Lehrkraft: ${esc(s)}</span>`;
    const basis = (titel,text,sp=2,optionen=[]) => ({titel,fach:"LRS",klassen,sp,text,optionen});
    return {
        optdiff_zeichen: {...basis("Optische Differenzierung – Zeichen finden","Suche das Zielzeichen. Kreise jedes passende Zeichen ein.",2),
            aufgabe(e,k){const set=buchstabenMix(k),ziel=wahl(set),n=k<=2?12:k<=4?18:24,reihe=zeichen(n,set.concat(set)).map(x=>x);return zeile(`<b style="font-size:1.35em">${ziel}</b> &nbsp; ${reihe.join(" · ")} &nbsp; Anzahl: ${L(reihe.filter(x=>x===ziel).length)}`);}},
        optdiff_vergleich: {...basis("Optische Differenzierung – genau vergleichen","Sind die beiden Buchstabenfolgen genau gleich? Kreuze an.",2),
            aufgabe(e,k){const n=k<=2?4:k<=4?6:8,a=zeichen(n,buchstabenMix(k)).join(""),gleich=Math.random()<.5;let b=a;if(!gleich){const i=z(0,n-1),arr=[...a];arr[i]=wahl(buchstabenMix(k).filter(x=>x!==arr[i]));b=arr.join("");}return zeile(`${a} &nbsp;&nbsp; ${b} &nbsp;&nbsp; ☐ gleich &nbsp; ☐ verschieden ${loesung(gleich?"gleich":"verschieden")}`);}},
        optged_wortbild: {...basis("Optisches Gedächtnis – Wortbilder merken","Schau dir die Wörter kurz an. Decke sie ab und schreibe sie aus dem Gedächtnis auf.",1),
            aufgabe(e,k){const a=mischen(woerter(k)).slice(0,k<=2?2:k<=4?3:4);return `<div class="ae" style="flex-direction:column;align-items:stretch;gap:.5em">${a.map(w=>`<b>${w}</b>`).join("　")}${HORT("Wortliste: "+a.join(", "))}<div style="border-bottom:1px solid #555;height:1.4em"></div><div style="border-bottom:1px solid #555;height:1.4em"></div><div style="border-bottom:1px solid #555;height:1.4em"></div></div>`;}},
        optser_reihenfolge: {...basis("Optische Serialität – Reihenfolge","Merke dir die Reihenfolge. Schreibe die Zeichen anschließend in derselben Reihenfolge auf.",1),
            aufgabe(e,k){const n=k<=2?3:k<=4?4:6,a=zeichen(n,buchstabenMix(k));return `<div class="ae" style="flex-direction:column;align-items:stretch">${a.join("　　")}${HORT("Reihenfolge: "+a.join(" – "))}<div style="height:1.7em;border-bottom:1px solid #555"></div></div>`;}},
        akdiff_anfang: {...basis("Auditive Differenzierung – Anlaut","Die Lehrkraft liest ein Wort vor. Höre auf den ersten Laut und kreuze den passenden Buchstaben an.",2),
            aufgabe(e,k){const sets=k<=2?[["Maus","m","n"],["Dose","d","t"],["Ball","b","p"],["Fisch","f","w"]]:[["Schule","sch","s"],["Kanne","k","g"],["Tasche","t","d"],["Wiese","w","v"],["Paket","p","b"],["Gabel","g","k"]];const [w,r,a]=wahl(sets);return zeile(`${HORT("Wort: "+w)} &nbsp; ${r} ☐ &nbsp; ${a} ☐`)+loesung(r);}},
        akdiff_laute: {...basis("Auditive Differenzierung – Laute unterscheiden","Höre genau hin. Die Lehrkraft liest die beiden Wörter vor. Klingen sie am Anfang gleich?",2),
            aufgabe(e,k){const pairs=[["Maus","Mond",true],["Tasse","Teller",true],["Ball","Puppe",false],["Fisch","Fenster",true],["Sonne","Tonne",false],["Kanne","Tanne",false],["Schule","Schere",true],["Gabel","Kabel",false]];const [a,b,g]=wahl(pairs);return zeile(`${HORT(a+" – "+b)} &nbsp; ☐ gleich &nbsp; ☐ verschieden ${loesung(g?"gleich":"verschieden")}`);}},
        akged_hoerfolge: {...basis("Auditives Gedächtnis – Wörter merken","Höre gut zu. Die Lehrkraft liest die Wörter einmal vor. Schreibe sie danach auf.",1),
            aufgabe(e,k){const n=k<=2?2:k<=4?3:4,a=mischen(woerter(k)).slice(0,n);return `<div class="ae" style="flex-direction:column;align-items:stretch">${HORT("Vorlesen: "+a.join(" – "))}${a.map(()=>'<div style="height:1.6em;border-bottom:1px solid #555"></div>').join("")}</div>`;}},
        akser_silben: {...basis("Auditive Serialität – Silbenfolge","Die Lehrkraft spricht die Silbenfolge vor. Schreibe sie in der richtigen Reihenfolge auf.",1),
            aufgabe(e,k){const sets=k<=2?[["ma","mi","mo"],["la","le","lu"],["sa","so","su"]]:k<=4?[["ma","na","la","mi"],["ta","ko","ra","ne"],["win","ter","son","ne"]]:[["ver","ste","hen","de"],["kon","zen","tra","tion","sü","bung"],["zu","sam","men","ar","beit"]];const a=wahl(sets);return `<div class="ae" style="flex-direction:column;align-items:stretch">${HORT("Silben vorlesen: "+a.join(" – "))}<div style="height:1.8em;border-bottom:1px solid #555"></div></div>`;}},
        raumlage_bdpq: {...basis("Raumlage – b, d, p und q","Achte auf die Richtung der Buchstaben. Ergänze den fehlenden Buchstaben.",2),
            aufgabe(e,k){const paare=[["_all","b","Ball"],["_ose","d","Dose"],["_uppe","p","Puppe"],["_uelle","q","Quelle"],["_aum","b","Baum"],["_ach","d","Dach"]];const [w,l,wort]=wahl(k<=2?paare.slice(0,4):paare);return zeile(w.replace("_", L(l)) + " " + loesung(wort));}},
        raumlage_pfeile: {...basis("Raumlage – Richtungen","Bestimme die Richtung. Schreibe links, rechts, oben oder unten.",2),
            aufgabe(e,k){const p=wahl(["←","→","↑","↓"]),l={"←":"links","→":"rechts","↑":"oben","↓":"unten"}[p];return zeile(`<span style="font-size:2em">${p}</span> &nbsp; ${L(l)}`);}},
        lautbuchstaben_anlaut: {...basis("Laut-Buchstaben-Zuordnung – Anlaut","Sprich das Wort deutlich. Schreibe den ersten Laut auf.",2),
            aufgabe(e,k){const sets=k<=2?[["Maus","M"],["Sonne","S"],["Ball","B"],["Tasse","T"],["Nase","N"]]:[["Schmetterling","Sch"],["Freund","Fr"],["Krokodil","K"],["Wolke","W"],["Blume","Bl"],["Pflanze","Pfl"]];const [w,l]=wahl(sets);return zeile(`${w} → ${L(l)}`);}},
        lautbuchstaben_luecke: {...basis("Laut-Buchstaben-Zuordnung – Lautlücken","Setze den fehlenden Laut oder die fehlende Buchstabengruppe ein.",2),
            aufgabe(e,k){const sets=k<=2?[["M_ us","a"],["S_ nne","o"],["B_ ll","a"],["T_ sse","a"]]:k<=4?[["Sch_ le","u"],["F_ sch","i"],["K_ tze","a"],["Bl_ me","u"]]:[["Fre_ ndschaft","u"],["Schmetter_ ing","l"],["Abente_ er","u"],["Lieblings_ ach","f"]];const [w,l]=wahl(sets);return zeile(`${w} → ${L(l)}`);}},
        silben_schwingen: {...basis("Silben – Wörter schwingen","Sprich das Wort in Silben. Trenne es mit Bögen oder Bindestrichen.",2),
            aufgabe(e,k){const w=wahl(k<=2?["Na-se","Ka-tze","Blu-me","Son-ne","Ta-sche"]:k<=4?["Ba-na-ne","Re-gen-bo-gen","Ka-ro-tte","Fe-der-ball","Schmet-ter-ling"]:["Ent-de-ckungs-rei-se","Ver-ant-wor-tung","Zu-sam-men-ar-beit","Lieblings-ge-schich-te"]);return zeile(`${w.replaceAll("-","")} → ${L(w,true)}`);}},
        rechtschreib_schwingen: {...basis("Rechtschreibstrategie – Schwingen","Sprich das Wort in Silben. Ergänze den fehlenden Mitlaut oder Selbstlaut.",2),
            aufgabe(e,k){const sets=k<=2?[["So_ne","nn"],["Ta_e","ss"],["Mu_er","tt"],["Ha_e","s"]]:k<=4?[["Son_e","nn"],["Kis_e","st"],["kom_en","mm"],["ren_en","nn"]]:[["Hoff_unng","nu"],["Ken_tnis","nn"],["Verant_ortung","w"],["Entschei_ung","d"]];const [w,l]=wahl(sets);return zeile(`${w} → ${L(l)}`);}},
        rechtschreib_verlaengern: {...basis("Rechtschreibstrategie – Verlängern","Verlängere das Wort. Schreibe die hörbare Endung.",2),
            aufgabe(e,k){const a=k<=3?[["Hund","Hunde","d"],["Weg","Wege","g"],["Korb","Körbe","b"],["Bild","Bilder","d"]]:[["Erfolg","Erfolge","g"],["Berg","Berge","g"],["Dieb","Diebe","b"],["Wald","Wälder","d"]];const [w,v,l]=wahl(a);return zeile(`${w} → ${v} → Endlaut: ${L(l)}`);}},
        rechtschreib_ableiten: {...basis("Rechtschreibstrategie – Ableiten","Finde das verwandte Wort. Ergänze ä oder äu.",2),
            aufgabe(e,k){const a=[["H__ser","Haus","äu"],["B__me","Baum","äu"],["W__lder","Wald","ä"],["H__nde","Hand","ä"],["Tr__ume","Traum","äu"],["L__ufer","laufen","äu"]];const [w,v,l]=wahl(a);return zeile(`${w} (verwandt mit: ${v}) → ${L(l)}`);}},
        lesen_silben: {...basis("Lesen – Silben verbinden","Verbinde die Silben zu einem Wort und schreibe es auf.",2),
            aufgabe(e,k){const a=k<=2?[["Blu","me"],["Na","se"],["Ta","sche"],["Ro","se"]]:k<=4?[["Re","gen","bo","gen"],["Ba","na","ne",""],["Ka","ro","tte",""],["Schmet","ter","ling",""]]:[["Ent","schei","dung",""],["Ver","ant","wor","tung"],["Zu","sam","men","ar","beit"]];const p=wahl(a).filter(Boolean);return zeile(`${p.join(" · ")} → ${L(p.join(""),true)}`);}},
        lesen_satzzeichen: {...basis("Lesen – Satzzeichen setzen","Lies den Satz. Setze Punkt, Fragezeichen oder Ausrufezeichen.",1),
            aufgabe(e,k){const a=k<=2?[["Wie heißt du","?"],["Ich spiele gern","."],["Pass auf","!"]]:[["Morgen fahren wir nach Berlin","."],["Wann beginnt die Pause","?"],["Hör bitte auf","!"],["Kannst du mir helfen","?"]];const [s,l]=wahl(a);return `<div class="ae">${s} ${L(l)}</div>`;}}
    };
};