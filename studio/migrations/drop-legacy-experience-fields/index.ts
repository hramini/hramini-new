import { at, defineMigration, unset } from 'sanity/migrate'

/**
 * Removes the flat per-role fields left behind by flat-experience-to-stints.
 *
 * DO NOT RUN until the stints-based site has been live and verified for a cycle — this is
 * the only step in the sequence that isn't recoverable without the dataset backup.
 * After running, delete the legacy field definitions and the `legacy` field group from
 * studio/schemas/experiences.ts.
 */

const LEGACY_FIELDS = [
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
  title: 'Drop legacy flat experience fields',
  documentTypes: ['experience'],

  migrate: {
    document(doc) {
      const fields = doc as Record<string, unknown>

      // Refuse to strip a document that was never migrated.
      if (!Array.isArray(fields.stints) || fields.stints.length === 0) return

      return LEGACY_FIELDS.filter((field) => fields[field] !== undefined).map((field) =>
        at(field, unset())
      )
    },
  },
})
