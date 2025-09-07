'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { useProposalContext } from '@/contexts/EventDrivenProposalContext';
import { cn } from '@/lib/utils';

import { ElementToolbar } from './sidebar/ElementToolbar';
import { SectionList } from './sidebar/SectionList';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onEditElement: (
    sectionId: string,
    containerId: string,
    elementId: string
  ) => void;
}

export function Sidebar({ collapsed, onToggle, onEditElement }: SidebarProps) {
  const {
    selectedSection,
    setSelectedSection,
    expandedSections,
    toggleSectionExpansion,
    expandedContainers,
    toggleContainerExpansion,
  } = useProposalContext();

  const handleSectionSelect = (sectionId: string) => {
    setSelectedSection(sectionId);
  };

  const handleToggleSection = (sectionId: string) => {
    toggleSectionExpansion(sectionId);
  };

  const handleToggleContainer = (containerId: string) => {
    toggleContainerExpansion(containerId);
  };

  return (
    <div
      className={cn(
        'flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300',
        collapsed ? 'w-16' : 'w-80'
      )}
    >
      {/* Header */}
      <div className='flex items-center justify-between p-4 border-b border-gray-200'>
        {!collapsed && (
          <h2 className='text-lg font-semibold text-gray-900'>
            Proposal Builder
          </h2>
        )}
        <button
          onClick={onToggle}
          className='p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors'
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Content */}
      <div className='flex-1 overflow-y-auto'>
        {!collapsed ? (
          <div className='p-4 space-y-6'>
            <SectionList
              selectedSection={selectedSection}
              onSectionSelect={handleSectionSelect}
              expandedSections={expandedSections}
              onToggleSection={handleToggleSection}
              expandedContainers={expandedContainers}
              onToggleContainer={handleToggleContainer}
              onEditElement={onEditElement}
            />

            <div className='border-t border-gray-200 pt-6'>
              <ElementToolbar
                selectedSection={selectedSection}
                onEditElement={onEditElement}
              />
            </div>
          </div>
        ) : (
          <div className='p-2 space-y-4'>
            {/* Collapsed view - just icons */}
            <div className='flex flex-col items-center space-y-2'>
              <div className='w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center'>
                <span className='text-blue-600 text-sm font-medium'>P</span>
              </div>
              <div className='w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center'>
                <span className='text-gray-600 text-sm font-medium'>E</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
