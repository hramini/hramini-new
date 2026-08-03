import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'recommendation',
  title: 'Recommendations',
  type: 'document',
  fields: [
    defineField({
      name: 'authorName',
      title: 'Author Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'authorTitle',
      title: 'Author Title',
      type: 'string',
      description: 'e.g., CTO at Company',
    }),
    defineField({
      name: 'authorCompany',
      title: 'Author Company',
      type: 'string',
    }),
    defineField({
      name: 'authorImage',
      title: 'Author Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'authorLinkedIn',
      title: 'Author LinkedIn URL',
      type: 'url',
    }),
    defineField({
      name: 'relationship',
      title: 'Relationship',
      type: 'string',
      description: 'e.g., Worked together at Company',
    }),
    defineField({
      name: 'content',
      title: 'Recommendation Content',
      type: 'text',
      rows: 6,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date Received',
      type: 'date',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured Recommendation',
      type: 'boolean',
      description: 'Show this recommendation prominently',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Date, Newest',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'authorName',
      subtitle: 'authorTitle',
      media: 'authorImage',
    },
  },
})
