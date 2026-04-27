'use client'

import { useCart } from '@/components/CartProvider/CartProvider'
import styles from './Cart.module.css'

export default function Cart() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    clearCart,
  } = useCart()

  async function handleCheckout() {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        lineItems: items.map((i) => ({
          productId: i.productId,
          title: i.title,
          price: i.price,
          quantity: i.quantity,
        })),
      }),
    })

    const { url, error } = await res.json()
    if (error) {
      console.error('[Cart] Checkout error:', error)
      return
    }
    // Redirect to Stripe Checkout
    window.location.href = url
  }

  if (!isOpen) return null

  return (
    <>
      {/* Click-outside overlay */}
      <div className={styles.overlay} onClick={closeCart} aria-hidden="true" />

      <div
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Cart</h2>
          <button onClick={closeCart} className={styles.close} aria-label="Close cart">
            &times;
          </button>
        </div>

        {items.length === 0 ? (
          <p className={styles.empty}>Your cart is empty.</p>
        ) : (
          <>
            <ul className={styles.items}>
              {items.map((item) => (
                <li key={item.productId} className={styles.item}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemTitle}>{item.title}</span>
                    <span className={styles.itemPrice}>${item.price.toFixed(2)}</span>
                  </div>
                  <div className={styles.itemControls}>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className={styles.quantity}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className={styles.removeBtn}
                      aria-label="Remove item"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.footer}>
              <p className={styles.subtotal}>Subtotal: ${subtotal.toFixed(2)}</p>
              <button onClick={handleCheckout} className={styles.checkoutBtn}>
                Checkout
              </button>
              <button onClick={clearCart} className={styles.clearBtn}>
                Clear cart
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}
