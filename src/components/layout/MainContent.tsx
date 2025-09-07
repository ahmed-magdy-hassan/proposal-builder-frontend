'use client';

import { useEffect } from 'react';

import { useProposalContext } from '@/contexts/EventDrivenProposalContext';
import { useMainContentContext } from '@/contexts/MainContentContext';

import { ContainerEditor } from '../editors/ContainerEditor';
import { InlineElementEditor } from '../editors/InlineElementEditor';
import { PDFPreview } from '../shared/PDFPreview';

export function MainContent() {
  const { proposal, selectedSection } = useProposalContext();
  const {
    pdfPreviewRef,
    showContainerEditor,
    setShowContainerEditor,
    editingContainer,
    setEditingContainer,
    showInlineEditor,
    setShowInlineEditor,
    editingElement,
    setEditingElement,
    editingElementContainerId,
    setEditingElementContainerId,
    handleSaveContainer,
    handleAddElement,
    handleDeleteElement,
    handleSaveElement,
  } = useMainContentContext();

  // Handle scroll to section when selectedSection changes (only when not from scroll detection)
  useEffect(() => {
    if (selectedSection && pdfPreviewRef.current) {
      // Small delay to ensure the PDF preview is rendered
      setTimeout(() => {
        pdfPreviewRef.current?.scrollToSection(selectedSection!);
      }, 100);
    }
  }, [selectedSection]);

  const currentSection = proposal.sections.find(
    section => section.id === selectedSection
  );

  return (
    <div className='flex h-full bg-gray-50'>
      {/* PDF Preview - Full Width */}
      <div className='flex-1'>
        <PDFPreview ref={pdfPreviewRef} />
      </div>

      {/* Empty State */}
      {!currentSection && (
        <div className='flex-1 flex items-center justify-center'>
          <div className='text-center'>
            <div className='w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center'>
              <svg
                className='w-8 h-8 text-gray-400'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                />
              </svg>
            </div>
            <h3 className='text-lg font-medium text-gray-900 mb-2'>
              Select a Section
            </h3>
            <p className='text-gray-500'>
              Choose a section from the sidebar to start editing your proposal.
            </p>
          </div>
        </div>
      )}

      {/* Container Editor Modal */}
      {showContainerEditor && editingContainer && (
        <ContainerEditor
          container={editingContainer}
          isOpen={showContainerEditor}
          onClose={() => {
            setShowContainerEditor(false);
            setEditingContainer(null);
          }}
          onSave={handleSaveContainer}
          onAddElement={handleAddElement}
        />
      )}

      {/* Inline Element Editor Modal */}
      {showInlineEditor && editingElement && (
        <InlineElementEditor
          element={editingElement}
          isOpen={showInlineEditor}
          onClose={() => {
            setShowInlineEditor(false);
            setEditingElement(null);
            setEditingElementContainerId(null);
          }}
          onSave={handleSaveElement}
          onDelete={() => {
            if (editingElementContainerId && editingElement) {
              handleDeleteElement(editingElementContainerId, editingElement.id);
            }
            setShowInlineEditor(false);
            setEditingElement(null);
            setEditingElementContainerId(null);
          }}
        />
      )}
    </div>
  );
}
