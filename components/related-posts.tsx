import Link from "next/link"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { BlogPostMeta } from "@/lib/mdx"

type RelatedPostsProps = {
  posts: BlogPostMeta[]
}

/** Up to three posts that share tags with the one being read. */
export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null

  return (
    <section className="mt-16 border-t border-border pt-10" aria-labelledby="related-posts-heading">
      <h2
        id="related-posts-heading"
        className="text-2xl font-semibold tracking-tight text-foreground"
      >
        Sigue leyendo
      </h2>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="flex min-h-11 flex-col gap-1 py-4 hover:text-foreground"
            >
              <span className="font-medium text-foreground">{post.title}</span>
              <time className="font-mono text-xs text-muted-foreground" dateTime={post.date}>
                {format(new Date(post.date), "d MMM yyyy", { locale: es })}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
