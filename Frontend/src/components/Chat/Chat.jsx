import { useEffect, useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import { ScaleLoader } from "react-spinners";
import "highlight.js/styles/github-dark.css";
import { useChat } from "../../hooks/useChat.js";
import BrandLogo from "../BrandLogo/BrandLogo.jsx";
import "./Chat.css";

    // Removed suggestion cards – empty state now only shows greeting
    // STARTER_PROMPTS array and related UI have been deleted.


const CodeBlock = ({ children, ...props }) => {
  const preRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = preRef.current?.innerText || "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="code-block-wrapper">
      <button
        type="button"
        className="copy-code-btn"
        onClick={handleCopy}
        aria-label="Copy code block"
      >
        <i className={`fa-regular ${copied ? "fa-check" : "fa-copy"}`}></i>
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
      <pre ref={preRef} {...props}>
        {children}
      </pre>
    </div>
  );
};

export const Chat = () => {
  const { prevChats, reply, setReply, loading, isLoadingThread } = useChat();
  const [typedMessage, setTypedMessage] = useState(null);
  const messagesEndRef = useRef(null);

  // Smooth word/chunk-preserving typing effect that keeps Markdown newlines intact
  useEffect(() => {
    if (!reply) {
      setTypedMessage(null);
      return;
    }

    const totalLen = reply.length;
    const step = Math.max(4, Math.ceil(totalLen / 90));
    let cursor = Math.min(step, totalLen);
    setTypedMessage(reply.slice(0, cursor));

    const interval = setInterval(() => {
      cursor = Math.min(cursor + step, totalLen);
      setTypedMessage(reply.slice(0, cursor));

      if (cursor >= totalLen) {
        clearInterval(interval);
        setReply(null);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [reply, setReply]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [prevChats, typedMessage, loading]);

  if (isLoadingThread) {
    return (
      <div className="chat-loading-thread">
        <ScaleLoader color="#10a37f" height={24} width={4} radius={2} margin={3} />
        <span>Loading conversation...</span>
      </div>
    );
  }

  if (prevChats.length === 0) {
    return (
      <div className="chat-empty-container">
        <div className="empty-greeting">
          <div className="greeting-logo-wrapper">
            <BrandLogo size={52} className="greeting-logo" />
          </div>
          <h1 className="greeting-title">NexaChat</h1>
          <p className="greeting-tagline">Think smarter. Create faster.</p>
          <p className="greeting-subtitle">
            Ask questions, brainstorm ideas, write code, or explore complex topics.
          </p>
        </div>


      </div>
    );
  }

  const isTypingActive = typedMessage !== null;
  const lastIndex = prevChats.length - 1;

  return (
    <div className="chat-scroll-area">
      <div className="messages-wrapper">
        {prevChats.map((chat, idx) => {
          const isUser = chat.role === "user";
          const isLastAssistantMessage = !isUser && idx === lastIndex;
          const displayContent =
            isLastAssistantMessage && isTypingActive ? typedMessage : chat.content;

          return (
            <div
              key={chat._id || `${chat.role}-${idx}`}
              className={`message-row ${isUser ? "user-row" : "assistant-row"}`}
            >
              {!isUser && (
                <div className="avatar-wrapper assistant-avatar">
                  <BrandLogo size={28} className="ai-avatar-img" />
                </div>
              )}
              <div className={`message-bubble ${isUser ? "user-bubble" : "assistant-bubble"}`}>
                {isUser ? (
                  <p className="user-text">{chat.content}</p>
                ) : (
                  <div className="markdown-content">
                    <ReactMarkdown
                      rehypePlugins={[rehypeHighlight]}
                      components={{ pre: CodeBlock }}
                    >
                      {displayContent}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="message-row assistant-row" aria-live="polite">
            <div className="avatar-wrapper assistant-avatar">
              <BrandLogo size={28} className="ai-avatar-img" />
            </div>
            <div className="message-bubble assistant-bubble thinking-bubble">
              <ScaleLoader color="#10a37f" height={14} width={3} radius={2} margin={2} />
              <span className="thinking-text">NexaChat is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default Chat;
