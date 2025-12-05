import Fastify from "fastify";
import cors from "@fastify/cors";
import { registerChatRoutes } from "./routes/chat.js";
import { config } from "./config.js";
async function start() {
    const app = Fastify({ logger: { level: config.logLevel } });
    await app.register(cors, { origin: true });
    registerChatRoutes(app);
    try {
        await app.listen({ port: config.port, host: "0.0.0.0" });
        app.log.info(`Server listening on ${config.port}`);
    }
    catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}
start();
