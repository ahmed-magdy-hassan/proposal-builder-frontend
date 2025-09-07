import {
  BACKGROUND_TYPES,
  CONTAINER_LAYOUTS,
  DIVIDER_STYLES,
  ELEMENT_TYPES,
  GRADIENT_TYPES,
  SECTION_TYPES,
  TEXT_ALIGNMENT,
} from '@/constants';

import { PageStyles } from './index';

// Base types
export type SectionType = (typeof SECTION_TYPES)[keyof typeof SECTION_TYPES];
export type ElementType = (typeof ELEMENT_TYPES)[keyof typeof ELEMENT_TYPES];
export type ContainerLayout =
  (typeof CONTAINER_LAYOUTS)[keyof typeof CONTAINER_LAYOUTS];
export type TextAlignment =
  (typeof TEXT_ALIGNMENT)[keyof typeof TEXT_ALIGNMENT];
export type BackgroundType =
  (typeof BACKGROUND_TYPES)[keyof typeof BACKGROUND_TYPES];
export type GradientType = (typeof GRADIENT_TYPES)[keyof typeof GRADIENT_TYPES];
export type DividerStyle = (typeof DIVIDER_STYLES)[keyof typeof DIVIDER_STYLES];

// Color types
export interface Color {
  r: number;
  g: number;
  b: number;
  a?: number;
}

export interface GradientStop {
  color: Color;
  position: number;
}

export interface Gradient {
  type: GradientType;
  direction?: number;
  stops: GradientStop[];
}

// Background types
export interface Background {
  type: BackgroundType;
  color?: Color;
  gradient?: Gradient;
  image?: {
    url: string;
    position: 'center' | 'top' | 'bottom' | 'left' | 'right';
    size: 'cover' | 'contain' | 'auto';
    repeat: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
  };
}

// Typography types
export interface Typography {
  fontFamily: string;
  fontSize: number;
  fontWeight:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
  fontStyle: 'normal' | 'italic';
  lineHeight: number;
  letterSpacing: number;
  textDecoration: 'none' | 'underline' | 'line-through';
  textTransform: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
}

// Spacing types
export interface Spacing {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Margin extends Spacing {}
export interface Padding extends Spacing {}

// Border types
export interface Border {
  width: number;
  style:
    | 'solid'
    | 'dashed'
    | 'dotted'
    | 'double'
    | 'groove'
    | 'ridge'
    | 'inset'
    | 'outset';
  color: Color;
  radius?: number;
}

// Shadow types
export interface Shadow {
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: Color;
  inset?: boolean;
}

// Animation types
export interface Animation {
  duration: number;
  easing: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';
  delay?: number;
  iterationCount?: number | 'infinite';
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
}

// Container element types
export interface ContainerElement {
  id: string;
  type: ElementType;
  content: string;
  order: number;
  styles: Record<string, any>;
  sectionId: string;
  containerId: string;
  elementId: string;
  isVisible: boolean;
  metadata?: Record<string, any>;
  data?: Record<string, any>; // Add data property for element-specific data
  children?: ContainerElement[]; // Add children property for nested containers
}

// Container styles interface
export interface ContainerStyles {
  backgroundColor?: string;
  padding?: Partial<Padding>;
  margin?: Partial<Margin>;
  border?: Border;
  borderRadius?: number;
  width?: string | number;
  height?: string | number;
  minHeight?: string | number;
  maxHeight?: string | number;
  display?: 'block' | 'flex' | 'grid' | 'inline-block';
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justifyContent?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';
  gap?: number;
  gridTemplateColumns?: string;
  gridTemplateRows?: string;
  gridGap?: number;
}

// Container types
export interface Container {
  id: string;
  type: 'container';
  columns: number;
  layout: ContainerLayout;
  order: number;
  children: ContainerElement[];
  styles: ContainerStyles;
  isVisible: boolean;
  metadata?: Record<string, any>;
  sectionId?: string; // Add sectionId property
  containerId?: string; // Add containerId property
  columnWidths?: number[]; // Add columnWidths property for custom layouts
}

// Section content types
export interface SectionContent {
  id: string;
  type:
    | 'text'
    | 'image'
    | 'video'
    | 'table'
    | 'spacer'
    | 'divider'
    | 'container'
    | 'colored-background'
    | 'image-text';
  content: string;
  order: number;
  data?: Record<string, any>; // Add data property for content-specific data
  styles: {
    typography?: Typography;
    color?: Color;
    background?: Background;
    padding?: Padding;
    margin?: Margin;
    border?: Border;
    borderRadius?: number;
    boxShadow?: Shadow;
    textAlign?: TextAlignment;
    width?: string | number;
    height?: string | number;
    minWidth?: string | number;
    minHeight?: string | number;
    maxWidth?: string | number;
    maxHeight?: string | number;
    display?: 'block' | 'inline' | 'inline-block' | 'flex' | 'grid' | 'none';
    position?: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
    zIndex?: number;
    opacity?: number;
    transform?: string;
    transition?: string;
    animation?: Animation;
  };
  isVisible: boolean;
  metadata?: Record<string, any>;
  // For container content
  containers?: Container[];
}

// Section types
export interface ProposalSection {
  id: string;
  title: string;
  type: SectionType;
  content: SectionContent[];
  containers?: Container[]; // Add containers property
  order: number;
  isVisible: boolean;
  pageStyles?: PageStyles;
  metadata?: Record<string, any>;
}

// Theme types
export interface ProposalTheme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    textSecondary: string;
    success?: string;
    warning?: string;
    error?: string;
    info?: string;
  };
  fonts: {
    heading: string;
    body: string;
    caption: string;
  };
  spacing: {
    section: number;
    paragraph: number;
    heading: number;
  };
  borderRadius?: number;
  boxShadow?: string;
  metadata?: Record<string, any>;
}

// Proposal metadata
export interface ProposalMetadata {
  author: string;
  createdAt: string;
  updatedAt: string;
  version: number;
  keywords: string[];
  description?: string;
  tags?: string[];
  category?: string;
  status?: 'draft' | 'review' | 'approved' | 'published';
  lastModifiedBy?: string;
  collaborators?: string[];
  comments?: string[];
  attachments?: string[];
}

// Proposal settings
export interface ProposalSettings {
  autoSave: boolean;
  language: string;
  showPageNumbers: boolean;
  showWatermark: boolean;
  pageSize?: 'A4' | 'A3' | 'Letter' | 'Legal';
  orientation?: 'portrait' | 'landscape';
  margin?: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  header?: {
    enabled: boolean;
    content: string;
    height: number;
  };
  footer?: {
    enabled: boolean;
    content: string;
    height: number;
  };
  watermark?: {
    enabled: boolean;
    text: string;
    opacity: number;
    position:
      | 'center'
      | 'top-left'
      | 'top-right'
      | 'bottom-left'
      | 'bottom-right';
  };
}

// Main proposal data structure
export interface ProposalData {
  id: string;
  title: string;
  client: string;
  sections: ProposalSection[];
  theme: ProposalTheme;
  metadata: ProposalMetadata;
  settings: ProposalSettings;
}

// Template types
export interface ProposalTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  data: ProposalData;
  isPublic: boolean;
  author: string;
  createdAt: string;
  updatedAt: string;
  downloads: number;
  rating: number;
  tags: string[];
}

// Export options
export interface ExportOptions {
  format: 'pdf' | 'docx' | 'html';
  quality: 'draft' | 'normal' | 'high' | 'print';
  includeMetadata: boolean;
  includeComments: boolean;
  includeWatermark: boolean;
  pageRange?: {
    start: number;
    end: number;
  };
  customStyles?: Record<string, any>;
}

// Import/Export data
export interface ProposalExportData {
  version: string;
  exportedAt: string;
  data: ProposalData;
  options: ExportOptions;
}

// Search and filter types
export interface ProposalSearchFilters {
  query?: string;
  author?: string;
  category?: string;
  tags?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
  status?: ProposalMetadata['status'];
}

// Collaboration types
export interface ProposalCollaborator {
  id: string;
  email: string;
  name: string;
  role: 'viewer' | 'editor' | 'admin';
  permissions: {
    canEdit: boolean;
    canDelete: boolean;
    canShare: boolean;
    canExport: boolean;
  };
  joinedAt: string;
  lastActive: string;
}

// Comment types
export interface ProposalComment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  sectionId?: string;
  containerId?: string;
  elementId?: string;
  position?: {
    x: number;
    y: number;
  };
  isResolved: boolean;
  replies?: ProposalComment[];
}

// Version control types
export interface ProposalVersion {
  id: string;
  version: number;
  createdAt: string;
  author: string;
  changes: string[];
  data: ProposalData;
  isAutoSave: boolean;
}

// Analytics types
export interface ProposalAnalytics {
  views: number;
  downloads: number;
  shares: number;
  lastViewed: string;
  averageViewTime: number;
  mostViewedSections: string[];
  userEngagement: {
    clicks: number;
    scrolls: number;
    interactions: number;
  };
}
