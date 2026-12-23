import Link from 'next/link'

export function LocationCareCta({
  clinicName,
  phone,
  appointmentHref,
  image,
  imageAlt,
  imagePosition = 'center'
}: {
  clinicName: string
  phone: string
  appointmentHref: string
  image: string
  imageAlt: string
  imagePosition?: string
}) {
  return (
    <section className="border-y border-[#333333]/10 bg-white">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center px-7 py-12 sm:px-10 lg:px-14 lg:py-16 xl:px-16">
            <div className="h-[92px] w-[92px] overflow-hidden bg-white">
              <img
                src="/images/zomak-logo-transparent.png"
                alt="Zomak Medical Clinic logo"
                className="h-full w-full scale-[1.04] object-contain"
              />
            </div>

            <h2
              className="mt-8 max-w-[520px] font-serif text-[40px] font-normal leading-[1.05] text-[#333333] sm:text-[50px] lg:text-[56px]"
            >
              Care for you and your family
            </h2>

            <p className="mt-6 max-w-[500px] text-[16px] leading-7 text-[#333333]/72">
              {clinicName} brings family medicine, walk-in visits and everyday health care together in one place.
              Our doctors and team are here for check-ups, new concerns and ongoing care, close to home.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={appointmentHref}
                className="inline-flex min-h-12 min-w-[220px] items-center justify-center rounded-full bg-[#333333] px-7 py-3 text-sm font-medium text-white no-underline transition hover:bg-teal hover:text-ink-dark"
              >
                Request an appointment
              </Link>
              <a
                href={`tel:${phone.replace(/\D/g, '')}`}
                aria-label={`Call ${clinicName} at ${phone}`}
                className="inline-flex min-h-12 min-w-[180px] items-center justify-center rounded-full border border-[#333333]/20 px-7 py-3 text-sm font-medium text-[#333333] no-underline transition hover:border-teal hover:text-teal-text"
              >
                Call {phone}
              </a>
            </div>
          </div>

          <div className="p-5 sm:p-7 lg:py-10 lg:pl-0 lg:pr-10">
            <div className="h-full min-h-[360px] overflow-hidden rounded-[24px] lg:min-h-[580px]">
              <img
                src={image}
                alt={imageAlt}
                className="h-full w-full object-cover"
                style={{ objectPosition: imagePosition }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
