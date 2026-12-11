"use client"

import { ExternalLink, Github, GraduationCap, Linkedin, Mail, Youtube } from "lucide-react"
import Link from "next/link"
import { XLogo } from "@/components/icons/x-logo"
import { TrackedAnchor, TrackedLink } from "@/components/tracked-link"
import { UmamiEvents } from "@/lib/umami"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const links = {
    producto: [
      { label: "Sobre Meniuz", href: "https://meniuz.com/about/" },
      { label: "Sobre Classgap", href: "https://classgap.com/about/" },
    ],
    recursos: [
      { label: "Sobre mí", href: "/sobre-mi" },
      { label: "Proyectos", href: "/proyectos" },
      { label: "Blog", href: "/blog" },
      { label: "Videos", href: "/videos" },
      { label: "Mentoría", href: "/mentoria" },
    ],
  }

  const social = [
    {
      icon: Github,
      href: "https://github.com/GandresCoello18",
      label: "GitHub",
      network: "github",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/andrescoellogoyes/",
      label: "LinkedIn",
      network: "linkedin",
    },
    { icon: Mail, href: "mailto:goyeselcoca@gmail.com", label: "Email", network: "email" },
    {
      icon: Youtube,
      href: "https://www.youtube.com/@andrescoellogoyes",
      label: "Youtube",
      network: "youtube",
    },
    { icon: XLogo, href: "https://x.com/acoellogoyes", label: "X", network: "x" },
    {
      icon: GraduationCap,
      href: "https://www.classgap.com/me/andres-coello-web-tech",
      label: "Classgap",
      network: "classgap",
    },
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex size-10 items-center justify-center border border-border">
                <img
                  src="/1764558900283.png"
                  alt="Andrés Coello"
                  className="size-full object-cover"
                />
              </div>
              <span className="font-bold text-foreground">Andrés Coello</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-6">
              Backend Software Engineer. APIs y plataformas SaaS en Node.js, TypeScript, NestJS y
              AWS.
            </p>
            <div className="flex gap-3">
              {social.map((item) => {
                const Icon = item.icon
                const event =
                  item.network === "email" ? UmamiEvents.contactEmail : UmamiEvents.socialClick
                return (
                  <TrackedAnchor
                    key={item.label}
                    href={item.href}
                    event={event}
                    eventData={{ network: item.network, source: "footer" }}
                    className="inline-flex size-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                    title={item.label}
                    aria-label={item.label}
                  >
                    <Icon size={18} />
                  </TrackedAnchor>
                )
              })}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">Producto</h4>
            <ul className="space-y-3">
              {links.producto.map((link) => (
                <li key={link.label}>
                  <TrackedLink
                    href={link.href}
                    event={UmamiEvents.socialClick}
                    eventData={{ network: link.label, source: "footer" }}
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground group"
                  >
                    {link.label}
                    {link.href.startsWith("http") && (
                      <ExternalLink
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    )}
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">Recursos</h4>
            <ul className="space-y-3">
              {links.recursos.map((link) => (
                <li key={link.label}>
                  <TrackedLink
                    href={link.href}
                    event={
                      link.href.includes("blog")
                        ? UmamiEvents.blogCta
                        : link.href.includes("videos")
                          ? UmamiEvents.videosCta
                          : link.href.includes("sobre-mi")
                            ? UmamiEvents.socialClick
                            : UmamiEvents.navServices
                    }
                    eventData={{ source: "footer" }}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© {currentYear} Andrés Coello.</p>
            <p className="text-sm text-muted-foreground">
              Diseñado y desarrollado por Andrés Coello
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
