import { groq } from 'next-sanity'

import { client } from './client'
import { normaliseDisplayCopy } from './displayCopy'
import { projectId } from './env'

export type HomepageContent = {
  serviceCards?: Array<{ title?: string; slug?: string; category?: string; summary?: string; imageUrl?: string; imageAlt?: string }>
  testimonials?: Array<{ category?: string; headline?: string; quote?: string; source?: string; rating?: number; googleProfileUrl?: string; locationName?: string }>
  about?: {
    eyebrow?: string
    statement?: string
    buttonLabel?: string
    buttonHref?: string
  }
  services?: {
    heading?: string
    cards?: Array<{ displayTitle?: string; href?: string; title?: string; slug?: string; imageUrl?: string; imageAlt?: string }>
  }
  familyPractice?: {
    headingBefore?: string
    headingAccent?: string
    headingAfter?: string
    description?: string
    imageUrl?: string
    imageAlt?: string
    buttonLabel?: string
    buttonHref?: string
  }
  howItWorks?: {
    heading?: string
    accent?: string
    description?: string
    steps?: Array<{ title?: string; description?: string; cta?: string; href?: string; imageUrl?: string; imageAlt?: string }>
  }
  aesthetics?: { eyebrow?: string; heading?: string; description?: string; imageUrl?: string; imageAlt?: string; buttonLabel?: string; buttonHref?: string }
  locations?: { heading?: string; description?: string; imageUrl?: string; imageAlt?: string }
  reviews?: { headingAccent?: string; description?: string }
  faq?: { heading?: string; items?: Array<{ question?: string; answer?: string }> }
  finalCta?: { heading?: string; imageUrl?: string; imageAlt?: string; buttonLabel?: string; buttonHref?: string }
}

export async function getHomepageContent(): Promise<HomepageContent | null> {
  if (projectId === 'replace-me') return null

  try {
    const content = await client.fetch<HomepageContent | null>(
      groq`*[_type == "siteSettings"][0]{
        "serviceCards": *[_type == "service" && featuredOnHomepage == true] | order(title asc){
          title, "slug": slug.current, category, summary, "imageUrl": image.asset->url, imageAlt
        },
        "testimonials": *[_type == "testimonial" && featuredOnHomepage != false && verifiedForPublication == true && defined(googleProfileUrl)] | order(_createdAt asc)[0...8]{
          category, headline, quote, source, rating, googleProfileUrl, "locationName": location->name
        },
        "about": homeAbout{
          eyebrow,
          statement,
          buttonLabel,
          buttonHref
        },
        "services": homeServices{
          heading,
          cards[]{
            displayTitle,
            href,
            "title": service->title,
            "slug": service->slug.current,
            "imageUrl": service->image.asset->url,
            "imageAlt": service->imageAlt
          }
        },
        "familyPractice": homeFamilyPractice{
          headingBefore, headingAccent, headingAfter, description,
          "imageUrl": image.asset->url, imageAlt, buttonLabel, buttonHref
        },
        "howItWorks": homeHowItWorks{
          heading, accent, description,
          steps[]{title, description, cta, href, "imageUrl": image.asset->url, imageAlt}
        },
        "aesthetics": homeAesthetics{
          eyebrow, heading, description, "imageUrl": image.asset->url, imageAlt, buttonLabel, buttonHref
        },
        "locations": homeLocations{heading, description, "imageUrl": image.asset->url, imageAlt},
        "reviews": homeReviews{headingAccent, description},
        "faq": homeFaq{heading, items[]{question, answer}},
        "finalCta": homeFinalCta{
          heading, "imageUrl": image.asset->url, imageAlt, buttonLabel, buttonHref
        }
      }`,
      {},
      { next: { revalidate: 60 } }
    )
    return normaliseDisplayCopy(content)
  } catch {
    return null
  }
}
