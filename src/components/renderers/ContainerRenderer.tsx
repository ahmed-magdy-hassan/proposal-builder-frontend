'use client';

import React from 'react';

import { Container, ContainerElement, ContainerStyles } from '@/types';

import { ColoredBackgroundRenderer } from './ColoredBackgroundRenderer';
import { DividerRenderer } from './DividerRenderer';
import { ImageRenderer } from './ImageRenderer';
import { ImageTextRenderer } from './ImageTextRenderer';
import { SpacerRenderer } from './SpacerRenderer';
import { TableRenderer } from './TableRenderer';
import { TextRenderer } from './TextRenderer';
// import { VideoRenderer } from './VideoRenderer' // TODO: Implement VideoRenderer

interface ContainerRendererProps {
  container: Container;
  isEditing?: boolean;
  onEdit?: (containerId: string) => void;
  onAddElement?: (containerId: string, elementType: string) => void;
  onEditElement?: (containerId: string, elementId: string) => void;
  onDeleteElement?: (containerId: string, elementId: string) => void;
}

export function ContainerRenderer({
  container,
  isEditing = false,
  onEdit,
  onAddElement,
  onEditElement,
  onDeleteElement,
}: ContainerRendererProps) {
  const getContainerStyles = (): React.CSSProperties => {
    if (!container.styles) return {};

    const styles: React.CSSProperties = {};

    if (container.styles.backgroundColor) {
      styles.backgroundColor = container.styles.backgroundColor;
    }

    if (container.styles.padding) {
      const padding = container.styles.padding;
      styles.padding = `${padding.top || 0}px ${padding.right || 0}px ${padding.bottom || 0}px ${padding.left || 0}px`;
    }

    if (container.styles.margin) {
      const margin = container.styles.margin;
      styles.margin = `${margin.top || 0}px ${margin.right || 0}px ${margin.bottom || 0}px ${margin.left || 0}px`;
    }

    if (container.styles.borderRadius) {
      styles.borderRadius = `${container.styles.borderRadius}px`;
    }

    if (container.styles.border) {
      const border = container.styles.border;
      styles.border = `${border.width || 1}px ${border.style || 'solid'} ${border.color || '#000000'}`;
    }

    if (container.styles.minHeight) {
      styles.minHeight = `${container.styles.minHeight}px`;
    }

    if (container.styles.display) {
      styles.display = container.styles.display;
    }

    if (container.styles.flexDirection) {
      styles.flexDirection = container.styles.flexDirection;
    }

    if (container.styles.justifyContent) {
      styles.justifyContent = container.styles.justifyContent;
    }

    if (container.styles.alignItems) {
      styles.alignItems = container.styles.alignItems;
    }

    if (container.styles.gap) {
      styles.gap = `${container.styles.gap}px`;
    }

    return styles;
  };

  // Removed unused getColumnStyles function

  const getResponsiveColumnStyles = (
    columnIndex: number
  ): React.CSSProperties => {
    const styles: React.CSSProperties = {};

    // Desktop styles
    if (container.layout === 'custom' && container.columnWidths) {
      styles.width = `${container.columnWidths[columnIndex] || 100 / container.columns}%`;
    } else {
      styles.width = `${100 / container.columns}%`;
    }

    styles.padding = '0 8px';

    return styles;
  };

  const renderElement = (element: ContainerElement) => {
    if (!element || !element.type) {
      console.warn('Invalid element:', element);
      return null;
    }

    const elementProps = {
      content: element,
      isEditing,
      onEdit: onEditElement
        ? () => onEditElement(container.id, element.id)
        : undefined,
      onDelete: onDeleteElement
        ? () => onDeleteElement(container.id, element.id)
        : undefined,
    };

    // Wrap element in a container with hover effects and edit controls
    const ElementWrapper = ({ children }: { children: React.ReactNode }) => {
      if (!isEditing) {
        return <>{children}</>;
      }

      return (
        <div className='relative group element-wrapper'>
          {/* Hover overlay with edit controls */}
          <div className='absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-200 rounded-lg pointer-events-none z-10' />

          {/* Edit controls - visible on hover */}
          <div className='absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20 pointer-events-auto'>
            <div className='flex space-x-1'>
              <button
                onClick={e => {
                  e.stopPropagation();
                  onEditElement?.(container.id, element.id);
                }}
                className='p-1.5 bg-white border border-gray-300 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 transition-colors'
                title='Edit element'
              >
                <svg
                  className='w-3 h-3 text-gray-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                  />
                </svg>
              </button>

              <button
                onClick={e => {
                  e.stopPropagation();
                  onDeleteElement?.(container.id, element.id);
                }}
                className='p-1.5 bg-white border border-gray-300 rounded shadow-sm hover:bg-red-50 hover:border-red-300 transition-colors'
                title='Delete element'
              >
                <svg
                  className='w-3 h-3 text-gray-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Element type indicator */}
          <div className='absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20'>
            <div className='px-2 py-1 bg-gray-800 text-white text-xs rounded shadow-sm'>
              {getElementTypeLabel(element.type)}
            </div>
          </div>

          {/* Drag handle */}
          <div className='absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20'>
            <div className='w-2 h-8 bg-gray-400 rounded cursor-move hover:bg-gray-500 transition-colors' />
          </div>

          {children}
        </div>
      );
    };

    const getElementTypeLabel = (type: string): string => {
      switch (type) {
        case 'text':
          return 'Text';
        case 'image':
          return 'Image';
        case 'video':
          return 'Video';
        case 'table':
          return 'Table';
        case 'spacer':
          return 'Spacer';
        case 'divider':
          return 'Divider';
        case 'image-text':
          return 'Image + Text';
        case 'colored-background':
          return 'Background';
        case 'container':
          return 'Container';
        default:
          return type;
      }
    };

    try {
      let elementComponent: React.ReactNode;

      switch (element.type) {
        case 'text':
          elementComponent = (
            <TextRenderer
              key={element.id}
              {...elementProps}
              content={{
                ...element,
                data: element.data as {
                  text: string;
                  html?: string;
                  isRichText?: boolean;
                },
              }}
            />
          );
          break;
        case 'image':
          elementComponent = (
            <ImageRenderer
              key={element.id}
              {...elementProps}
              content={{
                ...element,
                data: element.data as {
                  src: string;
                  alt: string;
                  width?: number;
                  height?: number;
                  caption?: string;
                  alignment?: 'left' | 'center' | 'right';
                },
              }}
            />
          );
          break;
        case 'table':
          elementComponent = (
            <TableRenderer
              key={element.id}
              {...elementProps}
              content={{
                ...element,
                data: element.data as {
                  headers: string[];
                  rows: (string | number)[][];
                  hasSubtotal?: boolean;
                  hasTotal?: boolean;
                  subtotalRow?: number;
                  totalRow?: number;
                  currency?: string;
                },
              }}
            />
          );
          break;
        case 'image-text':
          elementComponent = (
            <ImageTextRenderer
              key={element.id}
              {...elementProps}
              content={{
                ...element,
                data: element.data as {
                  image: {
                    src: string;
                    alt: string;
                    width?: number;
                    height?: number;
                    caption?: string;
                    alignment?: 'left' | 'center' | 'right';
                  };
                  text: { text: string; html?: string; isRichText?: boolean };
                  layout:
                    | 'image-left'
                    | 'image-right'
                    | 'image-top'
                    | 'image-bottom';
                  spacing?: number;
                },
              }}
            />
          );
          break;
        case 'colored-background':
          elementComponent = (
            <ColoredBackgroundRenderer
              key={element.id}
              {...elementProps}
              content={{
                ...element,
                data: element.data as {
                  text: { text: string; html?: string; isRichText?: boolean };
                  backgroundColor?: string;
                  textColor?: string;
                  padding?: number;
                  borderRadius?: number;
                  textAlign?: 'left' | 'center' | 'right';
                  minHeight?: string;
                  backgroundType?: 'solid' | 'gradient';
                  gradient?: {
                    type: 'linear' | 'radial';
                    direction?: string;
                    stops: { color: string; position: number }[];
                  };
                },
              }}
            />
          );
          break;
        case 'spacer':
          elementComponent = (
            <SpacerRenderer
              key={element.id}
              {...elementProps}
              content={{ ...element, data: element.data as { height: number } }}
            />
          );
          break;
        case 'divider':
          elementComponent = (
            <DividerRenderer
              key={element.id}
              {...elementProps}
              content={{
                ...element,
                data: element.data as {
                  style: 'solid' | 'dashed' | 'dotted';
                  color: string;
                  thickness: number;
                },
              }}
            />
          );
          break;
        case 'video':
          // TODO: Implement VideoRenderer
          elementComponent = (
            <div
              key={element.id}
              className='video-placeholder p-8 border-2 border-dashed border-gray-300 rounded-lg text-center text-gray-500'
            >
              <div className='text-4xl mb-2'>🎥</div>
              <p>Video element (renderer not implemented yet)</p>
            </div>
          );
          break;
        case 'container':
          // Nested container - create a proper Container object
          const nestedContainer: Container = {
            id: element.id,
            type: 'container',
            columns: 1, // Default to 1 column for nested containers
            layout: 'equal',
            children: element.children || [],
            styles: (element.styles as ContainerStyles) || {
              backgroundColor: '#f8f9fa',
              padding: { top: 20, right: 20, bottom: 20, left: 20 },
            },
            order: element.order,
            isVisible: element.isVisible || true,
          };

          elementComponent = (
            <ContainerRenderer
              key={element.id}
              container={nestedContainer}
              isEditing={isEditing}
              onEdit={onEdit}
              onAddElement={onAddElement}
              onEditElement={onEditElement}
              onDeleteElement={onDeleteElement}
            />
          );
          break;
        default:
          console.warn('Unknown element type:', element.type);
          elementComponent = (
            <div
              key={element.id}
              className='text-red-500 text-sm p-2 bg-red-50 rounded'
            >
              Unknown element type: {element.type}
            </div>
          );
      }

      // Wrap the element with hover controls
      return <ElementWrapper>{elementComponent}</ElementWrapper>;
    } catch (error) {
      console.error('Error rendering element:', error, element);
      return (
        <ElementWrapper>
          <div
            key={element.id}
            className='text-red-500 text-sm p-2 bg-red-50 rounded'
          >
            Error rendering element: {element.type}
          </div>
        </ElementWrapper>
      );
    }
  };

  const distributeElementsToColumns = () => {
    const elementsPerColumn = Math.ceil(
      container.children.length / container.columns
    );
    const columns: ContainerElement[][] = Array.from(
      { length: container.columns },
      () => []
    );

    container.children
      .slice()
      .sort((a, b) => a.order - b.order)
      .forEach((element, index) => {
        const columnIndex = Math.floor(index / elementsPerColumn);
        if (columnIndex < container.columns) {
          columns[columnIndex].push(element);
        }
      });

    return columns;
  };

  const columns = distributeElementsToColumns();

  const getResponsiveColumnClasses = (): string => {
    const baseClasses = 'column';

    // Mobile: Stack all columns vertically
    const mobileClasses = 'w-full mb-4';

    // Tablet: 2 columns max, stack if more than 2
    const tabletClasses = container.columns <= 2 ? 'md:w-1/2' : 'md:w-full';

    // Desktop: Use original column layout
    let desktopClasses = '';
    if (container.columns === 1) {
      desktopClasses = 'lg:w-full';
    } else if (container.columns === 2) {
      desktopClasses = 'lg:w-1/2';
    } else if (container.columns === 3) {
      desktopClasses = 'lg:w-1/3';
    }

    return `${baseClasses} ${mobileClasses} ${tabletClasses} ${desktopClasses}`;
  };

  return (
    <div
      className={`container-renderer ${isEditing ? 'editing' : ''}`}
      style={getContainerStyles()}
      onClick={isEditing && onEdit ? () => onEdit(container.id) : undefined}
    >
      <div className='flex flex-wrap -mx-2'>
        {columns.map((columnElements, columnIndex) => (
          <div
            key={columnIndex}
            className={getResponsiveColumnClasses()}
            style={getResponsiveColumnStyles(columnIndex)}
          >
            <div className='space-y-4'>
              {columnElements.map(element => (
                <div key={element.id}>{renderElement(element)}</div>
              ))}

              {/* Add element button for editing mode */}
              {isEditing && onAddElement && (
                <div className='add-element-btn'>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      onAddElement(container.id, 'text');
                    }}
                    className='w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors'
                  >
                    + Add Element
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
