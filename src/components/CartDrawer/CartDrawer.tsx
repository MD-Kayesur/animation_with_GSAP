import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useCart } from '../../context/useCart'
import './CartDrawer.css'

export default function CartDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart()

  const [checkedOut, setCheckedOut] = useState(false)

  useEffect(() => {
    if (!isDrawerOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isDrawerOpen, closeDrawer])

  const handleCheckout = () => {
    setCheckedOut(true)
    clearCart()
    window.setTimeout(() => {
      setCheckedOut(false)
      closeDrawer()
    }, 1800)
  }

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="cart-drawer-backdrop"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            aria-label="Shopping cart"
            className="cart-drawer-panel"
          >
            <div className="cart-drawer-header">
              <div>
                <h2 className="cart-drawer-title">Your Cart ({totalCount})</h2>
                <p className="cart-drawer-subtitle">
                  Real-time basket synced with navbar
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart"
                className="cart-drawer-close"
              >
                ✕
              </button>
            </div>

            <div className="cart-drawer-body">
              {checkedOut ? (
                <div className="cart-empty-state">
                  <span className="cart-checkout-success">✓</span>
                  <p className="cart-empty-title">Order placed!</p>
                  <p className="cart-empty-desc">
                    Your items are on their way.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="cart-empty-state">
                  <span className="cart-empty-icon">🛒</span>
                  <p className="cart-empty-title">Your cart is empty</p>
                  <p className="cart-empty-desc">
                    Click &ldquo;Add to Cart&rdquo; on any product card to watch
                    it fly straight into your navbar basket.
                  </p>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    className="cart-item-row"
                  >
                    <div className="cart-item-thumb" style={{ overflow: 'hidden', padding: 0 }}>
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>

                    <div className="cart-item-info">
                      <p className="cart-item-name">{product.name}</p>
                      <p className="cart-item-meta">
                        ${product.price} • {product.category}
                      </p>

                      <div className="cart-qty-controls">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="cart-qty-btn"
                        >
                          -
                        </button>
                        <span className="cart-qty-val">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="cart-qty-btn"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-right">
                      <span className="cart-item-total">
                        ${product.price * quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="cart-item-remove"
                      >
                        Remove
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && !checkedOut && (
              <div className="cart-drawer-footer">
                <div className="cart-subtotal-row">
                  <span className="cart-subtotal-label">Subtotal</span>
                  <span className="cart-subtotal-value">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="cart-footer-actions">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="cart-clear-btn"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="cart-checkout-btn"
                  >
                    Checkout • ${subtotal.toLocaleString()}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
