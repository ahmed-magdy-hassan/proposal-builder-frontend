import { createSelector } from '@reduxjs/toolkit';

import {
  Container,
  ContainerElement,
  Notification,
  ProposalSection,
  SectionContent,
} from '@/types';

import { RootState } from '../index';

// Proposal selectors
export const selectProposal = (state: RootState) => state.proposal.proposal;
export const selectProposalLoading = (state: RootState) =>
  state.proposal.isLoading;
export const selectProposalHasUnsavedChanges = (state: RootState) =>
  state.proposal.hasUnsavedChanges;
export const selectProposalLastSaved = (state: RootState) =>
  state.proposal.lastSaved;

export const selectSections = createSelector(
  [selectProposal],
  proposal => proposal.sections
);

export const selectSectionById = (sectionId: string) =>
  createSelector([selectSections], sections =>
    sections.find((section: ProposalSection) => section.id === sectionId)
  );

export const selectSectionContent = (sectionId: string) =>
  createSelector(
    [selectSectionById(sectionId)],
    section => section?.content || []
  );

export const selectSectionContainers = (sectionId: string) =>
  createSelector(
    [selectSectionById(sectionId)],
    section => section?.containers || []
  );

export const selectContainerById = (sectionId: string, containerId: string) =>
  createSelector([selectSectionContainers(sectionId)], containers =>
    containers.find((container: Container) => container.id === containerId)
  );

export const selectContainerElements = (
  sectionId: string,
  containerId: string
) =>
  createSelector(
    [selectContainerById(sectionId, containerId)],
    container => container?.children || []
  );

export const selectElementById = (
  sectionId: string,
  containerId: string,
  elementId: string
) =>
  createSelector([selectContainerElements(sectionId, containerId)], elements =>
    elements.find((element: ContainerElement) => element.id === elementId)
  );

export const selectProposalTheme = createSelector(
  [selectProposal],
  proposal => proposal.theme
);

export const selectProposalSettings = createSelector(
  [selectProposal],
  proposal => proposal.settings
);

export const selectProposalMetadata = createSelector(
  [selectProposal],
  proposal => proposal.metadata
);

// UI selectors
export const selectUI = (state: RootState) => state.ui;

export const selectEditorState = createSelector(
  [selectUI],
  ui => ui.editorState
);

export const selectSelectedSection = createSelector(
  [selectEditorState],
  editorState => editorState.selectedSection
);

export const selectSelectedContent = createSelector(
  [selectEditorState],
  editorState => editorState.selectedContent
);

export const selectIsEditing = createSelector(
  [selectEditorState],
  editorState => editorState.isEditing
);

export const selectShowPreview = createSelector(
  [selectEditorState],
  editorState => editorState.showPreview
);

export const selectZoom = createSelector(
  [selectEditorState],
  editorState => editorState.zoom
);

export const selectSidebarOpen = createSelector(
  [selectUI],
  ui => ui.sidebarOpen
);

export const selectSidebarCollapsed = createSelector(
  [selectUI],
  ui => ui.sidebarCollapsed
);

export const selectActiveModal = createSelector(
  [selectUI],
  ui => ui.activeModal
);

export const selectModalData = createSelector([selectUI], ui => ui.modalData);

export const selectElementEditorOpen = createSelector(
  [selectUI],
  ui => ui.elementEditorOpen
);

export const selectThemeSelectorOpen = createSelector(
  [selectUI],
  ui => ui.themeSelectorOpen
);

export const selectContainerEditorOpen = createSelector(
  [selectUI],
  ui => ui.containerEditorOpen
);

export const selectLoading = createSelector([selectUI], ui => ui.loading);

export const selectSaving = createSelector([selectUI], ui => ui.saving);

export const selectExporting = createSelector([selectUI], ui => ui.exporting);

export const selectError = createSelector([selectUI], ui => ui.error);

export const selectNotifications = createSelector(
  [selectUI],
  ui => ui.notifications
);

export const selectTheme = createSelector([selectUI], ui => ui.theme);

export const selectShowGrid = createSelector([selectUI], ui => ui.showGrid);

export const selectShowRulers = createSelector([selectUI], ui => ui.showRulers);

export const selectExpandedSections = createSelector(
  [selectUI],
  ui => ui.expandedSections
);

export const selectExpandedContainers = createSelector(
  [selectUI],
  ui => ui.expandedContainers
);

export const selectExpandedNestedContainers = createSelector(
  [selectUI],
  ui => ui.expandedNestedContainers
);

// API selectors
export const selectAPI = (state: RootState) => state.api;

export const selectProposals = createSelector(
  [selectAPI],
  api => api.proposals
);

export const selectCurrentProposal = createSelector(
  [selectAPI],
  api => api.currentProposal
);

export const selectAPILoading = createSelector([selectAPI], api => api.loading);

export const selectAPISaving = createSelector([selectAPI], api => api.saving);

export const selectAPILoadingProposals = createSelector(
  [selectAPI],
  api => api.loadingProposals
);

export const selectAPIExporting = createSelector(
  [selectAPI],
  api => api.exporting
);

export const selectAPIError = createSelector([selectAPI], api => api.error);

export const selectLastSaved = createSelector(
  [selectAPI],
  api => api.lastSaved
);

export const selectAutoSaveEnabled = createSelector(
  [selectAPI],
  api => api.autoSaveEnabled
);

export const selectSaveStatus = createSelector(
  [selectAPI],
  api => api.saveStatus
);

export const selectExportProgress = createSelector(
  [selectAPI],
  api => api.exportProgress
);

export const selectExportFormat = createSelector(
  [selectAPI],
  api => api.exportFormat
);

export const selectRecentFiles = createSelector(
  [selectAPI],
  api => api.recentFiles
);

// Computed selectors
export const selectSelectedSectionData = createSelector(
  [selectSelectedSection, selectSections],
  (selectedSectionId, sections) => {
    if (!selectedSectionId) return null;
    return sections.find(
      (section: ProposalSection) => section.id === selectedSectionId
    );
  }
);

export const selectSelectedContentData = createSelector(
  [selectSelectedContent, selectSelectedSectionData],
  (selectedContentId, section) => {
    if (!selectedContentId || !section) return null;
    return section.content.find(
      (content: SectionContent) => content.id === selectedContentId
    );
  }
);

export const selectVisibleSections = createSelector(
  [selectSections],
  sections => sections.filter((section: ProposalSection) => section.isVisible)
);

export const selectSectionsByType = (type: string) =>
  createSelector([selectSections], sections =>
    sections.filter((section: ProposalSection) => section.type === type)
  );

export const selectSectionCount = createSelector(
  [selectSections],
  sections => sections.length
);

export const selectContentCount = createSelector([selectSections], sections =>
  sections.reduce(
    (total: number, section: ProposalSection) => total + section.content.length,
    0
  )
);

export const selectContainerCount = createSelector([selectSections], sections =>
  sections.reduce(
    (total: number, section: ProposalSection) =>
      total + (section.containers?.length || 0),
    0
  )
);

export const selectElementCount = createSelector([selectSections], sections =>
  sections.reduce((total: number, section: ProposalSection) => {
    const containerElements =
      section.containers?.reduce(
        (containerTotal: number, container: Container) =>
          containerTotal + container.children.length,
        0
      ) || 0;
    return total + containerElements;
  }, 0)
);

export const selectProposalStats = createSelector(
  [
    selectSectionCount,
    selectContentCount,
    selectContainerCount,
    selectElementCount,
  ],
  (sectionCount, contentCount, containerCount, elementCount) => ({
    sections: sectionCount,
    content: contentCount,
    containers: containerCount,
    elements: elementCount,
  })
);

export const selectIsSectionExpanded = (sectionId: string) =>
  createSelector([selectExpandedSections], expandedSections =>
    expandedSections.has(sectionId)
  );

export const selectIsContainerExpanded = (containerId: string) =>
  createSelector([selectExpandedContainers], expandedContainers =>
    expandedContainers.has(containerId)
  );

export const selectIsNestedContainerExpanded = (containerId: string) =>
  createSelector([selectExpandedNestedContainers], expandedNestedContainers =>
    expandedNestedContainers.has(containerId)
  );

export const selectUnreadNotifications = createSelector(
  [selectNotifications],
  notifications =>
    notifications.filter(
      (notification: Notification) =>
        Date.now() - notification.timestamp < (notification.duration || 5000)
    )
);

export const selectNotificationCount = createSelector(
  [selectUnreadNotifications],
  notifications => notifications.length
);

export const selectHasUnsavedChanges = createSelector(
  [selectProposalHasUnsavedChanges, selectAPISaving],
  (hasUnsavedChanges, saving) => hasUnsavedChanges || saving
);

export const selectCanSave = createSelector(
  [selectHasUnsavedChanges, selectAPISaving, selectAPIError],
  (hasUnsavedChanges, saving, error) => hasUnsavedChanges && !saving && !error
);

export const selectCanExport = createSelector(
  [selectAPIExporting, selectAPIError],
  (exporting, error) => !exporting && !error
);

// Search selectors
export const selectSearchResults = createSelector(
  [selectProposals],
  proposals => proposals // This would be filtered by search criteria
);

// Filter selectors
export const selectFilteredSections = (filters: {
  type?: string;
  visible?: boolean;
}) =>
  createSelector([selectSections], sections =>
    sections.filter((section: ProposalSection) => {
      if (filters.type && section.type !== filters.type) return false;
      if (
        filters.visible !== undefined &&
        section.isVisible !== filters.visible
      )
        return false;
      return true;
    })
  );

// Sort selectors
export const selectSortedSections = (
  sortBy: 'order' | 'title' | 'type' = 'order'
) =>
  createSelector([selectSections], sections =>
    [...sections].sort((a, b) => {
      switch (sortBy) {
        case 'order':
          return a.order - b.order;
        case 'title':
          return a.title.localeCompare(b.title);
        case 'type':
          return a.type.localeCompare(b.type);
        default:
          return 0;
      }
    })
  );
