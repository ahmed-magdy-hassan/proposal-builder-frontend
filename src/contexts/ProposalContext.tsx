'use client';

import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from 'react';

import { generateId } from '@/lib/utils';
import {
  Container,
  ContainerElement,
  ContainerStyles,
  EditorState,
  ProposalData,
  ProposalSection,
  ProposalTheme,
  SectionContent,
} from '@/types';
// import { getDefaultTemplate } from '@/templates' // Removed unused import

interface ProposalContextType {
  proposal: ProposalData;
  editorState: EditorState;
  dispatch: React.Dispatch<ProposalAction>;
  addSection: (section: Omit<ProposalSection, 'id' | 'order'>) => Promise<void>;
  updateSection: (id: string, updates: Partial<ProposalSection>) => void;
  deleteSection: (id: string) => void;
  reorderSections: (fromIndex: number, toIndex: number) => void;
  addContent: (
    sectionId: string,
    content: Omit<SectionContent, 'id' | 'order'>
  ) => void;
  updateContent: (
    sectionId: string,
    contentId: string,
    updates: Partial<SectionContent>
  ) => void;
  deleteContent: (sectionId: string, contentId: string) => void;
  reorderContent: (
    sectionId: string,
    fromIndex: number,
    toIndex: number
  ) => void;
  // Container methods
  addContainer: (
    sectionId: string,
    container: Omit<Container, 'id' | 'order'>
  ) => void;
  updateContainer: (
    sectionId: string,
    containerId: string,
    updates: Partial<Container>
  ) => void;
  deleteContainer: (sectionId: string, containerId: string) => void;
  reorderContainers: (
    sectionId: string,
    fromIndex: number,
    toIndex: number
  ) => void;
  addContainerElement: (
    sectionId: string,
    containerId: string,
    element: Omit<ContainerElement, 'id' | 'order'>,
    parentContainerId?: string
  ) => void;
  updateContainerElement: (
    sectionId: string,
    containerId: string,
    elementId: string,
    updates: Partial<ContainerElement>
  ) => void;
  deleteContainerElement: (
    sectionId: string,
    containerId: string,
    elementId: string
  ) => void;
  reorderContainerElements: (
    sectionId: string,
    containerId: string,
    fromIndex: number,
    toIndex: number
  ) => void;
  setEditorState: (state: Partial<EditorState>) => void;
  saveProposal: () => void;
  loadProposal: (data: ProposalData) => void;
  exportToPDF: () => Promise<void>;
}

type ProposalAction =
  | { type: 'SET_PROPOSAL'; payload: ProposalData }
  | { type: 'ADD_SECTION'; payload: ProposalSection }
  | {
      type: 'UPDATE_SECTION';
      payload: { id: string; updates: Partial<ProposalSection> };
    }
  | { type: 'DELETE_SECTION'; payload: string }
  | {
      type: 'REORDER_SECTIONS';
      payload: { fromIndex: number; toIndex: number };
    }
  | {
      type: 'ADD_CONTENT';
      payload: { sectionId: string; content: SectionContent };
    }
  | {
      type: 'UPDATE_CONTENT';
      payload: {
        sectionId: string;
        contentId: string;
        updates: Partial<SectionContent>;
      };
    }
  | {
      type: 'DELETE_CONTENT';
      payload: { sectionId: string; contentId: string };
    }
  | {
      type: 'REORDER_CONTENT';
      payload: { sectionId: string; fromIndex: number; toIndex: number };
    }
  | {
      type: 'ADD_CONTAINER';
      payload: { sectionId: string; container: Container };
    }
  | {
      type: 'UPDATE_CONTAINER';
      payload: {
        sectionId: string;
        containerId: string;
        updates: Partial<Container>;
      };
    }
  | {
      type: 'DELETE_CONTAINER';
      payload: { sectionId: string; containerId: string };
    }
  | {
      type: 'REORDER_CONTAINERS';
      payload: { sectionId: string; fromIndex: number; toIndex: number };
    }
  | {
      type: 'ADD_CONTAINER_ELEMENT';
      payload: {
        sectionId: string;
        containerId: string;
        element: ContainerElement;
      };
    }
  | {
      type: 'UPDATE_CONTAINER_ELEMENT';
      payload: {
        sectionId: string;
        containerId: string;
        elementId: string;
        updates: Partial<ContainerElement>;
      };
    }
  | {
      type: 'DELETE_CONTAINER_ELEMENT';
      payload: { sectionId: string; containerId: string; elementId: string };
    }
  | {
      type: 'REORDER_CONTAINER_ELEMENTS';
      payload: {
        sectionId: string;
        containerId: string;
        fromIndex: number;
        toIndex: number;
      };
    }
  | { type: 'SET_EDITOR_STATE'; payload: Partial<EditorState> }
  | { type: 'UPDATE_PROPOSAL'; payload: Partial<ProposalData> };

const defaultTheme: ProposalTheme = {
  id: 'default',
  name: 'Modern Gradient',
  colors: {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    accent: '#F59E0B',
    background: '#FFFFFF',
    text: '#1F2937',
    textSecondary: '#6B7280',
  },
  fonts: {
    heading: 'Inter',
    body: 'Inter',
    caption: 'Inter',
  },
  spacing: {
    section: 32,
    paragraph: 16,
    heading: 24,
  },
};

// Create default sections with templates - optimized to avoid heavy processing
const createDefaultSections = (): ProposalSection[] => {
  const sectionTypes = [
    'cover-page',
    'introduction',
    'who-we-are',
    'similar-projects',
    'client-project-overview',
    'goals-objectives',
    'target-audience',
    'development-scope',
    'project-plan-phases',
    'project-timeline-investment',
    'investment-table',
    'website-payment',
    'roles-responsibilities',
  ];

  return sectionTypes.map((type, index) => {
    // Create basic section structure without heavy template processing
    // Templates will be loaded asynchronously in useEffect
    return {
      id: `section-${type}-${index}`, // Use deterministic ID for initial sections
      title: type.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      type: type as ProposalSection['type'],
      content: [], // Start with empty content, will be populated by useEffect
      order: index,
      isVisible: true,
      pageStyles: undefined,
    };
  });
};

const defaultProposal: ProposalData = {
  id: 'proposal-default',
  title: 'Voima Proposal',
  client: '',
  sections: createDefaultSections(),
  theme: defaultTheme,
  metadata: {
    author: 'Voima Team',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1,
    keywords: ['proposal', 'web development', 'voima'],
  },
  settings: {
    autoSave: true,
    language: 'en',
    showPageNumbers: true,
    showWatermark: false,
  },
};

const defaultEditorState: EditorState = {
  selectedSection: null, // Will be set to first section on mount
  selectedContent: null,
  isEditing: false,
  showPreview: true,
  zoom: 100,
};

function proposalReducer(
  state: { proposal: ProposalData; editorState: EditorState },
  action: ProposalAction
) {
  switch (action.type) {
    case 'SET_PROPOSAL':
      return { ...state, proposal: action.payload };

    case 'ADD_SECTION':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: [...state.proposal.sections, action.payload].sort(
            (a, b) => a.order - b.order
          ),
        },
      };

    case 'UPDATE_SECTION':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.id
              ? { ...section, ...action.payload.updates }
              : section
          ),
        },
      };

    case 'DELETE_SECTION':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.filter(
            section => section.id !== action.payload
          ),
        },
      };

    case 'REORDER_SECTIONS':
      const { fromIndex, toIndex } = action.payload;
      const newSections = [...state.proposal.sections];
      const [movedSection] = newSections.splice(fromIndex, 1);
      newSections.splice(toIndex, 0, movedSection);

      // Update order values
      const reorderedSections = newSections.map((section, index) => ({
        ...section,
        order: index,
      }));

      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: reorderedSections,
        },
      };

    case 'ADD_CONTENT':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  content: [...section.content, action.payload.content].sort(
                    (a, b) => a.order - b.order
                  ),
                }
              : section
          ),
        },
      };

    case 'UPDATE_CONTENT':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  content: section.content.map(content =>
                    content.id === action.payload.contentId
                      ? { ...content, ...action.payload.updates }
                      : content
                  ),
                }
              : section
          ),
        },
      };

    case 'DELETE_CONTENT':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  content: section.content.filter(
                    content => content.id !== action.payload.contentId
                  ),
                }
              : section
          ),
        },
      };

    case 'REORDER_CONTENT':
      const {
        sectionId,
        fromIndex: contentFromIndex,
        toIndex: contentToIndex,
      } = action.payload;
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === sectionId
              ? {
                  ...section,
                  content: (() => {
                    const newContent = [...section.content];
                    const [movedContent] = newContent.splice(
                      contentFromIndex,
                      1
                    );
                    newContent.splice(contentToIndex, 0, movedContent);

                    return newContent.map((content, index) => ({
                      ...content,
                      order: index,
                    }));
                  })(),
                }
              : section
          ),
        },
      };

    case 'ADD_CONTAINER':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  containers: [
                    ...(section.containers || []),
                    action.payload.container,
                  ].sort((a, b) => a.order - b.order),
                }
              : section
          ),
        },
      };

    case 'UPDATE_CONTAINER':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  containers: (section.containers || []).map(container =>
                    container.id === action.payload.containerId
                      ? { ...container, ...action.payload.updates }
                      : container
                  ),
                }
              : section
          ),
        },
      };

    case 'DELETE_CONTAINER':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  containers: (section.containers || []).filter(
                    container => container.id !== action.payload.containerId
                  ),
                }
              : section
          ),
        },
      };

    case 'REORDER_CONTAINERS':
      const {
        sectionId: containerSectionId,
        fromIndex: containerFromIndex,
        toIndex: containerToIndex,
      } = action.payload;
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === containerSectionId
              ? {
                  ...section,
                  containers: (() => {
                    const containers = section.containers || [];
                    const newContainers = [...containers];
                    const [movedContainer] = newContainers.splice(
                      containerFromIndex,
                      1
                    );
                    newContainers.splice(containerToIndex, 0, movedContainer);

                    return newContainers.map((container, index) => ({
                      ...container,
                      order: index,
                    }));
                  })(),
                }
              : section
          ),
        },
      };

    case 'ADD_CONTAINER_ELEMENT':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  containers: (section.containers || []).map(container =>
                    container.id === action.payload.containerId
                      ? {
                          ...container,
                          children: [
                            ...container.children,
                            action.payload.element,
                          ].sort((a, b) => a.order - b.order),
                        }
                      : container
                  ),
                }
              : section
          ),
        },
      };

    case 'UPDATE_CONTAINER_ELEMENT':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  containers: (section.containers || []).map(container =>
                    container.id === action.payload.containerId
                      ? {
                          ...container,
                          children: container.children.map(element =>
                            element.id === action.payload.elementId
                              ? { ...element, ...action.payload.updates }
                              : element
                          ),
                        }
                      : container
                  ),
                }
              : section
          ),
        },
      };

    case 'DELETE_CONTAINER_ELEMENT':
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === action.payload.sectionId
              ? {
                  ...section,
                  containers: (section.containers || []).map(container =>
                    container.id === action.payload.containerId
                      ? {
                          ...container,
                          children: container.children.filter(
                            element => element.id !== action.payload.elementId
                          ),
                        }
                      : container
                  ),
                }
              : section
          ),
        },
      };

    case 'REORDER_CONTAINER_ELEMENTS':
      const {
        sectionId: elementSectionId,
        containerId,
        fromIndex: elementFromIndex,
        toIndex: elementToIndex,
      } = action.payload;
      return {
        ...state,
        proposal: {
          ...state.proposal,
          sections: state.proposal.sections.map(section =>
            section.id === elementSectionId
              ? {
                  ...section,
                  containers: (section.containers || []).map(container =>
                    container.id === containerId
                      ? {
                          ...container,
                          children: (() => {
                            const newChildren = [...container.children];
                            const [movedElement] = newChildren.splice(
                              elementFromIndex,
                              1
                            );
                            newChildren.splice(elementToIndex, 0, movedElement);

                            return newChildren.map((element, index) => ({
                              ...element,
                              order: index,
                            }));
                          })(),
                        }
                      : container
                  ),
                }
              : section
          ),
        },
      };

    case 'SET_EDITOR_STATE':
      return {
        ...state,
        editorState: { ...state.editorState, ...action.payload },
      };

    case 'UPDATE_PROPOSAL':
      return {
        ...state,
        proposal: { ...state.proposal, ...action.payload },
      };

    default:
      return state;
  }
}

const ProposalContext = createContext<ProposalContextType | undefined>(
  undefined
);

export function ProposalProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(proposalReducer, {
    proposal: defaultProposal,
    editorState: defaultEditorState,
  });

  // Load templates after hydration to avoid SSR issues
  useEffect(() => {
    const loadTemplates = async () => {
      try {
        const { loadTemplateForSection } = await import('@/templates');

        // Get current state from the reducer
        const currentState = {
          proposal: defaultProposal,
          editorState: defaultEditorState,
        };

        // Check if sections need template content
        const needsTemplates = currentState.proposal.sections.some(
          section => section.content.length === 0
        );

        if (needsTemplates) {
          // Process templates in batches to avoid blocking the main thread
          const batchSize = 3;
          const sectionsToUpdate = currentState.proposal.sections.filter(
            section => section.content.length === 0
          );

          for (let i = 0; i < sectionsToUpdate.length; i += batchSize) {
            const batch = sectionsToUpdate.slice(i, i + batchSize);

            const updatedSections = currentState.proposal.sections.map(
              section => {
                if (section.content.length === 0 && batch.includes(section)) {
                  const template = loadTemplateForSection(section.type);
                  return template
                    ? {
                        ...section,
                        content: template.content || [],
                        containers: template.containers || [],
                        pageStyles: template.pageStyles || section.pageStyles,
                      }
                    : section;
                }
                return section;
              }
            );

            dispatch({
              type: 'SET_PROPOSAL',
              payload: { ...currentState.proposal, sections: updatedSections },
            });

            // Small delay between batches to keep UI responsive
            if (i + batchSize < sectionsToUpdate.length) {
              await new Promise(resolve => setTimeout(resolve, 10));
            }
          }
        }
      } catch (error) {
        console.warn('Failed to load templates:', error);
      }
    };

    loadTemplates();
  }, []); // Only run once on mount

  // Select first section by default when component mounts
  useEffect(() => {
    if (
      !state.editorState.selectedSection &&
      state.proposal.sections.length > 0
    ) {
      const firstSection = state.proposal.sections
        .filter(section => section.isVisible)
        .sort((a, b) => a.order - b.order)[0];

      if (firstSection) {
        dispatch({
          type: 'SET_EDITOR_STATE',
          payload: { selectedSection: firstSection.id },
        });
      }
    }
  }, [state.proposal.sections, state.editorState.selectedSection]);

  const saveProposal = useCallback(() => {
    const updatedProposal = {
      ...state.proposal,
      metadata: {
        ...state.proposal.metadata,
        updatedAt: new Date().toISOString(),
        version: state.proposal.metadata.version + 1,
      },
    };

    localStorage.setItem('voima-proposal', JSON.stringify(updatedProposal));
    dispatch({ type: 'UPDATE_PROPOSAL', payload: updatedProposal });
  }, [state.proposal, dispatch]);

  // Auto-save functionality
  useEffect(() => {
    if (state.proposal.settings.autoSave) {
      const timeoutId = setTimeout(() => {
        saveProposal();
      }, 2000); // Auto-save after 2 seconds of inactivity

      return () => clearTimeout(timeoutId);
    }
  }, [state.proposal, saveProposal]);

  const addSection = async (section: Omit<ProposalSection, 'id' | 'order'>) => {
    try {
      // Try to load a template for this section type
      const { loadTemplateForSection } = await import('@/templates');
      const template = loadTemplateForSection(section.type);

      const newSection: ProposalSection = template
        ? {
            ...template,
            id: generateId(),
            order: state.proposal.sections.length,
            isVisible: true,
            type: template.type as ProposalSection['type'],
          }
        : {
            ...section,
            id: generateId(),
            order: state.proposal.sections.length,
            isVisible: true,
          };
      dispatch({ type: 'ADD_SECTION', payload: newSection });
    } catch (error) {
      console.warn('Failed to load template for section:', error);
      // Fallback to basic section
      const newSection: ProposalSection = {
        ...section,
        id: generateId(),
        order: state.proposal.sections.length,
      };
      dispatch({ type: 'ADD_SECTION', payload: newSection });
    }
  };

  const updateSection = (id: string, updates: Partial<ProposalSection>) => {
    dispatch({ type: 'UPDATE_SECTION', payload: { id, updates } });
  };

  const deleteSection = (id: string) => {
    dispatch({ type: 'DELETE_SECTION', payload: id });
  };

  const reorderSections = (fromIndex: number, toIndex: number) => {
    dispatch({ type: 'REORDER_SECTIONS', payload: { fromIndex, toIndex } });
  };

  const addContent = (
    sectionId: string,
    content: Omit<SectionContent, 'id' | 'order'>
  ) => {
    const section = state.proposal.sections.find(s => s.id === sectionId);
    if (!section) return;

    const newContent: SectionContent = {
      ...content,
      id: generateId(),
      order: section.content.length,
    };
    dispatch({
      type: 'ADD_CONTENT',
      payload: { sectionId, content: newContent },
    });
  };

  const updateContent = (
    sectionId: string,
    contentId: string,
    updates: Partial<SectionContent>
  ) => {
    dispatch({
      type: 'UPDATE_CONTENT',
      payload: { sectionId, contentId, updates },
    });
  };

  const deleteContent = (sectionId: string, contentId: string) => {
    dispatch({ type: 'DELETE_CONTENT', payload: { sectionId, contentId } });
  };

  const reorderContent = (
    sectionId: string,
    fromIndex: number,
    toIndex: number
  ) => {
    dispatch({
      type: 'REORDER_CONTENT',
      payload: { sectionId, fromIndex, toIndex },
    });
  };

  // Container methods
  const addContainer = (
    sectionId: string,
    container: Omit<Container, 'id' | 'order'>
  ) => {
    const section = state.proposal.sections.find(s => s.id === sectionId);
    if (!section) return;

    const newContainer: Container = {
      ...container,
      id: generateId(),
      order: (section.containers || []).length,
    };
    dispatch({
      type: 'ADD_CONTAINER',
      payload: { sectionId, container: newContainer },
    });
  };

  const updateContainer = (
    sectionId: string,
    containerId: string,
    updates: Partial<Container>
  ) => {
    dispatch({
      type: 'UPDATE_CONTAINER',
      payload: { sectionId, containerId, updates },
    });
  };

  const deleteContainer = (sectionId: string, containerId: string) => {
    dispatch({ type: 'DELETE_CONTAINER', payload: { sectionId, containerId } });
  };

  const reorderContainers = (
    sectionId: string,
    fromIndex: number,
    toIndex: number
  ) => {
    dispatch({
      type: 'REORDER_CONTAINERS',
      payload: { sectionId, fromIndex, toIndex },
    });
  };

  const addContainerElement = (
    sectionId: string,
    containerId: string,
    element: Omit<ContainerElement, 'id' | 'order'>,
    parentContainerId?: string
  ) => {
    const section = state.proposal.sections.find(s => s.id === sectionId);
    if (!section) return;

    const container = section.containers?.find(c => c.id === containerId);
    if (!container) return;

    const newElement: ContainerElement = {
      ...element,
      id: generateId(),
      order: container.children.length,
    };

    // If parentContainerId is provided, we're adding to a nested container
    if (parentContainerId) {
      const parentElement = container.children.find(
        child => child.id === parentContainerId
      );
      if (parentElement && parentElement.type === 'container') {
        // Add to the nested container's children
        const updatedParentElement = {
          ...parentElement,
          children: [
            ...(parentElement.children || []),
            { ...newElement, order: parentElement.children?.length || 0 },
          ],
        };

        // Update the parent element in the container
        const updatedContainer = {
          ...container,
          children: container.children.map(child =>
            child.id === parentContainerId ? updatedParentElement : child
          ),
        };

        dispatch({
          type: 'UPDATE_CONTAINER',
          payload: { sectionId, containerId, updates: updatedContainer },
        });
        return;
      }
    }

    // Regular add to container
    dispatch({
      type: 'ADD_CONTAINER_ELEMENT',
      payload: { sectionId, containerId, element: newElement },
    });
  };

  const updateContainerElement = (
    sectionId: string,
    containerId: string,
    elementId: string,
    updates: Partial<ContainerElement>
  ) => {
    const section = state.proposal.sections.find(s => s.id === sectionId);
    if (!section) return;

    const container = section.containers?.find(c => c.id === containerId);
    if (!container) return;

    // Check if element is in nested container
    const findAndUpdateElement = (
      container: Container,
      elementId: string,
      updates: Partial<ContainerElement>
    ): Container => {
      if (!container.children) return container;

      // First, check direct children
      const directChildIndex = container.children.findIndex(
        e => e.id === elementId
      );
      if (directChildIndex !== -1) {
        return {
          ...container,
          children: container.children.map((child, index) =>
            index === directChildIndex
              ? ({ ...child, ...updates } as ContainerElement)
              : child
          ),
        };
      }

      // Then, search in nested containers
      return {
        ...container,
        children: container.children.map(child => {
          if (child.type === 'container' && child.children) {
            // Create a temporary Container object for the nested container
            const nestedContainer: Container = {
              id: child.id,
              type: 'container',
              columns: 1,
              layout: 'equal',
              children: child.children || [],
              styles: (child.styles as ContainerStyles) || {},
              order: child.order,
              isVisible: child.isVisible || true,
            };
            const updatedNestedContainer = findAndUpdateElement(
              nestedContainer,
              elementId,
              updates
            );

            // Convert back to ContainerElement
            return {
              ...child,
              children: updatedNestedContainer.children,
            } as ContainerElement;
          }
          return child;
        }),
      };
    };

    const updatedContainer = findAndUpdateElement(
      container,
      elementId,
      updates
    );
    dispatch({
      type: 'UPDATE_CONTAINER',
      payload: { sectionId, containerId, updates: updatedContainer },
    });
  };

  const deleteContainerElement = (
    sectionId: string,
    containerId: string,
    elementId: string
  ) => {
    const section = state.proposal.sections.find(s => s.id === sectionId);
    if (!section) return;

    const container = section.containers?.find(c => c.id === containerId);
    if (!container) return;

    // Check if element is in nested container
    const findAndDeleteElement = (
      container: Container,
      elementId: string
    ): Container => {
      if (!container.children) return container;

      // First, check direct children
      const directChildIndex = container.children.findIndex(
        e => e.id === elementId
      );
      if (directChildIndex !== -1) {
        return {
          ...container,
          children: container.children.filter(
            (_, index) => index !== directChildIndex
          ),
        };
      }

      // Then, search in nested containers
      return {
        ...container,
        children: container.children.map(child => {
          if (child.type === 'container' && child.children) {
            // Create a temporary Container object for the nested container
            const nestedContainer: Container = {
              id: child.id,
              type: 'container',
              columns: 1,
              layout: 'equal',
              children: child.children || [],
              styles: (child.styles as ContainerStyles) || {},
              order: child.order,
              isVisible: child.isVisible || true,
            };
            const updatedNestedContainer = findAndDeleteElement(
              nestedContainer,
              elementId
            );

            // Convert back to ContainerElement
            return {
              ...child,
              children: updatedNestedContainer.children,
            } as ContainerElement;
          }
          return child;
        }),
      };
    };

    const updatedContainer = findAndDeleteElement(container, elementId);
    dispatch({
      type: 'UPDATE_CONTAINER',
      payload: { sectionId, containerId, updates: updatedContainer },
    });
  };

  const reorderContainerElements = (
    sectionId: string,
    containerId: string,
    fromIndex: number,
    toIndex: number
  ) => {
    dispatch({
      type: 'REORDER_CONTAINER_ELEMENTS',
      payload: { sectionId, containerId, fromIndex, toIndex },
    });
  };

  const setEditorState = (state: Partial<EditorState>) => {
    dispatch({ type: 'SET_EDITOR_STATE', payload: state });
  };

  const loadProposal = (data: ProposalData) => {
    dispatch({ type: 'SET_PROPOSAL', payload: data });
  };

  const exportToPDF = async () => {
    try {
      // Ensure preview is visible before exporting
      if (!state.editorState.showPreview) {
        dispatch({ type: 'SET_EDITOR_STATE', payload: { showPreview: true } });
        // Wait for preview to render
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      const { exportProposalToPDF } = await import('@/utils/pdfExport');
      await exportProposalToPDF(state.proposal, {
        format: 'A4',
        orientation: 'portrait',
        margin: 20,
        quality: 'high',
        includeMetadata: true,
        includeQRCode: false,
      });
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert(
        `PDF Export Error: ${error instanceof Error ? error.message : 'Unknown error occurred'}`
      );
    }
  };

  const value: ProposalContextType = {
    proposal: state.proposal,
    editorState: state.editorState,
    dispatch,
    addSection,
    updateSection,
    deleteSection,
    reorderSections,
    addContent,
    updateContent,
    deleteContent,
    reorderContent,
    addContainer,
    updateContainer,
    deleteContainer,
    reorderContainers,
    addContainerElement,
    updateContainerElement,
    deleteContainerElement,
    reorderContainerElements,
    setEditorState,
    saveProposal,
    loadProposal,
    exportToPDF,
  };

  return (
    <ProposalContext.Provider value={value}>
      {children}
    </ProposalContext.Provider>
  );
}

export function useProposal() {
  const context = useContext(ProposalContext);
  if (context === undefined) {
    throw new Error('useProposal must be used within a ProposalProvider');
  }
  return context;
}
