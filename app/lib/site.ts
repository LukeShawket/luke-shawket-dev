export const SITE_URL = "https://lukeshawket.com";

/** A date such as "2026-09-29" as an ISO date, or undefined if it isn't one. */
export function isoDate(date: string): string | undefined {
  const time = Date.parse(date);
  return Number.isNaN(time) ? undefined : new Date(time).toISOString();
}
