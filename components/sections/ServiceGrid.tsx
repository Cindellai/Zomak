import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { services } from '@/data/site'
import type { HomepageContent } from '@/lib/sanity/homepage'
import { getServiceDetailHref } from '@/lib/routes'

export function ServiceGrid({
  content,
  serviceCards
}: {
  content?: HomepageContent['services']
  serviceCards?: HomepageContent['serviceCards']
}) {
  const getService = (title: string, placementIndex?: number) => {
    const placement = placementIndex === undefined ? undefined : content?.cards?.[placementIndex]
    const lookupTitle = placement?.title || title
    const cmsService = serviceCards?.find((service) => service.slug === placement?.slug || service.title === lookupTitle)
    const fallbackService = services.find((service) => service.slug === placement?.slug || service.title === lookupTitle) || services.find((service) => service.title === title) || (title === 'Zomak Home Care' ? services.find((service) => service.title === 'Respite Care') : undefined)

    return {
      slug: placement?.slug || cmsService?.slug || fallbackService?.slug,
      href: placement?.href,
      image: placement?.imageUrl || cmsService?.imageUrl || fallbackService?.image,
      displayTitle: placement?.displayTitle || placement?.title || title
    }
  }
  const serviceHref = (title: string, placementIndex?: number) => {
    const service = getService(title, placementIndex)
    return service.href || (service.slug ? getServiceDetailHref(service.slug) : '/services/family-practice')
  }
  const serviceImage = (title: string, placementIndex?: number) =>
    getService(title, placementIndex).image ||
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85'

  return (
    <section className="bg-white px-6 pb-16 pt-12 antialiased sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1280px] space-y-4">
        <div className="grid items-stretch gap-4 lg:grid-cols-2">
          {/* Left column: heading, two photo cards, Driver's Medical */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col justify-end pb-1 pt-4">
              <h2 className="font-serif text-[40px] font-normal leading-[1.05] tracking-tight text-ink sm:text-[48px] lg:text-[54px]">
                {(content?.heading || 'Zomak\nServices').split('\n').map((line, index) => <span className="block" key={`${line}-${index}`}>{line}</span>)}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <PhotoCard href={serviceHref('Pediatric Care', 0)} title={getService('Pediatric Care', 0).displayTitle} image={serviceImage('Pediatric Care', 0)} position="50% 25%" />
              <PhotoCard href={serviceHref("Women's Health Care", 1)} title={getService("Women's Health Care", 1).displayTitle} image={serviceImage("Women's Health Care", 1)} position="50% 30%" />
            </div>

            <Link
              href={serviceHref("Driver's Medical", 2)}
              className="group flex min-h-[150px] flex-1 items-end justify-between gap-4 rounded-3xl bg-mint/60 p-5 no-underline transition-colors duration-300 hover:bg-mint"
            >
              <h3 className={`${titleClass} text-ink`}>{getService("Driver's Medical", 2).displayTitle}</h3>
              <ArrowBadge tone="dark" />
            </Link>
          </div>

          {/* Right column: photo panel with two cards */}
          <div className="group/panel relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-ink-dark lg:min-h-full">
            <div
              className="absolute inset-0 bg-cover transition-transform duration-700 group-hover/panel:scale-105"
              style={{ backgroundImage: "url('/images/services/aesthetics-facial-treatment.jpg')", backgroundPosition: 'center 35%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-dark/75 via-ink-dark/10 to-transparent" />
            <div className="relative z-10 grid w-full gap-3 p-4 sm:grid-cols-2 sm:p-5">
              <PanelCard href={serviceHref('Internal Medicine Specialist Care', 3)} title={getService('Internal Medicine Specialist Care', 3).displayTitle} />
              <PanelCard href={serviceHref('Botox', 4)} title={getService('Botox', 4).displayTitle} />
            </div>
          </div>
        </div>

        {/* One row of four small square cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ColorCard href={serviceHref('Family Practice & Walk-in Care', 5)} title={getService('Family Practice & Walk-in Care', 5).displayTitle} description="Same-day visits and family doctors" tone="dark" />
          <PhotoCard square href={serviceHref('Zomak Home Care', 6)} title={getService('Zomak Home Care', 6).displayTitle} image="/images/services/home-care-hero-caregiver.jpg" position="center 40%" />
          <PhotoCard square href="/services/mens-health" title="Men’s Health" image="/images/services/mens-health-cycling.jpg" position="50% 25%" />
          <ColorCard href="/visa-medicals" title="Immigration & Visa Medicals" description="IRCC and international visa exams" tone="light" />
        </div>
      </div>
    </section>
  )
}

// Shared card styles so every card uses the same title size, radius, arrow and hover.
const titleClass = 'font-serif text-[20px] font-normal leading-tight sm:text-[21px]'

function ArrowBadge({ tone }: { tone: 'light' | 'dark' }) {
  return (
    <span
      className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1 group-hover:bg-teal group-hover:text-ink-dark ${
        tone === 'light' ? 'bg-white text-ink' : 'bg-ink text-white'
      }`}
    >
      <ArrowRight size={15} aria-hidden="true" />
    </span>
  )
}

/** Photo card with a dark fade, white title and arrow. `square` cards are used in the bottom row. */
function PhotoCard({ href, title, image, position, square = false }: { href: string; title: string; image: string; position: string; square?: boolean }) {
  return (
    <Link href={href} className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-ink-dark no-underline ${square ? 'aspect-[4/3] sm:aspect-[5/4]' : 'h-[160px]'}`}>
      <div className="absolute inset-0 bg-cover transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${image})`, backgroundPosition: position }} />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-dark/80 via-ink-dark/20 to-transparent" />
      <div className="relative z-10 flex items-end justify-between gap-3 p-4 sm:p-5">
        <h3 className={`${titleClass} text-white`}>{title}</h3>
        <ArrowBadge tone="light" />
      </div>
    </Link>
  )
}

/** Photo-free card: title and a short line bottom-left, same arrow and hover as the photo cards. */
function ColorCard({ href, title, description, tone }: { href: string; title: string; description: string; tone: 'dark' | 'light' }) {
  const dark = tone === 'dark'
  return (
    <Link
      href={href}
      className={`group flex min-h-[150px] flex-col justify-end gap-6 rounded-3xl p-5 no-underline transition-colors duration-300 sm:aspect-[5/4] sm:min-h-0 ${
        dark ? 'bg-ink-dark hover:bg-ink' : 'bg-teal-soft hover:bg-mint/70'
      }`}
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <h3 className={`${titleClass} ${dark ? 'text-white' : 'text-ink'}`}>{title}</h3>
          <p className={`mt-1.5 text-[14px] leading-snug ${dark ? 'text-white/85' : 'text-ink'}`}>{description}</p>
        </div>
        <ArrowBadge tone={dark ? 'light' : 'dark'} />
      </div>
    </Link>
  )
}

/** White card that sits on the photo panel. */
function PanelCard({ href, title }: { href: string; title: string }) {
  return (
    <Link href={href} className="group flex min-h-[120px] flex-col justify-between gap-4 rounded-3xl bg-white/95 p-4 no-underline shadow-sm backdrop-blur-md transition-colors hover:bg-white sm:p-6">
      <h3 className={`${titleClass} text-ink`}>{title}</h3>
      <div className="flex justify-end">
        <ArrowBadge tone="dark" />
      </div>
    </Link>
  )
}
