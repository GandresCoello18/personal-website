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
    assert.equal(images[0].width, 1200)
    assert.equal(images[0].height, 630)
    assert.equal(Array.isArray(meta.twitter?.images), true)
  })
})

describe("share image", () => {
  it("is a 1200×630 file that is not the square favicon", async () => {
    const { readFileSync } = await import("node:fs")
    const { default: path } = await import("node:path")
    const file = readFileSync(path.join(process.cwd(), "public", DEFAULT_SHARE_IMAGE.url))
    // PNG header: width and height are big-endian 32-bit integers at bytes 16 and 20.
    assert.equal(file.readUInt32BE(16), 1200)
    assert.equal(file.readUInt32BE(20), 630)
    assert.notEqual(DEFAULT_SHARE_IMAGE.url, "/1764558900283.png")
  })
})
