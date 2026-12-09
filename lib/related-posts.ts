export type RelatableItem = {
  slug: string
  date: string
  tags: readonly string[]
}

/**
 * Picks up to `limit` other items that share at least one tag with `current`.
 * More shared tags first; ties go to the most recent item.
 */
export function pickRelated<T extends RelatableItem>(
  current: RelatableItem,
  all: readonly T[],
  limit = 3,
): T[] {
  const wanted = new Set(current.tags.map((tag) => tag.toLowerCase()))

  return all
    .filter((item) => item.slug !== current.slug)
    .map((item) => ({
      item,
      shared: item.tags.filter((tag) => wanted.has(tag.toLowerCase())).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared || new Date(b.item.date).getTime() - new Date(a.item.date).getTime(),
    )
    .slice(0, limit)
    .map(({ item }) => item)
}
