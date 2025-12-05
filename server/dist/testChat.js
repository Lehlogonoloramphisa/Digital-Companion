import { chatCompletion } from "./services/llm/index";
async function test() {
    const result = await chatCompletion({
        prompt: "What is the refund policy?",
        user: { id: "u1", roles: ["support"], locale: "en", metadata: {} }
    });
    console.log("Chat result:", result);
}
test();
