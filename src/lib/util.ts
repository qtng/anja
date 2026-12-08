import type { CollectionEntry } from 'astro:content';

type Ausstellung = CollectionEntry<'ausstellungen'>['data'];

/** Pfad relativ zur Basis (z. B. /anja) bauen. */
export function url(pfad = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = pfad.replace(/^\//, '');
  return p ? `${base}/${p}` : `${base}/`;
}

/** Squarespace-Bild in passender Breite (später durch lokale Bilder ersetzen). */
export function bild(src: string, breite = 1000): string {
  return src.includes('squarespace-cdn.com') ? `${src}?format=${breite}w` : src;
}

export function bildSrcset(src: string): string | undefined {
  if (!src.includes('squarespace-cdn.com')) return undefined;
  return [500, 750, 1000, 1500].map((w) => `${src}?format=${w}w ${w}w`).join(', ');
}

const tag = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** „5.11.–1.12.2024“, „8.–10.5.2026“ oder „21.11.2026“ */
export function zeitraum(von: Date, bis?: Date): string {
  if (!bis || bis.getTime() === von.getTime()) return tag.format(von);
  const [vT, vM, vJ] = [von.getUTCDate(), von.getUTCMonth() + 1, von.getUTCFullYear()];
  const [bT, bM, bJ] = [bis.getUTCDate(), bis.getUTCMonth() + 1, bis.getUTCFullYear()];
  if (vJ !== bJ) return `${vT}.${vM}.${vJ}–${bT}.${bM}.${bJ}`;
  if (vM !== bM) return `${vT}.${vM}.–${bT}.${bM}.${bJ}`;
  return `${vT}.–${bT}.${bM}.${bJ}`;
}

export const artLabel: Record<Ausstellung['art'], string> = {
  einzel: 'Einzelausstellung',
  duo: 'Zweierausstellung',
  gruppe: 'Gruppenausstellung',
  messe: 'Messe',
  'offene-ateliers': 'Offene Ateliers',
  projekt: 'Projekt',
};

/** Ende eines Termins (Tagesende). „Demnächst“ = Ende liegt heute oder später. */
export function istVorbei(a: Ausstellung, jetzt = new Date()): boolean {
  const ende = new Date((a.bis ?? a.von).getTime() + 24 * 60 * 60 * 1000);
  return ende <= jetzt;
}

export function nachDatumAbsteigend(a: { data: Ausstellung }, b: { data: Ausstellung }) {
  return b.data.von.getTime() - a.data.von.getTime();
}

export const verkaufLabel = {
  verfuegbar: 'Verfügbar',
  reserviert: 'Reserviert',
  verkauft: 'Verkauft',
  'nicht-verkaeuflich': 'Nicht verkäuflich',
} as const;

export const KONTAKT_URL = 'https://www.anja-weingaertner.de/vrkontakt';
export const INSTAGRAM_URL = 'https://www.instagram.com/anjaweingaertner.art/';
