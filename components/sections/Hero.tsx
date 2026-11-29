import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { HeroClinicPicker } from '@/components/sections/HeroClinicPicker'
import { clinicOptions } from '@/lib/clinicNavigation'

export function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate z-10 flex min-h-[460px] flex-col justify-end bg-ink-dark text-white sm:min-h-[500px] lg:min-h-[max(34rem,calc(100svh-6rem))] lg:justify-center"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] px-6 pb-8 pt-[19rem] sm:px-10 sm:pb-12 sm:pt-80 lg:justify-end lg:px-12 lg:py-20 xl:px-16 2xl:max-w-[1520px]">
        <div className="w-full max-w-[31rem] lg:w-[44%] lg:max-w-[36rem]">
          <h1 id="home-hero-heading" className="animate-rise max-w-[15ch] text-balance font-serif text-[30px] font-normal leading-[1.1] [text-shadow:0_1px_18px_rgba(18,26,30,0.7)] sm:text-[clamp(2rem,4.5vw,3rem)] lg:[text-shadow:0_2px_24px_rgba(18,26,30,0.6)] tracking-tight lg:max-w-none lg:text-[clamp(2.25rem,3.2vw,3.25rem)]">
            Walk-In Clinics and Family Doctors Across Calgary and Cochrane
          </h1>
          <p className="animate-rise mt-5 max-w-[27rem] text-pretty text-[15px] leading-relaxed text-white/90 [animation-delay:150ms] [text-shadow:0_1px_10px_rgba(18,26,30,0.6)] lg:[text-shadow:none] sm:text-base lg:max-w-[32rem] lg:text-[17px]">
            Find a Zomak clinic near you. Compare hours and locations or see which family doctors are accepting new patients.
          </p>
          {/* Walk-in capacity is already covered by the banner above the nav, so the hero stays to two clear actions. */}
          <div className="animate-rise mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 [animation-delay:300ms] lg:mt-8">
            <HeroClinicPicker clinics={clinicOptions} />
            <Link href="/doctors?filter=accepting-new-patients#provider-directory" className="group inline-flex min-h-12 items-center gap-1.5 text-sm font-medium text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
              Find a family doctor
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Photo fills the whole hero on every screen size; text sits on top of it. */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/locations/lewisburg-hero.jpg"
          alt="Lewisburg reception desk and Zomak Medical Clinic sign"
          fill
          priority
          sizes="100vw"
          className="animate-settle object-cover object-[18%_12%] sm:object-[center_20%] lg:object-[center_10%]"
        />
        {/* Mobile/tablet: smooth bottom-to-top fade so the text stays readable while the clinic shows above it. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(to top, rgba(18,26,30,0.82) 0%, rgba(18,26,30,0.68) 35%, rgba(18,26,30,0.32) 55%, rgba(18,26,30,0.06) 70%, transparent 78%)'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            // Right-side directional scrim keeps the text crisp while the left of the room stays airy;
            // a subtle bottom fade grounds the photo where it meets the next section.
            background:
              'linear-gradient(to top, rgba(18,26,30,0.75) 0%, transparent 35%), linear-gradient(to right, transparent 22%, rgba(18,26,30,0.5) 42%, rgba(18,26,30,0.78) 54%, rgba(18,26,30,0.88) 100%)'
          }}
        />
      </div>
    </section>
  )
}
