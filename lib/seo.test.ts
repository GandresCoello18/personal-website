import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { buildPageMetadata, DEFAULT_SHARE_IMAGE } from "./seo.ts"

describe("buildPageMetadata", () => {
  it("gives the page its own Open Graph and Twitter title and description", () => {
    const meta = buildPageMetadata({
      title: "Blog",
      shareTitle: "Blog | Andrés Coello Goyes",
      description: "Notas de backend.",
      path: "/blog",
    })

    assert.equal(meta.openGraph?.title, "Blog | Andrés Coello Goyes")
    assert.equal(meta.twitter?.title, "Blog | Andrés Coello Goyes")
    assert.equal(meta.twitter?.description, "Notas de backend.")
    assert.equal(meta.alternates?.canonical, "/blog")
  })

  it("emits an og:image and a twitter image with the real file size", () => {
    const meta = buildPageMetadata({ title: "Videos", description: "x", path: "/videos" })
    const images = meta.openGraph?.images as { url: string; width: number; height: number }[]

    assert.equal(images[0].url, DEFAULT_SHARE_IMAGE.url)
    assert.equal(images[0].width, 800)
    assert.equal(images[0].height, 800)
    assert.equal(Array.isArray(meta.twitter?.images), true)
  })
})
