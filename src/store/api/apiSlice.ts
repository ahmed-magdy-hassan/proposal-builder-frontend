import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

import { ProposalData } from '@/types';

interface ApiState {
  proposals: ProposalData[];
  currentProposal: ProposalData | null;
  loading: boolean;
  error: string | null;
  lastSaved: string | null;
  autoSaveEnabled: boolean;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
}

interface SaveProposalPayload {
  proposal: ProposalData;
  autoSave?: boolean;
}

interface LoadProposalPayload {
  proposalId: string;
  data?: ProposalData;
}

const initialState: ApiState = {
  proposals: [],
  currentProposal: null,
  loading: false,
  error: null,
  lastSaved: null,
  autoSaveEnabled: true,
  saveStatus: 'idle',
};

// Async thunks for API operations
export const saveProposal = createAsyncThunk(
  'api/saveProposal',
  async (
    { proposal, autoSave = false }: SaveProposalPayload,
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

        localStorage.setItem('voima-proposal', JSON.stringify(updatedProposal));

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

export const loadProposal = createAsyncThunk(
  'api/loadProposal',
  async ({ data }: LoadProposalPayload, { rejectWithValue }) => {
    try {
      let proposalData: ProposalData;

      if (data) {
        proposalData = data;
      } else {
        // Load from localStorage or API
        const stored = localStorage.getItem('voima-proposal');
        if (!stored) {
          throw new Error('No proposal found');
        }
        proposalData = JSON.parse(stored);
      }

      return proposalData;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to load proposal'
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
      const stored = localStorage.getItem('voima-proposal');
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
      localStorage.removeItem('voima-proposal');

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
  async (proposal: ProposalData, { rejectWithValue }) => {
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

      return { success: true };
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
    setCurrentProposal: (state, action: PayloadAction<ProposalData | null>) => {
      state.currentProposal = action.payload;
    },
    updateProposal: (state, action: PayloadAction<Partial<ProposalData>>) => {
      if (state.currentProposal) {
        state.currentProposal = { ...state.currentProposal, ...action.payload };
      }
    },
    setAutoSaveEnabled: (state, action: PayloadAction<boolean>) => {
      state.autoSaveEnabled = action.payload;
    },
    clearError: state => {
      state.error = null;
    },
    resetSaveStatus: state => {
      state.saveStatus = 'idle';
    },
  },
  extraReducers: builder => {
    builder
      // Save proposal
      .addCase(saveProposal.pending, state => {
        state.loading = true;
        state.saveStatus = 'saving';
        state.error = null;
      })
      .addCase(saveProposal.fulfilled, (state, action) => {
        state.loading = false;
        state.saveStatus = 'saved';
        state.currentProposal = action.payload;
        state.lastSaved = new Date().toISOString();
        state.error = null;
      })
      .addCase(saveProposal.rejected, (state, action) => {
        state.loading = false;
        state.saveStatus = 'error';
        state.error = action.payload as string;
      })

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

      // Load proposals
      .addCase(loadProposals.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadProposals.fulfilled, (state, action) => {
        state.loading = false;
        state.proposals = action.payload;
        state.error = null;
      })
      .addCase(loadProposals.rejected, (state, action) => {
        state.loading = false;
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
        state.loading = true;
        state.error = null;
      })
      .addCase(exportProposal.fulfilled, state => {
        state.loading = false;
        state.error = null;
      })
      .addCase(exportProposal.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setCurrentProposal,
  updateProposal,
  setAutoSaveEnabled,
  clearError,
  resetSaveStatus,
} = apiSlice.actions;

export default apiSlice.reducer;
