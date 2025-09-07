import React, { createContext, useContext, ReactNode } from 'react';

import { useAPI } from '@/hooks/useAPI';
import { useProposal } from '@/hooks/useProposal';
import { useUI } from '@/hooks/useUI';
import {
  ProposalData,
  ProposalSection,
  SectionContent,
  Container,
  ContainerElement,
  ProposalTheme,
} from '@/types/proposal';

// Context type
interface ProposalContextType {
  // Proposal state and actions
  proposal: ProposalData;
  sections: ProposalSection[];
  selectedSection: string | null;
  selectedContent: string | null;
  loading: boolean;
  hasUnsavedChanges: boolean;
  lastSaved: string | null;
  theme: ProposalTheme;
  settings: ProposalData['settings'];
  metadata: ProposalData['metadata'];
  stats: {
    sections: number;
    content: number;
    containers: number;
    elements: number;
  };

  // Proposal actions
  setProposal: (proposal: ProposalData) => void;
  updateProposal: (updates: Partial<ProposalData>) => void;
  addSection: (section: ProposalSection) => void;
  updateSection: (sectionId: string, updates: Partial<ProposalSection>) => void;
  deleteSection: (sectionId: string) => void;
  reorderSections: (fromIndex: number, toIndex: number) => void;
  addContent: (sectionId: string, content: SectionContent) => void;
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
  addContainer: (sectionId: string, container: Container) => void;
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
    element: ContainerElement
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
  updateTheme: (updates: Partial<ProposalTheme>) => void;
  updateSettings: (updates: Partial<ProposalData['settings']>) => void;
  updateMetadata: (updates: Partial<ProposalData['metadata']>) => void;

  // UI state and actions
  isEditing: boolean;
  showPreview: boolean;
  zoom: number;
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  elementEditorOpen: boolean;
  themeSelectorOpen: boolean;
  containerEditorOpen: boolean;
  error: string | null;
  notifications: Array<{
    id: string;
    type: string;
    message: string;
    timestamp: number;
    duration?: number;
  }>;
  uiTheme: 'light' | 'dark';
  showGrid: boolean;
  showRulers: boolean;
  expandedSections: Set<string>;
  expandedContainers: Set<string>;
  expandedNestedContainers: Set<string>;

  // UI actions
  setSelectedSection: (sectionId: string | null) => void;
  setSelectedContent: (contentId: string | null) => void;
  setEditing: (editing: boolean) => void;
  setShowPreview: (show: boolean) => void;
  setZoom: (zoom: number) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapse: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  openModal: (modalId: string, data?: unknown) => void;
  closeModal: () => void;
  toggleElementEditor: () => void;
  setElementEditorOpen: (open: boolean) => void;
  toggleThemeSelector: () => void;
  setThemeSelectorOpen: (open: boolean) => void;
  toggleContainerEditor: () => void;
  setContainerEditorOpen: (open: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  addNotification: (
    type: 'SUCCESS' | 'ERROR' | 'WARNING' | 'INFO',
    message: string,
    duration?: number
  ) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  setUITheme: (theme: 'light' | 'dark') => void;
  setShowGrid: (show: boolean) => void;
  setShowRulers: (show: boolean) => void;
  toggleSectionExpansion: (sectionId: string) => void;
  setSectionExpanded: (sectionId: string, expanded: boolean) => void;
  toggleContainerExpansion: (containerId: string) => void;
  setContainerExpanded: (containerId: string, expanded: boolean) => void;
  toggleNestedContainerExpansion: (containerId: string) => void;
  setNestedContainerExpanded: (containerId: string, expanded: boolean) => void;
  isSectionExpanded: (sectionId: string) => boolean;
  isContainerExpanded: (containerId: string) => boolean;
  isNestedContainerExpanded: (containerId: string) => boolean;

  // API state and actions
  proposals: ProposalData[];
  currentProposal: ProposalData | null;
  saving: boolean;
  exporting: boolean;
  canSave: boolean;
  canExport: boolean;
  autoSaveEnabled: boolean;
  saveStatus: string;
  exportProgress: number;
  exportFormat: string;
  recentFiles: string[];

  // API actions
  loadProposal: (
    proposalId: string,
    data?: ProposalData
  ) => Promise<ProposalData>;
  saveProposal: (
    proposal: ProposalData,
    autoSave?: boolean
  ) => Promise<ProposalData>;
  loadProposals: () => Promise<ProposalData[]>;
  deleteProposal: (proposalId: string) => Promise<string>;
  exportProposal: (
    proposal: ProposalData,
    format: string
  ) => Promise<{ success: boolean; format: string }>;
  autoSave: (proposal: ProposalData) => Promise<void>;
  getProposalById: (id: string) => ProposalData | undefined;
  getProposalStats: (proposal: ProposalData) => {
    sections: number;
    content: number;
    containers: number;
    elements: number;
  } | null;
  isProposalModified: (proposal: ProposalData) => boolean;
}

// Create context
const ProposalContext = createContext<ProposalContextType | undefined>(
  undefined
);

// Provider component
export const EventDrivenProposalProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const proposal = useProposal();
  const ui = useUI();
  const api = useAPI();

  const contextValue: ProposalContextType = {
    // Proposal state and actions
    proposal: proposal.proposal,
    sections: proposal.sections,
    selectedSection: proposal.selectedSection,
    selectedContent: proposal.selectedContent,
    loading: proposal.loading,
    hasUnsavedChanges: proposal.hasUnsavedChanges,
    lastSaved: proposal.lastSaved,
    theme: proposal.theme,
    settings: proposal.settings,
    metadata: proposal.metadata,
    stats: proposal.stats,
    setProposal: proposal.setProposal,
    updateProposal: proposal.updateProposal,
    addSection: proposal.addSection,
    updateSection: proposal.updateSection,
    deleteSection: proposal.deleteSection,
    reorderSections: proposal.reorderSections,
    addContent: proposal.addContent,
    updateContent: proposal.updateContent,
    deleteContent: proposal.deleteContent,
    reorderContent: proposal.reorderContent,
    addContainer: proposal.addContainer,
    updateContainer: proposal.updateContainer,
    deleteContainer: proposal.deleteContainer,
    reorderContainers: proposal.reorderContainers,
    addContainerElement: proposal.addContainerElement,
    updateContainerElement: proposal.updateContainerElement,
    deleteContainerElement: proposal.deleteContainerElement,
    reorderContainerElements: proposal.reorderContainerElements,
    updateTheme: proposal.updateTheme,
    updateSettings: proposal.updateSettings,
    updateMetadata: proposal.updateMetadata,

    // UI state and actions
    isEditing: ui.isEditing,
    showPreview: ui.showPreview,
    zoom: ui.zoom,
    sidebarOpen: ui.sidebarOpen,
    sidebarCollapsed: ui.sidebarCollapsed,
    elementEditorOpen: ui.elementEditorOpen,
    themeSelectorOpen: ui.themeSelectorOpen,
    containerEditorOpen: ui.containerEditorOpen,
    error: ui.error,
    notifications: ui.notifications,
    uiTheme: ui.theme,
    showGrid: ui.showGrid,
    showRulers: ui.showRulers,
    expandedSections: ui.expandedSections,
    expandedContainers: ui.expandedContainers,
    expandedNestedContainers: ui.expandedNestedContainers,
    setSelectedSection: ui.setSelectedSection,
    setSelectedContent: ui.setSelectedContent,
    setEditing: ui.setEditing,
    setShowPreview: ui.setShowPreview,
    setZoom: ui.setZoom,
    toggleSidebar: ui.toggleSidebar,
    setSidebarOpen: ui.setSidebarOpen,
    toggleSidebarCollapse: ui.toggleSidebarCollapse,
    setSidebarCollapsed: ui.setSidebarCollapsed,
    openModal: ui.openModal,
    closeModal: ui.closeModal,
    toggleElementEditor: ui.toggleElementEditor,
    setElementEditorOpen: ui.setElementEditorOpen,
    toggleThemeSelector: ui.toggleThemeSelector,
    setThemeSelectorOpen: ui.setThemeSelectorOpen,
    toggleContainerEditor: ui.toggleContainerEditor,
    setContainerEditorOpen: ui.setContainerEditorOpen,
    setError: ui.setError,
    clearError: ui.clearError,
    addNotification: ui.addNotification,
    removeNotification: ui.removeNotification,
    clearNotifications: ui.clearNotifications,
    setUITheme: ui.setTheme,
    setShowGrid: ui.setShowGrid,
    setShowRulers: ui.setShowRulers,
    toggleSectionExpansion: ui.toggleSectionExpansion,
    setSectionExpanded: ui.setSectionExpanded,
    toggleContainerExpansion: ui.toggleContainerExpansion,
    setContainerExpanded: ui.setContainerExpanded,
    toggleNestedContainerExpansion: ui.toggleNestedContainerExpansion,
    setNestedContainerExpanded: ui.setNestedContainerExpanded,
    isSectionExpanded: ui.isSectionExpanded,
    isContainerExpanded: ui.isContainerExpanded,
    isNestedContainerExpanded: ui.isNestedContainerExpanded,

    // API state and actions
    proposals: api.proposals,
    currentProposal: api.currentProposal,
    saving: api.saving,
    exporting: api.exporting,
    canSave: api.canSave,
    canExport: api.canExport,
    autoSaveEnabled: api.autoSaveEnabled,
    saveStatus: api.saveStatus,
    exportProgress: api.exportProgress,
    exportFormat: api.exportFormat,
    recentFiles: api.recentFiles,
    loadProposal: api.loadProposal,
    saveProposal: api.saveProposal,
    loadProposals: api.loadProposals,
    deleteProposal: api.deleteProposal,
    exportProposal: api.exportProposal,
    autoSave: api.autoSave,
    getProposalById: api.getProposalById,
    getProposalStats: api.getProposalStats,
    isProposalModified: api.isProposalModified,
  };

  return (
    <ProposalContext.Provider value={contextValue}>
      {children}
    </ProposalContext.Provider>
  );
};

// Hook to use the context
export const useProposalContext = () => {
  const context = useContext(ProposalContext);
  if (context === undefined) {
    throw new Error(
      'useProposalContext must be used within a EventDrivenProposalProvider'
    );
  }
  return context;
};

export default EventDrivenProposalProvider;
