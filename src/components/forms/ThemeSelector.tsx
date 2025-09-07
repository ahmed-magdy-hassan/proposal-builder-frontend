'use client';

import { Palette, Check, Eye } from 'lucide-react';
import React, { useState } from 'react';

import { cn } from '@/lib/utils';
import { ProposalTheme } from '@/types';

interface ThemeSelectorProps {
  currentTheme: ProposalTheme;
  onThemeChange: (theme: ProposalTheme) => void;
  isOpen: boolean;
  onClose: () => void;
}

const predefinedThemes: ProposalTheme[] = [
  {
    id: 'modern-gradient',
    name: 'Modern Gradient',
    colors: {
      primary: '#3B82F6',
      secondary: '#8B5CF6',
      accent: '#F59E0B',
      background: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
    },
    fonts: {
      heading: 'Inter',
      body: 'Inter',
      caption: 'Inter',
    },
    spacing: {
      section: 32,
      paragraph: 16,
      heading: 24,
    },
  },
  {
    id: 'minimal-white',
    name: 'Minimal White',
    colors: {
      primary: '#000000',
      secondary: '#374151',
      accent: '#6B7280',
      background: '#FFFFFF',
      text: '#111827',
      textSecondary: '#6B7280',
    },
    fonts: {
      heading: 'Helvetica',
      body: 'Helvetica',
      caption: 'Helvetica',
    },
    spacing: {
      section: 24,
      paragraph: 14,
      heading: 20,
    },
  },
  {
    id: 'dark-mode',
    name: 'Dark Mode',
    colors: {
      primary: '#60A5FA',
      secondary: '#A78BFA',
      accent: '#FBBF24',
      background: '#111827',
      text: '#F9FAFB',
      textSecondary: '#D1D5DB',
    },
    fonts: {
      heading: 'Inter',
      body: 'Inter',
      caption: 'Inter',
    },
    spacing: {
      section: 32,
      paragraph: 16,
      heading: 24,
    },
  },
  {
    id: 'professional-blue',
    name: 'Professional Blue',
    colors: {
      primary: '#1E40AF',
      secondary: '#3B82F6',
      accent: '#F59E0B',
      background: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#4B5563',
    },
    fonts: {
      heading: 'Georgia',
      body: 'Arial',
      caption: 'Arial',
    },
    spacing: {
      section: 28,
      paragraph: 15,
      heading: 22,
    },
  },
  {
    id: 'warm-orange',
    name: 'Warm Orange',
    colors: {
      primary: '#EA580C',
      secondary: '#F97316',
      accent: '#F59E0B',
      background: '#FFFBEB',
      text: '#92400E',
      textSecondary: '#A16207',
    },
    fonts: {
      heading: 'Playfair Display',
      body: 'Source Sans Pro',
      caption: 'Source Sans Pro',
    },
    spacing: {
      section: 30,
      paragraph: 16,
      heading: 26,
    },
  },
  {
    id: 'elegant-purple',
    name: 'Elegant Purple',
    colors: {
      primary: '#7C3AED',
      secondary: '#A855F7',
      accent: '#EC4899',
      background: '#FAF5FF',
      text: '#581C87',
      textSecondary: '#7C2D12',
    },
    fonts: {
      heading: 'Crimson Text',
      body: 'Open Sans',
      caption: 'Open Sans',
    },
    spacing: {
      section: 32,
      paragraph: 16,
      heading: 24,
    },
  },
];

export function ThemeSelector({
  currentTheme,
  onThemeChange,
  isOpen,
  onClose,
}: ThemeSelectorProps) {
  const [customTheme, setCustomTheme] = useState<ProposalTheme>(currentTheme);
  const [isCustomizing, setIsCustomizing] = useState(false);

  const handleThemeSelect = (theme: ProposalTheme) => {
    onThemeChange(theme);
    onClose();
  };

  const handleCustomThemeSave = () => {
    onThemeChange(customTheme);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto'>
        <div className='p-6'>
          <div className='flex items-center justify-between mb-6'>
            <h2 className='text-2xl font-bold text-gray-900'>Choose a Theme</h2>
            <button
              onClick={onClose}
              className='text-gray-400 hover:text-gray-600 transition-colors'
            >
              <Eye size={24} />
            </button>
          </div>

          {!isCustomizing ? (
            <div className='space-y-6'>
              {/* Predefined Themes */}
              <div>
                <h3 className='text-lg font-semibold text-gray-900 mb-4'>
                  Predefined Themes
                </h3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                  {predefinedThemes.map(theme => (
                    <div
                      key={theme.id}
                      onClick={() => handleThemeSelect(theme)}
                      className={cn(
                        'relative p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:shadow-md',
                        currentTheme.id === theme.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      {currentTheme.id === theme.id && (
                        <div className='absolute top-2 right-2'>
                          <Check size={20} className='text-blue-600' />
                        </div>
                      )}

                      <div className='space-y-3'>
                        <div className='flex items-center gap-2'>
                          <Palette size={16} className='text-gray-500' />
                          <span className='font-medium text-gray-900'>
                            {theme.name}
                          </span>
                        </div>

                        {/* Color Preview */}
                        <div className='flex gap-1'>
                          <div
                            className='w-6 h-6 rounded border border-gray-200'
                            style={{ backgroundColor: theme.colors.primary }}
                          />
                          <div
                            className='w-6 h-6 rounded border border-gray-200'
                            style={{ backgroundColor: theme.colors.secondary }}
                          />
                          <div
                            className='w-6 h-6 rounded border border-gray-200'
                            style={{ backgroundColor: theme.colors.accent }}
                          />
                          <div
                            className='w-6 h-6 rounded border border-gray-200'
                            style={{ backgroundColor: theme.colors.background }}
                          />
                        </div>

                        {/* Font Preview */}
                        <div
                          className='text-sm'
                          style={{
                            fontFamily: theme.fonts.body,
                            color: theme.colors.text,
                          }}
                        >
                          <div
                            style={{
                              fontFamily: theme.fonts.heading,
                              fontSize: '16px',
                              fontWeight: 'bold',
                            }}
                          >
                            Sample Heading
                          </div>
                          <div style={{ color: theme.colors.textSecondary }}>
                            Sample body text with {theme.fonts.body} font
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customize Button */}
              <div className='flex justify-center'>
                <button
                  onClick={() => setIsCustomizing(true)}
                  className='flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors'
                >
                  <Palette size={16} />
                  Customize Theme
                </button>
              </div>
            </div>
          ) : (
            <div className='space-y-6'>
              <div className='flex items-center justify-between'>
                <h3 className='text-lg font-semibold text-gray-900'>
                  Customize Theme
                </h3>
                <button
                  onClick={() => setIsCustomizing(false)}
                  className='text-gray-500 hover:text-gray-700'
                >
                  Back to Themes
                </button>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Colors */}
                <div className='space-y-4'>
                  <h4 className='font-medium text-gray-900'>Colors</h4>
                  <div className='space-y-3'>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Primary Color
                      </label>
                      <input
                        type='color'
                        value={customTheme.colors.primary}
                        onChange={e =>
                          setCustomTheme({
                            ...customTheme,
                            colors: {
                              ...customTheme.colors,
                              primary: e.target.value,
                            },
                          })
                        }
                        className='w-full h-10 rounded border border-gray-300'
                      />
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Secondary Color
                      </label>
                      <input
                        type='color'
                        value={customTheme.colors.secondary}
                        onChange={e =>
                          setCustomTheme({
                            ...customTheme,
                            colors: {
                              ...customTheme.colors,
                              secondary: e.target.value,
                            },
                          })
                        }
                        className='w-full h-10 rounded border border-gray-300'
                      />
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Accent Color
                      </label>
                      <input
                        type='color'
                        value={customTheme.colors.accent}
                        onChange={e =>
                          setCustomTheme({
                            ...customTheme,
                            colors: {
                              ...customTheme.colors,
                              accent: e.target.value,
                            },
                          })
                        }
                        className='w-full h-10 rounded border border-gray-300'
                      />
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Background Color
                      </label>
                      <input
                        type='color'
                        value={customTheme.colors.background}
                        onChange={e =>
                          setCustomTheme({
                            ...customTheme,
                            colors: {
                              ...customTheme.colors,
                              background: e.target.value,
                            },
                          })
                        }
                        className='w-full h-10 rounded border border-gray-300'
                      />
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Text Color
                      </label>
                      <input
                        type='color'
                        value={customTheme.colors.text}
                        onChange={e =>
                          setCustomTheme({
                            ...customTheme,
                            colors: {
                              ...customTheme.colors,
                              text: e.target.value,
                            },
                          })
                        }
                        className='w-full h-10 rounded border border-gray-300'
                      />
                    </div>
                  </div>
                </div>

                {/* Fonts */}
                <div className='space-y-4'>
                  <h4 className='font-medium text-gray-900'>Typography</h4>
                  <div className='space-y-3'>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Heading Font
                      </label>
                      <select
                        value={customTheme.fonts.heading}
                        onChange={e =>
                          setCustomTheme({
                            ...customTheme,
                            fonts: {
                              ...customTheme.fonts,
                              heading: e.target.value,
                            },
                          })
                        }
                        className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                      >
                        <option value='Inter'>Inter</option>
                        <option value='Helvetica'>Helvetica</option>
                        <option value='Georgia'>Georgia</option>
                        <option value='Playfair Display'>
                          Playfair Display
                        </option>
                        <option value='Crimson Text'>Crimson Text</option>
                        <option value='Arial'>Arial</option>
                      </select>
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Body Font
                      </label>
                      <select
                        value={customTheme.fonts.body}
                        onChange={e =>
                          setCustomTheme({
                            ...customTheme,
                            fonts: {
                              ...customTheme.fonts,
                              body: e.target.value,
                            },
                          })
                        }
                        className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                      >
                        <option value='Inter'>Inter</option>
                        <option value='Helvetica'>Helvetica</option>
                        <option value='Arial'>Arial</option>
                        <option value='Source Sans Pro'>Source Sans Pro</option>
                        <option value='Open Sans'>Open Sans</option>
                        <option value='Times New Roman'>Times New Roman</option>
                      </select>
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Caption Font
                      </label>
                      <select
                        value={customTheme.fonts.caption}
                        onChange={e =>
                          setCustomTheme({
                            ...customTheme,
                            fonts: {
                              ...customTheme.fonts,
                              caption: e.target.value,
                            },
                          })
                        }
                        className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                      >
                        <option value='Inter'>Inter</option>
                        <option value='Helvetica'>Helvetica</option>
                        <option value='Arial'>Arial</option>
                        <option value='Source Sans Pro'>Source Sans Pro</option>
                        <option value='Open Sans'>Open Sans</option>
                        <option value='Times New Roman'>Times New Roman</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className='border border-gray-200 rounded-lg p-4'>
                <h4 className='font-medium text-gray-900 mb-3'>Preview</h4>
                <div
                  className='p-4 rounded'
                  style={{
                    backgroundColor: customTheme.colors.background,
                    color: customTheme.colors.text,
                    fontFamily: customTheme.fonts.body,
                  }}
                >
                  <h3
                    style={{
                      fontFamily: customTheme.fonts.heading,
                      fontSize: '20px',
                      fontWeight: 'bold',
                      color: customTheme.colors.primary,
                      marginBottom: '8px',
                    }}
                  >
                    Sample Heading
                  </h3>
                  <p
                    style={{
                      color: customTheme.colors.text,
                      marginBottom: '8px',
                    }}
                  >
                    This is a sample paragraph with the selected body font and
                    text color.
                  </p>
                  <p
                    style={{
                      color: customTheme.colors.textSecondary,
                      fontSize: '14px',
                      fontFamily: customTheme.fonts.caption,
                    }}
                  >
                    This is caption text with secondary color.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className='flex justify-end gap-3'>
                <button
                  onClick={() => setIsCustomizing(false)}
                  className='px-4 py-2 text-gray-600 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
                >
                  Cancel
                </button>
                <button
                  onClick={handleCustomThemeSave}
                  className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
                >
                  Apply Theme
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
