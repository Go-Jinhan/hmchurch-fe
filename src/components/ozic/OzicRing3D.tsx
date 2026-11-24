"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface OzicRing3DProps {
  size?: number;
  className?: string;
  hovered?: boolean;
  interactive?: boolean;
}

/**
 * 뫼비우스의 띠(Mobius Strip / Twisted Ribbon) 커스텀 지오메트리 생성 함수
 * @param radius 중심 반경
 * @param width 리본 너비
 * @param thickness 입체감을 위한 리본 두께
 * @param segmentsU 원주 방향 분할 수
 * @param segmentsV 단면 방향 분할 수
 */
function createMobiusRibbonGeometry(
  radius = 0.85,
  width = 0.32,
  thickness = 0.08,
  segmentsU = 120,
  segmentsV = 16
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segmentsU; i++) {
    const u = (i / segmentsU) * Math.PI * 2;
    const twist = u / 2;

    const cx = radius * Math.cos(u);
    const cy = radius * Math.sin(u);
    const cz = 0;

    const cosU = Math.cos(u);
    const sinU = Math.sin(u);
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    const wx = -sinT * cosU;
    const wy = -sinT * sinU;
    const wz = cosT;

    const tx = cosT * cosU;
    const ty = cosT * sinU;
    const tz = sinT;

    for (let j = 0; j <= segmentsV; j++) {
      const v = (j / segmentsV - 0.5) * width;
      const h = Math.sin((j / segmentsV) * Math.PI) * thickness;

      const px = cx + v * wx + h * tx;
      const py = cy + v * wy + h * ty;
      const pz = cz + v * wz + h * tz;

      positions.push(px, py, pz);

      normals.push(tx, ty, tz);
      uvs.push(i / segmentsU, j / segmentsV);
    }
  }

  const stride = segmentsV + 1;
  for (let i = 0; i < segmentsU; i++) {
    for (let j = 0; j < segmentsV; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);

      indices.push(a, b, d);
      indices.push(b, c, d);
      indices.push(d, b, a);
      indices.push(d, c, b);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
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

    // 2. Renderer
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
      renderer.toneMappingExposure = 1.2;
    } catch (err) {
      console.warn("WebGL initialization failed for OzicRing3D:", err);
      return;
    }

    container.appendChild(renderer.domElement);

    // 3. Geometry & Material (트위스트 뫼비우스의 띠 링)
    const geometry = createMobiusRibbonGeometry(0.85, 0.32, 0.08, 120, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0xe2ba82, // 샴페인 골드
      metalness: 0.9,
      roughness: 0.18,
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = 0.35;
    scene.add(mesh);

    // 4. Lights (3점 조명 + 포인트 광원)
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffeedd, 3.2);
    keyLight.position.set(2.5, 3.5, 3.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xddeeff, 1.6);
    fillLight.position.set(-2.5, -1.5, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.5, 10);
    rimLight.position.set(0, 2.5, -2.5);
    scene.add(rimLight);

    // 5. 호버 인터랙션 이벤트 바인딩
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

    // 6. 애니메이션 렌더 루프 (호버 시 연속 회전, 마우스 떼면 부드럽게 정지)
    let currentRotY = 0;
    let rotationVelocity = 0;
    const maxVelocity = 0.055; // 호버 시 연속 회전 속도

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isHoveredRef.current) {
        rotationVelocity += (maxVelocity - rotationVelocity) * 0.12;
      } else {
        rotationVelocity += (0 - rotationVelocity) * 0.08;
      }

      currentRotY += rotationVelocity;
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
      className={`relative inline-flex items-center justify-center shrink-0 pointer-events-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
