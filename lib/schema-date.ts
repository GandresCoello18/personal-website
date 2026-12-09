/**
 * Ecuador (UTC-5, no daylight saving time). The RSS feed uses the same offset.
 */
export const SITE_UTC_OFFSET = "-05:00"

/**
 * Content frontmatter only stores a calendar day (`YYYY-MM-DD`), with no real publish
 * time. Convention for structured data: that day at 12:00 in Ecuador (-05:00), the same
 * noon convention the RSS feed already uses. It is not a real hour; it just gives Google
 * a complete ISO 8601 date-time with a time zone, and noon keeps the calendar day the
 * same whether it is read in UTC or in Ecuador. Values that already carry a time are
 * returned unchanged.
 */
export function toSchemaDateTime(date: string): string {
  const value = date.trim()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  return `${value}T12:00:00${SITE_UTC_OFFSET}`
}
