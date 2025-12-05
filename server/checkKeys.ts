// server/checkKeys.ts
import "dotenv/config";

console.log("DeepSeek key:", process.env.DEEPSEEK_API_KEY ? "SET" : "MISSING");
console.log("OpenAI key:", process.env.OPENAI_API_KEY ? "SET" : "MISSING");
