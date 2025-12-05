import OpenAI from "openai";
import { config } from "../../config.js";
// DeepSeek client (OpenAI-compatible) using env flag
const dsClient = config.deepseekApiKey
    ? new OpenAI({
        apiKey: config.deepseekApiKey,
        baseURL: config.deepseekBaseUrl || "https://api.deepseek.com/v1"
    })
    : null;
// OpenAI client fallback
const client = config.openAiApiKey
    ? new OpenAI({ apiKey: config.openAiApiKey, baseURL: config.openAiBaseUrl })
    : null;
export async function chatCompletion(params) {
    const systemPrompt = "You are a concise business assistant. Cite retrieved document sources when available.";
    console.log("DeepSeek API key:", config.deepseekApiKey ? "SET" : "MISSING");
    console.log("OpenAI API key:", config.openAiApiKey ? "SET" : "MISSING");
    console.log("dsClient:", !!dsClient, "openAiClient:", !!client);
    // Prefer DeepSeek
    if (dsClient) {
        try {
            const response = await dsClient.chat.completions.create({
                model: "deepseek-chat",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: params.prompt }
                ],
                user: params.user.id.slice(0, 64)
            });
            const text = response.choices?.[0]?.message?.content;
            if (text && text.trim().length > 0)
                return text;
        }
        catch (err) {
            if (err?.status === 429)
                return "DeepSeek is rate-limited. Please try again shortly.";
            console.warn("DeepSeek chat failed:", err?.message || err);
        }
    }
    // Fallback to OpenAI
    if (client) {
        try {
            const response = await client.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: params.prompt }
                ],
                user: params.user.id.slice(0, 64)
            });
            return response.choices?.[0]?.message?.content || "I couldn't generate a response right now.";
        }
        catch (err) {
            console.warn("OpenAI chat failed:", err?.message || err);
        }
    }
    // Fallback mock
    return `Echo (mocked LLM): ${params.prompt.slice(-400)}`;
}
