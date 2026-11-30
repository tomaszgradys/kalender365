// Zeitfenster für /kalenderblatt/[date]: nur Vorjahr bis zwei Jahre voraus.
//
// Grund (30.11.2026): Vorher war jedes Datum 1900–2100 eine eigene Seite
// (~73 000 Tagesseiten + je ein OG-Bild), verkettet über „Vortag/Folgetag“.
// KI-Crawler (PerplexityBot, ClaudeBot, Amazonbot) liefen diese Kette ab und
// erzeugten pro Seite einen bezahlten ISR-Schreibvorgang – ca. 70 % aller
// ISR-Writes von kalender365. Die Seiten sind ohnehin noindex.
// Außerhalb des Fensters: 404, keine Links dorthin, robots.txt sperrt sie.

export function kalenderblattYearRange(now: Date = new Date()): { min: number; max: number } {
  const y = now.getUTCFullYear();
  return { min: y - 1, max: y + 2 };
}

export function isKalenderblattYear(year: number, now?: Date): boolean {
  const { min, max } = kalenderblattYearRange(now);
  return year >= min && year <= max;
}

/** `iso` im Format YYYY-MM-DD. */
export function isKalenderblattIso(iso: string, now?: Date): boolean {
  return isKalenderblattYear(Number(iso.slice(0, 4)), now);
}
