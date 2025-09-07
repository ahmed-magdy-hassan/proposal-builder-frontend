'use client';

import React from 'react';

import { cn } from '@/lib/utils';

import { ImageRenderer } from './ImageRenderer';
import { TextRenderer } from './TextRenderer';

interface ImageTextRendererProps {
  content: {
    id: string;
    data: {
      image: {
        src: string;
        alt: string;
        width?: number;
        height?: number;
        caption?: string;
        alignment?: 'left' | 'center' | 'right';
      };
      text: {
        text: string;
        html?: string;
        isRichText?: boolean;
      };
      layout: 'image-left' | 'image-right' | 'image-top' | 'image-bottom';
      spacing?: number;
    };
    styles?: {
      margin?: {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
      };
      padding?: {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
      };
    };
  };
}

export function ImageTextRenderer({ content }: ImageTextRendererProps) {
  const { data, styles } = content;

  // Add null checks to prevent errors
  if (!data) {
    return <div className='text-gray-500 italic'>No content available</div>;
  }

  const { image, text, layout, spacing = 20 } = data;

  const containerStyle: React.CSSProperties = {
    margin: styles?.margin
      ? `${styles.margin.top || 0}px ${styles.margin.right || 0}px ${styles.margin.bottom || 0}px ${styles.margin.left || 0}px`
      : undefined,
    padding: styles?.padding
      ? `${styles.padding.top || 0}px ${styles.padding.right || 0}px ${styles.padding.bottom || 0}px ${styles.padding.left || 0}px`
      : undefined,
  };

  const imageContent = {
    id: `${content.id}-image`,
    data: image,
    styles: styles,
  };

  const textContent = {
    id: `${content.id}-text`,
    data: text,
    styles: styles,
  };

  if (layout === 'image-top' || layout === 'image-bottom') {
    return (
      <div className='space-y-4' style={containerStyle}>
        {layout === 'image-top' && (
          <>
            <ImageRenderer content={imageContent} />
            <TextRenderer content={textContent} />
          </>
        )}
        {layout === 'image-bottom' && (
          <>
            <TextRenderer content={textContent} />
            <ImageRenderer content={imageContent} />
          </>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-start gap-6',
        layout === 'image-left' ? 'flex-row' : 'flex-row-reverse'
      )}
      style={{ ...containerStyle, gap: `${spacing}px` }}
    >
      <div className='flex-shrink-0' style={{ maxWidth: '40%' }}>
        <ImageRenderer content={imageContent} />
      </div>
      <div className='flex-1 min-w-0'>
        <TextRenderer content={textContent} />
      </div>
    </div>
  );
}
