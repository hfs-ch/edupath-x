import { useContext, useCallback, useEffect, useRef } from 'react';
import { InteractionContext } from '../context/InteractionContext';
import type { Element, InteractionContextType, HighlightedElement } from '../context/types';

/**
 * Hook to access the global interaction context
 */
export function useInteraction(): InteractionContextType {
  const context = useContext(InteractionContext);
  if (!context) {
    throw new Error('useInteraction must be used within InteractionProvider');
  }
  return context;
}

/**
 * Hook for handling click interactions on elements
 */
export function useClickInteraction(
  elementId: string,
  onClickHandler: (element: Element) => void,
  elementData?: Record<string, any>
) {
  const interaction = useInteraction();
  const isRegistered = useRef(false);

  const handleClick = useCallback(() => {
    const element: Element = {
      id: elementId,
      type: 'skill',
      data: elementData,
    };
    interaction.selectElement(element);
    interaction.broadcastInteraction(element, 'click', elementData);
    onClickHandler(element);
  }, [elementId, elementData, interaction, onClickHandler]);

  useEffect(() => {
    if (!isRegistered.current) {
      isRegistered.current = true;
    }
  }, []);

  return handleClick;
}

/**
 * Hook for handling hover interactions on elements
 */
export function useHoverInteraction(
  elementId: string,
  onHover?: (element: Element) => void,
  onLeave?: () => void,
  elementData?: Record<string, any>
) {
  const interaction = useInteraction();

  const handleMouseEnter = useCallback(() => {
    const element: Element = {
      id: elementId,
      type: 'skill',
      data: elementData,
    };
    interaction.setHoveredElement(element);
    onHover?.(element);
  }, [elementId, elementData, interaction, onHover]);

  const handleMouseLeave = useCallback(() => {
    interaction.setHoveredElement(null);
    onLeave?.();
  }, [interaction, onLeave]);

  return { handleMouseEnter, handleMouseLeave };
}

/**
 * Hook for handling drag and drop interactions
 */
export function useDragAndDrop(
  sourceId: string,
  onDragStart?: () => void,
  onDragEnd?: (dropped: boolean, targetId?: string) => void,
  elementType?: string
) {
  const interaction = useInteraction();
  const dragStartPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleDragStart = useCallback(
    (e: React.DragEvent) => {
      dragStartPos.current = { x: e.clientX, y: e.clientY };
      const element: Element = {
        id: sourceId,
        type: (elementType as any) || 'skill',
      };
      interaction.startDrag(element, { x: 0, y: 0 });
      onDragStart?.();
    },
    [sourceId, elementType, interaction, onDragStart]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const offset = {
      x: e.clientX - dragStartPos.current.x,
      y: e.clientY - dragStartPos.current.y,
    };
    interaction.updateDrag(offset);
  }, [interaction]);

  const handleDragEnd = useCallback(
    (e: React.DragEvent, targetId?: string) => {
      const dropped = e.dataTransfer.dropEffect !== 'none';
      interaction.endDrag(dropped);
      onDragEnd?.(dropped, targetId);
    },
    [interaction, onDragEnd]
  );

  return { handleDragStart, handleDragOver, handleDragEnd };
}

/**
 * Hook for cross-component synchronization
 */
export function useCrossComponentSync(
  componentId: string,
  dependencies: string[] = []
) {
  const interaction = useInteraction();

  const broadcastChange = useCallback(
    (data: any) => {
      const element: Element = {
        id: componentId,
        type: 'skill',
        data,
      };
      interaction.broadcastInteraction(element, 'click', data);
    },
    [componentId, interaction]
  );

  useEffect(() => {
    const handleInteraction = (e: CustomEvent) => {
      const { element, type, metadata } = e.detail;
      if (dependencies.includes(element.id)) {
        // Component can react to this interaction
        window.dispatchEvent(
          new CustomEvent('edupath-sync', {
            detail: { from: componentId, to: element.id, type, metadata },
          })
        );
      }
    };

    window.addEventListener('edupath-interaction', handleInteraction as EventListener);
    return () => {
      window.removeEventListener('edupath-interaction', handleInteraction as EventListener);
    };
  }, [componentId, dependencies]);

  return { broadcastChange };
}

/**
 * Hook to listen to all interactions globally
 */
export function useInteractionListener(
  callback: (interaction: { element: Element; type: string; metadata?: any }) => void
) {
  useEffect(() => {
    const handleInteraction = (e: CustomEvent) => {
      callback(e.detail);
    };

    window.addEventListener('edupath-interaction', handleInteraction as EventListener);
    return () => {
      window.removeEventListener('edupath-interaction', handleInteraction as EventListener);
    };
  }, [callback]);
}

/**
 * Hook to highlight related elements
 */
export function useHighlight(elementId: string) {
  const interaction = useInteraction();

  const highlightRelated = useCallback(
    (relatedIds: string[], options?: { fade?: boolean; intensity?: number }) => {
      const highlighted: HighlightedElement[] = relatedIds.map((id) => ({
        id,
        type: 'skill',
        intensity: options?.intensity ?? 1,
      }));
      interaction.highlightElements(highlighted, options);
    },
    [interaction]
  );

  const clearHighlights = useCallback(() => {
    interaction.clearHighlights();
  }, [interaction]);

  return { highlightRelated, clearHighlights };
}

/**
 * Hook for keyboard shortcuts (Ctrl+Z, Ctrl+Y for undo/redo)
 */
export function useKeyboardShortcuts() {
  const interaction = useInteraction();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          interaction.redo();
        } else {
          interaction.undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        interaction.redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [interaction]);
}

/**
 * Hook for notification handling
 */
export function useNotification() {
  const interaction = useInteraction();

  return {
    showSuccess: (message: string) => interaction.showNotification(message, 'success'),
    showError: (message: string) => interaction.showNotification(message, 'error'),
    showInfo: (message: string) => interaction.showNotification(message, 'info'),
    showWarning: (message: string) => interaction.showNotification(message, 'warning'),
  };
}

/**
 * Hook for celebration effects
 */
export function useCelebration() {
  const interaction = useInteraction();

  return {
    celebrate: (tone: 'encouraging' | 'excited' | 'curious' = 'excited') => {
      interaction.triggerCellibration(tone);
    },
  };
}
