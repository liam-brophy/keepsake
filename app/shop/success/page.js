import styles from './page.module.css'

export const metadata = { title: 'Order confirmed — Keepsake' }

export default function SuccessPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Order confirmed</h1>
      <p className={styles.message}>
        Thank you — your order is on its way. You'll receive a confirmation email shortly.
      </p>
      <a href="/shop" className={styles.link}>Back to the shop</a>
    </div>
  )
}
