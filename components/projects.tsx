import { CompactProjectRow } from "@/components/compact-project-row"
import { FeaturedProjectCard } from "@/components/featured-project-card"
import { TrackedLink } from "@/components/tracked-link"
import { getCompactProjects, getFeaturedProjects } from "@/lib/projects"
import { UmamiEvents } from "@/lib/umami"

export function Projects() {
  const featured = getFeaturedProjects()
  const compact = getCompactProjects()

  return (
    <section id="projects" className="bg-background px-4 py-20 sm:px-6 md:py-32 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 space-y-4">
          <h2 className="section-title">Proyectos</h2>
          <p className="section-subtitle max-w-2xl">
            Importadora Sacón está en pruebas; Tayos y Meniuz siguen en producción.
          </p>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {featured.map((project, index) => (
            <FeaturedProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <p className="mb-16 text-base text-muted-foreground">
          Cómo se diseñó cada sistema, con decisiones y arquitectura, en los{" "}
          <TrackedLink
            href="/proyectos"
            event={UmamiEvents.showAllProjects}
            eventData={{ source: "home-cases" }}
            className="text-foreground underline decoration-accent underline-offset-4"
          >
            casos de estudio de Tayos, Meniuz y Order Lifecycle
          </TrackedLink>
          .
        </p>

        <div>
          <h3 className="mb-6 text-xl font-medium tracking-[-0.02em] text-foreground">
            Más proyectos
          </h3>
          <ul className="divide-y divide-border border-y border-border">
            {compact.map((project) => (
              <CompactProjectRow key={project.id} project={project} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
