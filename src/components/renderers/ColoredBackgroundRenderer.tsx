'use client';

import React from 'react';

import { cn } from '@/lib/utils';

import { TextRenderer } from './TextRenderer';

interface ColoredBackgroundRendererProps {
  content: {
    id: string;
    data: {
      backgroundColor?: string;
      textColor?: string;
      text?: {
        text: string;
        html?: string;
        isRichText?: boolean;
      };
      padding?: number | string;
      borderRadius?: number;
      backgroundType?: 'solid' | 'gradient' | 'image';
      gradient?: {
        type: 'linear' | 'radial';
        direction?: string;
        stops: Array<{ color: string; position: number }>;
      };
      backgroundImage?: {
        url: string;
        opacity?: number;
        position?: string;
        size?: string;
      };
      textAlign?: string;
      minHeight?: string;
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

export function ColoredBackgroundRenderer({
  content,
}: ColoredBackgroundRendererProps) {
  const { data, styles } = content;

  // Add null checks to prevent errors
  if (!data) {
    return <div className='text-gray-500 italic'>No content available</div>;
  }

  const {
    backgroundColor,
    textColor,
    text,
    padding = 20,
    borderRadius = 8,
    backgroundType = 'solid',
    gradient,
    backgroundImage,
    textAlign,
    minHeight,
  } = data;

  const containerStyle: React.CSSProperties = {
    margin: styles?.margin
      ? `${styles.margin.top || 0}px ${styles.margin.right || 0}px ${styles.margin.bottom || 0}px ${styles.margin.left || 0}px`
      : undefined,
    padding: styles?.padding
      ? `${styles.padding.top || 0}px ${styles.padding.right || 0}px ${styles.padding.bottom || 0}px ${styles.padding.left || 0}px`
      : undefined,
  };

  const backgroundStyle: React.CSSProperties = {
    color: textColor || '#ffffff',
    padding: typeof padding === 'string' ? padding : `${padding}px`,
    borderRadius: `${borderRadius}px`,
    textAlign: textAlign as any,
    minHeight: minHeight,
  };

  // Handle different background types
  if (backgroundType === 'gradient' && gradient) {
    const stops = gradient.stops
      .map(stop => `${stop.color} ${stop.position}%`)
      .join(', ');
    if (gradient.type === 'linear') {
      backgroundStyle.background = `linear-gradient(${gradient.direction || '135deg'}, ${stops})`;
    } else if (gradient.type === 'radial') {
      backgroundStyle.background = `radial-gradient(circle, ${stops})`;
    }
  } else if (backgroundType === 'image' && backgroundImage) {
    backgroundStyle.backgroundImage = `url(${backgroundImage.url})`;
    backgroundStyle.backgroundSize = backgroundImage.size || 'cover';
    backgroundStyle.backgroundPosition = backgroundImage.position || 'center';
    if (backgroundImage.opacity !== undefined) {
      backgroundStyle.opacity = backgroundImage.opacity;
    }
  } else {
    backgroundStyle.backgroundColor = backgroundColor || '#3b82f6';
  }

  // Render nested content if it exists
  const renderNestedContent = () => {
    if (content.content && Array.isArray(content.content)) {
      return content.content.map((nestedContent: any) => {
        switch (nestedContent.type) {
          case 'text':
            return (
              <TextRenderer key={nestedContent.id} content={nestedContent} />
            );
          default:
            return null;
        }
      });
    }
    return null;
  };

  return (
    <div style={containerStyle}>
      <div style={backgroundStyle}>
        {text && (
          <TextRenderer
            content={{
              id: `${content.id}-text`,
              data: text,
              styles: {
                ...styles,
                color: textColor || '#ffffff',
              },
            }}
          />
        )}
        {renderNestedContent()}
      </div>
    </div>
  );
}
