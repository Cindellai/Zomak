import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { locations } from '@/data/site'
import { centreStreetImmigrationAltPhone, centreStreetImmigrationAltPhoneHref, centreStreetImmigrationEmail, centreStreetImmigrationEmailHref } from '@/data/visa-medicals'
import { getClinicDirectionsHref } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({ pathname: '/contact', title: 'Contact Zomak Medical', description: 'Call, book, or find directions for Zomak Medical clinic locations.' })

const dayLabels: Record<string, string> = { 'Monday to Friday': 'Monday–Friday' }

/** "09:00" → "9:00 AM" */
function formatTime(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`
}

/** One line per day range, e.g. "Monday–Friday | 9:00 AM–6:00 PM". */
function formatHoursLine(entry: { days: string; opens?: string; closes?: string }) {
  const days = dayLabels[entry.days] ?? entry.days
  const time = entry.opens && entry.closes ? `${formatTime(entry.opens)}–${formatTime(entry.closes)}` : 'Closed'
  return { days, time }
}

function DetailRow({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-teal-text shadow-sm" aria-hidden="true">
        <Icon size={22} />
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="text-[13px] font-medium text-ink">{label}</p>
        <div className="mt-0.5 text-[15px] leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

const linkClass = 'underline decoration-ink/30 underline-offset-4 hover:text-teal-text'

export default function ContactPage() {
  return (
    <section className="bg-cloud px-5 pb-16 pt-24 text-ink sm:px-10 sm:pb-20 lg:px-16">
      <div className="mx-auto max-w-[1240px]">
        <header className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          <div>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,3.75rem)] font-normal leading-[1.05] tracking-tight">Contact Zomak</h1>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed sm:text-[17px]">
              Call your clinic to book a visit, ask about family doctor registration or check walk-in availability.
            </p>
            <Link
              href="/request-appointment"
              className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm text-white no-underline transition-colors hover:bg-teal hover:text-ink-dark"
            >
              Request an appointment
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
          <Image
            src="/images/locations/zomak-reception-front-desk.jpg"
            alt="Zomak front desk team at reception"
            width={2400}
            height={1350}
            sizes="(min-width: 1320px) 650px, (min-width: 1024px) 52vw, 100vw"
            className="aspect-[2/1] w-full rounded-2xl object-cover object-[60%_center]"
          />
        </header>

        <div id="clinics" className="mt-10 grid gap-4 sm:mt-12">
          {locations.map((location) => {
            const address = [location.address, location.city, location.province, location.postalCode].join(', ')
            const isCentreStreet = location.shortName === 'Centre Street'

            return (
              <article key={location.slug} className="rounded-2xl bg-white/70 p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-serif text-[26px] font-normal leading-tight sm:text-[30px]">Zomak {location.shortName}</h2>
                  <Link
                    href={`/locations/${location.slug}`}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm text-white no-underline transition-colors hover:bg-teal hover:text-ink-dark"
                  >
                    Book at {location.shortName}
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
                  <DetailRow icon={Phone} label="Contact">
                    {isCentreStreet ? (
                      <>
                        <a className={linkClass} href={`tel:${location.phone.replace(/\D/g, '')}`}>Clinic &amp; immigration medicals: {location.phone}</a>
                        <br />
                        {location.email && (
                          <>
                            <a className={linkClass} href={`mailto:${location.email}`}>General: {location.email}</a>
                            <br />
                          </>
                        )}
                        <a className={linkClass} href={centreStreetImmigrationEmailHref}>Immigration medicals: {centreStreetImmigrationEmail}</a>
                        <br />
                        <a className={linkClass} href={centreStreetImmigrationAltPhoneHref}>Immigration alternate line: {centreStreetImmigrationAltPhone}</a>
                      </>
                    ) : (
                      <>
                        <a className={linkClass} href={`tel:${location.phone.replace(/\D/g, '')}`}>{location.phone}</a>
                        {location.email && (
                          <>
                            <br />
                            <a className={`${linkClass} break-words`} href={`mailto:${location.email}`}>{location.email}</a>
                          </>
                        )}
                      </>
                    )}
                    {location.fax && <span className="block text-[14px]">Fax {location.fax}</span>}
                  </DetailRow>

                  <DetailRow icon={MapPin} label="Address">
                    <a className={`${linkClass} inline`} href={getClinicDirectionsHref(location)} target="_blank" rel="noopener noreferrer">
                      {address}
                      <ArrowUpRight size={14} className="ml-1 inline-block align-[-0.1em]" aria-hidden="true" />
                    </a>
                  </DetailRow>

                  <DetailRow icon={Clock3} label="Hours">
                    <ul className="space-y-0.5">
                      {location.hours.map((entry) => {
                        const { days, time } = formatHoursLine(entry)
                        return (
                          <li key={entry.days} className="text-[14px] sm:text-[15px]">
                            {days} <span className="text-ink/60" aria-hidden="true">|</span> <span className="whitespace-nowrap">{time}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </DetailRow>
                </div>

                {isCentreStreet && (
                  <div className="mt-4 flex flex-wrap gap-x-5 text-sm font-medium">
                    <Link className={`inline-flex min-h-11 items-center ${linkClass}`} href="/immigration-medical-exam-calgary">Book an IRCC medical</Link>
                    <Link className={`inline-flex min-h-11 items-center ${linkClass}`} href="/visa-medical-calgary">International visa medicals</Link>
                  </div>
                )}
              </article>
            )
          })}
        </div>
        <p className="mt-5 text-sm">Holiday hours may differ. Call your clinic to confirm.</p>
      </div>
    </section>
  )
}
