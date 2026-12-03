import { createContext, useContext, type RefObject } from 'react'
import type { Product } from '../data/products'

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartContextValue {
  items: CartItem[]
  totalCount: number
  subtotal: number
  isDrawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  basketRef: RefObject<HTMLButtonElement | null>
  ringRef: RefObject<HTMLSpanElement | null>
  triggerAddToCart: (product: Product, sourceEl: HTMLElement | null) => void
  updateQuantity: (productId: string, delta: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  getQuantityInCart: (productId: string) => number
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return ctx
}
