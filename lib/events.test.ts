import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { getDevFestEventId, getDevFestEventJsonLd, getDevFestPostRelations } from "./events.ts"
import { getPersonId } from "./json-ld.ts"

describe("DevFest Tsáchilas 2026 Event", () => {
  it("has the dates and venue stated in the blog post and points to the Person", () => {
    const event = getDevFestEventJsonLd()

    assert.equal(event["@type"], "Event")
    assert.equal(event.startDate, "2026-11-21T08:30:00-05:00")
    assert.equal(event.endDate, "2026-11-21T14:00:00-05:00")
    assert.equal(event.location.name, "Alaïa 2.0")
    assert.equal(event.performer["@id"], getPersonId())
    assert.equal(
      event.organizer.url,
      "https://gdg.community.dev/gdg-santo-domingo-de-los-tsachilas/",
    )
    assert.ok(event.url.startsWith("https://gdg.community.dev/events/details/"))
  })

  it("links the blog post to the event, the community and the slides", () => {
    const relations = getDevFestPostRelations()

    assert.equal(relations.about["@id"], getDevFestEventId())
    assert.equal(relations.mentions[0]["@type"], "Organization")
    assert.equal(relations.mentions[1]["@type"], "PresentationDigitalDocument")
    assert.ok(relations.mentions[1].url?.startsWith("https://docs.google.com/presentation/"))
  })
})
