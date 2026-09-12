import { defineType, defineField } from 'sanity'
import { previewRange } from './constants'

// Populated by the pre-stints schema. Kept declared and read-only for one release cycle so
// that Studio doesn't warn about unknown fields and so a rollback needs no data restore.
// Removed by the drop-legacy-experience-fields migration.
const LEGACY_NOTE =
  'Moved into Roles / Stints. Read-only; removed once the migration is verified.'

export default defineType({
  name: 'experience',
  title: 'Experiences',
  type: 'document',
  groups: [
    { name: 'company', title: 'Company', default: true },
    { name: 'legacy', title: 'Legacy (deprecated)' },
  ],
  fields: [
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
      group: 'company',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'companyUrl',
      title: 'Company URL',
      type: 'url',
      group: 'company',
    }),
    defineField({
      name: 'companyLogo',
      title: 'Company Logo',
      type: 'image',
      group: 'company',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'stints',
      title: 'Roles / Stints',
      type: 'array',
      group: 'company',
      description:
        'One entry per continuous period or role at this company. Add a second entry if you left and came back — the order here does not matter, the site always sorts newest first.',
      of: [{ type: 'experienceStint' }],
      options: {
        sortable: true,
      },
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'company',
      description:
        'Optional manual override. Leave empty to sort automatically by most recent role.',
    }),

    // --- Legacy fields, see LEGACY_NOTE above ---
    defineField({
      name: 'title',
      title: 'Job Title (legacy)',
      type: 'string',
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: 'location',
      title: 'Location (legacy)',
      type: 'string',
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: 'locationType',
      title: 'Location Type (legacy)',
      type: 'string',
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type (legacy)',
      type: 'string',
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date (legacy)',
      type: 'date',
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: 'endDate',
      title: 'End Date (legacy)',
      type: 'date',
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: 'isCurrent',
      title: 'Current Position (legacy)',
      type: 'boolean',
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => value === undefined || value === null,
    }),
    defineField({
      name: 'description',
      title: 'Description (legacy)',
      type: 'array',
      of: [{ type: 'block' }],
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: 'technologies',
      title: 'Technologies Used (legacy)',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'legacy',
      readOnly: true,
      description: LEGACY_NOTE,
      hidden: ({ value }) => !value,
    }),
  ],
  orderings: [
    {
      title: 'Company, A–Z',
      name: 'companyAsc',
      by: [{ field: 'company', direction: 'asc' }],
    },
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      company: 'company',
      stints: 'stints',
      media: 'companyLogo',
    },
    prepare({ company, stints, media }) {
      const list: { startDate?: string; endDate?: string; isCurrent?: boolean }[] =
        Array.isArray(stints) ? stints : []

      const starts = list.map((s) => s.startDate).filter(Boolean).sort() as string[]
      const ends = list.map((s) => s.endDate).filter(Boolean).sort() as string[]
      const isCurrent = list.some((s) => s.isCurrent)

      const range = starts.length
        ? previewRange(starts[0], ends[ends.length - 1], isCurrent)
        : 'No roles yet'
      const count = list.length > 1 ? ` · ${list.length} roles` : ''

      return {
        title: company || 'Untitled company',
        subtitle: `${range}${count}`,
        media,
      }
    },
  },
})
