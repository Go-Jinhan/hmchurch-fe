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
};

/**
 * 사용자 프로필 아바타. 등록교인/새신자는 회전 링(registered-avatar-ring)을 둘러 강조한다.
 */
export default function UserAvatar({
  user,
  size = 40,
  className = "",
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
        className={`h-full w-full overflow-hidden rounded-full bg-brand-grey/30 dark:bg-black/20 ${
          pastorProfile
            ? "senior-pastor-avatar-frame"
            : "border border-brand-gold/20"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarSrc}
          alt="프로필 아바타"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
