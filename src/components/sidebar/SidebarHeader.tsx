import { ChevronLeft, ChevronRight } from 'lucide-react';
import { memo } from 'react';

import { SidebarHeaderProps } from '@/types/toolbar';

export const SidebarHeader = memo(function SidebarHeader({
  collapsed,
  onToggle,
}: SidebarHeaderProps) {
  return (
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
  );
});
