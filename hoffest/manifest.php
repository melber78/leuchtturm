<?php
// App-Beschreibung für den Hoffest-Planer (macht ihn auf Tafel, Laptop und Handy installierbar)
header("Content-Type: application/manifest+json; charset=utf-8");
?>
{
  "name": "Hoffest-Planer",
  "short_name": "Hoffest",
  "description": "Gemeinsame Planung des Hoffests: To-do, Klassen-Projekte, Stellplan, Essen, Deko, Tiere & Aussteller.",
  "id": "hoffest-planer",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "display_override": ["fullscreen", "standalone"],
  "orientation": "any",
  "background_color": "#f7f4ec",
  "theme_color": "#2f4a1f",
  "lang": "de",
  "categories": ["education", "productivity"],
  "icons": [
    { "src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
