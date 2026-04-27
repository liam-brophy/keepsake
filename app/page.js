import { getSiteSettings, getFeaturedProducts } from '@/lib/sanity/queries'
import ProductCard from '@/components/ProductCard/ProductCard'
import RisoImage from '@/components/RisoImage/RisoImage'
import styles from './page.module.css'

export default async function HomePage() {
  const [settings, featuredProducts] = await Promise.all([
    getSiteSettings(),
    getFeaturedProducts(6),
  ])

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          {settings?.heroText || 'Keepsake'}
        </h1>
        <p className={styles.heroTagline}>
          {settings?.tagline || 'Risograph printing studio'}
        </p>
        <a href="/shop" className={styles.heroLink}>Shop publications</a>
      </section>

      {/* Featured products */}
      {featuredProducts?.length > 0 && (
        <section className={styles.featured}>
          <h2 className={styles.sectionTitle}>New in the shop</h2>
          <div className={styles.grid}>
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <a href="/shop" className={styles.viewAll}>View all →</a>
        </section>
      )}

      {/* Studio intro */}
      <section className={styles.intro}>
        <p>
          {settings?.introText || 'A small riso studio making printed things.'}
        </p>
        <a href="/projects">Projects →</a>
        <a href="/about">About the studio →</a>
      </section>
    </div>
  )
}
