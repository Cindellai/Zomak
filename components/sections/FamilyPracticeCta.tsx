import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { homeActionPrimary } from '@/components/ui/homeActionStyles'
import { Reveal } from '@/components/ui/Reveal'
import type { HomepageContent } from '@/lib/sanity/homepage'

export function FamilyPracticeCta({ content }: { content?: HomepageContent['familyPractice'] }) {
  return (
    <section aria-labelledby="family-practice-heading" className="w-full bg-white px-5 py-16 antialiased sm:px-10 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <Reveal className="max-w-[620px]">
          <h2 id="family-practice-heading" className="text-balance font-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink">
            {content?.headingBefore || 'Everyday care for '}
            <span className="italic text-teal-text">{content?.headingAccent || 'children'}</span>
            {content?.headingAfter || ', families, and routine health needs'}
          </h2>
          <p className="mt-7 max-w-[560px] text-base leading-relaxed text-ink/80 sm:text-[17px]">
            {'Our family doctors care for patients of every age, from children’s routine health visits and preventive screenings to ongoing management of chronic conditions, medication reviews and mental health support. We also treat common illnesses, perform minor skin procedures, complete driver’s medicals and coordinate referrals when you need specialist care.'}
          </p>
          <Link href={content?.buttonHref || '/services/family-practice'} className={`${homeActionPrimary} mt-10`}>
            <span>{content?.buttonLabel || 'Explore family practice'}</span>
            <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={120}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-mint sm:aspect-[3/2] lg:aspect-[5/6]">
          <img
            src={content?.imageUrl || 'https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=1400&q=85'}
            alt={content?.imageAlt || 'Smiling father carrying his two young children outdoors'}
            className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
          />
        </div>
        </Reveal>
      </div>
    </section>
  )
}
