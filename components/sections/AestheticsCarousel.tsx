'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

export type AestheticsCard = {
  label: string
  description: string
  href: string
  image: string
  imageAlt: string
  position?: string
}

const arrowButton =
  'flex size-11 items-center justify-center rounded-full bg-ink text-white transition hover:bg-teal hover:text-ink-dark disabled:bg-ink/15 disabled:text-ink/40'

/**
 * Editorial treatment carousel: rounded photos with centred name and description below, then a bar with one segment per
 * treatment (highlighted while that card is on screen, click to jump to it) and prev/next buttons.
 */
export function AestheticsCarousel({ cards }: { cards: AestheticsCard[] }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const [visible, setVisible] = useState<boolean[]>(() => cards.map((_, index) => index < 3))

  const update = useCallback(() => {
    const node = trackRef.current
    if (!node) return
    setAtStart(node.scrollLeft <= 4)
    setAtEnd(node.scrollLeft >= node.scrollWidth - node.clientWidth - 4)
    // A card counts as "on screen" when at least half of it is inside the track.
    const track = node.getBoundingClientRect()
    setVisible(
      Array.from(node.children).map((item) => {
        const box = item.getBoundingClientRect()
        const shown = Math.min(box.right, track.right) - Math.max(box.left, track.left)
        return shown >= box.width / 2
      })
    )
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const items = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[]

  const goTo = (index: number) => {
    const node = trackRef.current
    const list = items()
    if (!node || !list[index]) return
    node.scrollTo({ left: Math.min(list[index].offsetLeft - list[0].offsetLeft, node.scrollWidth - node.clientWidth), behavior: 'smooth' })
  }

  const step = (direction: 1 | -1) => {
    const first = visible.indexOf(true)
    goTo(Math.max(0, Math.min(cards.length - 1, (first === -1 ? 0 : first) + direction)))
  }

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={update}
        className="relative -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0"
        style={{ scrollbarWidth: 'none' }}
      >
        {cards.map((card) => (
          <li key={card.href} className="w-[82%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]">
            <Link href={card.href} className="group block text-center text-ink no-underline">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-mint">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  style={card.position ? { objectPosition: card.position } : undefined}
                />
              </div>
              <h3 className="mx-auto mt-6 max-w-[22ch] font-serif text-[26px] font-normal leading-tight transition-colors group-hover:text-teal-text sm:text-[30px]">
                {card.label}
              </h3>
              <p className="mx-auto mt-3 max-w-[34ch] text-[15px] leading-6 text-ink sm:text-[16px] sm:leading-7">{card.description}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex items-center gap-6">
        <div className="flex flex-1 gap-2">
          {cards.map((card, index) => (
            <button
              key={card.href}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show ${card.label}`}
              aria-current={visible[index] || undefined}
              className="group flex h-6 flex-1 items-center"
            >
              <span className={`block h-[3px] w-full rounded-full transition-colors duration-300 ${visible[index] ? 'bg-teal' : 'bg-ink/15 group-hover:bg-ink/35'}`} />
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label="Previous treatment" onClick={() => step(-1)} disabled={atStart} className={arrowButton}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" aria-label="Next treatment" onClick={() => step(1)} disabled={atEnd} className={arrowButton}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
