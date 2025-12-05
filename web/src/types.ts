export type RetrievedContext = {
  sourceId: string;
  snippet: string;
  score: number;
  title?: string;
  metadata?: Record<string, unknown>;
};

export type ChatResponse = {
  sessionId: string;
  message: string;
  answer?: string;
  citations?: RetrievedContext[];
  retrievedDocs?: RetrievedContext[];
  telemetryId?: string;
};
