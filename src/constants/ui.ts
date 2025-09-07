// UI Constants
export const UI_CONSTANTS = {
  // Zoom settings
  ZOOM: {
    MIN: 50,
    MAX: 200,
    DEFAULT: 100,
    STEP: 10,
  },

  // Page dimensions (A4)
  PAGE: {
    WIDTH: '210mm',
    HEIGHT: '297mm',
    PADDING: '20mm',
  },

  // Sidebar
  SIDEBAR: {
    WIDTH: 320, // 80 * 4 (w-80)
    COLLAPSED_WIDTH: 64, // 16 * 4 (w-16)
  },

  // Debounce timings
  DEBOUNCE: {
    LIVE_UPDATE: 100,
    SEARCH: 300,
    AUTO_SAVE: 2000,
  },

  // Animation durations
  ANIMATION: {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500,
  },

  // Intersection observer settings
  INTERSECTION_OBSERVER: {
    ROOT_MARGIN: '-20% 0px -20% 0px',
    THRESHOLDS: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
  },

  // Default values
  DEFAULTS: {
    FONT_SIZE: 16,
    TEXT_ALIGN: 'left' as const,
    COLOR: '#000000',
    BACKGROUND_COLOR: '#ffffff',
    PADDING: 0,
    MARGIN: 0,
    IMAGE_WIDTH: 300,
    IMAGE_HEIGHT: 200,
    VIDEO_WIDTH: 560,
    VIDEO_HEIGHT: 315,
    SPACER_HEIGHT: 20,
    DIVIDER_STYLE: 'solid',
    DIVIDER_COLOR: '#000000',
    DIVIDER_THICKNESS: 1,
  },

  // Table defaults
  TABLE: {
    DEFAULT_HEADERS: ['Column 1', 'Column 2'],
    DEFAULT_ROWS: [['Row 1 Col 1', 'Row 1 Col 2']],
  },
} as const;

// Element types
export const ELEMENT_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video',
  TABLE: 'table',
  SPACER: 'spacer',
  DIVIDER: 'divider',
  CONTAINER: 'container',
} as const;

// Background types
export const BACKGROUND_TYPES = {
  SOLID: 'solid',
  GRADIENT: 'gradient',
  IMAGE: 'image',
} as const;

// Gradient types
export const GRADIENT_TYPES = {
  LINEAR: 'linear',
  RADIAL: 'radial',
} as const;

// Background positions
export const BACKGROUND_POSITIONS = {
  TOP: 'top',
  BOTTOM: 'bottom',
  CENTER: 'center',
  FULL: 'full',
} as const;

// Text align options
export const TEXT_ALIGN_OPTIONS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
  { value: 'justify', label: 'Justify' },
] as const;

// Divider styles
export const DIVIDER_STYLES = [
  { value: 'solid', label: 'Solid' },
  { value: 'dashed', label: 'Dashed' },
  { value: 'dotted', label: 'Dotted' },
  { value: 'double', label: 'Double' },
] as const;
