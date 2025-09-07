'use client';

interface SpacerElementEditorProps {
  spacerHeight: number;
  setSpacerHeight: (height: number) => void;
}

export function SpacerElementEditor({
  spacerHeight,
  setSpacerHeight,
}: SpacerElementEditorProps) {
  return (
    <div>
      <label className='block text-sm font-medium text-gray-700 mb-2'>
        Spacer Height (px)
      </label>
      <input
        type='number'
        value={spacerHeight}
        onChange={e => setSpacerHeight(Number(e.target.value))}
        className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        min='1'
        max='500'
      />
      <p className='text-xs text-gray-500 mt-1'>Height: {spacerHeight}px</p>
    </div>
  );
}
