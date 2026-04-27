/**
 * Custom desk structure.
 * - siteSettings is surfaced as a singleton (no list, no "Create new" button).
 * - Other document types remain as standard lists.
 */
export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      // Singleton: Site settings
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Site settings')
        ),

      S.divider(),

      // Standard document lists
      S.documentTypeListItem('product').title('Products'),
      S.documentTypeListItem('portfolioPiece').title('Portfolio'),
    ])
