import Image from 'next/image'
import { NAV_LINKS, PHONE, WHATSAPP_URL, SOCIAL_LINKS } from '@/lib/site'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/social-icons'
import { cn } from '@/lib/utils'

export function CtaFooter() {
  return (
    <footer id="contacto" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1260px] px-5 pt-16 md:px-[70px] md:pt-[52px]">
        <div className="grid gap-12 pb-16 lg:grid-cols-[1fr_315px] lg:items-center lg:gap-16 lg:pb-[68px]">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-primary-foreground/80">
              Haz que cada fecha sea inolvidable
            </p>
            <h2 className="mt-5 text-balance font-serif text-[40px] leading-[1.1] md:text-[50px]">
              Hoy es un buen día para regalar una sonrisa.
            </h2>
            <p className="mt-7 max-w-[400px] text-pretty text-base leading-relaxed text-primary-foreground/85">
              Permítenos ser cómplices de tus mejores momentos. Estamos aquí para ayudarte a elegir
              un detalle especial.
            </p>
          </div>

          <div className="flex flex-col items-center text-center lg:mt-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-[3px] bg-cream px-7 py-4 text-sm font-medium text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-xl hover:shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
            >
              Haz tu pedido por WhatsApp
            </a>
            <a
              href={`tel:${PHONE}`}
              className="mt-5 text-2xl tracking-wide transition-opacity hover:opacity-80"
            >
              {PHONE}
            </a>
            <p className="mt-3 text-xs text-primary-foreground/80">
              Consulta disponibilidad y reserva tu detalle.
            </p>
          </div>
        </div>

        {/* Sección de Redes Sociales en el Footer */}
        <div className="border-t border-primary-foreground/20 py-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <h3 className="font-serif text-2xl font-normal text-cream md:text-3xl">
                Síguenos en nuestras redes sociales
              </h3>
              <p className="mt-1.5 text-xs text-primary-foreground/80 max-w-md">
                Encuentra inspiración diaria, videos exclusivos y promociones especiales en nuestras cuentas oficiales.
              </p>
            </div>

            {/* Iconos con enlaces oficiales, colores característicos y animaciones */}
            <div className="flex flex-wrap items-center justify-center gap-3">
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
                    aria-label={`${item.name} oficial de Sweet Love (${item.handle})`}
                    title={`Visitar ${item.name} (${item.handle})`}
                    className={cn(
                      'group relative flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-300',
                      'border-primary-foreground/25 bg-white/10 text-primary-foreground backdrop-blur-xs',
                      'hover:-translate-y-1 hover:shadow-lg',
                      isInstagram && 'hover:border-transparent hover:bg-gradient-to-r hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:shadow-[#dc2743]/40',
                      isFacebook && 'hover:border-transparent hover:bg-[#1877F2] hover:shadow-[#1877F2]/40',
                      isTikTok && 'hover:border-transparent hover:bg-black hover:shadow-black/50'
                    )}
                  >
                    <span className="flex size-5 items-center justify-center transition-transform duration-300 group-hover:scale-125">
                      {isFacebook && <FacebookIcon size={18} />}
                      {isInstagram && <InstagramIcon size={18} />}
                      {isTikTok && <TikTokIcon size={18} />}
                    </span>
                    <span className="font-medium tracking-wide">{item.name}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 border-t border-primary-foreground/20 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <Image
              src="/images/logo.png"
              alt=""
              width={70}
              height={70}
              className="size-[70px] object-cover"
            />
            <div>
              <p className="font-serif text-[30px] italic leading-none">Sweet Love</p>
              <p className="mt-2 text-xs text-primary-foreground/85">Detalles que nacen del corazón.</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <nav aria-label="Pie de página">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm transition-opacity hover:opacity-75">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="text-[11px] text-primary-foreground/80">
              Flores · Peluches · Regalos personalizados
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
