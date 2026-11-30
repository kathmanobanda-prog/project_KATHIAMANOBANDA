import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Universe } from '@/components/universe'
import { Products } from '@/components/products'
import { Steps } from '@/components/steps'
import { Testimonials } from '@/components/testimonials'
import { SocialSection } from '@/components/social-section'
import { CtaFooter } from '@/components/cta-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Universe />
        <Products />
        <Steps />
        <Testimonials />
        <SocialSection />
      </main>
      <CtaFooter />
    </>
  )
}
