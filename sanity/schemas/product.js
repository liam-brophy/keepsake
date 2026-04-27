export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fieldsets: [
    { name: 'commerce', title: 'Pricing & availability' },
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The name of the zine or publication as it will appear in the shop.',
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
      name: 'images',
      title: 'Images',
      type: 'array',
      description: 'Upload one or more product images. The first image is used as the thumbnail.',
      of: [{ type: 'imageWithAlt' }],
    },
    {
      name: 'description',
      title: 'Description',
      type: 'array',
      description: 'Full product description — supports rich text.',
      of: [{ type: 'block' }],
    },
    {
      name: 'price',
      title: 'Price (USD)',
      type: 'number',
      fieldset: 'commerce',
      description: 'Price in US dollars, e.g. 14.00',
      validation: (Rule) => Rule.required().min(0),
    },
    {
      name: 'inStock',
      title: 'In stock',
      type: 'boolean',
      fieldset: 'commerce',
      description: 'Uncheck to mark this item as sold out.',
      initialValue: true,
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      fieldset: 'commerce',
      options: {
        list: [
          { title: 'Zine', value: 'zine' },
          { title: 'Art print', value: 'art-print' },
          { title: 'Poster', value: 'poster' },
          { title: 'Merch', value: 'merch' },
          { title: 'Other', value: 'other' },
        ],
      },
    },
  ],

  preview: {
    select: {
      title: 'title',
      media: 'images.0.asset',
      price: 'price',
      inStock: 'inStock',
    },
    prepare({ title, media, price, inStock }) {
      return {
        title,
        media,
        subtitle: [
          price != null ? `$${price}` : null,
          inStock ? null : '— Sold out',
        ]
          .filter(Boolean)
          .join(' '),
      }
    },
  },
}
