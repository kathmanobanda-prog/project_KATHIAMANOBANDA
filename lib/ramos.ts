export type Ramo = {
  slug: string
  name: string
  tag: string
  short: string
  description: string
  includes: string[]
  price: number
  image: string
  alt: string
}

export const RAMOS: Ramo[] = [
  {
    slug: 'rosas-corona-premium',
    name: 'Ramo Reina de Rosas',
    tag: 'Premium',
    short: '100 rosas rojas con tiara dorada y cinta personalizada.',
    description:
      'Nuestro ramo más imponente: cien rosas rojas seleccionadas a mano, envueltas en papel negro de doble capa y coronadas con una tiara dorada con cristales. Incluye una cinta de satén negra con el mensaje que tú elijas en letras doradas.',
    includes: ['100 rosas rojas', 'Tiara dorada decorativa', 'Cinta personalizada', 'Papel premium negro'],
    price: 120,
    image: '/images/ramos/rosas-corona-premium.jpg',
    alt: 'Gran ramo de rosas rojas con tiara dorada y cinta negra que dice “Para la niña más hermosa”',
  },
  {
    slug: 'girasoles-ferrero',
    name: 'Girasoles y Dulzura',
    tag: 'Flores + chocolates',
    short: 'Girasoles y astromelias con una caja de Ferrero Rocher.',
    description:
      'Un ramo lleno de luz: girasoles frescos rodeados de astromelias blancas y solidago, envueltos en papel rosa con corazones. Lo acompañamos con una caja de chocolates Ferrero Rocher para endulzar el momento.',
    includes: ['10 girasoles', 'Astromelias y solidago', 'Caja Ferrero Rocher x8', 'Papel rosa con corazones'],
    price: 45,
    image: '/images/ramos/girasoles-ferrero.jpg',
    alt: 'Ramo de girasoles y astromelias en papel rosa con una caja de Ferrero Rocher',
  },
  {
    slug: 'girasoles-mariposas',
    name: 'Sol de Mariposas',
    tag: 'Personalizado',
    short: 'Girasoles con mariposas doradas y cinta con nombre.',
    description:
      'Un abrazo de sol en forma de ramo: girasoles abundantes envueltos en papel blanco con borde dorado, decorados con mariposas doradas y una cinta personalizada con el nombre de esa persona especial.',
    includes: ['30 girasoles', 'Mariposas doradas', 'Cinta con nombre', 'Papel blanco con borde dorado'],
    price: 65,
    image: '/images/ramos/girasoles-mariposas.jpg',
    alt: 'Ramo de girasoles en papel blanco y dorado con mariposas doradas y cinta “Te Amo Anita”',
  },
  {
    slug: 'rosas-hello-kitty',
    name: 'Rosas con Hello Kitty',
    tag: 'Flores + peluche',
    short: 'Rosas rojas y blancas con peluche Hello Kitty y perlas.',
    description:
      'Ternura y amor en un solo detalle: rosas rojas y blancas enmarcadas con un hilo de perlas, papel rosa y un gran lazo de satén. Lo corona un adorable peluche de Hello Kitty.',
    includes: ['25 rosas rojas y blancas', 'Peluche Hello Kitty', 'Borde de perlas', 'Lazo de satén rosa'],
    price: 55,
    image: '/images/ramos/rosas-hello-kitty.jpg',
    alt: 'Ramo de rosas rojas y blancas en papel rosa con perlas y un peluche de Hello Kitty',
  },
  {
    slug: 'rosas-lirios-rosa',
    name: 'Rosas y Lirios Rosados',
    tag: 'Flores frescas',
    short: 'Rosas rosadas y lirios con lazo blanco personalizado.',
    description:
      'Delicado y elegante: rosas rosadas combinadas con lirios en flor y follaje verde, envueltos en papel gris translúcido. Un lazo blanco con mensaje personalizado completa este ramo lleno de romanticismo.',
    includes: ['30 rosas rosadas', 'Lirios rosados', 'Lazo con mensaje', 'Papel translúcido gris'],
    price: 50,
    image: '/images/ramos/rosas-lirios-rosa.jpg',
    alt: 'Ramo de rosas rosadas y lirios con lazo blanco que dice “Tú siempre serás mi amor bonito”',
  },
  {
    slug: 'rosas-ferrero',
    name: 'Rosas y Ferrero',
    tag: 'Flores + chocolates',
    short: 'Rosas rojas con bombones Ferrero Rocher entre sus pétalos.',
    description:
      'La combinación perfecta de pasión y dulzura: rosas rojas intercaladas con bombones Ferrero Rocher, envueltas en papel negro con borde blanco y un lazo de satén con tu mensaje.',
    includes: ['40 rosas rojas', '10 bombones Ferrero Rocher', 'Cinta personalizada', 'Papel negro con borde'],
    price: 60,
    image: '/images/ramos/rosas-ferrero.jpg',
    alt: 'Ramo de rosas rojas con bombones Ferrero Rocher y cinta blanca “Te Amo Mi Vida”',
  },
  {
    slug: 'rosas-cumpleanos',
    name: 'Corona de Cumpleaños',
    tag: 'Cumpleaños',
    short: 'Rosas rojas y nube con corona dorada y cinta de felicitación.',
    description:
      'Para celebrar a la reina del día: rosas rojas rodeadas de flor de nube (gypsophila), papel negro con detalles dorados, una corona decorativa y una cinta con “Feliz Cumpleaños” o el mensaje que prefieras.',
    includes: ['35 rosas rojas', 'Flor de nube', 'Corona dorada', 'Cinta “Feliz Cumpleaños”'],
    price: 58,
    image: '/images/ramos/rosas-cumpleanos.jpg',
    alt: 'Ramo de rosas rojas con flor de nube, corona dorada y cinta negra “Feliz Cumpleaños”',
  },
]

export function getRamo(slug: string) {
  return RAMOS.find((r) => r.slug === slug)
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(value)
}
