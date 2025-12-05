import ModelClient, { isUnexpected } from "@azure-rest/ai-inference";
import { AzureKeyCredential } from "@azure/core-auth";
import { config } from "../../config.js";
export const githubClient = config.githubToken
    ? ModelClient(config.githubEndpoint, new AzureKeyCredential(config.githubToken))
    : null;
export async function githubChatCompletion(prompt, userId) {
    if (!githubClient)
        throw new Error("GitHub model client not configured");
    const response = await githubClient.path("/chat/completions").post({
        body: {
            messages: [
                { role: "system", content: "You are a concise business assistant. Cite retrieved document sources when available." },
                { role: "user", content: prompt }
            ],
            model: config.githubModel
        }
    });
    if (isUnexpected(response)) {
        const err = response.body?.error;
        throw new Error(err ? JSON.stringify(err) : `GitHub Models error ${response.status}`);
    }
    return response.body.choices?.[0]?.message?.content || "No response.";
}
