import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { enableMapSet } from 'immer';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  createTransform,
  persistReducer,
  persistStore,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

// Enable Immer MapSet plugin
enableMapSet();

// Import slices
import apiReducer from './slices/apiSlice';
import proposalReducer from './slices/proposalSlice';
import uiReducer from './slices/uiSlice';

// Custom transform to handle Set serialization
const SetTransform = createTransform(
  // Transform state on its way to being serialized and persisted
  (inboundState: any) => {
    if (inboundState && typeof inboundState === 'object') {
      const transformedState = { ...inboundState };
      // Convert Sets to arrays for serialization
      if (transformedState.expandedSections instanceof Set) {
        transformedState.expandedSections = Array.from(
          transformedState.expandedSections
        );
      }
      if (transformedState.expandedContainers instanceof Set) {
        transformedState.expandedContainers = Array.from(
          transformedState.expandedContainers
        );
      }
      if (transformedState.expandedNestedContainers instanceof Set) {
        transformedState.expandedNestedContainers = Array.from(
          transformedState.expandedNestedContainers
        );
      }
      return transformedState;
    }
    return inboundState;
  },
  // Transform state being rehydrated
  (outboundState: any) => {
    if (outboundState && typeof outboundState === 'object') {
      const transformedState = { ...outboundState };
      // Convert arrays back to Sets
      if (Array.isArray(transformedState.expandedSections)) {
        transformedState.expandedSections = new Set(
          transformedState.expandedSections
        );
      }
      if (Array.isArray(transformedState.expandedContainers)) {
        transformedState.expandedContainers = new Set(
          transformedState.expandedContainers
        );
      }
      if (Array.isArray(transformedState.expandedNestedContainers)) {
        transformedState.expandedNestedContainers = new Set(
          transformedState.expandedNestedContainers
        );
      }
      return transformedState;
    }
    return outboundState;
  },
  // Only apply this transform to the UI slice
  { whitelist: ['ui'] }
);

// Persist config
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['ui', 'api'], // Persist UI and API state
  blacklist: ['proposal'], // Don't persist proposal data to avoid conflicts
  transforms: [SetTransform],
};

// Combine reducers
const rootReducer = combineReducers({
  proposal: proposalReducer,
  ui: uiReducer,
  api: apiReducer,
});

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer as any
) as any;

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        ignoredActionsPaths: ['meta.arg', 'payload.timestamp'],
        ignoredPaths: [
          'items.dates',
          'ui.expandedSections',
          'ui.expandedContainers',
          'ui.expandedNestedContainers',
        ],
      },
      immutableCheck: {
        ignoredPaths: [
          'ui.expandedSections',
          'ui.expandedContainers',
          'ui.expandedNestedContainers',
        ],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

// Create persistor
export const persistor = persistStore(store);

// Export types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Export selectors
export * from './selectors';

// Export store and persistor
export { store as default };
