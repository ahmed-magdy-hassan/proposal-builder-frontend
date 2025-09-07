'use client';

interface VideoElementEditorProps {
  videoSrc: string;
  setVideoSrc: (src: string) => void;
  videoTitle: string;
  setVideoTitle: (title: string) => void;
  videoWidth: number;
  setVideoWidth: (width: number) => void;
  videoHeight: number;
  setVideoHeight: (height: number) => void;
}

export function VideoElementEditor({
  videoSrc,
  setVideoSrc,
  videoTitle,
  setVideoTitle,
  videoWidth,
  setVideoWidth,
  videoHeight,
  setVideoHeight,
}: VideoElementEditorProps) {
  return (
    <>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          Video URL
        </label>
        <input
          type='url'
          value={videoSrc}
          onChange={e => setVideoSrc(e.target.value)}
          className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          placeholder='https://example.com/video.mp4'
        />
      </div>

      <div>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          Video Title
        </label>
        <input
          type='text'
          value={videoTitle}
          onChange={e => setVideoTitle(e.target.value)}
          className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          placeholder='Video title...'
        />
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Width (px)
          </label>
          <input
            type='number'
            value={videoWidth}
            onChange={e => setVideoWidth(Number(e.target.value))}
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
            value={videoHeight}
            onChange={e => setVideoHeight(Number(e.target.value))}
            className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            min='1'
          />
        </div>
      </div>
    </>
  );
}
