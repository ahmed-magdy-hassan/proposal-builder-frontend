import { X } from 'lucide-react';
import React, { useEffect } from 'react';

import { EVENT_TYPES } from '@/constants';
import { onEvent, emitEvent } from '@/events/EventBus';
import { useUI } from '@/hooks/useUI';

const ModalOverlay = ({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div
      className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
      onClick={onClose}
    >
      <div
        className='bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden'
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

const ModalHeader = ({
  title,
  onClose,
}: {
  title: string;
  onClose: () => void;
}) => (
  <div className='flex items-center justify-between p-6 border-b border-gray-200'>
    <h2 className='text-lg font-semibold text-gray-900'>{title}</h2>
    <button
      onClick={onClose}
      className='p-1 hover:bg-gray-100 rounded-full transition-colors'
    >
      <X className='w-5 h-5 text-gray-400' />
    </button>
  </div>
);

const ModalBody = ({ children }: { children: React.ReactNode }) => (
  <div className='p-6 overflow-y-auto max-h-[60vh]'>{children}</div>
);

const ModalFooter = ({ children }: { children: React.ReactNode }) => (
  <div className='flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50'>
    {children}
  </div>
);

export const ModalSystem = () => {
  const { activeModal, modalData, closeModal } = useUI();

  useEffect(() => {
    // Listen for modal events
    const unsubscribeOpen = onEvent(
      EVENT_TYPES.MODAL_OPEN,
      ({ modalId, data }) => {
        // This will be handled by the UI slice
      }
    );

    const unsubscribeClose = onEvent(EVENT_TYPES.MODAL_CLOSE, ({ modalId }) => {
      // This will be handled by the UI slice
    });

    return () => {
      unsubscribeOpen();
      unsubscribeClose();
    };
  }, []);

  if (!activeModal) return null;

  const handleClose = () => {
    closeModal();
    emitEvent(EVENT_TYPES.MODAL_CLOSE, { modalId: activeModal });
  };

  return (
    <ModalOverlay onClose={handleClose}>
      <ModalHeader title={modalData?.title || 'Modal'} onClose={handleClose} />
      <ModalBody>
        {modalData?.content || <div>Modal content goes here</div>}
      </ModalBody>
      {modalData?.footer && <ModalFooter>{modalData.footer}</ModalFooter>}
    </ModalOverlay>
  );
};

export default ModalSystem;
