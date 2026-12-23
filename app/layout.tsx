import type { Metadata } from 'next'
import Script from 'next/script'
import type { ReactNode } from 'react'

import { Footer } from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import { SiteChrome } from '@/components/layout/SiteChrome'
import { WalkInStatusBanner } from '@/components/sections/WalkInStatusBanner'
import { InteractionAnalytics } from '@/components/analytics/InteractionAnalytics'
import { clinicOptions } from '@/lib/clinicNavigation'
import { getSiteUrl, isProductionIndexingEnabled } from '@/lib/seo'
import './globals.css'

const googleTagManagerId = process.env.NEXT_PUBLIC_GTM_ID?.trim()
const isProductionBuild = process.env.NODE_ENV === 'production'
// GTM loads on the live domain and the Vercel production URL (for GTM Preview testing).
// GA and Ads triggers inside GTM only fire on zomakmedicalclinic.com, so test visits aren't counted.
const gtmHostnames = ['zomakmedicalclinic.com', 'www.zomakmedicalclinic.com', 'zomak-sandy.vercel.app']

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'Zomak Medical | Multi-Location Clinics in Alberta',
  icons: { icon: '/images/zomak-logo-transparent.png' },
  description:
    'A unified Zomak Medical platform for clinic locations, booking, directions, and priority healthcare services.',
  openGraph: {
    type: 'website', siteName: 'Zomak Medical',
    title: 'Zomak Medical | Multi-Location Clinics in Alberta',
    description: 'Find Zomak clinics, physicians, walk-in care and selected specialist services across Calgary and Cochrane.',
    url: '/'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zomak Medical | Multi-Location Clinics in Alberta',
    description: 'Find Zomak clinics, physicians, walk-in care and selected specialist services across Calgary and Cochrane.'
  },
  robots: isProductionIndexingEnabled()
    ? { index: true, follow: true }
    : { index: false, follow: false }
}

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en-CA">
      <body>
        {googleTagManagerId && isProductionBuild && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`if (${JSON.stringify(gtmHostnames)}.includes(window.location.hostname)) {(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${googleTagManagerId}');}`}
          </Script>
        )}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-ink">Skip to main content</a>
        <InteractionAnalytics />
        <SiteChrome>
          <Navbar
            clinics={clinicOptions}
            homeBanner={
              <WalkInStatusBanner
                status="Walk-ins subject to daily capacity"
                href="/locations#walk-in-information"
                actionLabel="Walk-in clinics"
                colorClassName="bg-teal text-ink-dark"
                positionClassName="relative lg:leading-5"
              />
            }
          />
        </SiteChrome>
        <main id="main-content" tabIndex={-1} className="scroll-mt-24">{children}</main>
        <SiteChrome><Footer /></SiteChrome>
      </body>
    </html>
  )
}
