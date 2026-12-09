# Website Anja Weingärtner

Astro-Seite (statisch). **Nur eine Demo**, um zu zeigen, wie die Seite mit Astro aussehen
könnte – kein Dauerbetrieb. Läuft auf GitHub Pages unter https://chunom.org/anja.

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

## Basis-Pfad
`BASE_PATH` (Standard `/anja`) und `SITE_URL` (Standard `https://chunom.org`) per Umgebungsvariable.
Für die eigene Domain später `BASE_PATH=/` setzen. `ENTWURF=false` entfernt Entwurfsbanner und `noindex`.

## Deployment (GitHub Pages)
- Workflow `.github/workflows/deploy.yml` baut die Seite und veröffentlicht `dist/` auf Pages.
- **Startet nach einem Push nicht zuverlässig von selbst.** Nach dem Push von Hand anstoßen:
  `gh api -X POST repos/qtng/anja/actions/workflows/deploy.yml/dispatches -f ref=main`
  und danach prüfen, ob der Lauf erfolgreich war und die Seite antwortet.
- Täglicher Neubau ist bewusst entfernt (Demo, nichts soll dauerhaft laufen). Daher wandern
  Termine nicht von selbst von „Demnächst“ nach „Vergangen“.
- Die roten „pages build and deployment“-Läufe (Jekyll) kommen vom alten Branch-Modus in den
  Pages-Einstellungen; sie schaden nicht.

## Zwei Design-Varianten
- **Variante 1** (`/anja/`): ruhig, klassisch. `src/layouts/Basis.astro`, `src/styles/global.css`,
  Seiten direkt in `src/pages/`.
- **Variante 2** (`/anja/v2/`): Collage-Stil „Atelierwand“ – Farben aus den Bildern, Klebestreifen,
  Handschrift (Caveat) und Fraunces, selbst gehostet über `@fontsource`. `src/layouts/V2.astro`,
  `src/styles/v2.css`, `src/pages/v2/`, `src/components/v2/`.
- Beide lesen dieselben Daten. Umschalter im Entwurfsbanner. Vita, Impressum, Datenschutz und
  `/pruefen` gibt es nur in Variante 1.
- Anja hat noch keine der Varianten bewertet.

## Stand und offene Punkte
- Bilder kommen direkt vom Squarespace-CDN ihrer alten Seite (nicht im Repo).
- Impressum und Datenschutz sind Platzhalter; der Shop hat noch keine Preise und Zahlungslinks
  („Anfragen“ führt zum Kontaktformular der alten Seite).
- Entwurfsmodus aktiv: Banner und `noindex`.
- Offene Fragen an Anja zu widersprüchlichen Daten: Feld `pruefen` in `ausstellungen.yaml`,
  gesammelt auf `/anja/pruefen` (nicht verlinkt).
