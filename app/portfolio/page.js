import { getAllPortfolioPieces } from '@/lib/sanity/queries'
import PortfolioCard from '@/components/PortfolioCard/PortfolioCard'
import styles from './page.module.css'

export const metadata = { title: 'Portfolio — Keepsake' }

export default async function PortfolioPage() {
  const pieces = await getAllPortfolioPieces()

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Portfolio</h1>
      {pieces?.length > 0 ? (
        <div className={styles.grid}>
          {pieces.map((piece) => (
            <PortfolioCard key={piece._id} piece={piece} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Work coming soon.</p>
      )}
    </div>
  )
}
