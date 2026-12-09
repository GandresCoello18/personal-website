import type { Metadata } from "next"
import { PERSON_JOB_TITLE_SHORT, PERSON_NAME } from "./identity.ts"

/** Default share image: public/1764558900283.png is 800×800. */
export const DEFAULT_SHARE_IMAGE = {
  url: "/1764558900283.png",
  width: 800,
  height: 800,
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
  const alt = `${PERSON_NAME}, ${PERSON_JOB_TITLE_SHORT}`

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
