'use client';

interface TextElementEditorProps {
  text: string;
  setText: (text: string) => void;
  isRichText: boolean;
  setIsRichText: (isRichText: boolean) => void;
  fontSize: number;
  setFontSize: (fontSize: number) => void;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  setTextAlign: (align: 'left' | 'center' | 'right' | 'justify') => void;
  color: string;
  setColor: (color: string) => void;
  backgroundColor: string;
  setBackgroundColor: (color: string) => void;
  padding: number;
  setPadding: (padding: number) => void;
  margin: number;
  setMargin: (margin: number) => void;
}

export function TextElementEditor({
  text,
  setText,
  isRichText,
  setIsRichText,
  fontSize,
  setFontSize,
  textAlign,
  setTextAlign,
  color,
  setColor,
  backgroundColor,
  setBackgroundColor,
  padding,
  setPadding,
  margin,
  setMargin,
}: TextElementEditorProps) {
  return (
    <>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          Content
        </label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          rows={4}
          placeholder='Enter text content...'
        />
      </div>

      <div className='flex items-center gap-4'>
        <label className='flex items-center gap-2'>
          <input
            type='checkbox'
            checked={isRichText}
            onChange={e => setIsRichText(e.target.checked)}
            className='rounded'
          />
          <span className='text-sm text-gray-700'>Rich Text</span>
        </label>
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Font Size
          </label>
          <input
            type='number'
            value={fontSize}
            onChange={e => setFontSize(Number(e.target.value))}
            className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            min='8'
            max='72'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Text Align
          </label>
          <select
            value={textAlign}
            onChange={e =>
              setTextAlign(
                e.target.value as 'left' | 'center' | 'right' | 'justify'
              )
            }
            className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          >
            <option value='left'>Left</option>
            <option value='center'>Center</option>
            <option value='right'>Right</option>
            <option value='justify'>Justify</option>
          </select>
        </div>
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Text Color
          </label>
          <input
            type='color'
            value={color}
            onChange={e => setColor(e.target.value)}
            className='w-full h-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Background Color
          </label>
          <input
            type='color'
            value={backgroundColor}
            onChange={e => setBackgroundColor(e.target.value)}
            className='w-full h-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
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
            value={padding}
            onChange={e => setPadding(Number(e.target.value))}
            className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            min='0'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Margin (px)
          </label>
          <input
            type='number'
            value={margin}
            onChange={e => setMargin(Number(e.target.value))}
            className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            min='0'
          />
        </div>
      </div>
    </>
  );
}
