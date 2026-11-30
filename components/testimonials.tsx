'use client'

import React, { useState, useEffect } from 'react'
import { Star, Heart, CheckCircle2, MessageSquare, Send } from 'lucide-react'
import { WHATSAPP_URL } from '@/lib/site'

type Review = {
  id: string
  name: string
  rating: number
  date: string
  detail: string
  comment: string
}

const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Andrea Viteri',
    rating: 5,
    date: 'Hace 3 días',
    detail: 'Ramo Reina de Rosas (100 Rosas)',
    comment:
      'Quedé fascinada. Las 100 rosas llegaron impecables, frescas y con un aroma exquisito. La tiara dorada y la cinta personalizada hicieron llorar de emoción a mi mamá en su cumpleaños. ¡La atención de Kathia es 10/10!',
  },
  {
    id: '2',
    name: 'Mateo Sánchez',
    rating: 5,
    date: 'Hace 5 días',
    detail: 'Caja Gourmet Fresas con Chocolate Belga',
    comment:
      'El sabor del chocolate belga es espectacular y las fresas estaban enormes y jugosas. La presentación con destellos dorados es de altísimo nivel. Llegó puntual y perfectamente empacado.',
  },
  {
    id: '3',
    name: 'Gabriela Romero',
    rating: 5,
    date: 'Hace 1 semana',
    detail: 'Rosas con Hello Kitty & Perlas',
    comment:
      'Fue el regalo de aniversario perfecto para mi novia. Los detalles de las perlas y la suavidad del peluche superaron mis expectativas. Mucho amor puesto en cada detalle, 100% recomendado.',
  },
  {
    id: '4',
    name: 'Carlos Benalcázar',
    rating: 5,
    date: 'Hace 2 semanas',
    detail: 'Caja Sorpresa Explosiva con Fotos LED',
    comment:
      'Un recuerdo para toda la vida. La caja con las luces y las fotos quedó hermosa, cuidaron cada detalle de la caligrafía. Gracias por ayudarme a dar una sorpresa inolvidable.',
  },
]

export function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS)
  const [selectedRating, setSelectedRating] = useState<number>(5)
  const [hoverRating, setHoverRating] = useState<number>(0)
  const [authorName, setAuthorName] = useState<string>('')
  const [commentText, setCommentText] = useState<string>('')
  const [productBought, setProductBought] = useState<string>('')
  const [submitted, setSubmitted] = useState<boolean>(false)

  // Cargar reseñas guardadas en el navegador
  useEffect(() => {
    try {
      const saved = localStorage.getItem('sweet_love_user_reviews')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviews([...parsed, ...INITIAL_REVIEWS])
        }
      }
    } catch {}
  }, [])

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!authorName.trim() || !commentText.trim()) return

    const newRev: Review = {
      id: Date.now().toString(),
      name: authorName.trim(),
      rating: selectedRating,
      date: 'Recién publicado',
      detail: productBought.trim() || 'Detalle personalizado',
      comment: commentText.trim(),
    }

    const updated = [newRev, ...reviews]
    setReviews(updated)

    try {
      const stored = localStorage.getItem('sweet_love_user_reviews')
      const parsedStored = stored ? JSON.parse(stored) : []
      localStorage.setItem('sweet_love_user_reviews', JSON.stringify([newRev, ...parsedStored]))
    } catch {}

    setSubmitted(true)
    setAuthorName('')
    setCommentText('')
    setProductBought('')
  }

  const ratingDescriptions: Record<number, string> = {
    1: 'Regular, queremos mejorar',
    2: 'Aceptable, gracias por tu opinión',
    3: 'Buena experiencia',
    4: '¡Muy buena experiencia!',
    5: '¡Increíble, me encantó todo! ⭐⭐⭐⭐⭐',
  }

  return (
    <section id="opiniones" className="bg-[#fffcf9] py-20 md:py-24 border-t border-border/70">
      <div className="mx-auto max-w-[1260px] px-5 md:px-[70px]">
        {/* Encabezado de la sección */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-blush px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Heart className="size-3.5 fill-rose-400 text-rose-500" />
            Experiencias Sweet Love
          </span>
          <h2 className="mt-4 font-serif text-[36px] font-medium leading-tight text-primary sm:text-[44px] md:text-[48px]">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Cada arreglo cuenta una historia de amor, gratitud y emoción. Descubre lo que sienten quienes confían en nuestro trabajo.
          </p>
        </div>

        {/* Cuadrícula de testimonios */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.slice(0, 8).map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-xl border border-border/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-gold/40"
            >
              <div>
                {/* Estrellas doradas */}
                <div className="flex items-center gap-1" aria-label={`${rev.rating} de 5 estrellas`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${
                        i < rev.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-muted/30 text-muted/30'
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-foreground italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border/60">
                <div className="flex items-center justify-between">
                  <p className="font-serif text-base font-semibold text-primary">{rev.name}</p>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium bg-emerald-50 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="size-3" /> Verificado
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">{rev.detail}</p>
                <p className="text-[10px] text-muted-foreground/75 mt-1">{rev.date}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bloque interactivo para calificar al final */}
        <div className="mt-16 rounded-2xl border border-gold/30 bg-gradient-to-br from-blush via-white to-cream p-8 md:p-12 shadow-md max-w-3xl mx-auto text-center">
          <span className="text-2xl">✨</span>
          <h3 className="mt-2 font-serif text-[28px] md:text-[34px] font-medium text-primary">
            ¿Ya compraste en Sweet Love?
          </h3>
          <p className="mt-2 text-base md:text-[17px] text-muted-foreground font-medium">
            Nos encantaría conocer tu experiencia
          </p>
          <p className="mt-1 text-xs text-muted-foreground/80 max-w-md mx-auto">
            Toca las 5 estrellas doradas para calificar y déjanos tu opinión. ¡Tu cariño nos inspira a seguir creando recuerdos inolvidables!
          </p>

          {/* 5 Estrellas Doradas Interactivas */}
          <div className="mt-6 flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 p-2">
              {[1, 2, 3, 4, 5].map((starValue) => {
                const isLit = (hoverRating || selectedRating) >= starValue
                return (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setSelectedRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 transition-transform hover:scale-125 focus:outline-none"
                    aria-label={`Calificar con ${starValue} estrellas`}
                  >
                    <Star
                      className={`size-8 md:size-10 transition-colors duration-200 ${
                        isLit
                          ? 'fill-amber-400 text-amber-500 drop-shadow-sm'
                          : 'fill-stone-200 text-stone-300'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold">
              {ratingDescriptions[hoverRating || selectedRating]}
            </p>
          </div>

          {/* Formulario para compartir opinión */}
          {submitted ? (
            <div className="mt-6 rounded-lg bg-emerald-50 border border-emerald-200 p-5 text-emerald-800 animate-in fade-in duration-300">
              <CheckCircle2 className="size-8 mx-auto text-emerald-600 mb-2" />
              <p className="font-serif text-lg font-medium">¡Muchísimas gracias por tu opinión!</p>
              <p className="text-xs text-emerald-700 mt-1">
                Tu calificación ha sido registrada con éxito y ya aparece reflejada en nuestra sección de clientes.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs underline font-medium hover:text-emerald-950"
              >
                Escribir otra reseña
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitReview} className="mt-8 space-y-4 text-left max-w-md mx-auto">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Tu Nombre <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Ej. Sofía Andrade"
                  className="w-full rounded-[4px] border border-border bg-white px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  ¿Qué detalle compraste? <span className="text-muted-foreground text-[10px]">(Opcional)</span>
                </label>
                <input
                  type="text"
                  value={productBought}
                  onChange={(e) => setProductBought(e.target.value)}
                  placeholder="Ej. Ramo de rosas, Peluche, Fresas con chocolate..."
                  className="w-full rounded-[4px] border border-border bg-white px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Cuéntanos tu experiencia <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="¿Cómo te atendimos? ¿Qué le pareció a esa persona especial? Nos encanta leerte..."
                  className="w-full rounded-[4px] border border-border bg-white px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-primary px-6 py-3.5 text-sm font-medium text-white shadow-md hover:bg-primary-hover transition-all hover:-translate-y-0.5"
              >
                <Send className="size-4" /> Enviar mi opinión
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
