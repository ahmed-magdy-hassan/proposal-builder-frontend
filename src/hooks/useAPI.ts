import { useCallback } from 'react';

import { EVENT_TYPES } from '@/constants';
import { emitEvent } from '@/events/EventBus';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectAPI,
  selectAPIError,
  selectAPIExporting,
  selectAPILoading,
  selectAPILoadingProposals,
  selectAPISaving,
  selectAutoSaveEnabled,
  selectCanExport,
  selectCanSave,
  selectCurrentProposal,
  selectExportFormat,
  selectExportProgress,
  selectLastSaved,
  selectProposals,
  selectRecentFiles,
  selectSaveStatus,
} from '@/store/selectors';
import {
  addRecentFile,
  clearError,
  clearRecentFiles,
  deleteProposal,
  exportProposal,
  loadProposal,
  loadProposals,
  removeRecentFile,
  resetSaveStatus,
  saveProposal,
  setAutoSaveEnabled,
  setCurrentProposal,
  setExportFormat,
  setExportProgress,
  updateProposal,
} from '@/store/slices/apiSlice';
import { ProposalData } from '@/types';

export const useAPI = () => {
  const dispatch = useAppDispatch();

  // Selectors
  const api = useAppSelector(selectAPI);
  const proposals = useAppSelector(selectProposals);
  const currentProposal = useAppSelector(selectCurrentProposal);
  const loading = useAppSelector(selectAPILoading);
  const saving = useAppSelector(selectAPISaving);
  const loadingProposals = useAppSelector(selectAPILoadingProposals);
  const exporting = useAppSelector(selectAPIExporting);
  const error = useAppSelector(selectAPIError);
  const lastSaved = useAppSelector(selectLastSaved);
  const autoSaveEnabled = useAppSelector(selectAutoSaveEnabled);
  const saveStatus = useAppSelector(selectSaveStatus);
  const exportProgress = useAppSelector(selectExportProgress);
  const exportFormat = useAppSelector(selectExportFormat);
  const recentFiles = useAppSelector(selectRecentFiles);
  const canSave = useAppSelector(selectCanSave);
  const canExport = useAppSelector(selectCanExport);

  // Data actions
  const setCurrentProposalData = useCallback(
    (proposal: typeof currentProposal) => {
      dispatch(setCurrentProposal(proposal));
    },
    [dispatch]
  );

  const updateProposalData = useCallback(
    (updates: any) => {
      dispatch(updateProposal(updates));
    },
    [dispatch]
  );

  // Settings actions
  const setAutoSaveEnabledData = useCallback(
    (enabled: boolean) => {
      dispatch(setAutoSaveEnabled(enabled));
    },
    [dispatch]
  );

  const setExportFormatData = useCallback(
    (format: string) => {
      dispatch(setExportFormat(format as any));
    },
    [dispatch]
  );

  // Error actions
  const clearErrorData = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const resetSaveStatusData = useCallback(() => {
    dispatch(resetSaveStatus());
  }, [dispatch]);

  // Recent files actions
  const addRecentFileData = useCallback(
    (filePath: string) => {
      dispatch(addRecentFile(filePath));
    },
    [dispatch]
  );

  const removeRecentFileData = useCallback(
    (filePath: string) => {
      dispatch(removeRecentFile(filePath));
    },
    [dispatch]
  );

  const clearRecentFilesData = useCallback(() => {
    dispatch(clearRecentFiles());
  }, [dispatch]);

  // Export progress
  const setExportProgressData = useCallback(
    (progress: number) => {
      dispatch(setExportProgress(progress));
    },
    [dispatch]
  );

  // Async actions
  const loadProposalData = useCallback(
    async (proposalId: string, data?: any) => {
      try {
        const result = await dispatch(
          loadProposal({ proposalId, data })
        ).unwrap();
        emitEvent(EVENT_TYPES.PROPOSAL_LOAD, { proposalId });
        return result;
      } catch (error) {
        console.error('Failed to load proposal:', error);
        throw error;
      }
    },
    [dispatch]
  );

  const saveProposalData = useCallback(
    async (proposal: any, autoSave = false) => {
      try {
        const result = await dispatch(
          saveProposal({ proposal, autoSave })
        ).unwrap();
        emitEvent(EVENT_TYPES.PROPOSAL_SAVE, { proposal: result });
        return result;
      } catch (error) {
        console.error('Failed to save proposal:', error);
        throw error;
      }
    },
    [dispatch]
  );

  const loadProposalsData = useCallback(async () => {
    try {
      const result = await dispatch(loadProposals()).unwrap();
      return result;
    } catch (error) {
      console.error('Failed to load proposals:', error);
      throw error;
    }
  }, [dispatch]);

  const deleteProposalData = useCallback(
    async (proposalId: string) => {
      try {
        const result = await dispatch(deleteProposal(proposalId)).unwrap();
        return result;
      } catch (error) {
        console.error('Failed to delete proposal:', error);
        throw error;
      }
    },
    [dispatch]
  );

  const exportProposalData = useCallback(
    async (proposal: any, format: string) => {
      try {
        const result = await dispatch(
          exportProposal({ proposal, format: format as any })
        ).unwrap();
        emitEvent(EVENT_TYPES.PROPOSAL_EXPORT, { format });
        return result;
      } catch (error) {
        console.error('Failed to export proposal:', error);
        throw error;
      }
    },
    [dispatch]
  );

  // Auto-save functionality
  const autoSave = useCallback(
    async (proposal: any) => {
      if (autoSaveEnabled && proposal) {
        try {
          await saveProposalData(proposal, true);
        } catch (error) {
          console.error('Auto-save failed:', error);
        }
      }
    },
    [autoSaveEnabled, saveProposalData]
  );

  // Helper functions
  const getProposalById = useCallback(
    (id: string) => {
      return proposals.find((proposal: ProposalData) => proposal.id === id);
    },
    [proposals]
  );

  const getProposalStats = useCallback((proposal: any) => {
    if (!proposal) return null;

    const sectionCount = proposal.sections?.length || 0;
    const contentCount =
      proposal.sections?.reduce(
        (total: number, section: any) => total + (section.content?.length || 0),
        0
      ) || 0;
    const containerCount =
      proposal.sections?.reduce(
        (total: number, section: any) =>
          total + (section.containers?.length || 0),
        0
      ) || 0;
    const elementCount =
      proposal.sections?.reduce((total: number, section: any) => {
        const containerElements =
          section.containers?.reduce(
            (containerTotal: number, container: any) =>
              containerTotal + (container.children?.length || 0),
            0
          ) || 0;
        return total + containerElements;
      }, 0) || 0;

    return {
      sections: sectionCount,
      content: contentCount,
      containers: containerCount,
      elements: elementCount,
    };
  }, []);

  const isProposalModified = useCallback(
    (proposal: any) => {
      if (!proposal || !lastSaved) return false;
      return new Date(proposal.metadata?.updatedAt || 0) > new Date(lastSaved);
    },
    [lastSaved]
  );

  return {
    // State
    api,
    proposals,
    currentProposal,
    loading,
    saving,
    loadingProposals,
    exporting,
    error,
    lastSaved,
    autoSaveEnabled,
    saveStatus,
    exportProgress,
    exportFormat,
    recentFiles,
    canSave,
    canExport,

    // Actions
    setCurrentProposal: setCurrentProposalData,
    updateProposal: updateProposalData,
    setAutoSaveEnabled: setAutoSaveEnabledData,
    setExportFormat: setExportFormatData,
    clearError: clearErrorData,
    resetSaveStatus: resetSaveStatusData,
    addRecentFile: addRecentFileData,
    removeRecentFile: removeRecentFileData,
    clearRecentFiles: clearRecentFilesData,
    setExportProgress: setExportProgressData,

    // Async actions
    loadProposal: loadProposalData,
    saveProposal: saveProposalData,
    loadProposals: loadProposalsData,
    deleteProposal: deleteProposalData,
    exportProposal: exportProposalData,

    // Helper functions
    autoSave,
    getProposalById,
    getProposalStats,
    isProposalModified,
  };
};
