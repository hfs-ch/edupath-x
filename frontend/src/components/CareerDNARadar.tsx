import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { CareerDNADimension } from "../api/types";

interface CareerDNARadarProps {
  dimensions: CareerDNADimension[];
}

export function CareerDNARadar({ dimensions }: CareerDNARadarProps) {
  return (
    <div className="glass-panel h-full p-5 lg:p-6">
      <div className="panel-header">
        <div>
          <p className="panel-title">Career DNA</p>
          <h2 className="font-display text-xl text-slate-50">
            Your strength fingerprint
          </h2>
        </div>
      </div>
      <div className="mt-2 grid h-[260px] grid-cols-3 gap-3">
        <div className="col-span-2 h-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              cx="50%"
              cy="50%"
              outerRadius="80%"
              data={dimensions}
            >
              <PolarGrid stroke="#1f2937" strokeOpacity={0.7} />
              <PolarAngleAxis
                dataKey="label"
                tick={{ fill: "#94a3b8", fontSize: 10 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#38bdf8"
                fill="#38bdf8"
                fillOpacity={0.4}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="col-span-1 flex flex-col gap-2 text-xs text-slate-400">
          {dimensions.map((d) => (
            <div
              key={d.id}
              className="rounded-2xl border border-slate-800/80 bg-slate-950/40 px-3 py-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[0.7rem] text-slate-300">{d.label}</span>
                <span className="text-[0.7rem] text-cyan-300">
                  {d.score.toFixed(0)}/100
                </span>
              </div>
              <p className="mt-1 text-[0.65rem] leading-snug">{d.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

