import { createContext, ReactNode, useContext, useState } from 'react';

interface LayoutContextType {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;
  showElementEditor: boolean;
  setShowElementEditor: (show: boolean) => void;
  editingElement: {
    sectionId: string;
    containerId: string;
    elementId: string;
  } | null;
  setEditingElement: (
    element: {
      sectionId: string;
      containerId: string;
      elementId: string;
    } | null
  ) => void;
  handleEditElement: (
    sectionId: string,
    containerId: string,
    elementId: string
  ) => void;
  handleCloseElementEditor: () => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showElementEditor, setShowElementEditor] = useState(false);
  const [editingElement, setEditingElement] = useState<{
    sectionId: string;
    containerId: string;
    elementId: string;
  } | null>(null);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleEditElement = (
    sectionId: string,
    containerId: string,
    elementId: string
  ) => {
    setEditingElement({ sectionId, containerId, elementId });
    setShowElementEditor(true);
  };

  const handleCloseElementEditor = () => {
    setEditingElement(null);
    setShowElementEditor(false);
  };

  const value: LayoutContextType = {
    sidebarCollapsed,
    setSidebarCollapsed,
    toggleSidebar,
    showElementEditor,
    setShowElementEditor,
    editingElement,
    setEditingElement,
    handleEditElement,
    handleCloseElementEditor,
  };

  return (
    <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>
  );
};

export const useLayoutContext = () => {
  const context = useContext(LayoutContext);
  if (context === undefined) {
    throw new Error('useLayoutContext must be used within a LayoutProvider');
  }
  return context;
};
