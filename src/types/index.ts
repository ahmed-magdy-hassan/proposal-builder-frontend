// Re-export all types from their respective modules
export * from './api';
export * from './proposal';
export * from './toolbar';
export * from './ui';

// Additional types that might be needed
export interface PDFExportOptions {
  format: 'A4' | 'A3' | 'Letter' | 'Legal';
  orientation: 'portrait' | 'landscape';
  margin: number;
  quality: 'draft' | 'normal' | 'high' | 'print';
  includeMetadata: boolean;
  includeQRCode: boolean;
  qrCodeData?: string;
}

export interface PageStyles {
  background?: any;
  padding?: any;
  margin?: any;
  width?: string | number;
  height?: string | number;
  minHeight?: string | number;
  maxHeight?: string | number;

  // Background styling properties
  backgroundType?: 'solid' | 'gradient' | 'image';
  backgroundColor?: string;
  backgroundImage?: {
    url: string;
    size?: string;
    position?: string;
    opacity?: number;
  };
  backgroundPosition?: string;
  textColor?: string;
  gradient?: {
    type: 'linear' | 'radial';
    direction?: string;
    stops: Array<{
      color: string;
      position: number;
    }>;
  };
}
