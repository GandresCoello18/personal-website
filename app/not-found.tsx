import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { MAIN_CONTENT_ID } from "@/lib/nav"

/**
 * A 404 must not be indexed and must not claim the home as its canonical. This route sets its own
 * robots (the root layout's `index, follow` and Googlebot string would otherwise sit next to
 * Next's default `noindex`) and drops the inherited canonical.
 */
export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main id={MAIN_CONTENT_ID} className="min-h-[60vh] bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="section-kicker">Error 404</p>
          <h1 className="section-title mt-4">Página no encontrada</h1>
          <p className="section-subtitle mt-4 max-w-xl">
            La dirección no existe o cambió de lugar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">
              Volver al inicio
            </Link>
            <Link href="/blog" className="btn-secondary">
              Ver el blog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
