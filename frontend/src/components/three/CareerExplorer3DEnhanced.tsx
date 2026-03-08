import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import type { DigitalTwinPath } from "../../api/types";
import {
  useClickInteraction,
  useHoverInteraction,
  useCelebration,
  useInteractionListener,
} from "../../hooks/useInteraction";
import { animationPresets, getHoverAnimation } from "../../utils/animations";
import {
  PulseRing,
  InteractiveTooltip,
  AnimatedNumber,
  WithGlowEffect,
} from "../../utils/visualEffects";

interface CareerExplorer3DEnhancedProps {
  digitalTwins: DigitalTwinPath[];
  primaryBranch: string | null;
  onSelectPath?: (path: DigitalTwinPath) => void;
  onBranchClusterSelect?: (branch: string) => void;
  highlightedSkills?: string[];
}

const BRANCH_COLORS: Record<string, number> = {
  AI: 0x22d3ee,
  "Cyber Security": 0xa78bfa,
  Development: 0x34d399,
};

const BRANCH_STATS = {
  AI: { roles: 24, avgSalary: 95, growth: 15 },
  "Cyber Security": { roles: 18, avgSalary: 92, growth: 22 },
  Development: { roles: 31, avgSalary: 88, growth: 12 },
};

export function CareerExplorer3DEnhanced({
  digitalTwins,
  primaryBranch,
  onSelectPath,
  onBranchClusterSelect,
  highlightedSkills,
}: CareerExplorer3DEnhancedProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);

  const [selected, setSelected] = useState<DigitalTwinPath | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);
  const [showBranchStats, setShowBranchStats] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<DigitalTwinPath | null>(null);
  const [detailedView, setDetailedView] = useState(false);
  const [cameraAnimating, setCameraAnimating] = useState(false);

  const { celebrate } = useCelebration();
  const nodesRef = useRef<
    { path: DigitalTwinPath; mesh: THREE.Mesh; position: THREE.Vector3; pulseRing?: THREE.Mesh }[]
  >([]);

  // Create particle effect along path
  const createParticleFlow = useCallback((startPos: THREE.Vector3, endPos: THREE.Vector3) => {
    if (!sceneRef.current) return;

    const particles = new THREE.Points(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 50 }, (_, i) => {
          const t = i / 50;
          return new THREE.Vector3(
            startPos.x + (endPos.x - startPos.x) * t,
            startPos.y + (endPos.y - startPos.y) * t,
            startPos.z + (endPos.z - startPos.z) * t
          );
        })
      ),
      new THREE.PointsMaterial({
        color: 0x22d3ee,
        size: 0.15,
        transparent: true,
      })
    );

    sceneRef.current.add(particles);

    let elapsed = 0;
    const duration = 2000;

    const animate = () => {
      elapsed += 16;
      const material = particles.material as THREE.PointsMaterial;
      material.opacity = Math.max(0, 1 - elapsed / duration);

      if (elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        sceneRef.current?.remove(particles);
      }
    };

    animate();
  }, []);

  // Create pulse ring for selected node
  const createPulseRing = useCallback((position: THREE.Vector3) => {
    const geometry = new THREE.RingGeometry(0.95, 1.1, 32);
    const material = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.6,
    });
    const ring = new THREE.Mesh(geometry, material);
    ring.position.copy(position);
    ring.position.z += 0.1;

    if (sceneRef.current) {
      sceneRef.current.add(ring);
    }

    return ring;
  }, []);

  // Camera animation to cluster
  const animateCameraToCluster = useCallback((branch: string) => {
    if (!cameraRef.current || !sceneRef.current) return;

    setCameraAnimating(true);
    const startPos = cameraRef.current.position.clone();
    const targetPos = new THREE.Vector3(0, 0, 12);

    // Cluster positions
    const clusterPositions: Record<string, THREE.Vector3> = {
      AI: new THREE.Vector3(5, 0, 10),
      "Cyber Security": new THREE.Vector3(-5, 3, 10),
      Development: new THREE.Vector3(0, -5, 10),
    };

    const target = clusterPositions[branch] || targetPos;
    let progress = 0;

    const animate = () => {
      progress += 0.02;
      if (progress <= 1) {
        cameraRef.current!.position.lerpVectors(startPos, target, progress);
        cameraRef.current!.lookAt(0, 0, 0);
        requestAnimationFrame(animate);
      } else {
        setCameraAnimating(false);
      }
    };

    animate();
  }, []);

  // Initialize Three.js scene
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

    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;
    nodesRef.current = [];

    const radius = 6;
    const branchPositions = [
      new THREE.Vector3(radius * 0.9, radius * 0.6, 0),
      new THREE.Vector3(-radius * 0.9, radius * 0.6, 0),
      new THREE.Vector3(0, -radius * 1.0, 0),
    ];

    // Create career nodes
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
      nodesRef.current.push({ path, mesh, position: pos });
    });

    // Create avatar
    const avatarGeometry = new THREE.SphereGeometry(0.35, 16, 16);
    const avatarMaterial = new THREE.MeshPhongMaterial({
      color: 0xfbbf24,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.5,
    });
    const avatar = new THREE.Mesh(avatarGeometry, avatarMaterial);
    avatar.position.set(0, 0, 0);
    scene.add(avatar);

    // Create connecting lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.3,
    });

    nodesRef.current.forEach(({ position: pos1 }, i) => {
      nodesRef.current.slice(i + 1).forEach(({ position: pos2 }) => {
        const geometry = new THREE.BufferGeometry().setFromPoints([pos1, pos2]);
        const line = new THREE.Line(geometry, lineMaterial);
        scene.add(line);
      });
    });

    // Lighting
    const ambient = new THREE.AmbientLight(0x404060, 0.8);
    scene.add(ambient);
    const point = new THREE.PointLight(0xffffff, 1.2, 100);
    point.position.set(10, 10, 12);
    scene.add(point);
    const point2 = new THREE.PointLight(0x38bdf8, 0.6, 50);
    point2.position.set(-8, -6, 10);
    scene.add(point2);

    // Raycasting
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const listenTarget = renderer.domElement;

    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodesRef.current.map((n) => n.mesh));

      if (hits.length > 0) {
        const node = nodesRef.current.find((n) => n.mesh === hits[0].object);
        if (node) {
          setHovered(node.path.branch);
          setHoveredNode(node.path);
          listenTarget.style.cursor = "pointer";
        }
      } else {
        setHovered(null);
        setHoveredNode(null);
        listenTarget.style.cursor = "default";
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (cameraAnimating) return;

      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodesRef.current.map((n) => n.mesh));

      if (hits.length > 0) {
        const node = nodesRef.current.find((n) => n.mesh === hits[0].object);
        if (node) {
          setSelected(node.path);
          onSelectPath?.(node.path);
          celebrate("excited");

          // Create pulse ring
          const ring = createPulseRing(node.position);
          nodesRef.current.find((n) => n.path === node.path)!.pulseRing = ring;
        }
      }
    };

    // Double-click to reset
    let lastClickTime = 0;
    const onDoubleClick = () => {
      const now = Date.now();
      if (now - lastClickTime < 300) {
        // Reset camera
        const targetPos = new THREE.Vector3(0, 0, 18);
        let progress = 0;
        const animate = () => {
          progress += 0.05;
          if (progress <= 1) {
            camera.position.lerpVectors(camera.position, targetPos, 0.05);
            requestAnimationFrame(animate);
          }
        };
        animate();
        setSelected(null);
        setSelectedBranch(null);
        setShowBranchStats(false);
      }
      lastClickTime = now;
    };

    listenTarget.addEventListener("click", onDoubleClick);
    listenTarget.addEventListener("pointermove", onPointerMove);
    listenTarget.addEventListener("pointerdown", onPointerDown);

    let animationId: number;
    let avatarTarget = new THREE.Vector3(0, 0, 0);
    const primaryPath = primaryBranch
      ? digitalTwins.find((t) => t.branch === primaryBranch)
      : digitalTwins[0];
    if (primaryPath) {
      const node = nodesRef.current.find((n) => n.path.branch === primaryPath.branch);
      if (node) avatarTarget.copy(node.position).multiplyScalar(0.5);
    }

    const animate = () => {
      const target = selected
        ? nodesRef.current.find((n) => n.path.branch === selected.branch)?.position.clone().multiplyScalar(0.5) ?? avatarTarget
        : avatarTarget;
      avatar.position.lerp(target, 0.04);

      // Animate nodes
      nodesRef.current.forEach(({ mesh, path }) => {
        const mat = mesh.material as THREE.MeshPhongMaterial;
        const isHover = hovered === path.branch;
        const isSel = selected?.branch === path.branch;
        mat.emissiveIntensity = THREE.MathUtils.lerp(
          mat.emissiveIntensity,
          isSel ? 0.7 : isHover ? 0.55 : 0.35,
          0.1
        );

        // Subtle rotation
        mesh.rotation.x += 0.0005;
        mesh.rotation.y += 0.0008;
      });

      // Rotate avatar slightly
      avatar.rotation.y += 0.003;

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
      listenTarget.removeEventListener("click", onDoubleClick);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      nodesRef.current.forEach((n) => {
        n.mesh.geometry.dispose();
        (n.mesh.material as THREE.Material).dispose();
      });
      avatarGeometry.dispose();
      avatarMaterial.dispose();
    };
  }, [digitalTwins, primaryBranch, celebrate, createPulseRing, cameraAnimating]);

  const handleBranchClusterClick = (branch: string) => {
    setSelectedBranch(branch);
    setShowBranchStats(true);
    animateCameraToCluster(branch);
    onBranchClusterSelect?.(branch);
    celebrate("excited");
  };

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

      {/* Branch Labels */}
      <div className="absolute top-4 left-4 right-4 flex gap-2 justify-center pointer-events-none md:justify-start">
        {Object.entries(BRANCH_COLORS).map(([branch]) => (
          <motion.button
            key={branch}
            onClick={() => handleBranchClusterClick(branch)}
            className={`pointer-events-auto px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              selectedBranch === branch
                ? "bg-cyan-500/40 text-cyan-300 border border-cyan-500/50"
                : "bg-slate-900/50 text-slate-400 border border-slate-700/50 hover:bg-slate-900/70 hover:border-slate-600"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {branch}
          </motion.button>
        ))}
      </div>

      {/* Selected Node Detail Panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm rounded-2xl border border-slate-700/80 bg-slate-950/95 backdrop-blur-xl p-4 text-xs shadow-xl z-20"
            {...animationPresets.slideInRight}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <motion.div
                  className="font-display text-sm text-cyan-300"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {selected.title}
                </motion.div>
                <motion.p
                  className="mt-1 text-slate-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {selected.summary}
                </motion.p>
              </div>
              <motion.button
                onClick={() => setSelected(null)}
                className="text-slate-500 hover:text-slate-300"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
              >
                ✕
              </motion.button>
            </div>

            <motion.div className="grid grid-cols-2 gap-2 mt-3">
              {/* Salary with animation */}
              <motion.div
                className="rounded-xl bg-slate-900/80 px-3 py-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <span className="text-slate-500 block text-[0.65rem]">Salary range</span>
                <p className="text-slate-200 font-medium text-sm">
                  ${selected.salary_range.min.toLocaleString()} – $
                  {selected.salary_range.max.toLocaleString()}
                </p>
              </motion.div>

              {/* Probability with circular indicator */}
              <motion.div
                className="rounded-xl bg-slate-900/80 px-3 py-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-slate-500 block text-[0.65rem]">Probability</span>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center">
                    <span className="text-cyan-300 text-xs font-bold">
                      {Math.round(selected.job_probability * 100)}%
                    </span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="rounded-xl bg-slate-900/80 px-3 py-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <span className="text-slate-500 text-[0.65rem]">Difficulty</span>
                <p className="text-slate-200 font-medium">{'⭐'.repeat(selected.difficulty_level === 'hard' ? 3 : selected.difficulty_level === 'moderate' ? 2 : 1)}</p>
              </motion.div>

              <motion.div
                className="rounded-xl bg-slate-900/80 px-3 py-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-slate-500 text-[0.65rem]">Success rate</span>
                <p className="text-green-400 font-medium">
                  {Math.round(selected.estimated_graduation_success * 100)}%
                </p>
              </motion.div>
            </motion.div>

            {/* Required Skills */}
            <motion.div
              className="mt-3 pt-3 border-t border-slate-700"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-slate-400 text-[0.65rem] mb-2">Required skills:</p>
              <div className="flex flex-wrap gap-1">
                {selected.required_skills?.slice(0, 3).map((skill, idx) => (
                  <motion.span
                    key={skill}
                    className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 text-[0.6rem] border border-cyan-500/30"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + idx * 0.05 }}
                  >
                    ✓ {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Branch Stats Panel */}
      <AnimatePresence>
        {showBranchStats && selectedBranch && (
          <motion.div
            className="absolute top-20 right-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-xl p-4 w-80 z-20"
            {...animationPresets.slideInRight}
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-display text-cyan-300">{selectedBranch} Branch</h3>
              <button
                onClick={() => setShowBranchStats(false)}
                className="text-slate-500 hover:text-slate-300"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Total roles:</span>
                <span className="text-cyan-300 font-medium">
                  {BRANCH_STATS[selectedBranch as keyof typeof BRANCH_STATS]?.roles || 24}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Avg. salary:</span>
                <span className="text-green-400 font-medium">
                  ${BRANCH_STATS[selectedBranch as keyof typeof BRANCH_STATS]?.avgSalary || 90}K
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Growth (2026):</span>
                <span className="text-purple-400 font-medium">
                  +{BRANCH_STATS[selectedBranch as keyof typeof BRANCH_STATS]?.growth || 15}%
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover Info */}
      <AnimatePresence>
        {hoveredNode && !selected && (
          <motion.div
            className="absolute top-4 right-4 bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {hoveredNode.title}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
