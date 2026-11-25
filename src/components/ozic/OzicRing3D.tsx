"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface OzicRing3DProps {
  size?: number;
  className?: string;
  interactive?: boolean;
  hovered?: boolean;
  /** true면 부모 크기에 꽉 차게 렌더링 (대형 쇼케이스용) */
  fill?: boolean;
  /** 기본 상시 자동 회전 속도 (0이면 정지, 0.4~0.8이면 천천히 회전) */
  autoRotateSpeed?: number;
  /** 호버 시 회전 속도 (기본 4.5) */
  fastRotateSpeed?: number;
}

// 캔버스 기반 360도 스튜디오 환경맵 (웜 브라운/앰버 조명 반사 최적화)
function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  // 1. 딥 브라운 앰비언트 그라데이션
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, "#2a1a10");
  bg.addColorStop(0.5, "#140b06");
  bg.addColorStop(1, "#080403");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // 2. 상단 소프트박스 (웜 앰버 반사 조명)
  const softbox = ctx.createRadialGradient(256, 40, 5, 256, 40, 130);
  softbox.addColorStop(0, "rgba(255, 215, 175, 1.0)");
  softbox.addColorStop(0.5, "rgba(230, 150, 80, 0.95)");
  softbox.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = softbox;
  ctx.fillRect(0, 0, 512, 160);

  // 3. 측면 엣지 림 라이트 (코퍼/앰버 반사 하이라이트)
  const rimLeft = ctx.createRadialGradient(70, 128, 5, 70, 128, 100);
  rimLeft.addColorStop(0, "rgba(255, 215, 175, 1.0)");
  rimLeft.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = rimLeft;
  ctx.fillRect(0, 0, 200, 256);

  const rimRight = ctx.createRadialGradient(440, 128, 5, 440, 128, 100);
  rimRight.addColorStop(0, "rgba(230, 150, 80, 0.95)");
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

// 둘레 방향(U축)으로 흐르는 프로시저럴 브러쉬드 티타늄 헤어라인 텍스처
function createBrushedTitaniumTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 512, 512);
    // 가로(둘레 방향) 가는 줄무늬: 행마다 밝기가 다른 헤어라인
    for (let y = 0; y < 512; y++) {
      const v = 30 + Math.random() * 200;
      ctx.fillStyle = `rgba(${v}, ${v}, ${v}, ${0.6 + Math.random() * 0.4})`;
      ctx.fillRect(0, y, 512, 1);
    }
    // 길이가 짧은 스크래치로 결의 불규칙성 추가
    for (let i = 0; i < 1400; i++) {
      const v = 30 + Math.random() * 200;
      ctx.fillStyle = `rgba(${v}, ${v}, ${v}, 0.4)`;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 40 + Math.random() * 160, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(12, 4);
  texture.anisotropy = 8;
  return texture;
}

export default function OzicRing3D({
  size = 40,
  className = "",
  interactive = true,
  hovered,
  fill = false,
  autoRotateSpeed = 0,
  fastRotateSpeed = 4.5,
}: OzicRing3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const isHoveredRef = useRef(false);

  // 외부 제어 hovered prop 지원 (hovered prop이 명시적으로 전달된 경우에만 외부 제어 모드로 동작)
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

    // 2. Camera: 정면, 링 전체가 넉넉하게 들어오도록 FOV 36, 거리 4.85 설정 (어떤 각도로 회전해도 상단 잘림 전혀 없음)
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 4.85);
    camera.lookAt(0, 0, 0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    const measure = () =>
      fill
        ? {
            w: Math.max(1, container.clientWidth),
            h: Math.max(1, container.clientHeight),
          }
        : { w: size, h: size };
    const initial = measure();
    camera.aspect = initial.w / initial.h;
    camera.updateProjectionMatrix();
    renderer.setSize(initial.w, initial.h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    let resizeObserver: ResizeObserver | undefined;
    if (fill) {
      resizeObserver = new ResizeObserver(() => {
        const { w, h } = measure();
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);
    }

    // Studio Environment Map
    const envMap = createStudioEnvMap(renderer);
    scene.environment = envMap;

    // 4. Material: 다크 브러쉬드 티타늄 (헤어라인 이방성 반사 + 웜 브론즈 하이라이트)
    const brushedTexture = createBrushedTitaniumTexture();
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x848a94),
      metalness: 0.98,
      roughness: 0.32,
      roughnessMap: brushedTexture,
      bumpMap: brushedTexture,
      bumpScale: 0.014,
      clearcoat: 0.3,
      clearcoatRoughness: 0.2,
      envMap: envMap,
      envMapIntensity: 2.2,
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
      // 지오메트리 중심을 원점(0,0,0)에 정확히 맞추어 회전 및 바운딩 박스 오프셋으로 인한 상단 쏠림/잘림 원천 방지
      geometry.computeBoundingBox();
      if (geometry.boundingBox) {
        const center = new THREE.Vector3();
        geometry.boundingBox.getCenter(center);
        geometry.translate(-center.x, -center.y, -center.z);
      }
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

    // 5. Lights (웜 브론즈 조명, 딥 티타늄 암부)
    const ambientLight = new THREE.AmbientLight(0x5c626b, 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe5cc, 2.8);
    keyLight.position.set(2.5, 3.5, 3.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdce4ec, 2.8);
    fillLight.position.set(-2.5, -1.0, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xdce4ec, 2.8, 8);
    rimLight.position.set(0, 2.5, -2.5);
    scene.add(rimLight);

    // 6. 호버 및 물리적 클릭(Impulse/Spring) 인터랙션 이벤트 바인딩
    // 마우스 위치 기반 틸트 목표값 (-1 ~ 1)
    const pointer = { x: 0, y: 0 };

    // 물리적 '팅!' 피격(Hit/Stun) & 고주파 진동 시뮬레이션
    // 총에 맞은 듯 클릭 지점이 꺾이면서 순간 회전이 '딱!' 멈추고 고주파로 진동하다가 서서히 회전 회복
    let stunFrames = 0; // 회전 정지 틱 카운터
    let isPressed = false; // 마우스/터치 누르고 있는 상태 (누르고 있으면 천천히 회전)
    let recoilX = 0;
    let recoilY = 0;
    let recoilZ = 0;
    let recoilVelX = 0;
    let recoilVelY = 0;
    let recoilVelZ = 0;
    let jitterMag = 0; // 피격 순간 고주파 떨림 강도

    let cleanupListeners: (() => void) | undefined;
    if (interactive) {
      // 대상: 지정된 부모 인터랙티브 요소 또는 container
      const interactiveTarget =
        (container.closest("a, button, [role='button'], .group") as HTMLElement | null) ||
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
        isPressed = false;
        pointer.x = 0;
        pointer.y = 0;
      };
      const onMouseMove = (e: MouseEvent) => {
        const rect = interactiveTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        pointer.x = Math.max(-1, Math.min(1, nx));
        pointer.y = Math.max(-1, Math.min(1, ny));
      };

      // 누르는 순간(PointerDown): '팅!' 충격 반동과 함께 짧게 살짝 브레이크가 걸리고, 누르고 있는 동안 적당히 빠른 속도로 회전
      const onPointerDown = (e: MouseEvent | TouchEvent) => {
        isPressed = true;
        // 1. 너무 확 멈추지 않고 '살짝만' 브레이크를 걸고 바로 빠르게 돌 수 있도록 설정
        rotationVelocity = Math.max(rotationVelocity * 0.6, 0.03); // 속도 급정지 대신 약 40%만 완만하게 제동
        stunFrames = 8; // 약 0.12초만 아주 짧게 제동 유지 후 곧바로 회전 복귀
        jitterMag = 0.02; // '팅!' 하는 미세 금속 충격 잔진동

        // 2. 클릭한 부위가 뒤로 꺾이는 물리적 반동(Recoil Impulse)
        const clientX = "touches" in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
        const clientY = "touches" in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;
        const rect = interactiveTarget.getBoundingClientRect();
        if (rect.width && rect.height) {
          const clickX = ((clientX - rect.left) / rect.width - 0.5) * 2;
          const clickY = ((clientY - rect.top) / rect.height - 0.5) * 2;
          // 클릭 지점이 뒤로 꺾이도록 반동 각속도 부여
          recoilVelX = -clickY * 0.35;
          recoilVelY = -clickX * 0.35;
          recoilVelZ = clickX * 0.25;
        } else {
          recoilVelX = -0.25;
          recoilVelZ = 0.15;
        }
      };

      const onPointerUp = () => {
        isPressed = false;
      };

      interactiveTarget.addEventListener("mouseenter", onMouseEnter);
      interactiveTarget.addEventListener("mouseleave", onMouseLeave);
      interactiveTarget.addEventListener("mousemove", onMouseMove);
      interactiveTarget.addEventListener("mousedown", onPointerDown);
      window.addEventListener("mouseup", onPointerUp);

      interactiveTarget.addEventListener("touchstart", onMouseEnter, { passive: true });
      interactiveTarget.addEventListener("touchend", onMouseLeave, { passive: true });
      interactiveTarget.addEventListener("touchstart", onPointerDown, { passive: true });
      window.addEventListener("touchend", onPointerUp, { passive: true });
      window.addEventListener("touchcancel", onPointerUp, { passive: true });

      cleanupListeners = () => {
        interactiveTarget.removeEventListener("mouseenter", onMouseEnter);
        interactiveTarget.removeEventListener("mouseleave", onMouseLeave);
        interactiveTarget.removeEventListener("mousemove", onMouseMove);
        interactiveTarget.removeEventListener("mousedown", onPointerDown);
        window.removeEventListener("mouseup", onPointerUp);
        interactiveTarget.removeEventListener("touchstart", onMouseEnter);
        interactiveTarget.removeEventListener("touchend", onMouseLeave);
        interactiveTarget.removeEventListener("touchstart", onPointerDown);
        window.removeEventListener("touchend", onPointerUp);
        window.removeEventListener("touchcancel", onPointerUp);
      };
    }

    // 7. 애니메이션 루프
    // 호버 시 점진적으로 서서히 가속 회전, 호버 해제 시 자연스럽게 감속
    let currentRot = 0;
    let rotationVelocity = 0;
    const targetFastVelocity = fastRotateSpeed > 0 ? fastRotateSpeed * 0.1 : 0.48;
    const idleVelocity = autoRotateSpeed > 0 ? autoRotateSpeed * 0.025 : 0;
    let hoverFrames = 0;
    const rampFrames = 100; // 약 1.6초에 걸쳐 서서히 부드럽게 가속

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // 1) 누르고 있는 동안(isPressed): 너무 느리지 않고 적당히 경쾌하게 도는 속도 유지
      // 2) 클릭 순간(stunFrames > 0): 아주 잠깐만 브레이크 걸린 뒤 곧바로 빠르게 회전 복귀
      // 3) 호버(isHovered): 부드럽게 가속 회전
      // 4) 기본(idle): 기본 잔잔한 회전
      const pressedVelocity = Math.max(idleVelocity * 1.8, 0.035); // 누르고 있을 때 시원하고 경쾌하게 도는 속도

      if (isPressed) {
        // 누르고 있으면 적당히 빠른 속도로 안정감 있게 회전 유지
        hoverFrames = 0;
        rotationVelocity += (pressedVelocity - rotationVelocity) * 0.15;
        currentRot += rotationVelocity;
      } else if (stunFrames > 0) {
        stunFrames--;
        rotationVelocity *= 0.92; // 너무 급감속되지 않고 부드럽게 유지
        currentRot += rotationVelocity;
      } else if (isHoveredRef.current) {
        hoverFrames = Math.min(rampFrames, hoverFrames + 1);
        const t = hoverFrames / rampFrames;
        // 시작 속도(idle)에서 목표 최고 속도까지 부드러운 스무스스텝(smoothstep)으로 점진적 가속
        const smoothT = t * t * (3 - 2 * t);
        const baseSpeed = Math.max(idleVelocity, 0.015);
        const target = baseSpeed + (targetFastVelocity - baseSpeed) * smoothT;
        rotationVelocity += (target - rotationVelocity) * 0.06;
        currentRot += rotationVelocity;
      } else if (idleVelocity > 0) {
        hoverFrames = Math.max(0, hoverFrames - 2);
        rotationVelocity += (idleVelocity - rotationVelocity) * 0.05;
        currentRot += rotationVelocity;
      } else {
        hoverFrames = 0;
        rotationVelocity *= 0.88;
        currentRot += rotationVelocity;
        const rest = Math.round(currentRot / Math.PI) * Math.PI;
        currentRot += (rest - currentRot) * 0.08;
      }
      spinGroup.rotation.y = currentRot;

      // 물리적 반동 감쇠 복원 (탄성 계수 k=0.18, 감쇠율 c=0.78)
      const springForceX = -recoilX * 0.22;
      recoilVelX = (recoilVelX + springForceX) * 0.76;
      recoilX += recoilVelX;

      const springForceY = -recoilY * 0.22;
      recoilVelY = (recoilVelY + springForceY) * 0.76;
      recoilY += recoilVelY;

      const springForceZ = -recoilZ * 0.22;
      recoilVelZ = (recoilVelZ + springForceZ) * 0.76;
      recoilZ += recoilVelZ;

      // '팅!' 하는 금속 피격 고주파 잔진동 (빠르게 감쇠)
      let jitterX = 0;
      let jitterY = 0;
      if (jitterMag > 0.001) {
        jitterX = (Math.random() - 0.5) * jitterMag;
        jitterY = (Math.random() - 0.5) * jitterMag;
        jitterMag *= 0.82; // 매 프레임 빠르게 감쇠하여 '팅!' 순간 느낌만 강조
      }

      // 마우스 틸트 (이징) + 총알 피격 반동(Recoil) + 고주파 떨림(Jitter)
      // 기본 배치: 왼쪽으로 살짝 기울어진 각도
      const baseRotX = 0.15;
      const baseRotY = -0.12;
      const baseRotZ = 0.05;
      const targetX = baseRotX + pointer.y * 0.25 + recoilX + jitterX;
      const targetY = baseRotY + pointer.x * 0.3 + recoilY + jitterY;
      const targetZ = baseRotZ - pointer.x * 0.12 + recoilZ;
      tiltGroup.rotation.x += (targetX - tiltGroup.rotation.x) * 0.15;
      tiltGroup.rotation.y += (targetY - tiltGroup.rotation.y) * 0.15;
      tiltGroup.rotation.z += (targetZ - tiltGroup.rotation.z) * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver?.disconnect();
      if (cleanupListeners) cleanupListeners();
      disposed = true;
      ownedGeometries.forEach((g) => g.dispose());
      material.dispose();
      brushedTexture.dispose();
      envMap.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mounted, size, interactive, fill, autoRotateSpeed, fastRotateSpeed]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center shrink-0 select-none overflow-visible pointer-events-auto"
      style={{
        width: fill ? "100%" : size,
        height: fill ? "100%" : size,
      }}
      aria-hidden="true"
    />
  );
}
