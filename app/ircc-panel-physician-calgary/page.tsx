import type { Metadata } from 'next'

import ServiceDetailPage from '@/app/services/details/[slug]/page'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({ pathname: '/ircc-panel-physician-calgary', title: 'IRCC Panel Physician Calgary | Zomak Medical', description: 'Review IRCC panel-physician examinations in Calgary and contact Zomak Centre Street, the only current Zomak location for Canadian immigration medical exams.' })

export default function IrccPanelPhysicianCalgaryPage() {
  return ServiceDetailPage({
    params: Promise.resolve({ slug: 'panel-physician-appointments' }),
    searchParams: Promise.resolve({})
  })
}
