import { useState, useEffect, useRef } from "react";
import { ChatResponse } from "../types";

type Message = { from: "user" | "assistant"; text: string; citations?: ChatResponse["citations"] };

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("chat-theme");
    return (saved as "dark" | "light") || "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
    } else {
      root.classList.remove("light");
    }
    localStorage.setItem("chat-theme", theme);
  }, [theme]);

  return { theme, setTheme };
}

export function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([
    { from: "assistant", text: "Hi! How may i assist you?." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => crypto.randomUUID());
  const logRef = useRef<HTMLDivElement | null>(null);
  const { theme, setTheme } = useTheme();
  const [showSettings, setShowSettings] = useState(false);
  const [showCitations, setShowCitations] = useState(true);

  useEffect(() => {
    logRef.current?.scrollTo(0, logRef.current.scrollHeight);
  }, [messages]);

  async function send() {
    if (!input.trim()) return;
    const userMsg = { from: "user" as const, text: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.text, sessionId })
      });
      const data: ChatResponse & { error?: string } = await res.json();
      const text = res.ok
        ? data.answer || data.message || "I couldn't generate a response right now."
        : data.error || "Chat service unavailable.";
      const botMsg = {
        from: "assistant" as const,
        text,
        citations: res.ok ? data.citations || data.retrievedDocs : undefined
      };
      setMessages((m) => [...m, botMsg]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { from: "assistant", text: "Error contacting server. Check console." }
      ]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-widget">
      <div className="app-header">
        <div>
          <h1>AI Chatbot</h1>
          <p className="subtitle">Welcome to AI Chatbot.</p>
        </div>
        <div className="toolbar">
          <div className="pill">Session {sessionId.slice(0, 8)}</div>
          <div className="settings">
            <button
              className="settings-btn"
              onClick={() => setShowSettings((s) => !s)}
              aria-label="Settings"
            >
              ⚙️ Settings
            </button>
            {showSettings && (
              <div className="settings-menu">
                <h4>Appearance</h4>
                <div className="toggle-row">
                  <span>Theme</span>
                  <div className="pill">
                    <button
                      onClick={() => setTheme("light")}
                      style={{ background: theme === "light" ? "var(--accent)" : "transparent", color: theme === "light" ? "white" : "var(--text)", border: "none", padding: "6px 10px", borderRadius: 8, cursor: "pointer" }}
                    >
                      Light
                    </button>
                    <button
                      onClick={() => setTheme("dark")}
                      style={{ background: theme === "dark" ? "var(--accent)" : "transparent", color: theme === "dark" ? "white" : "var(--text)", border: "none", padding: "6px 10px", borderRadius: 8, cursor: "pointer" }}
                    >
                      Dark
                    </button>
                  </div>
                </div>
                <h4>Display</h4>
                <div className="toggle-row">
                  <span>Show citations</span>
                  <label>
                    <input
                      type="checkbox"
                      checked={showCitations}
                      onChange={(e) => setShowCitations(e.target.checked)}
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="chat-log" ref={logRef}>
        {messages.map((m, idx) => (
          <div key={idx} className={`bubble ${m.from}`}>
            <strong>{m.from === "user" ? "You" : "Assistant"}:</strong> {m.text}
            {showCitations && m.citations && m.citations.length > 0 && (
              <div className="citations">
                {m.citations.map((c, cIdx) => (
                  <div key={cIdx} className="citation">
                    <span className="badge">Source {cIdx + 1}</span> {c.title || c.sourceId}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="input-row">
        <input
          type="text"
          placeholder="Ask anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          disabled={loading}
        />
        <button onClick={send} disabled={loading}>
          {loading ? "..." : "Send"}
        </button>
      </div>
      <div className="status">{loading ? "Thinking..." : "Ready"}</div>
    </div>
  );
}
