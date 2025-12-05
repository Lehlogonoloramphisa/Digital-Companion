Digital Companion
=================

Fastify + TypeScript backend with vector retrieval (internal/external) and a React chat UI. DeepSeek is the primary chat model with OpenAI fallback; SerpAPI can supply external snippets (allowlisted).

Contents
--------
- `server/`: API, chat orchestration, DeepSeek/OpenAI client, internal vector search, optional external SerpAPI search, RBAC tagging, in-memory sessions.
- `web/`: Vite + React `ChatWidget`.
- `docs/`: Architecture notes.

Setup
-----
1) Install Node.js 18+.
2) Install dependencies:
   - Backend: `cd server && npm install`
   - Frontend: `cd web && npm install`
3) Env: copy `server/.env.example` → `server/.env` and set:
   - `DEEPSEEK_API_KEY` (chat model) and optional `DEEPSEEK_BASE_URL`.
   - `OPENAI_API_KEY` (embeddings + fallback).
   - Optional external search: `SERPAPI_API_KEY` and `EXTERNAL_ALLOWLIST`.
   - Vector driver: `VECTOR_DRIVER=memory` (default) or `pgvector` with `PG_*` settings.
   - Do NOT commit secrets.

Run locally
-----------
- Backend: `cd server && npm run dev` (http://localhost:3001)
- Frontend: `cd web && npm run dev` (http://localhost:5173)
- Chat UI sends to `/chat`.

Build & production
------------------
- Backend build/start: `cd server && npm run build && npm start`
-,Frontend build: `cd web && npm run build` (outputs to `web/dist`; serve statically and proxy `/chat` to backend).
- Recommend a reverse proxy (NGINX/ALB) for TLS termination and routing to API + static assets.

Test quickly
------------
Curl the API:
```
curl -X POST http://localhost:3001/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"hello","sessionId":"test-1","user":{"id":"u1","roles":["employee"]}}'
```
Watch server logs for client init (DeepSeek/OpenAI) or errors.

Retrieval & RBAC
----------------
- Memory driver: sample docs with `allowedRoles`; embeddings via OpenAI if available, otherwise hash fallback.
- pgvector driver: requires Postgres `vector` extension; filters by `roles_allowed` array column.

External search (optional)
--------------------------
- Set `SERPAPI_API_KEY` and `EXTERNAL_ALLOWLIST`.
- External snippets are fetched via SerpAPI Google AI Mode, filtered by allowlist, merged with internal context.

Production hygiene
------------------
- Keep `.env` out of git; rotate keys if exposed.
- Use a persistent store (Redis/Postgres) for sessions in multi-instance deployments.
