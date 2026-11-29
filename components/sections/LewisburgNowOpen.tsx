import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ScrollVideo } from '@/components/sections/ClinicVideo'
import { homeActionPrimary } from '@/components/ui/homeActionStyles'

export function LewisburgNowOpen() {
  return (
    <section className="w-full overflow-hidden bg-teal-soft px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 text-ink lg:grid-cols-[minmax(0,1fr)_minmax(560px,1.08fr)] lg:gap-14 xl:gap-20">
        <div className="flex max-w-[690px] flex-col items-start text-left">
          <h2 className="max-w-[690px] font-serif text-[40px] font-normal leading-[1.04] tracking-[-0.025em] text-ink sm:text-[48px] lg:text-[52px] xl:text-[54px]">
            <span className="text-teal-text">Now Open:</span>{' '}
            Zomak Medical Clinic Lewisburg
          </h2>
          <p className="mt-6 max-w-[620px] text-base leading-7 text-ink/80 sm:text-[18px] sm:leading-8">
            Our Lewisburg clinic is open and welcoming patients. Our team is here
            to provide reliable care for you and your family in a comfortable,
            modern clinic.
          </p>

          <div className="mt-8">
            <Link
              href="/locations/lewisburg"
              className={homeActionPrimary}
            >
              Explore Lewisburg
              <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-ink-dark shadow-[0_24px_60px_rgba(33,66,63,0.16)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 scale-110 bg-[url('/images/locations/lewisburg-reception.jpg')] bg-cover bg-center opacity-45 blur-2xl"
          />
          <div className="absolute inset-0 bg-ink-dark/35" />
          <ScrollVideo
            label="Inside Zomak Medical Clinic in Lewisburg"
            className="relative z-10 h-full w-full object-contain"
            loop
            poster="/images/locations/lewisburg-reception.jpg"
            src="/videos/lewisburg-homepage.mp4"
          />
        </div>
      </div>
    </section>
  )
}
