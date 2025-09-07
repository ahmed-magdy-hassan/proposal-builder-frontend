import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { memo } from 'react';

import { ZoomControlsProps } from '@/types/toolbar';

export const ZoomControls = memo(function ZoomControls({
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  canZoomIn,
  canZoomOut,
}: ZoomControlsProps) {
  return (
    <div className='flex items-center gap-1 bg-gray-100 rounded-lg p-1'>
      <button
        onClick={onZoomOut}
        className='p-1 rounded hover:bg-gray-200 transition-colors'
        disabled={!canZoomOut}
        title='Zoom out'
      >
        <ZoomOut size={16} />
      </button>

      <span className='px-2 py-1 text-sm font-medium text-gray-700 min-w-[3rem] text-center'>
        {zoom}%
      </span>

      <button
        onClick={onZoomIn}
        className='p-1 rounded hover:bg-gray-200 transition-colors'
        disabled={!canZoomIn}
        title='Zoom in'
      >
        <ZoomIn size={16} />
      </button>

      <button
        onClick={onResetZoom}
        className='p-1 rounded hover:bg-gray-200 transition-colors'
        title='Reset zoom'
      >
        <RotateCcw size={16} />
      </button>
    </div>
  );
});
