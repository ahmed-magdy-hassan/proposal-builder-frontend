'use client';

import { useProposalContext } from '@/contexts/EventDrivenProposalContext';
import { useToolbar } from '@/hooks/useToolbar';

import { ActionButtons } from './toolbar/ActionButtons';
import { ProposalHeader } from './toolbar/ProposalHeader';
import { ToolbarActions } from './toolbar/ToolbarActions';
import { ZoomControls } from './toolbar/ZoomControls';

export function Toolbar() {
  const { proposal, zoom } = useProposalContext();
  const {
    handleSave,
    handleExport,
    handlePreviewToggle,
    handleZoomIn,
    handleZoomOut,
    handleResetZoom,
    canZoomIn,
    canZoomOut,
  } = useToolbar();

  return (
    <div className='bg-white border-b border-gray-200 px-4 py-3'>
      <div className='flex items-center justify-between'>
        {/* Left Section */}
        <ProposalHeader title={proposal.title} client={proposal.client} />

        {/* Center Section - Actions */}
        <ActionButtons
          showPreview={false}
          onSave={handleSave}
          onExport={handleExport}
          onPreviewToggle={handlePreviewToggle}
        />

        {/* Right Section - Zoom & Settings */}
        <div className='flex items-center gap-1'>
          <ZoomControls
            zoom={zoom}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onResetZoom={handleResetZoom}
            canZoomIn={canZoomIn}
            canZoomOut={canZoomOut}
          />

          <ToolbarActions
            onThemeSelectorOpen={() => console.log('Theme selector opened')}
            onStructurePopoverOpen={() =>
              console.log('Structure popover opened')
            }
            onQRGeneratorOpen={() => console.log('QR generator opened')}
          />
        </div>
      </div>

      {/* TODO: Add modals for Theme Selector, Structure Popover, and QR Code Generator */}
    </div>
  );
}
