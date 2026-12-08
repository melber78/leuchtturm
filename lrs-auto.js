/* Leuchtturm – nicht gehaltene LRS-Stunden automatisch weiterschieben
   Fragt akte.php einmal pro Seitenaufruf. Wurde etwas verschoben, lädt die Seite neu
   und zeigt danach einen Hinweis mit „Rückgängig“. */
(function () {
    "use strict";
    const KEY = "lt-lrs-auto-hinweis";
    const fmt = d => String(d || "").slice(8, 10) + "." + String(d || "").slice(5, 7) + ".";
    const senden = d => fetch("akte.php", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }).then(r => r.json());
    function hinweis(liste){
        const haupt = liste.filter(x => x.ausloeser), rest = liste.length - haupt.length;
        const d = document.createElement("div");
        d.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:9999;background:#16324a;color:#fff;padding:12px 16px;border-radius:14px;font:800 15px Nunito,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);max-width:min(92vw,720px);display:flex;gap:10px;align-items:center;flex-wrap:wrap";
        const t = document.createElement("span"); t.style.cssText = "flex:1;min-width:200px";
        t.textContent = "⏭ Nicht gehaltene LRS-Stunden verschoben: " + haupt.map(x => x.kind + " " + fmt(x.datum) + " → " + fmt(x.neu)).join(" · ") + (rest ? " (" + rest + " spätere Stunde" + (rest > 1 ? "n" : "") + " rücken mit)" : "");
        const k = (txt, fn) => { const b = document.createElement("button"); b.textContent = txt; b.style.cssText = "border:0;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer;background:#fff;color:#16324a"; b.onclick = fn; return b; };
        d.append(t, k("Rückgängig", async () => { try { const j = await senden({ aktion: "auto_rueckgaengig", liste }); if (j.ok) location.reload(); } catch (e) {} }), k("OK", () => d.remove()));
        document.body.appendChild(d);
        setTimeout(() => d.remove(), 25000);
    }
    window.addEventListener("load", async () => {
        try { const alt = sessionStorage.getItem(KEY); if (alt) { sessionStorage.removeItem(KEY); hinweis(JSON.parse(alt)); return; } } catch (e) {}
        try {
            const j = await senden({ aktion: "auto_verschieben" });
            if (j && j.ok && j.verschoben && j.verschoben.length) { try { sessionStorage.setItem(KEY, JSON.stringify(j.verschoben)); location.reload(); } catch (e) { hinweis(j.verschoben); } }
        } catch (e) {}
    });
})();
