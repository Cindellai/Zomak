import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText, type PortableTextComponents } from '@portabletext/react'

import { JsonLd } from '@/components/seo/JsonLd'
import { getBlogPost, getBlogPosts } from '@/lib/sanity/blog'
import { absoluteUrl, pageMetadata } from '@/lib/seo'

export const revalidate = 300 // Keep in sync with BLOG_REVALIDATE_SECONDS.

type BlogPageProps = {
  params: Promise<{
    slug: string
  }>
}

const bodyComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2 className="pt-4 text-[30px] font-normal leading-tight text-[#333333]">{children}</h2>,
    h3: ({ children }) => <h3 className="pt-2 text-[23px] font-medium leading-snug text-[#333333]">{children}</h3>
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-3 pl-6 marker:text-teal">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-3 pl-6 marker:text-teal-text">{children}</ol>
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    link: ({ value, children }) => {
      const href: string = value?.href ?? ''
      const linkClass = 'text-teal-text underline decoration-teal/50 underline-offset-4 transition hover:decoration-teal-text'

      if (href.startsWith('/')) {
        return <Link href={href} className={linkClass}>{children}</Link>
      }

      return <a href={href} className={linkClass} target="_blank" rel="noopener noreferrer">{children}</a>
    }
  }
}

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params
  const article = await getBlogPost(slug)

  if (!article) {
    return {}
  }

  return pageMetadata({
    pathname: `/blog/${article.slug}`,
    title: `${article.seoTitle || article.title} | Zomak Medical`,
    description: article.seoDescription || article.excerpt,
    image: article.image?.url
  })
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params
  const [article, allArticles] = await Promise.all([getBlogPost(slug), getBlogPosts()])

  if (!article) {
    notFound()
  }

  const relatedArticles = allArticles
    .filter((item) => item.slug !== slug)
    .slice(0, 3)

  return (
    <article className="min-h-screen bg-[#F4F6F7] text-[#333333] antialiased">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        ...(article.image ? { image: article.image.url } : {}),
        datePublished: new Date(article.publishedAt).toISOString(),
        author: { '@type': 'Organization', name: article.authorName, url: absoluteUrl('/') },
        publisher: { '@type': 'MedicalOrganization', name: 'Zomak Medical', url: absoluteUrl('/'), logo: { '@type': 'ImageObject', url: absoluteUrl('/images/home-zomak-logo.jpg') } },
        mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`)
      }} />
      {/* 1. Immersive Full-Bleed Top Banner Layer */}
      <header className="relative h-[58vh] min-h-[360px] w-full overflow-hidden bg-[#333333]">
        {article.image && (
          <img
            src={article.image.url}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        )}
        <div className="absolute inset-0 bg-[#333333]/48" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#333333]/48 via-[#333333]/10 to-[#333333]/20" />

        {/* Dynamic Absolute Metadata Labels Grid */}
        <div className="absolute bottom-6 left-0 right-0 z-10 mx-auto flex max-w-[1440px] items-end justify-between px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-white px-3 py-2 text-[12px] font-normal leading-none text-[#333333] shadow-sm">
              {article.readTime}
            </span>
          </div>

          {/* Clean Timestamp Print */}
          <time dateTime={article.publishedAt} className="pb-1 text-[15px] font-medium text-white/90">
            {article.dateLabel}
          </time>
        </div>
      </header>

      {/* 2. Main Content Frame Area */}
      <div className="mx-auto max-w-[1120px] px-6 py-12 sm:px-10 lg:px-14">
        <header className="mx-auto max-w-[900px] text-center">
          <h1 className="text-[38px] font-normal leading-tight text-[#333333] sm:text-[52px] lg:text-[62px]">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mx-auto mt-7 max-w-[760px] text-[18px] font-normal leading-8 text-[#333333]/60">
              {article.excerpt}
            </p>
          )}

          <div className="mt-10 flex items-center justify-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-[#333333] text-[14px] font-normal text-white">
              ZM
            </div>
            <div className="text-left">
              <p className="text-[14px] font-normal leading-tight text-[#333333]">
                {article.authorName}
              </p>
              <p className="mt-1 text-[12px] font-medium leading-tight text-[#333333]/45">
                {article.dateLabel} / {article.readTime}
              </p>
            </div>
          </div>
        </header>

        <div className="mx-auto mt-20 max-w-[760px]">
          <div className="space-y-7 text-[18px] font-normal leading-8 text-[#333333] sm:text-[19px] sm:leading-9 [&>p:first-child]:first-letter:float-left [&>p:first-child]:first-letter:mr-3 [&>p:first-child]:first-letter:text-[72px] [&>p:first-child]:first-letter:leading-[0.85]">
            <PortableText value={article.body} components={bodyComponents} />
          </div>

          <div className="mt-12 border-t border-[#333333]/20 pt-8">
              <Link
                href="/contact"
                className="inline-flex rounded-xl bg-[#333333] px-6 py-3.5 text-[14px] font-normal text-white no-underline transition hover:bg-teal hover:text-ink-dark"
              >
                Contact
              </Link>
          </div>
        </div>

        {/* Bottom Carousel Grid Context */}
        {relatedArticles.length > 0 && (
          <section className="mt-24 pt-12 border-t border-[#333333]/20">
            <h2 className="text-[26px] font-normal text-[#333333]">
              More articles
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedArticles.map((relatedArticle) => (
                <Link
                  key={relatedArticle.slug}
                  href={`/blog/${relatedArticle.slug}`}
                  className="group flex flex-col justify-between rounded-xl bg-white p-4 text-[#333333] no-underline transition-all shadow-sm hover:shadow-md"
                >
                  <div>
                    <div className="aspect-[1.5/1] overflow-hidden rounded-lg bg-teal-soft">
                      {relatedArticle.image && (
                        <img
                          src={relatedArticle.image.url}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <h3 className="mt-4 text-[17px] font-normal leading-snug text-[#333333]">
                      {relatedArticle.title}
                    </h3>
                  </div>
                  <p className="mt-6 text-[12px] font-medium text-[#333333]/45">
                    {relatedArticle.dateLabel}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>
    </article>
  )
}
