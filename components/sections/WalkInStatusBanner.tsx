import Link from 'next/link'

type WalkInStatusBannerProps = {
  status: string
  waitTime?: string
  updatedLabel?: string
  href: string
  actionLabel: string
  phone?: string
  positionClassName?: string
  colorClassName?: string
}

export function WalkInStatusBanner({
  status,
  waitTime,
  updatedLabel,
  href,
  actionLabel,
  phone,
  positionClassName = 'sticky top-16 z-40',
  colorClassName = 'bg-teal text-ink-dark'
}: WalkInStatusBannerProps) {
  return (
    <aside className={`${positionClassName} ${colorClassName} px-3 py-1 text-[12.5px] font-medium shadow-sm sm:px-5 sm:py-1.5 sm:text-center sm:text-[13px]`} aria-label="Walk-in availability">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-4 gap-y-0.5 text-center sm:gap-x-6">
        <div className="flex flex-wrap items-center justify-center gap-x-2" aria-live="polite">
          <span className="font-semibold">{status}</span>
          {waitTime && (
            <span className="whitespace-nowrap">
              <span className="mr-2" aria-hidden="true">·</span>Est. wait: {waitTime}
            </span>
          )}
        </div>
        {updatedLabel && <span className="hidden text-xs md:inline">{updatedLabel}</span>}
        <div className="flex items-center gap-3">
          {phone && (
            <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} aria-label={`Call the clinic at ${phone}`} className="inline-flex min-h-6 items-center whitespace-nowrap underline underline-offset-2">Call clinic</a>
          )}
          <Link href={href} className="inline-flex min-h-6 items-center whitespace-nowrap underline underline-offset-2">{actionLabel}</Link>
        </div>
      </div>
    </aside>
  )
}
