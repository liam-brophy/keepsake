import Link from 'next/link'
import { urlFor } from '@/lib/sanity/client'
import RisoImage from '@/components/RisoImage/RisoImage'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const image = product.images?.[0]

  return (
    <Link href={`/shop/${product.slug.current}`} className={styles.card}>
      <div className={styles.imageWrap}>
        {image ? (
          <RisoImage
            src={urlFor(image).width(600).height(600).url()}
            alt={image.alt || product.title}
            width={600}
            height={600}
          />
        ) : (
          <div className={styles.placeholder} aria-hidden="true" />
        )}
        {!product.inStock && (
          <span className={styles.soldOut}>Sold out</span>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.price}>
          {product.inStock ? `$${product.price?.toFixed(2)}` : '—'}
        </p>
      </div>
    </Link>
  )
}
