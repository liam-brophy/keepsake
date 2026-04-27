import styles from './page.module.css'

export const metadata = { title: 'Checkout cancelled — Keepsake' }

export default function CancelPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Checkout cancelled</h1>
      <p className={styles.message}>
        No problem — your cart is still here whenever you're ready.
      </p>
      <a href="/shop" className={styles.link}>Back to the shop</a>
    </div>
  )
}
