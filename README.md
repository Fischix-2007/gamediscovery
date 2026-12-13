# GameDiscovery – erste Version

GameDiscovery ist ein zweisprachiger (DE/EN), responsiver Game-Discovery-Prototyp mit farbenfrohem Dark-Design.

## Funktionen
- RAWG-API: beliebte Spiele, Indie-Spiele, Top-bewertete Titel, kommende Releases und Free-to-play-Tags
- Suche sowie Filter nach Plattform und Genre
- Detailansicht mit Beschreibung, Plattformen, Release-Datum, offizieller Website und – sofern in RAWG vorhanden – Trailer
- Deutsch/Englisch-Umschaltung
- Mobil- und Desktop-Layout
- API-Key bleibt serverseitig in einer Cloudflare-Umgebungsvariable; er steht nicht im Browser-Code

## API und Kosten
Diese Version verwendet die RAWG Video Games Database API. Du musst einen RAWG-API-Key beantragen: https://rawg.io/apidocs
Die RAWG-Free-Stufe ist laut Anbieter auf Hobby-/persönliche Nutzung ausgelegt und verlangt einen sichtbaren, anklickbaren RAWG-Quellenhinweis dort, wo Daten/Bilder genutzt werden. Für kommerzielle Nutzung gelten Bedingungen und Limits; prüfe sie vor Monetarisierung direkt beim Anbieter. RAWG nennt auf seiner API-Seite 20.000 Anfragen/Monat für den Free-Plan. API-Zugriff erfordert einen Schlüssel.

## Lokal testen
Ein einfacher statischer Server reicht nicht, da `/api/games` eine Cloudflare Pages Function ist. Für lokales Testen kann die Cloudflare Wrangler CLI mit Pages Dev verwendet werden. Einfacher für den ersten Einsatz ist das Cloudflare-Deployment unten.

## Cloudflare Pages Deployment (mit API-Funktion)
1. Entpacke den ZIP-Ordner.
2. Erstelle ein kostenloses Konto bei Cloudflare und ein GitHub-Repository.
3. Lade den Inhalt des Ordners `gamediscovery` in das Repository hoch.
4. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
5. Repository auswählen. Framework preset: None; Build command leer lassen; Build output directory: `/`.
6. Nach dem ersten Deployment: Pages-Projekt → Settings → Variables and Secrets → Add variable.
7. Name: `RAWG_API_KEY`; Value: dein RAWG-Key. Als Secret speichern, falls die Oberfläche diese Auswahl anbietet.
8. Neu deployen. Danach lädt die Website Spieledaten über `/api/games`.

## Wichtige Hinweise
- Den RAWG-Key niemals in `index.html` eintragen oder öffentlich teilen.
- RAWG-Abdeckung ist nicht vollständig. Free-to-play wird über RAWG-Tags angenähert; es ist keine Garantie für aktuelle Gratis-Verfügbarkeit.
- Trailer werden nur angezeigt, wenn RAWG für das Spiel Videodaten liefert.
- Bevor du die Website kommerziell nutzt, prüfe die aktuellen RAWG-Lizenzbedingungen. Keine fremden Trailer herunterladen; die Website verwendet nur die von RAWG gelieferten Video-URLs.
- GameDiscovery ist ein unabhängiges Projekt und nicht mit RAWG, Spieleherstellern oder Plattformbetreibern verbunden.
