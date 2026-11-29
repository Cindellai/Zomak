import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react'

import { formatCompactClinicHours, locations } from '@/data/site'
import { getClinicDirectionsHref } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'
import { ClinicCardPhoto } from '@/components/ui/ClinicCardPhoto'

export const metadata = pageMetadata({ pathname: '/locations', title: 'Clinic Locations in Calgary and Cochrane | Zomak Medical', description: 'Compare hours, phone numbers and directions for Zomak clinics in Calgary and Cochrane. Choose a location for walk-in care or family practice.', image: '/images/locations/lewisburg-exterior.jpg' })

function formatLocationAddress(location: (typeof locations)[number]) {
  return [location.address, [location.city, location.province, location.postalCode].filter(Boolean).join(', ')].filter(Boolean).join(', ')
}

const detailLinkClass = 'underline decoration-ink/25 underline-offset-4 hover:text-teal-text'

export default function LocationsPage() {
  return (
    <section id="choose-clinic" className="min-h-screen scroll-mt-24 bg-white px-5 pb-20 pt-28 text-ink antialiased sm:px-10 sm:pb-24 lg:px-16">
      <div className="mx-auto max-w-[1240px]">
        <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.5rem)] font-normal leading-[1.05] tracking-tight">Find a Zomak location</h1>

        <ul id="walk-in-information" className="mt-8 grid scroll-mt-24 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {locations.map((location) => (
            <li key={location.slug}>
              <article className="flex h-full flex-col rounded-2xl bg-cloud p-6 sm:p-7">
                <ClinicCardPhoto
                  location={location}
                  sizes="(max-width: 767px) 90vw, (max-width: 1279px) 45vw, 360px"
                  className="mb-5 rounded-xl"
                />
                <h2 className="font-serif text-[26px] font-normal leading-tight">
                  <Link href={`/locations/${location.slug}`} className="text-ink no-underline transition-colors hover:text-teal-text">
                    Zomak {location.shortName}
                  </Link>
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed">{location.summary}</p>

                <div className="mt-5 flex items-start gap-2.5 text-[15px] leading-relaxed">
                  <MapPin size={17} className="mt-[3px] shrink-0 text-teal-text" aria-hidden="true" />
                  <a
                    href={getClinicDirectionsHref(location)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Directions to ${formatLocationAddress(location)} (opens Google Maps)`}
                    className={detailLinkClass}
                  >
                    {formatLocationAddress(location)}
                    <ArrowUpRight size={13} className="ml-1 inline-block align-[-0.1em]" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-4 flex items-start gap-2.5 text-sm leading-5 text-ink/80">
                  <Clock3 size={17} className="mt-0.5 shrink-0 text-teal-text" aria-hidden="true" />
                  <dl aria-label="Clinic hours" className="min-w-0 flex-1 space-y-1">
                    {location.hours.map(({ days, hours }) => (
                      <div key={days} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-2">
                        <dt className="font-medium">{days === 'Monday to Friday' ? 'Mon–Fri' : days}</dt>
                        <dd>{formatCompactClinicHours(hours)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
                  {location.phone && (
                    <a
                      href={`tel:${location.phone.replace(/\D/g, '')}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm text-white no-underline transition-colors hover:bg-teal hover:text-ink-dark"
                    >
                      <Phone size={15} aria-hidden="true" /> Call {location.phone}
                    </a>
                  )}
                  <Link href={`/locations/${location.slug}`} aria-label={`View clinic: Zomak ${location.shortName}`} className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink no-underline hover:text-teal-text">
                    View clinic <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
