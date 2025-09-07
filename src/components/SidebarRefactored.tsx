'use client';

import { useProposalContext } from '@/contexts/EventDrivenProposalContext';
import { cn } from '@/lib/utils';
import { SidebarProps } from '@/types/toolbar';

import { CollapsedSidebarContent } from './sidebar/CollapsedSidebarContent';
import { ElementToolbar } from './sidebar/ElementToolbar';
import { SectionList } from './sidebar/SectionList';
import { SidebarHeader } from './sidebar/SidebarHeader';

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
      <SidebarHeader collapsed={collapsed} onToggle={onToggle} />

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
          <CollapsedSidebarContent />
        )}
      </div>
    </div>
  );
}
