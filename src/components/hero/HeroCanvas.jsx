"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/components/providers/ThemeProvider";

/**
 * Fallback geometric SVG rendered on mobile screens, reduced-motion mode,
 * or environments where WebGL is unavailable.
 */
function HeroGeometricFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-8">
      <div className="relative h-56 w-56 sm:h-64 sm:w-64 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-zinc-300/80 dark:border-zinc-700/80" />
        <div className="absolute inset-5 rounded-full border border-dashed border-accent/50 dark:border-accent-dark/50" />
        <div className="absolute inset-12 rounded-2xl rotate-12 border border-zinc-400/50 dark:border-zinc-600/60 bg-gradient-to-br from-accent/10 to-transparent" />
        <div className="relative z-10 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent dark:text-accent-dark">
            {siteConfig.domain}
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink-light dark:text-ink-dark">
            GS.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Selective 3D interactive centerpiece using Three.js.
 * Automatically falls back on small viewports, reduced-motion, or missing WebGL.
 */
export default function HeroCanvas() {
  const containerRef = useRef(null);
  const [useFallback, setUseFallback] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    if (!siteConfig.features.hero3D) {
      setUseFallback(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopViewport = window.matchMedia("(min-width: 768px)");

    const checkWebGL = () => {
      try {
        const canvas = document.createElement("canvas");
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
        );
      } catch {
        return false;
      }
    };

    const evaluate = () => {
      const canRender3D =
        !reducedMotion.matches && desktopViewport.matches && checkWebGL();
      setUseFallback(!canRender3D);
    };

    evaluate();
    reducedMotion.addEventListener("change", evaluate);
    desktopViewport.addEventListener("change", evaluate);

    return () => {
      reducedMotion.removeEventListener("change", evaluate);
      desktopViewport.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (useFallback || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const isDark = theme === "dark";

    // Core architectural wireframe icosahedron
    const group = new THREE.Group();
    scene.add(group);

    const icoGeometry = new THREE.IcosahedronGeometry(1.35, 1);
    const icoWireMaterial = new THREE.MeshBasicMaterial({
      color: isDark ? 0xe4e4e7 : 0x18181b,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.42 : 0.35,
    });
    const icoMesh = new THREE.Mesh(icoGeometry, icoWireMaterial);
    group.add(icoMesh);

    // Inner subtle core
    const innerGeo = new THREE.OctahedronGeometry(0.75, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x2997ff : 0x0071e3,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // Electric blue orbital ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.012, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x2997ff : 0x0071e3,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.8;
    ringMesh.rotation.y = Math.PI / 7;
    group.add(ringMesh);

    // Subtle secondary graphite ring
    const ring2Geo = new THREE.TorusGeometry(2.35, 0.008, 12, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x71717a : 0xa1a1aa,
      transparent: true,
      opacity: 0.45,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.x = -Math.PI / 3.2;
    ring2Mesh.rotation.y = -Math.PI / 6;
    group.add(ring2Mesh);

    // Pointer tracking for subtle parallax tilt
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Resize observer keeps canvas crisp
    const resizeObserver = new ResizeObserver(() => {
      const nextW = container.clientWidth || 420;
      const nextH = container.clientHeight || 420;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    });
    resizeObserver.observe(container);

    // Pause animation when scrolled out of view to save battery/CPU
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      icoMesh.rotation.y = elapsed * 0.18;
      icoMesh.rotation.x = elapsed * 0.1;

      innerMesh.rotation.y = -elapsed * 0.28;
      innerMesh.rotation.z = elapsed * 0.15;

      ringMesh.rotation.z = elapsed * 0.12;
      ring2Mesh.rotation.z = -elapsed * 0.09;

      // Smoothly ease group rotation toward mouse pointer
      group.rotation.y += (pointer.x * 0.35 - group.rotation.y) * 0.04;
      group.rotation.x += (-pointer.y * 0.25 - group.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      icoGeometry.dispose();
      icoWireMaterial.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      renderer.dispose();
    };
  }, [useFallback, theme]);

  if (useFallback) {
    return <HeroGeometricFallback />;
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D geometric visual"
      className="h-full w-full"
    />
  );
}
