'use client';

import Blockquote from '@tiptap/extension-blockquote';
import Code from '@tiptap/extension-code';
import CodeBlock from '@tiptap/extension-code-block';
import Highlight from '@tiptap/extension-highlight';
import HorizontalRule from '@tiptap/extension-horizontal-rule';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Strike from '@tiptap/extension-strike';
import TextAlign from '@tiptap/extension-text-align';
import Typography from '@tiptap/extension-typography';
import Underline from '@tiptap/extension-underline';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Code as CodeIcon,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link as LinkIcon,
  Image as ImageIcon,
  Minus,
  Highlighter,
} from 'lucide-react';
import React, { useCallback, useState, useEffect } from 'react';

import { cn } from '@/lib/utils';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  className?: string;
}

function RichTextEditorComponent({
  content,
  onChange,
  placeholder = 'Start typing...',
  className,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Underline,
      Strike,
      Highlight.configure({
        multicolor: true,
      }),
      Code,
      CodeBlock,
      Blockquote,
      HorizontalRule,
      Image.configure({
        HTMLAttributes: {
          class: 'rounded-lg max-w-full h-auto',
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline',
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
      Typography,
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none focus:outline-none min-h-[200px] p-4',
      },
    },
    immediatelyRender: false,
  });

  const setLink = useCallback(() => {
    const previousUrl = editor?.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);

    // cancelled
    if (url === null) {
      return;
    }

    // empty
    if (url === '') {
      editor?.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    // update link
    editor
      ?.chain()
      .focus()
      .extendMarkRange('link')
      .setLink({ href: url })
      .run();
  }, [editor]);

  const addImage = useCallback(() => {
    const url = window.prompt('Image URL');
    if (url) {
      editor?.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  if (!editor) {
    return null;
  }

  return (
    <div
      className={cn(
        'border border-gray-200 rounded-lg overflow-hidden',
        className
      )}
    >
      {/* Toolbar */}
      <div className='flex flex-wrap items-center gap-1 p-2 bg-gray-50 border-b border-gray-200'>
        {/* Text Formatting */}
        <div className='flex items-center gap-1 pr-2 border-r border-gray-300'>
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('bold') && 'bg-gray-300'
            )}
          >
            <Bold size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('italic') && 'bg-gray-300'
            )}
          >
            <Italic size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('underline') && 'bg-gray-300'
            )}
          >
            <UnderlineIcon size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('strike') && 'bg-gray-300'
            )}
          >
            <Strikethrough size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleCode().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('code') && 'bg-gray-300'
            )}
          >
            <CodeIcon size={16} />
          </button>
        </div>

        {/* Headings */}
        <div className='flex items-center gap-1 pr-2 border-r border-gray-300'>
          <button
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('heading', { level: 1 }) && 'bg-gray-300'
            )}
          >
            <Heading1 size={16} />
          </button>
          <button
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('heading', { level: 2 }) && 'bg-gray-300'
            )}
          >
            <Heading2 size={16} />
          </button>
          <button
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 3 }).run()
            }
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('heading', { level: 3 }) && 'bg-gray-300'
            )}
          >
            <Heading3 size={16} />
          </button>
        </div>

        {/* Lists */}
        <div className='flex items-center gap-1 pr-2 border-r border-gray-300'>
          <button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('bulletList') && 'bg-gray-300'
            )}
          >
            <List size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('orderedList') && 'bg-gray-300'
            )}
          >
            <ListOrdered size={16} />
          </button>
        </div>

        {/* Alignment */}
        <div className='flex items-center gap-1 pr-2 border-r border-gray-300'>
          <button
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive({ textAlign: 'left' }) && 'bg-gray-300'
            )}
          >
            <AlignLeft size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive({ textAlign: 'center' }) && 'bg-gray-300'
            )}
          >
            <AlignCenter size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive({ textAlign: 'right' }) && 'bg-gray-300'
            )}
          >
            <AlignRight size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive({ textAlign: 'justify' }) && 'bg-gray-300'
            )}
          >
            <AlignJustify size={16} />
          </button>
        </div>

        {/* Special Elements */}
        <div className='flex items-center gap-1 pr-2 border-r border-gray-300'>
          <button
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('blockquote') && 'bg-gray-300'
            )}
          >
            <Quote size={16} />
          </button>
          <button
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            className='p-2 rounded hover:bg-gray-200 transition-colors'
          >
            <Minus size={16} />
          </button>
        </div>

        {/* Media */}
        <div className='flex items-center gap-1 pr-2 border-r border-gray-300'>
          <button
            onClick={setLink}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('link') && 'bg-gray-300'
            )}
          >
            <LinkIcon size={16} />
          </button>
          <button
            onClick={addImage}
            className='p-2 rounded hover:bg-gray-200 transition-colors'
          >
            <ImageIcon size={16} />
          </button>
        </div>

        {/* Colors */}
        <div className='flex items-center gap-1'>
          <button
            onClick={() => editor.chain().focus().toggleHighlight().run()}
            className={cn(
              'p-2 rounded hover:bg-gray-200 transition-colors',
              editor.isActive('highlight') && 'bg-gray-300'
            )}
          >
            <Highlighter size={16} />
          </button>
        </div>
      </div>

      {/* Editor Content */}
      <EditorContent editor={editor} />
    </div>
  );
}

export function RichTextEditor({
  content,
  onChange,
  placeholder = 'Start typing...',
  className,
}: RichTextEditorProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div
        className={cn(
          'border border-gray-300 rounded-lg min-h-[200px] p-4',
          className
        )}
      >
        <div className='text-gray-500 text-sm'>Loading editor...</div>
      </div>
    );
  }

  return (
    <RichTextEditorComponent
      content={content}
      onChange={onChange}
      placeholder={placeholder}
      className={className}
    />
  );
}
