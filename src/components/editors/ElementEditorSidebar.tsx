'use client';

import { useElementEditor } from '@/hooks/useElementEditor';
import { ElementEditorProps } from '@/types/toolbar';

import {
  DividerElementEditor,
  ImageElementEditor,
  SpacerElementEditor,
  TableElementEditor,
  TextElementEditor,
  VideoElementEditor,
} from './element-editors';

// Element Editor Component (refactored from large ElementEditorSidebar)
function ElementEditor({ element, onCancel }: ElementEditorProps) {
  const { elementData, isEditingContainer, state, updateState, handleUndo } =
    useElementEditor({ element });

  if (!elementData) {
    return (
      <div className='space-y-4'>
        <div className='text-red-500'>
          <h3 className='text-lg font-semibold'>Element Not Found</h3>
          <p className='text-sm'>
            Could not find element with ID: {element.elementId}
          </p>
          <p className='text-sm'>Container ID: {element.containerId}</p>
          <p className='text-sm'>Section ID: {element.sectionId}</p>
        </div>
        <button
          onClick={onCancel}
          className='px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors'
        >
          Close
        </button>
      </div>
    );
  }

  const renderElementFields = () => {
    switch (elementData.type) {
      case 'text':
        return (
          <TextElementEditor
            text={state.text}
            setText={text => updateState({ text })}
            isRichText={state.isRichText}
            setIsRichText={isRichText => updateState({ isRichText })}
            fontSize={state.fontSize}
            setFontSize={fontSize => updateState({ fontSize })}
            textAlign={state.textAlign}
            setTextAlign={textAlign => updateState({ textAlign })}
            color={state.color}
            setColor={color => updateState({ color })}
            backgroundColor={state.backgroundColor}
            setBackgroundColor={backgroundColor =>
              updateState({ backgroundColor })
            }
            padding={state.padding}
            setPadding={padding => updateState({ padding })}
            margin={state.margin}
            setMargin={margin => updateState({ margin })}
          />
        );

      case 'image':
        return (
          <ImageElementEditor
            imageSrc={state.imageSrc}
            setImageSrc={imageSrc => updateState({ imageSrc })}
            imageAlt={state.imageAlt}
            setImageAlt={imageAlt => updateState({ imageAlt })}
            imageWidth={state.imageWidth}
            setImageWidth={imageWidth => updateState({ imageWidth })}
            imageHeight={state.imageHeight}
            setImageHeight={imageHeight => updateState({ imageHeight })}
            imageCaption={state.imageCaption}
            setImageCaption={imageCaption => updateState({ imageCaption })}
          />
        );

      case 'video':
        return (
          <VideoElementEditor
            videoSrc={state.videoSrc}
            setVideoSrc={videoSrc => updateState({ videoSrc })}
            videoTitle={state.videoTitle}
            setVideoTitle={videoTitle => updateState({ videoTitle })}
            videoWidth={state.videoWidth}
            setVideoWidth={videoWidth => updateState({ videoWidth })}
            videoHeight={state.videoHeight}
            setVideoHeight={videoHeight => updateState({ videoHeight })}
          />
        );

      case 'table':
        return (
          <TableElementEditor
            tableHeaders={state.tableHeaders}
            setTableHeaders={tableHeaders => updateState({ tableHeaders })}
            tableRows={state.tableRows}
            setTableRows={tableRows => updateState({ tableRows })}
          />
        );

      case 'spacer':
        return (
          <SpacerElementEditor
            spacerHeight={state.spacerHeight}
            setSpacerHeight={spacerHeight => updateState({ spacerHeight })}
          />
        );

      case 'divider':
        return (
          <DividerElementEditor
            dividerStyle={state.dividerStyle}
            setDividerStyle={dividerStyle => updateState({ dividerStyle })}
            dividerColor={state.dividerColor}
            setDividerColor={dividerColor => updateState({ dividerColor })}
            dividerThickness={state.dividerThickness}
            setDividerThickness={dividerThickness =>
              updateState({ dividerThickness })
            }
          />
        );

      default:
        return (
          <div className='text-gray-500 text-center py-8'>
            <p>
              Element type &quot;{elementData.type}&quot; is not supported for
              editing.
            </p>
          </div>
        );
    }
  };

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <h3 className='text-lg font-semibold text-gray-900'>
          Edit{' '}
          {isEditingContainer
            ? 'Container'
            : elementData.type.charAt(0).toUpperCase() +
              elementData.type.slice(1)}
        </h3>
        <div className='flex gap-2'>
          <button
            onClick={handleUndo}
            className='px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors'
          >
            Undo
          </button>
          <button
            onClick={onCancel}
            className='px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition-colors'
          >
            Close
          </button>
        </div>
      </div>

      <div className='space-y-4'>{renderElementFields()}</div>
    </div>
  );
}

export default ElementEditor;
