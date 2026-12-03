// Read an OpenAI-compatible SSE chat stream into text deltas.

export async function readDeltas(response: Response, onDelta: (text: string) => void, signal?: AbortSignal): Promise<{ text: string; finish: string | null }> {
  if (!response.body) return { text: "", finish: null };
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let text = "";
  let finish: string | null = null;
  try {
    for (;;) {
      if (signal?.aborted) break;
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const body = trimmed.slice(5).trim();
        if (!body || body === "[DONE]") continue;
        try {
          const chunk = JSON.parse(body) as { choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[] };
          const choice = chunk.choices?.[0];
          const delta = choice?.delta?.content;
          if (delta) {
            text += delta;
            onDelta(delta);
          }
          if (choice?.finish_reason) finish = choice.finish_reason;
        } catch {
          // Ignore keep-alive or partial lines.
        }
      }
    }
  } finally {
    await reader.cancel().catch(() => undefined);
  }
  return { text, finish };
}
