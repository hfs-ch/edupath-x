import { motion } from "framer-motion";
import type { EduPathResponse } from "../api/types";
import { AIChat } from "../components/AIChat";

interface AIChatPageProps {
  analysis: EduPathResponse | null;
  onAnalyze: (payload: any) => void;
  loading: boolean;
}

export function AIChatPage({ analysis, onAnalyze, loading }: AIChatPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="h-full"
    >
      <AIChat analysis={analysis} onAnalyze={onAnalyze} loading={loading} />
    </motion.div>
  );
}