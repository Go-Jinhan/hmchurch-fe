"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface OzicRing3DProps {
  size?: number;
  className?: string;
  hovered?: boolean;
  interactive?: boolean;
}

/**
 * 고광택 메탈릭 골드 반사를 위한 스튜디오 환경맵(HDRI 유사) 캔버스 텍스처 생성
 */
function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // 1. 베이스 앰비언트 그라데이션 (스튜디오 룸 리플렉션)
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.15, "#fff5e0");
    grad.addColorStop(0.4, "#d49c42");
    grad.addColorStop(0.65, "#543610");
    grad.addColorStop(1, "#0d0803");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // 2. 강렬한 메탈 스펙큘러 하이라이트 소프트박스 조명
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(80, 20, 110, 150);
    ctx.fillRect(320, 30, 90, 130);

    // 3. 골드 보조 반사광
    ctx.fillStyle = "#ffe8bf";
    ctx.fillRect(210, 10, 70, 160);
  }

  const canvasTexture = new THREE.CanvasTexture(canvas);
  canvasTexture.mapping = THREE.EquirectangularReflectionMapping;
  const renderTarget = pmremGenerator.fromEquirectangular(canvasTexture);

  canvasTexture.dispose();
  pmremGenerator.dispose();

  return renderTarget.texture;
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

  const controlledRef = useRef(false);
  controlledRef.current = typeof hovered === "boolean";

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
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 3.4);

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
      renderer.toneMappingExposure = 1.35;
    } catch (err) {
      console.warn("WebGL initialization failed for OzicRing3D:", err);
      return;
    }

    container.appendChild(renderer.domElement);

    // 3. 스튜디오 환경맵 (진짜 거울 같은 메탈릭 반사 생성)
    const envMap = createStudioEnvMap(renderer);
    scene.environment = envMap;

    // 4. Material (리퀴드 골드 크롬) + GLB 트위스트 링 (실패 시 토러스 fallback)
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xf6c874,
      metalness: 1.0,
      roughness: 0.08,
      clearcoat: 0.4,
      clearcoatRoughness: 0.05,
      envMap: envMap,
      envMapIntensity: 1.6,
      side: THREE.DoubleSide,
    });

    // 링 축(Z)이 카메라를 향하고, 수평(Y축) 회전만 수행
    const spinGroup = new THREE.Group();
    spinGroup.rotation.y = 0.55;
    scene.add(spinGroup);

    let disposed = false;
    const ownedGeometries: THREE.BufferGeometry[] = [];

    const addMesh = (geometry: THREE.BufferGeometry) => {
      ownedGeometries.push(geometry);
      spinGroup.add(new THREE.Mesh(geometry, material));
    };

    new GLTFLoader().load(
      "/models/ozic-ring.glb",
      (gltf) => {
        if (disposed) {
          gltf.scene.traverse((o) => {
            if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose();
          });
          return;
        }
        gltf.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh) addMesh(m.geometry);
        });
      },
      undefined,
      (err) => {
        console.warn("OzicRing3D GLB load failed, using fallback:", err);
        if (!disposed) addMesh(new THREE.TorusGeometry(0.82, 0.22, 36, 120));
      }
    );

    // 5. Lights (하이라이트 및 금속 음영 강조)
    const ambientLight = new THREE.AmbientLight(0xfff7ed, 1.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
    keyLight.position.set(2.5, 3.5, 3.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffdfa8, 1.8);
    fillLight.position.set(-2.5, -1.0, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.5, 8);
    rimLight.position.set(0, 2.5, -2.5);
    scene.add(rimLight);

    // 6. 호버 인터랙션 이벤트 바인딩
    let cleanupListeners: (() => void) | undefined;
    if (interactive) {
      const parentButton =
        (container.closest("a, button, [role='button']") as HTMLElement | null) ||
        container.parentElement ||
        container;

      const onMouseEnter = () => {
        if (!controlledRef.current) {
          isHoveredRef.current = true;
        }
      };
      const onMouseLeave = () => {
        if (!controlledRef.current) {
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

    // 7. 애니메이션 루프 (호버 시 부드럽게 연속 회전, 마우스 떼면 서서히 정지)
    let currentRotY = 0;
    let rotationVelocity = 0;
    const maxVelocity = 0.05;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isHoveredRef.current) {
        rotationVelocity += (maxVelocity - rotationVelocity) * 0.12;
      } else {
        rotationVelocity += (0 - rotationVelocity) * 0.08;
      }

      currentRotY += rotationVelocity;
      spinGroup.rotation.y = 0.55 + currentRotY;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (cleanupListeners) cleanupListeners();
      disposed = true;
      ownedGeometries.forEach((g) => g.dispose());
      material.dispose();
      envMap.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mounted, size, interactive]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center shrink-0 pointer-events-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
