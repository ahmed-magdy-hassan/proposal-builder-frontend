'use client';

import React, { useState } from 'react';

import { cn } from '@/lib/utils';
import { ProposalSection, Container, ContainerElement } from '@/types';

interface StructurePopoverProps {
  section: ProposalSection;
  isOpen: boolean;
  onClose: () => void;
  onSelectElement?: (
    elementId: string,
    elementType: 'container' | 'content' | 'element'
  ) => void;
  onEditElement?: (
    elementId: string,
    elementType: 'container' | 'content' | 'element'
  ) => void;
  onDeleteElement?: (
    elementId: string,
    elementType: 'container' | 'content' | 'element'
  ) => void;
}

interface StructureItem {
  id: string;
  type: 'section' | 'container' | 'content' | 'element';
  title: string;
  children?: StructureItem[];
  level: number;
}

export function StructurePopover({
  section,
  isOpen,
  onClose,
  onSelectElement,
  onEditElement,
  onDeleteElement,
}: StructurePopoverProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(['section'])
  );

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const buildStructure = (): StructureItem[] => {
    const structure: StructureItem[] = [];

    // Add section as root
    structure.push({
      id: section.id,
      type: 'section',
      title: section.title,
      level: 0,
      children: [],
    });

    // Add containers if they exist
    if (section.containers && section.containers.length > 0) {
      section.containers
        .slice()
        .sort((a, b) => a.order - b.order)
        .forEach(container => {
          const containerItem: StructureItem = {
            id: container.id,
            type: 'container',
            title: `Container (${container.columns} columns)`,
            level: 1,
            children: [],
          };

          // Add container elements
          if (container.children && container.children.length > 0) {
            container.children
              .slice()
              .sort((a, b) => a.order - b.order)
              .forEach(element => {
                const elementItem: StructureItem = {
                  id: element.id,
                  type: 'element',
                  title: getElementTitle(element),
                  level: 2,
                  children: [],
                };

                // Add nested elements if it's a nested container
                if (element.type === 'container' && element.children) {
                  element.children
                    .slice()
                    .sort((a, b) => a.order - b.order)
                    .forEach(nestedElement => {
                      elementItem.children!.push({
                        id: nestedElement.id,
                        type: 'element',
                        title: getElementTitle(nestedElement),
                        level: 3,
                        children: [],
                      });
                    });
                }

                containerItem.children!.push(elementItem);
              });
          }

          structure[0].children!.push(containerItem);
        });
    }

    // Add legacy content if no containers exist
    if (!section.containers || section.containers.length === 0) {
      section.content
        .slice()
        .sort((a, b) => a.order - b.order)
        .forEach(content => {
          structure[0].children!.push({
            id: content.id,
            type: 'content',
            title: getContentTitle(content),
            level: 1,
            children: [],
          });
        });
    }

    return structure;
  };

  const getElementTitle = (element: ContainerElement): string => {
    switch (element.type) {
      case 'text':
        return `Text: ${element.data?.text?.substring(0, 30) || 'Empty text'}...`;
      case 'image':
        return `Image: ${element.data?.alt || 'Untitled image'}`;
      case 'video':
        return `Video: ${element.data?.src ? 'Video file' : 'No source'}`;
      case 'table':
        return `Table: ${element.data?.headers?.length || 0} columns`;
      case 'container':
        return `Container (${element.data?.columns || 1} columns)`;
      case 'spacer':
        return 'Spacer';
      case 'divider':
        return 'Divider';
      case 'image-text':
        return 'Image + Text';
      case 'colored-background':
        return 'Colored Background';
      default:
        return `${element.type}: ${element.id}`;
    }
  };

  const getContentTitle = (content: any): string => {
    switch (content.type) {
      case 'text':
        return `Text: ${content.data?.text?.substring(0, 30) || 'Empty text'}...`;
      case 'image':
        return `Image: ${content.data?.alt || 'Untitled image'}`;
      case 'table':
        return `Table: ${content.data?.headers?.length || 0} columns`;
      case 'spacer':
        return 'Spacer';
      case 'divider':
        return 'Divider';
      case 'image-text':
        return 'Image + Text';
      case 'colored-background':
        return 'Colored Background';
      default:
        return `${content.type}: ${content.id}`;
    }
  };

  const getElementIcon = (type: string): string => {
    switch (type) {
      case 'section':
        return '📄';
      case 'container':
        return '📦';
      case 'text':
        return '📝';
      case 'image':
        return '🖼️';
      case 'video':
        return '🎥';
      case 'table':
        return '📊';
      case 'spacer':
        return '⬜';
      case 'divider':
        return '➖';
      case 'image-text':
        return '🖼️📝';
      case 'colored-background':
        return '🎨';
      default:
        return '❓';
    }
  };

  const renderStructureItem = (item: StructureItem) => {
    const isExpanded = expandedItems.has(item.id);
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id} className='structure-item'>
        <div
          className={cn(
            'flex items-center justify-between p-2 hover:bg-gray-100 rounded cursor-pointer',
            item.level === 0 && 'font-semibold bg-blue-50',
            item.level === 1 && 'ml-4',
            item.level === 2 && 'ml-8',
            item.level === 3 && 'ml-12'
          )}
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.id);
            }
            onSelectElement?.(item.id, item.type as any);
          }}
        >
          <div className='flex items-center space-x-2'>
            {hasChildren && (
              <button
                onClick={e => {
                  e.stopPropagation();
                  toggleExpanded(item.id);
                }}
                className='w-4 h-4 flex items-center justify-center text-gray-500 hover:text-gray-700'
              >
                {isExpanded ? '▼' : '▶'}
              </button>
            )}
            {!hasChildren && <div className='w-4' />}
            <span className='text-lg'>{getElementIcon(item.type)}</span>
            <span className='text-sm'>{item.title}</span>
          </div>

          {(onEditElement || onDeleteElement) && item.type !== 'section' && (
            <div className='flex space-x-1'>
              {onEditElement && (
                <button
                  onClick={e => {
                    e.stopPropagation();
                    onEditElement(item.id, item.type as any);
                  }}
                  className='p-1 text-blue-500 hover:bg-blue-100 rounded'
                  title='Edit'
                >
                  ✏️
                </button>
              )}
              {onDeleteElement && (
                <button
                  onClick={e => {
                    e.stopPropagation();
                    onDeleteElement(item.id, item.type as any);
                  }}
                  className='p-1 text-red-500 hover:bg-red-100 rounded'
                  title='Delete'
                >
                  🗑️
                </button>
              )}
            </div>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className='ml-4'>{item.children!.map(renderStructureItem)}</div>
        )}
      </div>
    );
  };

  const structure = buildStructure();

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-lg shadow-xl w-96 max-h-96 overflow-hidden'>
        <div className='flex items-center justify-between p-4 border-b'>
          <h3 className='text-lg font-semibold'>Page Structure</h3>
          <button
            onClick={onClose}
            className='text-gray-500 hover:text-gray-700 text-xl'
          >
            ×
          </button>
        </div>

        <div className='p-4 overflow-y-auto max-h-80'>
          {structure.map(renderStructureItem)}
        </div>

        <div className='p-4 border-t bg-gray-50'>
          <p className='text-sm text-gray-600'>
            Click on elements to select them, or use the edit/delete buttons.
          </p>
        </div>
      </div>
    </div>
  );
}
