import { useState, FormEvent, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { BranchName, EduPathRequest, GradesInput } from "../api/types";
import {
  useClickInteraction,
  useHoverInteraction,
  useCelebration,
} from "../hooks/useInteraction";
import { animationPresets, getHoverAnimation, liquidFillAnimation } from "../utils/animations";
import { AnimatedProgressBar, FloatingLabel } from "../utils/visualEffects";

interface StudentProfileFormEnhancedProps {
  onAnalyze: (payload: EduPathRequest) => void;
  loading: boolean;
  onFieldChange?: (field: string, value: any) => void;
}

const defaultGrades: GradesInput = {
  gender: "Male",
  age: 21,
  note_20: 15,
  moy_langues1: 13,
  moy_compnum: 13,
  moy_poo: 12,
  moy_si_bd1: 13,
  moy_progsys1: 12,
  moy_reseaux1: 13,
  moy_outilsdev1: 13,
  java: 12,
  python: 14,
  moy_langues2: 13,
  moy_compcult: 13,
  moy_mathsappliq: 13,
  moy_outilsdev2: 13,
  moy_si_bd2: 13,
  moy_approchesci: 13,
  moy_reseaux2: 13,
};

interface FormFieldState {
  isFocused: boolean;
  hasError: boolean;
  isDirty: boolean;
}

export function StudentProfileFormEnhanced({
  onAnalyze,
  loading,
  onFieldChange,
}: StudentProfileFormEnhancedProps) {
  const [grades, setGrades] = useState<GradesInput>(defaultGrades);
  const [engagementLevel, setEngagementLevel] = useState(4);
  const [interests, setInterests] = useState("AI, Cyber Security");
  const [skills, setSkills] = useState("Python, Linux, React");
  const [preferredBranch, setPreferredBranch] = useState<BranchName | "">("AI");
  const [environment, setEnvironment] = useState("Remote‑friendly, modern tech company");
  const [currentStep, setCurrentStep] = useState(0);
  const [fieldStates, setFieldStates] = useState<Record<string, FormFieldState>>({});

  const formRef = useRef<HTMLFormElement>(null);
  const { celebrate } = useCelebration();

  // Calculate GPA
  const calculateGPA = useCallback(() => {
    const gradeValues = Object.values(grades).filter((v) => typeof v === "number") as number[];
    return gradeValues.reduce((a, b) => a + b, 0) / gradeValues.length;
  }, [grades]);

  // Calculate completion percentage
  const calculateCompletionPercentage = useCallback(() => {
    const totalFields = Object.keys(grades).length + 4; // grades + engagement, interests, skills, branch
    const filledFields = Object.values(grades).filter((v) => v).length + 4;
    return (filledFields / totalFields) * 100;
  }, [grades]);

  const updateGrade = (field: keyof GradesInput, value: number | string) => {
    setGrades((prev) => ({
      ...prev,
      [field]:
        field === "gender"
          ? (value as any)
          : typeof value === "string"
          ? Number.parseFloat(value || "0")
          : value,
    }));

    // Mark field as dirty
    setFieldStates((prev) => ({
      ...prev,
      [field]: { ...prev[field], isDirty: true },
    }));

    // Broadcast change
    onFieldChange?.(field, value);
  };

  const handleFieldFocus = (field: string) => {
    setFieldStates((prev) => ({
      ...prev,
      [field]: { ...prev[field], isFocused: true },
    }));
  };

  const handleFieldBlur = (field: string) => {
    setFieldStates((prev) => ({
      ...prev,
      [field]: { ...prev[field], isFocused: false },
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const payload: EduPathRequest = {
      student_id: null,
      grades,
      engagement: {
        engagement_level: engagementLevel,
        interests: interests
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        skills: skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        preferred_branch: preferredBranch || null,
        environment: environment || null,
      },
    };

    // Celebration
    if (calculateCompletionPercentage() > 80) {
      celebrate("excited");
    }

    onAnalyze(payload);
  };

  const completion = calculateCompletionPercentage();
  const gpa = calculateGPA();

  return (
    <motion.form
      ref={formRef}
      onSubmit={handleSubmit}
      className="glass-panel flex h-full flex-col gap-4 p-5 lg:p-6"
      {...animationPresets.fadeInUp}
    >
      {/* Header with Progress */}
      <div className="panel-header mb-2">
        <div>
          <p className="panel-title">Student Digital Twin</p>
          <h2 className="font-display text-xl text-slate-50">
            Input your academic fingerprint
          </h2>
        </div>
        <motion.span
          className="badge-pill bg-cyan-500/20 text-cyan-300 border border-cyan-500/50"
          {...getHoverAnimation(1.05)}
        >
          Step {currentStep + 1} · Profile
        </motion.span>
      </div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <AnimatedProgressBar value={completion} max={100} color="bg-cyan-500" showLabel={true} />
      </motion.div>

      {/* GPA Display */}
      <motion.div
        className="p-3 rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">Current GPA</span>
          <motion.span
            className="text-lg font-display text-cyan-300"
            key={gpa}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {gpa.toFixed(2)}/20
          </motion.span>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          {gpa >= 16 ? "🎯 Excellent! You're in the top tier." : gpa >= 13 ? "✅ Good! You're meeting requirements." : "📈 Room to grow! Focus on key areas."}
        </p>
      </motion.div>

      {/* Form Sections */}
      <div className="flex flex-col gap-4 overflow-y-auto flex-1">
        {/* Basic Info Section */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-sm font-medium text-slate-300">Basic Information</h3>
          <div className="grid grid-cols-2 gap-3">
            {/* Gender */}
            <motion.div
              onFocus={() => handleFieldFocus("gender")}
              onBlur={() => handleFieldBlur("gender")}
              {...getHoverAnimation()}
            >
              <label className="mb-1 block text-xs text-slate-400 font-medium">Gender</label>
              <select
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                value={grades.gender}
                onChange={(e) => updateGrade("gender", e.target.value)}
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </motion.div>

            {/* Age */}
            <motion.div
              onFocus={() => handleFieldFocus("age")}
              onBlur={() => handleFieldBlur("age")}
              {...getHoverAnimation()}
            >
              <label className="mb-1 block text-xs text-slate-400 font-medium">Age</label>
              <input
                type="number"
                min={16}
                max={60}
                value={grades.age}
                onChange={(e) => updateGrade("age", e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </motion.div>

            {/* Global Grade */}
            <motion.div
              className="col-span-2"
              onFocus={() => handleFieldFocus("note_20")}
              onBlur={() => handleFieldBlur("note_20")}
              {...getHoverAnimation()}
            >
              <label className="mb-1 block text-xs text-slate-400 font-medium">Global Grade (/20)</label>
              <div className="flex gap-2 items-end">
                <input
                  type="number"
                  min={0}
                  max={20}
                  step={0.1}
                  value={grades.note_20}
                  onChange={(e) => updateGrade("note_20", e.target.value)}
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
                <motion.span
                  className="text-xs font-medium text-cyan-400 min-w-fit"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" }}
                >
                  {((grades.note_20 / 20) * 100).toFixed(0)}%
                </motion.span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Engagement Section */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-sm font-medium text-slate-300">Engagement Level</h3>
          <div className="space-y-2">
            <input
              type="range"
              min="1"
              max="5"
              value={engagementLevel}
              onChange={(e) => setEngagementLevel(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${(engagementLevel / 5) * 100}%, #1e293b ${(engagementLevel / 5) * 100}%, #1e293b 100%)`,
              }}
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>Low</span>
              <motion.span
                className="text-cyan-300 font-medium"
                key={engagementLevel}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
              >
                {"⭐".repeat(engagementLevel)}
              </motion.span>
              <span>High</span>
            </div>
          </div>
        </motion.div>

        {/* Interests & Skills */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-sm font-medium text-slate-300">Your Profile</h3>
          
          <div>
            <label className="mb-1 block text-xs text-slate-400 font-medium">Interests (comma-separated)</label>
            <input
              type="text"
              value={interests}
              onChange={(e) => {
                setInterests(e.target.value);
                onFieldChange?.("interests", e.target.value);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              placeholder="e.g., AI, Web Development, Cybersecurity"
            />
            <p className="mt-1 text-xs text-slate-500">📌 Add up to 5 interests</p>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400 font-medium">Technical Skills</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => {
                setSkills(e.target.value);
                onFieldChange?.("skills", e.target.value);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              placeholder="e.g., Python, React, Docker"
            />
            <p className="mt-1 text-xs text-slate-500">💻 List your strongest skills</p>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400 font-medium">Preferred Branch</label>
            <select
              value={preferredBranch}
              onChange={(e) => setPreferredBranch(e.target.value as BranchName)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            >
              <option value="">Choose a branch...</option>
              <option value="AI">🤖 AI & Machine Learning</option>
              <option value="Cyber Security">🔒 Cyber Security</option>
              <option value="Development">💻 Web Development</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-400 font-medium">Work Environment</label>
            <input
              type="text"
              value={environment}
              onChange={(e) => {
                setEnvironment(e.target.value);
                onFieldChange?.("environment", e.target.value);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              placeholder="e.g., Remote-friendly, Startup, Big Tech..."
            />
          </div>
        </motion.div>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={loading}
        className="relative mt-4 w-full py-3 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
        whileHover={{ scale: loading ? 1 : 1.02 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
      >
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center gap-2"
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-white"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
              <span>Analyzing your profile...</span>
            </motion.div>
          ) : (
            <motion.span
              key="submit"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              Analyze My Career Path
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Completion Tips */}
      {completion < 100 && (
        <motion.div
          className="text-xs text-slate-400 bg-slate-900/50 border border-slate-800 rounded-lg p-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          💡 <strong>Tip:</strong> Fill in {Math.ceil(((100 - completion) / 100) * 15)} more fields to unlock advanced recommendations!
        </motion.div>
      )}
    </motion.form>
  );
}
