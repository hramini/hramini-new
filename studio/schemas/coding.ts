import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'coding',
  title: 'Coding Profiles',
  type: 'document',
  fields: [
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      validation: (Rule) => Rule.required(),
      options: {
        list: [
          { title: 'GitHub', value: 'github' },
          { title: 'GitLab', value: 'gitlab' },
          { title: 'Bitbucket', value: 'bitbucket' },
          { title: 'LeetCode', value: 'leetcode' },
          { title: 'HackerRank', value: 'hackerrank' },
          { title: 'CodePen', value: 'codepen' },
          { title: 'CodeSandbox', value: 'codesandbox' },
          { title: 'Stack Overflow', value: 'stackoverflow' },
          { title: 'NPM', value: 'npm' },
          { title: 'Other', value: 'other' },
        ],
      },
    }),
    defineField({
      name: 'customPlatformName',
      title: 'Custom Platform Name',
      type: 'string',
      description: 'If platform is "Other", enter the name here',
      hidden: ({ parent }) => parent?.platform !== 'other',
    }),
    defineField({
      name: 'username',
      title: 'Username',
      type: 'string',
    }),
    defineField({
      name: 'profileUrl',
      title: 'Profile URL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'e.g., Repositories, Contributions, Reputation',
            }),
            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured Profile',
      type: 'boolean',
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
  ],
  preview: {
    select: {
      title: 'platform',
      customTitle: 'customPlatformName',
      subtitle: 'username',
      media: 'icon',
    },
    prepare({ title, customTitle, subtitle, media }) {
      return {
        title: title === 'other' ? customTitle || 'Other' : title,
        subtitle: subtitle,
        media,
      }
    },
  },
})
