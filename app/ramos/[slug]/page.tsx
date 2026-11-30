import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { CtaFooter } from '@/components/cta-footer'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { RAMOS, formatPrice, getRamo } from '@/lib/ramos'
import { PHONE, btnOutline, btnPrimary } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return RAMOS.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const ramo = getRamo(slug)
  if (!ramo) return { title: 'Ramo no encontrado | Sweet Love' }
  return { title: `${ramo.name} | Sweet Love`, description: ramo.short }
}

export default async function RamoPage({ params }: Props) {
  const { slug } = await params
  const ramo = getRamo(slug)
  if (!ramo) notFound()

  const whatsapp =
    'https://wa.me/593968184863?text=' +
    encodeURIComponent(
      `¡Hola Sweet Love! Me interesa el ramo "${ramo.name}" (${formatPrice(ramo.price)}). ¿Está disponible?`,
    )
  const others = RAMOS.filter((r) => r.slug !== ramo.slug).slice(0, 3)

  return (
    <>
      <SiteHeader />
      <main className="bg-blush">
        <div className="mx-auto max-w-[1260px] px-5 pb-16 pt-8 md:px-[70px] md:pb-24 md:pt-12">
          <Link
            href="/ramos"
            className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Volver a los ramos
          </Link>

          <article className="mt-8 grid gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
            <div className="relative aspect-[4/5] overflow-hidden border border-border bg-white">
              <Image
                src={ramo.image}
                alt={ramo.alt}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-[11px] font-medium uppercase tracking-wide text-primary">{ramo.tag}</p>
              <h1 className="mt-4 text-balance font-serif text-[40px] leading-[1.05] text-primary md:text-[52px]">
                {ramo.name}
              </h1>
              <p className="mt-5 font-serif text-4xl text-foreground">{formatPrice(ramo.price)}</p>
              <p className="mt-6 text-pretty text-[15px] leading-relaxed text-muted-foreground">
                {ramo.description}
              </p>

              <div className="mt-8 border-t border-border pt-6">
                <h2 className="text-[11px] font-medium uppercase tracking-wide text-primary">Incluye</h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {ramo.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <AddToCartButton
                  product={{
                    id: ramo.slug,
                    name: ramo.name,
                    category: ramo.tag,
                    price: ramo.price,
                    image: ramo.image,
                    description: ramo.short,
                  }}
                  className="px-8 py-3.5"
                />
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={btnOutline}>
                  Pedir por WhatsApp directo
                </a>
              </div>
              <p className="mt-5 text-sm text-muted-foreground">
                O conversemos: {PHONE}. El mensaje de la cinta es personalizable.
              </p>
            </div>
          </article>
        </div>

        <section aria-labelledby="otros" className="bg-cream">
          <div className="mx-auto max-w-[1260px] px-5 py-14 md:px-[70px] md:py-20">
            <h2 id="otros" className="font-serif text-[32px] text-primary md:text-[40px]">
              También te puede gustar
            </h2>
            <ul className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/ramos/${r.slug}`}
                    className="group flex h-full flex-col overflow-hidden border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={r.image}
                        alt={r.alt}
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 px-5 py-4">
                      <h3 className="font-serif text-xl text-primary">{r.name}</h3>
                      <span className="inline-flex items-center gap-1 text-sm text-foreground">
                        {formatPrice(r.price)}
                        <ArrowRight className="size-3.5 text-primary transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <CtaFooter />
    </>
  )
}
