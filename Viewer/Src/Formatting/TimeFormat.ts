/** Formats modification times for display. */

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["week", 7 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
  ["second", 1],
];

/** Returns a relative time such as "3 hours ago" in the given locale. */
export function formatRelativeTime(epochMs: number, locale: string, now = Date.now()): string {
  const seconds = Math.round((epochMs - now) / 1000);
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size || unit === "second") {
      return formatter.format(Math.round(seconds / size), unit);
    }
  }
  return "";
}

/** Returns a full local date and time. */
export function formatDateTime(epochMs: number, locale: string): string {
  return new Date(epochMs).toLocaleString(locale);
}
