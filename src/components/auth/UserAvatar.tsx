import {
  getProfileAvatarImage,
  type ChurchPosition,
  type CurrentUser,
  type ProfileAvatar,
  type UserGender,
} from "@/lib/authApi";

type UserAvatarProps = {
  user: {
    profileAvatar: ProfileAvatar;
    gender?: UserGender | null;
    churchPosition?: ChurchPosition | null;
    churchMemberStatus?: CurrentUser["churchMemberStatus"] | ChurchPosition | null;
  };
  /** 아바타 한 변의 픽셀 크기 (기본 40px) */
  size?: number;
  className?: string;
  showGlass?: boolean;
  showBorder?: boolean;
};

/**
 * 사용자 프로필 아바타.
 */
export default function UserAvatar({
  user,
  size = 40,
  className = "",
  showGlass = false,
  showBorder = false,
}: UserAvatarProps) {
  const pastorProfile =
    user.churchPosition === "SENIOR_PASTOR" ||
    user.churchPosition === "PASTOR" ||
    user.profileAvatar === "PASTOR";
  const avatarSrc = getProfileAvatarImage(
    user.profileAvatar,
    user.gender,
    user.churchPosition,
  );

  return (
    <div
      className={`shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <div
        {...(showGlass ? { "data-glass": true } : {})}
        className={`relative h-full w-full overflow-hidden rounded-full bg-brand-grey/30 dark:bg-black/20 ${
          pastorProfile
            ? "senior-pastor-avatar-frame"
            : showBorder
            ? "border border-white/45 dark:border-white/15"
            : ""
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarSrc}
          alt="프로필 아바타"
          className="h-full w-full object-cover"
        />
        {showGlass && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/28 via-transparent to-black/10 ring-1 ring-inset ring-white/30 dark:from-white/12 dark:ring-white/10"
          />
        )}
      </div>
    </div>
  );
}
