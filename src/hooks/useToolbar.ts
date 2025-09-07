import { useCallback } from 'react';

import { UI_CONSTANTS } from '@/constants';
import { useProposalContext } from '@/contexts/EventDrivenProposalContext';

export function useToolbar() {
  const {
    proposal,
    showPreview,
    setShowPreview,
    zoom,
    setZoom,
    saveProposal,
    exportProposal,
  } = useProposalContext();

  // TODO: Implement theme selector, QR generator, and structure popover as modals
  // const [showThemeSelector, setShowThemeSelector] = useState(false);
  // const [showQRGenerator, setShowQRGenerator] = useState(false);
  // const [showStructurePopover, setShowStructurePopover] = useState(false);

  const handleSave = useCallback(() => {
    saveProposal(proposal);
  }, [proposal, saveProposal]);

  const handleExport = useCallback(async () => {
    try {
      console.log('Starting PDF export...');
      console.log('Proposal sections:', proposal.sections.length);
      console.log(
        'Visible sections:',
        proposal.sections.filter(s => s.isVisible).length
      );

      // Check if sections have content
      proposal.sections.forEach((section, index) => {
        console.log(`Section ${index}: ${section.title}`, {
          id: section.id,
          contentLength: section.content.length,
          isVisible: section.isVisible,
          content: section.content,
        });
      });

      await exportProposal(proposal, 'pdf');
    } catch (error) {
      console.error('Error exporting PDF:', error);
    }
  }, [proposal, exportProposal]);

  const handlePreviewToggle = useCallback(() => {
    setShowPreview(!showPreview);
  }, [showPreview, setShowPreview]);

  const handleZoomIn = useCallback(() => {
    setZoom(Math.min(zoom + UI_CONSTANTS.ZOOM.STEP, UI_CONSTANTS.ZOOM.MAX));
  }, [zoom, setZoom]);

  const handleZoomOut = useCallback(() => {
    setZoom(Math.max(zoom - UI_CONSTANTS.ZOOM.STEP, UI_CONSTANTS.ZOOM.MIN));
  }, [zoom, setZoom]);

  const handleResetZoom = useCallback(() => {
    setZoom(UI_CONSTANTS.ZOOM.DEFAULT);
  }, [setZoom]);

  // TODO: Implement theme change logic
  // const handleThemeChange = useCallback((theme: any) => {
  //   // Update the proposal theme
  //   // This would need to be implemented in the context
  //   console.log('Theme changed:', theme);
  // }, []);

  return {
    // Actions
    handleSave,
    handleExport,
    handlePreviewToggle,
    handleZoomIn,
    handleZoomOut,
    handleResetZoom,

    // Computed values
    canZoomIn: zoom < UI_CONSTANTS.ZOOM.MAX,
    canZoomOut: zoom > UI_CONSTANTS.ZOOM.MIN,
  };
}
