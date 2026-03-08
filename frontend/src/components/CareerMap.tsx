import { motion } from "framer-motion";
import type { CareerMap as CareerMapType } from "../api/types";

interface CareerMapProps {
  map: CareerMapType | null;
}

export function CareerMap({ map }: CareerMapProps) {
  if (!map) {
    return (
      <div className="glass-panel h-full p-5 lg:p-6">
        <div className="panel-header">
          <div>
            <p className="panel-title">Interactive Career Map</p>
            <h2 className="font-display text-xl text-slate-50">
              See the space of futures
            </h2>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          The career map reveals how branches and concrete roles are connected,
          and which ones are most aligned with your profile.
        </p>
      </div>
    );
  }

  const branches = map.nodes.filter((n) => n.type === "branch");
  const roles = map.nodes.filter((n) => n.type === "role");

  return (
    <div className="glass-panel flex h-full flex-col p-5 lg:p-6">
      <div className="panel-header">
        <div>
          <p className="panel-title">Interactive Career Map</p>
          <h2 className="font-display text-xl text-slate-50">
            Network of possible roles
          </h2>
        </div>
      </div>

      <div className="mt-2 flex-1 rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950 via-slate-950/90 to-slate-900/80 p-4">
        <div className="grid h-full grid-cols-3 gap-3 text-xs">
          {branches.map((b) => {
            const connectedRoles = roles.filter((r) => r.branch === b.branch);
            return (
              <div
                key={b.id}
                className="flex flex-col gap-2 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[0.8rem] text-slate-100">
                    {b.label}
                  </span>
                  <span className="text-[0.65rem] text-cyan-300">
                    Match · {(b.emphasis * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {connectedRoles.map((r, idx) => (
                    <motion.span
                      key={r.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * idx }}
                      className="badge-pill border-slate-800/80 bg-slate-900/80 text-[0.65rem]"
                    >
                      {r.label}
                    </motion.span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

