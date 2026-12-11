import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  PERSON_ALTERNATE_NAMES,
  PERSON_ALUMNI_OF,
  PERSON_FAMILY_NAME,
  PERSON_GIVEN_NAME,
  PERSON_JOB_TITLE,
  PERSON_LOCALITY,
  PERSON_NAME,
  PERSON_SAME_AS,
  PERSON_WORKS_FOR,
} from "./identity.ts"
import {
  getPersonAuthorJsonLd,
  getCaseStudyJsonLd,
  getPersonJsonLd,
  getProfilePageJsonLd,
  getWebSiteJsonLd,
} from "./json-ld.ts"

describe("Person JSON-LD", () => {
  it("identifies Andrés Coello Goyes with confirmed profile fields", () => {
    const person = getPersonJsonLd()

    assert.equal(person.name, PERSON_NAME)
    assert.deepEqual(person.alternateName, [...PERSON_ALTERNATE_NAMES])
    assert.equal(person.givenName, PERSON_GIVEN_NAME)
    assert.equal(person.familyName, PERSON_FAMILY_NAME)
    assert.equal(person.jobTitle, PERSON_JOB_TITLE)
    assert.deepEqual(
      person.worksFor.map((organization) => organization.name),
      PERSON_WORKS_FOR.map((organization) => organization.name),
    )
    assert.equal(person.address.addressLocality, PERSON_LOCALITY)
    assert.equal(person.address.addressCountry, "EC")
    assert.equal(person.alumniOf.name, PERSON_ALUMNI_OF)
    assert.equal(person.knowsLanguage, "es")
    assert.deepEqual(
      person.sameAs,
      PERSON_SAME_AS.map((profile) => profile.href),
    )
    assert.ok(person.sameAs.includes("https://x.com/acoellogoyes"))
    assert.ok(person.sameAs.includes("https://www.classgap.com/es/tutor/andres-coello-web-tech"))
  })

  it("lists DevLokos and Meniuz as employers and leaves Artemis out", () => {
    const person = getPersonJsonLd()
    const names = person.worksFor.map((organization) => organization.name)

    assert.deepEqual(names, ["DevLokos", "Meniuz"])
    assert.ok(person.worksFor.every((organization) => organization["@type"] === "Organization"))
    assert.equal(JSON.stringify(person).includes("Artemis"), false)
  })

  it("reuses the person @id as author and website publisher", () => {
    const person = getPersonJsonLd()
    const author = getPersonAuthorJsonLd()
    const website = getWebSiteJsonLd()

    assert.equal(author["@id"], person["@id"])
    assert.equal(author.name, PERSON_NAME)
    assert.equal(website.name, PERSON_NAME)
    assert.equal(website.publisher["@id"], person["@id"])
  })
})

describe("Person offers", () => {
  it("uses makesOffer with a nested Service, not a top-level offers", () => {
    const person = getPersonJsonLd() as Record<string, unknown>
    const offers = person.makesOffer as { "@type": string; itemOffered: { "@type": string } }[]

    assert.equal("offers" in person, false)
    assert.equal(offers[0]["@type"], "Offer")
    assert.equal(offers[0].itemOffered["@type"], "Service")
  })
})

describe("Case study JSON-LD", () => {
  it("is a CreativeWork without invented dates", () => {
    const item = getCaseStudyJsonLd({
      url: "https://andrescoellog.com/proyectos/tayos",
      title: "Tayos",
      description: "Asistente LLM",
      image: "https://andrescoellog.com/x.png",
      stack: ["TypeScript", "Gemini"],
    }) as Record<string, unknown>

    assert.equal(item["@type"], "CreativeWork")
    assert.equal("datePublished" in item, false)
    assert.equal(item.keywords, "TypeScript, Gemini")
  })
})

describe("ProfilePage JSON-LD", () => {
  it("points /sobre-mi at the same Person node", () => {
    const person = getPersonJsonLd()
    const page = getProfilePageJsonLd()

    assert.equal(page["@type"], "ProfilePage")
    assert.equal(page.url, "https://andrescoellog.com/sobre-mi")
    assert.equal(page.mainEntity["@id"], person["@id"])
  })

  it("does not repeat the Person node the root layout already emits", () => {
    const page = getProfilePageJsonLd() as Record<string, unknown>

    assert.equal("@graph" in page, false)
    assert.notEqual(page["@type"], "Person")
  })
})
