import {
  DEFAULT_INGEST_ENDPOINT,
  PromptSurface,
  type PromptSurfaceConfigInput,
} from "@promptsurface/core"
import { installLifecycleHooksOnce, registerClient } from "./lifecycle"
import { HttpTransport } from "./transport"

export type CreatePromptSurfaceConfig = PromptSurfaceConfigInput & {
  /** Register process lifecycle hooks (default true). */
  lifecycleHooks?: boolean
}

export function createPromptSurface(config: CreatePromptSurfaceConfig): PromptSurface {
  const { lifecycleHooks = true, ...schemaInput } = config
  const endpoint = schemaInput.endpoint ?? DEFAULT_INGEST_ENDPOINT

  const client = new PromptSurface({
    ...schemaInput,
    sender: new HttpTransport({
      apiKey: schemaInput.apiKey,
      endpoint,
    }),
    sdk: {
      name: "@promptsurface/node",
      version: __PROMPTSURFACE_NODE_VERSION__,
    },
  })

  if (lifecycleHooks) {
    registerClient(client)
    installLifecycleHooksOnce()
  }

  return client
}
