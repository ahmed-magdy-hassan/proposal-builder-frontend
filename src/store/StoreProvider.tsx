'use client';

import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import LoadingSystem from '@/components/ui/LoadingSystem';
import { EVENT_TYPES } from '@/constants';
import { emitEvent } from '@/events/EventBus';

import { useAppDispatch, useAppSelector } from './hooks';
import { selectSections } from './selectors';
import { loadProposal } from './slices/apiSlice';
import { setSelectedSection } from './slices/uiSlice';

import { persistor, store } from './index';

// Inner component that has access to Redux
const StoreProviderContent = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  const sections = useAppSelector(selectSections);

  useEffect(() => {
    // Load initial proposal data
    const loadInitialData = async () => {
      try {
        await dispatch(
          loadProposal({
            proposalId: 'default',
            data: undefined,
          })
        ).unwrap();

        // Select first section by default
        if (sections.length > 0) {
          dispatch(setSelectedSection(sections[0].id));
          emitEvent(EVENT_TYPES.SECTION_UPDATE, {
            sectionId: sections[0].id,
            updates: { selected: true },
          });
        }
      } catch (error) {
        console.error('Failed to load initial proposal:', error);
        emitEvent(EVENT_TYPES.NOTIFICATION_SHOW, {
          type: 'error',
          message: 'Failed to load proposal data',
          duration: 5000,
        });
      }
    };

    loadInitialData();
  }, [dispatch, sections.length]);

  return (
    <>
      {children}
      <LoadingSystem />
    </>
  );
};

// Main provider component
export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingSystem />} persistor={persistor}>
        <StoreProviderContent>{children}</StoreProviderContent>
      </PersistGate>
    </Provider>
  );
};

export default StoreProvider;
