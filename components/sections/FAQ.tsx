'use client'

import { useState } from 'react'
import type { HomepageContent } from '@/lib/sanity/homepage'
import { Reveal } from '@/components/ui/Reveal'

const FAQS = [
  {
    question: 'How do I book an appointment at Zomak Medical Clinic?',
    answer:
      'You can book an appointment by contacting the clinic by phone, visiting the clinic website, or using the booking options provided on the Zomak platform.',
  },
  {
    question: 'Do Zomak clinics accept walk-in patients?',
    answer:
      'Some Zomak locations provide walk-in and same-day care depending on provider availability, clinic hours, and patient volume. We recommend calling ahead before visiting.',
  },
  {
    question: 'Which locations are part of the Zomak clinic network?',
    answer:
      'Zomak includes Zomak Medical Clinic - Griffin Road, Zomak Medical Clinic - Centre St, Zomak Medical Clinic - Lewisburg, Zomak Medical Clinic - Northmount, and Zomak Medical Clinic - Fairview.',
  },
  {
    question: 'What services are available?',
    answer:
      "Available services include family practice, pediatric care, internal medicine, women’s and men’s health, aesthetics, visa medical exams, medical piercings at Centre St., and driver’s medical exams.",
  },
  {
    question: 'Can I get directions to a specific clinic?',
    answer:
      'Yes. Select the address on the clinic’s page to open it in Google Maps.',
  },
  {
    question: 'How should I contact a clinic directly?',
    answer:
      'Each clinic location includes its direct phone number, fax number when available, website link, and directions so you can contact the right location quickly.',
  },
  {
    question: 'Do you offer follow-up support after a visit?',
    answer:
      'Yes. Patients can contact the clinic after their visit with questions, next steps, or follow-up needs related to their care.',
  },
]

export function FAQ({ content }: { content?: HomepageContent['faq'] }) {
  const [openIndex, setOpenIndex] = useState(-1)
  const cmsItems = content?.items?.filter((item) => item.question && item.answer)
  const items = cmsItems?.length ? cmsItems.map((item) => ({ question: item.question!, answer: item.answer! })) : FAQS

  return (
    <section id="faqs" aria-labelledby="faq-heading" className="scroll-mt-24 bg-white px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-start lg:gap-16">
        <h2 id="faq-heading" className="font-serif text-[48px] font-normal leading-none tracking-tight text-ink sm:text-[64px] lg:sticky lg:top-32 lg:text-[76px]">
          {content?.heading || 'FAQs'}
        </h2>

        <Reveal>
        <div className="border-t border-ink/80">
          {items.map((faq, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`

            return (
              <div key={faq.question} className="border-b border-ink/80">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left text-[17px] font-normal leading-snug text-ink transition-colors hover:text-teal-text sm:text-[19px]"
                  >
                    <span>{faq.question}</span>
                    <svg
                      viewBox="0 0 12 10"
                      aria-hidden="true"
                      className={`size-3.5 shrink-0 fill-current transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    >
                      <path d="M0 0h12L6 10z" />
                    </svg>
                  </button>
                </h3>

                <div id={panelId} hidden={!isOpen} className="pb-8 pr-10">
                  <p className="max-w-[720px] text-[16px] leading-7 text-ink/75">{faq.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
        </Reveal>
      </div>
    </section>
  )
}
