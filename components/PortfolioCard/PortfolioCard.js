import Link from 'next/link'
import { urlFor } from '@/lib/sanity/client'
import RisoImage from '@/components/RisoImage/RisoImage'
import styles from './PortfolioCard.module.css'

export default function PortfolioCard({ piece }) {
  const image = piece.images?.[0]

  return (
    <Link href={`/projects/${piece.slug.current}`} className={styles.card}>
      <div className={styles.imageWrap}>
        {image ? (
          <RisoImage
            src={urlFor(image).width(600).height(600).url()}
            alt={image.alt || piece.title}
            width={600}
            height={600}
          />
        ) : (
          <div className={styles.placeholder} aria-hidden="true" />
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{piece.title}</h3>
        {piece.tags?.length > 0 && (
          <p className={styles.category}>{piece.tags[0]}</p>
        )}
      </div>
    </Link>
  )
}
