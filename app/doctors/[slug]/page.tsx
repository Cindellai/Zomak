import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Fragment, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'

import { JsonLd } from '@/components/seo/JsonLd'
import { getProviderLocationLabels, providers, providerClinicalInterests, providerSeo } from '@/data/providers'
import type { Provider } from '@/data/providers'
import { locations } from '@/data/site'
import { absoluteUrl, pageMetadata } from '@/lib/seo'

type ProviderPageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return providers.map((provider) => ({ slug: provider.slug }))
}

export async function generateMetadata({ params }: ProviderPageProps) {
  const { slug } = await params
  const provider = providers.find((item) => item.slug === slug)

  if (!provider) {
    return {}
  }

  const seo = providerSeo[provider.slug]

  return pageMetadata({
    pathname: `/doctors/${provider.slug}`,
    title: getProviderPageTitle(provider),
    description: seo?.description || provider.description.split('\n')[0],
    image: provider.image || '/images/home-zomak-logo.jpg'
  })
}

export default async function ProviderPage({ params }: ProviderPageProps) {
  const { slug } = await params
  const provider = providers.find((item) => item.slug === slug)

  if (!provider) {
    notFound()
  }

  const affiliationLabels = getProviderLocationLabels(provider)
  const affiliatedClinics = affiliationLabels
    .map((label) => locations.find(({ shortName }) => label === `Zomak ${shortName}`))
    .filter((clinic): clinic is (typeof locations)[number] => Boolean(clinic))
  const clinicNote = provider.slug === 'izuchukwu-ezeh' ? 'Rotates across all five Zomak clinics' : ''
  const clinicalInterests = providerClinicalInterests[provider.slug] || []
  const bookingHref = provider.slug === 'izuchukwu-ezeh'
    ? '/services/internal-medicine#referral-process'
    : provider.slug === 'chika-olijo'
      ? '/services/pediatric-care#referral-process'
      : affiliatedClinics.length === 1
        ? `/locations/${affiliatedClinics[0].slug}`
        : '/locations#choose-clinic'
  const requiresReferral = provider.status === 'Referral Required'
  const bookingLabel = provider.slug === 'barrow' ? 'Contact Centre Street' : 'Book appointment'
  const bookingInstructions = getBookingInstructions(provider, affiliatedClinics[0]?.shortName)
  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: provider.name,
    url: absoluteUrl(`/doctors/${provider.slug}`),
    ...(provider.image ? { image: absoluteUrl(provider.image) } : {}),
    description: provider.description.split('\n')[0],
    jobTitle: provider.role,
    medicalSpecialty: provider.role,
    ...(provider.credentials
      ? {
          hasCredential: {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: provider.credentials
          }
        }
      : {}),
    worksFor: affiliatedClinics.map((clinic) => ({
      '@type': 'MedicalClinic',
      name: clinic.name,
      url: absoluteUrl(`/locations/${clinic.slug}`)
    }))
  }

  // Areas of care: desktop left column; directly under the header on phones.
  const areasOfCare = (
  <section aria-labelledby="areas-of-care-heading">
    <h2 id="areas-of-care-heading" className="font-serif text-[22px] font-normal">Areas of care</h2>
    {clinicalInterests.length > 0 ? (
      <ul className="mt-3 grid list-disc gap-2 pl-5 marker:text-teal">
        {clinicalInterests.map((interest) => (
          <li className="pl-1 text-[15px] leading-relaxed text-ink" key={interest}>{interest}</li>
        ))}
      </ul>
    ) : (
      <p className="mt-3 text-[15px] leading-relaxed text-ink">Approved clinical-interest information is forthcoming.</p>
    )}
  </section>
  )

  return (
    <section className="min-h-screen bg-white px-5 pb-20 pt-24 text-ink antialiased sm:px-10 sm:pb-24 sm:pt-24 lg:px-16">
      <JsonLd data={physicianSchema} />
      <div className="mx-auto max-w-[1200px]">
        <Link href="/doctors" className="inline-flex min-h-11 items-center gap-2 text-[14px] text-ink no-underline transition-colors hover:text-teal-text">
          <ArrowLeft size={17} aria-hidden="true" />
          Back to providers
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[380px_minmax(0,1fr)] xl:gap-20">
          {/* Biography */}
          <article className="min-w-0 lg:col-start-2 lg:row-start-1">
            <header>
              <p className="text-[15px] font-medium text-teal-text">{provider.role}</p>
              <h1 className="mt-2 font-serif text-[clamp(2.125rem,4vw,3rem)] font-normal leading-[1.08] tracking-tight">{provider.name}</h1>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink">
                {provider.credentials
                  ? provider.credentials.split(', ').map((credential, index, all) => (
                      // Each credential stays whole; the space after its separator is where lines may break.
                      <Fragment key={credential}>
                        <span className="whitespace-nowrap">
                          {credential}
                          {index < all.length - 1 && <span aria-hidden="true">&nbsp;·</span>}
                        </span>
                        {index < all.length - 1 && ' '}
                      </Fragment>
                    ))
                  : 'Verified credentials forthcoming'}
              </p>
              {/* Clinic and availability, said once each */}
              <div className="mt-7 space-y-3 text-[15px] leading-relaxed">
                <p className="flex items-start gap-2">
                  <MapPin size={16} className="mt-[3px] shrink-0 text-teal-text" aria-hidden="true" />
                  {affiliatedClinics.length >= 3 ? (
                    // Many clinics: one tidy line instead of a long wrapped list.
                    <Link href="/locations" className="text-ink underline decoration-ink/25 underline-offset-4 hover:text-teal-text">
                      {clinicNote || `All ${affiliatedClinics.length} Zomak clinics`}
                    </Link>
                  ) : (
                    <span>
                      {affiliatedClinics.map((clinic, index) => (
                        <span key={clinic.slug}>
                          {index > 0 && <span aria-hidden="true"> · </span>}
                          <Link href={`/locations/${clinic.slug}`} className="text-ink underline decoration-ink/25 underline-offset-4 hover:text-teal-text">
                            {affiliatedClinics.length === 1 ? `Zomak ${clinic.shortName}` : clinic.shortName}
                          </Link>
                        </span>
                      ))}
                    </span>
                  )}
                </p>
                {requiresReferral ? (
                  <p>
                    By referral only. Ask your healthcare provider or any Zomak clinic to send one.{' '}
                    <Link href={bookingHref} className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:text-teal-text">
                      How referrals work <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </p>
                ) : (
                  <p>{formatStatus(provider.status)}</p>
                )}
              </div>
            </header>

            <div className="mt-10 lg:hidden">{areasOfCare}</div>

            <div className="mt-10 space-y-5">
              {provider.description
                .split(/\n\s*\n/)
                .filter((paragraph) => !isAvailabilityLine(paragraph) && !paragraph.trim().startsWith('Certifications:'))
                .map((paragraph) => (
                  <BioBlock key={paragraph} text={paragraph} />
                ))}
            </div>

            {!requiresReferral && (
              <div className="mt-10">
                <p className="max-w-[60ch] text-[15px] leading-relaxed text-ink">{bookingInstructions}</p>
                <Link
                  href={bookingHref}
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-7 text-[15px] text-white no-underline transition-colors hover:bg-teal sm:w-auto"
                >
                  {bookingLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            )}
          </article>

          {/* Photo, clinic and areas of care (stays in view on desktop) */}
          <aside className="order-first min-w-0 lg:sticky lg:top-24 lg:order-none lg:col-start-1 lg:row-start-1 lg:self-start">
            <div className="aspect-square w-full overflow-hidden rounded-2xl bg-mint sm:aspect-[4/5] sm:max-w-[360px] lg:max-w-none">
              {provider.image ? (
                <img src={provider.image} alt={provider.name} className="h-full w-full object-cover object-top" />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-serif text-5xl text-teal-text" aria-label={`${provider.name} photo forthcoming`}>
                  {provider.name.split(' ').slice(1).map((part) => part[0]).join('')}
                </div>
              )}
            </div>

            <div className="mt-8 hidden lg:block">{areasOfCare}</div>
          </aside>
        </div>
      </div>
    </section>
  )
}

/**
 * Renders one bio paragraph with light structure: a short first line followed by more text becomes a
 * sub-heading, and lines starting with "•" or "-" become a proper list.
 */
function BioBlock({ text }: { text: string }) {
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)
  const isBullet = (line: string) => /^[•\-–]\s+/.test(line)
  const looksLikeHeading = lines.length > 1 && lines[0].length <= 40 && !/[.:,;!?]$/.test(lines[0]) && !isBullet(lines[0])

  const parts: ReactNode[] = []
  let bullets: string[] = []
  const flushBullets = () => {
    if (!bullets.length) return
    parts.push(
      <ul key={`list-${parts.length}`} className="list-disc space-y-1 pl-5 marker:text-teal">
        {bullets.map((item) => (
          <li key={item} className="pl-1">{item}</li>
        ))}
      </ul>
    )
    bullets = []
  }

  lines.forEach((line, index) => {
    if (isBullet(line)) {
      bullets.push(line.replace(/^[•\-–]\s+/, ''))
      return
    }
    flushBullets()
    if (index === 0 && looksLikeHeading) {
      parts.push(<h2 key="heading" className="font-serif text-[21px] font-normal leading-snug">{line}</h2>)
    } else {
      parts.push(<p key={`p-${index}`}>{line}</p>)
    }
  })
  flushBullets()

  return <div className="max-w-[68ch] space-y-2.5 text-[16px] leading-relaxed text-ink sm:text-[17px]">{parts}</div>
}

/** Bio sentences like "He is accepting patients." that only repeat the status line in the header. */
function isAvailabilityLine(paragraph: string) {
  const text = paragraph.trim()
  return (
    /^(Dr\. [\w-]+|He|She) is (currently |now )?accepting (new )?patients\.$/i.test(text) ||
    /^Patient acceptance is assessed .* case-by-case basis\.$/i.test(text)
  )
}

/** Plain-language status line (no badge). */
function formatStatus(status: string) {
  if (status === 'Accepting New Patients and Walk-ins') return 'Accepting new patients and walk-ins'
  if (status === 'Accepting New Patients') return 'Accepting new patients'
  if (status === 'Case-by-Case') return 'Accepting new patients case-by-case'
  if (status === 'Referral Required') return 'By referral only'
  return status
}

function getProviderPageTitle(provider: Provider) {
  const area = provider.slug === 'chika-olijo'
    ? 'Calgary'
    : provider.location === 'All Zomak Locations'
      ? 'Calgary and Cochrane'
      : provider.location.includes('Griffin Road')
        ? 'Cochrane'
        : provider.location.includes('Lewisburg')
          ? 'NE Calgary'
          : provider.location.includes('Fairview')
            ? 'SE Calgary'
            : provider.location.includes('Northmount')
              ? 'NW Calgary'
              : 'North Calgary'

  const intent = provider.slug === 'izuchukwu-ezeh'
    ? 'Internal Medicine by Referral'
    : provider.slug === 'chika-olijo'
      ? 'Pediatrician by Referral'
      : provider.slug === 'nwadike'
        ? 'Family Doctor and IRCC Panel Physician'
        : provider.status.startsWith('Accepting New Patients')
          ? 'Family Doctor Accepting New Patients'
          : 'Family Physician'

  return `${provider.name} | ${intent} in ${area} | Zomak`
}

function getBookingInstructions(provider: Provider, clinicName?: string) {
  if (provider.slug === 'izuchukwu-ezeh') {
    return 'Ask your healthcare provider or any Zomak clinic to send a referral. Dr. Ezeh sees patients at all five clinics. The clinic confirms the appointment location and time after reviewing your referral.'
  }

  if (provider.slug === 'chika-olijo') {
    return 'Ask your healthcare provider or any Zomak clinic to send a referral. Dr. Olijo sees patients at Northmount and Fairview.'
  }

  const clinic = clinicName || 'the physician’s clinic'
  if (provider.slug === 'barrow') {
    return `Contact ${clinic} to ask about appointment availability with Dr. Barrow.`
  }
  if (provider.status === 'Case-by-Case') {
    return `Contact ${clinic} to ask whether this physician is currently accepting patients and to confirm appointment availability.`
  }

  return `Contact ${clinic} to confirm new-patient registration and current appointment availability.`
}
