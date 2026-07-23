"use client";

// Magic UI "Light Rays" 컴포넌트 이식 (https://magicui.design/docs/components/light-rays)
// motion/react -> framer-motion(프로젝트 기존 의존성)으로 교체, cn() 의존성 제거.

import { useState, type CSSProperties } from "react";
import { motion } from "framer-motion";

interface LightRaysProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  color?: string;
  blur?: number;
  speed?: number;
  length?: string;
}

type LightRay = {
  id: string;
  left: number;
  rotate: number;
  width: number;
  swing: number;
  delay: number;
  duration: number;
  intensity: number;
};

const createRays = (count: number, cycle: number): LightRay[] => {
  if (count <= 0) return [];

  return Array.from({ length: count }, (_, index) => {
    const left = 8 + Math.random() * 84;
    const rotate = -28 + Math.random() * 56;
    const width = 160 + Math.random() * 160;
    const swing = 0.8 + Math.random() * 1.8;
    const delay = Math.random() * cycle;
    const duration = cycle * (0.75 + Math.random() * 0.5);
    const intensity = 0.6 + Math.random() * 0.5;

    return { id: `${index}-${Math.round(left * 10)}`, left, rotate, width, swing, delay, duration, intensity };
  });
};

const Ray = ({ left, rotate, width, swing, delay, duration, intensity }: LightRay) => {
  return (
    <motion.div
      className="pointer-events-none absolute -top-[12%] left-[var(--ray-left)] h-[var(--light-rays-length)] w-[var(--ray-width)] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-[color-mix(in_srgb,var(--light-rays-color)_70%,transparent)] to-transparent opacity-0 mix-blend-screen blur-[var(--light-rays-blur)]"
      style={{ "--ray-left": `${left}%`, "--ray-width": `${width}px` } as CSSProperties}
      initial={{ rotate }}
      animate={{
        opacity: [0, intensity, 0],
        rotate: [rotate - swing, rotate + swing, rotate - swing],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
        repeatDelay: duration * 0.1,
      }}
    />
  );
};

export function LightRays({
  className,
  style,
  count = 7,
  color = "rgba(160, 210, 255, 0.2)",
  blur = 36,
  speed = 14,
  length = "70vh",
  ...props
}: LightRaysProps) {
  const cycleDuration = Math.max(speed, 0.1);
  // 서버/클라이언트 하이드레이션 불일치를 피하기 위해 dynamic(ssr:false)로만 렌더되는 것을 전제로,
  // 최초 렌더 시 한 번만 무작위 광선을 생성한다(이후 count/speed 변경은 이 데코레이션 컴포넌트 용도상 없음).
  const [rays] = useState<LightRay[]>(() => createRays(count, cycleDuration));

  return (
    <div
      className={["pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]", className]
        .filter(Boolean)
        .join(" ")}
      style={
        {
          "--light-rays-color": color,
          "--light-rays-blur": `${blur}px`,
          "--light-rays-length": length,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={
            {
              background:
                "radial-gradient(circle at 20% 15%, color-mix(in srgb, var(--light-rays-color) 45%, transparent), transparent 70%)",
            } as CSSProperties
          }
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={
            {
              background:
                "radial-gradient(circle at 80% 10%, color-mix(in srgb, var(--light-rays-color) 35%, transparent), transparent 75%)",
            } as CSSProperties
          }
        />
        {rays.map((ray) => (
          <Ray key={ray.id} {...ray} />
        ))}
      </div>
    </div>
  );
}
