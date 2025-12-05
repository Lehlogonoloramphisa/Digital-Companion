import OpenAI from "openai";
import { config } from "../config.js";

const client = config.openAiApiKey
  ? new OpenAI({ apiKey: config.openAiApiKey, baseURL: config.openAiBaseUrl })
  : null;
const DIM = 128; // fallback embedding size

// Create embeddings via OpenAI when available; otherwise deterministic bag-of-words hashing.
export async function embedText(text: string): Promise<number[]> {
  if (client) {
    const response = await client.embeddings.create({
      model: "text-embedding-3-small",
      input: text
    });
    return response.data[0]?.embedding || [];
  }
  return localHashEmbed(text);
}

function localHashEmbed(text: string): number[] {
  const vec = new Array<number>(DIM).fill(0);
  const tokens = text.toLowerCase().split(/\s+/).filter(Boolean);
  for (const tok of tokens) {
    const idx = hash(tok) % DIM;
    vec[idx] += 1;
  }
  return normalize(vec);
}

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function normalize(vec: number[]): number[] {
  const mag = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0));
  if (!mag) return vec;
  return vec.map((v) => v / mag);
}
