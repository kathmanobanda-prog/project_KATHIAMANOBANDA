import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { CtaFooter } from '@/components/cta-footer'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { RAMOS, formatPrice } from '@/lib/ramos'

export const metadata: Metadata = {
  title: 'Ramos de flores | Sweet Love',
  description: 'Descubre nuestros ramos de rosas, girasoles y lirios con detalles personalizados.',
}

export default function RamosPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-cream">
        <section className="bg-blush">
          <div className="mx-auto max-w-[1260px] px-5 pb-14 pt-10 md:px-[70px] md:pb-16 md:pt-14">
            <Link
              href="/#tienda"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              Volver al inicio
            </Link>
            <p className="mt-8 text-[11px] font-medium uppercase tracking-wide text-primary">
              Colección de ramos
            </p>
            <h1 className="mt-5 text-balance font-serif text-[40px] leading-tight text-primary md:text-[56px]">
              Ramos que hablan por ti.
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
              Elige el ramo perfecto y personalízalo con tu mensaje. Toca cualquier ramo para ver sus
              detalles y precio.
            </p>
          </div>
        </section>

        <section aria-label="Lista de ramos" className="mx-auto max-w-[1260px] px-5 py-14 md:px-[70px] md:py-20">
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {RAMOS.map((ramo) => (
              <li key={ramo.slug}>
                <Link
                  href={`/ramos/${ramo.slug}`}
                  className="group flex h-full flex-col overflow-hidden border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-blush">
                    <Image
                      src={ramo.image}
                      alt={ramo.alt}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
                    <p className="text-[9px] uppercase tracking-wide text-muted-foreground">{ramo.tag}</p>
                    <h2 className="mt-2 font-serif text-[26px] leading-tight text-primary">{ramo.name}</h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{ramo.short}</p>
                    <div className="mt-auto flex items-center justify-between pt-5 gap-3">
                      <span className="font-serif text-2xl text-foreground">{formatPrice(ramo.price)}</span>
                      <AddToCartButton
                        product={{
                          id: ramo.slug,
                          name: ramo.name,
                          category: ramo.tag,
                          price: ramo.price,
                          image: ramo.image,
                          description: ramo.short,
                        }}
                      />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <CtaFooter />
    </>
  )
}
