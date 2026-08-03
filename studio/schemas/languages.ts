import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'language',
  title: 'Languages',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Language Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'nativeName',
      title: 'Native Name',
      type: 'string',
      description: 'Language name in its native script',
    }),
    defineField({
      name: 'proficiency',
      title: 'Proficiency Level',
      type: 'string',
      options: {
        list: [
          { title: 'Native', value: 'native' },
          { title: 'Fluent', value: 'fluent' },
          { title: 'Advanced', value: 'advanced' },
          { title: 'Intermediate', value: 'intermediate' },
          { title: 'Basic', value: 'basic' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'proficiencyPercentage',
      title: 'Proficiency Percentage',
      type: 'number',
      description: 'Visual proficiency level from 0 to 100',
      validation: (Rule) => Rule.min(0).max(100),
    }),
    defineField({
      name: 'flag',
      title: 'Flag/Icon',
      type: 'image',
      options: {
        hotspot: true,
      },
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
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'proficiency',
      media: 'flag',
    },
  },
})
