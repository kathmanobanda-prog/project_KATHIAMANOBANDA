import React from 'react'
import { ExternalLink, Heart, Sparkles, Video, Users } from 'lucide-react'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/social-icons'
import { SOCIAL_LINKS } from '@/lib/site'

export function SocialSection() {
  return (
    <section
      id="redes-sociales"
      aria-label="Redes Sociales"
      className="relative overflow-hidden bg-gradient-to-b from-background via-blush/60 to-background py-16 md:py-24"
    >
      {/* Elementos decorativos sutiles */}
      <div
        className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1260px] px-5 md:px-[70px]">
        {/* Encabezado de la Sección */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary shadow-2xs backdrop-blur-xs">
            <Sparkles className="size-3.5 text-gold animate-pulse" />
            <span>Comunidad Sweet Love</span>
          </div>

          <h2 className="mt-4 text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl md:text-5xl">
            Síguenos en nuestras redes sociales
          </h2>

          <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Conéctate con nosotros para descubrir el detrás de escena de nuestros arreglos florales,
            promociones exclusivas y momentos que inspiran amor en cada detalle.
          </p>
        </div>

        {/* Tarjetas de Redes Sociales */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_LINKS.map((item) => {
            const isInstagram = item.name.toLowerCase() === 'instagram'
            const isFacebook = item.name.toLowerCase() === 'facebook'
            const isTikTok = item.name.toLowerCase() === 'tiktok'

            return (
              <article
                key={item.name}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-2 hover:border-transparent hover:shadow-xl hover:shadow-primary/10"
              >
                {/* Acento superior de color según la red social */}
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 transition-all duration-300 ${
                    isInstagram
                      ? 'bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888]'
                      : isFacebook
                      ? 'bg-[#1877F2]'
                      : 'bg-black'
                  }`}
                />

                <div>
                  {/* Fila superior: Icono oficial y badge */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`relative flex size-14 items-center justify-center rounded-2xl text-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                        isInstagram
                          ? 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] shadow-[#dc2743]/25'
                          : isFacebook
                          ? 'bg-[#1877F2] shadow-[#1877F2]/25'
                          : 'bg-black text-white shadow-black/25'
                      }`}
                    >
                      {isInstagram && <InstagramIcon size={28} />}
                      {isFacebook && <FacebookIcon size={28} />}
                      {isTikTok && <TikTokIcon size={28} />}
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-xs font-medium text-primary">
                      {isInstagram && <Heart className="size-3 text-[#E1306C]" />}
                      {isTikTok && <Video className="size-3 text-foreground" />}
                      {isFacebook && <Users className="size-3 text-[#1877F2]" />}
                      {item.badge}
                    </span>
                  </div>

                  {/* Nombre y Nombre de Usuario */}
                  <div className="mt-5">
                    <h3 className="font-serif text-2xl font-medium text-foreground">
                      {item.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-semibold text-primary">
                      {item.handle}
                    </p>
                  </div>

                  {/* Descripción */}
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                {/* Botón de Enlace Directo (abre en nueva pestaña) */}
                <div className="mt-7 pt-4 border-t border-border/50">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/btn flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                      isInstagram
                        ? 'bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-sm hover:shadow-md hover:shadow-[#dc2743]/30 hover:brightness-105'
                        : isFacebook
                        ? 'bg-[#1877F2] text-white shadow-sm hover:bg-[#1565C0] hover:shadow-md hover:shadow-[#1877F2]/30'
                        : 'bg-black text-white shadow-sm hover:bg-neutral-800 hover:shadow-md hover:shadow-black/30'
                    }`}
                    aria-label={`${item.actionText} - Abrir en nueva pestaña`}
                  >
                    <span>{item.actionText}</span>
                    <ExternalLink className="size-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
