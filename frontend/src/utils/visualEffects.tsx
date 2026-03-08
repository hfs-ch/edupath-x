import { motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';

/**
 * Visual Effects Utilities
 */

export function createGlowEffect(color: string = '#22d3ee', intensity: number = 1) {
  return {
    boxShadow: `0 0 ${20 * intensity}px ${color}`,
    filter: `drop-shadow(0 0 ${10 * intensity}px ${color})`,
  };
}

export function createPulseEffect(color: string = '#22d3ee') {
  return `0 0 0 3px ${color}33, 0 0 0 6px ${color}22`;
}

/**
 * Confetti Component
 */
export function Confetti({ count = 50, duration = 3 }: { count?: number; duration?: number }) {
  const [particles] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.2,
      duration: duration + Math.random() * 1,
      angle: Math.random() * 360,
      size: 8 + Math.random() * 8,
    }))
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-cyan-400 to-blue-500"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: '-20px',
          }}
          animate={{
            y: window.innerHeight + 20,
            x: Math.cos((particle.angle * Math.PI) / 180) * 100,
            rotate: 360,
            opacity: [1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Sparkles Effect Component
 */
export function Sparkles({ count = 20, duration = 1.5 }: { count?: number; duration?: number }) {
  const [sparkles] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.5,
      size: 2 + Math.random() * 4,
    }))
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute bg-yellow-300 rounded-full"
          style={{
            width: sparkle.size,
            height: sparkle.size,
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration,
            delay: sparkle.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Pulse Ring Effect Component (for clicked nodes)
 */
export function PulseRing({
  color = '#22d3ee',
  size = 60,
  intensity = 2,
}: {
  color?: string;
  size?: number;
  intensity?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        border: `2px solid ${color}`,
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
      }}
      animate={{
        scale: [1, 1 + intensity],
        opacity: [1, 0],
      }}
      transition={{
        duration: 0.6,
        ease: 'easeOut',
      }}
    />
  );
}

/**
 * Loading Skeleton Component
 */
export function Skeleton({
  width = '100%',
  height = '20px',
  className = '',
}: {
  width?: string | number;
  height?: string | number;
  className?: string;
}) {
  return (
    <motion.div
      className={`bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 ${className}`}
      style={{
        width,
        height,
        backgroundSize: '200% 100%',
      }}
      animate={{
        backgroundPosition: ['200% 0', '-200% 0'],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

/**
 * Ripple Effect Component (for button clicks)
 */
export function Ripple({
  x,
  y,
  size = 100,
}: {
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full bg-white pointer-events-none"
      style={{
        width: size,
        height: size,
        left: x - size / 2,
        top: y - size / 2,
      }}
      animate={{
        scale: 1,
        opacity: [0.6, 0],
      }}
      transition={{
        duration: 0.6,
        ease: 'easeOut',
      }}
      onAnimationComplete={(definition) => {
        // Remove component after animation completes
        const target = definition as any;
        if (target.element) {
          target.element.remove();
        }
      }}
    />
  );
}

/**
 * Tooltip Component with animation
 */
export function InteractiveTooltip({
  content,
  children,
  position = 'top',
}: {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}) {
  const [isVisible, setIsVisible] = useState(false);

  const positionStyles: Record<string, string> = {
    top: 'bottom-full mb-2',
    bottom: 'top-full mt-2',
    left: 'right-full mr-2',
    right: 'left-full ml-2',
  };

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </div>
      {isVisible && (
        <motion.div
          className={`absolute ${positionStyles[position]} whitespace-nowrap bg-slate-900 text-slate-50 text-xs px-3 py-2 rounded-lg border border-slate-700 z-50`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
        >
          {content}
          <div className={`absolute bg-slate-900 border-t border-slate-700 ${
            position === 'top' ? 'top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45' : ''
          }`} />
        </motion.div>
      )}
    </div>
  );
}

/**
 * Animated Progress Bar
 */
export function AnimatedProgressBar({
  value,
  max = 100,
  color = 'bg-cyan-500',
  showLabel = true,
}: {
  value: number;
  max?: number;
  color?: string;
  showLabel?: boolean;
}) {
  const percentage = (value / max) * 100;

  return (
    <div className="w-full">
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${color} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      {showLabel && (
        <div className="text-xs text-slate-400 mt-1">
          <motion.span>
            {Math.round(percentage)}%
          </motion.span>
        </div>
      )}
    </div>
}

/**
 * Animated Number Component
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  duration = 2,
  prefix = '',
  suffix = '',
}: {
  value: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <motion.span>
      {({ value: val }) => (
        <>
          {prefix}
          {(val as number).toFixed(decimals)}
          {suffix}
        </>
      )}
    </motion.span>
  );
}

/**
 * Glow Effect HOC wrapper
 */
export function WithGlowEffect({
  children,
  color = '#22d3ee',
  intensity = 0.5,
}: {
  children: React.ReactNode;
  color?: string;
  intensity?: number;
}) {
  return (
    <motion.div
      animate={{
        boxShadow: [
          `0 0 ${20 * intensity}px ${color}33`,
          `0 0 ${40 * intensity}px ${color}66`,
          `0 0 ${20 * intensity}px ${color}33`,
        ],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3D Flip Card Component
 */
export function FlipCard({
  front,
  back,
  onClick,
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  onClick?: () => void;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      style={{ perspective: 1000 }}
      onClick={() => {
        setIsFlipped(!isFlipped);
        onClick?.();
      }}
      className="cursor-pointer"
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        <div style={{ backfaceVisibility: 'hidden' }}>
          {front}
        </div>
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {back}
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Floating Label Animation
 */
export function FloatingLabel({
  children,
  label,
  isFocused,
}: {
  children: React.ReactNode;
  label: string;
  isFocused: boolean;
}) {
  return (
    <div className="relative">
      <motion.label
        animate={{
          y: isFocused ? -24 : 0,
          fontSize: isFocused ? '12px' : '16px',
          color: isFocused ? '#06b6d4' : '#94a3b8',
        }}
        transition={{ duration: 0.2 }}
        className="absolute left-3 text-slate-400 pointer-events-none"
      >
        {label}
      </motion.label>
      {children}
    </div>
  );
}

/**
 * Celebration Toast Notification
 */
export function Toast({
  message,
  type = 'info',
  onClose,
}: {
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  onClose: () => void;
}) {
  const bgColor = {
    info: 'bg-blue-500/10 border-blue-500/30 text-blue-200',
    success: 'bg-green-500/10 border-green-500/30 text-green-200',
    warning: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-200',
    error: 'bg-red-500/10 border-red-500/30 text-red-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`fixed top-4 right-4 border rounded-lg px-4 py-3 ${bgColor[type]} z-50`}
      onAnimationComplete={() => {
        setTimeout(onClose, 3000);
      }}
    >
      {message}
    </motion.div>
  );
}
