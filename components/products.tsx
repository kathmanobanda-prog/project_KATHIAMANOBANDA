'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ShoppingBag,
  Sparkles,
  Flower2,
  Heart,
  Gift,
  Check,
  ArrowRight,
  Eye,
} from 'lucide-react'
import { PRODUCTS, CATEGORIES, ProductCategory, formatPrice, Product } from '@/lib/catalog'
import { useCart } from '@/lib/cart-context'
import { WHATSAPP_URL } from '@/lib/site'

export function Products() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all')
  const [addedId, setAddedId] = useState<string | null>(null)
  const { addItem } = useCart()

  const filteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory)

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      category: product.categoryLabel,
      price: product.price,
      image: product.image,
      description: product.short,
    })

    setAddedId(product.id)
    setTimeout(() => {
      setAddedId(null)
    }, 1500)
  }

  const categoryIcons: Record<ProductCategory, React.ComponentType<{ className?: string }>> = {
    ramos: Flower2,
    peluches: Heart,
    fresas: Sparkles,
    detalles: Gift,
  }

  return (
    <section id="tienda" className="bg-[#fefcfb] py-20 md:py-24">
      <div className="mx-auto max-w-[1260px] px-5 md:px-[70px]">
        {/* Cabecera de la tienda */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-blush px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="size-3.5 text-gold" />
            Catálogo Exclusivo
          </span>
          <h2 className="mt-4 font-serif text-[38px] font-medium leading-tight text-primary sm:text-[46px]">
            Nuestros Detalles & Regalos
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Explora cada una de nuestras categorías: ramos de flores frescas, peluches tiernos, deliciosas fresas con chocolate y detalles personalizados para cada ocasión.
          </p>
        </div>

        {/* Pestañas de categoría (Ramos, Peluches, Fresas, Detalles) */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-all duration-200 ${
              selectedCategory === 'all'
                ? 'bg-primary text-white shadow-md shadow-primary/20 scale-105'
                : 'bg-white text-muted-foreground border border-border hover:border-primary/50 hover:text-primary'
            }`}
          >
            Todos los detalles ({PRODUCTS.length})
          </button>

          {CATEGORIES.map((cat) => {
            const Icon = categoryIcons[cat.id]
            const count = PRODUCTS.filter((p) => p.category === cat.id).length
            const isSelected = selectedCategory === cat.id

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-all duration-200 ${
                  isSelected
                    ? 'bg-primary text-white shadow-md shadow-primary/20 scale-105'
                    : 'bg-white text-muted-foreground border border-border hover:border-primary/50 hover:text-primary'
                }`}
              >
                <Icon className={`size-3.5 ${isSelected ? 'text-rose-200' : 'text-gold'}`} />
                {cat.label} ({count})
              </button>
            )
          })}
        </div>

        {/* Descripción de la categoría activa */}
        {selectedCategory !== 'all' && (
          <div className="mt-6 text-center animate-in fade-in duration-200">
            <p className="text-xs text-muted-foreground italic max-w-md mx-auto">
              {CATEGORIES.find((c) => c.id === selectedCategory)?.description}
            </p>
          </div>
        )}

        {/* Cuadrícula de productos con botón "Añadir al carrito" */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => {
            const isAdded = addedId === product.id

            return (
              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-gold/40"
              >
                {/* Imagen del producto */}
                <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-blush">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 1280px) 280px, (min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary shadow-xs backdrop-blur-md">
                      {product.tag}
                    </span>
                  </div>
                </div>

                {/* Contenido de la tarjeta */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-gold font-medium">
                      {product.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-1 font-serif text-xl font-medium leading-snug text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                    {product.short}
                  </p>

                  <div className="mt-auto pt-4 border-t border-border/60">
                    <div className="flex items-baseline justify-between mb-3">
                      <span className="text-[11px] text-muted-foreground">Precio:</span>
                      <span className="font-serif text-2xl font-bold text-primary">
                        {formatPrice(product.price)}
                      </span>
                    </div>

                    {/* Botón Añadir al carrito */}
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm ${
                        isAdded
                          ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                          : 'bg-primary text-white hover:bg-primary-hover hover:shadow-md hover:shadow-primary/20'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="size-4" /> ¡Agregado!
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="size-4" /> Añadir al carrito
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Sección de consultas personalizadas */}
        <div className="mt-16 rounded-xl border border-dashed border-primary/30 bg-blush/60 p-8 text-center sm:flex sm:items-center sm:justify-between sm:text-left">
          <div>
            <h4 className="font-serif text-2xl text-primary font-medium">
              ¿Deseas personalizar tu arreglo o combinar categorías?
            </h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Podemos agregar peluches a tus ramos, fotos a tus fresas con chocolate o crear algo 100% exclusivo para ti.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 sm:mt-0 inline-flex shrink-0 items-center justify-center gap-2 rounded-[3px] bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md hover:bg-primary-hover transition-all"
          >
            Personalizar por WhatsApp <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
