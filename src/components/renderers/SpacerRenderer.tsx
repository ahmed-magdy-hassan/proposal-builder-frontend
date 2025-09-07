'use client';

import React from 'react';

interface SpacerRendererProps {
  content: {
    id: string;
    data: {
      height: number;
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

export function SpacerRenderer({ content }: SpacerRendererProps) {
  const { data, styles } = content;
  const { height } = data;

  const containerStyle: React.CSSProperties = {
    margin: styles?.margin
      ? `${styles.margin.top || 0}px ${styles.margin.right || 0}px ${styles.margin.bottom || 0}px ${styles.margin.left || 0}px`
      : undefined,
    padding: styles?.padding
      ? `${styles.padding.top || 0}px ${styles.padding.right || 0}px ${styles.padding.bottom || 0}px ${styles.padding.left || 0}px`
      : undefined,
    height: `${height}px`,
  };

  return <div style={containerStyle} />;
}
