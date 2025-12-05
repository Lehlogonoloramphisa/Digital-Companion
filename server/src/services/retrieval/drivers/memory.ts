import { embedText } from "../../embeddings.js";
import { sampleDocuments } from "../dataset.js";
import { cosineSimilarity } from "../vectorMath.js";
import { RetrievedContext, UserContext } from "../../../types.js";

const embeddingCache = new Map<string, number[]>();

export async function memoryVectorSearch(params: {
  query: string;
  user: UserContext;
  limit: number;
}): Promise<RetrievedContext[]> {
  // RBAC filter: only docs matching user's roles (or public if no allowedRoles).
  const accessible = sampleDocuments.filter((doc) => canAccess(doc.allowedRoles, params.user.roles));

  // Ensure embeddings cached for docs.
  for (const doc of accessible) {
    if (!embeddingCache.has(doc.id)) {
      const emb = await embedText(doc.body);
      embeddingCache.set(doc.id, emb);
    }
  }

  const queryEmbedding = await embedText(params.query);
  const scored = accessible
    .map((doc) => ({
      doc,
      score: cosineSimilarity(queryEmbedding, embeddingCache.get(doc.id) || [])
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, params.limit)
    .map((x) => ({
      sourceId: x.doc.id,
      title: x.doc.title,
      snippet: x.doc.body,
      score: x.score,
      metadata: { tags: x.doc.tags, sensitivity: x.doc.sensitivity },
      allowedRoles: x.doc.allowedRoles
    }));

  return scored;
}

function canAccess(allowedRoles: string[] | undefined, userRoles: string[]) {
  if (!allowedRoles || allowedRoles.length === 0) return true;
  return allowedRoles.some((role) => userRoles.includes(role));
}
