'use client'

import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { formatCompactClinicHours, locations } from '@/data/site'
import { getClinicDirectionsHref } from '@/lib/routes'
import type { HomepageContent } from '@/lib/sanity/homepage'
import { Reveal } from '@/components/ui/Reveal'
import { ClinicCardPhoto } from '@/components/ui/ClinicCardPhoto'

/** "NW Calgary" from an address ending in a quadrant, otherwise just the city (e.g. "Cochrane"). */
function getArea(address: string, city: string) {
  const quadrant = address.match(/\b(NE|NW|SE|SW)\b/)?.[1]
  return quadrant ? `${quadrant} ${city}` : city
}

const carouselControlClass = 'grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-mint hover:text-ink disabled:bg-white disabled:text-ink/45 disabled:ring-1 disabled:ring-inset disabled:ring-ink/15'

type LocationsProps = {
  content?: HomepageContent['locations']
}

export function Locations({ content }: LocationsProps) {
  const [canScroll, setCanScroll] = useState({ previous: false, next: false })
  const railRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    function updateControls() {
      if (!rail) return
      setCanScroll({
        previous: rail.scrollLeft > 1,
        next: rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 1
      })
    }

    updateControls()
    const observer = new ResizeObserver(updateControls)
    observer.observe(rail)
    rail.addEventListener('scroll', updateControls, { passive: true })
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', updateControls)
    }
  }, [])

  function moveCarousel(direction: number) {
    const rail = railRef.current
    const firstCard = rail?.children[0]
    const secondCard = rail?.children[1]
    if (!rail || !firstCard || !secondCard) return
    const step = secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    rail.scrollBy({ left: step * direction, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  return (
    <section id="our-locations" aria-labelledby="our-locations-heading" className="scroll-mt-16 bg-cloud py-16 antialiased sm:py-24 lg:py-28">
      <div id="locations" className="mx-auto max-w-[1440px] scroll-mt-16 px-5 sm:px-10 lg:px-14">
        {/* Mobile: heading on its own line, then "View all" left and arrows right. Wider screens: one row. */}
        <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <h2 id="our-locations-heading" className="basis-full font-serif text-[clamp(2.25rem,4.4vw,3.5rem)] font-normal leading-[1.05] tracking-tight text-ink sm:basis-auto">
            {content?.heading || 'Our Locations'}
          </h2>
          <Link href="/locations" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-teal-text">
            View all clinics <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button type="button" aria-label="Previous clinic" aria-controls="clinic-carousel" disabled={!canScroll.previous} onClick={() => moveCarousel(-1)} className={carouselControlClass}>
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next clinic" aria-controls="clinic-carousel" disabled={!canScroll.next} onClick={() => moveCarousel(1)} className={carouselControlClass}>
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <ul ref={railRef} id="clinic-carousel" aria-label="Clinic locations" className="mt-6 grid snap-x snap-mandatory auto-cols-[87%] grid-flow-col gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-2rem)/3)] xl:auto-cols-[calc((100%-3rem)/4)]">
          {locations.map((location) => (
            <li key={location.slug} className="min-w-0 snap-start">
              <ClinicCard location={location} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ClinicCard({ location }: { location: (typeof locations)[number] }) {
  const iconButtonClass =
    'grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white'

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <ClinicCardPhoto location={location} sizes="(max-width: 639px) 85vw, 400px" />

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[13px] font-medium text-teal-text">{getArea(location.address, location.city)}</p>
        <h3 className="mt-1 font-serif text-[24px] font-normal leading-tight text-ink">{location.shortName}</h3>

        <div className="mt-3 text-sm leading-5 text-ink/80">
          <a href={getClinicDirectionsHref(location)} target="_blank" rel="noopener noreferrer" className="block text-ink underline decoration-ink/25 underline-offset-4 hover:text-teal-text">{location.address}</a>
          <dl aria-label="Clinic hours" className="mt-3 space-y-1">
            {location.hours.map(({ days, hours }) => (
              <div key={days} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-3">
                <dt className="font-medium">{days === 'Monday to Friday' ? 'Mon – Fri' : days}</dt>
                <dd>{formatCompactClinicHours(hours).replace('–', ' – ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <Link
            href={`/locations/${location.slug}`}
            aria-label={`View ${location.shortName} clinic`}
            className="group/btn mr-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm text-white no-underline transition-colors hover:bg-teal hover:text-ink-dark"
          >
            View clinic
            <ArrowRight size={15} className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
          </Link>
          <a href={`tel:${location.phone.replace(/\D/g, '')}`} data-location={location.slug} aria-label={`Call ${location.shortName} at ${location.phone}`} className={iconButtonClass}>
            <Phone size={16} aria-hidden="true" />
          </a>
          <a
            href={getClinicDirectionsHref(location)}
            data-location={location.slug}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Directions to ${location.shortName}, ${location.address}`}
            className={iconButtonClass}
          >
            <MapPin size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
