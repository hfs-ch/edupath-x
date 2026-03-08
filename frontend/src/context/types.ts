/**
 * Global Interaction Context Types
 * Defines all types for cross-component interaction and state management
 */

export type ElementType = 'skill' | 'career' | 'branch' | 'course' | 'timeline' | 'ai-suggestion' | 'form-field' | 'avatar' | 'path';
export type InteractionType = 'click' | 'hover' | 'drag' | 'double-click' | 'long-press';
export type DragState = 'idle' | 'dragging' | 'dropped';

export interface Element {
  id: string;
  type: ElementType;
  data?: Record<string, any>;
  position?: { x: number; y: number };
}

export interface HighlightedElement extends Element {
  intensity: number; // 0-1
  color?: string;
  animationKey?: string;
}

export interface DragItem {
  source: Element;
  target?: Element;
  offset: { x: number; y: number };
  ghostImage?: string;
  dropZone?: Element;
}

export interface InteractionState {
  selectedElement: Element | null;
  highlightedElements: HighlightedElement[];
  hoveredElement: Element | null;
  dragState: DragItem | null;
  undoStack: InteractionAction[];
  redoStack: InteractionAction[];
  lastInteractionTime: number;
  activeComponent: string | null;
}

export interface InteractionAction {
  id: string;
  type: InteractionType;
  element: Element;
  timestamp: number;
  previousState?: any;
  newState?: any;
  metadata?: Record<string, any>;
}

export interface InteractionContextType extends InteractionState {
  broadcastInteraction: (element: Element, type: InteractionType, metadata?: Record<string, any>) => void;
  selectElement: (element: Element) => void;
  deselectElement: () => void;
  highlightElements: (elements: HighlightedElement[], options?: { fade?: boolean; exclude?: string[] }) => void;
  clearHighlights: () => void;
  setHoveredElement: (element: Element | null) => void;
  startDrag: (source: Element, offset: { x: number; y: number }) => void;
  updateDrag: (offset: { x: number; y: number }, target?: Element) => void;
  endDrag: (dropped: boolean) => void;
  undo: () => void;
  redo: () => void;
  registerComponent: (id: string, component: React.Component) => void;
  triggerCellibration: (tone: 'encouraging' | 'excited' | 'curious') => void;
  showNotification: (message: string, type: 'info' | 'success' | 'warning' | 'error') => void;
}

export interface AnimationConfig {
  duration: number;
  delay?: number;
  easing?: string;
  repeat?: number;
  yoyo?: boolean;
}

export interface AnimationTrigger {
  type: 'click' | 'hover' | 'scroll' | 'load' | 'completion';
  target: string;
  animation: string;
  config?: AnimationConfig;
}

export interface CelebrationSettings {
  type: 'confetti' | 'fireworks' | 'trophy' | 'sparkles' | 'shake';
  intensity?: number;
  duration?: number;
  position?: { x: number; y: number };
}

export interface ToastSettings {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
  action?: { label: string; callback: () => void };
}
