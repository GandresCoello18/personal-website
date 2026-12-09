export type FeedPost = {
  slug: string
  title: string
  description: string
  /** ISO date, for example 2026-11-22 */
  date: string
  tags: string[]
}

type FeedInput = {
  siteUrl: string
  title: string
  description: string
  author: string
  posts: FeedPost[]
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function toRfc822(date: string): string {
  return new Date(`${date}T12:00:00-05:00`).toUTCString()
}

export function buildRssFeed({ siteUrl, title, description, author, posts }: FeedInput): string {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  const lastBuild = sorted[0] ? toRfc822(sorted[0].date) : new Date(0).toUTCString()

  const items = sorted
    .map((post) => {
      const url = `${siteUrl}/blog/${post.slug}`
      const categories = post.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join("\n")
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${toRfc822(post.date)}</pubDate>`,
        `      <dc:creator>${escapeXml(author)}</dc:creator>`,
        `      <description>${escapeXml(post.description)}</description>`,
        categories,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n")
    })
    .join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(title)}</title>
    <link>${siteUrl}/blog</link>
    <description>${escapeXml(description)}</description>
    <language>es</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
}
