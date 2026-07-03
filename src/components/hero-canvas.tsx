"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

function pickThemeColors(theme: string | undefined) {
  if (theme === "dark") {
    return {
      background: new THREE.Color("#06070a"),
      core: new THREE.Color("#9ad8ff"),
      accent: new THREE.Color("#d4af7f"),
      secondary: new THREE.Color("#f4f7fb"),
    };
  }

  return {
    background: new THREE.Color("#f5f0e8"),
    core: new THREE.Color("#101114"),
    accent: new THREE.Color("#d4af7f"),
    secondary: new THREE.Color("#3b4251"),
  };
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const colors = pickThemeColors(resolvedTheme);
    const scene = new THREE.Scene();
    scene.background = colors.background;
    scene.fog = new THREE.Fog(colors.background, 8, 24);

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100,
    );
    camera.position.set(0, 1.2, 10);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(colors.background, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);

    const coreGeometry = new THREE.IcosahedronGeometry(1.75, 3);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: colors.core,
      roughness: 0.22,
      metalness: 0.22,
      transparent: true,
      opacity: 0.82,
      transmission: 0.68,
      thickness: 1.3,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      wireframe: false,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    root.add(core);

    const haloGeometry = new THREE.TorusGeometry(3.3, 0.03, 18, 200);
    const haloMaterial = new THREE.MeshStandardMaterial({
      color: colors.accent,
      emissive: colors.accent,
      emissiveIntensity: 0.6,
      roughness: 0.28,
      metalness: 0.4,
    });
    const halo = new THREE.Mesh(haloGeometry, haloMaterial);
    halo.rotation.x = Math.PI / 2.8;
    root.add(halo);

    const ringGeometry = new THREE.TorusKnotGeometry(1.25, 0.28, 220, 20);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: colors.secondary,
      roughness: 0.35,
      metalness: 0.8,
      transparent: true,
      opacity: 0.72,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.set(-2.6, -0.7, 1.2);
    root.add(ring);

    const particles = new THREE.Group();
    const particleGeometry = new THREE.SphereGeometry(0.06, 16, 16);
    for (let index = 0; index < 26; index += 1) {
      const particleMaterial = new THREE.MeshStandardMaterial({
        color: index % 3 === 0 ? colors.accent : colors.secondary,
        emissive: index % 3 === 0 ? colors.accent : colors.secondary,
        emissiveIntensity: 0.15,
        roughness: 0.2,
        metalness: 0.3,
      });
      const particle = new THREE.Mesh(particleGeometry, particleMaterial);
      const angle = (index / 26) * Math.PI * 2;
      const radius = 4.4 + (index % 4) * 0.18;
      particle.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 1.7) * 1.7,
        Math.sin(angle) * radius,
      );
      particles.add(particle);
    }
    root.add(particles);

    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(colors.accent, 2.8);
    keyLight.position.set(4, 8, 6);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(colors.core, 1.8, 20);
    fillLight.position.set(-5, -2, 8);
    scene.add(fillLight);

    const accentLight = new THREE.PointLight(colors.accent, 2.2, 25);
    accentLight.position.set(0, 3, 4);
    scene.add(accentLight);

    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      targetX = (x - 0.5) * 0.7;
      targetY = (y - 0.5) * 0.35;
    };

    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    container.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("resize", handleResize);

    let animationFrame = 0;
    const animate = () => {
      animationFrame = window.requestAnimationFrame(animate);

      root.rotation.y += (targetX - root.rotation.y) * 0.045 + 0.002;
      root.rotation.x += (-targetY - root.rotation.x) * 0.04 + 0.001;
      core.rotation.x += 0.004;
      core.rotation.y += 0.006;
      halo.rotation.z += 0.003;
      ring.rotation.x += 0.0045;
      ring.rotation.y += 0.002;
      particles.rotation.y += 0.001;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      container.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      coreGeometry.dispose();
      coreMaterial.dispose();
      haloGeometry.dispose();
      haloMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      particleGeometry.dispose();
      particles.children.forEach((child) => {
        if (child instanceof THREE.Mesh) {
          child.material.dispose();
        }
      });
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, [resolvedTheme]);

  return <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />;
}