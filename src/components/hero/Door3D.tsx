"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Door3DProps {
  /** true가 되면 문이 열리기 시작한다 (텍스처 로딩이 끝난 뒤 시작) */
  open: boolean;
  /** 문이 완전히 열리고 캔버스가 사라진 시점에 한 번 호출된다 */
  onComplete?: () => void;
}

// 문이 닫힌 상태의 카메라 거리. 문 크기는 이 거리의 시야에 꼭 맞게 계산한다.
const CAM_START_Z = 5;
const FOV = 40;
const DOOR_THICKNESS = 0.08;
const OPEN_ANGLE = Math.PI * 0.48;
const OPEN_DURATION = 1.8; // 초
const FADE_DURATION = 0.4; // 열림 마지막 구간 페이드아웃
const DOOR_IMG_ASPECT = 311 / 652;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// 앤틱 다크 우드 질감 (옆면/뒷면)
function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#2b180d";
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x++) {
      const v = 15 + Math.random() * 30;
      ctx.fillStyle = `rgba(${v + 30}, ${v + 12}, ${v}, ${0.25 + Math.random() * 0.35})`;
      ctx.fillRect(x, 0, 1, 256);
    }
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(10, 5, 2, ${0.15 + Math.random() * 0.25})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 20 + Math.random() * 80);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export default function Door3D({ open, onComplete }: Door3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    openRef.current = open;
    onCompleteRef.current = onComplete;
  }, [open, onComplete]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      onCompleteRef.current?.();
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      renderer.dispose();
      onCompleteRef.current?.();
      return;
    }

    let rafId = 0;
    let completed = false;
    let disposed = false;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 50);
    camera.position.set(0, 0, CAM_START_Z);

    // 조명: 문 본연의 질감과 음영을 깔끔하게 살리는 기본 조명 (배경 광선/성소 이펙트 제외)
    const ambient = new THREE.AmbientLight(0xffffff, Math.PI * 0.85);
    scene.add(ambient);
    const frontLight = new THREE.DirectionalLight(0xffffff, Math.PI * 0.4);
    frontLight.position.set(0, 2, 5);
    scene.add(frontLight);

    const ownedTextures: THREE.Texture[] = [];
    const ownedGeometries: THREE.BufferGeometry[] = [];
    const ownedMaterials: THREE.Material[] = [];

    const woodTexture = createWoodTexture();
    ownedTextures.push(woodTexture);

    let pendingTextures = 2;
    let texturesReady = false;
    const onTextureSettled = () => {
      pendingTextures -= 1;
      if (pendingTextures <= 0) texturesReady = true;
    };
    const loader = new THREE.TextureLoader();
    const loadDoorTexture = (url: string) =>
      loader.load(
        url,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          onTextureSettled();
        },
        undefined,
        onTextureSettled
      );
    const leftTexture = loadDoorTexture("/images/left-door-cropped.png");
    const rightTexture = loadDoorTexture("/images/right-door-cropped.png");
    ownedTextures.push(leftTexture, rightTexture);

    // 문 지오메트리
    const boxGeometry = new THREE.BoxGeometry(1, 1, DOOR_THICKNESS);
    ownedGeometries.push(boxGeometry);

    const makeDoor = (frontTexture: THREE.Texture) => {
      const wood = new THREE.MeshStandardMaterial({
        map: woodTexture,
        roughness: 0.8,
        metalness: 0.05,
      });
      const front = new THREE.MeshStandardMaterial({
        map: frontTexture,
        roughness: 0.85,
        metalness: 0,
      });
      ownedMaterials.push(wood, front);
      // BoxGeometry 면 순서: +x, -x, +y, -y, +z(앞면), -z(뒷면)
      const mesh = new THREE.Mesh(boxGeometry, [wood, wood, wood, wood, front, wood]);
      const pivot = new THREE.Group();
      pivot.add(mesh);
      scene.add(pivot);
      return { pivot, mesh };
    };
    const leftDoor = makeDoor(leftTexture);
    const rightDoor = makeDoor(rightTexture);

    const fitTexture = (tex: THREE.Texture, doorAspect: number, align: "left" | "right") => {
      if (doorAspect > DOOR_IMG_ASPECT) {
        tex.repeat.set(1, DOOR_IMG_ASPECT / doorAspect);
        tex.offset.set(0, (1 - tex.repeat.y) / 2);
      } else {
        tex.repeat.set(doorAspect / DOOR_IMG_ASPECT, 1);
        tex.offset.set(align === "left" ? 0 : 1 - tex.repeat.x, 0);
      }
    };

    const resize = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const visibleH = 2 * CAM_START_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      const visibleW = visibleH * camera.aspect;
      const gap = 0.004;
      const doorW = visibleW / 2 - gap;
      const doorH = visibleH * 1.02;

      leftDoor.mesh.scale.set(doorW, doorH, 1);
      leftDoor.mesh.position.x = doorW / 2;
      leftDoor.pivot.position.x = -visibleW / 2;

      rightDoor.mesh.scale.set(doorW, doorH, 1);
      rightDoor.mesh.position.x = -doorW / 2;
      rightDoor.pivot.position.x = visibleW / 2;

      const doorAspect = doorW / doorH;
      fitTexture(leftTexture, doorAspect, "left");
      fitTexture(rightTexture, doorAspect, "right");
      woodTexture.repeat.set(1, Math.max(1, doorH / 2));
    };
    resize();
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    let startTime: number | null = null;

    const tick = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);
      const now = clock.getElapsedTime();

      if (startTime === null && openRef.current && texturesReady) startTime = now;
      const elapsed = startTime === null ? 0 : now - startTime;
      const t = clamp01(elapsed / OPEN_DURATION);

      const door = easeInOutCubic(t);

      // 양개형 경첩 축 회전: 문만 안쪽으로 깔끔하게 열림
      leftDoor.pivot.rotation.y = door * OPEN_ANGLE;
      rightDoor.pivot.rotation.y = -door * OPEN_ANGLE;

      // 문이 열리는 마지막 구간에서 부드럽게 페이드아웃되어 본 화면 노출
      const fade = clamp01((elapsed - (OPEN_DURATION - FADE_DURATION)) / FADE_DURATION);
      renderer.domElement.style.opacity = String(1 - fade);

      renderer.render(scene, camera);

      if (!completed && startTime !== null && elapsed >= OPEN_DURATION) {
        completed = true;
        onCompleteRef.current?.();
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      ownedGeometries.forEach((g) => g.dispose());
      ownedMaterials.forEach((m) => m.dispose());
      ownedTextures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] pointer-events-none"
    />
  );
}
