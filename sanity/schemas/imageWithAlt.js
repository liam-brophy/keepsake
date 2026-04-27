export default {
  name: 'imageWithAlt',
  title: 'Image',
  type: 'object',
  fields: [
    {
      name: 'asset',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the image for screen readers and search engines.',
      validation: (Rule) =>
        Rule.warning('Alt text helps with accessibility and SEO.'),
    },
  ],
  preview: {
    select: { media: 'asset', title: 'alt' },
  },
}
