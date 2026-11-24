"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface OzicRing3DProps {
  size?: number;
  interactive?: boolean;
  hovered?: boolean;
}

// 캔버스 기반 360도 스튜디오 환경맵 (은색 무광/새틴 메탈릭 반사 최적화)
function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  // 1. 뉴트럴 쿨 그레이/다크 앰비언트 그라데이션 (노란기 배제)
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, "#1a1d24");
  bg.addColorStop(0.5, "#0d0e12");
  bg.addColorStop(1, "#050608");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // 2. 상단 소프트박스 (쿨 화이트/실버 반사 조명)
  const softbox = ctx.createRadialGradient(256, 40, 5, 256, 40, 130);
  softbox.addColorStop(0, "rgba(255, 255, 255, 1.0)");
  softbox.addColorStop(0.5, "rgba(210, 220, 235, 0.7)");
  softbox.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = softbox;
  ctx.fillRect(0, 0, 512, 160);

  // 3. 측면 엣지 림 라이트 (실버 반사 하이라이트)
  const rimLeft = ctx.createRadialGradient(70, 128, 5, 70, 128, 100);
  rimLeft.addColorStop(0, "rgba(240, 245, 255, 0.95)");
  rimLeft.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = rimLeft;
  ctx.fillRect(0, 0, 200, 256);

  const rimRight = ctx.createRadialGradient(440, 128, 5, 440, 128, 100);
  rimRight.addColorStop(0, "rgba(220, 230, 245, 0.85)");
  rimRight.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = rimRight;
  ctx.fillRect(312, 0, 200, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  const envMap = pmremGenerator.fromEquirectangular(texture).texture;
  pmremGenerator.dispose();
  texture.dispose();

  return envMap;
}

export default function OzicRing3D({
  size = 24,
  interactive = true,
  hovered,
}: OzicRing3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const isHoveredRef = useRef(false);

  // 외부 제어 hovered prop 지옐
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

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera: 정면, 링 전체가 여유 있게 들어오는 거리
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 3.8);
    camera.lookAt(0, 0, 0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Studio Environment Map
    const envMap = createStudioEnvMap(renderer);
    scene.environment = envMap;

    // 4. Material: 고급 새틴 무광 실버 / 매트 메탈릭
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xdae2ec, // 세련되고 밝은 쿨 실버
      metalness: 0.95, // 금속 질감 유지
      roughness: 0.28, // 부드럽고 묵직한 무광 새틴 반사
      clearcoat: 0.15, // 은은한 코팅감
      clearcoatRoughness: 0.35,
      envMap: envMap,
      envMapIntensity: 1.4,
      side: THREE.DoubleSide,
    });

    // 마우스 틸트 그룹: 정면 기준 미세하게 기울어지는 인터랙션
    const tiltGroup = new THREE.Group();
    scene.add(tiltGroup);

    // 수직(Y)축 기준 수평 회전 그룹 (정면에서 보면 좌우로 도는 턴테이블 회전)
    const spinGroup = new THREE.Group();
    tiltGroup.add(spinGroup);

    let disposed = false;
    const ownedGeometries: THREE.BufferGeometry[] = [];

    const addMesh = (geometry: THREE.BufferGeometry) => {
      ownedGeometries.push(geometry);
      spinGroup.add(new THREE.Mesh(geometry, material));
    };

    // Blender GLB 모델 로드
    const loader = new GLTFLoader();
    loader.load(
      "/models/ozic-ring.glb",
      (gltf) => {
        if (disposed) {
          gltf.scene.traverse((o) => {
            if ((o as THREE.Mesh).isMesh) {
              (o as THREE.Mesh).geometry.dispose();
            }
          });
          return;
        }
        gltf.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh && m.geometry) {
            addMesh(m.geometry);
          }
        });
      },
      undefined,
      (err) => {
        console.warn("OzicRing3D GLB load failed, using fallback:", err);
        if (!disposed) {
          addMesh(new THREE.TorusGeometry(0.85, 0.2, 36, 120));
        }
      }
    );

    // 5. Lights (쿨 화이트/실버 하이라이트 및 부드러운 음영)
    const ambientLight = new THREE.AmbientLight(0xf0f4f8, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(2.5, 3.5, 3.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xcfd8e3, 1.6);
    fillLight.position.set(-2.5, -1.0, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.2, 8);
    rimLight.position.set(0, 2.5, -2.5);
    scene.add(rimLight);

    // 6. 호버 인터랙션 이벤트 바인딩
    // 마우스 위치 기반 틸트 목표값 (-1 ~ 1)
    const pointer = { x: 0, y: 0 };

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
        pointer.x = 0;
        pointer.y = 0;
      };
      const onMouseMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        pointer.x = Math.max(-1, Math.min(1, nx));
        pointer.y = Math.max(-1, Math.min(1, ny));
      };

      parentButton.addEventListener("mouseenter", onMouseEnter);
      parentButton.addEventListener("mouseleave", onMouseLeave);
      parentButton.addEventListener("mousemove", onMouseMove);

      cleanupListeners = () => {
        parentButton.removeEventListener("mousemove", onMouseMove);
        parentButton.removeEventListener("mouseenter", onMouseEnter);
        parentButton.removeEventListener("mouseleave", onMouseLeave);
      };
    }

    // 7. 애니메이션 루프
    // 호버 시 Y축으로 부드럽게 가속 회전, 해제 시 가장 가까운 180° 배수(정면)로 감속하며 정렬
    let currentRot = 0;
    let rotationVelocity = 0;
    const targetFastVelocity = 0.16;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isHoveredRef.current) {
        rotationVelocity += (targetFastVelocity - rotationVelocity) * 0.18;
        currentRot += rotationVelocity;
      } else {
        rotationVelocity *= 0.85;
        currentRot += rotationVelocity;
        const rest = Math.round(currentRot / Math.PI) * Math.PI;
        currentRot += (rest - currentRot) * 0.12;
      }
      spinGroup.rotation.y = currentRot;

      // 마우스 틸트 (이징)
      const targetX = 0.12 + pointer.y * 0.25;
      tiltGroup.rotation.x += (targetX - tiltGroup.rotation.x) * 0.1;
      tiltGroup.rotation.y += (pointer.x * 0.3 - tiltGroup.rotation.y) * 0.1;
      tiltGroup.rotation.z += (-pointer.x * 0.12 - tiltGroup.rotation.z) * 0.1;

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
      className="relative flex items-center justify-center shrink-0 select-none overflow-visible pointer-events-auto"
      style={{
        width: size,
        height: size,
      }}
      aria-hidden="true"
    />
  );
}
