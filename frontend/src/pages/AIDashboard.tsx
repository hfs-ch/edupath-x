import { motion } from "framer-motion";
import type { EduPathResponse } from "../api/types";
import { PredictionOverview } from "../components/PredictionOverview";
import { CareerDNARadar } from "../components/CareerDNARadar";
import { RecommendationPanel } from "../components/RecommendationPanel";
import { ExplainabilityPanel } from "../components/ExplainabilityPanel";

interface AIDashboardProps {
  analysis: EduPathResponse | null;
  error: string | null;
}

export function AIDashboard({ analysis, error }: AIDashboardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4"
    >
      {error && (
        <div className="glass-panel border-red-500/40 bg-red-500/10 px-4 py-2 text-xs text-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PredictionOverview data={analysis} />
        <CareerDNARadar dimensions={analysis?.career_dna ?? []} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RecommendationPanel
          data={analysis?.recommendations ?? null}
        />
        <ExplainabilityPanel
          data={analysis?.explanations ?? null}
        />
      </div>
    </motion.div>
  );
}

