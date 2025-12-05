import OpenAI from "openai";
import { config } from "../../config.js";
export const deepseekClient = config.deepseekApiKey
    ? new OpenAI({
        apiKey: config.deepseekApiKey,
        baseURL: config.deepseekBaseUrl || "https://api.deepseek.com/v1"
    })
    : null;
