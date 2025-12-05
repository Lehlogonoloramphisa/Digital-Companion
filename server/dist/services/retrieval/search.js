import { config } from "../../config.js";
import { memoryVectorSearch } from "./drivers/memory.js";
import { pgVectorSearch } from "./drivers/pgvector.js";
export async function search(params) {
    const limit = params.limit ?? 4;
    if (config.vectorDriver === "pgvector") {
        return pgVectorSearch({ query: params.query, user: params.user, limit });
    }
    return memoryVectorSearch({ query: params.query, user: params.user, limit });
}
