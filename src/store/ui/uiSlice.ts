import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { EditorState } from '@/types';

interface UIState {
  editorState: EditorState;
  sidebarOpen: boolean;
  elementEditorOpen: boolean;
  themeSelectorOpen: boolean;
  loading: boolean;
  error: string | null;
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    timestamp: number;
  }>;
}

const initialState: UIState = {
  editorState: {
    selectedSection: null,
    selectedContent: null,
    isEditing: false,
    showPreview: true,
    zoom: 100,
  },
  sidebarOpen: true,
  elementEditorOpen: false,
  themeSelectorOpen: false,
  loading: false,
  error: null,
  notifications: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setEditorState: (state, action: PayloadAction<Partial<EditorState>>) => {
      state.editorState = { ...state.editorState, ...action.payload };
    },
    setSelectedSection: (state, action: PayloadAction<string | null>) => {
      state.editorState.selectedSection = action.payload;
      state.editorState.selectedContent = null; // Clear selected content when section changes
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
      state.editorState.zoom = action.payload;
    },
    toggleSidebar: state => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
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
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    addNotification: (
      state,
      action: PayloadAction<{
        type: 'success' | 'error' | 'warning' | 'info';
        message: string;
      }>
    ) => {
      const notification = {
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
    clearError: state => {
      state.error = null;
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
  toggleElementEditor,
  setElementEditorOpen,
  toggleThemeSelector,
  setThemeSelectorOpen,
  setLoading,
  setError,
  addNotification,
  removeNotification,
  clearNotifications,
  clearError,
} = uiSlice.actions;

export default uiSlice.reducer;
