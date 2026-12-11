import type { Metadata } from "next"
import { BlogCard } from "@/components/BlogCard"
import { getAllPosts } from "@/lib/mdx"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Blog",
  shareTitle: "Blog | Andrés Coello Goyes",
  description:
    "Artículos de Andrés Coello Goyes sobre backend con Node.js y TypeScript: resiliencia, RAG con Qdrant y Gemini, CI/CD con AWS CodeBuild y carrera.",
  path: "/blog",
})

export default function BlogIndexPage() {
  const posts = getAllPosts()

  return (
    <main
      id="contenido-principal"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <header className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Blog</h1>
        <p className="mt-4 text-lg text-muted-foreground">Notas de desarrollo y arquitectura.</p>
      </header>

      {posts.length === 0 ? (
        <p className="text-muted-foreground">
          Aún no hay publicaciones. Añade un archivo `.mdx` en `content/blog`.
        </p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
