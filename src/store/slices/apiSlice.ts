import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { EXPORT_FORMATS, STORAGE_KEYS } from '@/constants';
import { ProposalData, ProposalSection } from '@/types';

interface ApiState {
  // Data state
  proposals: ProposalData[];
  currentProposal: ProposalData | null;

  // Loading states
  loading: boolean;
  saving: boolean;
  loadingProposals: boolean;
  exporting: boolean;

  // Error state
  error: string | null;

  // Save state
  lastSaved: string | null;
  autoSaveEnabled: boolean;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';

  // Export state
  exportProgress: number;
  exportFormat: keyof typeof EXPORT_FORMATS;

  // Recent files
  recentFiles: string[];
}

const initialState: ApiState = {
  proposals: [],
  currentProposal: null,
  loading: false,
  saving: false,
  loadingProposals: false,
  exporting: false,
  error: null,
  lastSaved: null,
  autoSaveEnabled: true,
  saveStatus: 'idle',
  exportProgress: 0,
  exportFormat: 'PDF',
  recentFiles: [],
};

// Async thunks
export const loadProposal = createAsyncThunk(
  'api/loadProposal',
  async (
    {
      proposalId: _proposalId,
      data,
    }: { proposalId: string; data?: ProposalData },
    { rejectWithValue }
  ) => {
    try {
      let proposalData: ProposalData;

      if (data) {
        proposalData = data;
      } else {
        // Load from localStorage or API
        const stored = localStorage.getItem(STORAGE_KEYS.PROPOSAL);
        if (!stored) {
          // If no stored proposal, create a default one with templates
          const { loadTemplateForSection } = await import('@/templates');

          // Create default sections with templates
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

          const sections = sectionTypes.map((type, index) => {
            const template = loadTemplateForSection(type);
            return {
              id: `section-${type}-${index}`,
              title: type
                .replace(/-/g, ' ')
                .replace(/\b\w/g, l => l.toUpperCase()),
              type: type as ProposalSection['type'],
              content: template?.content || [],
              containers: template?.containers || [],
              pageStyles: template?.pageStyles,
              order: index,
              isVisible: true,
            };
          });

          proposalData = {
            id: 'proposal-default',
            title: 'Voima Proposal',
            client: '',
            sections,
            theme: {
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
            },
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
        } else {
          proposalData = JSON.parse(stored);
        }
      }

      return proposalData;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to load proposal'
      );
    }
  }
);

export const saveProposal = createAsyncThunk(
  'api/saveProposal',
  async (
    {
      proposal,
      autoSave = false,
    }: { proposal: ProposalData; autoSave?: boolean },
    { rejectWithValue }
  ) => {
    try {
      // Simulate API call - replace with actual API endpoint
      const response = await new Promise<{
        success: boolean;
        data: ProposalData;
      }>(resolve => {
        // For now, just save to localStorage
        const updatedProposal = {
          ...proposal,
          metadata: {
            ...proposal.metadata,
            updatedAt: new Date().toISOString(),
            version: proposal.metadata.version + 1,
          },
        };

        localStorage.setItem(
          STORAGE_KEYS.PROPOSAL,
          JSON.stringify(updatedProposal)
        );

        // Simulate network delay
        setTimeout(
          () => {
            resolve({ success: true, data: updatedProposal });
          },
          autoSave ? 100 : 500
        );
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to save proposal'
      );
    }
  }
);

export const loadProposals = createAsyncThunk(
  'api/loadProposals',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate loading multiple proposals
      const proposals: ProposalData[] = [];

      // Load from localStorage for now
      const stored = localStorage.getItem(STORAGE_KEYS.PROPOSAL);
      if (stored) {
        proposals.push(JSON.parse(stored));
      }

      return proposals;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to load proposals'
      );
    }
  }
);

export const deleteProposal = createAsyncThunk(
  'api/deleteProposal',
  async (proposalId: string, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));

      // Remove from localStorage
      localStorage.removeItem(STORAGE_KEYS.PROPOSAL);

      return proposalId;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to delete proposal'
      );
    }
  }
);

export const exportProposal = createAsyncThunk(
  'api/exportProposal',
  async (
    {
      proposal,
      format,
    }: { proposal: ProposalData; format: keyof typeof EXPORT_FORMATS },
    { rejectWithValue }
  ) => {
    try {
      // Import PDF export utility
      const { exportProposalToPDF } = await import('@/utils/pdfExport');

      await exportProposalToPDF(proposal, {
        format: 'A4',
        orientation: 'portrait',
        margin: 20,
        quality: 'high',
        includeMetadata: true,
        includeQRCode: false,
      });

      return { success: true, format };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to export proposal'
      );
    }
  }
);

const apiSlice = createSlice({
  name: 'api',
  initialState,
  reducers: {
    // Data actions
    setCurrentProposal: (state, action: PayloadAction<ProposalData | null>) => {
      state.currentProposal = action.payload;
    },

    updateProposal: (state, action: PayloadAction<Partial<ProposalData>>) => {
      if (state.currentProposal) {
        state.currentProposal = { ...state.currentProposal, ...action.payload };
      }
    },

    // Settings actions
    setAutoSaveEnabled: (state, action: PayloadAction<boolean>) => {
      state.autoSaveEnabled = action.payload;
    },

    setExportFormat: (
      state,
      action: PayloadAction<keyof typeof EXPORT_FORMATS>
    ) => {
      state.exportFormat = action.payload;
    },

    // Error actions
    clearError: state => {
      state.error = null;
    },

    resetSaveStatus: state => {
      state.saveStatus = 'idle';
    },

    // Recent files actions
    addRecentFile: (state, action: PayloadAction<string>) => {
      const filePath = action.payload;
      state.recentFiles = [
        filePath,
        ...state.recentFiles.filter(f => f !== filePath),
      ].slice(0, 10);
    },

    removeRecentFile: (state, action: PayloadAction<string>) => {
      state.recentFiles = state.recentFiles.filter(f => f !== action.payload);
    },

    clearRecentFiles: state => {
      state.recentFiles = [];
    },

    // Export progress
    setExportProgress: (state, action: PayloadAction<number>) => {
      state.exportProgress = Math.max(0, Math.min(100, action.payload));
    },
  },
  extraReducers: builder => {
    builder
      // Load proposal
      .addCase(loadProposal.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadProposal.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProposal = action.payload;
        state.error = null;
      })
      .addCase(loadProposal.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Save proposal
      .addCase(saveProposal.pending, state => {
        state.saving = true;
        state.saveStatus = 'saving';
        state.error = null;
      })
      .addCase(saveProposal.fulfilled, (state, action) => {
        state.saving = false;
        state.saveStatus = 'saved';
        state.currentProposal = action.payload;
        state.lastSaved = new Date().toISOString();
        state.error = null;
      })
      .addCase(saveProposal.rejected, (state, action) => {
        state.saving = false;
        state.saveStatus = 'error';
        state.error = action.payload as string;
      })

      // Load proposals
      .addCase(loadProposals.pending, state => {
        state.loadingProposals = true;
        state.error = null;
      })
      .addCase(loadProposals.fulfilled, (state, action) => {
        state.loadingProposals = false;
        state.proposals = action.payload;
        state.error = null;
      })
      .addCase(loadProposals.rejected, (state, action) => {
        state.loadingProposals = false;
        state.error = action.payload as string;
      })

      // Delete proposal
      .addCase(deleteProposal.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProposal.fulfilled, (state, action) => {
        state.loading = false;
        state.proposals = state.proposals.filter(p => p.id !== action.payload);
        if (state.currentProposal?.id === action.payload) {
          state.currentProposal = null;
        }
        state.error = null;
      })
      .addCase(deleteProposal.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Export proposal
      .addCase(exportProposal.pending, state => {
        state.exporting = true;
        state.exportProgress = 0;
        state.error = null;
      })
      .addCase(exportProposal.fulfilled, (state, _action) => {
        state.exporting = false;
        state.exportProgress = 100;
        state.error = null;
      })
      .addCase(exportProposal.rejected, (state, action) => {
        state.exporting = false;
        state.exportProgress = 0;
        state.error = action.payload as string;
      });
  },
});

export const {
  setCurrentProposal,
  updateProposal,
  setAutoSaveEnabled,
  setExportFormat,
  clearError,
  resetSaveStatus,
  addRecentFile,
  removeRecentFile,
  clearRecentFiles,
  setExportProgress,
} = apiSlice.actions;

export default apiSlice.reducer;
