export const PHONE = '0968184863'
export const WHATSAPP_URL =
  'https://wa.me/593968184863?text=' +
  encodeURIComponent('¡Hola Sweet Love! Quiero hacer un pedido.')

export const NAV_LINKS = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Catálogo', href: '/#tienda' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Opiniones', href: '/#opiniones' },
  { label: 'Redes', href: '/#redes-sociales' },
  { label: 'Contacto', href: '/#contacto' },
]

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@_sweet_love_ec',
    href: 'https://www.instagram.com/_sweet_love_ec?fqnt=NXY1bGlicnV4M2Uz&utm_source=qr',
    description: 'Fotos, historias diarias y nuevos modelos de ramos y arreglos florales.',
    badge: 'Más activo',
    brandColor: '#E1306C',
    gradient: 'from-[#f09433] via-[#dc2743] to-[#bc1888]',
    hoverBg: 'hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]',
    glowColor: 'rgba(225, 48, 108, 0.35)',
    actionText: 'Seguir en Instagram',
  },
  {
    name: 'TikTok',
    handle: '@sweet_love_ec',
    href: 'https://www.tiktok.com/@sweet_love_ec?_r=1&_t=ZS-9BqW3b34QEO',
    description: 'Videos creativos, proceso de armado de ramos y tendencias florales.',
    badge: 'Videos virales',
    brandColor: '#000000',
    hoverBg: 'hover:bg-black',
    glowColor: 'rgba(37, 244, 238, 0.4)',
    actionText: 'Seguir en TikTok',
  },
  {
    name: 'Facebook',
    handle: 'Sweet Love',
    href: 'https://www.facebook.com/share/1EGqa7AcW7/?mibextid=wwXIfr',
    description: 'Noticias, promociones especiales, catálogo y opiniones de nuestros clientes.',
    badge: 'Comunidad',
    brandColor: '#1877F2',
    hoverBg: 'hover:bg-[#1877F2]',
    glowColor: 'rgba(24, 119, 242, 0.35)',
    actionText: 'Seguir en Facebook',
  },
]

export const btnPrimary =
  'inline-flex items-center justify-center whitespace-nowrap rounded-[3px] bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export const btnOutline =
  'inline-flex items-center justify-center whitespace-nowrap rounded-[3px] border border-gold/70 bg-transparent px-9 py-3.5 text-sm font-medium text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
