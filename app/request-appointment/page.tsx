import { AppointmentRequestForm } from '@/components/forms/AppointmentRequestForm'
import { locations } from '@/data/site'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  pathname: '/request-appointment',
  title: 'Request an Appointment | Zomak Medical',
  description: 'Request an appointment or family doctor registration at a Zomak clinic. The clinic team will call you to book a time.'
})

const clinics = locations.map(({ slug, shortName, phone }) => ({ slug, shortName, phone }))

export default async function RequestAppointmentPage({ searchParams }: { searchParams: Promise<{ clinic?: string }> }) {
  const { clinic } = await searchParams
  const defaultClinic = clinics.some((option) => option.slug === clinic) ? clinic : undefined

  return (
    <section className="bg-cloud px-5 pb-16 pt-24 text-ink sm:px-10 sm:pb-20 lg:px-16">
      <div className="mx-auto grid max-w-[1100px] gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <header>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,3.5rem)] font-normal leading-[1.05] tracking-tight">Request an appointment</h1>
          <p className="mt-4 text-[16px] leading-relaxed sm:text-[17px]">
            Looking for a family doctor or want to book a visit? Send a request and the clinic team will call you to book a
            time, usually within one business day. Your appointment is confirmed once the clinic calls you.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed">
            Prefer to talk now? Call your clinic directly:
          </p>
          <ul className="mt-2 space-y-1 text-[15px]">
            {clinics.map((option) => (
              <li key={option.slug}>
                Zomak {option.shortName}:{' '}
                <a className="underline decoration-ink/30 underline-offset-4 hover:text-teal-text" href={`tel:${option.phone.replace(/\D/g, '')}`} data-location={option.slug}>
                  {option.phone}
                </a>
              </li>
            ))}
          </ul>
        </header>
        <AppointmentRequestForm clinics={clinics} defaultClinic={defaultClinic} />
      </div>
    </section>
  )
}
