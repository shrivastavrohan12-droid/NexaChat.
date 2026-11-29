export const BrandLogo = ({ size = 32, className = "", flat = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {!flat && (
      <defs>
        <linearGradient id="nexaBrandGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10a37f" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
    )}
    <rect
      width="64"
      height="64"
      rx="16"
      fill={flat ? "#10a37f" : "url(#nexaBrandGrad)"}
    />
    <path
      d="M20 42V22l12 14V22"
      stroke="#ffffff"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M44 20l2.2 4.8L51 27l-4.8 2.2L44 34l-2.2-4.8L37 27l4.8-2.2L44 20z"
      fill="#ffffff"
    />
  </svg>
);

export default BrandLogo;
