/**
 * Pre-rename (Doclight) names, kept so code written against `@doclight/node`
 * keeps compiling after switching the import to `@promptsurface/node`.
 * The `@promptsurface/core` re-export carries core's deprecated names too.
 * They will be removed in a future major version.
 */
import { createPromptSurface } from "./create-promptsurface"
import type { CreatePromptSurfaceConfig } from "./create-promptsurface"

/** @deprecated Renamed to {@link createPromptSurface}. */
export const createDoclight = createPromptSurface
/** @deprecated Renamed to {@link CreatePromptSurfaceConfig}. */
export type CreateDoclightConfig = CreatePromptSurfaceConfig
