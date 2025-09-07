import { useCallback } from 'react';

import { EVENT_TYPES } from '@/constants';
import { emitEvent } from '@/events/EventBus';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectProposal,
  selectSections,
  selectSelectedSection,
  selectSelectedContent,
  selectProposalLoading,
  selectProposalHasUnsavedChanges,
  selectProposalLastSaved,
  selectProposalTheme,
  selectProposalSettings,
  selectProposalMetadata,
  selectProposalStats,
} from '@/store/selectors';
import {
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
} from '@/store/slices/proposalSlice';

export const useProposal = () => {
  const dispatch = useAppDispatch();

  // Selectors
  const proposal = useAppSelector(selectProposal);
  const sections = useAppSelector(selectSections);
  const selectedSection = useAppSelector(selectSelectedSection);
  const selectedContent = useAppSelector(selectSelectedContent);
  const loading = useAppSelector(selectProposalLoading);
  const hasUnsavedChanges = useAppSelector(selectProposalHasUnsavedChanges);
  const lastSaved = useAppSelector(selectProposalLastSaved);
  const theme = useAppSelector(selectProposalTheme);
  const settings = useAppSelector(selectProposalSettings);
  const metadata = useAppSelector(selectProposalMetadata);
  const stats = useAppSelector(selectProposalStats);

  // Proposal actions
  const setProposalData = useCallback(
    (proposalData: typeof proposal) => {
      dispatch(setProposal(proposalData));
      emitEvent(EVENT_TYPES.PROPOSAL_LOAD, { proposalId: proposalData.id });
    },
    [dispatch]
  );

  const updateProposalData = useCallback(
    (updates: Partial<typeof proposal>) => {
      dispatch(updateProposal(updates));
      emitEvent(EVENT_TYPES.PROPOSAL_SAVE, {
        proposal: { ...proposal, ...updates },
      });
    },
    [dispatch, proposal]
  );

  // Section actions
  const addSectionData = useCallback(
    (section: any) => {
      dispatch(addSection(section));
      emitEvent(EVENT_TYPES.SECTION_ADD, { section });
    },
    [dispatch]
  );

  const updateSectionData = useCallback(
    (sectionId: string, updates: any) => {
      dispatch(updateSection({ id: sectionId, updates }));
      emitEvent(EVENT_TYPES.SECTION_UPDATE, { sectionId, updates });
    },
    [dispatch]
  );

  const deleteSectionData = useCallback(
    (sectionId: string) => {
      dispatch(deleteSection(sectionId));
      emitEvent(EVENT_TYPES.SECTION_DELETE, { sectionId });
    },
    [dispatch]
  );

  const reorderSectionsData = useCallback(
    (fromIndex: number, toIndex: number) => {
      dispatch(reorderSections({ fromIndex, toIndex }));
      emitEvent(EVENT_TYPES.SECTION_REORDER, { fromIndex, toIndex });
    },
    [dispatch]
  );

  // Content actions
  const addContentData = useCallback(
    (sectionId: string, content: any) => {
      dispatch(addContent({ sectionId, content }));
    },
    [dispatch]
  );

  const updateContentData = useCallback(
    (sectionId: string, contentId: string, updates: any) => {
      dispatch(updateContent({ sectionId, contentId, updates }));
    },
    [dispatch]
  );

  const deleteContentData = useCallback(
    (sectionId: string, contentId: string) => {
      dispatch(deleteContent({ sectionId, contentId }));
    },
    [dispatch]
  );

  const reorderContentData = useCallback(
    (sectionId: string, fromIndex: number, toIndex: number) => {
      dispatch(reorderContent({ sectionId, fromIndex, toIndex }));
    },
    [dispatch]
  );

  // Container actions
  const addContainerData = useCallback(
    (sectionId: string, container: any) => {
      dispatch(addContainer({ sectionId, container }));
      emitEvent(EVENT_TYPES.CONTAINER_ADD, { sectionId, container });
    },
    [dispatch]
  );

  const updateContainerData = useCallback(
    (sectionId: string, containerId: string, updates: any) => {
      dispatch(updateContainer({ sectionId, containerId, updates }));
      emitEvent(EVENT_TYPES.CONTAINER_UPDATE, {
        sectionId,
        containerId,
        updates,
      });
    },
    [dispatch]
  );

  const deleteContainerData = useCallback(
    (sectionId: string, containerId: string) => {
      dispatch(deleteContainer({ sectionId, containerId }));
      emitEvent(EVENT_TYPES.CONTAINER_DELETE, { sectionId, containerId });
    },
    [dispatch]
  );

  const reorderContainersData = useCallback(
    (sectionId: string, fromIndex: number, toIndex: number) => {
      dispatch(reorderContainers({ sectionId, fromIndex, toIndex }));
      emitEvent(EVENT_TYPES.CONTAINER_REORDER, {
        sectionId,
        fromIndex,
        toIndex,
      });
    },
    [dispatch]
  );

  // Container element actions
  const addContainerElementData = useCallback(
    (sectionId: string, containerId: string, element: any) => {
      dispatch(addContainerElement({ sectionId, containerId, element }));
      emitEvent(EVENT_TYPES.ELEMENT_ADD, { sectionId, containerId, element });
    },
    [dispatch]
  );

  const updateContainerElementData = useCallback(
    (
      sectionId: string,
      containerId: string,
      elementId: string,
      updates: any
    ) => {
      dispatch(
        updateContainerElement({ sectionId, containerId, elementId, updates })
      );
      emitEvent(EVENT_TYPES.ELEMENT_UPDATE, {
        sectionId,
        containerId,
        elementId,
        updates,
      });
    },
    [dispatch]
  );

  const deleteContainerElementData = useCallback(
    (sectionId: string, containerId: string, elementId: string) => {
      dispatch(deleteContainerElement({ sectionId, containerId, elementId }));
      emitEvent(EVENT_TYPES.ELEMENT_DELETE, {
        sectionId,
        containerId,
        elementId,
      });
    },
    [dispatch]
  );

  const reorderContainerElementsData = useCallback(
    (
      sectionId: string,
      containerId: string,
      fromIndex: number,
      toIndex: number
    ) => {
      dispatch(
        reorderContainerElements({ sectionId, containerId, fromIndex, toIndex })
      );
      emitEvent(EVENT_TYPES.ELEMENT_REORDER, {
        sectionId,
        containerId,
        fromIndex,
        toIndex,
      });
    },
    [dispatch]
  );

  // Theme actions
  const updateThemeData = useCallback(
    (updates: any) => {
      dispatch(updateTheme(updates));
    },
    [dispatch]
  );

  // Settings actions
  const updateSettingsData = useCallback(
    (updates: any) => {
      dispatch(updateSettings(updates));
    },
    [dispatch]
  );

  // Metadata actions
  const updateMetadataData = useCallback(
    (updates: any) => {
      dispatch(updateMetadata(updates));
    },
    [dispatch]
  );

  return {
    // State
    proposal,
    sections,
    selectedSection,
    selectedContent,
    loading,
    hasUnsavedChanges,
    lastSaved,
    theme,
    settings,
    metadata,
    stats,

    // Actions
    setProposal: setProposalData,
    updateProposal: updateProposalData,
    addSection: addSectionData,
    updateSection: updateSectionData,
    deleteSection: deleteSectionData,
    reorderSections: reorderSectionsData,
    addContent: addContentData,
    updateContent: updateContentData,
    deleteContent: deleteContentData,
    reorderContent: reorderContentData,
    addContainer: addContainerData,
    updateContainer: updateContainerData,
    deleteContainer: deleteContainerData,
    reorderContainers: reorderContainersData,
    addContainerElement: addContainerElementData,
    updateContainerElement: updateContainerElementData,
    deleteContainerElement: deleteContainerElementData,
    reorderContainerElements: reorderContainerElementsData,
    updateTheme: updateThemeData,
    updateSettings: updateSettingsData,
    updateMetadata: updateMetadataData,
  };
};
