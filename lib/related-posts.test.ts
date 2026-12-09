import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { pickRelated } from "./related-posts.ts"

const posts = [
  { slug: "a", date: "2026-01-01", tags: ["ia", "rag", "qdrant"] },
  { slug: "b", date: "2026-02-01", tags: ["ia", "rag"] },
  { slug: "c", date: "2026-03-01", tags: ["IA"] },
  { slug: "d", date: "2026-04-01", tags: ["carrera"] },
  { slug: "e", date: "2026-05-01", tags: ["rag"] },
]

describe("pickRelated", () => {
  it("excludes the current item and items with no shared tag", () => {
    const slugs = pickRelated(posts[0], posts).map((p) => p.slug)
    assert.ok(!slugs.includes("a"))
    assert.ok(!slugs.includes("d"))
  })

  it("orders by shared tags, then by most recent, ignoring tag case", () => {
    const slugs = pickRelated(posts[0], posts).map((p) => p.slug)
    assert.deepEqual(slugs, ["b", "e", "c"])
  })

  it("respects the limit and returns nothing when no tags overlap", () => {
    assert.equal(pickRelated(posts[0], posts, 1).length, 1)
    assert.deepEqual(pickRelated(posts[3], posts.slice(0, 3)), [])
  })
})
