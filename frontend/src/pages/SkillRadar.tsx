import { motion } from "framer-motion";
import type { CareerDNADimension, EduPathResponse } from "../api/types";
import { CareerDNARadar } from "../components/CareerDNARadar";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface SkillRadarProps {
  analysis: EduPathResponse | null;
}

export function SkillRadar({ analysis }: SkillRadarProps) {
  const dimensions: CareerDNADimension[] = analysis?.career_dna ?? [];
  const barData = dimensions.map((d) => ({
    label: d.label,
    score: d.score,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr,1.2fr]"
    >
      <CareerDNARadar dimensions={dimensions} />

      <div className="glass-panel flex h-full flex-col p-5 lg:p-6">
        <div className="panel-header">
          <div>
            <p className="panel-title">Skill Radar</p>
            <h2 className="font-display text-xl text-slate-50">
              Strengths vs. gaps
            </h2>
          </div>
        </div>
        <p className="mb-3 text-[0.7rem] leading-relaxed text-slate-400">
          The bar chart shows your current strength per dimension. Use it to
          decide where to double‑down and where a small investment could unlock
          new branches.
        </p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barCategoryGap={18}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1f2937"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: "#64748b", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#020617",
                  borderRadius: 12,
                  border: "1px solid #1e293b",
                  fontSize: 11,
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Bar
                dataKey="score"
                radius={[999, 999, 4, 4]}
                fill="url(#skillGradient)"
              />
              <defs>
                <linearGradient
                  id="skillGradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

