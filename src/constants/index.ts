// Application constants
export const APP_CONFIG = {
  NAME: 'Voima Proposal Builder',
  VERSION: '1.0.0',
  AUTO_SAVE_DELAY: 2000,
  DEBOUNCE_DELAY: 100,
  MAX_RECENT_FILES: 10,
} as const;

// Re-export UI constants from ui.ts
export * from './ui';

// Element Types
export const ELEMENT_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video',
  TABLE: 'table',
  SPACER: 'spacer',
  DIVIDER: 'divider',
  CONTAINER: 'container',
  IMAGE_TEXT: 'image-text',
  COLORED_BACKGROUND: 'colored-background',
} as const;

// Section Types
export const SECTION_TYPES = {
  COVER_PAGE: 'cover-page',
  INTRODUCTION: 'introduction',
  WHO_WE_ARE: 'who-we-are',
  SIMILAR_PROJECTS: 'similar-projects',
  CLIENT_PROJECT_OVERVIEW: 'client-project-overview',
  GOALS_OBJECTIVES: 'goals-objectives',
  TARGET_AUDIENCE: 'target-audience',
  DEVELOPMENT_SCOPE: 'development-scope',
  PROJECT_PLAN_PHASES: 'project-plan-phases',
  PROJECT_TIMELINE_INVESTMENT: 'project-timeline-investment',
  INVESTMENT_TABLE: 'investment-table',
  WEBSITE_PAYMENT: 'website-payment',
  ROLES_RESPONSIBILITIES: 'roles-responsibilities',
} as const;

// Container Layouts
export const CONTAINER_LAYOUTS = {
  EQUAL: 'equal',
  FIXED: 'fixed',
  FLEXIBLE: 'flexible',
  CUSTOM: 'custom',
} as const;

// Text Alignment
export const TEXT_ALIGNMENT = {
  LEFT: 'left',
  CENTER: 'center',
  RIGHT: 'right',
  JUSTIFY: 'justify',
} as const;

// Background Types
export const BACKGROUND_TYPES = {
  SOLID: 'solid',
  GRADIENT: 'gradient',
  IMAGE: 'image',
} as const;

// Gradient Types
export const GRADIENT_TYPES = {
  LINEAR: 'linear',
  RADIAL: 'radial',
} as const;

// Divider Styles
export const DIVIDER_STYLES = {
  SOLID: 'solid',
  DASHED: 'dashed',
  DOTTED: 'dotted',
} as const;

// Export Types
export const EXPORT_FORMATS = {
  PDF: 'pdf',
  DOCX: 'docx',
  HTML: 'html',
} as const;

// PDF Settings
export const PDF_SETTINGS = {
  FORMAT: 'A4',
  ORIENTATION: 'portrait',
  MARGIN: 20,
  QUALITY: 'high',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  PROPOSAL: 'voima-proposal',
  SETTINGS: 'voima-settings',
  RECENT_FILES: 'voima-recent-files',
  THEME: 'voima-theme',
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  PROPOSALS: '/api/proposals',
  TEMPLATES: '/api/templates',
  EXPORT: '/api/export',
  SAVE: '/api/save',
} as const;

// Event Types
export const EVENT_TYPES = {
  // UI Events
  SIDEBAR_TOGGLE: 'sidebar:toggle',
  MODAL_OPEN: 'modal:open',
  MODAL_CLOSE: 'modal:close',
  NOTIFICATION_SHOW: 'notification:show',
  NOTIFICATION_HIDE: 'notification:hide',

  // Proposal Events
  PROPOSAL_LOAD: 'proposal:load',
  PROPOSAL_SAVE: 'proposal:save',
  PROPOSAL_EXPORT: 'proposal:export',
  SECTION_ADD: 'section:add',
  SECTION_UPDATE: 'section:update',
  SECTION_DELETE: 'section:delete',
  SECTION_REORDER: 'section:reorder',

  // Container Events
  CONTAINER_ADD: 'container:add',
  CONTAINER_UPDATE: 'container:update',
  CONTAINER_DELETE: 'container:delete',
  CONTAINER_REORDER: 'container:reorder',

  // Element Events
  ELEMENT_ADD: 'element:add',
  ELEMENT_UPDATE: 'element:update',
  ELEMENT_DELETE: 'element:delete',
  ELEMENT_REORDER: 'element:reorder',
  ELEMENT_EDIT: 'element:edit',

  // Editor Events
  EDITOR_OPEN: 'editor:open',
  EDITOR_CLOSE: 'editor:close',
  EDITOR_SAVE: 'editor:save',
  EDITOR_CANCEL: 'editor:cancel',
} as const;

// Notification Types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
} as const;

// Theme Colors
export const THEME_COLORS = {
  PRIMARY: '#3B82F6',
  SECONDARY: '#8B5CF6',
  ACCENT: '#F59E0B',
  SUCCESS: '#10B981',
  WARNING: '#F59E0B',
  ERROR: '#EF4444',
  INFO: '#3B82F6',
} as const;

// Font Families
export const FONT_FAMILIES = {
  SANS: 'Inter',
  SERIF: 'Georgia',
  MONO: 'Fira Code',
} as const;
