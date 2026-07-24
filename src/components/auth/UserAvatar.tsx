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
        data-glass
        className={`relative h-full w-full overflow-hidden rounded-full bg-brand-grey/30 dark:bg-black/20 ${
          pastorProfile
            ? "senior-pastor-avatar-frame"
            : "border border-white/45 dark:border-white/15"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarSrc}
          alt="프로필 아바타"
          className="h-full w-full object-cover"
        />
        {/*
          아바타는 이미지가 콘텐츠라 ::before 광택이 가려진다.
          이미지 위에 덮는 오버레이로 유리 표면감을 준다 (data-glass 의 커서 빛은 ::after 라 정상 동작).
        */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/28 via-transparent to-black/10 ring-1 ring-inset ring-white/30 dark:from-white/12 dark:ring-white/10"
        />
      </div>
    </div>
  );
}
