import { SSEDoneEvent, SSEErrorEvent, FollowupResponse } from "./types"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

// =========================
// SEARCH — SSE streaming
// =========================

export interface SearchCallbacks {
  onProgress: (message: string) => void
  onProductsFound: (message: string, products: string[]) => void
  onAnalyzing: (message: string) => void
  onDone: (data: SSEDoneEvent) => void
  onError: (message: string) => void
}

export async function searchStream(
  query: string,
  callbacks: SearchCallbacks
): Promise<void> {
  const response = await fetch(`${API_BASE}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  })

  if (!response.ok) {
    callbacks.onError(`Server error: ${response.status}`)
    return
  }

  const reader = response.body?.getReader()
  const decoder = new TextDecoder()

  if (!reader) {
    callbacks.onError("Could not read response stream")
    return
  }

  let buffer = ""

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })

    const parts = buffer.split("\n\n")
    buffer = parts.pop() || ""

    for (const part of parts) {
      if (!part.trim()) continue

      const lines = part.split("\n")
      let eventType = "message"
      let dataStr = ""

      for (const line of lines) {
        if (line.startsWith("event: ")) eventType = line.slice(7).trim()
        else if (line.startsWith("data: ")) dataStr = line.slice(6).trim()
      }

      if (!dataStr) continue

      try {
        const data = JSON.parse(dataStr)
        switch (eventType) {
          case "progress":       callbacks.onProgress(data.message); break
          case "products_found": callbacks.onProductsFound(data.message, data.products); break
          case "analyzing":      callbacks.onAnalyzing(data.message); break
          case "done":           callbacks.onDone(data as SSEDoneEvent); break
          case "error":          callbacks.onError((data as SSEErrorEvent).message); break
        }
      } catch (e) {
        console.error("Failed to parse SSE data:", e)
      }
    }
  }
}

// =========================
// FOLLOW-UP
// =========================

export async function sendFollowup(
  sessionId: string,
  query: string
): Promise<FollowupResponse> {
  const response = await fetch(`${API_BASE}/followup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, query }),
  })

  if (!response.ok) throw new Error(`Followup failed: ${response.status}`)
  return response.json()
}

// =========================
// DELETE SESSION
// =========================

export async function deleteSession(sessionId: string): Promise<void> {
  await fetch(`${API_BASE}/session/${sessionId}`, {
    method: "DELETE",
  }).catch(console.error)
}

// =========================
// HEALTH CHECK
// =========================

export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/health`)
    return response.ok
  } catch {
    return false
  }
}
