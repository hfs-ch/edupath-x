import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { DigitalTwinPath } from "../../api/types";

interface CareerExplorer3DProps {
  digitalTwins: DigitalTwinPath[];
  primaryBranch: string | null;
  onSelectPath?: (path: DigitalTwinPath) => void;
}

const BRANCH_COLORS: Record<string, number> = {
  AI: 0x22d3ee,
  "Cyber Security": 0xa78bfa,
  Development: 0x34d399,
};

export function CareerExplorer3D({
  digitalTwins,
  primaryBranch,
  onSelectPath,
}: CareerExplorer3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<DigitalTwinPath | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || digitalTwins.length === 0) return;

    const width = mount.clientWidth;
    const height = Math.max(400, mount.clientHeight);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x020617, 0.92);
    mount.appendChild(renderer.domElement);

    const nodes: { path: DigitalTwinPath; mesh: THREE.Mesh; position: THREE.Vector3 }[] = [];
    const radius = 6;
    const branchPositions = [
      new THREE.Vector3(radius * 0.9, radius * 0.6, 0),
      new THREE.Vector3(-radius * 0.9, radius * 0.6, 0),
      new THREE.Vector3(0, -radius * 1.0, 0),
    ];

    digitalTwins.forEach((path, i) => {
      const pos = branchPositions[i % 3].clone();
      const color = BRANCH_COLORS[path.branch] ?? 0x38bdf8;
      const geometry = new THREE.SphereGeometry(0.85, 32, 32);
      const material = new THREE.MeshPhongMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(pos);
      mesh.userData = { path, branch: path.branch };
      scene.add(mesh);
      nodes.push({ path, mesh, position: pos });
    });

    const avatarGeometry = new THREE.SphereGeometry(0.35, 16, 16);
    const avatarMaterial = new THREE.MeshPhongMaterial({
      color: 0xfbbf24,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.5,
    });
    const avatar = new THREE.Mesh(avatarGeometry, avatarMaterial);
    avatar.position.set(0, 0, 0);
    scene.add(avatar);

    const ambient = new THREE.AmbientLight(0x404060, 0.8);
    scene.add(ambient);
    const point = new THREE.PointLight(0xffffff, 1.2, 100);
    point.position.set(10, 10, 12);
    scene.add(point);
    const point2 = new THREE.PointLight(0x38bdf8, 0.6, 50);
    point2.position.set(-8, -6, 10);
    scene.add(point2);

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const listenTarget = renderer.domElement;

    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodes.map((n) => n.mesh));
      if (hits.length > 0) {
        const branch = (hits[0].object.userData as { branch: string }).branch;
        setHovered(branch);
        listenTarget.style.cursor = "pointer";
      } else {
        setHovered(null);
        listenTarget.style.cursor = "default";
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodes.map((n) => n.mesh));
      if (hits.length > 0) {
        const path = (hits[0].object.userData as { path: DigitalTwinPath }).path;
        setSelected(path);
        onSelectPath?.(path);
      }
    };

    listenTarget.addEventListener("pointermove", onPointerMove);
    listenTarget.addEventListener("pointerdown", onPointerDown);

    let animationId: number;
    let avatarTarget = new THREE.Vector3(0, 0, 0);
    const primaryPath = primaryBranch
      ? digitalTwins.find((t) => t.branch === primaryBranch)
      : digitalTwins[0];
    if (primaryPath) {
      const node = nodes.find((n) => n.path.branch === primaryPath.branch);
      if (node) avatarTarget.copy(node.position).multiplyScalar(0.5);
    }

    const animate = () => {
      const target = selected
        ? nodes.find((n) => n.path.branch === selected.branch)?.position.clone().multiplyScalar(0.5) ?? avatarTarget
        : avatarTarget;
      avatar.position.lerp(target, 0.04);
      nodes.forEach(({ mesh, path }) => {
        const mat = mesh.material as THREE.MeshPhongMaterial;
        const isHover = hovered === path.branch;
        const isSel = selected?.branch === path.branch;
        mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, isSel ? 0.7 : isHover ? 0.55 : 0.35, 0.1);
      });
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = Math.max(400, mount.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      listenTarget.removeEventListener("pointermove", onPointerMove);
      listenTarget.removeEventListener("pointerdown", onPointerDown);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      nodes.forEach((n) => {
        n.mesh.geometry.dispose();
        (n.mesh.material as THREE.Material).dispose();
      });
      avatarGeometry.dispose();
      avatarMaterial.dispose();
    };
  }, [digitalTwins, primaryBranch]);

  if (digitalTwins.length === 0) {
    return (
      <div className="flex h-[420px] items-center justify-center rounded-3xl border border-slate-800/80 bg-slate-950/60 text-slate-400">
        <p className="text-sm">Run a simulation on Digital Twin Profile to explore career paths in 3D.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div ref={mountRef} className="min-h-[400px] w-full rounded-3xl overflow-hidden md:min-h-[480px]" />
      {selected && (
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm rounded-2xl border border-slate-700/80 bg-slate-950/95 backdrop-blur-xl p-4 text-xs shadow-xl">
          <div className="font-display text-sm text-cyan-300">{selected.title}</div>
          <p className="mt-1 text-slate-400">{selected.summary}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-slate-900/80 px-3 py-2">
              <span className="text-slate-500">Salary range</span>
              <p className="text-slate-200">${selected.salary_range.min.toLocaleString()} – ${selected.salary_range.max.toLocaleString()}</p>
            </div>
            <div className="rounded-xl bg-slate-900/80 px-3 py-2">
              <span className="text-slate-500">Job probability</span>
              <p className="text-slate-200">{(selected.job_probability * 100).toFixed(0)}%</p>
            </div>
            <div className="rounded-xl bg-slate-900/80 px-3 py-2">
              <span className="text-slate-500">Difficulty</span>
              <p className="text-slate-200 capitalize">{selected.difficulty_level}</p>
            </div>
            <div className="rounded-xl bg-slate-900/80 px-3 py-2">
              <span className="text-slate-500">Graduation success</span>
              <p className="text-slate-200">{(selected.estimated_graduation_success * 100).toFixed(0)}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
