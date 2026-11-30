'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { NAV_LINKS, WHATSAPP_URL, btnPrimary, SOCIAL_LINKS } from '@/lib/site'
import { useCart } from '@/lib/cart-context'
import { cn } from '@/lib/utils'
import { SocialLinks } from '@/components/social-links'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/social-icons'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { totalItems, setIsOpen } = useCart()

  return (
    <header className="sticky top-0 z-40 bg-blush/95 backdrop-blur border-b border-border/40">
      <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-4 px-5 py-3 md:px-14 md:py-3.5">
        <a href="/#inicio" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt=""
            width={78}
            height={78}
            className="size-12 object-cover md:size-[68px]"
            priority
          />
          <span className="font-serif text-2xl italic text-gold md:text-[32px]">Sweet Love</span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex xl:gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-foreground transition-colors hover:text-primary font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Iconos de Redes Sociales en el Encabezado (Desktop y Tablet) */}
          <div className="hidden sm:flex items-center gap-1.5 border-r border-border/70 pr-3 mr-0.5">
            <SocialLinks variant="header" />
          </div>

          {/* Botón Carrito de Compras en la parte superior derecha */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative flex size-11 items-center justify-center rounded-full border border-border bg-white text-primary shadow-xs hover:border-gold/50 hover:bg-blush transition-all"
            aria-label={`Ver carrito con ${totalItems} productos`}
            title="Ver carrito de compras"
          >
            <ShoppingCart className="size-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-sm animate-in zoom-in-50 duration-200">
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(btnPrimary, 'hidden px-8 py-2.5 text-xs uppercase tracking-wider lg:inline-flex')}
          >
            WhatsApp
          </a>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[3px] text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Móvil"
          className="border-t border-border bg-blush px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-3.5 text-base text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                setIsOpen(true)
              }}
              className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-primary bg-white py-3 text-sm font-medium text-primary shadow-sm"
            >
              <ShoppingCart className="size-4" /> Ver Carrito ({totalItems})
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(btnPrimary, 'w-full')}
            >
              Pedido por WhatsApp
            </a>
          </div>

          {/* Sección de redes sociales en menú móvil */}
          <div className="mt-6 border-t border-border/80 pt-5">
            <p className="text-center text-xs font-semibold uppercase tracking-wider text-primary">
              Síguenos en nuestras redes sociales
            </p>
            <div className="mt-3.5 grid grid-cols-3 gap-2">
              {SOCIAL_LINKS.map((item) => {
                const isInstagram = item.name.toLowerCase() === 'instagram'
                const isFacebook = item.name.toLowerCase() === 'facebook'
                const isTikTok = item.name.toLowerCase() === 'tiktok'

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'group flex flex-col items-center justify-center gap-1.5 rounded-xl border p-2.5 text-xs font-medium transition-all duration-300',
                      'border-border/80 bg-white text-foreground shadow-2xs active:scale-95',
                      isInstagram && 'hover:border-transparent hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white',
                      isFacebook && 'hover:border-transparent hover:bg-[#1877F2] hover:text-white',
                      isTikTok && 'hover:border-transparent hover:bg-black hover:text-white'
                    )}
                  >
                    <span className="flex size-7 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      {isFacebook && <FacebookIcon size={18} className="text-[#1877F2] group-hover:text-white" />}
                      {isInstagram && <InstagramIcon size={18} className="text-[#E1306C] group-hover:text-white" />}
                      {isTikTok && <TikTokIcon size={18} className="text-black group-hover:text-white" />}
                    </span>
                    <span className="text-[11px] font-semibold">{item.name}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
