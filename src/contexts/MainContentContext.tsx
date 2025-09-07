import React, {
  createContext,
  ReactNode,
  useContext,
  useRef,
  useState,
} from 'react';

import { Container, ContainerElement } from '@/types';
import { PDFPreviewRef } from '@/types/toolbar';

interface MainContentContextType {
  // Refs
  pdfPreviewRef: React.RefObject<PDFPreviewRef | null>;

  // Container editor state
  showContainerEditor: boolean;
  setShowContainerEditor: (show: boolean) => void;
  editingContainer: Container | null;
  setEditingContainer: (container: Container | null) => void;

  // Demo container state
  demoContainer: Container | null;
  setDemoContainer: (container: Container | null) => void;

  // Inline element editor state
  showInlineEditor: boolean;
  setShowInlineEditor: (show: boolean) => void;
  editingElement: ContainerElement | null;
  setEditingElement: (element: ContainerElement | null) => void;
  editingElementContainerId: string | null;
  setEditingElementContainerId: (id: string | null) => void;

  // Actions
  handleSaveContainer: (container: Container) => void;
  handleAddElement: (elementType: string) => void;
  handleDeleteElement: (containerId: string, elementId: string) => void;
  handleSaveElement: (element: ContainerElement) => void;
}

const MainContentContext = createContext<MainContentContextType | undefined>(
  undefined
);

export const MainContentProvider = ({ children }: { children: ReactNode }) => {
  const pdfPreviewRef = useRef<PDFPreviewRef>(null);
  const [showContainerEditor, setShowContainerEditor] = useState(false);
  const [editingContainer, setEditingContainer] = useState<Container | null>(
    null
  );
  const [demoContainer, setDemoContainer] = useState<Container | null>(null);
  const [showInlineEditor, setShowInlineEditor] = useState(false);
  const [editingElement, setEditingElement] = useState<ContainerElement | null>(
    null
  );
  const [editingElementContainerId, setEditingElementContainerId] = useState<
    string | null
  >(null);

  const handleSaveContainer = (container: Container) => {
    // This would need to be implemented with the proposal context
    console.log('Save container:', container);
    setShowContainerEditor(false);
    setEditingContainer(null);
  };

  const handleAddElement = (elementType: string) => {
    console.log('Adding element:', elementType);
    // This would be implemented to add elements to the container
  };

  const handleDeleteElement = (containerId: string, elementId: string) => {
    if (!demoContainer) return;

    const updatedContainer = {
      ...demoContainer,
      children: demoContainer.children.filter(el => el.id !== elementId),
    };
    setDemoContainer(updatedContainer);
  };

  const handleSaveElement = (element: ContainerElement) => {
    if (!demoContainer || !editingElementContainerId) return;

    const updatedContainer = {
      ...demoContainer,
      children: demoContainer.children.map(el =>
        el.id === element.id ? element : el
      ),
    };
    setDemoContainer(updatedContainer);
  };

  const value: MainContentContextType = {
    pdfPreviewRef,
    showContainerEditor,
    setShowContainerEditor,
    editingContainer,
    setEditingContainer,
    demoContainer,
    setDemoContainer,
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
  };

  return (
    <MainContentContext.Provider value={value}>
      {children}
    </MainContentContext.Provider>
  );
};

export const useMainContentContext = () => {
  const context = useContext(MainContentContext);
  if (context === undefined) {
    throw new Error(
      'useMainContentContext must be used within a MainContentProvider'
    );
  }
  return context;
};
