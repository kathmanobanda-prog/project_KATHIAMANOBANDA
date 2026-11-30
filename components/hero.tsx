'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { PHONE, WHATSAPP_URL } from '@/lib/site'

const VIDEO_NAME = 'My_first_board_el_video_que_tenga_la_mejor_calidad_posible_rKlJGZGI (1).mp4'
const BACKUP_IMAGE = '/images/ramo-lirios.png'

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.defaultMuted = true
      video.muted = true
      const playPromise = video.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Si el navegador bloquea autoplay, se mantiene la imagen de respaldo
        })
      }
    }
  }, [])

  return (
    <section
      id="inicio"
      aria-label="Banner principal"
      className="relative isolate flex min-h-[580px] w-full items-center justify-center overflow-hidden px-5 py-20 text-center sm:min-h-[640px] sm:py-24 md:min-h-[700px] lg:min-h-[740px]"
    >
      {/* Fondo: Imagen de respaldo + Video en bucle + Capas de contraste */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Imagen de respaldo por si el video no carga */}
        <Image
          src={BACKUP_IMAGE}
          alt="Sweet Love - Flores frescas y detalles para regalar"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Video en bucle, silenciado, autoplay y playsInline */}
        <video
          ref={videoRef}
          src={`/${encodeURI(VIDEO_NAME)}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={BACKUP_IMAGE}
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src={`/${encodeURI(VIDEO_NAME)}`} type="video/mp4" />
          <source src={`/${VIDEO_NAME}`} type="video/mp4" />
        </video>

        {/* Capas de gradiente y contraste para garantizar máxima legibilidad del texto */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a1017]/90 via-black/40 to-[#2a1017]/75" />
      </div>

      {/* Contenido textual y botones sobre el video */}
      <div className="relative z-10 mx-auto max-w-4xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-sm backdrop-blur-md">
          <span className="size-2 rounded-full bg-rose-400 animate-pulse" />
          Flores, regalos y mucho amor
        </span>

        <h1 className="mx-auto mt-6 max-w-4xl font-serif text-[38px] font-medium leading-[1.08] tracking-[-0.01em] text-white sm:text-[50px] md:text-[58px] lg:text-[64px] drop-shadow-lg">
          Enamora, sorprende y regala sonrisas con detalles únicos
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/95 sm:text-lg md:text-[19px] drop-shadow">
          Flores frescas, peluches encantadores y regalos personalizados para celebrar a esa
          persona especial.
        </p>

        <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 drop-shadow-sm">
          Elige tu detalle favorito hoy y haz llegar tu cariño.
        </p>

        {/* Botones de acción sobre el video */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[4px] bg-primary px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
          >
            Haz tu pedido por WhatsApp
          </a>
          <a
            href="#tienda"
            className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[4px] border border-white/85 bg-white/20 px-8 py-3.5 text-sm font-medium text-white shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            Explorar catálogo
          </a>
        </div>

        {/* Teléfono de contacto directo */}
        <p className="mt-5 text-sm text-white/85 drop-shadow-sm">
          O conversemos:{' '}
          <a
            href={`tel:${PHONE}`}
            className="font-medium text-white underline decoration-white/50 underline-offset-4 transition-colors hover:text-rose-200 hover:decoration-rose-200"
          >
            {PHONE}
          </a>
        </p>

        {/* Lema secundario */}
        <div className="mt-10 border-t border-white/20 pt-6 text-center">
          <p className="font-serif text-xl italic text-rose-100 sm:text-2xl drop-shadow">
            Pequeños detalles. Grandes emociones.
          </p>
          <p className="mt-2 text-[11px] uppercase tracking-widest text-white/75">
            Flores frescas <span aria-hidden="true" className="mx-2">·</span> Peluches{' '}
            <span aria-hidden="true" className="mx-2">·</span> Detalles personalizados
          </p>
        </div>
      </div>
    </section>
  )
}
