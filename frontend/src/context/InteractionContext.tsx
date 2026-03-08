import React, { createContext, useState, useCallback, useRef, ReactNode } from 'react';
import type {
  Element,
  HighlightedElement,
  DragItem,
  InteractionState,
  InteractionAction,
  InteractionContextType,
} from './types';

const initialState: InteractionState = {
  selectedElement: null,
  highlightedElements: [],
  hoveredElement: null,
  dragState: null,
  undoStack: [],
  redoStack: [],
  lastInteractionTime: 0,
  activeComponent: null,
};

export const InteractionContext = createContext<InteractionContextType | undefined>(undefined);

interface InteractionProviderProps {
  children: ReactNode;
}

export function InteractionProvider({ children }: InteractionProviderProps) {
  const [state, setState] = useState<InteractionState>(initialState);
  const componentsRef = useRef<Map<string, React.Component>>(new Map());
  const listeners = useRef<Set<(state: InteractionState) => void>>(new Set());

  const broadcastToListeners = useCallback((newState: InteractionState) => {
    listeners.current.forEach((listener) => listener(newState));
  }, []);

  const addToUndoStack = useCallback((action: InteractionAction) => {
    setState((prev) => ({
      ...prev,
      undoStack: [...prev.undoStack.slice(-30), action], // Keep last 30 actions
      redoStack: [], // Clear redo stack on new action
    }));
  }, []);

  const broadcastInteraction = useCallback(
    (element: Element, type: string, metadata?: Record<string, any>) => {
      const timestamp = Date.now();
      const action: InteractionAction = {
        id: `${element.id}-${timestamp}`,
        type: type as any,
        element,
        timestamp,
        metadata,
      };

      addToUndoStack(action);

      setState((prev) => ({
        ...prev,
        lastInteractionTime: timestamp,
        activeComponent: element.id,
      }));

      broadcastToListeners(state);

      // Fire custom event for external listeners
      window.dispatchEvent(
        new CustomEvent('edupath-interaction', {
          detail: { element, type, metadata, timestamp },
        })
      );
    },
    [state, addToUndoStack, broadcastToListeners]
  );

  const selectElement = useCallback((element: Element) => {
    setState((prev) => ({
      ...prev,
      selectedElement: element,
    }));
    broadcastInteraction(element, 'click');
  }, [broadcastInteraction]);

  const deselectElement = useCallback(() => {
    setState((prev) => ({
      ...prev,
      selectedElement: null,
    }));
  }, []);

  const highlightElements = useCallback(
    (elements: HighlightedElement[], options?: { fade?: boolean; exclude?: string[] }) => {
      setState((prev) => {
        let highlighted = elements;

        // Remove excluded elements
        if (options?.exclude) {
          highlighted = elements.filter((el) => !options.exclude?.includes(el.id));
        }

        // If fade option is true, reduce opacity of others
        if (options?.fade && prev.highlightedElements.length > 0) {
          // Fade existing highlights
          highlighted = highlighted.map((el) => ({
            ...el,
            intensity: el.intensity ?? 1,
          }));
        }

        return {
          ...prev,
          highlightedElements: highlighted,
        };
      });
    },
    []
  );

  const clearHighlights = useCallback(() => {
    setState((prev) => ({
      ...prev,
      highlightedElements: [],
    }));
  }, []);

  const setHoveredElement = useCallback((element: Element | null) => {
    setState((prev) => ({
      ...prev,
      hoveredElement: element,
    }));
  }, []);

  const startDrag = useCallback((source: Element, offset: { x: number; y: number }) => {
    setState((prev) => ({
      ...prev,
      dragState: { source, offset },
    }));
  }, []);

  const updateDrag = useCallback((offset: { x: number; y: number }, target?: Element) => {
    setState((prev) => ({
      ...prev,
      dragState: prev.dragState ? { ...prev.dragState, offset, target } : null,
    }));
  }, []);

  const endDrag = useCallback((dropped: boolean) => {
    setState((prev) => {
      if (dropped && prev.dragState) {
        addToUndoStack({
          id: `drag-${Date.now()}`,
          type: 'drag',
          element: prev.dragState.source,
          timestamp: Date.now(),
          metadata: { target: prev.dragState.target },
        });
      }
      return {
        ...prev,
        dragState: null,
      };
    });
  }, [addToUndoStack]);

  const undo = useCallback(() => {
    setState((prev) => {
      if (prev.undoStack.length === 0) return prev;
      const lastAction = prev.undoStack[prev.undoStack.length - 1];
      return {
        ...prev,
        undoStack: prev.undoStack.slice(0, -1),
        redoStack: [...prev.redoStack, lastAction],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((prev) => {
      if (prev.redoStack.length === 0) return prev;
      const nextAction = prev.redoStack[prev.redoStack.length - 1];
      return {
        ...prev,
        redoStack: prev.redoStack.slice(0, -1),
        undoStack: [...prev.undoStack, nextAction],
      };
    });
  }, []);

  const registerComponent = useCallback((id: string, component: React.Component) => {
    componentsRef.current.set(id, component);
  }, []);

  const triggerCelebration = useCallback((tone: 'encouraging' | 'excited' | 'curious') => {
    window.dispatchEvent(
      new CustomEvent('edupath-celebration', {
        detail: { tone },
      })
    );
  }, []);

  const showNotification = useCallback((message: string, type: 'info' | 'success' | 'warning' | 'error') => {
    window.dispatchEvent(
      new CustomEvent('edupath-notification', {
        detail: { message, type },
      })
    );
  }, []);

  const contextValue: InteractionContextType = {
    ...state,
    broadcastInteraction,
    selectElement,
    deselectElement,
    highlightElements,
    clearHighlights,
    setHoveredElement,
    startDrag,
    updateDrag,
    endDrag,
    undo,
    redo,
    registerComponent,
    triggerCellibration: triggerCelebration,
    showNotification,
  };

  return (
    <InteractionContext.Provider value={contextValue}>
      {children}
    </InteractionContext.Provider>
  );
}
