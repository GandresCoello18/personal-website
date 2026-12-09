import type { MetadataRoute } from "next"

type Dated = { slug: string; date: string }
type Slugged = { slug: string }

type SitemapInput = {
  siteUrl: string
  posts: readonly Dated[]
  videos: readonly Dated[]
  cases: readonly Slugged[]
}

function latest(items: readonly Dated[]): Date | undefined {
  const times = items.map((item) => new Date(item.date).getTime()).filter(Number.isFinite)
  return times.length > 0 ? new Date(Math.max(...times)) : undefined
}

/**
 * Builds sitemap entries. `lastModified` is only set when the site knows a real date:
 * the publish date of a post or video, or the newest one for pages that list them.
 * Pages without a tracked date omit it, so they never advertise a fake "modified today".
 */
export function buildSitemapEntries({
  siteUrl,
  posts,
  videos,
  cases,
}: SitemapInput): MetadataRoute.Sitemap {
  const newestPost = latest(posts)
  const newestVideo = latest(videos)
  const newestContent = latest([...posts, ...videos])

  return [
    {
      url: siteUrl,
      lastModified: newestContent,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/sobre-mi`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/mentoria`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/proyectos`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...cases.map((item) => ({
      url: `${siteUrl}/proyectos/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    {
      url: `${siteUrl}/blog`,
      lastModified: newestPost,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/videos`,
      lastModified: newestVideo,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...videos.map((video) => ({
      url: `${siteUrl}/videos/${video.slug}`,
      lastModified: new Date(video.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
