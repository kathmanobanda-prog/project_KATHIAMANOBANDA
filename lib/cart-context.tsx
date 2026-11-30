'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type CartProduct = {
  id: string
  name: string
  category: string
  price: number
  image: string
  description?: string
}

export type CartItem = {
  product: CartProduct
  quantity: number
}

type CartContextType = {
  items: CartItem[]
  addItem: (product: CartProduct, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  totalItems: number
  totalPrice: number
  lastAdded: CartProduct | null
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const STORAGE_KEY = 'sweet_love_cart_v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [lastAdded, setLastAdded] = useState<CartProduct | null>(null)

  // Cargar carrito desde localStorage al iniciar
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          setItems(parsed)
        }
      }
    } catch {
      // Ignorar errores de parsing
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Guardar en localStorage ante cualquier cambio (solo tras cargar)
  useEffect(() => {
    if (!isLoaded) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Manejar posibles excepciones de quota
    }
  }, [items, isLoaded])

  const addItem = (product: CartProduct, quantity: number = 1) => {
    setItems((currentItems) => {
      const existingIndex = currentItems.findIndex((item) => item.product.id === product.id)
      if (existingIndex > -1) {
        const updated = [...currentItems]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        }
        return updated
      } else {
        return [...currentItems, { product, quantity }]
      }
    })

    setLastAdded(product)
    setIsOpen(true) // Abrir el carrito automáticamente con feedback premium
  }

  const removeItem = (productId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.product.id !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {}
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isOpen,
        setIsOpen,
        totalItems,
        totalPrice,
        lastAdded,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider')
  }
  return context
}
