import { randomUUID } from "crypto";
import { orchestrateChat } from "../services/orchestrator.js";
export function registerChatRoutes(app) {
    app.post("/chat", async (req, reply) => {
        try {
            const { message, sessionId, user, metadata } = req.body || {};
            if (!message || typeof message !== "string") {
                return reply.code(400).send({ error: "message is required" });
            }
            // Basic user context; replace with real auth middleware.
            const userContext = {
                id: user?.id || "anonymous",
                roles: user?.roles || [],
                locale: user?.locale || "en",
                metadata: metadata || {}
            };
            const response = await orchestrateChat({
                message,
                sessionId: sessionId || randomUUID(),
                user: userContext
            });
            return reply.send(response);
        }
        catch (err) {
            req.log.error({ err }, "chat handler failed");
            return reply.code(500).send({ error: "Chat service unavailable. Please try again shortly." });
        }
    });
}
