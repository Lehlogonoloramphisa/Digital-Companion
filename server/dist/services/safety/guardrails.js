// Replace with DLP/PII filters or policy checks.
const blocked = ["password", "ssn", "social security"];
export function applyGuardrails(text) {
    const clean = text.trim();
    if (!clean.length)
        return "I cannot answer that right now.";
    const lower = clean.toLowerCase();
    if (blocked.some((term) => lower.includes(term))) {
        return "I can't share sensitive information.";
    }
    return clean;
}
