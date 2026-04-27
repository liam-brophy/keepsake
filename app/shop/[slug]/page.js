import { getProductBySlug, getAllProducts } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/client'
import { PortableText } from 'next-sanity'
import RisoImage from '@/components/RisoImage/RisoImage'
import AddToCartButton from '@/components/AddToCartButton/AddToCartButton'
import styles from './page.module.css'
import { notFound } from 'next/navigation'

// Revalidate pages every 60 seconds (ISR)
export const revalidate = 60

export async function generateStaticParams() {
  const products = await getAllProducts()
  return (products || []).map((p) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }) {
  const product = await getProductBySlug(params.slug)
  if (!product) return {}
  return { title: `${product.title} — Keepsake` }
}

export default async function ProductPage({ params }) {
  const product = await getProductBySlug(params.slug)
  if (!product) notFound()

  return (
    <div className={styles.page}>
      <div className={styles.images}>
        {product.images?.map((img, i) => (
          <div key={i} className={styles.imageWrap}>
            <RisoImage
              src={urlFor(img).width(900).url()}
              alt={img.alt || product.title}
              width={900}
              height={900}
            />
          </div>
        ))}
      </div>

      <div className={styles.details}>
        <h1 className={styles.title}>{product.title}</h1>
        <p className={styles.price}>
          {product.inStock
            ? `$${product.price?.toFixed(2)}`
            : 'Sold out'}
        </p>
        {product.description && (
          <div className={styles.description}>
            <PortableText value={product.description} />
          </div>
        )}
        {product.inStock && (
          <AddToCartButton product={product} />
        )}
      </div>
    </div>
  )
}
