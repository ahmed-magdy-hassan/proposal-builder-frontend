import { Download, Eye, Save } from 'lucide-react';
import { memo } from 'react';

import { cn } from '@/lib/utils';
import { ActionButtonsProps } from '@/types/toolbar';

export const ActionButtons = memo(function ActionButtons({
  showPreview,
  onSave,
  onExport,
  onPreviewToggle,
}: ActionButtonsProps) {
  return (
    <div className='flex items-center gap-1'>
      <button
        onClick={onSave}
        className='flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors'
        title='Save proposal'
      >
        <Save size={16} />
        Save
      </button>

      <button
        onClick={onExport}
        className='flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors'
        title='Export as PDF'
      >
        <Download size={16} />
        Export PDF
      </button>

      <div className='w-px h-6 bg-gray-300 mx-2' />

      <button
        onClick={onPreviewToggle}
        className={cn(
          'flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
          showPreview
            ? 'text-blue-700 bg-blue-50 border border-blue-200'
            : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
        )}
        title={showPreview ? 'Exit preview mode' : 'Enter preview mode'}
      >
        <Eye size={16} />
        Preview
      </button>
    </div>
  );
});
