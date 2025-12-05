import { Pool } from "pg";
import { embedText } from "../../embeddings.js";
import { config } from "../../../config.js";
import { RetrievedContext, UserContext } from "../../../types.js";

let pool: Pool | null = null;

function getPool(): Pool {
  if (!config.pg.connectionString) {
    throw new Error("PG_CONNECTION_STRING is required for pgvector driver");
  }
  if (!pool) {
    pool = new Pool({ connectionString: config.pg.connectionString });
  }
  return pool;
}

type PgRow = {
  id: string | number;
  title?: string;
  content: string;
  tags?: string[] | null;
  roles_allowed?: string[] | null;
  distance?: number;
};

export async function pgVectorSearch(params: {
  query: string;
  user: UserContext;
  limit: number;
}): Promise<RetrievedContext[]> {
  const emb = await embedText(params.query);
  const client = await getPool().connect();
  try {
    // Roles filter: roles_allowed overlaps with user roles OR is null/empty.
    const sql = `
      SELECT ${config.pg.idColumn} as id,
             ${config.pg.titleColumn} as title,
             ${config.pg.contentColumn} as content,
             ${config.pg.tagsColumn} as tags,
             ${config.pg.rolesColumn} as roles_allowed,
             ${config.pg.embeddingColumn} <-> $1::vector as distance
      FROM ${config.pg.table}
      WHERE (${config.pg.rolesColumn} IS NULL OR cardinality(${config.pg.rolesColumn}) = 0 OR ${config.pg.rolesColumn} && $2::text[])
      ORDER BY ${config.pg.embeddingColumn} <-> $1::vector
      LIMIT $3;
    `;
    const res = await client.query<PgRow>(sql, [emb, params.user.roles, params.limit]);
    return res.rows.map((row: PgRow) => ({
      sourceId: String(row.id),
      title: row.title || "Untitled",
      snippet: row.content,
      score: typeof row.distance === "number" ? 1 / (1 + row.distance) : 0,
      metadata: { tags: row.tags },
      allowedRoles: row.roles_allowed || []
    }));
  } finally {
    client.release();
  }
}
