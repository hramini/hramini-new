import { defineType, defineField } from 'sanity'
import { EMPLOYMENT_TYPES, LOCATION_TYPES, previewRange, titleFor } from './constants'

export default defineType({
  name: 'experienceStint',
  title: 'Role / Stint',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Job Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type',
      type: 'string',
      options: {
        list: [...EMPLOYMENT_TYPES],
      },
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g., Los Angeles, California, United States',
    }),
    defineField({
      name: 'locationType',
      title: 'Location Type',
      type: 'string',
      options: {
        list: [...LOCATION_TYPES],
      },
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isCurrent',
      title: 'Current Position',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      description: 'Leave empty if this is your current position',
      // Deliberately not `hidden` when isCurrent is set: hiding a field doesn't clear its
      // value, so a document could carry an invisible endDate that fails validation with
      // no visible field to fix. A validation message that names the fix is self-healing.
      validation: (Rule) =>
        Rule.custom((endDate, context) => {
          const parent = context.parent as
            | { startDate?: string; isCurrent?: boolean }
            | undefined

          if (parent?.isCurrent) {
            return endDate ? 'Clear the end date, or turn off "Current Position".' : true
          }
          if (!endDate) {
            return 'Set an end date, or mark this role as current.'
          }
          if (parent?.startDate && endDate < parent.startDate) {
            return 'End date must be on or after the start date.'
          }
          return true
        }),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'technologies',
      title: 'Technologies Used',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      startDate: 'startDate',
      endDate: 'endDate',
      isCurrent: 'isCurrent',
      employmentType: 'employmentType',
      locationType: 'locationType',
    },
    prepare({ title, startDate, endDate, isCurrent, employmentType, locationType }) {
      return {
        title: title || 'Untitled role',
        subtitle: [
          previewRange(startDate, endDate, isCurrent),
          titleFor(EMPLOYMENT_TYPES, employmentType),
          titleFor(LOCATION_TYPES, locationType),
        ]
          .filter(Boolean)
          .join(' · '),
      }
    },
  },
})
