import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({ pathname: '/privacy', title: 'Privacy | Zomak Medical', description: 'Privacy information about Zomak clinic contact, booking and the website questionnaire.' })
export default function PrivacyPage() { return <LegalPage eyebrow="Website information" title="Privacy" intro="Clinic care records are subject to the privacy practices of the clinic providing your care.">
  <section><h2>Contact and appointments</h2><p>Call your clinic for appointments and registration, or use the appointment request form. The form collects your name, phone number, optional email, chosen clinic and a short note, and sends them by email to that clinic so staff can call you back. Please don’t include medical details in the form. Canadian immigration medical exams are booked through the Centre Street booking portal. Review the portal’s privacy information or call the immigration desk with questions before entering personal details. For general enquiries, call the clinic before sharing identification or medical records.</p></section>
  <section><h2>Website questionnaire</h2><p>The testosterone questionnaire calculates a result in your browser. The clinic does not receive your answers.</p></section>
  <section><h2>Questions</h2><p>Use the <Link href="/locations#choose-clinic">clinic selector</Link> to contact the location responsible for your care or request.</p></section>
</LegalPage> }
