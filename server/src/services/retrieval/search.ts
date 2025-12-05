import { config } from "../../config.js";
import { RetrievedContext, UserContext } from "../../types.js";
import { memoryVectorSearch } from "./drivers/memory.js";
import { pgVectorSearch } from "./drivers/pgvector.js";

type SearchParams = {
  query: string;
  user: UserContext;
  limit?: number;
};

export async function search(params: SearchParams): Promise<RetrievedContext[]> {
  const limit = params.limit ?? 4;
  if (config.vectorDriver === "pgvector") {
    return pgVectorSearch({ query: params.query, user: params.user, limit });
  }
  return memoryVectorSearch({ query: params.query, user: params.user, limit });
}
