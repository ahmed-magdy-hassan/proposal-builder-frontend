import { Layers, Palette, QrCode, Settings, Share2 } from 'lucide-react';
import { memo } from 'react';

import { ToolbarActionsProps } from '@/types/toolbar';

export const ToolbarActions = memo(function ToolbarActions({
  onThemeSelectorOpen,
  onStructurePopoverOpen,
  onQRGeneratorOpen,
}: ToolbarActionsProps) {
  return (
    <div className='flex items-center gap-1'>
      <div className='w-px h-6 bg-gray-300 mx-2' />

      <button
        onClick={onThemeSelectorOpen}
        className='p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
        title='Theme settings'
      >
        <Palette size={16} />
      </button>

      <button
        onClick={onStructurePopoverOpen}
        className='p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
        title='Page structure'
      >
        <Layers size={16} />
      </button>

      <button
        onClick={onQRGeneratorOpen}
        className='p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
        title='Generate QR code'
      >
        <QrCode size={16} />
      </button>

      <button
        className='p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
        title='Settings'
      >
        <Settings size={16} />
      </button>

      <button
        className='p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
        title='Share'
      >
        <Share2 size={16} />
      </button>
    </div>
  );
});
