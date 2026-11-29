/** Straight, continuously scrolling row of labels with small dot separators (inherits text colour). Static for reduced-motion users. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (copy: number) => (
    <div className="flex shrink-0 items-center" aria-hidden={copy > 0 || undefined}>
      {items.map((item) => (
        <span key={`${copy}-${item}`} className="flex items-center whitespace-nowrap">
          <span className="px-5 text-[13px] font-medium tracking-[0.03em] sm:px-8 sm:text-[14px]">{item}</span>
          <span className="size-1 rounded-full bg-current opacity-70" aria-hidden="true" />
        </span>
      ))}
    </div>
  )

  return (
    <div className={`overflow-hidden ${className ?? ''}`}>
      <div className="animate-marquee flex w-max">
        {row(0)}
        {row(1)}
      </div>
    </div>
  )
}
