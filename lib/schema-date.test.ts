import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { toSchemaDateTime } from "./schema-date.ts"

describe("toSchemaDateTime", () => {
  it("turns a date-only value into ISO 8601 with Ecuador offset at noon", () => {
    assert.equal(toSchemaDateTime("2026-09-02"), "2026-09-02T12:00:00-05:00")
  })

  it("keeps the calendar day in both UTC and Ecuador", () => {
    const iso = toSchemaDateTime("2026-09-02")
    assert.equal(new Date(iso).toISOString(), "2026-09-02T17:00:00.000Z")
    assert.equal(new Date(iso).toISOString().slice(0, 10), "2026-09-02")
  })

  it("matches ISO 8601 with an explicit time zone", () => {
    assert.match(
      toSchemaDateTime("2026-09-02"),
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/,
    )
  })

  it("leaves values that already include a time unchanged", () => {
    assert.equal(toSchemaDateTime("2026-11-21T08:30:00-05:00"), "2026-11-21T08:30:00-05:00")
  })
})
