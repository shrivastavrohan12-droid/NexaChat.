import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth.js";
import { useChat } from "../../hooks/useChat.js";
import BrandLogo from "../BrandLogo/BrandLogo.jsx";
import "./Navbar.css";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { isSidebarOpen, setIsSidebarOpen, aiConfigured } = useChat();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setActiveModal(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-left">
          <button
            className="mobile-menu-btn"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-label="Toggle navigation menu"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
          <div className="model-selector">
            <BrandLogo size={24} className="navbar-brand-icon" />
            <span className="brand-title">NexaChat</span>
            
          </div>
        </div>

        <div className="navbar-right" ref={dropdownRef}>
          <button
            className="user-avatar-btn"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-label="User account menu"
            aria-expanded={dropdownOpen}
          >
            <span className="avatar-text">{getInitials(user?.name)}</span>
          </button>

          {dropdownOpen && (
            <div className="dropdown-menu" role="menu">
              <div className="dropdown-user-info">
                <p className="user-name">{user?.name || "User"}</p>
                <p className="user-email">{user?.email || ""}</p>
              </div>
              <hr className="dropdown-divider" />
              <button
                className="dropdown-item"
                role="menuitem"
                onClick={() => {
                  setDropdownOpen(false);
                  setActiveModal("settings");
                }}
              >
                <i className="fa-solid fa-gear"></i> Settings
              </button>
              <button
                className="dropdown-item"
                role="menuitem"
                onClick={() => {
                  setDropdownOpen(false);
                  setActiveModal("plan");
                }}
              >
                <i className="fa-solid fa-sparkles"></i> NexaChat Pro
              </button>
              <hr className="dropdown-divider" />
              <button
                className="dropdown-item logout-item"
                role="menuitem"
                onClick={() => {
                  setDropdownOpen(false);
                  logout();
                }}
              >
                <i className="fa-solid fa-arrow-right-from-bracket"></i> Log out
              </button>
            </div>
          )}
        </div>
      </header>

      {activeModal && (
        <div
          className="nexa-modal-backdrop"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="nexa-modal" onClick={(e) => e.stopPropagation()}>
            <div className="nexa-modal-header">
              <div className="nexa-modal-title-row">
                <BrandLogo size={24} />
                <h2>{activeModal === "settings" ? "NexaChat Settings" : "NexaChat Pro"}</h2>
              </div>
              <button
                className="nexa-modal-close"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {activeModal === "settings" ? (
              <div className="nexa-modal-body">
                <div className="modal-info-row">
                  <span className="modal-label">Account</span>
                  <span className="modal-value">{user?.name} ({user?.email})</span>
                </div>
                <div className="modal-info-row">
                  <span className="modal-label">AI Provider</span>
                  <span className="modal-value">Google Gemini</span>
                </div>
                <div className="modal-info-row">
                  <span className="modal-label">API Status</span>
                  <span className={`modal-status ${aiConfigured ? "ok" : "warn"}`}>
                    {aiConfigured ? "Connected" : "Missing GEMINI_API_KEY in Backend/.env"}
                  </span>
                </div>
                <p className="modal-note">
                  API credentials are securely managed server-side in <code>Backend/.env</code>.
                </p>
              </div>
            ) : (
              <div className="nexa-modal-body">
                <p className="modal-plan-title">NexaChat Workspace &bull; Active</p>
                <p className="modal-note">
                  Think smarter. Create faster. You have full access to persistent conversation
                  threads, Markdown &amp; syntax-highlighted responses, and Google Gemini AI.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
