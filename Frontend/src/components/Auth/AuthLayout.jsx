import { Link, Outlet, useLocation } from "react-router-dom";
import BrandLogo from "../BrandLogo/BrandLogo.jsx";
import ChatPreviewCard from "./ChatPreviewCard.jsx";
import "../../styles/auth-screens.css";
import "./AuthLayout.css";

export const AuthLayout = () => {
  const location = useLocation();
  const isLogin = location.pathname === "/login";

  return (
    <div className="auth-split-screen">
      <aside className="auth-left-panel">
        <div className="auth-left-header">
          <Link to="/" className="auth-brand-lockup">
            <BrandLogo size={28} flat />
            <span>NexaChat</span>
          </Link>

          <div className="auth-mobile-utility">
            {isLogin ? (
              <>
                <span className="auth-top-muted">Don&apos;t have an account?</span>{" "}
                <Link to="/register" className="auth-top-link">
                  Sign up
                </Link>
              </>
            ) : (
              <>
                <span className="auth-top-muted">Have an account?</span>{" "}
                <Link to="/login" className="auth-top-link">
                  Log in
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="auth-left-body">
          <h2 className="auth-panel-headline reveal-line-1">
            Pick up where your thinking left off.
          </h2>
          <p className="auth-panel-subtext reveal-line-2">
            Your conversations stay organised and easy to return to, on any device.
          </p>

          <div className="auth-left-preview">
            <ChatPreviewCard showInput={false} compact />
          </div>
        </div>
      </aside>

      <main className="auth-right-panel">
        <div className="auth-top-utility">
          {isLogin ? (
            <>
              <span className="auth-top-muted">Don&apos;t have an account?</span>{" "}
              <Link to="/register" className="auth-top-link">
                Sign up
              </Link>
            </>
          ) : (
            <>
              <span className="auth-top-muted">Have an account?</span>{" "}
              <Link to="/login" className="auth-top-link">
                Log in
              </Link>
            </>
          )}
        </div>

        <div className="auth-right-center">
          <div key={location.pathname} className="auth-form-stage">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
