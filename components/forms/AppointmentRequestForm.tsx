'use client'

import { CheckCircle2, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { useState, type ComponentProps, type FormEvent } from 'react'

import { appointmentPreferredTimes, appointmentRequestTypes } from '@/lib/appointmentRequest'

type ClinicOption = { slug: string; shortName: string; phone: string }

type Status =
  | { state: 'idle' | 'sending' | 'sent' }
  | { state: 'error'; message: string }

const fieldClass =
  'mt-2 block w-full rounded-lg border border-ink/20 bg-white px-4 py-3 text-[16px] leading-6 text-ink outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/30'
const labelClass = 'block text-[15px] font-medium leading-6 text-ink'

/** Native select with the browser arrow replaced by an inset chevron. */
function Select({ className = '', ...props }: ComponentProps<'select'>) {
  return (
    <div className="relative">
      <select {...props} className={`${fieldClass} appearance-none pr-12 ${className}`} />
      <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-ink/60" aria-hidden="true" />
    </div>
  )
}

export function AppointmentRequestForm({ clinics, defaultClinic }: { clinics: ClinicOption[]; defaultClinic?: string }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [clinic, setClinic] = useState(defaultClinic ?? '')
  const clinicPhone = clinics.find((option) => option.slug === clinic)?.phone

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setStatus({ state: 'sending' })

    try {
      const response = await fetch('/api/appointment-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          phone: data.get('phone'),
          email: data.get('email'),
          clinic: data.get('clinic'),
          requestType: data.get('requestType'),
          preferredTime: data.get('preferredTime'),
          note: data.get('note'),
          consent: data.get('consent') === 'on',
          website: data.get('website')
        })
      })
      const result = (await response.json().catch(() => ({}))) as { error?: string; phone?: string }

      if (response.ok) {
        setStatus({ state: 'sent' })
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: 'appointment_request', clinic: data.get('clinic'), request_type: data.get('requestType') })
        return
      }
      if (response.status === 400 && result.error) {
        setStatus({ state: 'error', message: result.error })
        return
      }
      const phone = result.phone ?? clinicPhone
      setStatus({
        state: 'error',
        message: `We couldn't send your request right now. Please call the clinic${phone ? ` at ${phone}` : ''}.`
      })
    } catch {
      setStatus({ state: 'error', message: 'We couldn’t send your request. Please check your connection or call the clinic.' })
    }
  }

  if (status.state === 'sent') {
    return (
      <div className="rounded-2xl bg-white p-6 sm:p-8" role="status">
        <CheckCircle2 className="text-teal-text" size={32} aria-hidden="true" />
        <h2 className="mt-3 font-serif text-[28px] font-normal leading-tight">Request sent</h2>
        <p className="mt-2 text-[16px] leading-relaxed">
          Thank you. The clinic team will call you to book a time, usually within one business day. Your appointment
          isn’t confirmed until the clinic speaks with you. If you need care today, call the clinic directly or visit a walk-in clinic.
        </p>
        <Link href="/locations" className="mt-5 inline-flex min-h-11 items-center underline decoration-ink/30 underline-offset-4 hover:text-teal-text">
          View clinic locations
        </Link>
      </div>
    )
  }

  const sending = status.state === 'sending'

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-x-5 gap-y-6 rounded-2xl bg-white p-6 sm:grid-cols-2 sm:p-9">
      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="appointment-clinic">Clinic</label>
        <Select id="appointment-clinic" name="clinic" required value={clinic} onChange={(event) => setClinic(event.target.value)}>
          <option value="" disabled>Choose a clinic</option>
          {clinics.map((option) => (
            <option key={option.slug} value={option.slug}>Zomak {option.shortName}</option>
          ))}
        </Select>
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="appointment-type">What do you need?</label>
        <Select id="appointment-type" name="requestType" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {Object.entries(appointmentRequestTypes).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </Select>
      </div>

      <div>
        <label className={labelClass} htmlFor="appointment-name">Full name</label>
        <input id="appointment-name" name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="appointment-phone">Phone number</label>
        <input id="appointment-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="appointment-email">Email <span className="font-normal text-ink/60">(optional)</span></label>
        <input id="appointment-email" name="email" type="email" maxLength={200} autoComplete="email" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="appointment-time">Best time to call</label>
        <Select id="appointment-time" name="preferredTime" defaultValue="any">
          {Object.entries(appointmentPreferredTimes).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </Select>
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="appointment-note">Anything else? <span className="font-normal text-ink/60">(optional)</span></label>
        <textarea id="appointment-note" name="note" rows={3} maxLength={500} className={fieldClass} aria-describedby="appointment-note-hint" />
        <p id="appointment-note-hint" className="mt-2 text-[14px] leading-relaxed text-ink/70">
          Please don’t include symptoms or other medical details. The clinic will discuss these with you by phone.
        </p>
      </div>

      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="appointment-website">Website</label>
        <input id="appointment-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-[15px] leading-relaxed sm:col-span-2">
        <input name="consent" type="checkbox" required className="mt-1 size-[18px] shrink-0 accent-teal" />
        <span>
          I agree to be contacted by the clinic by phone or email about this request. See our{' '}
          <Link href="/privacy" className="underline decoration-ink/30 underline-offset-4 hover:text-teal-text">privacy policy</Link>.
        </span>
      </label>

      {status.state === 'error' && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-[14px] text-red-800 sm:col-span-2" role="alert">{status.message}</p>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-[15px] text-white transition-colors hover:bg-teal hover:text-ink-dark disabled:opacity-60"
        >
          {sending ? 'Sending…' : 'Request an appointment'}
        </button>
        <p className="mt-4 text-[14px] leading-relaxed text-ink/70">For urgent medical concerns, call 911 or go to the nearest emergency department.</p>
      </div>
    </form>
  )
}
