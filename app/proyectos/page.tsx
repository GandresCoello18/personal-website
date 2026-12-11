import type { Metadata } from "next"
import Link from "next/link"
import { getAllCases } from "@/lib/cases"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Proyectos",
  shareTitle: "Proyectos | Andrés Coello Goyes",
  description:
    "Casos de estudio de backend de Andrés Coello Goyes: Tayos (asistente LLM y RAG sobre Odoo), Meniuz (SaaS multi-tenant) y Order Lifecycle (microservicios con eventos).",
  path: "/proyectos",
})

export default function ProyectosIndexPage() {
  const cases = getAllCases()

  return (
    <main
      id="contenido-principal"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <header className="mb-12 max-w-2xl">
        <h1 className="section-title">Proyectos</h1>
        <p className="section-subtitle mt-4">Tayos, Meniuz y el ciclo de una orden.</p>
      </header>
      <ul className="divide-y divide-border border-y border-border">
        {cases.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/proyectos/${item.slug}`}
              className="flex min-h-11 flex-col gap-1 py-5 hover:text-foreground"
            >
              <span className="font-medium text-foreground">{item.title}</span>
              <span className="text-sm text-muted-foreground">{item.summary}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {item.role} · {item.period}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
