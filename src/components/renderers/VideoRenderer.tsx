'use client';

import React from 'react';

// import { VideoContent } from '@/types';

interface VideoRendererProps {
  content: {
    id: string;
    type: 'video';
    data: any;
    styles?: any;
  };
  isEditing?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function VideoRenderer({
  content,
  isEditing = false,
  onEdit,
  onDelete,
}: VideoRendererProps) {
  const { data } = content;
  const {
    src,
    poster,
    width,
    height,
    autoplay,
    loop,
    muted,
    controls,
    caption,
    alignment,
  } = data;

  const getAlignmentClass = () => {
    switch (alignment) {
      case 'left':
        return 'text-left';
      case 'right':
        return 'text-right';
      case 'center':
      default:
        return 'text-center';
    }
  };

  const getVideoStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {};

    if (width) styles.width = `${width}px`;
    if (height) styles.height = `${height}px`;

    return styles;
  };

  if (!src) {
    return (
      <div className='video-placeholder p-8 border-2 border-dashed border-gray-300 rounded-lg text-center text-gray-500'>
        <div className='text-4xl mb-2'>🎥</div>
        <p>No video source provided</p>
        {isEditing && (
          <button
            onClick={onEdit}
            className='mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600'
          >
            Edit Video
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`video-container ${getAlignmentClass()}`}>
      <div className='relative inline-block'>
        <video
          src={src}
          poster={poster}
          width={width}
          height={height}
          autoPlay={autoplay}
          loop={loop}
          muted={muted}
          controls={controls !== false} // Default to true unless explicitly set to false
          style={getVideoStyles()}
          className='rounded-lg shadow-lg'
        />

        {/* Edit overlay for editing mode */}
        {isEditing && (
          <div className='absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center'>
            <div className='flex space-x-2'>
              <button
                onClick={onEdit}
                className='px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600'
              >
                Edit
              </button>
              <button
                onClick={onDelete}
                className='px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600'
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>

      {caption && (
        <p className='text-sm text-gray-600 mt-2 italic'>{caption}</p>
      )}
    </div>
  );
}
