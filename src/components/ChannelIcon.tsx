export type ChannelIconName =
  | "youtube"
  | "naverCafe"
  | "naverBand"
  | "facebook"
  | "instagram"
  | "message";

type ChannelIconProps = {
  name: ChannelIconName;
  className?: string;
};

export default function ChannelIcon({
  name,
  className = "h-7 w-7",
}: ChannelIconProps) {
  const commonProps = {
    "aria-hidden": true,
    className,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "youtube":
      return (
        <svg {...commonProps}>
          <rect width="24" height="24" rx="6" fill="#FF0000" />
          <path d="m9.75 8.25 6 3.75-6 3.75v-7.5Z" fill="#FFFFFF" />
        </svg>
      );
    case "naverCafe":
      return (
        <svg {...commonProps}>
          <rect width="24" height="24" rx="6" fill="#03C75A" />
          <path
            d="M6.5 6.5h3.15l4.7 6.75V6.5h3.15v11h-3.15l-4.7-6.75v6.75H6.5v-11Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "naverBand":
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="band-gradient" x1="12" y1="1" x2="12" y2="23" gradientUnits="userSpaceOnUse">
              <stop stopColor="#75EC41" />
              <stop offset="1" stopColor="#00B53A" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#band-gradient)" />
          {/* 바깥 기둥 및 아치 */}
          <path
            d="M7.75 16.5V7.5a3.25 3.25 0 0 1 6.5 0v3.0"
            fill="none"
            stroke="#FFFFFF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          {/* 바깥 큰 원 */}
          <circle
            cx="14.25"
            cy="13.75"
            r="4.75"
            fill="none"
            stroke="#FFFFFF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          {/* 안쪽 작은 원 */}
          <circle
            cx="14.25"
            cy="13.75"
            r="2.25"
            fill="none"
            stroke="#FFFFFF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "facebook":
      return (
        <svg {...commonProps}>
          <rect width="24" height="24" rx="6" fill="#1877F2" />
          <path
            d="M13.55 20v-7h2.35l.35-2.75h-2.7V8.5c0-.8.22-1.34 1.37-1.34h1.46V4.7a19.6 19.6 0 0 0-2.13-.11c-2.1 0-3.55 1.29-3.55 3.66v2H8.32V13h2.38v7h2.85Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg {...commonProps}>
          <defs>
            <radialGradient
              id="instagram-gradient"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="translate(5 21) rotate(-48) scale(27)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFD600" />
              <stop offset=".3" stopColor="#FF7A00" />
              <stop offset=".52" stopColor="#FF0169" />
              <stop offset=".78" stopColor="#D300C5" />
              <stop offset="1" stopColor="#7638FA" />
            </radialGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#instagram-gradient)" />
          <rect
            x="6.5"
            y="6.5"
            width="11"
            height="11"
            rx="3.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
          />
          <circle cx="12" cy="12" r="2.7" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
          <circle cx="15.7" cy="8.5" r="1" fill="#FFFFFF" />
        </svg>
      );
    case "message":
      return (
        <svg {...commonProps} fill="none">
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="6"
            fill="currentColor"
            className="text-brand-gold"
          />
          <path
            d="M7.5 8.25h9M7.5 12h6.5M7.5 15.75h4"
            stroke="currentColor"
            className="text-white dark:text-[#2C1D13]"
            strokeLinecap="round"
            strokeWidth="1.7"
          />
        </svg>
      );
  }
}
