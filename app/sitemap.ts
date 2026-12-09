import type { MetadataRoute } from "next"

import { getAllCases } from "@/lib/cases"
import { getAllPosts } from "@/lib/mdx"
import { buildSitemapEntries } from "@/lib/sitemap-entries"
import { getSiteUrl } from "@/lib/site"
import { getAllVideos } from "@/lib/videos"

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries({
    siteUrl: getSiteUrl(),
    posts: getAllPosts(),
    videos: getAllVideos(),
    cases: getAllCases(),
  })
}
