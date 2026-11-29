import { Link } from "react-router-dom";
import BrandLogo from "../../components/BrandLogo/BrandLogo.jsx";
import ChatPreviewCard from "../../components/Auth/ChatPreviewCard.jsx";
import "../../styles/auth-screens.css";
import "./Welcome.css";

export const Welcome = () => {
  return (
    <div className="welcome-screen">
      <div className="welcome-shell">
        <header className="welcome-topbar">
          <Link to="/" className="auth-brand-lockup">
            <BrandLogo size={28} flat />
            <span>NexaChat</span>
          </Link>

          <Link to="/login" className="welcome-topbar-link">
            Sign in
          </Link>
        </header>

        <main className="welcome-main">
          <div className="welcome-copy-col">
            <h1 className="welcome-headline reveal-line-1">
              A quieter place to think with AI.
            </h1>
            <p className="welcome-subtext reveal-line-2">
              Draft, research and work through ideas in one clear conversation. No clutter, no
              setup.
            </p>

            <div className="welcome-actions reveal-line-3">
              <Link to="/register" className="auth-btn-primary">
                Get started
              </Link>
              <Link to="/login" className="auth-btn-outline">
                Sign in
              </Link>
            </div>

            <p className="welcome-note reveal-line-3">Free to start. No card needed.</p>
          </div>

          <div className="welcome-preview-col">
            <ChatPreviewCard showInput />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Welcome;
