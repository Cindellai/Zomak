import Link from 'next/link'

import { AppointmentRequestForm } from '@/components/forms/AppointmentRequestForm'
import { locations } from '@/data/site'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  pathname: '/request-appointment',
  title: 'Request an Appointment | Zomak Medical',
  description: 'Request an appointment or family doctor registration at a Zomak clinic. The clinic team will call you to book a time.'
})

const steps = [
  'Choose your clinic and tell us what you need.',
  'The clinic team calls you, usually within one business day.',
  'Together you pick a time. Your appointment is confirmed on that call.'
]

const clinics = locations.map(({ slug, shortName, phone }) => ({ slug, shortName, phone }))

export default async function RequestAppointmentPage({ searchParams }: { searchParams: Promise<{ clinic?: string }> }) {
  const { clinic } = await searchParams
  const defaultClinic = clinics.some((option) => option.slug === clinic) ? clinic : undefined

  return (
    <section className="bg-cloud px-5 pb-16 pt-24 text-ink sm:px-10 sm:pb-20 lg:px-16">
      <div className="mx-auto grid max-w-[1100px] gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <header>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,3.5rem)] font-normal leading-[1.1] tracking-tight">Request an appointment</h1>
          <p className="mt-5 text-[17px] leading-[1.7]">
            Looking for a family doctor or want to book a visit? Send a request and the clinic team will call you to find a
            time that works.
          </p>

          <h2 className="mt-10 font-serif text-[24px] font-normal">What happens next</h2>
          <ol className="mt-4 space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3.5 text-[16px] leading-relaxed">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-teal-soft text-[14px] font-medium text-teal-text" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-10 border-t border-ink/10 pt-6 text-[15px] leading-relaxed">
            Prefer to call?{' '}
            <Link className="underline decoration-ink/30 underline-offset-4 hover:text-teal-text" href="/contact">
              Find your clinic’s phone number
            </Link>
            .
          </p>
        </header>
        <AppointmentRequestForm clinics={clinics} defaultClinic={defaultClinic} />
      </div>
    </section>
  )
}
