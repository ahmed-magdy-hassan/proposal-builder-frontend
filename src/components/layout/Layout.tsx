'use client';

import React from 'react';

import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import ModalSystem from '@/components/ui/ModalSystem';
import NotificationSystem from '@/components/ui/NotificationSystem';
import { EventDrivenProposalProvider } from '@/contexts/EventDrivenProposalContext';
import { LayoutProvider, useLayoutContext } from '@/contexts/LayoutContext';
import { MainContentProvider } from '@/contexts/MainContentContext';
import { cn } from '@/lib/utils';

import ElementEditorSidebar from '../editors/ElementEditorSidebar';
import { Sidebar } from '../Sidebar';
import { Toolbar } from '../Toolbar';

import { MainContent } from './MainContent';

interface LayoutProps {
  children?: React.ReactNode;
}

function LayoutContent() {
  const {
    sidebarCollapsed,
    showElementEditor,
    editingElement,
    toggleSidebar,
    handleEditElement,
    handleCloseElementEditor,
  } = useLayoutContext();

  return (
    <div className='flex h-screen bg-gray-50'>
      {/* Sidebar */}
      <div
        className={cn(
          'transition-all duration-300 ease-in-out bg-white border-r border-gray-200 shadow-sm',
          sidebarCollapsed ? 'w-16' : 'w-80'
        )}
      >
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={toggleSidebar}
          onEditElement={handleEditElement}
        />
      </div>

      {/* Element Editor Sidebar */}
      {showElementEditor && editingElement && (
        <ElementEditorSidebar
          element={editingElement}
          onCancel={handleCloseElementEditor}
        />
      )}

      {/* Main Content Area */}
      <div className='flex-1 flex flex-col overflow-hidden'>
        {/* Toolbar */}
        <Toolbar />

        {/* Main Content */}
        <div className='flex-1 overflow-hidden'>
          <MainContent />
        </div>
      </div>

      {/* Global UI Systems */}
      <NotificationSystem />
      <ModalSystem />
    </div>
  );
}

export function Layout({ children: _children }: LayoutProps) {
  return (
    <ErrorBoundary>
      <EventDrivenProposalProvider>
        <LayoutProvider>
          <MainContentProvider>
            <LayoutContent />
          </MainContentProvider>
        </LayoutProvider>
      </EventDrivenProposalProvider>
    </ErrorBoundary>
  );
}
