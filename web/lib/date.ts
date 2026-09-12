/**
 * Sanity `date` fields store `YYYY-MM-DD`, which `new Date()` parses as UTC midnight.
 * Formatting that without pinning the timezone renders the previous month in any
 * negative-UTC-offset environment (e.g. `2019-09-01` → "Aug 2019" on a US build machine).
 * Every helper here pins `timeZone: 'UTC'` so the stored day is never shifted.
 *
 * Only for `date` fields. `datetime` fields (post.publishedAt) are real instants and
 * should be formatted in local time — see BlogCard.tsx.
 */

export function formatMonthYear(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatDateRange(startDate: string, endDate?: string, isCurrent?: boolean) {
  const end = isCurrent ? 'Present' : endDate ? formatMonthYear(endDate) : ''
  return end ? `${formatMonthYear(startDate)} — ${end}` : formatMonthYear(startDate)
}
