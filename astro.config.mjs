// @ts-check
import { defineConfig } from 'astro/config';

// Die Seite läuft testweise unter https://chunom.org/anja.
// Für die spätere eigene Domain: SITE_URL und BASE_PATH als Umgebungsvariablen
// setzen (z. B. SITE_URL=https://www.anja-weingaertner.de BASE_PATH=/).
const site = process.env.SITE_URL ?? 'https://chunom.org';
const base = process.env.BASE_PATH ?? '/anja';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
