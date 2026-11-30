export type ProductCategory = 'ramos' | 'peluches' | 'fresas' | 'detalles'

export type Product = {
  id: string
  name: string
  category: ProductCategory
  categoryLabel: string
  tag: string
  price: number
  image: string
  alt: string
  short: string
  description: string
  includes: string[]
}

export const CATEGORIES: { id: ProductCategory; label: string; icon: string; description: string }[] = [
  {
    id: 'ramos',
    label: 'Ramos de Flores',
    icon: 'Flower2',
    description: 'Rosas seleccionadas, girasoles luminosos y lirios aromáticos que enamoran a primera vista.',
  },
  {
    id: 'peluches',
    label: 'Peluches',
    icon: 'Heart',
    description: 'Ternura en cada detalle: ositos suaves, personajes favoritos y abrazos inolvidables.',
  },
  {
    id: 'fresas',
    label: 'Fresas con Chocolate',
    icon: 'Sparkles',
    description: 'Fresas gigantes bañadas en chocolate belga artesanal, oro comestible y toppings gourmet.',
  },
  {
    id: 'detalles',
    label: 'Detalles Personalizados',
    icon: 'Gift',
    description: 'Cajas sorpresa interactivas, globos personalizados con helio y recuerdos para toda la vida.',
  },
]

export const PRODUCTS: Product[] = [
  // --- RAMOS DE FLORES ---
  {
    id: 'ramo-reina-rosas',
    name: 'Ramo Reina de Rosas',
    category: 'ramos',
    categoryLabel: 'Ramos de flores',
    tag: 'Premium Luxury',
    price: 120,
    image: '/images/ramos/rosas-corona-premium.jpg',
    alt: 'Gran ramo de 100 rosas rojas con tiara dorada y cinta personalizada',
    short: '100 rosas rojas con tiara dorada con cristales y cinta de satén personalizada.',
    description: 'Nuestro ramo más imponente y romántico: cien rosas rojas de calidad exportación, envueltas en papel premium negro y coronadas con una tiara real con cristales brillantes. Incluye dedicatoria en cinta de satén.',
    includes: ['100 rosas rojas de exportación', 'Tiara dorada con cristales', 'Cinta de satén personalizada', 'Envoltura de lujo en papel negro'],
  },
  {
    id: 'girasoles-ferrero',
    name: 'Girasoles y Dulzura',
    category: 'ramos',
    categoryLabel: 'Ramos de flores',
    tag: 'Flores + Chocolates',
    price: 45,
    image: '/images/ramos/girasoles-ferrero.jpg',
    alt: 'Ramo de girasoles y astromelias con caja Ferrero Rocher',
    short: 'Girasoles frescos y astromelias con una caja de Ferrero Rocher.',
    description: 'Un ramo lleno de energía y luz: girasoles frescos rodeados de astromelias blancas y follaje selecto, envueltos en papel artesanal con corazones y una caja de bombones Ferrero Rocher.',
    includes: ['10 girasoles gigantes', 'Astromelias blancas y solidago', 'Caja Ferrero Rocher x8', 'Lazo de satén rosado'],
  },
  {
    id: 'sol-de-mariposas',
    name: 'Sol de Mariposas Doradas',
    category: 'ramos',
    categoryLabel: 'Ramos de flores',
    tag: 'Personalizado',
    price: 65,
    image: '/images/ramos/girasoles-mariposas.jpg',
    alt: 'Ramo de girasoles con mariposas doradas y cinta personalizada',
    short: 'Girasoles abundantes con mariposas doradas y cinta con nombre en relieve.',
    description: 'Un detalle deslumbrante decorado con delicadas mariposas doradas tridimensionales y una cinta caligrafiada con el nombre o frase para esa persona especial.',
    includes: ['30 girasoles frescos', 'Mariposas doradas decorativas', 'Cinta con nombre personalizado', 'Papel blanco con filo dorado'],
  },
  {
    id: 'rosas-lirios-rosa',
    name: 'Rosas y Lirios Rosados',
    category: 'ramos',
    categoryLabel: 'Ramos de flores',
    tag: 'Elegancia',
    price: 50,
    image: '/images/ramos/rosas-lirios-rosa.jpg',
    alt: 'Ramo de rosas rosadas y lirios aromáticos con lazo personalizado',
    short: 'Rosas rosadas y lirios aromáticos con lazo blanco personalizado.',
    description: 'Delicado y sutil: rosas rosadas en botón perfecto combinadas con lirios aromáticos en flor y follaje verde, envueltos en papel translúcido con cinta de mensaje único.',
    includes: ['30 rosas rosadas', 'Lirios en apertura óptima', 'Cinta con frase dedicatoria', 'Papel floral translúcido'],
  },
  {
    id: 'rosas-ferrero-pasion',
    name: 'Rosas Rojas & Ferrero Rocher',
    category: 'ramos',
    categoryLabel: 'Ramos de flores',
    tag: 'Clásico Romántico',
    price: 60,
    image: '/images/ramos/rosas-ferrero.jpg',
    alt: 'Ramo de rosas rojas con bombones Ferrero Rocher intercalados',
    short: 'Rosas rojas pasión con bombones Ferrero Rocher entre los pétalos.',
    description: 'La unión indiscutible entre pasión y sabor: rosas rojas frescas intercaladas con deliciosos bombones italianos Ferrero Rocher en cápsulas especiales.',
    includes: ['40 rosas rojas seleccionadas', '10 bombones Ferrero Rocher', 'Papel negro con ribete blanco', 'Lazo con tu dedicatoria'],
  },
  {
    id: 'corona-cumpleanos',
    name: 'Corona Real de Cumpleaños',
    category: 'ramos',
    categoryLabel: 'Ramos de flores',
    tag: 'Cumpleaños',
    price: 58,
    image: '/images/ramos/rosas-cumpleanos.jpg',
    alt: 'Ramo de rosas rojas con nube, corona dorada y cinta Feliz Cumpleaños',
    short: 'Rosas rojas y flor de nube con corona dorada y cinta de felicitación.',
    description: 'Diseñado para hacer sentir a la persona agasajada como la verdadera reina de su día. Corona dorada, flor de nube y envoltura con toques dorados.',
    includes: ['35 rosas rojas', 'Flor de nube (gypsophila)', 'Corona decorativa dorada', 'Cinta Feliz Cumpleaños'],
  },

  // --- PELUCHES ---
  {
    id: 'rosas-hello-kitty',
    name: 'Ramo Rosas con Hello Kitty',
    category: 'peluches',
    categoryLabel: 'Peluches',
    tag: 'Ternura & Flores',
    price: 55,
    image: '/images/ramos/rosas-hello-kitty.jpg',
    alt: 'Ramo de rosas rojas y blancas con perlas y peluche Hello Kitty',
    short: 'Rosas bicolores enmarcadas con perlas y adorable peluche de Hello Kitty.',
    description: 'Ternura insuperable: combinación de rosas rojas y blancas enmarcadas con delicadas perlas, lazo de satén rosa y un suave peluche de Hello Kitty en el centro.',
    includes: ['25 rosas rojas y blancas', 'Peluche original Hello Kitty', 'Borde de perlas finas', 'Lazo gigante de satén rosa'],
  },
  {
    id: 'arreglo-ternura-peluche-globo',
    name: 'Arreglo Ternura, Peluche & Globo',
    category: 'peluches',
    categoryLabel: 'Peluches',
    tag: 'Combo Favorito',
    price: 48,
    image: '/images/flores-peluche.png',
    alt: 'Arreglo floral con peluche crema suave y globo corazón metalizado',
    short: 'Girasoles, rosas y peluche crema con globo metalizado en forma de corazón.',
    description: 'El detalle más completo para sacar una sonrisa inmediata: flores frescas variadas, un peluche crema esponjoso y globo con helio en forma de corazón.',
    includes: ['Ramillete de rosas y girasoles', 'Peluche crema abrazable (30cm)', 'Globo metalizado de corazón', 'Tarjeta con mensaje especial'],
  },
  {
    id: 'oso-gigante-sweet-love',
    name: 'Oso Gigante Sweet Love (85cm)',
    category: 'peluches',
    categoryLabel: 'Peluches',
    tag: 'Gigante Exclusivo',
    price: 42,
    image: '/images/peluche-luxury.jpg',
    alt: 'Oso gigante de peluche color crema con lazo de satén rosa',
    short: 'Oso de felpa extra suave de 85 cm con lazo de satén y corazón bordado.',
    description: 'Un peluche de tamaño impactante, elaborado con felpa hipoalergénica de la más alta calidad, lazo de satén rosa blush y un corazón bordado.',
    includes: ['Oso gigante de 85 cm', 'Lazo de satén con placa Sweet Love', 'Tarjeta dedicatoria premium', 'Perfume floral suave'],
  },
  {
    id: 'peluche-stitch-enamorado',
    name: 'Stitch Enamorado con Rosas Eternas',
    category: 'peluches',
    categoryLabel: 'Peluches',
    tag: 'Especial Colección',
    price: 36,
    image: '/images/ramos/rosas-hello-kitty.jpg',
    alt: 'Peluche de Stitch abrazando un mini ramo de rosas preservadas',
    short: 'Peluche de Stitch abrazando un mini ramo eterno y bombones.',
    description: 'Para los amantes de Stitch: tierno peluche azul abrazando un ramillete de rosas rojas eternas que nunca se marchitan y chocolates finos.',
    includes: ['Peluche Stitch original (35cm)', 'Mini ramo de 6 rosas preservadas', 'Chocolates finos', 'Caja de presentación'],
  },

  // --- FRESAS CON CHOCOLATE ---
  {
    id: 'caja-fresas-gourmet-belga',
    name: 'Caja Gourmet de Fresas con Chocolate Belga',
    category: 'fresas',
    categoryLabel: 'Fresas con chocolate',
    tag: 'Delicia Gourmet',
    price: 24,
    image: '/images/fresas-chocolate-box.jpg',
    alt: 'Caja de fresas gigantes bañadas en chocolate belga con destellos dorados',
    short: '12 fresas gigantes bañadas en chocolate negro y ruby con destellos de oro comestible.',
    description: 'Nuestra especialidad dulce: doce fresas frescas seleccionadas a mano, sumergidas en fino chocolate belga (oscuro y chocolate ruby rosado), decoradas con destellos de láminas de oro de 24k comestible, finas líneas y nueces crocantes.',
    includes: ['12 fresas jumbo bañadas', 'Chocolate belga oscuro y ruby', 'Láminas de oro comestible de 24k', 'Caja de regalo rosada con visor y lazo'],
  },
  {
    id: 'bouquet-fresas-rosas-pasion',
    name: 'Bouquet Romance: Fresas & Rosas Rojas',
    category: 'fresas',
    categoryLabel: 'Fresas con chocolate',
    tag: 'Romance Dulce',
    price: 42,
    image: '/images/fresas-chocolate-box.jpg',
    alt: 'Bouquet floral combinado con fresas cubiertas de chocolate',
    short: 'Rosas rojas frescas intercaladas con brochetas de fresas con chocolate.',
    description: 'La combinación más tentadora y romántica: doce rosas rojas naturales combinadas armónicamente con brochetas de fresas recién bañadas en chocolate artesanal.',
    includes: ['12 rosas rojas frescas', '8 fresas jumbo con chocolate', 'Envoltura floral prémium', 'Dedicatoria personalizada'],
  },
  {
    id: 'caja-deluxe-fresas-ferrero',
    name: 'Caja Deluxe Fresas Choco-Oro & Ferrero',
    category: 'fresas',
    categoryLabel: 'Fresas con chocolate',
    tag: 'Super Ventas',
    price: 34,
    image: '/images/fresas-chocolate-box.jpg',
    alt: 'Caja de lujo con fresas bañadas en chocolate y bombones Ferrero',
    short: 'Fresas gourmet con chocolate, bombones Ferrero Rocher y rosas en caja de lujo.',
    description: 'Una caja que reúne lo mejor de Sweet Love: fresas bañadas en chocolate belga, bombones Ferrero Rocher dorados y mini rosas frescas perfumadas.',
    includes: ['10 fresas con chocolate y toppings', '6 bombones Ferrero Rocher', 'Mini rosas de corte fresco', 'Caja de lujo rígida con lazo'],
  },
  {
    id: 'corazon-fresas-glamour',
    name: 'Caja Corazón Fresas & Toppings',
    category: 'fresas',
    categoryLabel: 'Fresas con chocolate',
    tag: 'Edición Amor',
    price: 28,
    image: '/images/fresas-chocolate-box.jpg',
    alt: 'Caja en forma de corazón con fresas bañadas en chocolate',
    short: 'Caja en forma de corazón con fresas decoradas con frases de chocolate.',
    description: 'Hermosa caja en forma de corazón repleta de fresas bañadas, algunas decoradas con letras en chocolate formando mensajes como "Te Amo" o iniciales.',
    includes: ['14 fresas con cobertura premium', 'Letras personalizadas en chocolate', 'Toppings de almendra y coco', 'Lazo de satén rojo'],
  },

  // --- DETALLES PERSONALIZADOS ---
  {
    id: 'caja-sorpresa-explosiva-led',
    name: 'Caja Sorpresa Explosiva con Fotos & Luces LED',
    category: 'detalles',
    categoryLabel: 'Detalles personalizados',
    tag: '100% Personalizado',
    price: 35,
    image: '/images/detalle-personalizado.jpg',
    alt: 'Caja sorpresa que se despliega con fotos, luces LED y chocolates',
    short: 'Caja interactiva que se abre en capas con tus fotos, chocolates y luces de hadas.',
    description: 'Al levantar la tapa, la caja se despliega automáticamente revelando capas con 12 de tus mejores fotos impresas, dedicatorias escritas a mano, golosinas y luces LED de hadas.',
    includes: ['12 fotos impresas tipo polaroid', 'Guirnalda de luces micro-LED', 'Compartimento con chocolates', 'Diseño y frases personalizadas'],
  },
  {
    id: 'globo-burbuja-personalizado',
    name: 'Globo Burbuja Gigante Personalizado con Helio',
    category: 'detalles',
    categoryLabel: 'Detalles personalizados',
    tag: 'Tendencia',
    price: 18,
    image: '/images/detalle-personalizado.jpg',
    alt: 'Globo transparente gigante con confeti dorado, helio y frase en vinil',
    short: 'Globo transparente cristal con helio, relleno de plumas/confeti y frase en vinil.',
    description: 'Globo esférico de cristal de 24 pulgadas inflado con helio de larga duración, relleno de confeti dorado o plumas rosas, con el texto o nombre en vinil que prefieras y lazo de satén.',
    includes: ['Globo burbuja de 24 pulgadas', 'Gas helio certificado', 'Frase personalizada en vinil adhesivo', 'Relleno de confeti o plumas'],
  },
  {
    id: 'ramo-eterno-cintas-artesanal',
    name: 'Ramo Eterno de Rosas de Cinta (Dura por siempre)',
    category: 'detalles',
    categoryLabel: 'Detalles personalizados',
    tag: 'Ramo Eterno',
    price: 36,
    image: '/images/ramos/rosas-lirios-rosa.jpg',
    alt: 'Ramo de rosas eternas confeccionadas a mano con cinta de satén brillante',
    short: 'Rosas confeccionadas meticulosamente a mano en cinta de raso con brillo.',
    description: 'Un recuerdo que perdura intacto por años: rosas hechas a mano pétalo a pétalo con cinta de raso satinada, toques de purpurina fina y mariposas doradas.',
    includes: ['20 rosas eternas de cinta de raso', 'Mariposas doradas decorativas', 'Luces LED incorporadas', 'Envoltura de lujo'],
  },
  {
    id: 'taza-magica-personalizada',
    name: 'Taza Personalizada con Foto, Dulces & Mini Peluche',
    category: 'detalles',
    categoryLabel: 'Detalles personalizados',
    tag: 'Detalle Dulce',
    price: 16,
    image: '/images/flores-peluche.png',
    alt: 'Taza de cerámica con foto personalizada, dulces variados y mini peluche',
    short: 'Taza de cerámica con foto y mensaje, repleta de chocolates y mini peluche.',
    description: 'Un detalle diario con gran significado: taza cerámica sublimada en alta definición con tus fotos o dedicatoria, rellena de variedad de chocolates y un tierno mini peluche.',
    includes: ['Taza cerámica personalizada 11oz', 'Mini peluche llavero suave', 'Variedad de bombones y dulces', 'Empaque en celofán con gran moño'],
  },
]

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category)
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(value)
}
