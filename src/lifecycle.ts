import type { PromptSurface } from "@promptsurface/core"

const clients = new Set<PromptSurface>()
let hooksInstalled = false

async function shutdownAll(): Promise<void> {
  await Promise.all([...clients].map((client) => client.shutdown()))
}

export function registerClient(client: PromptSurface): void {
  clients.add(client)
}

export function installLifecycleHooksOnce(): void {
  if (hooksInstalled) return
  hooksInstalled = true

  process.on("beforeExit", () => {
    void shutdownAll()
  })

  for (const signal of ["SIGTERM", "SIGINT"] as const) {
    process.once(signal, () => {
      void shutdownAll().finally(() => {
        process.kill(process.pid, signal)
      })
    })
  }
}
