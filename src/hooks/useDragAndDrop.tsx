'use client';

import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  DragOverlay,
  closestCenter,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState, useCallback } from 'react';

export interface DragItem {
  id: string;
  type: 'section' | 'content';
  index: number;
  sectionId?: string;
}

export function useDragAndDrop<T extends { id: string; order: number }>(
  items: T[],
  onReorder: (items: T[]) => void,
  disabled: boolean = false
) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      if (disabled) return;
      setActiveId(event.active.id as string);
    },
    [disabled]
  );

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      if (disabled) return;
      setOverId((event.over?.id as string) || null);
    },
    [disabled]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      if (disabled) return;

      const { active, over } = event;

      if (over && active.id !== over.id) {
        const oldIndex = items.findIndex(item => item.id === active.id);
        const newIndex = items.findIndex(item => item.id === over.id);

        if (oldIndex !== -1 && newIndex !== -1) {
          const newItems = arrayMove(items, oldIndex, newIndex);
          // Update order values
          const reorderedItems = newItems.map((item, index) => ({
            ...item,
            order: index,
          }));
          onReorder(reorderedItems);
        }
      }

      setActiveId(null);
      setOverId(null);
    },
    [items, onReorder, disabled]
  );

  return {
    activeId,
    overId,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  };
}

export function useSortableItem(id: string, disabled?: boolean) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return {
    attributes,
    listeners,
    setNodeRef,
    style,
    isDragging,
  };
}

export function DragDropProvider({
  children,
  onDragEnd,
  onDragStart,
  onDragOver,
}: {
  children: React.ReactNode;
  onDragEnd: (event: DragEndEvent) => void;
  onDragStart: (event: DragStartEvent) => void;
  onDragOver: (event: DragOverEvent) => void;
}) {
  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      {children}
    </DndContext>
  );
}

export function SortableList({
  children,
  items,
}: {
  children: React.ReactNode;
  items: { id: string }[];
}) {
  return (
    <SortableContext
      items={items.map(item => item.id)}
      strategy={verticalListSortingStrategy}
    >
      {children}
    </SortableContext>
  );
}

export function DragOverlayComponent({
  children,
  activeId,
}: {
  children: React.ReactNode;
  activeId: string | null;
}) {
  return <DragOverlay>{activeId ? children : null}</DragOverlay>;
}
