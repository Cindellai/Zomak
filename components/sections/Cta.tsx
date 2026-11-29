import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import type { HomepageContent } from '@/lib/sanity/homepage'

/**
 * Homepage closing call to action: a full-width rounded photo with a white card floating over its lower left.
 * On phones the card overlaps the lower edge and grows with its content.
 */
export function CTA({ content }: { content?: HomepageContent['finalCta'] }) {
  const heading = content?.heading || 'Care is close.\nYour next visit is simple.'

  return (
    <section className="bg-white p-2 sm:p-3">
      <div className="relative overflow-hidden rounded-[28px] bg-cloud lg:min-h-[640px]">
        <div className="relative h-[300px] sm:h-[420px] lg:absolute lg:inset-0 lg:h-auto">
          <Image
            src="/images/home-cta-griffin-road.webp"
            alt="Griffin Road Med Clinic sign and a staff member at reception"
            fill
            sizes="100vw"
            className="object-cover object-[58%_40%]"
          />
        </div>

        <div className="relative -mt-14 px-3 pb-3 sm:-mt-16 sm:px-4 sm:pb-4 lg:absolute lg:bottom-8 lg:left-8 lg:mt-0 lg:p-0 xl:bottom-10 xl:left-10">
          <div className="rounded-[22px] bg-white px-6 py-8 shadow-lg sm:px-10 sm:py-10 lg:max-w-[500px] lg:shadow-[0_24px_60px_rgba(18,26,30,0.18)]">
            <h2 className="font-serif text-[32px] font-normal leading-[1.1] tracking-tight text-ink sm:text-[40px]">
              {heading.split('\n').map((line, index) => (
                <span className="block" key={`${line}-${index}`}>{line}</span>
              ))}
            </h2>
            <p className="mt-4 text-[16px] leading-7 text-ink sm:text-[17px]">
              Reach out to any of our five clinics in Calgary and Cochrane, or send us a message, and our team will help you find the right care.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={content?.buttonHref || '/contact'}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-white no-underline transition-colors hover:bg-teal hover:text-ink-dark"
              >
                {content?.buttonLabel || 'Contact us'}
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} aria-hidden="true" />
              </Link>
              <Link href="/locations" className="inline-flex min-h-12 items-center text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-teal-text">
                Find a clinic
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
