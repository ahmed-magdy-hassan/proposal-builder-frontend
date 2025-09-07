import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { generateId } from '@/lib/utils';
import {
  ProposalData,
  ProposalSection,
  SectionContent,
  Container,
  ContainerElement,
  ProposalTheme,
} from '@/types';

interface ProposalState {
  proposal: ProposalData;
}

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
    return {
      id: `section-${type}-${index}`,
      title: type.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      type: type as ProposalSection['type'],
      content: [],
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

const initialState: ProposalState = {
  proposal: defaultProposal,
};

const proposalSlice = createSlice({
  name: 'proposal',
  initialState,
  reducers: {
    setProposal: (state, action: PayloadAction<ProposalData>) => {
      state.proposal = action.payload;
    },
    updateProposal: (state, action: PayloadAction<Partial<ProposalData>>) => {
      state.proposal = { ...state.proposal, ...action.payload };
    },

    // Section actions
    addSection: (state, action: PayloadAction<ProposalSection>) => {
      state.proposal.sections = [
        ...state.proposal.sections,
        action.payload,
      ].sort((a, b) => a.order - b.order);
    },
    updateSection: (
      state,
      action: PayloadAction<{ id: string; updates: Partial<ProposalSection> }>
    ) => {
      const { id, updates } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === id ? { ...section, ...updates } : section
      );
    },
    deleteSection: (state, action: PayloadAction<string>) => {
      state.proposal.sections = state.proposal.sections.filter(
        section => section.id !== action.payload
      );
    },
    reorderSections: (
      state,
      action: PayloadAction<{ fromIndex: number; toIndex: number }>
    ) => {
      const { fromIndex, toIndex } = action.payload;
      const newSections = [...state.proposal.sections];
      const [movedSection] = newSections.splice(fromIndex, 1);
      newSections.splice(toIndex, 0, movedSection);

      // Update order values
      state.proposal.sections = newSections.map((section, index) => ({
        ...section,
        order: index,
      }));
    },

    // Content actions
    addContent: (
      state,
      action: PayloadAction<{ sectionId: string; content: SectionContent }>
    ) => {
      const { sectionId, content } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              content: [...section.content, content].sort(
                (a, b) => a.order - b.order
              ),
            }
          : section
      );
    },
    updateContent: (
      state,
      action: PayloadAction<{
        sectionId: string;
        contentId: string;
        updates: Partial<SectionContent>;
      }>
    ) => {
      const { sectionId, contentId, updates } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              content: section.content.map(content =>
                content.id === contentId ? { ...content, ...updates } : content
              ),
            }
          : section
      );
    },
    deleteContent: (
      state,
      action: PayloadAction<{ sectionId: string; contentId: string }>
    ) => {
      const { sectionId, contentId } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              content: section.content.filter(
                content => content.id !== contentId
              ),
            }
          : section
      );
    },
    reorderContent: (
      state,
      action: PayloadAction<{
        sectionId: string;
        fromIndex: number;
        toIndex: number;
      }>
    ) => {
      const { sectionId, fromIndex, toIndex } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              content: (() => {
                const newContent = [...section.content];
                const [movedContent] = newContent.splice(fromIndex, 1);
                newContent.splice(toIndex, 0, movedContent);

                return newContent.map((content, index) => ({
                  ...content,
                  order: index,
                }));
              })(),
            }
          : section
      );
    },

    // Container actions
    addContainer: (
      state,
      action: PayloadAction<{ sectionId: string; container: Container }>
    ) => {
      const { sectionId, container } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              containers: [...(section.containers || []), container].sort(
                (a, b) => a.order - b.order
              ),
            }
          : section
      );
    },
    updateContainer: (
      state,
      action: PayloadAction<{
        sectionId: string;
        containerId: string;
        updates: Partial<Container>;
      }>
    ) => {
      const { sectionId, containerId, updates } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              containers: (section.containers || []).map(container =>
                container.id === containerId
                  ? { ...container, ...updates }
                  : container
              ),
            }
          : section
      );
    },
    deleteContainer: (
      state,
      action: PayloadAction<{ sectionId: string; containerId: string }>
    ) => {
      const { sectionId, containerId } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              containers: (section.containers || []).filter(
                container => container.id !== containerId
              ),
            }
          : section
      );
    },
    reorderContainers: (
      state,
      action: PayloadAction<{
        sectionId: string;
        fromIndex: number;
        toIndex: number;
      }>
    ) => {
      const { sectionId, fromIndex, toIndex } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              containers: (() => {
                const containers = section.containers || [];
                const newContainers = [...containers];
                const [movedContainer] = newContainers.splice(fromIndex, 1);
                newContainers.splice(toIndex, 0, movedContainer);

                return newContainers.map((container, index) => ({
                  ...container,
                  order: index,
                }));
              })(),
            }
          : section
      );
    },

    // Container element actions
    addContainerElement: (
      state,
      action: PayloadAction<{
        sectionId: string;
        containerId: string;
        element: ContainerElement;
      }>
    ) => {
      const { sectionId, containerId, element } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              containers: (section.containers || []).map(container =>
                container.id === containerId
                  ? {
                      ...container,
                      children: [...container.children, element].sort(
                        (a, b) => a.order - b.order
                      ),
                    }
                  : container
              ),
            }
          : section
      );
    },
    updateContainerElement: (
      state,
      action: PayloadAction<{
        sectionId: string;
        containerId: string;
        elementId: string;
        updates: Partial<ContainerElement>;
      }>
    ) => {
      const { sectionId, containerId, elementId, updates } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              containers: (section.containers || []).map(container =>
                container.id === containerId
                  ? {
                      ...container,
                      children: container.children.map(element =>
                        element.id === elementId
                          ? { ...element, ...updates }
                          : element
                      ),
                    }
                  : container
              ),
            }
          : section
      );
    },
    deleteContainerElement: (
      state,
      action: PayloadAction<{
        sectionId: string;
        containerId: string;
        elementId: string;
      }>
    ) => {
      const { sectionId, containerId, elementId } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              containers: (section.containers || []).map(container =>
                container.id === containerId
                  ? {
                      ...container,
                      children: container.children.filter(
                        element => element.id !== elementId
                      ),
                    }
                  : container
              ),
            }
          : section
      );
    },
    reorderContainerElements: (
      state,
      action: PayloadAction<{
        sectionId: string;
        containerId: string;
        fromIndex: number;
        toIndex: number;
      }>
    ) => {
      const { sectionId, containerId, fromIndex, toIndex } = action.payload;
      state.proposal.sections = state.proposal.sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              containers: (section.containers || []).map(container =>
                container.id === containerId
                  ? {
                      ...container,
                      children: (() => {
                        const newChildren = [...container.children];
                        const [movedElement] = newChildren.splice(fromIndex, 1);
                        newChildren.splice(toIndex, 0, movedElement);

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
      );
    },

    // Theme actions
    updateTheme: (state, action: PayloadAction<Partial<ProposalTheme>>) => {
      state.proposal.theme = { ...state.proposal.theme, ...action.payload };
    },

    // Settings actions
    updateSettings: (
      state,
      action: PayloadAction<Partial<ProposalData['settings']>>
    ) => {
      state.proposal.settings = {
        ...state.proposal.settings,
        ...action.payload,
      };
    },

    // Metadata actions
    updateMetadata: (
      state,
      action: PayloadAction<Partial<ProposalData['metadata']>>
    ) => {
      state.proposal.metadata = {
        ...state.proposal.metadata,
        ...action.payload,
      };
    },
  },
});

export const {
  setProposal,
  updateProposal,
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
  updateTheme,
  updateSettings,
  updateMetadata,
} = proposalSlice.actions;

export default proposalSlice.reducer;
