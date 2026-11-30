'use client'

import React, { useState } from 'react'
import { ShoppingBag, Check } from 'lucide-react'
import { useCart, CartProduct } from '@/lib/cart-context'

export function AddToCartButton({
  product,
  className = '',
}: {
  product: CartProduct
  className?: string
}) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-[3px] bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-sm hover:bg-primary-hover transition-all duration-200 ${
        added ? 'bg-emerald-600 hover:bg-emerald-700' : ''
      } ${className}`}
    >
      {added ? (
        <>
          <Check className="size-4" /> ¡Agregado!
        </>
      ) : (
        <>
          <ShoppingBag className="size-4" /> Añadir al carrito
        </>
      )}
    </button>
  )
}
