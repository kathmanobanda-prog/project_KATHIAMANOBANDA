import Image from 'next/image'
import { Heart, Sparkles, Flower2, Gift, Users } from 'lucide-react'

const PILLARS = [
  {
    icon: Flower2,
    title: 'Arreglos y Ramos Únicos',
    text: 'Flores frescas y diseños cuidados al milímetro para enamorar y sorprender.',
  },
  {
    icon: Heart,
    title: 'Hecho con Mucho Amor',
    text: 'Cada regalo se elabora con dedicación artesanal, ternura y los mejores materiales.',
  },
  {
    icon: Gift,
    title: 'Recuerdos Inolvidables',
    text: 'Expresamos aquello que a veces las palabras no pueden decir en cada detalle.',
  },
  {
    icon: Users,
    title: 'Amor y Apoyo Familiar',
    text: 'Un sueño hecho realidad gracias al impulso de mis padres y toda mi familia.',
  },
]

export function Universe() {
  return (
    <section id="nosotros" className="bg-cream py-20 md:py-24 border-t border-border/60">
      <div className="mx-auto max-w-[1260px] px-5 md:px-[70px]">
        {/* Cabecera de la sección */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-blush px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="size-3.5 text-gold" />
            Nuestra Historia
          </span>
          <h2 className="mt-4 font-serif text-[38px] font-medium leading-tight text-primary sm:text-[46px]">
            Conoce el corazón de Sweet Love
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Detrás de cada flor, cada lazo y cada detalle hay una historia de dedicación, gratitud y familia.
          </p>
        </div>

        {/* Carta personal de Kathia con diseño prémium */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-white shadow-lg lg:grid lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px]">
          {/* Mensaje de Kathia */}
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-14">
            <div>
              <div className="flex items-center gap-2 text-gold">
                <Heart className="size-5 fill-rose-300 text-rose-500" />
                <span className="text-xs font-medium uppercase tracking-widest">Carta de la fundadora</span>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-medium text-primary sm:text-[34px] leading-snug">
                ¡Hola! Soy Kathia, la creadora de Sweet Love
              </h3>

              <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-foreground/90">
                <p>
                  Sweet Love es un emprendimiento que nació con el amor y apoyo incondicional de mis padres y mi familia.
                </p>
                <p>
                  En Sweet Love creamos arreglos florales, ramos de flores y regalos personalizados, elaborados con mucho amor. Nuestro propósito es ayudarte a expresar aquello que a veces las palabras no pueden decir, convirtiendo cada regalo en un recuerdo inolvidable.
                </p>
                <p>
                  Gracias por confiar en mi trabajo, por apoyar este sueño y permitirme ser parte de sus momentos más importantes.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Con cariño,</p>
                <p className="font-serif text-3xl italic text-primary mt-1">Kathia</p>
                <p className="text-xs text-gold font-medium">Fundadora & Diseñadora Floral en Sweet Love</p>
              </div>

              <div className="size-14 rounded-full border border-gold/40 bg-blush flex items-center justify-center text-primary shadow-xs">
                <Heart className="size-7 fill-rose-300 text-primary" />
              </div>
            </div>
          </div>

          {/* Imagen ilustrativa y artesanal */}
          <div className="relative min-h-[320px] lg:min-h-full bg-blush overflow-hidden border-t lg:border-t-0 lg:border-l border-border">
            <Image
              src="/images/flores-peluche.png"
              alt="Detalles florales elaborados con amor por Kathia en Sweet Love"
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a1017]/70 via-transparent to-transparent lg:bg-gradient-to-l" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="font-serif text-2xl italic leading-tight drop-shadow-md">
                “Detalles que nacen del corazón.”
              </p>
              <p className="mt-1 text-xs text-white/90 uppercase tracking-widest drop-shadow-sm">
                Sweet Love · Hecho en Ecuador
              </p>
            </div>
          </div>
        </div>

        {/* Pilares / valores */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="rounded-xl border border-border/80 bg-white p-6 shadow-xs transition-all duration-300 hover:border-gold/50 hover:shadow-sm"
              >
                <div className="flex size-11 items-center justify-center rounded-lg bg-blush text-primary">
                  <Icon className="size-5" />
                </div>
                <h4 className="mt-4 font-serif text-xl font-medium text-primary">{p.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
