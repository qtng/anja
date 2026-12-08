# Website Anja Weingärtner – Astro-Entwurf

Erster Entwurf als Ersatz für die Squarespace-Seite: statische Website mit
[Astro](https://astro.build), Ausspielung über Cloudflare.

## Seiten
| Pfad | Inhalt |
|---|---|
| `/` | Startseite mit aktuellen Arbeiten und Ausstellungen |
| `/werke` | Portfolio, nach Serien |
| `/shop` | kleinere Arbeiten zum Kauf (Entwurf: „Anfragen“-Button, Zahlungslinks folgen) |
| `/ausstellungen` | Demnächst / Vergangen – **automatisch nach Datum**, nach Jahren gegliedert |
| `/vita` | Ausstellungsvita aus denselben Daten, druckbar als PDF |
| `/about` | Texte von der bisherigen Seite |
| `/pruefen` | intern: offene Fragen aus den Daten (nicht verlinkt) |

## Daten
Alles Inhaltliche steht in **zwei Dateien**:
- `src/data/ausstellungen.yaml`
- `src/data/werke.yaml`

Der Build prüft die Daten (Pflichtfelder, Datumsformat, Ende nicht vor Beginn).
Fehlerhafte Daten gehen also nicht online.

## Lokal starten
```sh
npm install
npm run dev      # http://localhost:4321/anja
npm run build    # erzeugt dist/
```

## Deployment (Cloudflare)
- Build-Befehl: `npm run build`, Ausgabeordner: `dist`
- Umgebungsvariablen (optional):
  - `BASE_PATH` – Standard `/anja` (für eigene Domain: `/`)
  - `SITE_URL` – Standard `https://chunom.org`
  - `ENTWURF` – Standard `true` (Entwurfsbanner + `noindex`); für den Livegang `false`
- „Demnächst/Vergangen“ wird beim Build berechnet. Damit Termine von selbst wandern,
  sollte täglich ein Neubau laufen (Cloudflare Deploy Hook + täglicher Cron, z. B. per GitHub Action).

## Offene Punkte bis zum Livegang
- Bilder lokal ins Repo übernehmen (aktuell direkt vom Squarespace-CDN geladen)
- Impressum, Datenschutz, AGB/Widerruf (derzeit Platzhalter)
- Preise und Zahlungslinks (z. B. Stripe Payment Links) im Shop
- Kontaktformular und Newsletter (derzeit Verweis auf die alte Seite)
- Fragen auf `/pruefen` mit Anja klären
