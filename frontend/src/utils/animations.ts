import { motion } from 'framer-motion';

/**
 * Animation Utilities and Presets for EduPath X
 */

export const animationPresets = {
  // Entrance animations
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3, ease: 'easeOut' },
  },

  fadeInScale: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
    transition: { duration: 0.3, ease: 'easeOut' },
  },

  slideInLeft: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
    transition: { duration: 0.3, ease: 'easeOut' },
  },

  slideInRight: {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 40 },
    transition: { duration: 0.3, ease: 'easeOut' },
  },

  // Card flip
  cardFlip: {
    initial: { rotateY: 0 },
    animate: { rotateY: 180 },
    transition: { duration: 0.6, ease: 'easeInOut' },
  },

  // Scale pop
  scalePop: {
    initial: { scale: 0.95 },
    animate: { scale: 1 },
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
      duration: 0.2,
    },
  },

  // Pulse
  pulse: {
    animate: { scale: [1, 1.1, 1] },
    transition: { duration: 2, repeat: Infinity },
  },

  // Glow effect
  glow: {
    animate: {
      boxShadow: [
        '0 0 10px rgba(34, 211, 238, 0.3)',
        '0 0 20px rgba(34, 211, 238, 0.6)',
        '0 0 10px rgba(34, 211, 238, 0.3)',
      ],
    },
    transition: { duration: 2, repeat: Infinity },
  },

  // Bounce
  bounce: {
    animate: { y: [0, -10, 0] },
    transition: { duration: 0.6, repeat: Infinity },
  },

  // Shake
  shake: {
    animate: { x: [-10, 10, -10, 10, 0] },
    transition: { duration: 0.4 },
  },

  // Spin
  spin: {
    animate: { rotate: 360 },
    transition: { duration: 1, repeat: Infinity, ease: 'linear' },
  },
};

/**
 * Toggle animation for visibility
 */
export function getToggleAnimation(isVisible: boolean) {
  return isVisible
    ? {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.8 },
        transition: { duration: 0.2 },
      }
    : {};
}

/**
 * Staggered container for children animations
 */
export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/**
 * Staggered item for use with staggerContainer
 */
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

/**
 * Three.js animation easings
 */
export const threejsEasings = {
  easeInQuad: (t: number) => t * t,
  easeOutQuad: (t: number) => t * (2 - t),
  easeInOutQuad: (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  easeInCubic: (t: number) => t * t * t,
  easeOutCubic: (t: number) => (--t) * t * t + 1,
  easeInOutCubic: (t: number) =>
    t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * (t - 2)) * (2 * (t - 2)) + 1,
};

/**
 * Animated counter component data
 */
export function useAnimatedCounter(
  targetValue: number,
  duration: number = 2,
  decimals: number = 0
) {
  return {
    initial: 0,
    animate: targetValue,
    transition: {
      duration,
      ease: 'easeOut',
    },
    decimals,
  };
}

/**
 * Get hover animation for interactive elements
 */
export const getHoverAnimation = (scale: number = 1.05) => ({
  whileHover: { scale },
  whileTap: { scale: 0.98 },
  transition: { type: 'spring', stiffness: 300, damping: 30 },
});

/**
 * Get gradient animation for background shifts
 */
export function getGradientAnimation(colors: string[]) {
  const backgroundImage = colors.map((c) => `linear-gradient(135deg, ${c})`);
  return {
    animate: {
      backgroundImage,
    },
    transition: {
      duration: 3,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatType: 'reverse' as const,
    },
  };
}

/**
 * Generate confetti particles
 */
export function generateConfetti(count: number = 50) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.3,
    duration: 2.5 + Math.random() * 1.5,
    angle: Math.random() * 360,
  }));
}

/**
 * Get tooltip animation
 */
export const tooltipAnimation = {
  initial: { opacity: 0, y: 10, pointerEvents: 'none' as const },
  animate: { opacity: 1, y: 0, pointerEvents: 'auto' as const },
  exit: { opacity: 0, y: 10, pointerEvents: 'none' as const },
  transition: { duration: 0.2 },
};

/**
 * Get slide-in panel animation
 */
export const panelAnimation = {
  initial: { opacity: 0, x: 400 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 400 },
  transition: { type: 'spring', stiffness: 300, damping: 30 },
};

/**
 * Get modal/overlay animation
 */
export const modalAnimation = {
  backdrop: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  content: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
};

/**
 * Get liquid fill animation for progress bars
 */
export const liquidFillAnimation = {
  initial: { y: '100%' },
  animate: { y: '0%' },
  transition: {
    duration: 1.5,
    ease: [0.43, 0.13, 0.23, 0.96],
  },
};

/**
 * Get typing animation for text
 */
export function getTypingAnimation(text: string, charDelay: number = 0.05) {
  return {
    animate: {
      backgroundPosition: ['0% 0%', '100% 100%'],
    },
    transition: {
      duration: text.length * charDelay,
      ease: 'easeInOut',
    },
  };
}

/**
 * Get number counter animation
 */
export const counterAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5 },
};

/**
 * Get sparkle animation for celebration
 */
export const sparkleAnimation = {
  initial: { opacity: 1, scale: 1 },
  animate: [
    { opacity: 1, scale: 1 },
    { opacity: 0.8, scale: 1.2 },
    { opacity: 0, scale: 0.5 },
  ],
  transition: {
    duration: 1,
    times: [0, 0.5, 1],
    ease: 'easeOut',
  },
};

/**
 * Get loading skeleton animation
 */
export const skeletonAnimation = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: 'linear',
  },
};

/**
 * Get ripple effect animation
 */
export function getRippleAnimation(delay: number = 0) {
  return {
    animate: {
      scale: [0, 1],
      opacity: [1, 0],
    },
    transition: {
      duration: 0.6,
      delay,
      ease: 'easeOut',
    },
  };
}

/**
 * Compose multiple animations together
 */
export function composeAnimations(...animations: any[]) {
  const composed: any = {
    initial: {},
    animate: {},
    exit: {},
    transition: {},
  };

  animations.forEach((anim) => {
    if (anim.initial) composed.initial = { ...composed.initial, ...anim.initial };
    if (anim.animate) composed.animate = { ...composed.animate, ...anim.animate };
    if (anim.exit) composed.exit = { ...composed.exit, ...anim.exit };
    if (anim.transition) composed.transition = { ...composed.transition, ...anim.transition };
  });

  return composed;
}
