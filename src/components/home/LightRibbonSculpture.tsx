"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

/**
 * Builds a silky-smooth closed satin ribbon loop using parallel-transport (Bishop)
 * frames and smooth continuous surface normals so there are zero twist pinches.
 */
function buildSmoothRibbonGeometry(
  radius: number,
  width: number,
  folds: number,
  twistTurns: number,
  segments = 240,
  widthSteps = 6
): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i++) {
    const u = (i / segments) * Math.PI * 2;
    const x = Math.cos(u) * (radius + 0.24 * Math.cos(folds * u));
    const y = Math.sin(u) * (radius * 0.88 + 0.2 * Math.sin(folds * u));
    const z = 0.55 * Math.sin(folds * u + 0.3) + 0.18 * Math.cos(2 * u);
    pts.push(new THREE.Vector3(x, y, z));
  }

  const curve = new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.5);

  // Parallel transport frames along closed curve
  const tangents: THREE.Vector3[] = [];
  const normals: THREE.Vector3[] = [];
  const binormals: THREE.Vector3[] = [];

  for (let i = 0; i <= segments; i++) {
    tangents.push(curve.getTangentAt(i / segments).normalize());
  }

  let n = new THREE.Vector3(0, 0, 1).cross(tangents[0]);
  if (n.lengthSq() < 0.001) n = new THREE.Vector3(1, 0, 0);
  n.normalize();
  normals.push(n.clone());
  binormals.push(new THREE.Vector3().crossVectors(tangents[0], n).normalize());

  const q = new THREE.Quaternion();
  for (let i = 1; i <= segments; i++) {
    q.setFromUnitVectors(tangents[i - 1], tangents[i]);
    const nextN = normals[i - 1].clone().applyQuaternion(q).normalize();
    normals.push(nextN);
    binormals.push(
      new THREE.Vector3().crossVectors(tangents[i], nextN).normalize()
    );
  }

  // Distribute closed-loop holonomy twist evenly so t=0 and t=1 meet seamlessly
  let holonomy = Math.acos(
    THREE.MathUtils.clamp(normals[0].dot(normals[segments]), -1, 1)
  );
  if (
    tangents[0].dot(new THREE.Vector3().crossVectors(normals[0], normals[segments])) >
    0
  ) {
    holonomy = -holonomy;
  }
  for (let i = 1; i <= segments; i++) {
    const theta = holonomy * (i / segments);
    normals[i].applyAxisAngle(tangents[i], theta).normalize();
    binormals[i].crossVectors(tangents[i], normals[i]).normalize();
  }

  // Ensure smooth periodic closure if twistTurns is integer/half-integer
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const center = curve.getPointAt(t);
    const twist = t * Math.PI * 2 * twistTurns;
    const cosA = Math.cos(twist);
    const sinA = Math.sin(twist);

    const spanDir = new THREE.Vector3()
      .addScaledVector(normals[i], cosA)
      .addScaledVector(binormals[i], sinA)
      .normalize();

    const archDir = new THREE.Vector3()
      .addScaledVector(binormals[i], cosA)
      .addScaledVector(normals[i], -sinA)
      .normalize();

    for (let j = 0; j <= widthSteps; j++) {
      const v = j / widthSteps - 0.5; // -0.5 .. +0.5
      // Subtle cross-sectional camber gives realistic sculptural thickness & highlights
      const camber = (1 - 4 * v * v) * 0.045;
      const p = center
        .clone()
        .addScaledVector(spanDir, v * width)
        .addScaledVector(archDir, camber);
      positions.push(p.x, p.y, p.z);
    }
  }

  const rowStride = widthSteps + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < widthSteps; j++) {
      const a = i * rowStride + j;
      const b = (i + 1) * rowStride + j;
      const c = (i + 1) * rowStride + (j + 1);
      const d = i * rowStride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function LightRibbonSculpture() {
  const hostRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const w = container.clientWidth || 480;
    const h = container.clientHeight || 320;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 40);
    camera.position.set(0, 0.1, 5.9);

    // Soft studio lighting matching the periwinkle sculptural reference
    const hemi = new THREE.HemisphereLight("#FFFFFF", "#818CF8", 1.35);
    scene.add(hemi);

    const key = new THREE.DirectionalLight("#FFFFFF", 1.85);
    key.position.set(4, 6, 7);
    scene.add(key);

    const rim = new THREE.DirectionalLight("#818CF8", 1.75);
    rim.position.set(-6, -3, 4);
    scene.add(rim);

    const indigoBounce = new THREE.PointLight("#4F46E5", 8, 12);
    indigoBounce.position.set(2.5, -2.5, 2.5);
    scene.add(indigoBounce);

    const group = new THREE.Group();
    group.rotation.set(0.38, -0.45, 0.16);
    scene.add(group);

    // DoubleSide satin materials for continuous sculptural folds
    const outerGeo = buildSmoothRibbonGeometry(1.36, 0.88, 2, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: "#B4C2FF",
      emissive: "#4F46E5",
      emissiveIntensity: 0.08,
      roughness: 0.36,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    group.add(new THREE.Mesh(outerGeo, outerMat));

    const innerGeo = buildSmoothRibbonGeometry(1.04, 0.62, 2, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: "#4F46E5",
      emissive: "#3730A3",
      emissiveIntensity: 0.12,
      roughness: 0.32,
      metalness: 0.14,
      side: THREE.DoubleSide,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.rotation.set(0.55, 0.65, 0.25);
    group.add(innerMesh);

    const onResize = () => {
      if (!container) return;
      const cw = container.clientWidth || 480;
      const ch = container.clientHeight || 320;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        group.rotation.y = -0.45 + t * 0.18;
        group.rotation.x = 0.38 + Math.sin(t * 0.35) * 0.06;
        rafId = requestAnimationFrame(animate);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="relative h-[260px] w-full overflow-hidden sm:h-[310px]"
    >
      {fallback && (
        <div className="flex h-full w-full items-center justify-center">
          <img
            src="/brand/tevvit-symbol-indigo.png"
            alt="Tevvit brand symbol"
            className="h-36 w-auto object-contain opacity-90"
          />
        </div>
      )}
    </div>
  );
}
