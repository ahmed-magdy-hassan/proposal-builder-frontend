'use client';

import {
  Image,
  Minus,
  Palette,
  RotateCcw,
  Save,
  Table,
  Type,
  Upload,
} from 'lucide-react';
import React, { useState } from 'react';

import { SectionContent } from '@/types';

import { RichTextEditor } from './RichTextEditor';

interface ContentEditorProps {
  content: SectionContent;
  onSave: (updates: Partial<SectionContent>) => void;
  onCancel: () => void;
}

export function ContentEditor({
  content,
  onSave,
  onCancel,
}: ContentEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(content.data || {});

  const handleSave = () => {
    onSave({ data: editedData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData(content.data || {});
    setIsEditing(false);
    onCancel();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        setEditedData({
          ...editedData,
          src: e.target?.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const renderContentEditor = () => {
    switch (content.type) {
      case 'text':
        return (
          <div className='space-y-4'>
            <RichTextEditor
              content={editedData.text || ''}
              onChange={text =>
                setEditedData({ ...editedData, text, isRichText: true })
              }
              placeholder='Enter your text here...'
            />
          </div>
        );

      case 'image':
        return (
          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Image
              </label>
              <div className='flex items-center gap-4'>
                <input
                  type='file'
                  accept='image/*'
                  onChange={handleImageUpload}
                  className='hidden'
                  id='image-upload'
                />
                <label
                  htmlFor='image-upload'
                  className='flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors'
                >
                  <Upload size={16} />
                  Upload Image
                </label>
                <input
                  type='url'
                  placeholder='Or enter image URL'
                  value={editedData.src || ''}
                  onChange={e =>
                    setEditedData({ ...editedData, src: e.target.value })
                  }
                  className='flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Alt Text
                </label>
                <input
                  type='text'
                  value={editedData.alt || ''}
                  onChange={e =>
                    setEditedData({ ...editedData, alt: e.target.value })
                  }
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Alignment
                </label>
                <select
                  value={editedData.alignment || 'center'}
                  onChange={e =>
                    setEditedData({ ...editedData, alignment: e.target.value })
                  }
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                >
                  <option value='left'>Left</option>
                  <option value='center'>Center</option>
                  <option value='right'>Right</option>
                </select>
              </div>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Caption (optional)
              </label>
              <input
                type='text'
                value={editedData.caption || ''}
                onChange={e =>
                  setEditedData({ ...editedData, caption: e.target.value })
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              />
            </div>
          </div>
        );

      case 'table':
        return (
          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Table Headers
              </label>
              <div className='flex gap-2'>
                {editedData.headers?.map((header: string, index: number) => (
                  <input
                    key={index}
                    type='text'
                    value={header}
                    onChange={e => {
                      const newHeaders = [...(editedData.headers || [])];
                      newHeaders[index] = e.target.value;
                      setEditedData({ ...editedData, headers: newHeaders });
                    }}
                    className='flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                    placeholder={`Header ${index + 1}`}
                  />
                ))}
                <button
                  onClick={() => {
                    const newHeaders = [...(editedData.headers || []), ''];
                    setEditedData({ ...editedData, headers: newHeaders });
                  }}
                  className='px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors'
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Table Rows
              </label>
              <div className='space-y-2'>
                {editedData.rows?.map((row: string[], rowIndex: number) => (
                  <div key={rowIndex} className='flex gap-2'>
                    {row.map((cell: string, cellIndex: number) => (
                      <input
                        key={cellIndex}
                        type='text'
                        value={cell}
                        onChange={e => {
                          const newRows = [...(editedData.rows || [])];
                          newRows[rowIndex][cellIndex] = e.target.value;
                          setEditedData({ ...editedData, rows: newRows });
                        }}
                        className='flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                        placeholder={`Cell ${rowIndex + 1},${cellIndex + 1}`}
                      />
                    ))}
                    <button
                      onClick={() => {
                        const newRows = [...(editedData.rows || [])];
                        newRows[rowIndex].push('');
                        setEditedData({ ...editedData, rows: newRows });
                      }}
                      className='px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors'
                    >
                      +
                    </button>
                    <button
                      onClick={() => {
                        const newRows = [...(editedData.rows || [])];
                        newRows.splice(rowIndex, 1);
                        setEditedData({ ...editedData, rows: newRows });
                      }}
                      className='px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors'
                    >
                      -
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newRows = [
                      ...(editedData.rows || []),
                      Array(editedData.headers?.length || 3).fill(''),
                    ];
                    setEditedData({ ...editedData, rows: newRows });
                  }}
                  className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
                >
                  Add Row
                </button>
              </div>
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div className='flex items-center gap-2'>
                <input
                  type='checkbox'
                  checked={editedData.hasSubtotal || false}
                  onChange={e =>
                    setEditedData({
                      ...editedData,
                      hasSubtotal: e.target.checked,
                    })
                  }
                  className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
                />
                <label className='text-sm font-medium text-gray-700'>
                  Include Subtotal
                </label>
              </div>
              <div className='flex items-center gap-2'>
                <input
                  type='checkbox'
                  checked={editedData.hasTotal || false}
                  onChange={e =>
                    setEditedData({ ...editedData, hasTotal: e.target.checked })
                  }
                  className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
                />
                <label className='text-sm font-medium text-gray-700'>
                  Include Total
                </label>
              </div>
            </div>
          </div>
        );

      case 'colored-background':
        return (
          <div className='space-y-4'>
            <RichTextEditor
              content={editedData.text?.text || ''}
              onChange={text =>
                setEditedData({
                  ...editedData,
                  text: { ...editedData.text, text },
                })
              }
              placeholder='Enter your text here...'
            />

            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Background Color
                </label>
                <input
                  type='color'
                  value={editedData.backgroundColor || '#f3f4f6'}
                  onChange={e =>
                    setEditedData({
                      ...editedData,
                      backgroundColor: e.target.value,
                    })
                  }
                  className='w-full h-10 rounded border border-gray-300'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Text Color
                </label>
                <input
                  type='color'
                  value={editedData.textColor || '#1f2937'}
                  onChange={e =>
                    setEditedData({ ...editedData, textColor: e.target.value })
                  }
                  className='w-full h-10 rounded border border-gray-300'
                />
              </div>
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Padding (px)
                </label>
                <input
                  type='number'
                  value={editedData.padding || 20}
                  onChange={e =>
                    setEditedData({
                      ...editedData,
                      padding: parseInt(e.target.value) || 20,
                    })
                  }
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Border Radius (px)
                </label>
                <input
                  type='number'
                  value={editedData.borderRadius || 8}
                  onChange={e =>
                    setEditedData({
                      ...editedData,
                      borderRadius: parseInt(e.target.value) || 8,
                    })
                  }
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
            </div>
          </div>
        );

      case 'spacer':
        return (
          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Height (px)
              </label>
              <input
                type='number'
                value={editedData.height || 20}
                onChange={e =>
                  setEditedData({
                    ...editedData,
                    height: parseInt(e.target.value) || 20,
                  })
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              />
            </div>
          </div>
        );

      case 'divider':
        return (
          <div className='space-y-4'>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Style
                </label>
                <select
                  value={editedData.style || 'solid'}
                  onChange={e =>
                    setEditedData({ ...editedData, style: e.target.value })
                  }
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                >
                  <option value='solid'>Solid</option>
                  <option value='dashed'>Dashed</option>
                  <option value='dotted'>Dotted</option>
                </select>
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Thickness (px)
                </label>
                <input
                  type='number'
                  value={editedData.thickness || 1}
                  onChange={e =>
                    setEditedData({
                      ...editedData,
                      thickness: parseInt(e.target.value) || 1,
                    })
                  }
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Color
              </label>
              <input
                type='color'
                value={editedData.color || '#e5e7eb'}
                onChange={e =>
                  setEditedData({ ...editedData, color: e.target.value })
                }
                className='w-full h-10 rounded border border-gray-300'
              />
            </div>
          </div>
        );

      default:
        return <div>Unknown content type</div>;
    }
  };

  if (!isEditing) {
    return (
      <div className='p-4 border border-gray-200 rounded-lg bg-gray-50'>
        <div className='flex items-center justify-between mb-2'>
          <div className='flex items-center gap-2'>
            {content.type === 'text' && (
              <Type size={16} className='text-gray-500' />
            )}
            {content.type === 'image' && (
              <Image size={16} className='text-gray-500' />
            )}
            {content.type === 'table' && (
              <Table size={16} className='text-gray-500' />
            )}
            {content.type === 'colored-background' && (
              <Palette size={16} className='text-gray-500' />
            )}
            {content.type === 'spacer' && (
              <Minus size={16} className='text-gray-500' />
            )}
            <span className='text-sm font-medium text-gray-700 capitalize'>
              {content.type.replace('-', ' ')}
            </span>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className='px-3 py-1 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors'
          >
            Edit
          </button>
        </div>
        <div className='text-sm text-gray-500'>
          {content.type === 'text' &&
            (content.data?.text?.substring(0, 100) || 'No text')}
          {content.type === 'image' && (content.data?.alt || 'No image')}
          {content.type === 'table' &&
            `${content.data?.rows?.length || 0} rows`}
          {content.type === 'colored-background' && 'Colored background'}
          {content.type === 'spacer' &&
            `${content.data?.height || 20}px spacer`}
          {content.type === 'divider' && 'Divider line'}
        </div>
      </div>
    );
  }

  return (
    <div className='p-4 border border-gray-200 rounded-lg bg-white'>
      <div className='flex items-center justify-between mb-4'>
        <h3 className='text-lg font-medium text-gray-900'>
          Edit {content.type.replace('-', ' ')} Content
        </h3>
        <div className='flex items-center gap-2'>
          <button
            onClick={handleCancel}
            className='flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
          >
            <RotateCcw size={16} />
            Reset
          </button>
          <button
            onClick={handleSave}
            className='flex items-center gap-2 px-3 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors'
          >
            <Save size={16} />
            Save
          </button>
        </div>
      </div>

      {renderContentEditor()}
    </div>
  );
}
