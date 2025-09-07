import { memo } from 'react';

export const CollapsedSidebarContent = memo(function CollapsedSidebarContent() {
  return (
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
  );
});
