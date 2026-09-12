import { at, defineMigration, set } from 'sanity/migrate'

/**
 * Moves the flat per-role fields on each `experience` document into a single `stints[0]`
 * entry, so that one document can hold several periods at the same company.
 *
 * Additive only — nothing is unset. The old fields stay in place (declared read-only in
 * the schema), which makes the data a superset and lets the frontend roll back by git
 * revert alone, with no Sanity write. The follow-up drop-legacy-experience-fields
 * migration removes them once this is verified in production.
 */

const STINT_FIELDS = [
  'title',
  'employmentType',
  'location',
  'locationType',
  'startDate',
  'endDate',
  'isCurrent',
  'description',
  'technologies',
] as const

export default defineMigration({
  title: 'Move flat experience fields into stints[]',
  documentTypes: ['experience'],

  migrate: {
    document(doc) {
      const fields = doc as Record<string, unknown>

      // Idempotent: never touch a document that already has stints.
      const existing = fields.stints
      if (Array.isArray(existing) && existing.length > 0) return

      const stint: Record<string, unknown> = {
        _type: 'experienceStint',
        // Deterministic rather than a random uuid: cleaner diffs, trivially re-runnable.
        _key: 'stint-legacy-1',
      }

      for (const field of STINT_FIELDS) {
        const value = fields[field]
        // Skip null/undefined so a current role isn't given `endDate: null`, which would
        // trip the new endDate-vs-isCurrent validation in the Studio.
        if (value !== undefined && value !== null) {
          stint[field] = value
        }
      }

      // Nothing worth migrating — leave it alone and flag it by hand.
      if (!stint.title || !stint.startDate) return

      return [at('stints', set([stint]))]
    },
  },
})
