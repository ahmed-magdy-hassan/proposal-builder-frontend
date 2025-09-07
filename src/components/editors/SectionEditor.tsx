'use client';

import {
  Plus,
  Type,
  Image,
  Table,
  Square,
  Minus,
  GripVertical,
  Edit3,
  Trash2,
  Copy,
  Palette,
} from 'lucide-react';
import React, { useState } from 'react';

import { useProposalContext } from '@/contexts/EventDrivenProposalContext';
import { ProposalSection } from '@/types';

import { ContentEditor } from './ContentEditor';
import { PageStyleEditor } from './PageStyleEditor';

interface SectionEditorProps {
  section: ProposalSection;
}

export function SectionEditor({ section }: SectionEditorProps) {
  const {
    updateSection,
    addContent,
    updateContent,
    deleteContent,
    reorderContent,
  } = useProposalContext();
  const [isAddingContent, setIsAddingContent] = useState(false);
  const [editingContent, setEditingContent] = useState<string | null>(null);
  const [showPageStyleEditor, setShowPageStyleEditor] = useState(false);

  const handleAddContent = (type: string) => {
    const newContent = {
      type,
      data: getDefaultContentData(type),
      isVisible: true,
    };
    addContent(section.id, newContent);
    setIsAddingContent(false);
  };

  const handlePageStyleUpdate = (pageStyles: any) => {
    updateSection(section.id, { pageStyles });
  };

  const getDefaultContentData = (type: string) => {
    switch (type) {
      case 'text':
        return { text: 'Enter your text here...', isRichText: true };
      case 'image':
        return { src: '', alt: 'Image description', alignment: 'center' };
      case 'table':
        return {
          headers: ['Item', 'Description', 'Price'],
          rows: [['Item 1', 'Description 1', '$100']],
          hasSubtotal: false,
          hasTotal: false,
          currency: 'USD',
        };
      case 'image-text':
        return {
          image: { src: '', alt: 'Image description', alignment: 'left' },
          text: { text: 'Enter your text here...', isRichText: true },
          layout: 'image-left',
        };
      case 'colored-background':
        return {
          backgroundColor: '#f3f4f6',
          textColor: '#1f2937',
          text: { text: 'Enter your text here...', isRichText: true },
          padding: 20,
        };
      case 'spacer':
        return { height: 20 };
      case 'divider':
        return { style: 'solid', color: '#e5e7eb', thickness: 1 };
      default:
        return {};
    }
  };

  const contentTypes = [
    { type: 'text', label: 'Text', icon: Type },
    { type: 'image', label: 'Image', icon: Image },
    { type: 'table', label: 'Table', icon: Table },
    { type: 'image-text', label: 'Image + Text', icon: Square },
    { type: 'colored-background', label: 'Colored Background', icon: Square },
    { type: 'spacer', label: 'Spacer', icon: Minus },
    { type: 'divider', label: 'Divider', icon: Minus },
  ];

  return (
    <div className='h-full flex flex-col'>
      {/* Header */}
      <div className='p-4 border-b border-gray-200 bg-gray-50'>
        <div className='flex items-center justify-between mb-2'>
          <h2 className='text-lg font-semibold text-gray-900'>
            {section.title}
          </h2>
          <div className='flex items-center gap-1'>
            <button
              onClick={() => setShowPageStyleEditor(true)}
              className='p-1 text-gray-500 hover:text-gray-700'
              title='Page Styles'
            >
              <Palette size={16} />
            </button>
            <button className='p-1 text-gray-500 hover:text-gray-700'>
              <Copy size={16} />
            </button>
            <button className='p-1 text-gray-500 hover:text-gray-700'>
              <Edit3 size={16} />
            </button>
          </div>
        </div>
        <p className='text-sm text-gray-500 capitalize'>
          {section.type.replace('-', ' ')} Section
        </p>
        {section.pageStyles && (
          <div className='mt-2 flex items-center gap-2'>
            <div
              className='w-3 h-3 rounded-full border border-gray-300'
              style={{
                backgroundColor:
                  section.pageStyles.backgroundColor || '#ffffff',
              }}
            />
            <span className='text-xs text-gray-600'>
              {section.pageStyles.backgroundType === 'gradient'
                ? 'Gradient'
                : 'Solid'}{' '}
              background
            </span>
          </div>
        )}
      </div>

      {/* Content List */}
      <div className='flex-1 overflow-y-auto p-4'>
        <div className='space-y-3'>
          {section.content
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((content, index) => (
              <div key={content.id}>
                {editingContent === content.id ? (
                  <ContentEditor
                    content={content}
                    onSave={updates => {
                      updateContent(section.id, content.id, updates);
                      setEditingContent(null);
                    }}
                    onCancel={() => setEditingContent(null)}
                  />
                ) : (
                  <div className='group flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors'>
                    <GripVertical
                      size={16}
                      className='text-gray-400 cursor-move hover:text-gray-600'
                    />

                    <div className='flex-1 min-w-0'>
                      <div className='font-medium text-sm text-gray-900 capitalize'>
                        {content.type.replace('-', ' ')}
                      </div>
                      <div className='text-xs text-gray-500 truncate'>
                        {content.type === 'text' &&
                          content.data?.text?.substring(0, 50)}
                        {content.type === 'image' && content.data?.alt}
                        {content.type === 'table' &&
                          `${content.data?.rows?.length || 0} rows`}
                        {content.type === 'image-text' && 'Image with text'}
                        {content.type === 'colored-background' &&
                          'Colored background'}
                        {content.type === 'spacer' &&
                          `${content.data?.height || 20}px spacer`}
                        {content.type === 'divider' && 'Divider line'}
                      </div>
                    </div>

                    <div className='flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity'>
                      <button
                        onClick={() => setEditingContent(content.id)}
                        className='p-1 text-gray-400 hover:text-gray-600'
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => deleteContent(section.id, content.id)}
                        className='p-1 text-gray-400 hover:text-red-600'
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}

          {section.content.length === 0 && (
            <div className='text-center py-8'>
              <div className='w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center'>
                <Plus size={20} className='text-gray-400' />
              </div>
              <p className='text-sm text-gray-500 mb-2'>No content yet</p>
              <p className='text-xs text-gray-400'>
                Add content to build your section
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Content Button */}
      <div className='p-4 border-t border-gray-200 bg-gray-50'>
        {isAddingContent ? (
          <div className='space-y-2'>
            <p className='text-sm font-medium text-gray-700'>
              Choose content type:
            </p>
            <div className='grid grid-cols-2 gap-2'>
              {contentTypes.map(({ type, label, icon: Icon }) => (
                <button
                  key={type}
                  onClick={() => handleAddContent(type)}
                  className='flex items-center gap-2 p-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors'
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsAddingContent(false)}
              className='w-full p-2 text-sm text-gray-500 hover:text-gray-700 transition-colors'
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsAddingContent(true)}
            className='w-full flex items-center justify-center gap-2 p-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors'
          >
            <Plus size={16} />
            Add Content
          </button>
        )}
      </div>

      {/* Page Style Editor Modal */}
      {showPageStyleEditor && (
        <PageStyleEditor
          pageStyles={section.pageStyles || {}}
          onUpdate={handlePageStyleUpdate}
          onClose={() => setShowPageStyleEditor(false)}
        />
      )}
    </div>
  );
}
