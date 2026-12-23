import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Clock3, MapPin, Phone } from 'lucide-react'
import { Fragment } from 'react'

import { LocationCareCta } from '@/components/sections/LocationCareCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { LiveWalkInStatusBanner } from '@/components/sections/LiveWalkInStatusBanner'
import { GriffinRoadGallery } from '@/components/sections/GriffinRoadGallery'
import { ClinicVideo, ScrollVideo } from '@/components/sections/ClinicVideo'
import { LocationProviders } from '@/components/sections/LocationProviders'
import { LocationServicesCarousel } from '@/components/sections/LocationServicesCarousel'
import { getProviderLocationLabels, providers } from '@/data/providers'
import { formatCompactClinicHours, getServiceCategorySlug, locations, services } from '@/data/site'
import { centreStreetImmigrationAltPhone, centreStreetImmigrationAltPhoneHref, centreStreetImmigrationEmail, centreStreetImmigrationEmailHref } from '@/data/visa-medicals'
import { getClinicDirectionsHref } from '@/lib/routes'
import { getEditableWalkInStatus, getLiveWalkInStatus } from '@/lib/sanity/walkIns'
import { absoluteUrl, pageMetadata } from '@/lib/seo'

// Walk-in section photo per clinic, chosen so it differs from the hero photo at the top of the page.
const walkInImages: Record<string, { src: string; alt: string; position?: string }> = {
  'griffin-road-medical-clinic': { src: '/images/locations/griffin-road-hero.jpg', alt: 'Griffin Road Med Clinic sign at the reception desk' },
  'centre-street-north-medical-clinic': { src: '/images/locations/centre-street-hero.jpg', alt: 'Centre Street North Medical Clinic storefront with a Family Practice & Walk-in Clinic sign' },
  lewisburg: { src: '/images/locations/lewisburg-exterior.jpg', alt: 'Exterior of Zomak Medical Clinic Lewisburg' },
  northmount: { src: '/images/locations/northmount-sign.jpg', alt: 'Zomak Medical Clinic sign at the Northmount clinic', position: '30% center' },
  fairview: { src: '/images/services/pediatric-care-hero.jpg', alt: 'Clinician and young patient giving each other a high five' }
}

const shortDayLabels: Record<string, string> = { 'Monday to Friday': 'Mon–Fri', Saturday: 'Sat', Sunday: 'Sun' }

type LocationPageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }))
}

export async function generateMetadata({ params }: LocationPageProps) {
  const { slug } = await params
  const location = locations.find((item) => item.slug === slug)

  if (!location) {
    return {}
  }

  return pageMetadata({ pathname: `/locations/${location.slug}`, title: location.pageTitle, description: location.metaDescription, image: location.heroImageUrl })
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params
  const location = locations.find((item) => item.slug === slug)

  if (!location) {
    notFound()
  }

  const [editableLocation, liveWalkIn] = await Promise.all([
    getEditableWalkInStatus(location.slug),
    getLiveWalkInStatus(location.slug)
  ])
  const hasTourPhoto = ['centre-street-north-medical-clinic', 'griffin-road-medical-clinic', 'northmount'].includes(slug)
  const clinic = {
    ...location,
    ...Object.fromEntries(Object.entries(editableLocation || {}).filter(([, value]) => value !== undefined && value !== null && value !== '')),
    services: editableLocation?.services?.length ? editableLocation.services : location.services,
    heroImageUrl: hasTourPhoto ? location.heroImageUrl : editableLocation?.heroImageUrl || location.heroImageUrl,
    heroImageAlt: hasTourPhoto ? location.heroImageAlt : editableLocation?.heroImageAlt || location.heroImageAlt,
    philosophy: editableLocation?.philosophy
  }
  const displayClinicName = removeTitleDash(clinic.name)
  const isCentreStreet = clinic.shortName === 'Centre Street'
  const clinicPhoneHref = `tel:${clinic.phone.replace(/\D/g, '')}`
  const appointmentHref = `/request-appointment?clinic=${clinic.slug}`

  const listedServiceTitles = new Set(clinic.services)
  const relatedServices = services
    .filter((service) => {
      if (['visa-medical-experts', 'panel-physician-appointments'].includes(service.slug)) {
        return isCentreStreet
      }
      if (getServiceCategorySlug(service.category) === 'aesthetics' && clinic.slug !== 'griffin-road-medical-clinic') {
        return false
      }
      if (getServiceCategorySlug(service.category) === 'pediatric-care' && !['northmount', 'fairview'].includes(clinic.slug)) {
        return false
      }
      return listedServiceTitles.has(service.title)
    })
    .map((service) => {
      const image = getUpdatedServiceCardImage(service.title, service.image)
      if (service.slug === 'panel-physician-appointments') {
        return { ...service, image, title: 'Book an IRCC medical', href: '/immigration-medical-exam-calgary' }
      }
      if (service.slug === 'visa-medical-experts') {
        return { ...service, image, title: 'International visa medicals', href: '/visa-medical-calgary' }
      }
      return { ...service, image }
    })

  const providerLocationKey = `Zomak ${clinic.shortName}`
  const locationProviders = providers.filter(
    (provider) => getProviderLocationLabels(provider).includes(providerLocationKey)
  )
  const heroImageStyle = {
    backgroundImage: `url('${clinic.heroImageUrl}')`,
    backgroundPosition: clinic.slug === 'lewisburg' ? '25% center' : 'center'
  }

  const mapQuery = encodeURIComponent(
    [clinic.address, clinic.city, clinic.province, clinic.postalCode]
      .filter(Boolean)
      .join(', ')
  )
  const directionsUrl = getClinicDirectionsHref(clinic)
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`
  const locationSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: displayClinicName,
    url: absoluteUrl(`/locations/${clinic.slug}`),
    image: absoluteUrl(clinic.heroImageUrl),
    description: clinic.introduction,
    telephone: clinic.phone,
    faxNumber: clinic.fax,
    ...(clinic.email ? { email: clinic.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinic.address,
      addressLocality: clinic.city,
      addressRegion: clinic.province,
      postalCode: clinic.postalCode,
      addressCountry: 'CA'
    },
    openingHoursSpecification: clinic.hours.flatMap((entry) => 'opens' in entry ? [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: entry.dayOfWeek,
      opens: entry.opens,
      closes: entry.closes
    }] : []),
    hasMap: directionsUrl,
    parentOrganization: {
      '@type': 'MedicalOrganization',
      name: 'Zomak Medical',
      url: absoluteUrl('/')
    }
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: clinic.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  }

  return (
    <section className="bg-white pt-16 text-ink">
      <JsonLd data={locationSchema} />
      <JsonLd data={faqSchema} />
      <LiveWalkInStatusBanner
        slug={clinic.slug}
        initial={liveWalkIn}
        href={directionsUrl}
        actionLabel="Directions"
        phone={clinic.phone}
      />
      <header className="grid overflow-hidden bg-white lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-2">
        <div className="relative z-0 aspect-[4/3] bg-[#333333] sm:aspect-[16/9] lg:aspect-auto lg:min-h-0 lg:w-[calc(100%+72px)]">
          <div
            aria-label={clinic.heroImageAlt || 'Bright medical clinic interior'}
            className="absolute inset-0 bg-cover"
            role="img"
            style={heroImageStyle}
          />
        </div>

        <div className="relative z-10 -mt-6 rounded-t-[28px] bg-white px-5 pb-12 pt-8 sm:-mt-8 sm:rounded-t-[38px] sm:px-10 sm:py-14 lg:mt-0 lg:flex lg:items-center lg:rounded-l-[72px] lg:rounded-r-none lg:px-12 lg:py-10 xl:px-16">
          <div className="mx-auto w-full max-w-[720px]">
            <h1 className="text-balance font-serif text-[30px] font-normal leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px] lg:text-[40px] xl:text-[44px]">
              {clinic.h1}
            </h1>
            <p className="mt-4 max-w-[680px] text-[15px] leading-relaxed text-ink sm:mt-5 sm:text-[16px]">
              {clinic.introduction}
            </p>

            {/* Phones: compact icon list. Tablet/desktop: the two-column hours + contact block below. */}
            <ul className="mt-6 space-y-4 border-t border-ink/10 pt-5 text-[15px] leading-snug sm:hidden">
              <li className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-[3px] shrink-0 text-teal-text" aria-hidden="true" />
                <a className="underline decoration-ink/25 underline-offset-4" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                  {[keepUnitTogether(clinic.address), clinic.city, clinic.province, clinic.postalCode].filter(Boolean).join(', ')}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock3 size={17} className="mt-[3px] shrink-0 text-teal-text" aria-hidden="true" />
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
                  {clinic.hours.map((item) => (
                    <Fragment key={item.days}>
                      <dt className="whitespace-nowrap font-medium">{shortDayLabels[item.days] ?? item.days}:</dt>
                      <dd>{formatCompactClinicHours(item.hours)}</dd>
                    </Fragment>
                  ))}
                </dl>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={17} className="mt-[3px] shrink-0 text-teal-text" aria-hidden="true" />
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
                  <dt className="whitespace-nowrap font-medium">Phone:</dt>
                  <dd><a className="whitespace-nowrap underline decoration-ink/25 underline-offset-4" href={clinicPhoneHref}>{clinic.phone}</a></dd>
                  {isCentreStreet && (
                    <>
                      <dt className="whitespace-nowrap font-medium">Immigration:</dt>
                      <dd>
                        <a className="break-words underline decoration-ink/25 underline-offset-4" href={centreStreetImmigrationEmailHref}>{centreStreetImmigrationEmail}</a>
                        <br />
                        Alternate: <a className="whitespace-nowrap underline decoration-ink/25 underline-offset-4" href={centreStreetImmigrationAltPhoneHref}>{centreStreetImmigrationAltPhone}</a>
                      </dd>
                    </>
                  )}
                  {clinic.email && (
                    <>
                      <dt className="whitespace-nowrap font-medium">Email:</dt>
                      <dd><a className="break-words underline decoration-ink/25 underline-offset-4" href={`mailto:${clinic.email}`}>{clinic.email}</a></dd>
                    </>
                  )}
                  {clinic.fax && (
                    <>
                      <dt className="whitespace-nowrap font-medium">Fax:</dt>
                      <dd className="whitespace-nowrap">{clinic.fax}</dd>
                    </>
                  )}
                </dl>
              </li>
            </ul>

            {/* Hours only need a narrow column; Contact takes the rest so the street address fits on one line. */}
            <div className="mt-6 hidden gap-x-12 gap-y-6 border-t border-ink/10 pt-6 text-[15px] leading-relaxed sm:grid sm:grid-cols-[auto_minmax(0,1fr)]">
              <div id="clinic-hours" className="scroll-mt-24">
                <h2 className="font-serif text-[22px] font-normal">Clinic hours</h2>
                <dl className="mt-3 space-y-1.5">
                  {clinic.hours.map((item) => (
                    <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-3" key={item.days}>
                      <dt className="font-medium text-ink">{item.days === 'Monday to Friday' ? 'Mon–Fri' : item.days}</dt>
                      <dd>{formatCompactClinicHours(item.hours)}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h2 className="font-serif text-[22px] font-normal">Contact</h2>
                <dl className="mt-3 space-y-1.5">
                  <div className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-x-3">
                    <dt className="font-medium text-ink">Phone</dt>
                    <dd><a className="underline decoration-ink/25 underline-offset-4 hover:text-teal-text" href={clinicPhoneHref}>{clinic.phone}</a></dd>
                  </div>
                  {isCentreStreet && (
                    <div className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-x-3">
                      <dt className="font-medium text-ink">Immigration</dt>
                      <dd>
                        <a className="break-words underline decoration-ink/25 underline-offset-4 hover:text-teal-text" href={centreStreetImmigrationEmailHref}>{centreStreetImmigrationEmail}</a>
                        <br />
                        Alternate: <a className="underline decoration-ink/25 underline-offset-4 hover:text-teal-text" href={centreStreetImmigrationAltPhoneHref}>{centreStreetImmigrationAltPhone}</a>
                      </dd>
                    </div>
                  )}
                  {clinic.email && (
                    <div className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-x-3">
                      <dt className="font-medium text-ink">Email</dt>
                      <dd><a className="break-words underline decoration-ink/25 underline-offset-4 hover:text-teal-text" href={`mailto:${clinic.email}`}>{clinic.email}</a></dd>
                    </div>
                  )}
                  {clinic.fax && (
                    <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-3">
                      <dt className="font-medium text-ink">Fax</dt>
                      <dd>{clinic.fax}</dd>
                    </div>
                  )}
                  <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-3">
                    <dt className="font-medium text-ink">Address</dt>
                    <dd>
                      <a className="underline decoration-ink/25 underline-offset-4 hover:text-teal-text" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                        {keepUnitTogether(clinic.address)}<br />
                        {[clinic.city, clinic.province, clinic.postalCode].filter(Boolean).join(', ')}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-ink/10 pt-6">
              <Link
                href={appointmentHref}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm text-white no-underline transition-colors hover:bg-teal hover:text-ink-dark"
              >
                Request an appointment
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a
                href={clinicPhoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-5 text-sm text-ink no-underline transition-colors hover:border-teal hover:text-teal-text"
              >
                <Phone size={15} aria-hidden="true" />
                Call {clinic.phone}
              </a>
            </div>
          </div>
        </div>
      </header>

      <LocationServicesCarousel services={relatedServices} title="Services at this clinic" />
      <SpecialistReferrals phone={clinic.phone} phoneHref={clinicPhoneHref} />
      <LocationProviders providers={locationProviders} />
      {clinic.slug === 'griffin-road-medical-clinic' && (
        <>
          <GriffinRoadGallery />
          <ClinicVideo
            label="Video tour of Zomak Medical Clinic on Griffin Road"
            poster={location.heroImageUrl}
            src="/videos/griffin-road-clinic.mp4"
          />
        </>
      )}
      {clinic.slug === 'lewisburg' && (
        <LewisburgVideoTour />
      )}
      {clinic.slug === 'northmount' && (
        <ClinicVideo
          label="Video tour of Zomak Medical Clinic in Northmount"
          poster={location.heroImageUrl}
          src="/videos/northmount-clinic.mp4"
        />
      )}
      {clinic.slug === 'centre-street-north-medical-clinic' && (
        <ClinicVideo
          label="Video tour of Zomak Medical Clinic on Centre Street North"
          poster={location.heroImageUrl}
          src="/videos/centre-street-clinic.mp4"
        />
      )}
      {clinic.slug === 'fairview' && (
        <ClinicVideo
          label="Video tour of Zomak Medical Clinic in Fairview"
          poster="/images/locations/fairview-hero.jpg"
          src="/videos/fairview-clinic.mp4"
        />
      )}
      <LocationMapAndFaq
        clinicName={displayClinicName}
        directionsUrl={directionsUrl}
        faqs={clinic.faqs}
        mapEmbedUrl={mapEmbedUrl}
      />
      <LocationCareCta
        clinicName={displayClinicName}
        phone={clinic.phone}
        appointmentHref={appointmentHref}
        image={(walkInImages[clinic.slug] ?? { src: clinic.heroImageUrl }).src}
        imageAlt={(walkInImages[clinic.slug] ?? { alt: clinic.heroImageAlt }).alt ?? clinic.heroImageAlt}
        imagePosition={walkInImages[clinic.slug]?.position}
      />
    </section>
  )
}

function SpecialistReferrals({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  return (
    <section id="specialist-referrals" className="scroll-mt-24 bg-white px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px] rounded-2xl bg-teal-soft px-6 py-8 sm:px-10 sm:py-10 lg:flex lg:items-center lg:justify-between lg:gap-16">
        <h2 className="max-w-[560px] font-serif text-[26px] font-normal leading-[1.2] text-ink sm:text-[32px]">
          Pediatric care and internal medicine require a referral
        </h2>
        <p className="mt-4 max-w-[480px] text-[17px] leading-8 text-ink lg:mt-0">
          Your doctor can fax the referral to <span className="font-medium">403-538-6747</span>. For more information, call the clinic at{' '}
          <a href={phoneHref} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-teal-text">{phone}</a>.
        </p>
      </div>
    </section>
  )
}

function LocationMapAndFaq({
  clinicName,
  directionsUrl,
  faqs,
  mapEmbedUrl
}: {
  clinicName: string
  directionsUrl: string
  faqs: { question: string; answer: string }[]
  mapEmbedUrl: string
}) {
  return (
    <section id="location-details" className="scroll-mt-24 border-t border-[#333333]/10 bg-[#F4F6F7] px-5 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-14">
        <div className="lg:pt-2">
          <h2 className="font-serif text-[34px] font-normal leading-tight text-[#333333] sm:text-[42px]">
            Before you visit
          </h2>
          <p className="mt-3 max-w-[480px] text-[16px] leading-7 text-[#333333]/65">
            Quick answers about visiting this clinic.
          </p>
          <div className="mt-7 divide-y divide-[#333333]/12 border-y border-[#333333]/12">
            {faqs.map((item) => (
              <details className="group py-5" key={item.question}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-[16px] font-medium leading-7 text-[#333333] marker:content-none">
                  <span>{item.question}</span>
                  <span className="mt-0.5 text-xl font-light leading-none text-[#247F7A] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#333333]/70">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[24px] border border-[#333333]/10 bg-white shadow-sm">
          <div className="overflow-hidden">
            <iframe
              className="h-[380px] w-full border-0 sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={mapEmbedUrl}
              title={`Map showing ${clinicName}`}
            />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-[#333333]/10 px-5 py-4 sm:px-6">
            <p className="text-sm text-[#333333]/65">Find the clinic and plan your route.</p>
            <a
              className="shrink-0 text-sm font-medium text-[#333333] underline decoration-[#333333]/25 underline-offset-4 transition hover:text-[#2AA7A1]"
              href={directionsUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function removeTitleDash(title: string) {
  return title.replace(/\s+[—-]\s+/g, ' ')
}

function getUpdatedServiceCardImage(title: string, fallback: string) {
  const updatedImages: Record<string, string> = {
    'Visa Medical Experts': 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80',
    'Medical Piercings': 'https://images.unsplash.com/photo-1684439673105-63d343532f0b?auto=format&fit=crop&w=1600&q=85',
    'Pediatric Care': '/images/services/pediatric-care-hero.jpg',
    "Women's Health Care": '/images/services/womens-health-group-hero.jpg',
    'Family Practice & Walk-in Care': '/images/services/family-practice-hero.png',
    'Internal Medicine Specialist Care': '/images/services/internal-medicine-hero-v2.jpg',
    Botox: '/images/aesthetics-botox-treatment.jpg',
    Fillers: '/images/aesthetics-fillers.jpg',
    'PRP Treatment for Hair and Facials': '/images/aesthetics-prp-treatment.jpg',
    'Vampire Breast Lift': '/images/aesthetics-vampire-breast-lift.jpg',
    'Vampire Wing Lift': '/images/aesthetics-vampire-wing-lift.jpg'
  }

  return updatedImages[title] || fallback
}

function LewisburgVideoTour() {
  return (
    <section className="bg-white py-8 sm:px-10 sm:py-16 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 max-w-[720px] px-5 sm:mb-10 sm:px-0">
          <h2 className="font-serif text-[32px] font-normal leading-tight text-[#333333] sm:text-[42px]">
            Take a look around our clinic
          </h2>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <ScrollVideo
            label="Video tour of Zomak Medical Clinic Lewisburg"
            className="mx-auto block aspect-[9/16] max-h-[720px] w-full max-w-[405px] bg-ink object-cover sm:rounded-[20px] sm:shadow-sm lg:h-full"
            poster="/images/locations/lewisburg-reception.jpg"
            src="/videos/lewisburg-tour-2.mp4"
          />
          <div className="mx-5 min-h-[360px] overflow-hidden rounded-[20px] bg-[#F4F6F7] sm:mx-0 lg:min-h-[620px]">
            <img
              src="/images/locations/lewisburg-reception.jpg"
              alt="Waiting area inside Zomak Medical Clinic Lewisburg"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Joins "Unit 220" / "Suite 5" / "#101" with a non-breaking space so the number never wraps away from its label. */
function keepUnitTogether(address: string) {
  return address.replace(/\b(Unit|Suite|Bay|#)\s+(?=\S)/gi, '$1 ')
}
