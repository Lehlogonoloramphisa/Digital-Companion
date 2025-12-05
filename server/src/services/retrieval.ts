import { memoryDocuments, MemoryDocument } from "../memoryDocs";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function searchMemoryDocs(query: string, userRoles: string[]) {
  // Filter docs by RBAC
  const allowedDocs = memoryDocuments.filter(doc =>
    doc.allowedRoles.some(role => userRoles.includes(role))
  );

  // Generate embeddings (if OPENAI_API_KEY is set)
  const docsWithEmbeddings = await Promise.all(
    allowedDocs.map(async doc => {
      let embedding: number[] = [];
      if (process.env.OPENAI_API_KEY) {
        const response = await openai.embeddings.create({
          model: "text-embedding-3-small",
          input: doc.content,
        });
        embedding = response.data[0].embedding;
      } else {
        // Fallback: deterministic hash-based embedding
        embedding = Array(1536).fill(0).map((_, i) => (doc.doc_id + i) % 1);
      }
      return { ...doc, embedding };
    })
  );

  return docsWithEmbeddings;
}
