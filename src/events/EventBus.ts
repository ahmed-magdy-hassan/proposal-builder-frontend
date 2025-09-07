import { EVENT_TYPES } from '@/constants';

// Event handler type
type EventHandler<T = any> = (data: T) => void;

// Event map type for type safety
interface EventMap {
  [EVENT_TYPES.SIDEBAR_TOGGLE]: { collapsed: boolean };
  [EVENT_TYPES.MODAL_OPEN]: { modalId: string; data?: any };
  [EVENT_TYPES.MODAL_CLOSE]: { modalId: string };
  [EVENT_TYPES.NOTIFICATION_SHOW]: {
    type: string;
    message: string;
    duration?: number;
  };
  [EVENT_TYPES.NOTIFICATION_HIDE]: { id: string };
  [EVENT_TYPES.PROPOSAL_LOAD]: { proposalId: string };
  [EVENT_TYPES.PROPOSAL_SAVE]: { proposal: any };
  [EVENT_TYPES.PROPOSAL_EXPORT]: { format: string };
  [EVENT_TYPES.SECTION_ADD]: { section: any };
  [EVENT_TYPES.SECTION_UPDATE]: { sectionId: string; updates: any };
  [EVENT_TYPES.SECTION_DELETE]: { sectionId: string };
  [EVENT_TYPES.SECTION_REORDER]: { fromIndex: number; toIndex: number };
  [EVENT_TYPES.CONTAINER_ADD]: { sectionId: string; container: any };
  [EVENT_TYPES.CONTAINER_UPDATE]: {
    sectionId: string;
    containerId: string;
    updates: any;
  };
  [EVENT_TYPES.CONTAINER_DELETE]: { sectionId: string; containerId: string };
  [EVENT_TYPES.CONTAINER_REORDER]: {
    sectionId: string;
    fromIndex: number;
    toIndex: number;
  };
  [EVENT_TYPES.ELEMENT_ADD]: {
    sectionId: string;
    containerId: string;
    element: any;
  };
  [EVENT_TYPES.ELEMENT_UPDATE]: {
    sectionId: string;
    containerId: string;
    elementId: string;
    updates: any;
  };
  [EVENT_TYPES.ELEMENT_DELETE]: {
    sectionId: string;
    containerId: string;
    elementId: string;
  };
  [EVENT_TYPES.ELEMENT_REORDER]: {
    sectionId: string;
    containerId: string;
    fromIndex: number;
    toIndex: number;
  };
  [EVENT_TYPES.ELEMENT_EDIT]: {
    sectionId: string;
    containerId: string;
    elementId: string;
  };
  [EVENT_TYPES.EDITOR_OPEN]: { editorType: string; data: any };
  [EVENT_TYPES.EDITOR_CLOSE]: { editorType: string };
  [EVENT_TYPES.EDITOR_SAVE]: { editorType: string; data: any };
  [EVENT_TYPES.EDITOR_CANCEL]: { editorType: string };
}

class EventBus {
  private handlers: Map<string, Set<EventHandler>> = new Map();

  // Subscribe to an event
  on<K extends keyof EventMap>(
    event: K,
    handler: EventHandler<EventMap[K]>
  ): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }

    this.handlers.get(event)!.add(handler);

    // Return unsubscribe function
    return () => {
      this.handlers.get(event)?.delete(handler);
    };
  }

  // Emit an event
  emit<K extends keyof EventMap>(event: K, data: EventMap[K]): void {
    const eventHandlers = this.handlers.get(event);
    if (eventHandlers) {
      eventHandlers.forEach(handler => {
        try {
          handler(data);
        } catch (error) {
          console.error(`Error in event handler for ${event}:`, error);
        }
      });
    }
  }

  // Emit an event asynchronously
  async emitAsync<K extends keyof EventMap>(
    event: K,
    data: EventMap[K]
  ): Promise<void> {
    const eventHandlers = this.handlers.get(event);
    if (eventHandlers) {
      const promises = Array.from(eventHandlers).map(handler =>
        Promise.resolve(handler(data)).catch(error =>
          console.error(`Error in async event handler for ${event}:`, error)
        )
      );
      await Promise.all(promises);
    }
  }

  // Remove all handlers for an event
  off(event: string): void {
    this.handlers.delete(event);
  }

  // Remove all handlers
  clear(): void {
    this.handlers.clear();
  }

  // Get handler count for an event
  getHandlerCount(event: string): number {
    return this.handlers.get(event)?.size || 0;
  }

  // Check if event has handlers
  hasHandlers(event: string): boolean {
    return this.getHandlerCount(event) > 0;
  }
}

// Create singleton instance
export const eventBus = new EventBus();

// Convenience functions
export const emitEvent = <K extends keyof EventMap>(
  event: K,
  data: EventMap[K]
) => {
  eventBus.emit(event, data);
};

export const onEvent = <K extends keyof EventMap>(
  event: K,
  handler: EventHandler<EventMap[K]>
) => {
  return eventBus.on(event, handler);
};

export const emitEventAsync = <K extends keyof EventMap>(
  event: K,
  data: EventMap[K]
) => {
  return eventBus.emitAsync(event, data);
};

export default eventBus;
