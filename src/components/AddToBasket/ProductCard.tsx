import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import type { Product } from '../../data/products'
import { useCart } from '../../context/useCart'

export default function ProductCard({ product }: { product: Product }) {
  const previewRef = useRef<HTMLDivElement | null>(null)
  const { triggerAddToCart, getQuantityInCart } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  const qtyInCart = getQuantityInCart(product.id)
  const remainingStock = Math.max(0, product.stock - qtyInCart)
  const outOfStock = remainingStock === 0

  const handleAdd = () => {
    if (outOfStock) return
    triggerAddToCart(product, previewRef.current)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 650)
  }

  return (
    <article className="store-product-card">
      <div>
        <div ref={previewRef} className="store-product-stage">
          <img
            src={product.image}
            alt={product.name}
            className="store-product-img"
          />

          {product.badge && (
            <span className="store-badge">{product.badge}</span>
          )}
          <span className="store-rating">★ {product.rating}</span>

          {qtyInCart > 0 && (
            <span className="store-in-cart-pill">{qtyInCart} in cart</span>
          )}
        </div>

        <div className="store-product-info">
          <div className="store-product-head">
            <div className="store-product-titles">
              <p className="store-product-cat">{product.category}</p>
              <h3 className="store-product-name">{product.name}</h3>
            </div>
            <span className="store-product-price">${product.price}</span>
          </div>

          <p className="store-product-desc">{product.description}</p>
        </div>
      </div>

      <div className="store-product-footer">
        <span className={`store-stock ${outOfStock ? 'is-out' : ''}`}>
          {outOfStock ? 'Out of stock' : `${remainingStock} left`}
        </span>

        <motion.button
          type="button"
          disabled={outOfStock}
          onClick={handleAdd}
          whileHover={outOfStock ? undefined : { scale: 1.03 }}
          whileTap={outOfStock ? undefined : { scale: 0.96 }}
          className={`store-add-btn ${outOfStock ? 'is-disabled' : ''} ${justAdded ? 'is-added' : ''}`}
        >
          {outOfStock ? 'Sold Out' : justAdded ? 'Added ✓' : 'Add to Cart'}
        </motion.button>
      </div>
    </article>
  )
}
