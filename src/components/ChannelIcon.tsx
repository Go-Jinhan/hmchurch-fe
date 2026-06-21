import { useId } from "react";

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
  const uniqueId = useId();
  const instagramGradientId = `instagram-gradient-${uniqueId.replace(/:/g, "")}`;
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
          {/* 컵 본체 */}
          <path d="M7 11.5C7 15.5 8.8 18 12 18C15.2 18 17 15.5 17 11.5H7Z" fill="#FFFFFF" />
          {/* 컵 손잡이 */}
          <path d="M17 13.5C18.2 13.5 19 13.8 19 14.5C19 15.2 18.2 15.5 17 15.5" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          {/* 나뭇잎 */}
          <path d="M10.7 8.5C9.5 7.5 10.2 5.5 11.7 4.7C13.5 3.7 15.2 5 14.3 7C13.5 8.7 11.7 9.2 10.7 8.5Z" fill="#FFFFFF" />
        </svg>
      );
    case "naverBand":
      return (
        <svg {...commonProps}>
          <rect width="24" height="24" rx="6" fill="#06C755" />
          {/* 밴드 'b' 로고 */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 17c-2.21 0-4-1.79-4-4 0-1.86 1.28-3.41 3-3.86V7.07c-2.28.46-4 2.48-4 4.93 0 2.76 2.24 5 5 5 2.76 0 5-2.24 5-5 0-1.04-.32-2.01-.86-2.82l-1.42 1.42c.18.43.28.9.28 1.4 0 2.21-1.79 4-4 4zm1-8.93V6c0-1.1-.9-2-2-2s-2 .9-2 2v2.07c-1.72.45-3 2-3 3.93 0 2.21 1.79 4 4 4s4-1.79 4-4c0-1.93-1.28-3.48-3-3.93z"
            fill="#FFFFFF"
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
              id={instagramGradientId}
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
          <rect width="24" height="24" rx="6" fill={`url(#${instagramGradientId})`} />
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
