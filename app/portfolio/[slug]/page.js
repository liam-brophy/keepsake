import { getPortfolioPieceBySlug, getAllPortfolioPieces } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/client'
import { PortableText } from 'next-sanity'
import RisoImage from '@/components/RisoImage/RisoImage'
import styles from './page.module.css'
import { notFound } from 'next/navigation'

export const revalidate = 60

export async function generateStaticParams() {
  const pieces = await getAllPortfolioPieces()
  return (pieces || []).map((p) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }) {
  const piece = await getPortfolioPieceBySlug(params.slug)
  if (!piece) return {}
  return { title: `${piece.title} — Keepsake` }
}

export default async function PortfolioPiecePage({ params }) {
  const piece = await getPortfolioPieceBySlug(params.slug)
  if (!piece) notFound()

  return (
    <div className={styles.page}>
      <div className={styles.images}>
        {piece.images?.map((img, i) => (
          <div key={i} className={styles.imageWrap}>
            <RisoImage
              src={urlFor(img).width(1200).url()}
              alt={img.alt || piece.title}
              width={1200}
              height={1200}
            />
          </div>
        ))}
      </div>

      <div className={styles.details}>
        <h1 className={styles.title}>{piece.title}</h1>
        {piece.tags?.length > 0 && (
          <ul className={styles.tags}>
            {piece.tags.map((tag) => (
              <li key={tag} className={styles.tag}>{tag}</li>
            ))}
          </ul>
        )}
        {piece.date && (
          <p className={styles.date}>
            {new Date(piece.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
            })}
          </p>
        )}
        {piece.description && (
          <div className={styles.description}>
            <PortableText value={piece.description} />
          </div>
        )}
      </div>

      <a href="/portfolio" className={styles.back}>← Back to portfolio</a>
    </div>
  )
}
