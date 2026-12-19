import type { PortableTextBlock } from '@portabletext/react'
import { groq } from 'next-sanity'

import { client } from './client'
import { projectId } from './env'
import { urlForImage } from './image'

export const BLOG_REVALIDATE_SECONDS = 300

type SanityImage = Parameters<typeof urlForImage>[0] & { alt?: string }

type BlogPostRecord = {
  title: string
  slug: string
  excerpt?: string
  publishedAt: string
  authorName?: string
  mainImage?: SanityImage
  body?: PortableTextBlock[]
  seoTitle?: string
  seoDescription?: string
  wordCount?: number
}

export type BlogPostSummary = {
  title: string
  slug: string
  excerpt: string
  publishedAt: string
  dateLabel: string
  readTime: string
  authorName: string
  image?: { url: string; alt: string }
}

export type BlogPost = BlogPostSummary & {
  body: PortableTextBlock[]
  seoTitle?: string
  seoDescription?: string
}

const summaryFields = groq`
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  authorName,
  mainImage,
  "wordCount": length(string::split(pt::text(body), " "))
`

const isSanityConfigured = projectId !== 'replace-me'

async function fetchBlog<T>(query: string, params: Record<string, string> = {}, fallback: T): Promise<T> {
  if (!isSanityConfigured) return fallback

  // Next caches the result, so skip Sanity's CDN to avoid serving a stale copy twice.
  return client.withConfig({ useCdn: false }).fetch<T>(query, params, {
    next: { revalidate: BLOG_REVALIDATE_SECONDS, tags: ['blogPost'] }
  })
}

function toSummary(post: BlogPostRecord): BlogPostSummary {
  const minutes = Math.max(1, Math.round((post.wordCount ?? 0) / 220))

  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? '',
    publishedAt: post.publishedAt,
    dateLabel: new Intl.DateTimeFormat('en-CA', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'America/Edmonton'
    }).format(new Date(post.publishedAt)),
    readTime: `${minutes} min read`,
    authorName: post.authorName || 'Zomak Medical',
    image: post.mainImage
      ? {
          url: urlForImage(post.mainImage).width(1600).fit('max').auto('format').url(),
          alt: post.mainImage.alt ?? ''
        }
      : undefined
  }
}

export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  const posts = await fetchBlog<BlogPostRecord[]>(
    groq`*[_type == "blogPost" && defined(slug.current) && defined(publishedAt)] | order(publishedAt desc) { ${summaryFields} }`,
    {},
    []
  )

  return posts.map(toSummary)
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const post = await fetchBlog<BlogPostRecord | null>(
    groq`*[_type == "blogPost" && slug.current == $slug && defined(publishedAt)][0] { ${summaryFields}, body, seoTitle, seoDescription }`,
    { slug },
    null
  )

  if (!post) return null

  return {
    ...toSummary(post),
    body: post.body ?? [],
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription
  }
}
