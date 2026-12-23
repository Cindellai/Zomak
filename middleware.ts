import { type NextRequest, NextResponse } from 'next/server'

const siteHost = /^(?:(?:www\.)?zomakmedicalclinic\.com|[a-z0-9-]+\.vercel\.app|localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i

// Only approved same-site rows from redirects/redirect-map.csv, plus old posts migrated to the Sanity blog.
const legacyPages = new Map([
  ['/about-us', '/about'],
  ['/appointment', '/request-appointment'],
  ['/articles-health-tips', '/blog'],
  ['/category/health-tips', '/blog'],
  ['/clinic-near-me', '/locations'],
  ['/common-childhood-illnesses-and-how-to-prevent-them', '/blog/common-childhood-illnesses-and-how-to-prevent-them'],
  ['/comprehensive-womens-health-care', '/blog/comprehensive-womens-health-care'],
  ['/pediatric-care-at-every-stage', '/blog/pediatric-care-at-every-stage'],
  ['/the-importance-of-preventive-care-in-womens-health', '/blog/the-importance-of-preventive-care-in-womens-health'],
  ['/contact-us', '/contact'],
  ['/family-doctor-accepting-new-patients-calgary', '/family-doctors-accepting-new-patients-calgary'],
  ['/faqs', '/#faqs'],
  ['/our-doctors', '/doctors'],
  ['/our-doctors/dr-chika-olijo-pediatrician', '/doctors/chika-olijo'],
  ['/our-doctors/dr-fatima-yerima-bulama', '/doctors/fatima-yerima-bulama'],
  ['/our-doctors/dr-izuchukwu-ezeh', '/doctors/izuchukwu-ezeh'],
  ['/our-doctors/dr-kehinde-s-king-kaka-mbbs-mrcgp-ccfp', '/doctors/kehinde-s-king-kaka'],
  ['/our-doctors/dr-ngozi-ohaka-ibe-dr-ibe-mbbs', '/doctors/ngozi'],
  ['/our-doctors/dr-oloko-abdulmujeeb-olugbenga', '/doctors/oloko-abdulmujeeb-olugbenga'],
  ['/our-doctors/dr-yetunde-agbeja-dr-yetty-mbbs-mrcgp-cct', '/doctors/yetunde'],
  ['/our-locations', '/locations'],
  ['/our-locations/fairview-medical-clinic', '/locations/fairview'],
  ['/our-locations/zomak-medical-clinic-lewisburg', '/locations/lewisburg'],
  ['/our-locations/zomak-medical-clinic-northmount', '/locations/northmount'],
  ['/our-locations/zonal-medical-clinic-lewisburg', '/locations/lewisburg'],
  ['/our-services/drivers-medical', '/services/details/drivers-medical'],
  ['/our-services/medical-piercings', '/services/details/medical-piercings'],
  ['/our-services/pediatric-care', '/services/pediatric-care'],
  ['/our-services/specialist-services', '/services/internal-medicine'],
  ['/our-services/visa-medical-experts', '/visa-medical-calgary'],
  ['/our-services/womens-health-care', '/services/womens-health'],
  ['/privacy-policy', '/privacy'],
  ['/same-day-medical-care-calgary', '/walk-in-clinic-calgary'],
  ['/terms-conditions', '/terms']
])

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const path = pathname.replace(/\/$/, '')
  const destination = legacyPages.get(path)

  if (destination) {
    if (!siteHost.test(request.headers.get('host') ?? '')) return NextResponse.next()
    if (request.method !== 'GET' && request.method !== 'HEAD') return NextResponse.next()

    // Start from the destination so old form and booking parameters stay behind.
    return NextResponse.redirect(new URL(destination, request.url), 308)
  }

  // Retain Next's normal slash removal for unrelated paths.
  if (path && pathname !== path) {
    const url = new URL(request.url)
    url.pathname = path
    return NextResponse.redirect(url, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/((?!_next/|images/|videos/).*)'
}
