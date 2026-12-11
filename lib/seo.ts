import type { Metadata } from "next"
import { PERSON_JOB_TITLE, PERSON_NAME } from "./identity.ts"

/**
 * Default share image for Open Graph and X (summary_large_image): 1200×630 with the name and
 * title. Kept apart from public/1764558900283.png, which is the square favicon and profile image.
 */
export const DEFAULT_SHARE_IMAGE = {
  url: "/og-andres-coello-goyes.png",
  width: 1200,
  height: 630,
  type: "image/png",
} as const

type PageMetadataInput = {
  /** Browser/search title (the root template adds the site name). */
  title: string
  /** Title for link previews. Defaults to `title`. */
  shareTitle?: string
  description: string
  /** Canonical path, for example `/blog`. */
  path: string
  shareDescription?: string
  type?: "website" | "article"
}

/**
 * Metadata for a page that sets its own Open Graph block. Next replaces the whole `openGraph`
 * object of the root layout but inherits its `twitter` keys, so each page must repeat both.
 */
export function buildPageMetadata({
  title,
  shareTitle,
  description,
  path,
  shareDescription,
  type = "website",
}: PageMetadataInput): Metadata {
  const previewTitle = shareTitle ?? title
  const previewDescription = shareDescription ?? description
  const alt = `${PERSON_NAME}, ${PERSON_JOB_TITLE}`

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: previewTitle,
      description: previewDescription,
      url: path,
      siteName: PERSON_NAME,
      locale: "es_EC",
      images: [{ ...DEFAULT_SHARE_IMAGE, alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: previewTitle,
      description: previewDescription,
      creator: "@acoellogoyes",
      images: [{ url: DEFAULT_SHARE_IMAGE.url, alt }],
    },
  }
}
