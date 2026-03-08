import { motion } from "framer-motion";
import type { EduPathResponse } from "../api/types";

interface PredictionOverviewProps {
  data: EduPathResponse | null;
}

export function PredictionOverview({ data }: PredictionOverviewProps) {
  if (!data) {
    return (
      <div className="glass-panel flex h-full flex-col items-center justify-center p-6 text-sm text-slate-400">
        <p className="mb-1 font-display text-xs tracking-[0.18em] uppercase text-slate-500">
          AI Prediction Engine
        </p>
        <p>Run a simulation to see your branch probabilities and Career DNA.</p>
      </div>
    );
  }

  const primary = data.predictions.branches[0];

  return (
    <div className="glass-panel flex h-full flex-col p-5 lg:p-6">
      <div className="panel-header">
        <div>
          <p className="panel-title">AI Prediction Engine</p>
          <h2 className="font-display text-xl text-slate-50">
            Recommended branch:{" "}
            <span className="text-cyan-300">{primary.name}</span>
          </h2>
        </div>
        <span className="badge-pill">
          Confidence · {(primary.probability * 100).toFixed(0)}%
        </span>
      </div>

      <div className="mt-2 space-y-3 text-xs">
        {data.predictions.branches.map((b, index) => (
          <div key={b.name} className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">{b.name}</span>
              <span className="text-slate-400">
                {(b.probability * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${b.probability * 100}%` }}
                transition={{ delay: 0.1 + index * 0.05, type: "spring" }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

