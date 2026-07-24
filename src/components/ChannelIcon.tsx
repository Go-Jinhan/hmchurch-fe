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
        <img
          src="/images/naver-cafe.jpeg"
          alt="네이버 카페"
          className={`${className} rounded-[6px] object-contain`}
          aria-hidden="true"
        />
      );
    case "naverBand":
      return (
        <img
          src="/images/naver-band.jpeg"
          alt="네이버 밴드"
          className={`${className} rounded-[6px] object-contain`}
          aria-hidden="true"
        />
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
          <defs>
            <linearGradient id="glass-question-bg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#B58359" />
              <stop offset="1" stopColor="#7A5333" />
            </linearGradient>
            <linearGradient id="glass-question-shine" x1="2" y1="2" x2="2" y2="12" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* 입체 골드 베이스 */}
          <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#glass-question-bg)" />

          {/* 글래스 상단 반사 하이라이트 */}
          <rect x="2" y="2" width="20" height="10" rx="6" fill="url(#glass-question-shine)" />

          {/* 은은한 1px 유효 글래스 테두리 */}
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="5.5"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* 물음표 기호 */}
          <path
            d="M9.09 8.8a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 16.8h.01"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
