'use client';

import {
  ChevronDown,
  Image,
  Layers,
  Palette,
  Plus,
  Square,
  Trash2,
  Type,
} from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/utils';
import { GradientStop, PageStyles } from '@/types';

interface PageStyleEditorProps {
  pageStyles: PageStyles;
  onUpdate: (styles: PageStyles) => void;
  onClose: () => void;
}

export function PageStyleEditor({
  pageStyles,
  onUpdate,
  onClose,
}: PageStyleEditorProps) {
  const [activeTab, setActiveTab] = useState<'background' | 'text' | 'spacing'>(
    'background'
  );
  const [showGradientEditor, setShowGradientEditor] = useState(false);

  const updateStyles = (updates: Partial<PageStyles>) => {
    onUpdate({ ...pageStyles, ...updates });
  };

  const addGradientStop = () => {
    const currentStops = pageStyles.gradient?.stops || [];
    const newStop = {
      color: '#3b82f6',
      position: currentStops.length > 0 ? 100 : 0,
    };
    updateStyles({
      gradient: {
        ...pageStyles.gradient,
        type: 'linear',
        direction: '135deg',
        stops: [...currentStops, newStop],
      },
    });
  };

  const updateGradientStop = (
    index: number,
    updates: Partial<{ color: string; position: number }>
  ) => {
    const currentStops = pageStyles.gradient?.stops || [];
    const newStops = currentStops.map((stop: GradientStop, i: number) =>
      i === index ? { ...stop, ...updates } : stop
    );
    updateStyles({
      gradient: {
        ...pageStyles.gradient,
        stops: newStops,
      },
    });
  };

  const removeGradientStop = (index: number) => {
    const currentStops = pageStyles.gradient?.stops || [];
    if (currentStops.length > 1) {
      const newStops = currentStops.filter(
        (_: GradientStop, i: number) => i !== index
      );
      updateStyles({
        gradient: {
          ...pageStyles.gradient,
          stops: newStops,
        },
      });
    }
  };

  const presetGradients = [
    {
      name: 'Blue to Purple',
      gradient: {
        type: 'linear' as const,
        direction: '135deg',
        stops: [
          { color: '#3b82f6', position: 0 },
          { color: '#8b5cf6', position: 100 },
        ],
      },
    },
    {
      name: 'Purple to Green',
      gradient: {
        type: 'linear' as const,
        direction: '135deg',
        stops: [
          { color: '#8b5cf6', position: 0 },
          { color: '#10b981', position: 100 },
        ],
      },
    },
    {
      name: 'Blue to Green',
      gradient: {
        type: 'linear' as const,
        direction: '135deg',
        stops: [
          { color: '#3b82f6', position: 0 },
          { color: '#10b981', position: 100 },
        ],
      },
    },
    {
      name: 'Warm Orange',
      gradient: {
        type: 'linear' as const,
        direction: '135deg',
        stops: [
          { color: '#fef3c7', position: 0 },
          { color: '#f59e0b', position: 100 },
        ],
      },
    },
  ];

  return (
    <div className='fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50'>
      <div className='bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden'>
        {/* Header */}
        <div className='p-4 border-b border-gray-200'>
          <div className='flex items-center justify-between'>
            <h3 className='text-lg font-semibold text-gray-900'>
              Page Style Editor
            </h3>
            <button
              onClick={onClose}
              className='text-gray-400 hover:text-gray-600'
            >
              ✕
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className='flex border-b border-gray-200'>
          {[
            { id: 'background', label: 'Background', icon: Palette },
            { id: 'text', label: 'Text', icon: Type },
            { id: 'spacing', label: 'Spacing', icon: Square },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors',
                activeTab === id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              )}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className='p-4 max-h-96 overflow-y-auto'>
          {activeTab === 'background' && (
            <div className='space-y-4'>
              {/* Background Type */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Background Type
                </label>
                <div className='grid grid-cols-3 gap-2'>
                  {[
                    { type: 'solid', label: 'Solid Color', icon: Square },
                    { type: 'gradient', label: 'Gradient', icon: Layers },
                    { type: 'image', label: 'Image', icon: Image },
                  ].map(({ type, label, icon: Icon }) => (
                    <button
                      key={type}
                      onClick={() =>
                        updateStyles({ backgroundType: type as any })
                      }
                      className={cn(
                        'flex items-center gap-2 p-3 text-sm border rounded-lg transition-colors',
                        pageStyles.backgroundType === type
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      <Icon size={16} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Solid Color */}
              {pageStyles.backgroundType === 'solid' && (
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Background Color
                  </label>
                  <div className='flex items-center gap-2'>
                    <input
                      type='color'
                      value={pageStyles.backgroundColor || '#ffffff'}
                      onChange={e =>
                        updateStyles({ backgroundColor: e.target.value })
                      }
                      className='w-12 h-8 border border-gray-300 rounded cursor-pointer'
                    />
                    <input
                      type='text'
                      value={pageStyles.backgroundColor || '#ffffff'}
                      onChange={e =>
                        updateStyles({ backgroundColor: e.target.value })
                      }
                      className='flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm'
                      placeholder='#ffffff'
                    />
                  </div>
                </div>
              )}

              {/* Gradient */}
              {pageStyles.backgroundType === 'gradient' && (
                <div className='space-y-4'>
                  {/* Preset Gradients */}
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Preset Gradients
                    </label>
                    <div className='grid grid-cols-2 gap-2'>
                      {presetGradients.map(preset => (
                        <button
                          key={preset.name}
                          onClick={() =>
                            updateStyles({ gradient: preset.gradient })
                          }
                          className='p-2 text-sm border border-gray-200 rounded hover:border-gray-300 text-left'
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Gradient */}
                  <div>
                    <div className='flex items-center justify-between mb-2'>
                      <label className='text-sm font-medium text-gray-700'>
                        Custom Gradient
                      </label>
                      <button
                        onClick={() =>
                          setShowGradientEditor(!showGradientEditor)
                        }
                        className='flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700'
                      >
                        <ChevronDown
                          size={16}
                          className={cn(
                            'transition-transform',
                            showGradientEditor && 'rotate-180'
                          )}
                        />
                        {showGradientEditor ? 'Hide' : 'Show'}
                      </button>
                    </div>

                    {showGradientEditor && (
                      <div className='space-y-3 p-3 border border-gray-200 rounded-lg'>
                        {/* Gradient Direction */}
                        <div>
                          <label className='block text-sm text-gray-600 mb-1'>
                            Direction
                          </label>
                          <select
                            value={pageStyles.gradient?.direction || '135deg'}
                            onChange={e =>
                              updateStyles({
                                gradient: {
                                  ...pageStyles.gradient,
                                  direction: e.target.value,
                                },
                              })
                            }
                            className='w-full px-3 py-2 border border-gray-300 rounded text-sm'
                          >
                            <option value='0deg'>Top to Bottom</option>
                            <option value='90deg'>Left to Right</option>
                            <option value='135deg'>Diagonal</option>
                            <option value='180deg'>Bottom to Top</option>
                            <option value='270deg'>Right to Left</option>
                          </select>
                        </div>

                        {/* Gradient Stops */}
                        <div>
                          <div className='flex items-center justify-between mb-2'>
                            <label className='text-sm text-gray-600'>
                              Color Stops
                            </label>
                            <button
                              onClick={addGradientStop}
                              className='flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700'
                            >
                              <Plus size={14} />
                              Add Stop
                            </button>
                          </div>
                          <div className='space-y-2'>
                            {(pageStyles.gradient?.stops || []).map(
                              (stop: GradientStop, index: number) => (
                                <div
                                  key={index}
                                  className='flex items-center gap-2'
                                >
                                  <input
                                    type='color'
                                    value={stop.color}
                                    onChange={e =>
                                      updateGradientStop(index, {
                                        color: e.target.value,
                                      })
                                    }
                                    className='w-8 h-6 border border-gray-300 rounded cursor-pointer'
                                  />
                                  <input
                                    type='text'
                                    value={stop.color}
                                    onChange={e =>
                                      updateGradientStop(index, {
                                        color: e.target.value,
                                      })
                                    }
                                    className='flex-1 px-2 py-1 border border-gray-300 rounded text-sm'
                                  />
                                  <input
                                    type='number'
                                    value={stop.position}
                                    onChange={e =>
                                      updateGradientStop(index, {
                                        position: parseInt(e.target.value),
                                      })
                                    }
                                    className='w-16 px-2 py-1 border border-gray-300 rounded text-sm'
                                    min='0'
                                    max='100'
                                  />
                                  <span className='text-xs text-gray-500'>
                                    %
                                  </span>
                                  {(pageStyles.gradient?.stops || []).length >
                                    1 && (
                                    <button
                                      onClick={() => removeGradientStop(index)}
                                      className='p-1 text-red-500 hover:text-red-700'
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  )}
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Background Position */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Background Position
                </label>
                <div className='grid grid-cols-2 gap-2'>
                  {[
                    {
                      value: 'full',
                      label: 'Full Page',
                      description: 'Background covers entire page',
                    },
                    {
                      value: 'top',
                      label: 'Top Section',
                      description: 'Background at top, fades down',
                    },
                    {
                      value: 'bottom',
                      label: 'Bottom Section',
                      description: 'Background at bottom, fades up',
                    },
                    {
                      value: 'center',
                      label: 'Center',
                      description: 'Background centered, fades to edges',
                    },
                  ].map(({ value, label, description }) => (
                    <button
                      key={value}
                      onClick={() =>
                        updateStyles({ backgroundPosition: value as any })
                      }
                      className={cn(
                        'p-3 text-sm border rounded transition-colors text-left',
                        pageStyles.backgroundPosition === value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      <div className='font-medium'>{label}</div>
                      <div className='text-xs text-gray-500 mt-1'>
                        {description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'text' && (
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Text Color
                </label>
                <div className='flex items-center gap-2'>
                  <input
                    type='color'
                    value={pageStyles.textColor || '#000000'}
                    onChange={e => updateStyles({ textColor: e.target.value })}
                    className='w-12 h-8 border border-gray-300 rounded cursor-pointer'
                  />
                  <input
                    type='text'
                    value={pageStyles.textColor || '#000000'}
                    onChange={e => updateStyles({ textColor: e.target.value })}
                    className='flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm'
                    placeholder='#000000'
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'spacing' && (
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Padding
                </label>
                <div className='grid grid-cols-2 gap-2'>
                  <div>
                    <label className='block text-xs text-gray-600 mb-1'>
                      Top
                    </label>
                    <input
                      type='number'
                      value={pageStyles.padding?.top || 0}
                      onChange={e =>
                        updateStyles({
                          padding: {
                            ...pageStyles.padding,
                            top: parseInt(e.target.value) || 0,
                          },
                        })
                      }
                      className='w-full px-2 py-1 border border-gray-300 rounded text-sm'
                      placeholder='0'
                    />
                  </div>
                  <div>
                    <label className='block text-xs text-gray-600 mb-1'>
                      Bottom
                    </label>
                    <input
                      type='number'
                      value={pageStyles.padding?.bottom || 0}
                      onChange={e =>
                        updateStyles({
                          padding: {
                            ...pageStyles.padding,
                            bottom: parseInt(e.target.value) || 0,
                          },
                        })
                      }
                      className='w-full px-2 py-1 border border-gray-300 rounded text-sm'
                      placeholder='0'
                    />
                  </div>
                  <div>
                    <label className='block text-xs text-gray-600 mb-1'>
                      Left
                    </label>
                    <input
                      type='number'
                      value={pageStyles.padding?.left || 0}
                      onChange={e =>
                        updateStyles({
                          padding: {
                            ...pageStyles.padding,
                            left: parseInt(e.target.value) || 0,
                          },
                        })
                      }
                      className='w-full px-2 py-1 border border-gray-300 rounded text-sm'
                      placeholder='0'
                    />
                  </div>
                  <div>
                    <label className='block text-xs text-gray-600 mb-1'>
                      Right
                    </label>
                    <input
                      type='number'
                      value={pageStyles.padding?.right || 0}
                      onChange={e =>
                        updateStyles({
                          padding: {
                            ...pageStyles.padding,
                            right: parseInt(e.target.value) || 0,
                          },
                        })
                      }
                      className='w-full px-2 py-1 border border-gray-300 rounded text-sm'
                      placeholder='0'
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className='p-4 border-t border-gray-200 flex justify-end gap-2'>
          <button
            onClick={onClose}
            className='px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors'
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className='px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors'
          >
            Apply Styles
          </button>
        </div>
      </div>
    </div>
  );
}
