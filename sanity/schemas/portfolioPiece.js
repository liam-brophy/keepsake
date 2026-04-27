export default {
  name: 'portfolioPiece',
  title: 'Portfolio piece',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Name of the project or work.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL-friendly identifier. Click "Generate" to create from the title.',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'date',
      title: 'Date',
      type: 'date',
      description: 'Approximate date this work was completed.',
      options: { dateFormat: 'MMMM YYYY' },
    },
    {
      name: 'images',
      title: 'Images',
      type: 'array',
      description: 'Upload one or more images of the work. First image is used as the thumbnail.',
      of: [{ type: 'imageWithAlt' }],
    },
    {
      name: 'description',
      title: 'Description',
      type: 'array',
      description: 'Project notes, process description, or credits. Supports rich text.',
      of: [{ type: 'block' }],
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      description: 'e.g. "zine", "poster", "2-color", "client work"',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    },
  ],

  preview: {
    select: {
      title: 'title',
      media: 'images.0.asset',
      date: 'date',
    },
    prepare({ title, media, date }) {
      return {
        title,
        media,
        subtitle: date ? new Date(date).getFullYear().toString() : undefined,
      }
    },
  },
}
