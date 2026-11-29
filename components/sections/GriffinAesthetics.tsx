import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { HomepageContent } from '@/lib/sanity/homepage'
import { getServiceDetailHref } from '@/lib/routes'
import { Reveal } from '@/components/ui/Reveal'
import { Marquee } from '@/components/ui/Marquee'
import { AestheticsCarousel, type AestheticsCard } from '@/components/sections/AestheticsCarousel'

// Reasons to choose Griffin Road, not the treatment names (those are already on the cards above).
const marqueeItems = ['Every treatment starts with a consultation', 'Personalized treatment plans', 'Qualified medical providers', 'Griffin Road Med Clinic, Cochrane']

const treatments: AestheticsCard[] = [
  {
    label: 'Botox',
    description: 'Softens expression lines on the forehead, brows, and around the eyes.',
    href: getServiceDetailHref('botox'),
    image: '/images/services/aesthetics-botox-consultation.jpg',
    imageAlt: 'A smiling patient checking her results in a hand mirror beside her provider',
    position: 'center 30%'
  },
  {
    label: 'Dermal fillers',
    description: 'Restores volume and balance to the lips, cheeks, and jawline.',
    href: getServiceDetailHref('fillers'),
    // Unsplash (photo-1654374504608-67c4cfe65fca, Tony Litvyak), free under the Unsplash License.
    image: '/images/services/home-aesthetics-fillers.jpg',
    imageAlt: 'Close-up of full, natural-looking lips'
  },
  {
    label: 'PRP for hair & facials',
    description: 'Uses your own platelets to support hair growth and skin quality.',
    href: getServiceDetailHref('prp-hair-treatment-restoration'),
    // Unsplash (photo-1489278353717-f64c6ee8a4d2, Lesly Juarez), free under the Unsplash License.
    image: '/images/services/home-aesthetics-prp.jpg',
    imageAlt: 'A smiling woman with healthy, glossy curls'
  },
  {
    label: 'Vampire Breast Lift',
    description: 'A non-surgical PRP treatment for subtle, natural-looking refinement.',
    href: getServiceDetailHref('vampire-breast-lift'),
    // Unsplash (photo-1696329121488-3d18db938b28, Kateryna Hliznitsova), free under the Unsplash License.
    image: '/images/services/home-aesthetics-breast-lift.jpg',
    imageAlt: 'Soft-focus close-up of a woman’s neck and shoulder in warm light'
  },
  {
    label: 'Vampire Wing Lift',
    description: 'A private, non-surgical PRP treatment to rejuvenate the outer labia.',
    href: getServiceDetailHref('vampire-wing-lift'),
    // Unsplash (photo-1532614208657-10b8d7815f40, Fanning Tseng), free under the Unsplash License.
    image: '/images/services/home-aesthetics-wing-lift.jpg',
    imageAlt: 'Close-up of soft pink flower petals'
  }
]

/** Aesthetics feature: centred heading, an editorial treatment carousel with a per-treatment bar, and a scrolling banner. */
export function GriffinAesthetics({ content }: { content?: HomepageContent['aesthetics'] }) {
  return (
    <section aria-labelledby="aesthetics-heading" className="overflow-hidden bg-cloud pt-16 text-ink sm:pt-20 lg:pt-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 lg:px-16 xl:px-10">
        <Reveal className="mx-auto max-w-[720px] text-center">
          <h2 id="aesthetics-heading" className="text-balance font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-normal leading-[1.04] tracking-tight text-ink">
            Medical aesthetics at Griffin Road
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-pretty text-[16px] leading-relaxed text-ink sm:text-[17px]">
            Every treatment starts with a consultation, so your provider can assess suitability and plan what&rsquo;s right for you.
          </p>
          <Link href={content?.buttonHref || '/services/aesthetics'} className="group mt-4 inline-flex items-center gap-1.5 text-[16px] font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-teal-text">
            Explore aesthetics
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={120} className="mt-12 lg:mt-16">
          <AestheticsCarousel cards={treatments} />
        </Reveal>
      </div>

      {/* Primary brand teal (#2AA7A1), same treatment as the walk-in banner. */}
      <GriffinAestheticsMarquee className="mt-16 bg-teal py-2 text-ink-dark sm:mt-20 sm:py-2.5" />
    </section>
  )
}

export function GriffinAestheticsMarquee({ className }: { className?: string }) {
  return <Marquee items={marqueeItems} className={className} />
}
