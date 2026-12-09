import { PERSON_NAME } from "./identity.ts"
import { getPersonId } from "./json-ld.ts"
import { absoluteUrl, getSiteUrl } from "./site.ts"

export const DEVFEST_POST_SLUG = "rag-multi-tenant-gemini-qdrant"

const DEVFEST_EVENT_URL =
  "https://gdg.community.dev/events/details/google-gdg-santo-domingo-de-los-tsachilas-presents-devfest-tsachilas-2026-construye-el-futuro-con-ia/"
const GDG_TSACHILAS_URL = "https://gdg.community.dev/gdg-santo-domingo-de-los-tsachilas/"
const DEVFEST_PRESENTATION_URL =
  "https://docs.google.com/presentation/d/1zuf6UUiGX4uW3LgDDZfsPJdxQCShzxPoAA34s1rQTKY/edit"
const DEVFEST_TALK_TITLE = "RAG multi-tenant con Gemini y Qdrant: quiero algo picante y barato"

export function getDevFestEventId(): string {
  return `${getSiteUrl()}/blog/${DEVFEST_POST_SLUG}#event`
}

function getGdgTsachilasOrganization() {
  return {
    "@type": "Organization",
    name: "GDG Tsáchilas",
    alternateName: "GDG Santo Domingo de los Tsachilas",
    url: GDG_TSACHILAS_URL,
  }
}

/**
 * DevFest Tsáchilas 2026, the only talk with a confirmed date, venue and hours in this site's
 * content (blog post, 21 nov. 2026, 8:30 a 14:00). Other talks have no date, so they get no Event.
 */
export function getDevFestEventJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": getDevFestEventId(),
    name: "DevFest Tsáchilas 2026",
    description: `Primer DevFest de Santo Domingo de los Tsáchilas, organizado por GDG Tsáchilas. ${PERSON_NAME} dio la charla «${DEVFEST_TALK_TITLE}».`,
    startDate: "2026-11-21T08:30:00-05:00",
    endDate: "2026-11-21T14:00:00-05:00",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    inLanguage: "es",
    url: DEVFEST_EVENT_URL,
    image: absoluteUrl("/blog/rag-multi-tenant-gemini-qdrant/devfest-tsachilas-2026-poster.jpg"),
    location: {
      "@type": "Place",
      name: "Alaïa 2.0",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Avenida La Lorena",
        addressLocality: "Santo Domingo de los Tsáchilas",
        addressCountry: "EC",
      },
    },
    organizer: getGdgTsachilasOrganization(),
    performer: { "@id": getPersonId() },
  }
}

/** Extra BlogPosting properties for the DevFest post: event, community and slides. */
export function getDevFestPostRelations() {
  return {
    about: { "@id": getDevFestEventId() },
    mentions: [
      getGdgTsachilasOrganization(),
      {
        "@type": "PresentationDigitalDocument",
        name: DEVFEST_TALK_TITLE,
        url: DEVFEST_PRESENTATION_URL,
        author: { "@id": getPersonId() },
      },
    ],
  }
}
