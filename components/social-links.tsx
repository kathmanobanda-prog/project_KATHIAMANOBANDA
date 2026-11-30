'use client'

import React from 'react'
import { SOCIAL_LINKS } from '@/lib/site'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/social-icons'
import { cn } from '@/lib/utils'

interface SocialLinksProps {
  className?: string
  variant?: 'header' | 'footer' | 'pill'
  showLabels?: boolean
}

export function SocialLinks({ className, variant = 'header', showLabels = false }: SocialLinksProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2',
        variant === 'footer' && 'gap-3',
        className
      )}
      role="list"
      aria-label="Redes sociales de Sweet Love"
    >
      {SOCIAL_LINKS.map((item) => {
        const isInstagram = item.name.toLowerCase() === 'instagram'
        const isFacebook = item.name.toLowerCase() === 'facebook'
        const isTikTok = item.name.toLowerCase() === 'tiktok'

        if (variant === 'header') {
          return (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} oficial de Sweet Love (${item.handle})`}
              title={`Síguenos en ${item.name} (${item.handle})`}
              className={cn(
                'group relative flex size-9 items-center justify-center rounded-full border transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2',
                'border-border/80 bg-white/80 text-foreground/80 shadow-2xs backdrop-blur-xs',
                'hover:-translate-y-0.5 hover:shadow-md hover:scale-105',
                // Brand specific hover styles
                isInstagram && 'hover:border-transparent hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:shadow-[#dc2743]/30',
                isFacebook && 'hover:border-transparent hover:bg-[#1877F2] hover:text-white hover:shadow-[#1877F2]/30',
                isTikTok && 'hover:border-transparent hover:bg-black hover:text-white hover:shadow-black/40'
              )}
            >
              {isFacebook && <FacebookIcon size={16} className="transition-transform duration-300 group-hover:scale-110" />}
              {isInstagram && <InstagramIcon size={16} className="transition-transform duration-300 group-hover:scale-110" />}
              {isTikTok && <TikTokIcon size={16} className="transition-transform duration-300 group-hover:scale-110" />}
              <span className="sr-only">{item.name}</span>
            </a>
          )
        }

        if (variant === 'pill') {
          return (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300',
                'border-border bg-white text-foreground shadow-2xs hover:-translate-y-0.5 hover:shadow-md',
                isInstagram && 'hover:border-transparent hover:bg-gradient-to-r hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white',
                isFacebook && 'hover:border-transparent hover:bg-[#1877F2] hover:text-white',
                isTikTok && 'hover:border-transparent hover:bg-black hover:text-white'
              )}
            >
              <span className="flex size-4 items-center justify-center">
                {isFacebook && <FacebookIcon size={14} className="text-[#1877F2] group-hover:text-white" />}
                {isInstagram && <InstagramIcon size={14} className="text-[#E1306C] group-hover:text-white" />}
                {isTikTok && <TikTokIcon size={14} className="text-black group-hover:text-white" />}
              </span>
              <span>{item.name}</span>
            </a>
          )
        }

        // Footer variant
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.name} oficial de Sweet Love (${item.handle})`}
            title={`Síguenos en ${item.name}`}
            className={cn(
              'group relative flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300',
              'border-white/20 bg-white/10 text-primary-foreground backdrop-blur-xs hover:-translate-y-1 hover:shadow-lg',
              isInstagram && 'hover:border-transparent hover:bg-gradient-to-r hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:shadow-[#dc2743]/30',
              isFacebook && 'hover:border-transparent hover:bg-[#1877F2] hover:shadow-[#1877F2]/40',
              isTikTok && 'hover:border-transparent hover:bg-black hover:shadow-black/50'
            )}
          >
            <span className="flex size-5 items-center justify-center transition-transform duration-300 group-hover:scale-115">
              {isFacebook && <FacebookIcon size={18} />}
              {isInstagram && <InstagramIcon size={18} />}
              {isTikTok && <TikTokIcon size={18} />}
            </span>
            {showLabels && (
              <span className="font-medium tracking-wide">{item.name}</span>
            )}
          </a>
        )
      })}
    </div>
  )
}
