const STEPS = [
  {
    title: 'Elige tu detalle',
    text: 'Explora nuestros ramos, peluches y regalos. Encuentra ese detalle que habla por ti.',
  },
  {
    title: 'Escríbenos por WhatsApp',
    text: 'Cuéntanos qué te gustó y para qué ocasión. Confirma disponibilidad y personalización.',
  },
  {
    title: 'Confirma tu pedido',
    text: 'Coordina los detalles de tu reserva con nosotros y prepárate para regalar una sonrisa.',
  },
]

export function Steps() {
  return (
    <section className="bg-blush">
      <div className="mx-auto max-w-[1260px] px-5 pb-20 pt-14 md:px-[70px] md:pb-24 md:pt-[52px]">
        <p className="text-[11px] font-medium uppercase tracking-wide text-primary">
          Así de fácil
        </p>
        <h2 className="mt-5 text-balance font-serif text-[38px] leading-tight text-primary md:text-[46px]">
          De tu corazón a sus manos.
        </h2>

        <ol className="mt-14 grid gap-12 md:mt-[72px] md:grid-cols-3 md:gap-14">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <div className="flex items-center gap-10">
                <span className="font-serif text-[34px] italic leading-none text-gold">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
              </div>
              <h3 className="mt-8 font-serif text-[28px] text-primary">{s.title}</h3>
              <p className="mt-4 max-w-[310px] text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
