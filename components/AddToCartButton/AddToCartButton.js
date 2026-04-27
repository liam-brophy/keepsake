'use client'

import { useCart } from '@/components/CartProvider/CartProvider'
import styles from './AddToCartButton.module.css'

export default function AddToCartButton({ product }) {
  const { addItem, openCart } = useCart()

  function handleClick() {
    addItem({
      productId: product._id,
      title: product.title,
      price: product.price,
      quantity: 1,
    })
    openCart()
  }

  return (
    <button className={styles.button} onClick={handleClick}>
      Add to cart
    </button>
  )
}
