/**
 * EduPath X - Complete Integration Example
 * 
 * This file demonstrates how to integrate all interactive components
 * and features into your main application.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';

// Import context and provider
import { InteractionProvider } from '../context/InteractionContext';

// Import enhanced components
import { CareerDNARadarEnhanced } from '../components/CareerDNARadarEnhanced';
import { CareerExplorer3DEnhanced } from '../components/three/CareerExplorer3DEnhanced';
import { StudentProfileFormEnhanced } from '../components/StudentProfileFormEnhanced';
import { AIPanelEnhanced } from '../components/AIPanelEnhanced';

// Import hooks
import {
  useInteraction,
  useKeyboardShortcuts,
  useNotification,
} from '../hooks';

// Import utilities
import { animationPresets } from '../utils/animations';

/**
 * Main application content wrapper
 * Must be inside InteractionProvider
 */
function DashboardContent() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  // Enable keyboard shortcuts (Ctrl+Z/Y for undo/redo)
  useKeyboardShortcuts();

  // Show notifications
  const { showSuccess, showInfo } = useNotification();

  // Handle profile form submission
  const handleAnalyze = async (payload) => {
    showInfo('Analyzing your career path...');
    try {
      // Call your backend API
      const result = await analyzeStudent(payload);
      setAnalysis(result);
      showSuccess('Analysis complete!');
    } catch (error) {
      console.error(error);
    }
  };

  // Handle skill selection across dashboard
  const handleSkillSelect = (skill) => {
    setSelectedSkill(skill);
    showInfo(`Exploring ${skill.label} path...`);
  };

  // Handle career selection
  const handleCareerSelect = (career) => {
    setSelectedCareer(career);
  };

  // Handle form field changes
  const handleFieldChange = (field, value) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <motion.div
      className="flex flex-col gap-4 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div
        className="mb-6"
        {...animationPresets.fadeInUp}
      >
        <h1 className="font-display text-4xl text-slate-50">
          EduPath X - Career Intelligence Platform
        </h1>
        <p className="text-slate-400 mt-2">
          Interactive exploration of your career potential
        </p>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column - Profile Form */}
        <motion.div
          className="lg:col-span-1"
          {...animationPresets.slideInLeft}
        >
          <StudentProfileFormEnhanced
            onAnalyze={handleAnalyze}
            loading={false}
            onFieldChange={handleFieldChange}
          />
        </motion.div>

        {/* Middle Column - Main Content */}
        <motion.div
          className="lg:col-span-2 space-y-4"
          {...animationPresets.slideInRight}
        >
          {/* Career DNA Radar */}
          <div className="h-96">
            <CareerDNARadarEnhanced
              dimensions={analysis?.career_dna || []}
              onSkillSelect={handleSkillSelect}
              onSkillsAdjusted={(scores) => {
                console.log('Skills adjusted:', scores);
              }}
            />
          </div>

          {/* 3D Career Map */}
          <div className="h-96">
            <CareerExplorer3DEnhanced
              digitalTwins={analysis?.digital_twins || []}
              primaryBranch={analysis?.primary_branch || null}
              onSelectPath={handleCareerSelect}
              highlightedSkills={selectedSkill ? [selectedSkill.id] : []}
            />
          </div>
        </motion.div>
      </div>

      {/* AI Panel - Floating globally */}
      <AIPanelEnhanced
        selectedSkill={selectedSkill}
        selectedCareer={selectedCareer}
        profileData={profileData}
      />

      {/* Stats Footer */}
      <motion.div
        className="mt-8 grid grid-cols-3 gap-4"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        initial="hidden"
        animate="show"
      >
        {[
          { label: 'Skills Analyzed', value: '12' },
          { label: 'Matching Careers', value: '24' },
          { label: 'Success Probability', value: '87%' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            className="glass-panel p-4 text-center"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-2xl font-display text-cyan-300">{stat.value}</p>
            <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/**
 * Root App Component
 * Wraps everything with InteractionProvider
 */
export function InteractiveEduPathApp() {
  return (
    <InteractionProvider>
      <DashboardContent />
    </InteractionProvider>
  );
}

/**
 * Example: Custom component using interaction features
 */
export function ExampleCustomComponent() {
  const interaction = useInteraction();
  const { celebrate } = useNotification();

  const handleElementClick = () => {
    // Trigger celebration
    celebrate('excited');

    // Create interaction
    interaction.selectElement({
      id: 'custom-element-1',
      type: 'skill',
      data: { skillLevel: 'advanced' },
    });

    // Highlight related elements
    interaction.highlightElements([
      { id: 'skill-1', type: 'skill', intensity: 1 },
      { id: 'skill-2', type: 'skill', intensity: 0.7 },
    ]);
  };

  return (
    <motion.div
      onClick={handleElementClick}
      className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30 cursor-pointer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      Click to trigger interactions
    </motion.div>
  );
}

/**
 * Example: Component using animation presets
 */
export function ExampleAnimatedComponent() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="space-y-4">
      <motion.button
        onClick={() => setIsVisible(!isVisible)}
        className="px-4 py-2 bg-cyan-500 rounded-lg text-white"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        Toggle Animation
      </motion.button>

      {isVisible && (
        <motion.div
          className="p-4 bg-slate-900/50 rounded-lg"
          {...animationPresets.slideInLeft}
        >
          This content animates in smoothly!
        </motion.div>
      )}
    </div>
  );
}

// Export for use in main App.tsx
export default InteractiveEduPathApp;
