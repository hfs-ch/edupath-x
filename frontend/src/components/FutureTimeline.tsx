import { motion } from "framer-motion";
import type { DigitalTwinPath, TimelinePoint, BranchName } from "../api/types";

interface FutureTimelineProps {
  paths: DigitalTwinPath[];
  activeBranch: BranchName | null;
  onBranchChange: (branch: BranchName) => void;
}

export function FutureTimeline({
  paths,
  activeBranch,
  onBranchChange,
}: FutureTimelineProps) {
  if (!paths.length) {
    return (
      <div className="glass-panel h-full p-5 lg:p-6">
        <div className="panel-header">
          <div>
            <p className="panel-title">Digital Twin Timeline</p>
            <h2 className="font-display text-xl text-slate-50">
              Timeline of your futures
            </h2>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          Once you run a simulation, you&apos;ll see how each academic choice
          branches into different future outcomes.
        </p>
      </div>
    );
  }

  const active =
    paths.find((p) => p.branch === activeBranch) ?? paths[0] ?? paths[0];

  return (
    <div className="glass-panel flex h-full flex-col p-5 lg:p-6">
      <div className="panel-header">
        <div>
          <p className="panel-title">Digital Twin Timeline</p>
          <h2 className="font-display text-xl text-slate-50">
            {active.title}
          </h2>
        </div>
        <div className="flex gap-1 rounded-2xl bg-slate-950/60 p-1 text-[0.65rem]">
          {paths.map((p) => (
            <button
              key={p.branch}
              type="button"
              onClick={() => onBranchChange(p.branch)}
              className={`rounded-2xl px-3 py-1 transition ${
                p.branch === active.branch
                  ? "bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950"
                  : "text-slate-400 hover:bg-slate-800/80"
              }`}
            >
              {p.branch}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-3 text-xs text-slate-400">{active.summary}</p>

      <div className="relative mt-1 flex-1 overflow-y-auto">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/70 via-slate-700 to-transparent" />
        <div className="space-y-4 pl-8">
          {active.timeline.map((point, index) => (
            <TimelineCard key={point.label} point={point} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

interface TimelineCardProps {
  point: TimelinePoint;
  index: number;
}

function TimelineCard({ point, index }: TimelineCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      className="relative rounded-2xl border border-slate-800/80 bg-slate-950/60 p-3 text-xs"
    >
      <div className="absolute -left-6 top-3 flex h-4 w-4 items-center justify-center rounded-full border border-cyan-300/60 bg-slate-950">
        <div className="h-2 w-2 rounded-full bg-cyan-300" />
      </div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-cyan-400/10 px-2 py-0.5 text-[0.65rem] text-cyan-300">
            Year +{point.year_offset}
          </span>
          <span className="text-[0.75rem] text-slate-200">{point.label}</span>
        </div>
        <span className="text-[0.65rem] text-slate-400">
          Difficulty · {(point.difficulty * 100).toFixed(0)}%
        </span>
      </div>
      <p className="mb-2 text-[0.7rem] leading-snug text-slate-400">
        {point.description}
      </p>
      <div className="flex flex-wrap gap-2 text-[0.65rem] text-slate-300">
        <span className="badge-pill border-slate-700/80 bg-slate-950/70">
          Graduation chance · {(point.graduation_chance * 100).toFixed(0)}%
        </span>
        <span className="badge-pill border-slate-700/80 bg-slate-950/70">
          Job probability · {(point.job_probability * 100).toFixed(0)}%
        </span>
        <span className="badge-pill border-slate-700/80 bg-slate-950/70">
          Est. salary · ${point.expected_salary.toLocaleString()}
        </span>
      </div>
    </motion.div>
  );
}

