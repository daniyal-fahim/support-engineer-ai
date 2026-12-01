
import { useState, type FormEvent } from "react";
import "./index.css";

type Message = {
  role: "user" | "assistant";
  content: string;
};

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm Support Engineer AI. Describe your issue and I'll help investigate it."
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message }
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/agent/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.message }
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unable to reach the server.";

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: `Connection error: ${errorMessage}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h1>Support Engineer AI</h1>
            <p>AI-powered customer support assistant</p>
          </div>
        </div>

        <span className="status">
          <span className="status-dot" />
          Development mode
        </span>
      </header>

      <section className="chat-container">
        <div className="chat-heading">
          <h2>How can we help?</h2>
          <p>Describe your problem to start an investigation.</p>
        </div>

        <div className="messages">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.role}`}
            >
              <span className="message-role">
                {message.role === "user" ? "You" : "Support AI"}
              </span>
              <p>{message.content}</p>
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              <span className="message-role">Support AI</span>
              <p>Processing your request...</p>
            </div>
          )}
        </div>

        <form className="composer" onSubmit={sendMessage}>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Describe your support issue..."
            maxLength={2000}
            disabled={loading}
          />

          <button type="submit" disabled={loading || !input.trim()}>
            Send
          </button>
        </form>

        <p className="disclaimer">
          Prototype environment · Do not submit real customer or payment data.
        </p>
      </section>
    </main>
  );
}

export default App;
