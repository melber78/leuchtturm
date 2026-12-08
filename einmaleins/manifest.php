<?php
// App-Beschreibung fürs Einmaleins zuhause (macht es auf dem Handy installierbar)
header("Content-Type: application/manifest+json; charset=utf-8");
?>
{
  "name": "Einmaleins – üben und verstehen",
  "short_name": "Einmaleins",
  "description": "1 × 1-Tabelle, Punktefeld, Reihen springen, Tricks, Geteilt und allein üben.",
  "id": "einmaleins-zuhause",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#fff8e8",
  "theme_color": "#2f4a1f",
  "lang": "de",
  "categories": ["education", "kids"],
  "icons": [
    { "src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
