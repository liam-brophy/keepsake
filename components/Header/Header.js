'use client'

import Link from 'next/link'
import { useCart } from '@/components/CartProvider/CartProvider'
import Cart from '@/components/Cart/Cart'
import styles from './Header.module.css'

export default function Header() {
  const { itemCount, openCart } = useCart()

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>Keepsake</Link>

          <nav>
            <ul className={styles.nav}>
              <li><Link href="/shop">Shop</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/commissions">Commissions</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </nav>

          <button
            className={styles.cartButton}
            onClick={openCart}
            aria-label={`Open cart, ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
          >
            Cart
            {itemCount > 0 && (
              <span className={styles.cartCount}>{itemCount}</span>
            )}
          </button>
        </div>
      </header>

      <Cart />
    </>
  )
}
