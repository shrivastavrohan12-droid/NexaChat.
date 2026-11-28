import { useChat } from "../../hooks/useChat.js";
import BrandLogo from "../BrandLogo/BrandLogo.jsx";
import "./Sidebar.css";

export const Sidebar = () => {
  const {
    allThreads,
    currThreadId,
    startNewChat,
    loadThread,
    deleteThread,
    isSidebarOpen,
    setIsSidebarOpen,
  } = useChat();

  return (
    <>
      {isSidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`} aria-label="Chat history sidebar">
        <div className="sidebar-top">
          <div className="sidebar-brand-row">
            <div className="sidebar-brand">
              <BrandLogo size={24} className="logo-img" />
              <span className="sidebar-brand-name">NexaChat</span>
            </div>
            <button
              className="sidebar-close-btn"
              onClick={() => setIsSidebarOpen(false)}
              aria-label="Close sidebar"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <button className="new-chat-btn" onClick={startNewChat}>
            <span className="new-chat-left">
              <i className="fa-solid fa-plus"></i>
              <span className="new-chat-text">New chat</span>
            </span>
            <i className="fa-solid fa-pen-to-square"></i>
          </button>
        </div>

        <div className="sidebar-history-container">
          <p className="history-label">Recent Chats</p>
          {allThreads.length === 0 ? (
            <p className="empty-history-text">No conversation history yet</p>
          ) : (
            <ul className="history-list">
              {allThreads.map((thread) => {
                const isActive = thread.threadId === currThreadId;
                return (
                  <li
                    key={thread.threadId}
                    className={`history-item ${isActive ? "active" : ""}`}
                    onClick={() => loadThread(thread.threadId)}
                    title={thread.title}
                  >
                    <div className="history-item-content">
                      <i className="fa-regular fa-message item-icon"></i>
                      <span className="item-title">{thread.title || "Untitled"}</span>
                    </div>
                    <button
                      className="delete-thread-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteThread(thread.threadId);
                      }}
                      title="Delete thread"
                      aria-label={`Delete thread ${thread.title}`}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="sidebar-footer">
          <div className="footer-tagline">
            <span className="dot"></span>
            <span>NexaChat &bull; Think smarter. Create faster.</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
