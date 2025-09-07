// Toolbar component types
export interface ZoomControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  canZoomIn: boolean;
  canZoomOut: boolean;
}

export interface ActionButtonsProps {
  showPreview: boolean;
  onSave: () => void;
  onExport: () => void;
  onPreviewToggle: () => void;
}

export interface ToolbarActionsProps {
  onThemeSelectorOpen: () => void;
  onStructurePopoverOpen: () => void;
  onQRGeneratorOpen: () => void;
}

export interface ProposalHeaderProps {
  title: string;
  client: string;
}

// Sidebar component types
export interface SidebarHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

export interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onEditElement: (
    sectionId: string,
    containerId: string,
    elementId: string
  ) => void;
}

// Element editor types
export interface ElementEditorProps {
  element: {
    sectionId: string;
    containerId: string;
    elementId: string;
  };
  onCancel: () => void;
}

export interface ElementEditorState {
  text: string;
  isRichText: boolean;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageCaption: string;
  videoSrc: string;
  videoTitle: string;
  videoWidth: number;
  videoHeight: number;
  tableHeaders: string[];
  tableRows: string[][];
  spacerHeight: number;
  dividerStyle: string;
  dividerColor: string;
  dividerThickness: number;
  fontSize: number;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  color: string;
  backgroundColor: string;
  padding: number;
  margin: number;
}

// PDF Preview types
export interface PDFPreviewRef {
  scrollToSection: (sectionId: string) => void;
}

export interface PDFPageProps {
  section: any; // TODO: Replace with proper ProposalSection type
  setSectionRef: (sectionId: string, element: HTMLDivElement | null) => void;
}
