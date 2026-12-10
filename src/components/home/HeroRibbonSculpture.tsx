"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

interface RibbonSpec {
  points: [number, number, number][];
  width: number;
  thickness: number;
  twistStart: number;
  twistEnd: number;
  color: string;
  emissive: string;
  emissiveIntensity: number;
  roughness: number;
  metalness: number;
}

/**
 * Generates an extruded architectural ribbon mesh along a smooth 3D spline
 * with continuous twist, inspired by Tevvit's folded ribbon geometry.
 */
function buildRibbonGeometry(spec: RibbonSpec, segments = 150): THREE.BufferGeometry {
  const vectors = spec.points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(vectors, false, "catmullrom", 0.5);

  const halfW = spec.width / 2;
  const halfT = spec.thickness / 2;

  // 4 corners of rectangular ribbon profile (CCW)
  const profile: [number, number][] = [
    [-halfW, halfT],
    [halfW, halfT],
    [halfW, -halfT],
    [-halfW, -halfT],
  ];

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const up = new THREE.Vector3(0, 1, 0);
  const rings: THREE.Vector3[][] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pos = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();

    let normal = new THREE.Vector3().crossVectors(up, tangent);
    if (normal.lengthSq() < 0.0001) {
      normal = new THREE.Vector3(1, 0, 0);
    }
    normal.normalize();
    const binormal = new THREE.Vector3().crossVectors(tangent, normal).normalize();

    const twist = THREE.MathUtils.lerp(spec.twistStart, spec.twistEnd, t);
    const cosA = Math.cos(twist);
    const sinA = Math.sin(twist);

    const rotatedNormal = new THREE.Vector3()
      .addScaledVector(normal, cosA)
      .addScaledVector(binormal, sinA)
      .normalize();
    const rotatedBinormal = new THREE.Vector3()
      .addScaledVector(binormal, cosA)
      .addScaledVector(normal, -sinA)
      .normalize();

    const ring: THREE.Vector3[] = profile.map(([px, py]) =>
      pos
        .clone()
        .addScaledVector(rotatedNormal, px)
        .addScaledVector(rotatedBinormal, py)
    );
    rings.push(ring);
  }

  // Build flat-shaded/crisp-edged quads by duplicating side faces for clean normals
  let vertexOffset = 0;
  for (let i = 0; i < segments; i++) {
    const t0 = i / segments;
    const t1 = (i + 1) / segments;
    const r0 = rings[i];
    const r1 = rings[i + 1];

    for (let side = 0; side < 4; side++) {
      const next = (side + 1) % 4;
      const a = r0[side];
      const b = r0[next];
      const c = r1[next];
      const d = r1[side];

      positions.push(
        a.x, a.y, a.z,
        b.x, b.y, b.z,
        c.x, c.y, c.z,
        d.x, d.y, d.z
      );

      uvs.push(t0, 0, t0, 1, t1, 1, t1, 0);

      indices.push(
        vertexOffset,
        vertexOffset + 1,
        vertexOffset + 2,
        vertexOffset,
        vertexOffset + 2,
        vertexOffset + 3
      );
      vertexOffset += 4;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const RIBBON_SPECS: RibbonSpec[] = [
  // Primary sweeping dark architectural ribbon bands
  {
    points: [
      [-9.5, -1.2, -2.6],
      [-4.0, 1.3, -1.6],
      [1.2, 2.2, -0.5],
      [5.4, 0.4, 0.8],
      [9.4, -2.5, 1.4],
    ],
    width: 0.72,
    thickness: 0.14,
    twistStart: -0.4,
    twistEnd: 0.9,
    color: "#1B253B",
    emissive: "#0B111E",
    emissiveIntensity: 0.3,
    roughness: 0.42,
    metalness: 0.35,
  },
  {
    points: [
      [-9.2, -2.3, -2.2],
      [-3.2, 0.3, -1.2],
      [2.1, 1.3, -0.1],
      [6.2, -0.8, 1.0],
      [9.6, -3.5, 1.7],
    ],
    width: 0.64,
    thickness: 0.12,
    twistStart: -0.25,
    twistEnd: 1.05,
    color: "#172033",
    emissive: "#0B111E",
    emissiveIntensity: 0.25,
    roughness: 0.46,
    metalness: 0.32,
  },
  {
    points: [
      [-8.8, -3.4, -1.8],
      [-2.5, -0.8, -0.9],
      [2.8, 0.3, 0.3],
      [7.1, -2.1, 1.3],
      [10.0, -4.4, 2.0],
    ],
    width: 0.58,
    thickness: 0.11,
    twistStart: -0.15,
    twistEnd: 0.8,
    color: "#222E47",
    emissive: "#101828",
    emissiveIntensity: 0.25,
    roughness: 0.4,
    metalness: 0.38,
  },
  // Signature Electric Indigo folded architectural centerpiece ribbon
  {
    points: [
      [-8.6, -4.6, -1.1],
      [-2.6, -2.2, 0.1],
      [1.8, -0.4, 1.2],
      [5.5, 0.2, 1.7],
      [9.8, -1.1, 0.9],
    ],
    width: 0.78,
    thickness: 0.14,
    twistStart: 0.2,
    twistEnd: 1.95,
    color: "#4F46E5",
    emissive: "#3730A3",
    emissiveIntensity: 0.22,
    roughness: 0.28,
    metalness: 0.25,
  },
  // Luminous Periwinkle secondary folded plane
  {
    points: [
      [-1.4, -4.9, -0.5],
      [1.4, -1.8, 0.9],
      [4.2, 1.5, 1.1],
      [7.6, 2.4, 0.0],
      [10.6, 0.6, -1.2],
    ],
    width: 0.92,
    thickness: 0.09,
    twistStart: 0.5,
    twistEnd: -1.15,
    color: "#818CF8",
    emissive: "#4F46E5",
    emissiveIntensity: 0.18,
    roughness: 0.24,
    metalness: 0.2,
  },
  // Upper sweeping dark structural fold
  {
    points: [
      [-8.4, 0.2, -3.1],
      [-2.4, 2.4, -2.0],
      [3.0, 3.0, -0.7],
      [7.2, 1.2, 0.5],
      [10.2, -1.6, 1.3],
    ],
    width: 0.56,
    thickness: 0.11,
    twistStart: -0.55,
    twistEnd: 0.75,
    color: "#151E30",
    emissive: "#0B111E",
    emissiveIntensity: 0.2,
    roughness: 0.48,
    metalness: 0.3,
  },
];

export function HeroRibbonSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0.4, 0.2, 9.2);

    // Studio lighting designed for architectural folded ribbon definition
    const ambient = new THREE.AmbientLight("#DCE3FA", 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#FFFFFF", 2.2);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#818CF8", 2.4);
    rimLight.position.set(-7, -3, 5);
    scene.add(rimLight);

    const indigoFill = new THREE.PointLight("#4F46E5", 14, 18);
    indigoFill.position.set(3.2, -1.8, 3.8);
    scene.add(indigoFill);

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0.9, -0.35, 0);
    sculptureGroup.rotation.set(0.14, -0.18, -0.05);
    scene.add(sculptureGroup);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.MeshStandardMaterial[] = [];

    RIBBON_SPECS.forEach((spec) => {
      const geo = buildRibbonGeometry(spec, 140);
      const mat = new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.emissive,
        emissiveIntensity: spec.emissiveIntensity,
        roughness: spec.roughness,
        metalness: spec.metalness,
      });
      const mesh = new THREE.Mesh(geo, mat);
      sculptureGroup.add(mesh);
      geometries.push(geo);
      materials.push(mat);
    });

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    if (!prefersReducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      // Scale sculpture positioning on narrow mobile screens so it frames cleanly
      if (w < 640) {
        camera.position.set(0.1, 0.3, 11.4);
        sculptureGroup.position.set(0.3, -0.65, 0);
      } else {
        camera.position.set(0.4, 0.2, 9.2);
        sculptureGroup.position.set(0.9, -0.35, 0);
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    onResize();
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      const elapsed = clock.getElapsedTime();
      const scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);

      if (!prefersReducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.04;
        pointer.y += (pointer.targetY - pointer.y) * 0.04;

        sculptureGroup.rotation.y =
          -0.18 + Math.sin(elapsed * 0.32) * 0.06 + pointer.x * 0.14;
        sculptureGroup.rotation.x =
          0.14 + Math.cos(elapsed * 0.26) * 0.04 + pointer.y * 0.08 + scrollRatio * 0.18;
        sculptureGroup.position.y =
          (window.innerWidth < 640 ? -0.65 : -0.35) +
          Math.sin(elapsed * 0.4) * 0.08 -
          scrollRatio * 0.65;

        rafId = requestAnimationFrame(renderLoop);
      }

      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {!webglReady && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <path
            d="M-80 650 C 320 420, 740 240, 1520 480"
            stroke="#1E293B"
            strokeWidth="56"
            fill="none"
          />
          <path
            d="M-60 760 C 380 510, 780 340, 1520 560"
            stroke="#4F46E5"
            strokeWidth="44"
            fill="none"
          />
          <path
            d="M360 940 C 560 620, 880 310, 1490 220"
            stroke="#818CF8"
            strokeOpacity="0.55"
            strokeWidth="36"
            fill="none"
          />
        </svg>
      )}
    </div>
  );
}
