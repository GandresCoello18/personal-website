import type { Metadata } from "next"
import { ClassgapSection } from "@/components/classgap-section"
import { ClassesGallery } from "@/components/classes-gallery"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PaymentMethods } from "@/components/payment-methods"
import { Services } from "@/components/services"
import { Testimonials } from "@/components/testimonials"
import { MAIN_CONTENT_ID } from "@/lib/nav"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Mentoría y clases",
  shareTitle: "Mentoría y clases — Andrés Coello Goyes",
  description:
    "Mentoría 1-on-1 y clases de programación con Andrés Coello Goyes: backend, web y acompañamiento de carrera.",
  shareDescription:
    "Mentoría 1-on-1 y clases de programación: backend, web y acompañamiento de carrera.",
  path: "/mentoria",
})

export default function MentoriaPage() {
  return (
    <>
      <Header />
      <main id={MAIN_CONTENT_ID} className="min-h-screen bg-background">
        <Services />
        <ClassgapSection />
        <Testimonials />
        <ClassesGallery />
        <PaymentMethods />
      </main>
      <Footer />
    </>
  )
}
