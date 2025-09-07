import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { UI_CONSTANTS } from '@/constants';
import { useProposalContext } from '@/contexts/EventDrivenProposalContext';
import { Container, ContainerElement } from '@/types';
import { ElementEditorState } from '@/types/toolbar';

interface UseElementEditorProps {
  element: {
    sectionId: string;
    containerId: string;
    elementId: string;
  };
}

export function useElementEditor({ element }: UseElementEditorProps) {
  const { proposal, updateContainerElement, updateContainer } =
    useProposalContext();

  // Use refs to avoid dependency issues
  const updateContainerElementRef = useRef(updateContainerElement);
  const updateContainerRef = useRef(updateContainer);

  // Keep refs updated
  useEffect(() => {
    updateContainerElementRef.current = updateContainerElement;
    updateContainerRef.current = updateContainer;
  }, [updateContainerElement, updateContainer]);

  const section = proposal.sections.find(s => s.id === element.sectionId);
  const container = section?.containers?.find(
    c => c.id === element.containerId
  );

  // Search for element in container children, including nested containers
  const findElement = useCallback(
    (container: Container, elementId: string): ContainerElement | null => {
      if (!container?.children) return null;

      // First, check direct children
      const directChild = container.children.find(
        (e: ContainerElement) => e.id === elementId
      );
      if (directChild) return directChild;

      // Then, search in nested containers
      for (const child of container.children) {
        if (child.type === 'container' && child.children) {
          // Create a temporary Container object for the nested container
          const nestedContainer: Container = {
            id: child.id,
            type: 'container',
            columns: 1,
            layout: 'equal',
            children: child.children,
            styles: {},
            order: 0,
            isVisible: true,
          };
          const found = findElement(nestedContainer, elementId);
          if (found) return found;
        }
      }

      return null;
    },
    []
  );

  const elementData = useMemo(() => {
    return container ? findElement(container, element.elementId) : null;
  }, [container, findElement, element.elementId]);

  const isEditingContainer = element.elementId === element.containerId;

  // Initialize state with element data
  const [state, setState] = useState<ElementEditorState>(() => ({
    text: String(elementData?.data?.text || ''),
    isRichText: Boolean(elementData?.data?.isRichText),
    imageSrc: String(elementData?.data?.src || ''),
    imageAlt: String(elementData?.data?.alt || ''),
    imageWidth: Number(elementData?.data?.width || 300),
    imageHeight: Number(elementData?.data?.height || 200),
    imageCaption: String(elementData?.data?.caption || ''),
    videoSrc: String(elementData?.data?.src || ''),
    videoTitle: String(elementData?.data?.title || ''),
    videoWidth: Number(elementData?.data?.width || 560),
    videoHeight: Number(elementData?.data?.height || 315),
    tableHeaders: Array.isArray(elementData?.data?.headers)
      ? elementData.data.headers
      : ['Column 1', 'Column 2'],
    tableRows: Array.isArray(elementData?.data?.rows)
      ? elementData.data.rows
      : [['Row 1 Col 1', 'Row 1 Col 2']],
    spacerHeight: elementData?.data?.height || 20,
    dividerStyle: elementData?.data?.style || 'solid',
    dividerColor: String(elementData?.data?.color || '#000000'),
    dividerThickness: elementData?.data?.thickness || 1,
    fontSize: (elementData?.styles as any)?.fontSize || 16,
    textAlign:
      ((elementData?.styles as any)?.textAlign as
        | 'left'
        | 'center'
        | 'right'
        | 'justify') || 'left',
    color: (elementData?.styles as any)?.color || '#000000',
    backgroundColor: (elementData?.styles as any)?.backgroundColor || '#ffffff',
    padding:
      typeof (elementData?.styles as any)?.padding === 'number'
        ? (elementData?.styles as any).padding
        : 0,
    margin:
      typeof (elementData?.styles as any)?.margin === 'number'
        ? (elementData?.styles as any).margin
        : 0,
  }));

  // Store original values for undo functionality
  const originalValues = useMemo(() => state, [state]);

  // Live update function that applies changes immediately
  const applyLiveUpdate = useCallback(() => {
    if (!elementData) return;

    if (isEditingContainer) {
      // For containers, update the container directly
      const updatedContainer = {
        ...container,
        styles: {
          ...container?.styles,
          backgroundColor: state.backgroundColor,
          padding: {
            top: state.padding,
            right: state.padding,
            bottom: state.padding,
            left: state.padding,
          },
          margin: {
            top: state.margin,
            right: state.margin,
            bottom: state.margin,
            left: state.margin,
          },
        },
      };
      updateContainerRef.current(
        element.sectionId,
        element.containerId,
        updatedContainer
      );
    } else {
      // For elements, update the element data
      const updatedElement = {
        ...elementData,
        data: {
          ...elementData.data,
          text: state.text,
          isRichText: state.isRichText,
          src: elementData.type === 'image' ? state.imageSrc : state.videoSrc,
          alt: state.imageAlt,
          width:
            elementData.type === 'image' ? state.imageWidth : state.videoWidth,
          height:
            elementData.type === 'image'
              ? state.imageHeight
              : state.videoHeight,
          caption: state.imageCaption,
          title: state.videoTitle,
          headers: state.tableHeaders,
          rows: state.tableRows,
          ...(elementData.type === 'spacer' && { height: state.spacerHeight }),
          ...(elementData.type === 'divider' && {
            style: state.dividerStyle,
            color: state.dividerColor,
            thickness: state.dividerThickness,
          }),
        },
        styles: {
          ...elementData.styles,
          fontSize: state.fontSize,
          textAlign: state.textAlign,
          color: state.color,
          backgroundColor: state.backgroundColor,
          padding: state.padding,
          margin: state.margin,
        },
      };
      updateContainerElementRef.current(
        element.sectionId,
        element.containerId,
        element.elementId,
        updatedElement
      );
    }
  }, [elementData, isEditingContainer, container, element, state]);

  // Apply live updates when values change with debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      applyLiveUpdate();
    }, UI_CONSTANTS.DEBOUNCE.LIVE_UPDATE);

    return () => clearTimeout(timeoutId);
  }, [applyLiveUpdate]);

  // Undo function to restore original values
  const handleUndo = useCallback(() => {
    setState(originalValues);
  }, [originalValues]);

  // State setters
  const updateState = useCallback((updates: Partial<ElementEditorState>) => {
    setState(prev => ({ ...prev, ...updates }));
  }, []);

  return {
    elementData,
    isEditingContainer,
    state,
    updateState,
    handleUndo,
    originalValues,
  };
}
