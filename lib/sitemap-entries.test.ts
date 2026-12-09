import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { buildSitemapEntries } from "./sitemap-entries.ts"

const input = {
  siteUrl: "https://example.com",
  posts: [
    { slug: "new", date: "2026-11-22" },
    { slug: "old", date: "2026-04-18" },
  ],
  videos: [{ slug: "v", date: "2026-12-01" }],
  cases: [{ slug: "tayos" }],
}

describe("buildSitemapEntries", () => {
  const entries = buildSitemapEntries(input)
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]))

  it("lists every page once", () => {
    assert.equal(entries.length, new Set(entries.map((entry) => entry.url)).size)
    assert.equal(entries.length, 4 + 1 + 1 + 2 + 1 + 1)
  })

  it("uses the publish date for posts and videos", () => {
    assert.equal(
      (byUrl.get("https://example.com/blog/old")?.lastModified as Date).toISOString(),
      "2026-04-18T00:00:00.000Z",
    )
  })

  it("dates listing pages with their newest item and the home with the newest content", () => {
    const iso = (url: string) => (byUrl.get(url)?.lastModified as Date).toISOString()
    assert.equal(iso("https://example.com/blog"), "2026-11-22T00:00:00.000Z")
    assert.equal(iso("https://example.com/videos"), "2026-12-01T00:00:00.000Z")
    assert.equal(iso("https://example.com"), "2026-12-01T00:00:00.000Z")
  })

  it("omits lastModified when there is no real date", () => {
    for (const path of ["/sobre-mi", "/mentoria", "/proyectos", "/proyectos/tayos"]) {
      assert.equal(byUrl.get(`https://example.com${path}`)?.lastModified, undefined)
    }
  })

  it("never stamps the current time", () => {
    const now = Date.now()
    for (const entry of entries) {
      if (entry.lastModified) {
        assert.ok(new Date(entry.lastModified).getTime() < now - 24 * 60 * 60 * 1000)
      }
    }
  })
})
