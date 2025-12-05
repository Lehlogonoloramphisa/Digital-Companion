import { config } from "../../config.js";
import { RetrievedContext, UserContext } from "../../types.js";

type ExternalSearchParams = {
  query: string;
  user: UserContext;
  limit?: number;
};

type SerpApiResponse = {
  text_blocks?: { snippet?: string }[];
  references?: { link?: string; title?: string; snippet?: string }[];
};

// External search using SerpAPI Google AI Mode. Enforces allowlist on result links.
export async function externalSearch(params: ExternalSearchParams): Promise<RetrievedContext[]> {
  const limit = params.limit ?? 3;
  const allowlist = config.externalAllowlist;

  if (!config.serpApiKey) {
    return [];
  }

  const serpResults = await fetchSerp(params.query);
  const references = serpResults.references || [];
  const textBlocks = (serpResults.text_blocks || []).map((b) => b.snippet).filter(Boolean);

  // Pair references with allowed URLs.
  const allowedRefs = references.filter((r) => r.link && isAllowed(r.link, allowlist)).slice(0, limit);

  const contexts: RetrievedContext[] = allowedRefs.map((ref, idx) => ({
    sourceId: `ext-${idx + 1}`,
    title: ref.title || ref.link || "External source",
    snippet: ref.snippet || textBlocks[idx] || "",
    url: ref.link,
    score: 1 - idx * 0.05,
    sourceType: "external"
  }));

  // If no references passed allowlist, fall back to text blocks only.
  if (contexts.length === 0 && textBlocks.length > 0) {
    return textBlocks.slice(0, limit).map((snippet, idx) => ({
      sourceId: `ext-text-${idx + 1}`,
      title: "External summary",
      snippet: snippet || "",
      score: 0.4 - idx * 0.05,
      sourceType: "external"
    }));
  }

  return contexts;
}

async function fetchSerp(query: string): Promise<SerpApiResponse> {
  const url = `https://serpapi.com/search.json?engine=google_ai_mode&q=${encodeURIComponent(query)}&api_key=${encodeURIComponent(
    config.serpApiKey
  )}`;
  const resp = await fetch(url);
  if (!resp.ok) {
    const body = await resp.text();
    throw new Error(`SerpAPI search failed: ${resp.status} ${body}`);
  }
  return (await resp.json()) as SerpApiResponse;
}

function isAllowed(url: string, allowlist: string[]): boolean {
  try {
    const host = new URL(url).host;
    return allowlist.some((allowed) => host.endsWith(allowed));
  } catch {
    return false;
  }
}
