import { NextResponse } from 'next/server'

import { locations } from '@/data/site'
import { appointmentPreferredTimes, appointmentRequestTypes } from '@/lib/appointmentRequest'

/**
 * Appointment request form → email to the chosen clinic's inbox, sent with Resend.
 * Replaces the old zomakmedicalclinic.com/appointment and csnmc.ca/new-patient forms.
 * Contact details only: the form asks patients not to include medical information.
 */

const requestTypes = appointmentRequestTypes
const preferredTimes = appointmentPreferredTimes

type AppointmentRequest = {
  name: string
  phone: string
  email: string
  clinic: string
  requestType: keyof typeof requestTypes
  preferredTime: keyof typeof preferredTimes
  note: string
}

const oneLine = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''

function parse(body: Record<string, unknown>): AppointmentRequest | string {
  const name = oneLine(body.name, 100)
  const phone = oneLine(body.phone, 30)
  const email = oneLine(body.email, 200)
  const clinic = oneLine(body.clinic, 80)
  const requestType = oneLine(body.requestType, 20)
  const preferredTime = oneLine(body.preferredTime, 20) || 'any'
  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 500) : ''

  if (!name) return 'Please enter your name.'
  if (phone.replace(/\D/g, '').length < 10) return 'Please enter a 10-digit phone number.'
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please check your email address.'
  if (!locations.some((location) => location.slug === clinic)) return 'Please choose a clinic.'
  if (!(requestType in requestTypes)) return 'Please choose what you need.'
  if (!(preferredTime in preferredTimes)) return 'Please choose a time.'
  if (body.consent !== true) return 'Please agree to be contacted.'

  return {
    name, phone, email, clinic, note,
    requestType: requestType as AppointmentRequest['requestType'],
    preferredTime: preferredTime as AppointmentRequest['preferredTime']
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so bots don't retry.
  if (oneLine(body.website, 200)) return NextResponse.json({ ok: true })

  const parsed = parse(body)
  if (typeof parsed === 'string') return NextResponse.json({ error: parsed }, { status: 400 })

  const apiKey = process.env.RESEND_API_KEY?.trim()
  const from = process.env.APPOINTMENT_FROM_EMAIL?.trim()
  const location = locations.find((item) => item.slug === parsed.clinic)!
  // During testing, APPOINTMENT_TEST_RECIPIENT sends every request to one inbox instead of the clinic.
  const to = process.env.APPOINTMENT_TEST_RECIPIENT?.trim() || location.email

  if (!apiKey || !from || !to) {
    console.error('Appointment request form is not configured: set RESEND_API_KEY and APPOINTMENT_FROM_EMAIL.')
    return NextResponse.json({ error: 'not-configured', phone: location.phone }, { status: 503 })
  }

  const text = [
    `New appointment request from the Zomak website for ${location.shortName}.`,
    '',
    `Name: ${parsed.name}`,
    `Phone: ${parsed.phone}`,
    `Email: ${parsed.email || 'Not provided'}`,
    `Request: ${requestTypes[parsed.requestType]}`,
    `Best time to call: ${preferredTimes[parsed.preferredTime]}`,
    `Note: ${parsed.note || 'None'}`,
    '',
    'The patient agreed to be contacted by the clinic about this request.'
  ].join('\n')

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      ...(parsed.email ? { reply_to: parsed.email } : {}),
      subject: `Appointment request: ${requestTypes[parsed.requestType]} – ${parsed.name}`,
      text
    })
  })

  if (!response.ok) {
    console.error('Resend error', response.status, await response.text())
    return NextResponse.json({ error: 'send-failed', phone: location.phone }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
