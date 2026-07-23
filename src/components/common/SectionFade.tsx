import type { CSSProperties } from "react";

type SectionFadePosition = "top" | "bottom";

type SectionFadeProps = {
  /** 라이트 모드 섹션 배경색 (공백 구분 RGB, 예: "255 255 255") */
  light: string;
  /** 다크 모드 섹션 배경색 (공백 구분 RGB) */
  dark: string;
  /** 페이드가 뻗어나갈 방향 (기본: 위쪽 = 이전 섹션과의 경계) */
  position?: SectionFadePosition;
  /** 경계 골드 헤어라인 표시 여부 (기본: 표시 안 함) */
  line?: boolean;
};

/**
 * 섹션 경계를 색 단절 없이 이어주는 페이드 오버레이.
 *
 * - 부모 요소에 `relative` 가 필요하며, `overflow-hidden` 이면 잘리므로 주의한다.
 * - 배경색은 섹션이 스스로 알고 있으므로 호출부에서 RGB 값을 넘긴다.
 */
export default function SectionFade({
  light,
  dark,
  position = "top",
  line = false,
}: SectionFadeProps) {
  const colorVars = {
    "--fade-l": light,
    "--fade-d": dark,
  } as CSSProperties;

  return (
    <>
      <div aria-hidden className="section-fade" data-pos={position} style={colorVars} />
      {line && <div aria-hidden className="section-hairline" data-pos={position} />}
    </>
  );
}
