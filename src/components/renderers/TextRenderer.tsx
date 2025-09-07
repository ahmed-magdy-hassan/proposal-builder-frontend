'use client';

import React from 'react';

import { cn } from '@/lib/utils';

interface TextRendererProps {
  content: {
    id: string;
    data: {
      text: string;
      html?: string;
      isRichText?: boolean;
    };
    styles?: {
      fontSize?: number;
      fontFamily?: string;
      fontWeight?: 'normal' | 'bold' | 'lighter' | 'bolder' | number;
      fontStyle?: 'normal' | 'italic' | 'oblique';
      textDecoration?: 'none' | 'underline' | 'line-through';
      textAlign?: 'left' | 'center' | 'right' | 'justify';
      color?: string;
      backgroundColor?: string;
      lineHeight?: number;
      letterSpacing?: number;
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

export function TextRenderer({ content }: TextRendererProps) {
  const { data, styles } = content;

  // Add null checks to prevent errors
  if (!data) {
    return <div className='text-gray-500 italic'>No content available</div>;
  }

  const textStyle: React.CSSProperties = {
    fontSize: styles?.fontSize ? `${styles.fontSize}px` : undefined,
    fontFamily: styles?.fontFamily,
    fontWeight: styles?.fontWeight,
    fontStyle: styles?.fontStyle,
    textDecoration: styles?.textDecoration,
    textAlign: styles?.textAlign,
    color: styles?.color,
    backgroundColor: styles?.backgroundColor,
    lineHeight: styles?.lineHeight,
    letterSpacing: styles?.letterSpacing
      ? `${styles.letterSpacing}px`
      : undefined,
    margin: styles?.margin
      ? `${styles.margin.top || 0}px ${styles.margin.right || 0}px ${styles.margin.bottom || 0}px ${styles.margin.left || 0}px`
      : undefined,
    padding: styles?.padding
      ? `${styles.padding.top || 0}px ${styles.padding.right || 0}px ${styles.padding.bottom || 0}px ${styles.padding.left || 0}px`
      : undefined,
  };

  if (data.isRichText && (data.html || data.text)) {
    return (
      <div
        className='prose prose-sm max-w-none'
        style={textStyle}
        dangerouslySetInnerHTML={{ __html: data.html || data.text }}
      />
    );
  }

  return (
    <div
      className={cn(
        // Remove hardcoded text-gray-900 to allow color inheritance
        styles?.fontSize && styles.fontSize <= 14 ? 'text-sm' : '',
        styles?.fontSize && styles.fontSize >= 18 ? 'text-lg' : '',
        styles?.fontSize && styles.fontSize >= 24 ? 'text-xl' : '',
        styles?.fontSize && styles.fontSize >= 32 ? 'text-2xl' : '',
        styles?.fontWeight === 'bold' ? 'font-bold' : '',
        styles?.fontStyle === 'italic' ? 'italic' : '',
        styles?.textDecoration === 'underline' ? 'underline' : '',
        styles?.textDecoration === 'line-through' ? 'line-through' : ''
      )}
      style={textStyle}
    >
      {data.text}
    </div>
  );
}
