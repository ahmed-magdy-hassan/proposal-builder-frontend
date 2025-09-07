import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { UI_CONSTANTS, NOTIFICATION_TYPES } from '@/constants';
import { EditorState } from '@/types';

interface Notification {
  id: string;
  type: keyof typeof NOTIFICATION_TYPES;
  message: string;
  timestamp: number;
  duration?: number;
}

interface UIState {
  // Editor state
  editorState: EditorState;

  // Sidebar state
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;

  // Modal state
  activeModal: string | null;
  modalData: any;

  // Editor panels
  elementEditorOpen: boolean;
  themeSelectorOpen: boolean;
  containerEditorOpen: boolean;

  // Loading states
  loading: boolean;
  saving: boolean;
  exporting: boolean;

  // Error handling
  error: string | null;

  // Notifications
  notifications: Notification[];

  // UI preferences
  theme: 'light' | 'dark';
  zoom: number;
  showGrid: boolean;
  showRulers: boolean;

  // Expanded states
  expandedSections: Set<string>;
  expandedContainers: Set<string>;
  expandedNestedContainers: Set<string>;
}

const initialState: UIState = {
  // Editor state
  editorState: {
    selectedSection: null,
    selectedContent: null,
    isEditing: false,
    showPreview: true,
    zoom: 100,
  },

  // Sidebar state
  sidebarOpen: true,
  sidebarCollapsed: false,

  // Modal state
  activeModal: null,
  modalData: null,

  // Editor panels
  elementEditorOpen: false,
  themeSelectorOpen: false,
  containerEditorOpen: false,

  // Loading states
  loading: false,
  saving: false,
  exporting: false,

  // Error handling
  error: null,

  // Notifications
  notifications: [],

  // UI preferences
  theme: 'light',
  zoom: 100,
  showGrid: false,
  showRulers: false,

  // Expanded states
  expandedSections: new Set(),
  expandedContainers: new Set(),
  expandedNestedContainers: new Set(),
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Editor state actions
    setEditorState: (state, action: PayloadAction<Partial<EditorState>>) => {
      state.editorState = { ...state.editorState, ...action.payload };
    },

    setSelectedSection: (state, action: PayloadAction<string | null>) => {
      state.editorState.selectedSection = action.payload;
      state.editorState.selectedContent = null;
    },

    setSelectedContent: (state, action: PayloadAction<string | null>) => {
      state.editorState.selectedContent = action.payload;
    },

    setEditing: (state, action: PayloadAction<boolean>) => {
      state.editorState.isEditing = action.payload;
    },

    setShowPreview: (state, action: PayloadAction<boolean>) => {
      state.editorState.showPreview = action.payload;
    },

    setZoom: (state, action: PayloadAction<number>) => {
      state.editorState.zoom = Math.max(25, Math.min(200, action.payload));
    },

    // Sidebar actions
    toggleSidebar: state => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },

    toggleSidebarCollapse: state => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },

    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },

    // Modal actions
    openModal: (
      state,
      action: PayloadAction<{ modalId: string; data?: any }>
    ) => {
      state.activeModal = action.payload.modalId;
      state.modalData = action.payload.data || null;
    },

    closeModal: state => {
      state.activeModal = null;
      state.modalData = null;
    },

    // Editor panel actions
    toggleElementEditor: state => {
      state.elementEditorOpen = !state.elementEditorOpen;
    },

    setElementEditorOpen: (state, action: PayloadAction<boolean>) => {
      state.elementEditorOpen = action.payload;
    },

    toggleThemeSelector: state => {
      state.themeSelectorOpen = !state.themeSelectorOpen;
    },

    setThemeSelectorOpen: (state, action: PayloadAction<boolean>) => {
      state.themeSelectorOpen = action.payload;
    },

    toggleContainerEditor: state => {
      state.containerEditorOpen = !state.containerEditorOpen;
    },

    setContainerEditorOpen: (state, action: PayloadAction<boolean>) => {
      state.containerEditorOpen = action.payload;
    },

    // Loading actions
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setSaving: (state, action: PayloadAction<boolean>) => {
      state.saving = action.payload;
    },

    setExporting: (state, action: PayloadAction<boolean>) => {
      state.exporting = action.payload;
    },

    // Error actions
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    clearError: state => {
      state.error = null;
    },

    // Notification actions
    addNotification: (
      state,
      action: PayloadAction<{
        type: keyof typeof NOTIFICATION_TYPES;
        message: string;
        duration?: number;
      }>
    ) => {
      const notification: Notification = {
        id: `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        ...action.payload,
        timestamp: Date.now(),
      };
      state.notifications.push(notification);
    },

    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(
        n => n.id !== action.payload
      );
    },

    clearNotifications: state => {
      state.notifications = [];
    },

    // UI preference actions
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },

    setShowGrid: (state, action: PayloadAction<boolean>) => {
      state.showGrid = action.payload;
    },

    setShowRulers: (state, action: PayloadAction<boolean>) => {
      state.showRulers = action.payload;
    },

    // Expanded state actions
    toggleSectionExpansion: (state, action: PayloadAction<string>) => {
      const sectionId = action.payload;
      if (state.expandedSections.has(sectionId)) {
        state.expandedSections.delete(sectionId);
      } else {
        state.expandedSections.add(sectionId);
      }
    },

    setSectionExpanded: (
      state,
      action: PayloadAction<{ sectionId: string; expanded: boolean }>
    ) => {
      const { sectionId, expanded } = action.payload;
      if (expanded) {
        state.expandedSections.add(sectionId);
      } else {
        state.expandedSections.delete(sectionId);
      }
    },

    toggleContainerExpansion: (state, action: PayloadAction<string>) => {
      const containerId = action.payload;
      if (state.expandedContainers.has(containerId)) {
        state.expandedContainers.delete(containerId);
      } else {
        state.expandedContainers.add(containerId);
      }
    },

    setContainerExpanded: (
      state,
      action: PayloadAction<{ containerId: string; expanded: boolean }>
    ) => {
      const { containerId, expanded } = action.payload;
      if (expanded) {
        state.expandedContainers.add(containerId);
      } else {
        state.expandedContainers.delete(containerId);
      }
    },

    toggleNestedContainerExpansion: (state, action: PayloadAction<string>) => {
      const containerId = action.payload;
      if (state.expandedNestedContainers.has(containerId)) {
        state.expandedNestedContainers.delete(containerId);
      } else {
        state.expandedNestedContainers.add(containerId);
      }
    },

    setNestedContainerExpanded: (
      state,
      action: PayloadAction<{ containerId: string; expanded: boolean }>
    ) => {
      const { containerId, expanded } = action.payload;
      if (expanded) {
        state.expandedNestedContainers.add(containerId);
      } else {
        state.expandedNestedContainers.delete(containerId);
      }
    },

    // Reset actions
    resetUI: state => {
      return { ...initialState };
    },
  },
});

export const {
  setEditorState,
  setSelectedSection,
  setSelectedContent,
  setEditing,
  setShowPreview,
  setZoom,
  toggleSidebar,
  setSidebarOpen,
  toggleSidebarCollapse,
  setSidebarCollapsed,
  openModal,
  closeModal,
  toggleElementEditor,
  setElementEditorOpen,
  toggleThemeSelector,
  setThemeSelectorOpen,
  toggleContainerEditor,
  setContainerEditorOpen,
  setLoading,
  setSaving,
  setExporting,
  setError,
  clearError,
  addNotification,
  removeNotification,
  clearNotifications,
  setTheme,
  setShowGrid,
  setShowRulers,
  toggleSectionExpansion,
  setSectionExpanded,
  toggleContainerExpansion,
  setContainerExpanded,
  toggleNestedContainerExpansion,
  setNestedContainerExpanded,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
