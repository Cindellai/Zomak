import { locations } from '@/data/site'

const clinicOrder = [
  'centre-street-north-medical-clinic',
  'griffin-road-medical-clinic',
  'northmount',
  'fairview',
  'lewisburg'
]

const clinicRanks = new Map(clinicOrder.map((slug, index) => [slug, index]))

export const clinicOptions = locations
  .map(({ slug, shortName }) => ({ slug, shortName }))
  .sort((a, b) =>
    (clinicRanks.get(a.slug) ?? clinicOrder.length) - (clinicRanks.get(b.slug) ?? clinicOrder.length)
  )
