import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { clinicHours, formatCompactClinicHours, locations } from '@/data/site'

// Which clinics take walk-ins comes from each clinic's `walkIns` setting in data/site.ts.
const walkInClinics = locations.filter((location) => location.walkIns === 'accepted').map((location) => location.shortName)
const cities = [...new Set(locations.map((location) => location.city))].sort()

/** ["A", "B", "C"] → "A, B and C" */
function listNames(names: string[]) {
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0] ?? ''
}

const highlights = [
  `No appointment needed at ${listNames(walkInClinics)}, subject to daily capacity`,
  `Open weekdays ${formatCompactClinicHours(clinicHours[0].hours)} and Saturdays ${formatCompactClinicHours(clinicHours[1].hours)}`,
  'Walk-in care and family doctors under one roof',
  `${locations.length} clinics across ${listNames(cities)}`
]

/** Simple "we offer walk-ins" feature: short checklist and actions on the left, clinic photo on the right (photo first on phones). */
export function WalkInsAvailable() {
  return (
    <section aria-labelledby="walk-in-heading" className="bg-white px-5 py-16 text-ink sm:px-10 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-cloud lg:order-2">
          <Image
            src="/images/locations/zomak-reception-front-desk.jpg"
            alt="Three Zomak team members at the reception desk"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[60%_center]"
          />
        </Reveal>

        <Reveal delay={120}>
          <h2 id="walk-in-heading" className="text-balance font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] font-normal leading-[1.08] tracking-tight">
            Walk-ins welcome
          </h2>
          <p className="mt-4 max-w-[30rem] text-pretty text-base leading-relaxed text-ink sm:text-[17px]">
            Need to see a doctor today? Visit a Zomak walk-in clinic, no appointment required.
          </p>

          <ul className="mt-7 space-y-3.5">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3 text-[16px] leading-7 text-ink">
                <Check size={20} className="mt-1 shrink-0 text-teal-text" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/locations#walk-in-information"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white no-underline transition-colors hover:bg-teal hover:text-ink-dark"
            >
              Find a walk-in clinic
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="#our-locations" className="inline-flex min-h-12 items-center text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-teal-text">
              See hours &amp; locations
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
