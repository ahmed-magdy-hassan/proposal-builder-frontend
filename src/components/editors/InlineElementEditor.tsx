'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';
import { ContainerElement } from '@/types';

interface InlineElementEditorProps {
  element: ContainerElement;
  isOpen: boolean;
  onClose: () => void;
  onSave: (element: ContainerElement) => void;
  onDelete: () => void;
}

export function InlineElementEditor({
  element,
  isOpen,
  onClose,
  onSave,
  onDelete,
}: InlineElementEditorProps) {
  const [editedElement, setEditedElement] = useState<ContainerElement>(element);
  const [activeTab, setActiveTab] = useState<'content' | 'style'>('content');
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEditedElement(element);
  }, [element]);

  useEffect(() => {
    if (isOpen && editorRef.current) {
      editorRef.current.focus();
    }
  }, [isOpen]);

  const handleSave = () => {
    onSave(editedElement);
    onClose();
  };

  const updateElement = (updates: Partial<ContainerElement>) => {
    setEditedElement(prev => ({ ...prev, ...updates }));
  };

  const updateStyles = (styleUpdates: Partial<typeof element.styles>) => {
    setEditedElement(prev => ({
      ...prev,
      styles: { ...prev.styles, ...styleUpdates },
    }));
  };

  const getElementIcon = (type: string): string => {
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
      <div
        ref={editorRef}
        className='bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden'
      >
        <div className='flex items-center justify-between p-4 border-b'>
          <div className='flex items-center space-x-2'>
            <span className='text-lg'>{getElementIcon(element.type)}</span>
            <h3 className='text-lg font-semibold capitalize'>
              Edit {element.type.replace('-', ' ')} Element
            </h3>
          </div>
          <button
            onClick={onClose}
            className='text-gray-500 hover:text-gray-700 text-xl'
          >
            ×
          </button>
        </div>

        <div className='flex h-96'>
          {/* Sidebar */}
          <div className='w-48 border-r bg-gray-50'>
            <div className='p-4'>
              <nav className='space-y-2'>
                <button
                  onClick={() => setActiveTab('content')}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded text-sm',
                    activeTab === 'content'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  📝 Content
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
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className='flex-1 overflow-y-auto'>
            <div className='p-6'>
              {activeTab === 'content' && (
                <div className='space-y-6'>
                  {element.type === 'text' && (
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Text Content
                      </label>
                      <textarea
                        value={String(editedElement.content || '')}
                        onChange={e =>
                          updateElement({ content: e.target.value })
                        }
                        className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                        rows={4}
                        placeholder='Enter your text content...'
                      />
                    </div>
                  )}

                  {element.type === 'image' && (
                    <div className='space-y-4'>
                      <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                          Image URL
                        </label>
                        <input
                          type='url'
                          value={String(editedElement.content || '')}
                          onChange={e =>
                            updateElement({ content: e.target.value })
                          }
                          className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                          placeholder='https://example.com/image.jpg'
                        />
                      </div>
                      <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                          Alt Text
                        </label>
                        <input
                          type='text'
                          value={String(editedElement.styles?.alt || '')}
                          onChange={e => updateStyles({ alt: e.target.value })}
                          className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                          placeholder='Describe the image'
                        />
                      </div>
                      <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                          Caption
                        </label>
                        <input
                          type='text'
                          value={String(editedElement.styles?.caption || '')}
                          onChange={e =>
                            updateStyles({ caption: e.target.value })
                          }
                          className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                          placeholder='Image caption (optional)'
                        />
                      </div>
                    </div>
                  )}

                  {element.type === 'spacer' && (
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Height (px)
                      </label>
                      <input
                        type='number'
                        value={Number(editedElement.styles?.height) || 20}
                        onChange={e =>
                          updateStyles({
                            height: parseInt(e.target.value) || 20,
                          })
                        }
                        className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                        min='1'
                        max='500'
                      />
                    </div>
                  )}

                  {element.type === 'divider' && (
                    <div className='space-y-4'>
                      <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                          Thickness (px)
                        </label>
                        <input
                          type='number'
                          value={Number(editedElement.styles?.thickness) || 1}
                          onChange={e =>
                            updateStyles({
                              thickness: parseInt(e.target.value) || 1,
                            })
                          }
                          className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                          min='1'
                          max='10'
                        />
                      </div>
                      <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                          Style
                        </label>
                        <select
                          value={String(editedElement.styles?.style || 'solid')}
                          onChange={e =>
                            updateStyles({ style: e.target.value })
                          }
                          className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                        >
                          <option value='solid'>Solid</option>
                          <option value='dashed'>Dashed</option>
                          <option value='dotted'>Dotted</option>
                        </select>
                      </div>
                      <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                          Color
                        </label>
                        <input
                          type='color'
                          value={String(
                            editedElement.styles?.color || '#e5e7eb'
                          )}
                          onChange={e =>
                            updateStyles({ color: e.target.value })
                          }
                          className='w-full h-10 border border-gray-300 rounded'
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'style' && (
                <div className='space-y-6'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Font Size (px)
                    </label>
                    <input
                      type='number'
                      value={String(editedElement.styles?.fontSize || '')}
                      onChange={e =>
                        updateStyles({
                          fontSize: parseInt(e.target.value) || undefined,
                        })
                      }
                      className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                      min='8'
                      max='72'
                    />
                  </div>

                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Text Color
                    </label>
                    <input
                      type='color'
                      value={String(editedElement.styles?.color || '#000000')}
                      onChange={e => updateStyles({ color: e.target.value })}
                      className='w-full h-10 border border-gray-300 rounded'
                    />
                  </div>

                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Text Alignment
                    </label>
                    <select
                      value={String(editedElement.styles?.textAlign || 'left')}
                      onChange={e =>
                        updateStyles({
                          textAlign: e.target.value as
                            | 'left'
                            | 'center'
                            | 'right'
                            | 'justify',
                        })
                      }
                      className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    >
                      <option value='left'>Left</option>
                      <option value='center'>Center</option>
                      <option value='right'>Right</option>
                      <option value='justify'>Justify</option>
                    </select>
                  </div>

                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Font Weight
                    </label>
                    <select
                      value={String(
                        editedElement.styles?.fontWeight || 'normal'
                      )}
                      onChange={e =>
                        updateStyles({
                          fontWeight: e.target.value as
                            | 'normal'
                            | 'bold'
                            | 'lighter'
                            | 'bolder',
                        })
                      }
                      className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    >
                      <option value='normal'>Normal</option>
                      <option value='bold'>Bold</option>
                      <option value='lighter'>Lighter</option>
                      <option value='bolder'>Bolder</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className='flex items-center justify-between p-4 border-t bg-gray-50'>
          <button
            onClick={onDelete}
            className='px-4 py-2 text-red-700 bg-red-50 border border-red-300 rounded hover:bg-red-100'
          >
            Delete Element
          </button>

          <div className='flex space-x-3'>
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
    </div>
  );
}
