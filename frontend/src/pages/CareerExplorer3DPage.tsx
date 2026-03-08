import { motion } from "framer-motion";
import type { EduPathResponse } from "../api/types";
import { CareerExplorer3D } from "../components/three/CareerExplorer3D";

interface CareerExplorer3DPageProps {
  analysis: EduPathResponse | null;
}

export function CareerExplorer3DPage({ analysis }: CareerExplorer3DPageProps) {
  const digitalTwins = analysis?.digital_twins ?? [];
  const primaryBranch = analysis?.primary_branch ?? null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4"
    >
      <div className="glass-panel p-4 md:p-5">
        <p className="panel-title">3D Career Simulation</p>
        <h1 className="font-display text-2xl text-slate-50 md:text-3xl">
          Explore your possible futures in 3D
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Each sphere is a career path. Click a node to move your avatar and see salary range,
          job probability, difficulty, and graduation success. Run a simulation on the Digital
          Twin Profile page first to load your data.
        </p>
      </div>

      <div className="glass-panel overflow-hidden border-slate-700/60 p-2 md:p-3">
        <CareerExplorer3D
          digitalTwins={digitalTwins}
          primaryBranch={primaryBranch}
        />
      </div>
    </motion.div>
  );
}
