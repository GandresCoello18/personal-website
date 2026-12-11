import { toSchemaDateTime } from "@/lib/schema-date"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogLayout } from "@/components/BlogLayout"
import { getBreadcrumbJsonLd, getPersonAuthorJsonLd } from "@/lib/json-ld"
import { DEVFEST_POST_SLUG, getDevFestEventJsonLd, getDevFestPostRelations } from "@/lib/events"
import { getAllPosts, getAllSlugs, getPostBySlug } from "@/lib/mdx"
import { pickRelated } from "@/lib/related-posts"
import { DEFAULT_SHARE_IMAGE } from "@/lib/seo"
import { absoluteUrl, getSiteUrl } from "@/lib/site"

type PageProps = {
  params: Promise<{ slug: string }>
}

const siteUrl = getSiteUrl()

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) {
    return { title: "Artículo no encontrado" }
  }

  const { meta } = post
  const url = `${siteUrl}/blog/${meta.slug}`
  const ogImage = meta.coverImage
    ? absoluteUrl(meta.coverImage)
    : absoluteUrl(DEFAULT_SHARE_IMAGE.url)

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.tags,
    alternates: { canonical: `/blog/${meta.slug}` },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "article",
      publishedTime: meta.date,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogImage],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const { meta, headings, content } = post
  const related = pickRelated(meta, getAllPosts())
  const postUrl = `${siteUrl}/blog/${meta.slug}`
  const coverImage = meta.coverImage
    ? absoluteUrl(meta.coverImage)
    : absoluteUrl(DEFAULT_SHARE_IMAGE.url)

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    datePublished: toSchemaDateTime(meta.date),
    dateModified: toSchemaDateTime(meta.date),
    articleSection: meta.tags[0],
    keywords: meta.tags.join(", "),
    author: getPersonAuthorJsonLd(),
    publisher: getPersonAuthorJsonLd(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    image: coverImage,
    ...(meta.slug === DEVFEST_POST_SLUG ? getDevFestPostRelations() : {}),
  }
  const eventJsonLd = meta.slug === DEVFEST_POST_SLUG ? getDevFestEventJsonLd() : null

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Inicio", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: meta.title, path: `/blog/${meta.slug}` },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {eventJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <main id="contenido-principal" className="py-12 sm:py-16">
        <BlogLayout meta={meta} headings={headings} related={related}>
          {content}
        </BlogLayout>
      </main>
    </>
  )
}
