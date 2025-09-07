'use client';

import React from 'react';

interface DividerRendererProps {
  content: {
    id: string;
    data: {
      style: 'solid' | 'dashed' | 'dotted';
      color: string;
      thickness: number;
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

export function DividerRenderer({ content }: DividerRendererProps) {
  const { data, styles } = content;
  const { style, color, thickness } = data;

  const containerStyle: React.CSSProperties = {
    margin: styles?.margin
      ? `${styles.margin.top || 0}px ${styles.margin.right || 0}px ${styles.margin.bottom || 0}px ${styles.margin.left || 0}px`
      : undefined,
    padding: styles?.padding
      ? `${styles.padding.top || 0}px ${styles.padding.right || 0}px ${styles.padding.bottom || 0}px ${styles.padding.left || 0}px`
      : undefined,
  };

  const dividerStyle: React.CSSProperties = {
    borderTop: `${thickness}px ${style} ${color}`,
    borderBottom: 'none',
    borderLeft: 'none',
    borderRight: 'none',
    width: '100%',
  };

  return (
    <div style={containerStyle}>
      <hr style={dividerStyle} />
    </div>
  );
}
