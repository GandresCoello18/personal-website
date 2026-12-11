import {
  PERSON_ALTERNATE_NAMES,
  PERSON_ALUMNI_OF,
  PERSON_COUNTRY_CODE,
  PERSON_FAMILY_NAME,
  PERSON_GIVEN_NAME,
  PERSON_JOB_TITLE,
  PERSON_KNOWS_ABOUT,
  PERSON_KNOWS_LANGUAGE,
  PERSON_LOCALITY,
  PERSON_NAME,
  PERSON_SAME_AS,
  PERSON_SCHEMA_DESCRIPTION,
  PERSON_WORKS_FOR,
} from "./identity.ts"
import { getSiteUrl } from "./site.ts"

export function getPersonId(): string {
  return `${getSiteUrl()}/#person`
}

export function getPersonJsonLd() {
  const siteUrl = getSiteUrl()

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": getPersonId(),
    name: PERSON_NAME,
    alternateName: [...PERSON_ALTERNATE_NAMES],
    givenName: PERSON_GIVEN_NAME,
    familyName: PERSON_FAMILY_NAME,
    jobTitle: PERSON_JOB_TITLE,
    worksFor: PERSON_WORKS_FOR.map((organization) => ({
      "@type": "Organization",
      ...organization,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: PERSON_LOCALITY,
      addressCountry: PERSON_COUNTRY_CODE,
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: PERSON_ALUMNI_OF,
    },
    knowsLanguage: PERSON_KNOWS_LANGUAGE,
    url: siteUrl,
    image: `${siteUrl}/1764558900283.png`,
    sameAs: PERSON_SAME_AS.map((profile) => profile.href),
    description: PERSON_SCHEMA_DESCRIPTION,
    knowsAbout: [...PERSON_KNOWS_ABOUT],
    areaServed: "Global",
    makesOffer: [
      {
        "@type": "Offer",
        name: "Desarrollo backend y arquitectura",
        availability: "https://schema.org/InStock",
        url: `${siteUrl}/#contact`,
        itemOffered: {
          "@type": "Service",
          name: "Desarrollo backend y arquitectura",
        },
      },
    ],
  }
}

export function getPersonAuthorJsonLd() {
  return {
    "@type": "Person",
    "@id": getPersonId(),
    name: PERSON_NAME,
    url: getSiteUrl(),
  }
}

export function getWebSiteJsonLd() {
  const siteUrl = getSiteUrl()

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: PERSON_NAME,
    inLanguage: "es",
    publisher: { "@id": getPersonId() },
  }
}

export function getProfilePageJsonLd() {
  const siteUrl = getSiteUrl()

  // The full Person node is emitted once by the root layout; this page only points at it.
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/sobre-mi#profilepage`,
    url: `${siteUrl}/sobre-mi`,
    name: `Sobre ${PERSON_NAME}`,
    inLanguage: "es",
    mainEntity: { "@id": getPersonId() },
  }
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl()

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  }
}

export function getCaseStudyJsonLd(input: {
  url: string
  title: string
  description: string
  image: string
  stack: string[]
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${input.url}#casestudy`,
    name: input.title,
    headline: input.title,
    description: input.description,
    url: input.url,
    image: input.image,
    keywords: input.stack.join(", "),
    inLanguage: "es",
    author: getPersonAuthorJsonLd(),
    creator: getPersonAuthorJsonLd(),
    publisher: getPersonAuthorJsonLd(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": input.url,
    },
  }
}
