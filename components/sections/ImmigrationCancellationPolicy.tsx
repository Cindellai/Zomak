import { centreStreetImmigrationAltPhone, centreStreetImmigrationAltPhoneHref, centreStreetImmigrationEmail, centreStreetImmigrationEmailHref, centreStreetImmigrationPhone, centreStreetImmigrationPhoneHref } from '@/data/visa-medicals'

export function ImmigrationCancellationPolicy() {
  return (
    <section aria-labelledby="immigration-cancellation-heading" className="border-b border-ink/10 bg-white px-5 py-8 text-ink sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1400px]">
        <h2 id="immigration-cancellation-heading" className="font-serif text-2xl">Cancellation policy</h2>
        <p className="mt-3 max-w-3xl text-base leading-7">
          Change or cancel your appointment at least 24 hours in advance. A missed appointment may incur a CA$100 fee if you did not cancel at least 24 hours ahead.
        </p>
        <p className="mt-2 max-w-3xl text-base leading-7">
          To reschedule or cancel, call{' '}
          <a className="font-medium underline underline-offset-4" href={centreStreetImmigrationPhoneHref}>{centreStreetImmigrationPhone}</a>{' '}
          or email{' '}
          <a className="break-words font-medium underline underline-offset-4" href={centreStreetImmigrationEmailHref}>{centreStreetImmigrationEmail}</a>. You can also reach the immigration desk at{' '}
          <a className="font-medium underline underline-offset-4" href={centreStreetImmigrationAltPhoneHref}>{centreStreetImmigrationAltPhone}</a>.
        </p>
      </div>
    </section>
  )
}
