import { motion } from "framer-motion";
import type { EduPathResponse } from "../api/types";
import { StudentProfileForm } from "../components/StudentProfileForm";
import { CareerDNARadar } from "../components/CareerDNARadar";

interface DigitalTwinProfileProps {
  analysis: EduPathResponse | null;
  onAnalyze: (payload: any) => void;
  loading: boolean;
}

export function DigitalTwinProfile({
  analysis,
  onAnalyze,
  loading,
}: DigitalTwinProfileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr,1fr]"
    >
      <StudentProfileForm onAnalyze={onAnalyze} loading={loading} />

      <div className="flex flex-col gap-4">
        <CareerDNARadar dimensions={analysis?.career_dna ?? []} />
        <div className="glass-panel hidden h-full flex-col justify-center p-5 text-xs text-slate-300 md:flex">
          <p className="panel-title">Digital Twin Profile</p>
          <h2 className="font-display text-xl text-slate-50">
            A living model of your academic self
          </h2>
          <p className="mt-2 text-[0.7rem] leading-relaxed text-slate-400">
            The digital twin translates grades, engagement, and interests into a
            structured profile. It does not replace human judgment, but it gives
            you a high‑resolution snapshot of where you stand today and which
            futures are statistically most promising.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

