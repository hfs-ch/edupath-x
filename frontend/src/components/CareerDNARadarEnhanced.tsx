import { useState, useCallback, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { CareerDNADimension } from "../api/types";
import {
  useClickInteraction,
  useHoverInteraction,
  useInteractionListener,
  useCelebration,
  useHighlight,
} from "../hooks/useInteraction";
import { animationPresets, getHoverAnimation } from "../utils/animations";
import { PulseRing, Sparkles, WithGlowEffect, InteractiveTooltip, AnimatedNumber } from "../utils/visualEffects";

interface CareerDNARadarProps {
  dimensions: CareerDNADimension[];
  onSkillSelect?: (skill: CareerDNADimension) => void;
  onSkillsAdjusted?: (adjustments: Record<string, number>) => void;
}

interface EnhancedDimension extends CareerDNADimension {
  marketDemand?: number;
  salaryCorrelation?: number;
  gap?: number;
}

interface SkillTooltipData {
  skillId: string;
  x: number;
  y: number;
  skill: EnhancedDimension;
  industryAverage: number;
}

export function CareerDNARadar({ dimensions, onSkillSelect, onSkillsAdjusted }: CareerDNARadarProps) {
  const [selectedSkill, setSelectedSkill] = useState<EnhancedDimension | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [adjustedScores, setAdjustedScores] = useState<Record<string, number>>(
    dimensions.reduce((acc, d) => ({ ...acc, [d.id]: d.score }), {})
  );
  const [showPrediction, setShowPrediction] = useState(false);
  const [tooltip, setTooltip] = useState<SkillTooltipData | null>(null);
  const [allSkillsHigh, setAllSkillsHigh] = useState(false);

  const { highlightRelated, clearHighlights } = useHighlight("career-dna-radar");
  const { celebrate } = useCelebration();

  // Enhanced dimensions with calculated fields
  const enhancedDimensions: EnhancedDimension[] = dimensions.map((d) => ({
    ...d,
    marketDemand: 60 + Math.random() * 40,
    salaryCorrelation: 8 + Math.random() * 4,
    gap: Math.max(0, 80 - d.score),
  }));

  // Calculate industry average for each skill
  const industryAverages = enhancedDimensions.reduce(
    (acc, d) => ({ ...acc, [d.id]: 65 + Math.random() * 10 }),
    {}
  );

  const handleSkillClick = useClickInteraction(
    selectedSkill?.id || "skill-select",
    (element) => {
      if (selectedSkill) {
        setSelectedSkill(selectedSkill);
        const relatedSkills = enhancedDimensions
          .filter((d) => d.id !== selectedSkill.id)
          .map((d) => d.id);
        highlightRelated(relatedSkills, { fade: true, intensity: 0.3 });
        onSkillSelect?.(selectedSkill);
        celebrate("excited");
      }
    }
  );

  const onDimensionClick = (skill: EnhancedDimension) => {
    setSelectedSkill(skill);
    setShowPrediction(true);
    const relatedSkills = enhancedDimensions
      .filter((d) => d.id !== skill.id)
      .map((d) => d.id);
    highlightRelated(relatedSkills, { fade: true, intensity: 0.3 });
    onSkillSelect?.(skill);
    celebrate("excited");
  };

  const handleSkillHover = useHoverInteraction(
    hoveredSkill || "skill-hover",
    (element) => {
      if (hoveredSkill) {
        setHoveredSkill(hoveredSkill);
      }
    },
    () => {
      setTooltip(null);
      clearHighlights();
    }
  );

  const handleSkillSliderChange = (skillId: string, newValue: number) => {
    const updated = { ...adjustedScores, [skillId]: newValue };
    setAdjustedScores(updated);

    // Check if all skills are > 80
    const allHigh = Object.values(updated).every((v) => v > 80);
    if (allHigh && !allSkillsHigh) {
      setAllSkillsHigh(true);
      celebrate("excited");
    } else if (!allHigh && allSkillsHigh) {
      setAllSkillsHigh(false);
    }

    onSkillsAdjusted?.(updated);
  };

  const handleSkillBarMouseEnter = (skill: EnhancedDimension, event: MouseEvent) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setTooltip({
      skillId: skill.id,
      x: rect.left + rect.width / 2,
      y: rect.top,
      skill,
      industryAverage: industryAverages[skill.id],
    });
    setHoveredSkill(skill.id);
  };

  // Animated data for radar chart
  const animatedData = enhancedDimensions.map((d) => ({
    ...d,
    score: adjustedScores[d.id] || d.score,
  }));

  return (
    <div className="glass-panel h-full p-5 lg:p-6 flex flex-col">
      <motion.div className="panel-header">
        <div>
          <p className="panel-title">Career DNA</p>
          <h2 className="font-display text-xl text-slate-50">
            Your strength fingerprint
          </h2>
        </div>
        <AnimatePresence>
          {selectedSkill && (
            <motion.span
              className="badge-pill bg-cyan-500/20 text-cyan-300 border border-cyan-500/50"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              {selectedSkill.label} selected
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div className="mt-2 grid h-[260px] grid-cols-3 gap-3 flex-1">
        {/* Radar Chart */}
        <motion.div
          className="col-span-2 h-full relative"
          {...getHoverAnimation(1.02)}
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              cx="50%"
              cy="50%"
              outerRadius="80%"
              data={animatedData}
            >
              <PolarGrid
                stroke="#1f2937"
                strokeOpacity={hoveredSkill ? 0.3 : 0.7}
              />
              <PolarAngleAxis
                dataKey="label"
                tick={{
                  fill: "#94a3b8",
                  fontSize: 10,
                  cursor: "pointer",
                }}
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
                stroke={selectedSkill ? "#06b6d4" : "#38bdf8"}
                fill={selectedSkill ? "#06b6d4" : "#38bdf8"}
                fillOpacity={0.4}
                isAnimationActive={true}
              />
            </RadarChart>
          </ResponsiveContainer>

          {/* Glow effect when skill selected */}
          <AnimatePresence>
            {selectedSkill && (
              <motion.div
                className="absolute inset-0 rounded-lg pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  boxShadow: [
                    "0 0 20px rgba(34, 211, 238, 0.3)",
                    "0 0 40px rgba(34, 211, 238, 0.6)",
                    "0 0 20px rgba(34, 211, 238, 0.3)",
                  ],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Skills Panel with Sliders */}
        <motion.div
          className="col-span-1 flex flex-col gap-2 text-xs text-slate-400 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {enhancedDimensions.map((dimension, index) => {
            const currentScore = adjustedScores[dimension.id] || dimension.score;
            const scoreLevel = currentScore > 70 ? "high" : currentScore > 30 ? "medium" : "low";
            const scoreColor =
              scoreLevel === "high"
                ? "text-green-400"
                : scoreLevel === "medium"
                ? "text-yellow-400"
                : "text-red-400";

            return (
              <motion.div
                key={dimension.id}
                className="rounded-2xl border border-slate-800/80 bg-slate-950/40 px-3 py-2 transition-all duration-300 hover:border-cyan-500/50 hover:bg-slate-950/60"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onMouseEnter={(e) => {
                  handleSkillBarMouseEnter(dimension, e as any);
                  setHoveredSkill(dimension.id);
                }}
                onMouseLeave={() => {
                  setTooltip(null);
                  setHoveredSkill(null);
                }}
              >
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => onDimensionClick(dimension)}
                >
                  <span className="text-[0.7rem] text-slate-300">{dimension.label}</span>
                  <motion.span
                    className={`text-[0.7rem] font-medium ${scoreColor}`}
                    {...getHoverAnimation(1.1)}
                  >
                    {Math.round(currentScore)}/100
                  </motion.span>
                </div>

                {/* Interactive Slider */}
                <motion.div className="mt-2 flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={currentScore}
                    onChange={(e) => handleSkillSliderChange(dimension.id, Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${currentScore}%, #1e293b ${currentScore}%, #1e293b 100%)`,
                    }}
                  />
                </motion.div>

                <motion.p className="mt-1 text-[0.65rem] leading-snug text-slate-500">
                  {dimension.marketDemand && (
                    <>
                      Market demand: <span className="text-cyan-400">{Math.round(dimension.marketDemand)}%</span>
                    </>
                  )}
                </motion.p>

                {/* Gap Analysis */}
                {dimension.gap && dimension.gap > 0 && (
                  <motion.p className="mt-1 text-[0.65rem] leading-snug text-yellow-400/80">
                    Gap: +{Math.round(dimension.gap)} points needed for advanced roles
                  </motion.p>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Skill Detail Panel */}
      <AnimatePresence>
        {selectedSkill && showPrediction && (
          <motion.div
            className="mt-4 p-4 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-sm font-medium text-cyan-300">{selectedSkill.label}</h3>
                <p className="text-xs text-slate-400 mt-1">{selectedSkill.description}</p>
              </div>
              <motion.button
                onClick={() => setShowPrediction(false)}
                className="text-slate-500 hover:text-slate-300 transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
              >
                ✕
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-400">Salary correlation:</span>
                <p className="text-green-400 font-medium">
                  +{selectedSkill.salaryCorrelation?.toFixed(1)}% per 10 points
                </p>
              </div>
              <div>
                <span className="text-slate-400">Industry average:</span>
                <p className="text-cyan-400 font-medium">
                  {Math.round(industryAverages[selectedSkill.id])}/100
                </p>
              </div>
            </div>

            {/* Top careers requiring this skill */}
            <div className="mt-3 pt-3 border-t border-slate-700">
              <p className="text-xs font-medium text-slate-300 mb-2">Top 3 careers:</p>
              <div className="flex flex-wrap gap-2">
                {["AI Engineer", "Data Scientist", "ML Specialist"].map((career) => (
                  <motion.span
                    key={career}
                    className="text-xs px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 cursor-pointer hover:bg-cyan-500/30 transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    {career}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration Effect */}
      <AnimatePresence>
        {allSkillsHigh && (
          <motion.div className="fixed inset-0 pointer-events-none">
            <Sparkles count={30} duration={2} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom CSS for slider styling */}
      <style>{`
        input[type="range"].slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4, #0891b2);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.6);
          border: 2px solid #06b6d4;
        }

        input[type="range"].slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4, #0891b2);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.6);
          border: 2px solid #06b6d4;
        }

        input[type="range"].slider:hover::-webkit-slider-thumb {
          box-shadow: 0 0 20px rgba(6, 182, 212, 1);
        }
      `}</style>
    </div>
  );
}
