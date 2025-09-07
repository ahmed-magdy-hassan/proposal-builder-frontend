import { useCallback } from 'react';

import { EVENT_TYPES, NOTIFICATION_TYPES } from '@/constants';
import { emitEvent } from '@/events/EventBus';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectActiveModal,
  selectContainerEditorOpen,
  selectEditorState,
  selectElementEditorOpen,
  selectError,
  selectExpandedContainers,
  selectExpandedNestedContainers,
  selectExpandedSections,
  selectExporting,
  selectIsEditing,
  selectLoading,
  selectModalData,
  selectNotificationCount,
  selectNotifications,
  selectSaving,
  selectSelectedContent,
  selectSelectedSection,
  selectShowGrid,
  selectShowPreview,
  selectShowRulers,
  selectSidebarCollapsed,
  selectSidebarOpen,
  selectTheme,
  selectThemeSelectorOpen,
  selectUI,
  selectUnreadNotifications,
  selectZoom,
} from '@/store/selectors';
import {
  addNotification,
  clearError,
  clearNotifications,
  closeModal,
  openModal,
  removeNotification,
  setContainerEditorOpen,
  setContainerExpanded,
  setEditing,
  setEditorState,
  setElementEditorOpen,
  setError,
  setExporting,
  setLoading,
  setNestedContainerExpanded,
  setSaving,
  setSectionExpanded,
  setSelectedContent,
  setSelectedSection,
  setShowGrid,
  setShowPreview,
  setShowRulers,
  setSidebarCollapsed,
  setSidebarOpen,
  setTheme,
  setThemeSelectorOpen,
  setZoom,
  toggleContainerEditor,
  toggleContainerExpansion,
  toggleElementEditor,
  toggleNestedContainerExpansion,
  toggleSectionExpansion,
  toggleSidebar,
  toggleSidebarCollapse,
  toggleThemeSelector,
} from '@/store/slices/uiSlice';

export const useUI = () => {
  const dispatch = useAppDispatch();

  // Selectors
  const ui = useAppSelector(selectUI);
  const editorState = useAppSelector(selectEditorState);
  const selectedSection = useAppSelector(selectSelectedSection);
  const selectedContent = useAppSelector(selectSelectedContent);
  const isEditing = useAppSelector(selectIsEditing);
  const showPreview = useAppSelector(selectShowPreview);
  const zoom = useAppSelector(selectZoom);
  const sidebarOpen = useAppSelector(selectSidebarOpen);
  const sidebarCollapsed = useAppSelector(selectSidebarCollapsed);
  const activeModal = useAppSelector(selectActiveModal);
  const modalData = useAppSelector(selectModalData);
  const elementEditorOpen = useAppSelector(selectElementEditorOpen);
  const themeSelectorOpen = useAppSelector(selectThemeSelectorOpen);
  const containerEditorOpen = useAppSelector(selectContainerEditorOpen);
  const loading = useAppSelector(selectLoading);
  const saving = useAppSelector(selectSaving);
  const exporting = useAppSelector(selectExporting);
  const error = useAppSelector(selectError);
  const notifications = useAppSelector(selectNotifications);
  const theme = useAppSelector(selectTheme);
  const showGrid = useAppSelector(selectShowGrid);
  const showRulers = useAppSelector(selectShowRulers);
  const expandedSections = useAppSelector(selectExpandedSections);
  const expandedContainers = useAppSelector(selectExpandedContainers);
  const expandedNestedContainers = useAppSelector(
    selectExpandedNestedContainers
  );
  const unreadNotifications = useAppSelector(selectUnreadNotifications);
  const notificationCount = useAppSelector(selectNotificationCount);

  // Editor actions
  const setEditorStateData = useCallback(
    (updates: any) => {
      dispatch(setEditorState(updates));
    },
    [dispatch]
  );

  const setSelectedSectionData = useCallback(
    (sectionId: string | null) => {
      dispatch(setSelectedSection(sectionId));
      if (sectionId) {
        emitEvent(EVENT_TYPES.SECTION_UPDATE, {
          sectionId,
          updates: { selected: true },
        });
      }
    },
    [dispatch]
  );

  const setSelectedContentData = useCallback(
    (contentId: string | null) => {
      dispatch(setSelectedContent(contentId));
    },
    [dispatch]
  );

  const setEditingData = useCallback(
    (editing: boolean) => {
      dispatch(setEditing(editing));
      emitEvent(EVENT_TYPES.EDITOR_OPEN, {
        editorType: 'element',
        data: { editing },
      });
    },
    [dispatch]
  );

  const setShowPreviewData = useCallback(
    (show: boolean) => {
      dispatch(setShowPreview(show));
    },
    [dispatch]
  );

  const setZoomData = useCallback(
    (zoomLevel: number) => {
      dispatch(setZoom(zoomLevel));
    },
    [dispatch]
  );

  // Sidebar actions
  const toggleSidebarData = useCallback(() => {
    dispatch(toggleSidebar());
    emitEvent(EVENT_TYPES.SIDEBAR_TOGGLE, { collapsed: !sidebarOpen });
  }, [dispatch, sidebarOpen]);

  const setSidebarOpenData = useCallback(
    (open: boolean) => {
      dispatch(setSidebarOpen(open));
      emitEvent(EVENT_TYPES.SIDEBAR_TOGGLE, { collapsed: !open });
    },
    [dispatch]
  );

  const toggleSidebarCollapseData = useCallback(() => {
    dispatch(toggleSidebarCollapse());
    emitEvent(EVENT_TYPES.SIDEBAR_TOGGLE, { collapsed: !sidebarCollapsed });
  }, [dispatch, sidebarCollapsed]);

  const setSidebarCollapsedData = useCallback(
    (collapsed: boolean) => {
      dispatch(setSidebarCollapsed(collapsed));
      emitEvent(EVENT_TYPES.SIDEBAR_TOGGLE, { collapsed });
    },
    [dispatch]
  );

  // Modal actions
  const openModalData = useCallback(
    (modalId: string, data?: any) => {
      dispatch(openModal({ modalId, data }));
      emitEvent(EVENT_TYPES.MODAL_OPEN, { modalId, data });
    },
    [dispatch]
  );

  const closeModalData = useCallback(() => {
    const currentModal = activeModal;
    dispatch(closeModal());
    if (currentModal) {
      emitEvent(EVENT_TYPES.MODAL_CLOSE, { modalId: currentModal });
    }
  }, [dispatch, activeModal]);

  // Editor panel actions
  const toggleElementEditorData = useCallback(() => {
    dispatch(toggleElementEditor());
    emitEvent(EVENT_TYPES.EDITOR_OPEN, {
      editorType: 'element',
      data: { open: !elementEditorOpen },
    });
  }, [dispatch, elementEditorOpen]);

  const setElementEditorOpenData = useCallback(
    (open: boolean) => {
      dispatch(setElementEditorOpen(open));
      emitEvent(EVENT_TYPES.EDITOR_OPEN, {
        editorType: 'element',
        data: { open },
      });
    },
    [dispatch]
  );

  const toggleThemeSelectorData = useCallback(() => {
    dispatch(toggleThemeSelector());
  }, [dispatch]);

  const setThemeSelectorOpenData = useCallback(
    (open: boolean) => {
      dispatch(setThemeSelectorOpen(open));
    },
    [dispatch]
  );

  const toggleContainerEditorData = useCallback(() => {
    dispatch(toggleContainerEditor());
    emitEvent(EVENT_TYPES.EDITOR_OPEN, {
      editorType: 'container',
      data: { open: !containerEditorOpen },
    });
  }, [dispatch, containerEditorOpen]);

  const setContainerEditorOpenData = useCallback(
    (open: boolean) => {
      dispatch(setContainerEditorOpen(open));
      emitEvent(EVENT_TYPES.EDITOR_OPEN, {
        editorType: 'container',
        data: { open },
      });
    },
    [dispatch]
  );

  // Loading actions
  const setLoadingData = useCallback(
    (loading: boolean) => {
      dispatch(setLoading(loading));
    },
    [dispatch]
  );

  const setSavingData = useCallback(
    (saving: boolean) => {
      dispatch(setSaving(saving));
    },
    [dispatch]
  );

  const setExportingData = useCallback(
    (exporting: boolean) => {
      dispatch(setExporting(exporting));
    },
    [dispatch]
  );

  // Error actions
  const setErrorData = useCallback(
    (error: string | null) => {
      dispatch(setError(error));
    },
    [dispatch]
  );

  const clearErrorData = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Notification actions
  const addNotificationData = useCallback(
    (
      type: keyof typeof NOTIFICATION_TYPES,
      message: string,
      duration?: number
    ) => {
      dispatch(addNotification({ type, message, duration }));
      emitEvent(EVENT_TYPES.NOTIFICATION_SHOW, { type, message, duration });
    },
    [dispatch]
  );

  const removeNotificationData = useCallback(
    (id: string) => {
      dispatch(removeNotification(id));
      emitEvent(EVENT_TYPES.NOTIFICATION_HIDE, { id });
    },
    [dispatch]
  );

  const clearNotificationsData = useCallback(() => {
    dispatch(clearNotifications());
  }, [dispatch]);

  // UI preference actions
  const setThemeData = useCallback(
    (theme: 'light' | 'dark') => {
      dispatch(setTheme(theme));
    },
    [dispatch]
  );

  const setShowGridData = useCallback(
    (show: boolean) => {
      dispatch(setShowGrid(show));
    },
    [dispatch]
  );

  const setShowRulersData = useCallback(
    (show: boolean) => {
      dispatch(setShowRulers(show));
    },
    [dispatch]
  );

  // Expanded state actions
  const toggleSectionExpansionData = useCallback(
    (sectionId: string) => {
      dispatch(toggleSectionExpansion(sectionId));
    },
    [dispatch]
  );

  const setSectionExpandedData = useCallback(
    (sectionId: string, expanded: boolean) => {
      dispatch(setSectionExpanded({ sectionId, expanded }));
    },
    [dispatch]
  );

  const toggleContainerExpansionData = useCallback(
    (containerId: string) => {
      dispatch(toggleContainerExpansion(containerId));
    },
    [dispatch]
  );

  const setContainerExpandedData = useCallback(
    (containerId: string, expanded: boolean) => {
      dispatch(setContainerExpanded({ containerId, expanded }));
    },
    [dispatch]
  );

  const toggleNestedContainerExpansionData = useCallback(
    (containerId: string) => {
      dispatch(toggleNestedContainerExpansion(containerId));
    },
    [dispatch]
  );

  const setNestedContainerExpandedData = useCallback(
    (containerId: string, expanded: boolean) => {
      dispatch(setNestedContainerExpanded({ containerId, expanded }));
    },
    [dispatch]
  );

  // Helper functions
  const isSectionExpanded = useCallback(
    (sectionId: string) => {
      return expandedSections.has(sectionId);
    },
    [expandedSections]
  );

  const isContainerExpanded = useCallback(
    (containerId: string) => {
      return expandedContainers.has(containerId);
    },
    [expandedContainers]
  );

  const isNestedContainerExpanded = useCallback(
    (containerId: string) => {
      return expandedNestedContainers.has(containerId);
    },
    [expandedNestedContainers]
  );

  return {
    // State
    ui,
    editorState,
    selectedSection,
    selectedContent,
    isEditing,
    showPreview,
    zoom,
    sidebarOpen,
    sidebarCollapsed,
    activeModal,
    modalData,
    elementEditorOpen,
    themeSelectorOpen,
    containerEditorOpen,
    loading,
    saving,
    exporting,
    error,
    notifications,
    theme,
    showGrid,
    showRulers,
    expandedSections,
    expandedContainers,
    expandedNestedContainers,
    unreadNotifications,
    notificationCount,

    // Actions
    setEditorState: setEditorStateData,
    setSelectedSection: setSelectedSectionData,
    setSelectedContent: setSelectedContentData,
    setEditing: setEditingData,
    setShowPreview: setShowPreviewData,
    setZoom: setZoomData,
    toggleSidebar: toggleSidebarData,
    setSidebarOpen: setSidebarOpenData,
    toggleSidebarCollapse: toggleSidebarCollapseData,
    setSidebarCollapsed: setSidebarCollapsedData,
    openModal: openModalData,
    closeModal: closeModalData,
    toggleElementEditor: toggleElementEditorData,
    setElementEditorOpen: setElementEditorOpenData,
    toggleThemeSelector: toggleThemeSelectorData,
    setThemeSelectorOpen: setThemeSelectorOpenData,
    toggleContainerEditor: toggleContainerEditorData,
    setContainerEditorOpen: setContainerEditorOpenData,
    setLoading: setLoadingData,
    setSaving: setSavingData,
    setExporting: setExportingData,
    setError: setErrorData,
    clearError: clearErrorData,
    addNotification: addNotificationData,
    removeNotification: removeNotificationData,
    clearNotifications: clearNotificationsData,
    setTheme: setThemeData,
    setShowGrid: setShowGridData,
    setShowRulers: setShowRulersData,
    toggleSectionExpansion: toggleSectionExpansionData,
    setSectionExpanded: setSectionExpandedData,
    toggleContainerExpansion: toggleContainerExpansionData,
    setContainerExpanded: setContainerExpandedData,
    toggleNestedContainerExpansion: toggleNestedContainerExpansionData,
    setNestedContainerExpanded: setNestedContainerExpandedData,

    // Helper functions
    isSectionExpanded,
    isContainerExpanded,
    isNestedContainerExpanded,
  };
};
