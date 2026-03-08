import { motion } from "framer-motion";
import type { BranchName, EduPathResponse } from "../api/types";
import { FutureTimeline } from "../components/FutureTimeline";

interface FutureSimulationProps {
  analysis: EduPathResponse | null;
  activeBranch: BranchName | null;
  onBranchChange: (branch: BranchName) => void;
}

export function FutureSimulation({
  analysis,
  activeBranch,
  onBranchChange,
}: FutureSimulationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr,1fr]"
    >
      <FutureTimeline
        paths={analysis?.digital_twins ?? []}
        activeBranch={activeBranch}
        onBranchChange={onBranchChange}
      />

      <div className="glass-panel flex h-full flex-col justify-between p-5 text-xs text-slate-300">
        <div>
          <p className="panel-title">Simulation Console</p>
          <h2 className="font-display text-xl text-slate-50">
            Play out branching futures
          </h2>
          <p className="mt-2 text-[0.7rem] leading-relaxed text-slate-400">
            Each branch is a different universe: course intensity, graduation
            probability, early‑career job odds, and pay all shift. The
            simulation hints at trajectories—not guarantees—so you can have
            deeper conversations with mentors and advisors.
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[0.68rem] text-slate-300">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3">
            <p className="text-[0.75rem] font-semibold text-slate-100">
              Graduation vs. Difficulty
            </p>
            <p className="mt-1 leading-snug text-slate-400">
              Higher difficulty paths may offer steeper rewards but demand more
              support and resilience. Use this timeline to match ambition with
              realistic pacing.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3">
            <p className="text-[0.75rem] font-semibold text-slate-100">
              Salary & Job Probability
            </p>
            <p className="mt-1 leading-snug text-slate-400">
              Salary ranges and job probabilities are coarse estimates to help
              compare paths side‑by‑side, not precise forecasts.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

