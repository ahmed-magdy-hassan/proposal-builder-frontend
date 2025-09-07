'use client';

interface DividerElementEditorProps {
  dividerStyle: string;
  setDividerStyle: (style: string) => void;
  dividerColor: string;
  setDividerColor: (color: string) => void;
  dividerThickness: number;
  setDividerThickness: (thickness: number) => void;
}

export function DividerElementEditor({
  dividerStyle,
  setDividerStyle,
  dividerColor,
  setDividerColor,
  dividerThickness,
  setDividerThickness,
}: DividerElementEditorProps) {
  return (
    <>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          Divider Style
        </label>
        <select
          value={dividerStyle}
          onChange={e => setDividerStyle(e.target.value)}
          className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        >
          <option value='solid'>Solid</option>
          <option value='dashed'>Dashed</option>
          <option value='dotted'>Dotted</option>
          <option value='double'>Double</option>
        </select>
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Color
          </label>
          <input
            type='color'
            value={dividerColor}
            onChange={e => setDividerColor(e.target.value)}
            className='w-full h-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Thickness (px)
          </label>
          <input
            type='number'
            value={dividerThickness}
            onChange={e => setDividerThickness(Number(e.target.value))}
            className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            min='1'
            max='10'
          />
        </div>
      </div>

      <div className='p-4 bg-gray-50 rounded-lg'>
        <div className='text-sm text-gray-600 mb-2'>Preview:</div>
        <div
          style={{
            borderTop: `${dividerThickness}px ${dividerStyle} ${dividerColor}`,
            width: '100%',
          }}
        />
      </div>
    </>
  );
}
