'use client';

interface ImageElementEditorProps {
  imageSrc: string;
  setImageSrc: (src: string) => void;
  imageAlt: string;
  setImageAlt: (alt: string) => void;
  imageWidth: number;
  setImageWidth: (width: number) => void;
  imageHeight: number;
  setImageHeight: (height: number) => void;
  imageCaption: string;
  setImageCaption: (caption: string) => void;
}

export function ImageElementEditor({
  imageSrc,
  setImageSrc,
  imageAlt,
  setImageAlt,
  imageWidth,
  setImageWidth,
  imageHeight,
  setImageHeight,
  imageCaption,
  setImageCaption,
}: ImageElementEditorProps) {
  return (
    <>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          Image URL
        </label>
        <input
          type='url'
          value={imageSrc}
          onChange={e => setImageSrc(e.target.value)}
          className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          placeholder='https://example.com/image.jpg'
        />
      </div>

      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          Alt Text
        </label>
        <input
          type='text'
          value={imageAlt}
          onChange={e => setImageAlt(e.target.value)}
          className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          placeholder='Describe the image...'
        />
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Width (px)
          </label>
          <input
            type='number'
            value={imageWidth}
            onChange={e => setImageWidth(Number(e.target.value))}
            className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            min='1'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Height (px)
          </label>
          <input
            type='number'
            value={imageHeight}
            onChange={e => setImageHeight(Number(e.target.value))}
            className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            min='1'
          />
        </div>
      </div>

      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          Caption
        </label>
        <input
          type='text'
          value={imageCaption}
          onChange={e => setImageCaption(e.target.value)}
          className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          placeholder='Image caption...'
        />
      </div>
    </>
  );
}
