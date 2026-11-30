'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Send,
  User,
  Phone as PhoneIcon,
  MapPin,
  Heart,
  ChevronLeft,
  CheckCircle2,
} from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/catalog'
import { PHONE } from '@/lib/site'

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart, totalPrice, totalItems } =
    useCart()

  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [customerNote, setCustomerNote] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!isOpen) return null

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!customerName.trim()) {
      newErrors.name = 'Por favor ingresa tu nombre y apellido'
    }
    if (!customerPhone.trim()) {
      newErrors.phone = 'Por favor ingresa tu número de contacto'
    }
    if (!customerAddress.trim()) {
      newErrors.address = 'Por favor ingresa la dirección de entrega'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})

    // Construcción del mensaje para WhatsApp
    const lines: string[] = [
      '🌸 *¡HOLA SWEET LOVE! DESEO REALIZAR UN PEDIDO* 🌸',
      '',
      '📋 *RESUMEN DE MI COMPRA:*',
    ]

    items.forEach((item) => {
      const sub = formatPrice(item.product.price * item.quantity)
      lines.push(`• *${item.quantity}x* ${item.product.name} - ${formatPrice(item.product.price)} c/u (Subtotal: ${sub})`)
    })

    lines.push('')
    lines.push(`💰 *TOTAL A PAGAR:* ${formatPrice(totalPrice)}`)
    lines.push('')
    lines.push('📍 *DATOS DE ENTREGA:*')
    lines.push(`• *Cliente:* ${customerName.trim()}`)
    lines.push(`• *Teléfono:* ${customerPhone.trim()}`)
    lines.push(`• *Dirección:* ${customerAddress.trim()}`)
    if (deliveryDate.trim()) {
      lines.push(`• *Fecha/Horario deseado:* ${deliveryDate.trim()}`)
    }
    if (customerNote.trim()) {
      lines.push(`• *Dedicatoria para tarjeta:* "${customerNote.trim()}"`)
    }
    lines.push('')
    lines.push('✨ _Enviado desde el sitio web de Sweet Love_ 💕')

    const message = lines.join('\n')
    const whatsappUrl = `https://wa.me/593968184863?text=${encodeURIComponent(message)}`

    // Abrir WhatsApp
    window.open(whatsappUrl, '_blank')
    setStep('success')
  }

  const handleResetAndClose = () => {
    clearCart()
    setStep('cart')
    setIsOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop con desenfoque suave */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-border transition-transform animate-in slide-in-from-right duration-300">
          {/* Header del carrito */}
          <div className="flex items-center justify-between border-b border-border bg-blush/60 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShoppingBag className="size-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-medium text-primary">
                  {step === 'checkout' ? 'Datos de Entrega' : step === 'success' ? '¡Pedido Listo!' : 'Tu Carrito'}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {items.length === 0
                    ? 'Carrito vacío'
                    : `${totalItems} ${totalItems === 1 ? 'producto seleccionado' : 'productos seleccionados'}`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 text-muted-foreground hover:bg-white hover:text-primary transition-colors"
              aria-label="Cerrar carrito"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Cuerpo según el paso */}
          <div className="flex-1 overflow-y-auto p-6">
            {step === 'cart' && (
              <>
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="relative mb-4 flex size-20 items-center justify-center rounded-full bg-blush text-primary">
                      <ShoppingBag className="size-10 stroke-[1.5]" />
                      <Heart className="absolute -bottom-1 -right-1 size-6 fill-rose-400 text-rose-500 animate-pulse" />
                    </div>
                    <h3 className="font-serif text-2xl text-primary">Tu carrito está vacío</h3>
                    <p className="mt-2 max-w-[260px] text-sm text-muted-foreground">
                      Aún no has agregado detalles. Elige flores, peluches o fresas para sorprender a quien más quieres.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="mt-6 inline-flex items-center justify-center rounded-[3px] bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-primary-hover transition-colors"
                    >
                      Explorar colección
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => {
                      const subtotal = item.product.price * item.quantity
                      return (
                        <div
                          key={item.product.id}
                          className="flex gap-4 rounded-lg border border-border/80 bg-[#fffdfb] p-3.5 shadow-sm transition-all hover:border-border"
                        >
                          <div className="relative size-20 shrink-0 overflow-hidden rounded-md border border-border/60 bg-blush">
                            <Image
                              src={item.product.image}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                            />
                          </div>

                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                  {item.product.category}
                                </span>
                                <h4 className="font-serif text-base font-medium leading-snug text-foreground line-clamp-1">
                                  {item.product.name}
                                </h4>
                                <p className="text-xs font-semibold text-primary mt-0.5">
                                  {formatPrice(item.product.price)} c/u
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeItem(item.product.id)}
                                className="text-muted-foreground hover:text-rose-600 transition-colors p-1"
                                title="Eliminar producto"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between pt-1 border-t border-border/50">
                              <div className="inline-flex items-center rounded-md border border-border bg-white shadow-xs">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                  className="p-1.5 text-muted-foreground hover:bg-blush hover:text-primary transition-colors rounded-l-md"
                                  aria-label="Disminuir cantidad"
                                >
                                  <Minus className="size-3.5" />
                                </button>
                                <span className="w-8 text-center text-xs font-medium text-foreground">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  className="p-1.5 text-muted-foreground hover:bg-blush hover:text-primary transition-colors rounded-r-md"
                                  aria-label="Aumentar cantidad"
                                >
                                  <Plus className="size-3.5" />
                                </button>
                              </div>

                              <div className="text-right">
                                <span className="text-[11px] text-muted-foreground mr-1">Subtotal:</span>
                                <span className="font-serif text-base font-medium text-primary">
                                  {formatPrice(subtotal)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </>
            )}

            {step === 'checkout' && (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4 animate-in fade-in duration-200">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  <ChevronLeft className="size-3.5" /> Volver a revisar carrito
                </button>

                <div className="rounded-lg bg-blush/60 p-3.5 text-xs text-muted-foreground border border-border/60">
                  <p className="font-medium text-primary">🌸 Datos para la entrega</p>
                  <p className="mt-0.5">
                    Completa estos datos para generar tu pedido directo por WhatsApp. ¡Te responderemos de inmediato!
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Nombre del cliente <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Camila Morales"
                      className="w-full rounded-[4px] border border-border bg-white pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Número de teléfono / WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Ej. 0991234567"
                      className="w-full rounded-[4px] border border-border bg-white pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Dirección de entrega <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <textarea
                      required
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Calle principal, secundaria, número de casa o edificio y sector"
                      className="w-full rounded-[4px] border border-border bg-white pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  {errors.address && <p className="mt-1 text-xs text-rose-600">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Fecha y horario preferido de entrega <span className="text-muted-foreground text-[10px]">(Opcional)</span>
                  </label>
                  <input
                    type="text"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    placeholder="Ej. Hoy en la tarde / Mañana a las 10:00 AM"
                    className="w-full rounded-[4px] border border-border bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Mensaje para la tarjeta de regalo <span className="text-muted-foreground text-[10px]">(Opcional)</span>
                  </label>
                  <div className="relative">
                    <Heart className="absolute left-3 top-3 size-4 text-muted-foreground" />
                    <textarea
                      rows={2}
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="Escribe la dedicatoria que irá impresa con mucho amor en la tarjeta..."
                      className="w-full rounded-[4px] border border-border bg-white pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 hover:bg-[#20ba59] transition-all hover:-translate-y-0.5"
                  >
                    <Send className="size-4" /> Enviar Pedido por WhatsApp
                  </button>
                  <p className="mt-2 text-center text-[11px] text-muted-foreground">
                    Al hacer clic se abrirá WhatsApp con el detalle listo para coordinar con Kathia.
                  </p>
                </div>
              </form>
            )}

            {step === 'success' && (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-in zoom-in-95 duration-200">
                <div className="flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
                  <CheckCircle2 className="size-9" />
                </div>
                <h3 className="font-serif text-2xl text-primary">¡Pedido Generado!</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-xs">
                  Tu pedido ha sido enviado a nuestro WhatsApp. En unos instantes Kathia confirmará los detalles de tu entrega.
                </p>

                <div className="mt-8 flex flex-col gap-3 w-full">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="w-full rounded-[4px] bg-primary py-3 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
                  >
                    Cerrar y vaciar carrito
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="w-full rounded-[4px] border border-border py-2.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Mantener productos en el carrito
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer del carrito con Totales */}
          {items.length > 0 && step === 'cart' && (
            <div className="border-t border-border bg-[#faf6f3] p-6 shadow-inner">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal productos:</span>
                  <span className="font-medium text-foreground">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Envío a domicilio:</span>
                  <span className="text-emerald-700 font-medium">Coordinado por WhatsApp</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-border/80">
                  <span className="font-serif text-lg font-medium text-foreground">Total estimado:</span>
                  <span className="font-serif text-2xl font-bold text-primary">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-primary px-6 py-3.5 text-sm font-medium text-white shadow-md hover:bg-primary-hover transition-all hover:-translate-y-0.5"
                >
                  Continuar con el pedido <ArrowRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full py-1.5 text-center text-xs text-muted-foreground hover:text-rose-600 transition-colors"
                >
                  Vaciar carrito
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
