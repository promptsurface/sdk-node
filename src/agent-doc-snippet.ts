import { createPromptSurface } from "@promptsurface/node"

const client = createPromptSurface({
  apiKey: process.env.PROMPTSURFACE_API_KEY!,
  projectId: process.env.PROMPTSURFACE_PROJECT_ID!,
})

const sessionId = client.startSession("verify promptsurface install")
client.trackToolCall({
  sessionId,
  toolName: "verify",
  status: "success",
  durationMs: 1,
})
client.endSession(sessionId, "success")

await client.shutdown()

const stats = client.getStats()
if (stats.sent < 1) {
  throw new Error(`expected sent >= 1, got ${stats.sent}`)
}
