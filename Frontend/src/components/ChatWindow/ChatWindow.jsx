import { useRef, useEffect } from "react";
import Navbar from "../Navbar/Navbar.jsx";
import Chat from "../Chat/Chat.jsx";
import { useChat } from "../../hooks/useChat.js";
import "./ChatWindow.css";

export const ChatWindow = () => {
  const { prompt, setPrompt, sendMessage, loading, error, setError } = useChat();
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Auto-resize textarea height based on content
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [prompt]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent?.isComposing) {
      e.preventDefault();
      if (!loading && prompt.trim()) {
        sendMessage();
      }
    }
  };

  const handleSend = () => {
    if (!loading && prompt.trim()) {
      sendMessage();
    }
  };

  return (
    <main className="chat-window">
      <Navbar />

      {error && (
        <div className="error-banner" role="alert">
          <span>
            <i className="fa-solid fa-circle-exclamation"></i> {error}
          </span>
          <button
            className="error-dismiss-btn"
            onClick={() => setError(null)}
            aria-label="Dismiss error message"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      )}

      <Chat />

      <div className="chat-input-area">
        <div className="input-container">
          <textarea
            ref={inputRef}
            className="chat-textarea"
            placeholder="Message NexaChat..."
            value={prompt}
            rows={1}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button
            className={`send-btn ${prompt.trim() && !loading ? "active" : ""}`}
            onClick={handleSend}
            disabled={loading || !prompt.trim()}
            aria-label="Send message"
          >
            <i className="fa-solid fa-arrow-up"></i>
          </button>
        </div>

        <p className="footer-disclaimer">
          NexaChat &bull; Think smarter. Create faster. Verify important information.
        </p>
      </div>
    </main>
  );
};

export default ChatWindow;
