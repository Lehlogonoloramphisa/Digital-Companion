Architecture Overview
=====================

This starter separates concerns into clear layers so you can replace or extend pieces as needed.

High-Level Flow
---------------
1) User sends a message via web widget (or Slack/Teams adapter you add).
2) API authenticates the request, persists conversation state, and runs the orchestration pipeline:
   - Detect language and intent (stubbed; extend with a light classifier).
   - Retrieve knowledge (hybrid search placeholder; integrate pgvector/Weaviate or your DB).
   - Call the LLM with grounded context (tool-calling ready).
   - Apply safety/policy filters and redact sensitive fields.
3) Response is returned with citations; interaction is logged for analytics/learning.

Components
----------
- UI (web): Vite + React chat widget. Easily embedded and skin-able; add Teams/Slack adapters later.
- API: Fastify + TypeScript with modular routes and services. Includes:
  - `orchestrator`: Conversation pipeline and context management.
  - `retrieval`: Vector search (memory or pgvector) with RBAC filters; extend for hybrid search/graph walks.
  - `llm`: Wrapper for OpenAI/Azure/local vLLM (mocked by default).
  - `connectors`: Stubs for CRM/ERP/HRMS and database access with per-connector RBAC scopes.
  - `storage`: Session and message persistence (in-memory now; swap with Redis/Postgres).
  - `guardrails`: Simple content filter stub; add DLP/PII redaction as needed.
- Analytics: Request/response events emitted via `emitTelemetry`; wire to your warehouse.

Security & Compliance Hooks
---------------------------
- Auth middleware stub; integrate OIDC/SAML and role/attribute checks.
- RBAC tags on retrieval requests; apply document-level filters in `retrieval/search`.
- Data masking/redaction: add scrubbing before returning model output.
- Audit logging: extend `emitTelemetry` to include subject, scopes, and accessed resources.

Extensibility Notes
-------------------
- Add new tools by extending `llm/tooling.ts`.
- Swap retrieval driver:
  - Memory (default): computes embeddings (OpenAI if available; hash fallback) and enforces `allowedRoles`.
  - pgvector: set `VECTOR_DRIVER=pgvector`, configure `PG_*` env vars, and ensure `vector` extension/table exist.
- For multi-language, insert translation in `orchestrator.ts` before retrieval/LLM.
- For feedback-driven improvement, persist thumbs/edits and train supervised/RLHF offline.
