export type UserContext = {
  id: string;
  roles: string[];
  locale: string;
  metadata: Record<string, unknown>;
};

export type DocumentRecord = {
  id: string;
  title: string;
  body: string;
  tags?: string[];
  sensitivity?: "public" | "internal" | "restricted";
  allowedRoles?: string[]; // RBAC: roles that may access this doc
  embedding?: number[];
};

export type ChatRequest = {
  message: string;
  sessionId: string;
  user: UserContext;
};

export type RetrievedContext = {
  sourceId: string;
  snippet: string;
  score: number;
  title?: string;
  url?: string;
  sourceType?: "internal" | "external";
  metadata?: Record<string, unknown>;
  allowedRoles?: string[];
};

export type ChatResponse = {
  sessionId: string;
  message: string; // legacy for UI
  answer?: string; // alias for message
  citations?: RetrievedContext[];
  retrievedDocs?: RetrievedContext[]; // alias for citations
  telemetryId?: string;
};
