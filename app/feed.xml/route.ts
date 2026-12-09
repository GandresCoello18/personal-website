import { PERSON_NAME } from "@/lib/identity"
import { getAllPosts } from "@/lib/mdx"
import { buildRssFeed } from "@/lib/rss"
import { getSiteUrl } from "@/lib/site"

export const dynamic = "force-static"

export function GET() {
  const xml = buildRssFeed({
    siteUrl: getSiteUrl(),
    title: `Blog | ${PERSON_NAME}`,
    description: "Notas de desarrollo y arquitectura.",
    author: PERSON_NAME,
    posts: getAllPosts(),
  })

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  })
}
