"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface OzicRing3DProps {
  size?: number;
  className?: string;
  hovered?: boolean;
  interactive?: boolean;
}

export default function OzicRing3D({
  size = 24,
  className = "",
  hovered,
  interactive = true,
}: OzicRing3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const isHoveredRef = useRef(false);

  // 외부에서 hovered prop이 전달되면 이를 우선 반영
  useEffect(() => {
    if (typeof hovered === "boolean") {
      isHoveredRef.current = hovered;
    }
  }, [hovered]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !containerRef.current) return;

    const container = containerRef.current;
    let animationFrameId: number;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 3.2);

    // 2. Renderer (WebGL 지원 여부 안전 처리)
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(size, size);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
    } catch (err) {
      console.warn("WebGL initialization failed for OzicRing3D:", err);
      return;
    }

    // 캔버스 추가
    container.appendChild(renderer.domElement);

    // 3. Geometry (온전한 원형 토러스 + 미세한 타원형 스케일)
    const geometry = new THREE.TorusGeometry(0.88, 0.22, 36, 72);
    const material = new THREE.MeshStandardMaterial({
      color: 0xe2ba82, // 샴페인 골드 베이스
      metalness: 0.92,
      roughness: 0.2,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(1.04, 1.0, 1.0); // 살짝 타원형 비율
    mesh.rotation.x = 0.28; // 입체감 및 두께감을 살리기 위한 상하 16도 기울기 고정
    scene.add(mesh);

    // 4. Lights (스튜디오 3점 조명)
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffeedd, 3.0);
    keyLight.position.set(2.5, 3.5, 3.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xddeeff, 1.5);
    fillLight.position.set(-2.5, -1.5, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.2, 10);
    rimLight.position.set(0, 2.5, -2.5);
    scene.add(rimLight);

    // 5. 호버 인터랙션 이벤트 바인딩 (안전한 부모 요소 탐색)
    let cleanupListeners: (() => void) | undefined;
    if (interactive) {
      const parentButton =
        (container.closest("a, button, [role='button']") as HTMLElement | null) ||
        container.parentElement ||
        container;

      const onMouseEnter = () => {
        if (typeof hovered !== "boolean") {
          isHoveredRef.current = true;
        }
      };
      const onMouseLeave = () => {
        if (typeof hovered !== "boolean") {
          isHoveredRef.current = false;
        }
      };

      parentButton.addEventListener("mouseenter", onMouseEnter);
      parentButton.addEventListener("mouseleave", onMouseLeave);

      cleanupListeners = () => {
        parentButton.removeEventListener("mouseenter", onMouseEnter);
        parentButton.removeEventListener("mouseleave", onMouseLeave);
      };
    }

    // 6. 애니메이션 렌더 루프 (가로 180도 수평 회전 Lerp)
    let currentRotY = 0;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // 호버 시 Y축 180도(Math.PI) 회전, 해제 시 0도 복귀
      const targetRotY = isHoveredRef.current ? Math.PI : 0;
      currentRotY += (targetRotY - currentRotY) * 0.12;

      mesh.rotation.y = currentRotY;
      renderer.render(scene, camera);
    };

    animate();

    // 7. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (cleanupListeners) cleanupListeners();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mounted, size, interactive, hovered]);

  return (
    <div
      ref={containerRef}
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center shrink-0 select-none overflow-visible pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
