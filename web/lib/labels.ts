/**
 * Display labels for the option lists in studio/schemas/constants.ts.
 *
 * Keep in sync manually — studio and web are separate npm projects with no shared
 * package, and a relative import across them would break `next build`.
 *
 * Don't render these enums with CSS `capitalize`: it produces "Onsite" and "Fulltime".
 */
import type { EmploymentType, LocationType } from '@/types'

export const LOCATION_TYPE_LABELS: Record<LocationType, string> = {
  onsite: 'On-site',
  remote: 'Remote',
  hybrid: 'Hybrid',
}

export const EMPLOYMENT_TYPE_LABELS: Record<EmploymentType, string> = {
  fulltime: 'Full-time',
  parttime: 'Part-time',
  contract: 'Contract',
  freelance: 'Freelance',
  internship: 'Internship',
  projectbased: 'Project-based',
}

/**
 * Label for a stored enum value, falling back to the raw value so that a value added
 * in the Studio before web is redeployed renders as itself rather than "undefined".
 */
export function labelOf(map: Record<string, string>, value?: string | null) {
  if (!value) return undefined
  return map[value] ?? value
}
