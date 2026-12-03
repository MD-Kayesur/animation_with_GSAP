import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { animate, arc, motion } from 'motion/react'
import type { Product } from '../data/products'
import { CartContext, type CartContextValue, type CartItem } from './useCart'
import './CartContext.css'

interface FlyingToken {
  id: string
  image: string
  name: string
  fromLeft: number
  fromTop: number
  width: number
  height: number
  dx: number
  dy: number
  targetScale: number
  direction: 'cw' | 'ccw'
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [flyingTokens, setFlyingTokens] = useState<FlyingToken[]>([])

  const basketRef = useRef<HTMLButtonElement | null>(null)
  const ringRef = useRef<HTMLSpanElement | null>(null)

  const openDrawer = useCallback(() => setIsDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), [])

  const addItemImmediate = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }, [])

  const playBasketImpact = useCallback((dx: number) => {
    const basket = basketRef.current
    const ring = ringRef.current

    if (basket) {
      const impactX = Math.max(-8, Math.min(8, dx * 0.015))
      animate(
        basket,
        { x: [impactX, 0], y: [-6, 0], scale: [1.16, 1], rotate: [6, 0] },
        { type: 'spring', stiffness: 520, damping: 14 },
      )
    }

    if (ring) {
      animate(
        ring,
        { scale: [1, 2.2], opacity: [0.85, 0] },
        { duration: 0.5, ease: 'easeOut' },
      )
    }
  }, [])

  const triggerAddToCart = useCallback(
    (product: Product, sourceEl: HTMLElement | null) => {
      const basketEl = basketRef.current
      if (!sourceEl || !basketEl) {
        addItemImmediate(product)
        playBasketImpact(0)
        return
      }

      const from = sourceEl.getBoundingClientRect()
      const to = basketEl.getBoundingClientRect()

      const dx = to.left + to.width / 2 - (from.left + from.width / 2)
      const dy = to.top + to.height / 2 - (from.top + from.height / 2)
      const targetScale = Math.max(
        0.22,
        Math.min(0.42, to.width / Math.max(from.width, 1)),
      )

      const tokenId = `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

      setFlyingTokens((prev) => [
        ...prev,
        {
          id: tokenId,
          image: product.image,
          name: product.name,
          fromLeft: from.left,
          fromTop: from.top,
          width: from.width,
          height: from.height,
          dx,
          dy,
          targetScale,
          direction: dx >= 0 ? 'cw' : 'ccw',
        },
      ])

      window.setTimeout(() => {
        addItemImmediate(product)
        playBasketImpact(dx)
      }, 450)

      window.setTimeout(() => {
        setFlyingTokens((prev) => prev.filter((t) => t.id !== tokenId))
      }, 540)
    },
    [addItemImmediate, playBasketImpact],
  )

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const getQuantityInCart = useCallback(
    (productId: string) => {
      return items.find((item) => item.product.id === productId)?.quantity ?? 0
    },
    [items],
  )

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items],
  )

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      subtotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      basketRef,
      ringRef,
      triggerAddToCart,
      updateQuantity,
      removeItem,
      clearCart,
      getQuantityInCart,
    }),
    [
      items,
      totalCount,
      subtotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      triggerAddToCart,
      updateQuantity,
      removeItem,
      clearCart,
      getQuantityInCart,
    ],
  )

  return (
    <CartContext.Provider value={value}>
      {children}

      <div aria-hidden="true" className="cart-fly-portal">
        {flyingTokens.map((token) => (
          <FlyingClone key={token.id} token={token} />
        ))}
      </div>
    </CartContext.Provider>
  )
}

function FlyingClone({ token }: { token: FlyingToken }) {
  return (
    <motion.div
      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
      animate={{
        x: token.dx,
        y: token.dy,
        scale: token.targetScale,
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: 0.48,
        path: arc({
          strength: 0.48,
          peak: 0.16,
          rotate: 0.9,
          direction: token.direction,
        }),
        ease: [0.74, 0.18, 0.93, 0.69],
        opacity: { times: [0, 0.9, 1], duration: 0.48 },
      }}
      style={{
        position: 'fixed',
        left: token.fromLeft,
        top: token.fromTop,
        width: token.width,
        height: token.height,
      }}
      className="cart-fly-clone"
    >
      <img src={token.image} alt={token.name} className="cart-fly-img" />
    </motion.div>
  )
}
