import "dotenv/config";
export const config = {
    port: Number(process.env.PORT || 3001),
    logLevel: process.env.LOG_LEVEL || "info",
    openAiApiKey: process.env.OPENAI_API_KEY || "",
    openAiBaseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
    deepseekApiKey: process.env.DEEPSEEK_API_KEY || "",
    deepseekBaseUrl: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com/v1",
    vectorDriver: (process.env.VECTOR_DRIVER || "memory"),
    externalAllowlist: (process.env.EXTERNAL_ALLOWLIST || "example.com").split(",").map((d) => d.trim()).filter(Boolean),
    externalSearchUrl: process.env.EXTERNAL_SEARCH_URL || "",
    externalSearchKey: process.env.EXTERNAL_SEARCH_KEY || "",
    serpApiKey: process.env.SERPAPI_API_KEY || "",
    githubToken: process.env.GITHUB_TOKEN || "",
    githubEndpoint: process.env.GITHUB_ENDPOINT || "https://models.github.ai/inference",
    githubModel: process.env.GITHUB_MODEL || "openai/gpt-4o-mini",
    pg: {
        connectionString: process.env.PG_CONNECTION_STRING || "",
        table: process.env.PG_VECTOR_TABLE || "documents",
        embeddingColumn: process.env.PG_VECTOR_EMBEDDING_COLUMN || "embedding",
        idColumn: process.env.PG_VECTOR_ID_COLUMN || "id",
        contentColumn: process.env.PG_VECTOR_CONTENT_COLUMN || "content",
        titleColumn: process.env.PG_VECTOR_TITLE_COLUMN || "title",
        rolesColumn: process.env.PG_VECTOR_ROLES_COLUMN || "roles_allowed",
        tagsColumn: process.env.PG_VECTOR_TAGS_COLUMN || "tags"
    }
};
