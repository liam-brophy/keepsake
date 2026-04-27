import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <a href="/commissions" className={styles.link}>Contact</a>
        </div>

        <p className={styles.credit}>Keepsake Studio</p>

        <div className={styles.right}>
          {/* Replace href with real Instagram URL when available */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label="Instagram"
          >
            Instagram ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
