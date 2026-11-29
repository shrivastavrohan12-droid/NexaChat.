import BrandLogo from "../BrandLogo/BrandLogo.jsx";

export const ChatPreviewCard = ({ showInput = true, compact = false, className = "" }) => (
  <div
    className={`chat-preview-card ${compact ? "chat-preview-card--compact" : ""} ${className}`.trim()}
    aria-hidden="true"
    aria-label="Example NexaChat conversation preview"
  >
    <div className="chat-preview-user-row">
      <div className="chat-preview-user-bubble">
        Help me plan a three-day offsite for a team of twelve.
      </div>
    </div>

    <div className="chat-preview-assistant-row">
      <BrandLogo size={compact ? 22 : 24} flat className="chat-preview-avatar" />
      <div className="chat-preview-assistant-copy">
        <p>
          Happy to. A few questions first: is the goal planning, bonding, or both, and do you
          have a budget range in mind?
        </p>
        <p>
          Meanwhile, here is a simple shape: a working morning, a shared afternoon activity, and
          open evenings.
        </p>
      </div>
    </div>

    {showInput && (
      <div className="chat-preview-input-row">
        <span className="chat-preview-placeholder">Message NexaChat</span>
        <span className="chat-preview-send">
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    )}
  </div>
);

export default ChatPreviewCard;
