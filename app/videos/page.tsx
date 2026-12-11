import type { Metadata } from "next"
import { VideoCard } from "@/components/VideoCard"
import { getAllVideos } from "@/lib/videos"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Videos",
  shareTitle: "Videos | Andrés Coello Goyes",
  description:
    "Charlas y pitches de Andrés Coello Goyes en video: embeddings y Qdrant, Meniuz, alimentos y tecnología, y su camino hacia el trabajo remoto.",
  path: "/videos",
})

export default function VideosIndexPage() {
  const videos = getAllVideos()

  return (
    <main
      id="contenido-principal"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <header className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Videos</h1>
        <p className="mt-4 text-lg text-muted-foreground">Charlas y resúmenes en YouTube.</p>
      </header>

      {videos.length === 0 ? (
        <p className="text-muted-foreground">
          Aún no hay videos. Añade un archivo `.mdx` en `content/videos`.
        </p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <li key={video.slug}>
              <VideoCard video={video} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
