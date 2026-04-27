export default {
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  // Prevent accidentally creating multiple settings documents
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'siteTitle',
      title: 'Site title',
      type: 'string',
      description: 'Appears in the browser tab and as the default SEO title.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      description: 'Short descriptor shown under the logo or in the hero.',
    },
    {
      name: 'heroText',
      title: 'Hero text',
      type: 'string',
      description: 'Large headline shown on the homepage hero.',
    },
    {
      name: 'introText',
      title: 'Intro text',
      type: 'text',
      rows: 3,
      description: 'Short studio description shown on the homepage.',
    },
    {
      name: 'contactEmail',
      title: 'Contact email',
      type: 'string',
      description: 'Public email address shown on the about page.',
    },
    {
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'e.g. Instagram, Tumblr',
            },
            {
              name: 'url',
              title: 'URL',
              type: 'url',
            },
          ],
          preview: {
            select: { title: 'label', subtitle: 'url' },
          },
        },
      ],
    },
  ],

  preview: {
    select: { title: 'siteTitle' },
  },
}
