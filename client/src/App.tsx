
import { useState, type FormEvent } from "react";
import {
  Bot,
  Headphones,
  ShieldCheck,
  Sparkles,
  Send,
  Plus,
  MessageSquare,
  Settings,
  Activity,
  Zap,
  User,
  ChevronDown,
  Paperclip,
  Mic,
  PanelLeftClose,
  CircleHelp,
  Clock3,
} from "lucide-react";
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
        "Hello! I'm Support Engineer AI. Describe your technical issue, error message, or system behavior. I'll help investigate the problem and guide you toward a solution.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/agent/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.message },
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unable to reach the server.";

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: `Connection error: ${errorMessage}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const suggestions = [
    {
      icon: Activity,
      title: "Investigate an error",
      description: "Analyze application errors and unexpected behavior.",
      prompt: "Help me investigate an application error.",
    },
    {
      icon: Zap,
      title: "Troubleshoot an issue",
      description: "Identify possible causes and solutions.",
      prompt: "Help me troubleshoot a technical issue.",
    },
    {
      icon: ShieldCheck,
      title: "Review system health",
      description: "Understand system performance and reliability.",
      prompt: "Help me review my application's system health.",
    },
    {
      icon: MessageSquare,
      title: "Explain a technical issue",
      description: "Get clear explanations of complex problems.",
      prompt: "Explain a technical issue in simple terms.",
    },
  ];

  function startSuggestion(prompt: string) {
    setInput(prompt);
  }

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="logo">
            <div className="logo-icon">
              <Headphones size={21} />
            </div>
            <div className="logo-text">
              <span>Support Engineer</span>
              <small>AI PLATFORM</small>
            </div>
          </div>

          <button
            className="sidebar-collapse"
            aria-label="Sidebar menu"
          >
            <PanelLeftClose size={18} />
          </button>
        </div>

        <button
          className="new-chat"
          onClick={() => {
            setMessages([
              {
                role: "assistant",
                content:
                  "Hello! I'm Support Engineer AI. Describe your issue and I'll help investigate it.",
              },
            ]);
            setInput("");
          }}
        >
          <Plus size={18} />
          <span>New investigation</span>
        </button>

        <div className="sidebar-section">
          <span className="section-label">WORKSPACE</span>

          <button className="nav-item active">
            <MessageSquare size={17} />
            <span>AI Assistant</span>
          </button>

          <button className="nav-item">
            <Activity size={17} />
            <span>System monitoring</span>
            <span className="coming-soon">Soon</span>
          </button>

          <button className="nav-item">
            <ShieldCheck size={17} />
            <span>Knowledge base</span>
            <span className="coming-soon">Soon</span>
          </button>
        </div>

        <div className="sidebar-section history-section">
          <span className="section-label">RECENT ACTIVITY</span>

          <div className="empty-history">
            <Clock3 size={19} />
            <p>Your investigations will appear here.</p>
          </div>
        </div>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <CircleHelp size={17} />
            <span>Help & support</span>
          </button>

          <button className="nav-item">
            <Settings size={17} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">DF</div>
            <div className="profile-info">
              <strong>Developer</strong>
              <span>Personal workspace</span>
            </div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>AI Assistant</strong>
          </div>

          <div className="topbar-right">
            <div className="environment">
              <span className="status-dot" />
              Development environment
            </div>

            <button className="icon-button" aria-label="Settings">
              <Settings size={18} />
            </button>
          </div>
        </header>

        <div className="content-area">
          <div className="chat-wrapper">
            <div className="chat-top-heading">
              <div>
                <div className="eyebrow">
                  <Sparkles size={14} />
                  INTELLIGENT TROUBLESHOOTING
                </div>
                <h1>Your AI Support Engineer</h1>
                <p>
                  Investigate technical problems, understand errors,
                  and find solutions faster.
                </p>
              </div>

              <div className="assistant-status">
                <span className="status-dot" />
                Assistant online
              </div>
            </div>

            <div className="chat-panel">
              <div className="chat-panel-header">
                <div className="chat-agent">
                  <div className="agent-icon">
                    <Bot size={21} />
                  </div>
                  <div>
                    <strong>Support Engineer AI</strong>
                    <span>Technical investigation assistant</span>
                  </div>
                </div>

                <div className="secure-indicator">
                  <ShieldCheck size={15} />
                  Secure session
                </div>
              </div>

              <div className="messages">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`message-row ${message.role}`}
                  >
                    <div className={`message-avatar ${message.role}`}>
                      {message.role === "assistant" ? (
                        <Bot size={18} />
                      ) : (
                        <User size={17} />
                      )}
                    </div>

                    <div className="message-content">
                      <span className="message-name">
                        {message.role === "user"
                          ? "You"
                          : "Support Engineer AI"}
                      </span>
                      <div className="message-bubble">
                        {message.content}
                      </div>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="message-row assistant">
                    <div className="message-avatar assistant">
                      <Bot size={18} />
                    </div>
                    <div className="message-content">
                      <span className="message-name">
                        Support Engineer AI
                      </span>
                      <div className="message-bubble typing">
                        <span />
                        <span />
                        <span />
                        <small>Investigating your request...</small>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {messages.length === 1 && (
                <div className="suggestions">
                  <div className="suggestions-heading">
                    <Sparkles size={15} />
                    <span>What can I help you with?</span>
                  </div>

                  <div className="suggestion-grid">
                    {suggestions.map((item) => {
                      const Icon = item.icon;

                      return (
                        <button
                          key={item.title}
                          className="suggestion-card"
                          onClick={() => startSuggestion(item.prompt)}
                        >
                          <div className="suggestion-icon">
                            <Icon size={18} />
                          </div>
                          <strong>{item.title}</strong>
                          <span>{item.description}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="composer-container">
                <form className="composer" onSubmit={sendMessage}>
                  <textarea
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                      ) {
                        event.preventDefault();
                        event.currentTarget.form?.requestSubmit();
                      }
                    }}
                    placeholder="Describe your technical issue..."
                    maxLength={2000}
                    disabled={loading}
                    rows={2}
                  />

                  <div className="composer-footer">
                    <div className="composer-tools">
                      <button
                        type="button"
                        className="composer-tool"
                        aria-label="Attach file"
                        title="File attachments coming soon"
                      >
                        <Paperclip size={17} />
                      </button>

                      <button
                        type="button"
                        className="composer-tool"
                        aria-label="Voice input"
                        title="Voice input coming soon"
                      >
                        <Mic size={17} />
                      </button>

                      <span className="input-hint">
                        Shift + Enter for a new line
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="send-button"
                      disabled={loading || !input.trim()}
                    >
                      <span>Send message</span>
                      <Send size={15} />
                    </button>
                  </div>
                </form>

                <p className="disclaimer">
                  <ShieldCheck size={13} />
                  Prototype environment. Avoid submitting sensitive
                  customer credentials or payment information.
                </p>
              </div>
            </div>

            <footer className="page-footer">
              <span>SUPPORT ENGINEER AI</span>
              <span>Built for intelligent technical support.</span>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
