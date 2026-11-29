'use client'

import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'

export function HeroClinicPicker({ clinics }: { clinics: { slug: string; shortName: string }[] }) {
  const disclosure = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)

  return (
    <details
      ref={disclosure}
      className="group relative w-fit"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') event.currentTarget.open = true
      }}
      onPointerLeave={(event) => {
        const picker = event.currentTarget
        if (event.pointerType === 'mouse' && !picker.querySelector('ul')?.contains(document.activeElement)) picker.open = false
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) event.currentTarget.open = false
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !event.currentTarget.open) return
        event.currentTarget.open = false
        trigger.current?.focus()
      }}
    >
      <summary
        ref={trigger}
        className="inline-flex min-h-12 cursor-pointer list-none items-center gap-3 whitespace-nowrap rounded-full bg-white px-6 text-sm text-ink transition-colors hover:bg-teal hover:text-ink-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:min-h-[52px] [&::-webkit-details-marker]:hidden"
        onClick={(event) => {
          const click = event.nativeEvent
          if (click instanceof PointerEvent && click.pointerType === 'mouse' && disclosure.current?.open) event.preventDefault()
        }}
      >
        Choose a Clinic
        <ChevronDown size={16} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="absolute left-0 top-full w-56 pt-2">
        <ul className="max-h-40 overflow-y-auto overscroll-contain rounded-xl border border-ink/10 bg-white p-1.5 text-sm text-ink shadow-lg">
          {clinics.map(({ slug, shortName }) => (
            <li key={slug}>
              <Link href={`/locations/${slug}`} className="flex min-h-11 items-center rounded-lg px-3 hover:bg-cloud focus-visible:bg-cloud">
                {shortName}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  )
}
