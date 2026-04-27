import CommissionForm from '@/components/CommissionForm/CommissionForm'
import styles from './page.module.css'

export const metadata = { title: 'Commissions — Keepsake' }

export default function CommissionsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1 className={styles.title}>Commissions</h1>
        <div className={styles.body}>
          <p>
            We take on a limited number of commission projects each season —
            zines, posters, art prints, merch, and short-run publications.
          </p>
          <p>
            Risograph printing is best suited to 1–4 color work on uncoated
            paper stocks. Fill out the form below and we'll be in touch to
            discuss your project.
          </p>
        </div>
      </div>

      <CommissionForm />
    </div>
  )
}
