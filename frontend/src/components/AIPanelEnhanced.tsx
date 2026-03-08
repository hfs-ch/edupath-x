import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useInteractionListener,
  useCelebration,
  useNotification,
} from "../../hooks/useInteraction";
import { animationPresets, panelAnimation } from "../../utils/animations";
import { Toast, Skeleton } from "../../utils/visualEffects";

interface AIInsight {
  title: string;
  description: string;
  actionUrl?: string;
  actionLabel?: string;
}

interface AIPanelProps {
  selectedSkill?: { label: string; score: number };
  selectedCareer?: {
    title: string;
    probability: number;
    salary_range?: { min: number; max: number };
  };
  profileData?: Record<string, any>;
}

const CONTEXT_RESPONSES: Record<string, { tone: string; message: string; insights: AIInsight[] }> = {
  skill_click: {
    tone: "curious",
    message: "I see you're exploring your {skill} skills! That's a crucial area for your career path.",
    insights: [
      {
        title: "Skill Enhancement Paths",
        description: "Take advanced courses to boost your proficiency in this area.",
        actionLabel: "View Courses",
      },
      {
        title: "Career Alignment",
        description: "This skill is in high demand across multiple career paths.",
        actionLabel: "See Related Careers",
      },
      {
        title: "Learning Timeline",
        description: "Estimated 6-8 weeks to reach industry standard proficiency.",
        actionLabel: "Build Learning Plan",
      },
    ],
  },
  career_click: {
    tone: "excited",
    message: "🔥 {career} is an AMAZING fit for you! Your profile shows strong alignment with this role.",
    insights: [
      {
        title: "Your Match Strength",
        description: "96% compatibility - Among the highest matches in your profile!",
        actionLabel: "Compare Alternatives",
      },
      {
        title: "Preparation Steps",
        description: "Complete 3 advanced courses and 2 certifications to stand out.",
        actionLabel: "Create Action Plan",
      },
      {
        title: "Market Insights",
        description: "This role is growing 22% YoY with avg salary of $95K+.",
        actionLabel: "View Market Data",
      },
    ],
  },
  form_input: {
    tone: "encouraging",
    message: "Thanks for updating your profile! Let me recalculate your career matches...",
    insights: [
      {
        title: "Profile Strength",
        description: "Your profile is now 85% complete with strong signals.",
        actionLabel: "View Summary",
      },
      {
        title: "New Opportunities",
        description: "2 new high-match careers appeared based on your updates!",
        actionLabel: "Explore New Paths",
      },
      {
        title: "Next Steps",
        description: "Fill in optional fields to unlock personalized recommendations.",
        actionLabel: "Complete Profile",
      },
    ],
  },
  low_match: {
    tone: "encouraging",
    message: "Don't worry! Even though this isn't your strongest match, you're making progress. Let me show you how to improve.",
    insights: [
      {
        title: "Skill Gaps",
        description: "You need +15-20 points in Technical skills. The gap is totally closeable!",
        actionLabel: "Build Skills",
      },
      {
        title: "Alternative Paths",
        description: "Consider these related roles that better match your current profile.",
        actionLabel: "Explore Alternatives",
      },
      {
        title: "Development Plan",
        description: "With focused effort, you could reach 80%+ compatibility in 6 months.",
        actionLabel: "Create Timeline",
      },
    ],
  },
};

export function AIPanel({ selectedSkill, selectedCareer, profileData }: AIPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [context, setContext] = useState<string | null>(null);
  const [message, setMessage] = useState<string>("");
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [expandedInsightId, setExpandedInsightId] = useState<number | null>(null);
  const [inactivityTip, setInactivityTip] = useState<string | null>(null);
  const [tone, setTone] = useState<"encouraging" | "excited" | "curious">("curious");
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; type: 'info' | 'success' | 'warning' | 'error' }>>([]);

  const { celebrate } = useCelebration();
  const { showSuccess, showInfo } = useNotification();

  // Handle global interactions
  useInteractionListener(
    useCallback(
      (interaction) => {
        setIsOpen(true);
        setIsLoading(true);

        // Determine context
        if (interaction.element.type === "skill") {
          if (selectedSkill) {
            const responses = CONTEXT_RESPONSES.skill_click;
            setMessage(
              responses.message.replace("{skill}", selectedSkill.label)
            );
            setInsights(responses.insights);
            setTone(responses.tone as any);
            setContext("skill");
          }
        } else if (interaction.element.type === "career") {
          if (selectedCareer) {
            const probability = selectedCareer.probability;
            const responses = probability > 0.7 ? CONTEXT_RESPONSES.career_click : CONTEXT_RESPONSES.low_match;
            setMessage(
              responses.message.replace(
                "{career}",
                selectedCareer.title
              )
            );
            setInsights(responses.insights);
            setTone(responses.tone as any);
            setContext("career");
          }
        } else if (interaction.element.type === "form-field") {
          const responses = CONTEXT_RESPONSES.form_input;
          setMessage(responses.message);
          setInsights(responses.insights);
          setTone(responses.tone as any);
          setContext("form");
        }

        // Simulate AI thinking
        setTimeout(() => {
          setIsLoading(false);
        }, 1500);

        celebrate(tone);
      },
      [selectedSkill, selectedCareer, tone, celebrate]
    )
  );

  // Inactivity tip
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setInactivityTip("Tip: Try clicking on any skill or career to get AI insights!");
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleActionClick = (actionLabel: string) => {
    showSuccess(`Navigating to: ${actionLabel}`);
    celebrate("excited");
  };

  const removeToast = (id: string) => {
    setToasts(toasts.filter(t => t.id !== id));
  };

  return (
    <>
      {/* AI Panel Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg z-40 flex items-center justify-center text-xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 20px rgba(6, 182, 212, 0.5)",
            "0 0 40px rgba(6, 182, 212, 0.8)",
            "0 0 20px rgba(6, 182, 212, 0.5)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🤖
      </motion.button>

      {/* Main AI Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/30 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed bottom-24 right-6 w-96 max-h-[600px] rounded-2xl bg-slate-950 border border-cyan-500/30 shadow-2xl z-40 overflow-hidden flex flex-col"
              {...panelAnimation}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-b border-cyan-500/30 p-4 flex justify-between items-center">
                <div>
                  <h2 className="font-display text-cyan-300 text-lg">AI Career Guide</h2>
                  <p className="text-xs text-slate-400">Your personal AI advisor</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-500 hover:text-slate-300 text-xl"
                >
                  ✕
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Loading State */}
                {isLoading && (
                  <div className="space-y-3">
                    <Skeleton height="20px" />
                    <Skeleton height="16px" width="70%" />
                    <Skeleton height="40px" />
                  </div>
                )}

                {/* Main Message */}
                {!isLoading && message && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg bg-slate-900/50 border border-slate-800"
                  >
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {message.split("").map((char, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.01 }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </p>
                  </motion.div>
                )}

                {/* Insights */}
                {!isLoading && insights.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400 uppercase">Key Insights</p>
                    {insights.map((insight, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="rounded-lg bg-slate-900/50 border border-slate-800 overflow-hidden"
                      >
                        <button
                          onClick={() =>
                            setExpandedInsightId(expandedInsightId === idx ? null : idx)
                          }
                          className="w-full p-3 text-left hover:bg-slate-800/50 transition-colors flex justify-between items-center"
                        >
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-cyan-300">
                              {insight.title}
                            </h4>
                          </div>
                          <motion.span
                            animate={{ rotate: expandedInsightId === idx ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            ⌄
                          </motion.span>
                        </button>

                        <AnimatePresence>
                          {expandedInsightId === idx && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="px-3 py-2 bg-slate-800/30 border-t border-slate-800 text-xs text-slate-400"
                            >
                              {insight.description}
                              {insight.actionLabel && (
                                <motion.button
                                  onClick={() => handleActionClick(insight.actionLabel!)}
                                  className="mt-2 block w-full py-2 px-3 rounded bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-colors text-[0.75rem] font-medium"
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                >
                                  {insight.actionLabel}
                                </motion.button>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-slate-800 p-3 bg-slate-900/50 text-xs text-slate-400 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span>AI is analyzing your career profile...</span>
                </div>
                <p className="text-slate-500">💡 Tip: Click on any element to get personalized insights</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Inactivity Tip */}
      <AnimatePresence>
        {inactivityTip && !isOpen && (
          <motion.div
            className="fixed bottom-24 left-6 bg-cyan-500/10 border border-cyan-500/30 rounded-lg px-4 py-3 text-xs text-cyan-200 max-w-xs"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onAnimationComplete={() => {
              setTimeout(() => {
                setInactivityTip(null);
              }, 4000);
            }}
          >
            {inactivityTip}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        <AnimatePresence>
          {toasts.map((toast) => (
            <Toast
              key={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
