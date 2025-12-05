// In-memory store for demo; swap with Redis/Postgres.
const sessions = new Map();
export async function getSessionMessages(sessionId) {
    return sessions.get(sessionId) || [];
}
export async function storeMessage(sessionId, message) {
    const history = sessions.get(sessionId) || [];
    history.push(message);
    sessions.set(sessionId, history);
}
