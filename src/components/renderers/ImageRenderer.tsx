'use client';

import React from 'react';

import { cn } from '@/lib/utils';

interface ImageRendererProps {
  content: {
    id: string;
    data: {
      src: string;
      alt: string;
      width?: number;
      height?: number;
      caption?: string;
      alignment?: 'left' | 'center' | 'right';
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

export function ImageRenderer({ content }: ImageRendererProps) {
  const { data, styles } = content;

  const containerStyle: React.CSSProperties = {
    margin: styles?.margin
      ? `${styles.margin.top || 0}px ${styles.margin.right || 0}px ${styles.margin.bottom || 0}px ${styles.margin.left || 0}px`
      : undefined,
    padding: styles?.padding
      ? `${styles.padding.top || 0}px ${styles.padding.right || 0}px ${styles.padding.bottom || 0}px ${styles.padding.left || 0}px`
      : undefined,
  };

  const imageStyle: React.CSSProperties = {
    width: data.width ? `${data.width}px` : '100%',
    height: data.height ? `${data.height}px` : 'auto',
    maxWidth: '100%',
  };

  if (!data.src) {
    return (
      <div
        className={cn(
          'flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50',
          data.alignment === 'left' ? 'justify-start' : '',
          data.alignment === 'center' ? 'justify-center' : '',
          data.alignment === 'right' ? 'justify-end' : ''
        )}
        style={{ ...containerStyle, minHeight: '200px' }}
      >
        <div className='text-center text-gray-500'>
          <svg
            className='w-12 h-12 mx-auto mb-2 text-gray-400'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
            />
          </svg>
          <p className='text-sm'>No image selected</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col',
        data.alignment === 'left' ? 'items-start' : '',
        data.alignment === 'center' ? 'items-center' : '',
        data.alignment === 'right' ? 'items-end' : ''
      )}
      style={containerStyle}
    >
      <img
        src={data.src}
        alt={data.alt}
        style={imageStyle}
        className='rounded-lg shadow-sm'
        onError={e => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }}
      />
      {data.caption && (
        <p className='text-sm text-gray-600 mt-2 text-center italic'>
          {data.caption}
        </p>
      )}
    </div>
  );
}
