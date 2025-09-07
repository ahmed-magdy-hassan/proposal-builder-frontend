'use client';

import React, { useState, useEffect } from 'react';

import { cn } from '@/lib/utils';
import { Container, ContainerStyles } from '@/types';

interface ContainerEditorProps {
  container: Container;
  isOpen: boolean;
  onClose: () => void;
  onSave: (container: Container) => void;
  onAddElement: (elementType: string) => void;
}

export function ContainerEditor({
  container,
  isOpen,
  onClose,
  onSave,
  onAddElement,
}: ContainerEditorProps) {
  const [editedContainer, setEditedContainer] = useState<Container>(container);
  const [activeTab, setActiveTab] = useState<
    'layout' | 'style' | 'elements' | 'responsive'
  >('layout');

  useEffect(() => {
    setEditedContainer(container);
  }, [container]);

  const handleSave = () => {
    onSave(editedContainer);
    onClose();
  };

  const updateContainer = (updates: Partial<Container>) => {
    setEditedContainer(prev => ({ ...prev, ...updates }));
  };

  const updateStyles = (styleUpdates: Partial<ContainerStyles>) => {
    setEditedContainer(prev => ({
      ...prev,
      styles: { ...prev.styles, ...styleUpdates },
    }));
  };

  const handleColumnWidthChange = (columnIndex: number, width: number) => {
    if (!editedContainer.columnWidths) {
      editedContainer.columnWidths = Array(editedContainer.columns).fill(
        100 / editedContainer.columns
      );
    }

    const newWidths = [...editedContainer.columnWidths];
    newWidths[columnIndex] = width;

    // Adjust other columns proportionally
    const remainingWidth = 100 - width;
    const otherColumns = editedContainer.columns - 1;
    const otherColumnWidth = remainingWidth / otherColumns;

    for (let i = 0; i < editedContainer.columns; i++) {
      if (i !== columnIndex) {
        newWidths[i] = otherColumnWidth;
      }
    }

    updateContainer({ columnWidths: newWidths });
  };

  const getElementTypeIcon = (type: string): string => {
    switch (type) {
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
      case 'container':
        return '📦';
      default:
        return '❓';
    }
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden'>
        <div className='flex items-center justify-between p-4 border-b'>
          <h3 className='text-lg font-semibold'>Container Editor</h3>
          <button
            onClick={onClose}
            className='text-gray-500 hover:text-gray-700 text-xl'
          >
            ×
          </button>
        </div>

        <div className='flex h-96'>
          {/* Sidebar */}
          <div className='w-64 border-r bg-gray-50'>
            <div className='p-4'>
              <nav className='space-y-2'>
                <button
                  onClick={() => setActiveTab('layout')}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded text-sm',
                    activeTab === 'layout'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  📐 Layout
                </button>
                <button
                  onClick={() => setActiveTab('style')}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded text-sm',
                    activeTab === 'style'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  🎨 Style
                </button>
                <button
                  onClick={() => setActiveTab('elements')}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded text-sm',
                    activeTab === 'elements'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  🧩 Elements
                </button>
                <button
                  onClick={() => setActiveTab('responsive')}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded text-sm',
                    activeTab === 'responsive'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  📱 Responsive
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className='flex-1 overflow-y-auto'>
            <div className='p-6'>
              {activeTab === 'layout' && (
                <div className='space-y-6'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Number of Columns
                    </label>
                    <div className='flex space-x-2'>
                      {[1, 2, 3].map(num => (
                        <button
                          key={num}
                          onClick={() =>
                            updateContainer({ columns: num as 1 | 2 | 3 })
                          }
                          className={cn(
                            'px-4 py-2 rounded border',
                            editedContainer.columns === num
                              ? 'bg-blue-500 text-white border-blue-500'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          )}
                        >
                          {num} Column{num > 1 ? 's' : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Layout Type
                    </label>
                    <div className='flex space-x-2'>
                      <button
                        onClick={() => updateContainer({ layout: 'equal' })}
                        className={cn(
                          'px-4 py-2 rounded border',
                          editedContainer.layout === 'equal'
                            ? 'bg-blue-500 text-white border-blue-500'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        )}
                      >
                        Equal Width
                      </button>
                      <button
                        onClick={() => updateContainer({ layout: 'custom' })}
                        className={cn(
                          'px-4 py-2 rounded border',
                          editedContainer.layout === 'custom'
                            ? 'bg-blue-500 text-white border-blue-500'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        )}
                      >
                        Custom Width
                      </button>
                    </div>
                  </div>

                  {editedContainer.layout === 'custom' && (
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Column Widths (%)
                      </label>
                      <div className='space-y-2'>
                        {Array.from(
                          { length: editedContainer.columns },
                          (_, i) => (
                            <div
                              key={i}
                              className='flex items-center space-x-2'
                            >
                              <span className='w-16 text-sm text-gray-600'>
                                Column {i + 1}:
                              </span>
                              <input
                                type='number'
                                min='1'
                                max='100'
                                value={
                                  editedContainer.columnWidths?.[i] ||
                                  100 / editedContainer.columns
                                }
                                onChange={e =>
                                  handleColumnWidthChange(
                                    i,
                                    parseInt(e.target.value) || 0
                                  )
                                }
                                className='flex-1 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                              />
                              <span className='text-sm text-gray-500'>%</span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'style' && (
                <div className='space-y-6'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Background Color
                    </label>
                    <input
                      type='color'
                      value={
                        editedContainer.styles?.backgroundColor || '#ffffff'
                      }
                      onChange={e =>
                        updateStyles({ backgroundColor: e.target.value })
                      }
                      className='w-full h-10 border border-gray-300 rounded'
                    />
                  </div>

                  <div className='grid grid-cols-2 gap-4'>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Padding (px)
                      </label>
                      <div className='grid grid-cols-2 gap-2'>
                        <input
                          type='number'
                          placeholder='Top'
                          value={editedContainer.styles?.padding?.top || ''}
                          onChange={e =>
                            updateStyles({
                              padding: {
                                ...editedContainer.styles?.padding,
                                top: parseInt(e.target.value) || 0,
                              },
                            })
                          }
                          className='px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500'
                        />
                        <input
                          type='number'
                          placeholder='Right'
                          value={editedContainer.styles?.padding?.right || ''}
                          onChange={e =>
                            updateStyles({
                              padding: {
                                ...editedContainer.styles?.padding,
                                right: parseInt(e.target.value) || 0,
                              },
                            })
                          }
                          className='px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500'
                        />
                        <input
                          type='number'
                          placeholder='Bottom'
                          value={editedContainer.styles?.padding?.bottom || ''}
                          onChange={e =>
                            updateStyles({
                              padding: {
                                ...editedContainer.styles?.padding,
                                bottom: parseInt(e.target.value) || 0,
                              },
                            })
                          }
                          className='px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500'
                        />
                        <input
                          type='number'
                          placeholder='Left'
                          value={editedContainer.styles?.padding?.left || ''}
                          onChange={e =>
                            updateStyles({
                              padding: {
                                ...editedContainer.styles?.padding,
                                left: parseInt(e.target.value) || 0,
                              },
                            })
                          }
                          className='px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500'
                        />
                      </div>
                    </div>

                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Border Radius (px)
                      </label>
                      <input
                        type='number'
                        value={editedContainer.styles?.borderRadius || ''}
                        onChange={e =>
                          updateStyles({
                            borderRadius: parseInt(e.target.value) || 0,
                          })
                        }
                        className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500'
                      />
                    </div>
                  </div>

                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Gap Between Columns (px)
                    </label>
                    <input
                      type='number'
                      value={editedContainer.styles?.gap || ''}
                      onChange={e =>
                        updateStyles({ gap: parseInt(e.target.value) || 0 })
                      }
                      className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500'
                    />
                  </div>
                </div>
              )}

              {activeTab === 'elements' && (
                <div className='space-y-6'>
                  <div>
                    <h4 className='text-sm font-medium text-gray-700 mb-3'>
                      Add New Element
                    </h4>
                    <div className='grid grid-cols-2 gap-2'>
                      {[
                        'text',
                        'image',
                        'video',
                        'table',
                        'spacer',
                        'divider',
                        'image-text',
                        'colored-background',
                        'container',
                      ].map(type => (
                        <button
                          key={type}
                          onClick={() => onAddElement(type)}
                          className='flex items-center space-x-2 p-3 border border-gray-300 rounded hover:bg-gray-50 text-left'
                        >
                          <span className='text-lg'>
                            {getElementTypeIcon(type)}
                          </span>
                          <span className='text-sm capitalize'>
                            {type.replace('-', ' ')}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className='text-sm font-medium text-gray-700 mb-3'>
                      Current Elements ({editedContainer.children.length})
                    </h4>
                    <div className='space-y-2'>
                      {editedContainer.children
                        .slice()
                        .sort((a, b) => a.order - b.order)
                        .map((element, index) => (
                          <div
                            key={element.id}
                            className='flex items-center justify-between p-2 bg-gray-50 rounded'
                          >
                            <div className='flex items-center space-x-2'>
                              <span className='text-lg'>
                                {getElementTypeIcon(element.type)}
                              </span>
                              <span className='text-sm'>{element.type}</span>
                            </div>
                            <div className='text-xs text-gray-500'>
                              Order: {index + 1}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'responsive' && (
                <div className='space-y-6'>
                  <div>
                    <h4 className='text-sm font-medium text-gray-700 mb-3'>
                      Responsive Breakpoints
                    </h4>
                    <p className='text-sm text-gray-600 mb-4'>
                      Configure how your container behaves on different screen
                      sizes.
                    </p>
                  </div>

                  <div className='space-y-4'>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Mobile Layout (0-768px)
                      </label>
                      <div className='p-3 bg-gray-50 rounded border'>
                        <div className='flex items-center space-x-2'>
                          <span className='text-lg'>📱</span>
                          <span className='text-sm'>
                            All columns stack vertically
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Tablet Layout (768px-1024px)
                      </label>
                      <div className='p-3 bg-gray-50 rounded border'>
                        <div className='flex items-center space-x-2'>
                          <span className='text-lg'>📱</span>
                          <span className='text-sm'>
                            {editedContainer.columns <= 2
                              ? '2 columns side by side'
                              : 'All columns stack vertically'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Desktop Layout (1024px+)
                      </label>
                      <div className='p-3 bg-gray-50 rounded border'>
                        <div className='flex items-center space-x-2'>
                          <span className='text-lg'>💻</span>
                          <span className='text-sm'>
                            {editedContainer.columns} column
                            {editedContainer.columns > 1 ? 's' : ''}
                            {editedContainer.layout === 'custom'
                              ? ' (custom widths)'
                              : ' (equal widths)'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className='text-sm font-medium text-gray-700 mb-3'>
                      Responsive Preview
                    </h4>
                    <div className='space-y-3'>
                      <div className='p-3 border rounded'>
                        <div className='flex items-center justify-between mb-2'>
                          <span className='text-sm font-medium'>Mobile</span>
                          <span className='text-xs text-gray-500'>0-768px</span>
                        </div>
                        <div className='space-y-1'>
                          {Array.from(
                            { length: editedContainer.columns },
                            (_, i) => (
                              <div
                                key={i}
                                className='h-4 bg-blue-200 rounded'
                              ></div>
                            )
                          )}
                        </div>
                      </div>

                      <div className='p-3 border rounded'>
                        <div className='flex items-center justify-between mb-2'>
                          <span className='text-sm font-medium'>Tablet</span>
                          <span className='text-xs text-gray-500'>
                            768-1024px
                          </span>
                        </div>
                        <div className='flex space-x-1'>
                          {editedContainer.columns <= 2 ? (
                            <>
                              <div className='h-4 bg-blue-200 rounded flex-1'></div>
                              <div className='h-4 bg-blue-200 rounded flex-1'></div>
                            </>
                          ) : (
                            <div className='h-4 bg-blue-200 rounded w-full'></div>
                          )}
                        </div>
                      </div>

                      <div className='p-3 border rounded'>
                        <div className='flex items-center justify-between mb-2'>
                          <span className='text-sm font-medium'>Desktop</span>
                          <span className='text-xs text-gray-500'>1024px+</span>
                        </div>
                        <div className='flex space-x-1'>
                          {Array.from(
                            { length: editedContainer.columns },
                            (_, i) => (
                              <div
                                key={i}
                                className='h-4 bg-blue-200 rounded'
                                style={{
                                  width:
                                    editedContainer.layout === 'custom' &&
                                    editedContainer.columnWidths
                                      ? `${editedContainer.columnWidths[i]}%`
                                      : `${100 / editedContainer.columns}%`,
                                }}
                              ></div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className='flex items-center justify-end space-x-3 p-4 border-t bg-gray-50'>
          <button
            onClick={onClose}
            className='px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50'
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600'
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
