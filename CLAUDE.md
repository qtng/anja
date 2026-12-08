# Website Anja Weingärtner

Astro-Seite (statisch), gehostet auf Cloudflare. Testweise unter https://chunom.org/anja.

## Eine Quelle der Wahrheit
- `src/data/ausstellungen.yaml` – alle Ausstellungen (Seite „Ausstellungen“, Vita, Startseite)
- `src/data/werke.yaml` – alle Werke (Portfolio „Werke“ und „Shop“)
- Das Schema mit Pflichtfeldern und Prüfungen steht in `src/content.config.ts`.

## Wenn Anja eine Änderung schickt
- Neue Ausstellung: einen Eintrag in `ausstellungen.yaml` ergänzen (neueste oben), mit allen
  Feldern, die bekannt sind. Fehlt etwas (Ort, Enddatum, Art), NICHT raten: im Feld `pruefen`
  vermerken und Anja danach fragen.
- Rechtschreibung in Titeln und Texten vorsichtig korrigieren; Eigennamen nicht ändern.
- Datum immer als `JJJJ-MM-TT`.
- Vor dem Commit `npm run build` ausführen – der Build schlägt fehl, wenn Daten ungültig sind.
- Änderungen als Pull Request; Cloudflare erzeugt dafür eine Vorschau-URL zum Prüfen.

## Basis-Pfad
`BASE_PATH` (Standard `/anja`) und `SITE_URL` (Standard `https://chunom.org`) per Umgebungsvariable.
Für die eigene Domain später `BASE_PATH=/` setzen. `ENTWURF=false` entfernt Entwurfsbanner und `noindex`.
