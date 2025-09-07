'use client';

import React, { memo } from 'react';

import { ContainerRenderer } from '@/components/renderers/ContainerRenderer';
import { DividerRenderer } from '@/components/renderers/DividerRenderer';
import { ImageRenderer } from '@/components/renderers/ImageRenderer';
import { SpacerRenderer } from '@/components/renderers/SpacerRenderer';
import { TableRenderer } from '@/components/renderers/TableRenderer';
import { TextRenderer } from '@/components/renderers/TextRenderer';
import { Container, ProposalSection, SectionContent } from '@/types';

interface SectionRendererProps {
  section: ProposalSection;
}

export const SectionRenderer = memo(function SectionRenderer({
  section,
}: SectionRendererProps) {
  const getPageStyle = () => {
    if (!section.pageStyles) return {};

    const styles: React.CSSProperties = {};

    // Background styles
    if (section.pageStyles.background) {
      const background = section.pageStyles.background;
      if (background.type === 'solid' && background.color) {
        styles.backgroundColor = `rgba(${background.color.r}, ${background.color.g}, ${background.color.b}, ${background.color.a || 1})`;
      } else if (background.type === 'gradient' && background.gradient) {
        const gradient = background.gradient;
        const stops = gradient.stops
          .map(
            (stop: any) =>
              `rgba(${stop.color.r}, ${stop.color.g}, ${stop.color.b}, ${stop.color.a || 1}) ${stop.position}%`
          )
          .join(', ');
        if (gradient.type === 'linear') {
          styles.background = `linear-gradient(${gradient.direction || '135deg'}, ${stops})`;
        } else if (gradient.type === 'radial') {
          styles.background = `radial-gradient(circle, ${stops})`;
        }
      } else if (background.type === 'image' && background.image) {
        const bgImage = background.image;
        styles.backgroundImage = `url(${bgImage.url})`;
        styles.backgroundSize = bgImage.size || 'cover';
        styles.backgroundPosition = bgImage.position || 'center';
        styles.backgroundRepeat = bgImage.repeat || 'no-repeat';
      }
    }

    // Text color is now applied directly to the container

    // Padding
    if (section.pageStyles.padding) {
      const padding = section.pageStyles.padding;
      styles.padding = `${padding.top || 0}px ${padding.right || 0}px ${padding.bottom || 0}px ${padding.left || 0}px`;
    }

    // Margin
    if (section.pageStyles.margin) {
      const margin = section.pageStyles.margin;
      styles.margin = `${margin.top || 0}px ${margin.right || 0}px ${margin.bottom || 0}px ${margin.left || 0}px`;
    }

    return styles;
  };

  const getBackgroundPositionClass = () => {
    if (!section.pageStyles?.background?.image?.position) return '';

    switch (section.pageStyles.background.image.position) {
      case 'top':
        return 'bg-top';
      case 'bottom':
        return 'bg-bottom';
      case 'center':
        return 'bg-center';
      default:
        return '';
    }
  };

  const renderContent = (content: SectionContent) => {
    // Add null checks and error handling
    if (!content || !content.type) {
      console.warn('Invalid content item:', content);
      return null;
    }

    try {
      switch (content.type) {
        case 'text':
          return (
            <TextRenderer
              key={content.id}
              content={{
                ...content,
                data: {
                  text: content.content,
                  html: content.content,
                  isRichText: true,
                },
                styles: content.styles
                  ? {
                      ...content.styles,
                      color: content.styles.color
                        ? `rgba(${content.styles.color.r}, ${content.styles.color.g}, ${content.styles.color.b}, ${content.styles.color.a || 1})`
                        : undefined,
                    }
                  : undefined,
              }}
            />
          );
        case 'image':
          return (
            <ImageRenderer
              key={content.id}
              content={{
                ...content,
                data: {
                  src: content.content,
                  alt: '',
                  width: undefined,
                  height: undefined,
                  caption: '',
                  alignment: 'center',
                },
              }}
            />
          );
        case 'table':
          return (
            <TableRenderer
              key={content.id}
              content={{
                ...content,
                data: {
                  headers: [],
                  rows: [],
                  hasSubtotal: false,
                  hasTotal: false,
                  subtotalRow: 0,
                  totalRow: 0,
                  currency: 'USD',
                },
              }}
            />
          );
        case 'spacer':
          return (
            <SpacerRenderer
              key={content.id}
              content={{ ...content, data: { height: 20 } }}
            />
          );
        case 'divider':
          return (
            <DividerRenderer
              key={content.id}
              content={{
                ...content,
                data: {
                  style: 'solid' as const,
                  color: '#e5e7eb',
                  thickness: 1,
                },
              }}
            />
          );
        default:
          console.warn('Unknown content type:', content.type);
          return null;
      }
    } catch (error) {
      console.error('Error rendering content:', error, content);
      return (
        <div className='text-red-500 text-sm p-2 bg-red-50 rounded'>
          Error rendering content: {content.type}
        </div>
      );
    }
  };

  return (
    <div
      className={`section-content ${getBackgroundPositionClass()}`}
      style={{
        ...getPageStyle(),
        color: section.pageStyles ? '#ffffff' : '#1f2937', // Apply text color to all content
      }}
    >
      {/* Section Content */}
      <div className='space-y-4'>
        {/* Render content - containers and other elements */}
        {section.content &&
          section.content.length > 0 &&
          [...section.content]
            .sort((a, b) => a.order - b.order)
            .map(content => {
              if (content.type === 'container') {
                // Handle container content type
                return (
                  <ContainerRenderer
                    key={content.id}
                    container={content as unknown as Container} // Type assertion needed due to type mismatch between SectionContent and Container
                    isEditing={false}
                  />
                );
              } else {
                // Handle other content types
                return renderContent(content);
              }
            })}
      </div>
    </div>
  );
});
