type Message = { from: "user" | "assistant"; text: string };

// In-memory store for demo; swap with Redis/Postgres.
const sessions = new Map<string, Message[]>();

export async function getSessionMessages(sessionId: string): Promise<Message[]> {
  return sessions.get(sessionId) || [];
}

export async function storeMessage(sessionId: string, message: Message) {
  const history = sessions.get(sessionId) || [];
  history.push(message);
  sessions.set(sessionId, history);
}
