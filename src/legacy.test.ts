import { describe, expect, it } from "vitest"
import * as node from "./index"

describe("pre-rename (Doclight) names", () => {
  it("createDoclight is createPromptSurface", () => {
    expect(node.createDoclight).toBe(node.createPromptSurface)
  })
  it("core's deprecated names are re-exported", () => {
    expect(node.Doclight).toBe(node.PromptSurface)
    expect(node.doclightEventSchema).toBe(node.promptSurfaceEventSchema)
  })
})
