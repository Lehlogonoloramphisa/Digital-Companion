import { chatCompletion } from "./llm/index.js";
import { search } from "./retrieval/search.js";
import { externalSearch } from "./retrieval/externalSearch.js";
import { storeMessage, getSessionMessages } from "./storage/sessionStore.js";
import { applyGuardrails } from "./safety/guardrails.js";
import { emitTelemetry } from "./telemetry.js";
import { ChatRequest, ChatResponse, RetrievedContext } from "../types.js";

export async function orchestrateChat(request: ChatRequest): Promise<ChatResponse> {
  const history = await getSessionMessages(request.sessionId);
  const internal = await search({
    query: request.message,
    user: request.user,
    limit: 4
  });
  let external: RetrievedContext[] = [];
  try {
    external = await externalSearch({
      query: request.message,
      user: request.user,
      limit: 3
    });
  } catch (err) {
    console.warn("external search failed, continuing with internal only", err);
  }
  const retrieved = [...internal, ...external];

  const prompt = buildPrompt(history, request.message, retrieved);
  let raw: string;
  try {
    raw = await chatCompletion({
      prompt,
      user: request.user
    });
  } catch (err) {
    raw = "I couldn't generate a response right now.";
  }

  const safe = applyGuardrails(raw);
  await storeMessage(request.sessionId, { from: "user", text: request.message });
  await storeMessage(request.sessionId, { from: "assistant", text: safe });

  const telemetryId = await emitTelemetry({
    sessionId: request.sessionId,
    userId: request.user.id,
    message: request.message,
    response: safe,
    retrieved
  });

  return {
    sessionId: request.sessionId,
    message: safe,
    answer: safe,
    citations: retrieved,
    retrievedDocs: retrieved,
    telemetryId
  };
}

function buildPrompt(
  history: { from: "user" | "assistant"; text: string }[],
  message: string,
  retrieved: RetrievedContext[]
) {
  const context = retrieved
    .map(
      (c, i) =>
        `Source ${i + 1} [${c.sourceType || "internal"}] (${c.title || "untitled"}${c.url ? ` - ${c.url}` : ""}): ${c.snippet}`
    )
    .join("\n");
  const conversation = history
    .map((h) => `${h.from === "user" ? "User" : "Assistant"}: ${h.text}`)
    .join("\n");

  return `You are a business assistant. Answer with cited context and be concise.
Context:
${context || "No documents found."}

Conversation so far:
${conversation}

User: ${message}
Assistant:`;
}
