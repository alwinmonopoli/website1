# 3maat website

Een statische, responsive website voor 3maat, gebouwd met HTML, CSS en JavaScript. Er is geen build-stap of externe dependency nodig.

## Pagina's

- `index.html`: homepage met diensten, aanpak en een knop voor contact.
- `over-ons.html`: verhaal, waarden en samenwerking.
- `diensten.html`: digitale strategie, design, development en optimalisatie.
- `contact.html`: contactgegevens, formulier en veelgestelde vragen.

## Lokaal bekijken

Start een lokale webserver vanuit de repository:

```bash
python3 -m http.server 8000
```

Open daarna `http://localhost:8000` in uw browser.

## Aanpassen

- Huisstijl en layout: `assets/css/styles.css`.
- Navigatie en interactie: `assets/js/main.js`.
- Teksten en pagina's: de HTML-bestanden in de root.
- Logo, favicon en afbeeldingen: `assets/images`.
- De contactpagina bevat de gegevens van Alwin Monopoli, Jeroen Weesie en P.A.M. Bakkum.
- Vervang de overige voorbeeldteksten wanneer nodig.

## Contactformulier

Het formulier opent het e-mailprogramma van de bezoeker met een bericht aan Alwin Monopoli. Voor automatische verzending kunt u een formulieren-service of backend koppelen en het `action`-attribuut en de JavaScript in `assets/js/main.js` aanpassen.

## Publiceren

De site kan op elke statische host worden gepubliceerd. Voor GitHub Pages kunt u de repository publiceren via **Settings > Pages** en de gewenste branch en map selecteren.
