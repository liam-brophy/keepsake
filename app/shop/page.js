import { getAllProducts } from '@/lib/sanity/queries'
import ProductCard from '@/components/ProductCard/ProductCard'
import styles from './page.module.css'

export const metadata = {
  title: 'Shop — Keepsake',
}

export default async function ShopPage() {
  const products = await getAllProducts()

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Shop</h1>
      {products?.length > 0 ? (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Nothing in the shop yet — check back soon.</p>
      )}
    </div>
  )
}
