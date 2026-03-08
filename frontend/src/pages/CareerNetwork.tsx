import { motion } from "framer-motion";
import type { EduPathResponse } from "../api/types";
import { CareerMap } from "../components/CareerMap";

interface CareerNetworkProps {
  analysis: EduPathResponse | null;
}

export function CareerNetwork({ analysis }: CareerNetworkProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr,1.1fr]"
    >
      <CareerMap map={analysis?.career_map ?? null} />

      <div className="glass-panel flex h-full flex-col justify-between p-5 text-xs text-slate-300">
        <div>
          <p className="panel-title">Career Network Graph</p>
          <h2 className="font-display text-xl text-slate-50">
            Navigate the landscape of roles
          </h2>
          <p className="mt-2 text-[0.7rem] leading-relaxed text-slate-400">
            Each node is a role, grouped by branch. Emphasis reflects how
            strongly your current profile points towards that cluster. Use this
            map to discover adjacent possibilities—roles that are one or two
            skills away from where you are now.
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[0.68rem] text-slate-300">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3">
            <p className="text-[0.75rem] font-semibold text-slate-100">
              Branch clusters
            </p>
            <p className="mt-1 leading-snug text-slate-400">
              AI, Cyber Security, and Development form hubs. Roles radiate from
              these hubs depending on how strongly they depend on that skill
              stack.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3">
            <p className="text-[0.75rem] font-semibold text-slate-100">
              Planning moves
            </p>
            <p className="mt-1 leading-snug text-slate-400">
              Look for roles close to your strongest branch but aligned with
              your long‑term preferences. They make excellent near‑term targets.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

