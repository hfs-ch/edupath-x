import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Subtle Three.js background with floating particles / connections.
 * Runs behind the main glass UI to give an AI‑lab feel.
 */
export function NeuralBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.BufferGeometry();
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 40;
      positions[i + 1] = (Math.random() - 0.5) * 26;
      positions[i + 2] = (Math.random() - 0.5) * 18;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: new THREE.Color(0.2, 0.85, 1.0),
      size: 0.12,
      transparent: true,
      opacity: 0.8,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(0.12, 0.65, 1.0),
      transparent: true,
      opacity: 0.22,
    });
    const lineGeometry = new THREE.BufferGeometry();
    const maxSegments = particleCount * 4;
    const linePositions = new Float32Array(maxSegments * 6);
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    const mouse = new THREE.Vector2(0, 0);
    const onMouseMove = (event: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      const positionsArr = geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < positionsArr.count; i++) {
        const ix = i * 3;
        positionsArr.array[ix + 1] += Math.sin(t * 0.25 + i) * 0.002;
      }
      positionsArr.needsUpdate = true;

      const threshold = 7.5;
      const posArr = positionsArr.array as Float32Array;
      let segmentIndex = 0;
      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          if (segmentIndex >= maxSegments) break;
          const ix = i * 3;
          const jx = j * 3;
          const dx = posArr[ix] - posArr[jx];
          const dy = posArr[ix + 1] - posArr[jx + 1];
          const dz = posArr[ix + 2] - posArr[jx + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < threshold) {
            const li = segmentIndex * 6;
            linePositions[li] = posArr[ix];
            linePositions[li + 1] = posArr[ix + 1];
            linePositions[li + 2] = posArr[ix + 2];
            linePositions[li + 3] = posArr[jx];
            linePositions[li + 4] = posArr[jx + 1];
            linePositions[li + 5] = posArr[jx + 2];
            segmentIndex++;
          }
        }
      }
      for (let i = segmentIndex * 6; i < maxSegments * 6; i++) {
        linePositions[i] = 0;
      }
      (lineGeometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate =
        true;

      camera.position.x = mouse.x * 2.2;
      camera.position.y = mouse.y * 1.4;
      camera.lookAt(new THREE.Vector3(0, 0, 0));

      points.rotation.y += 0.0009;
      lines.rotation.y += 0.0009;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      mount.removeChild(renderer.domElement);
      geometry.dispose();
      lineGeometry.dispose();
      material.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 -z-10 opacity-80"
    />
  );
}

