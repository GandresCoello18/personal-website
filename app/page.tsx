import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { TalksSection } from "@/components/talks-section"
import { BlogSection } from "@/components/blog-section"
import { VideosSection } from "@/components/videos-section"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { getDevFestEventJsonLd } from "@/lib/events"
import { getWebSiteJsonLd } from "@/lib/json-ld"
import { MAIN_CONTENT_ID } from "@/lib/nav"
import { buildPageMetadata } from "@/lib/seo"
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/identity"

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
})

export default function Home() {
  const webSiteJsonLd = getWebSiteJsonLd()
  const eventJsonLd = getDevFestEventJsonLd()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <Header />
      <main id={MAIN_CONTENT_ID} className="min-h-screen bg-background">
        <Hero />
        <Experience />
        <Projects />
        <BlogSection />
        <TalksSection videoPreview={<VideosSection compact />} />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
