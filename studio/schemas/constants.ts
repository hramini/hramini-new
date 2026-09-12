/**
 * Shared option lists and preview formatters.
 *
 * The display labels are mirrored in web/lib/labels.ts — keep both in sync. Studio and
 * web are separate npm projects with no shared package, so this can't be imported there.
 */

export const LOCATION_TYPES = [
  { title: 'On-site', value: 'onsite' },
  { title: 'Remote', value: 'remote' },
  { title: 'Hybrid', value: 'hybrid' },
] as const

export const EMPLOYMENT_TYPES = [
  { title: 'Full-time', value: 'fulltime' },
  { title: 'Part-time', value: 'parttime' },
  { title: 'Contract', value: 'contract' },
  { title: 'Freelance', value: 'freelance' },
  { title: 'Internship', value: 'internship' },
  { title: 'Project-based', value: 'projectbased' },
] as const

export const titleFor = (
  list: readonly { title: string; value: string }[],
  value?: string
) => list.find((option) => option.value === value)?.title ?? value ?? undefined

/** Formats a `date` field (YYYY-MM-DD) for previews. UTC-pinned to avoid month drift. */
export const previewMonth = (date?: string) =>
  date
    ? new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : undefined

export const previewRange = (startDate?: string, endDate?: string, isCurrent?: boolean) => {
  const start = previewMonth(startDate) ?? '?'
  const end = isCurrent ? 'Present' : previewMonth(endDate) ?? '?'
  return `${start} — ${end}`
}
