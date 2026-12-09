import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { buildRssFeed, escapeXml } from "./rss.ts"

describe("buildRssFeed", () => {
  const xml = buildRssFeed({
    siteUrl: "https://andrescoellog.com",
    title: "Blog | Andrés Coello Goyes",
    description: "Notas",
    author: "Andrés Coello Goyes",
    posts: [
      { slug: "a", title: "Uno & dos", description: "<b>x</b>", date: "2026-04-18", tags: ["ia"] },
      { slug: "b", title: "Nuevo", description: "y", date: "2026-11-22", tags: [] },
    ],
  })

  it("lists the newest post first with absolute links", () => {
    assert.ok(xml.indexOf("/blog/b</link>") < xml.indexOf("/blog/a</link>"))
    assert.ok(xml.includes("<link>https://andrescoellog.com/blog/b</link>"))
    assert.ok(xml.includes('href="https://andrescoellog.com/feed.xml"'))
  })

  it("escapes markup in titles and descriptions", () => {
    assert.ok(xml.includes("Uno &amp; dos"))
    assert.ok(xml.includes("&lt;b&gt;x&lt;/b&gt;"))
    assert.equal(escapeXml(`"'`), "&quot;&apos;")
  })

  it("writes RFC 822 dates", () => {
    assert.ok(xml.includes("<pubDate>Sat, 18 Apr 2026 17:00:00 GMT</pubDate>"))
  })
})
