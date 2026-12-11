import assert from "node:assert/strict"
import { describe, it } from "node:test"
import {
  ABOUT_DESCRIPTION,
  HOME_DESCRIPTION,
  HOME_TITLE,
  PERSON_ALTERNATE_NAMES,
  PERSON_JOB_TITLE,
  PERSON_NAME,
  PERSON_SCHEMA_DESCRIPTION,
  SITE_DESCRIPTION,
  SITE_TITLE_DEFAULT,
} from "./identity.ts"

describe("public identity", () => {
  it("uses one job title in every title and description", () => {
    assert.equal(PERSON_JOB_TITLE, "Backend Software Engineer")

    for (const text of [
      HOME_TITLE,
      HOME_DESCRIPTION,
      ABOUT_DESCRIPTION,
      SITE_TITLE_DEFAULT,
      SITE_DESCRIPTION,
      PERSON_SCHEMA_DESCRIPTION,
    ]) {
      assert.ok(text.includes(PERSON_JOB_TITLE), text)
      assert.equal(/Backend Engineer/.test(text), false, text)
    }
  })

  it("keeps the accent in the name and the unaccented variant only as an alternate name", () => {
    assert.equal(PERSON_NAME, "Andrés Coello Goyes")
    assert.ok(PERSON_ALTERNATE_NAMES.includes("Andres Coello Goyes"))
    assert.equal(HOME_TITLE.includes("Andres"), false)
  })
})
