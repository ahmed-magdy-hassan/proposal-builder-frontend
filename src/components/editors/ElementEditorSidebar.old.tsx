'use client';

import React from 'react';

import { useProposalContext } from '@/contexts/EventDrivenProposalContext';
import { Container, ContainerElement, ContainerStyles } from '@/types';

// Element Editor Component (moved from Sidebar.tsx)
function ElementEditor({
  element,
  onCancel,
}: {
  element: { sectionId: string; containerId: string; elementId: string };
  onCancel: () => void;
}) {
  const { updateContainerElement, updateContainer } = useProposalContext();

  // Use refs to avoid dependency issues
  const updateContainerElementRef = React.useRef(updateContainerElement);
  const updateContainerRef = React.useRef(updateContainer);

  // Keep refs updated
  React.useEffect(() => {
    updateContainerElementRef.current = updateContainerElement;
    updateContainerRef.current = updateContainer;
  }, [updateContainerElement, updateContainer]);
  const { proposal } = useProposalContext();
  const section = proposal.sections.find(s => s.id === element.sectionId);
  const container = section?.containers?.find(
    c => c.id === element.containerId
  );

  // Search for element in container children, including nested containers
  const findElement = (
    container: Container,
    elementId: string
  ): ContainerElement | null => {
    if (!container?.children) return null;

    // First, check direct children
    const directChild = container.children.find(
      (e: ContainerElement) => e.id === elementId
    );
    if (directChild) return directChild;

    // Then, search in nested containers
    for (const child of container.children) {
      if (child.type === 'container' && child.children) {
        // Create a temporary Container object for the nested container
        const nestedContainer: Container = {
          id: child.id,
          type: 'container',
          columns: 1,
          layout: 'equal',
          children: child.children || [],
          styles: (child.styles as ContainerStyles) || {},
          order: child.order,
          isVisible: child.isVisible || true,
        };
        const nestedElement = findElement(nestedContainer, elementId);
        if (nestedElement) return nestedElement;
      }
    }

    return null;
  };

  // Check if we're editing a container (when elementId matches containerId)
  const isEditingContainer = element.elementId === element.containerId;
  const elementData = isEditingContainer
    ? // If editing container, create a mock element from container data
      ({
        id: container?.id || '',
        type: 'container' as const,
        data: {},
        styles: container?.styles || {},
        order: container?.order || 0,
        children: container?.children || [],
      } as ContainerElement)
    : // Otherwise, find the element
      container
      ? findElement(container, element.elementId)
      : null;

  // Debug logging
  console.log('ElementEditor - Looking for element:', {
    sectionId: element.sectionId,
    containerId: element.containerId,
    elementId: element.elementId,
    foundElement: elementData,
    container: container,
  });

  // Text element state
  const [text, setText] = React.useState(String(elementData?.data?.text || ''));
  const [isRichText, setIsRichText] = React.useState(
    Boolean(elementData?.data?.isRichText)
  );

  // Image element state
  const [imageSrc, setImageSrc] = React.useState(
    String(elementData?.data?.src || '')
  );
  const [imageAlt, setImageAlt] = React.useState(
    String(elementData?.data?.alt || '')
  );
  const [imageWidth, setImageWidth] = React.useState(
    elementData?.data?.width || 300
  );
  const [imageHeight, setImageHeight] = React.useState(
    elementData?.data?.height || 200
  );
  const [imageCaption, setImageCaption] = React.useState(
    String(elementData?.data?.caption || '')
  );

  // Video element state
  const [videoSrc, setVideoSrc] = React.useState(
    String(elementData?.data?.src || '')
  );
  const [videoTitle, setVideoTitle] = React.useState(
    String(elementData?.data?.title || '')
  );
  const [videoWidth, setVideoWidth] = React.useState(
    elementData?.data?.width || 560
  );
  const [videoHeight, setVideoHeight] = React.useState(
    elementData?.data?.height || 315
  );

  // Table element state
  const [tableHeaders, setTableHeaders] = React.useState<string[]>(
    Array.isArray(elementData?.data?.headers)
      ? elementData.data.headers
      : ['Column 1', 'Column 2']
  );
  const [tableRows, setTableRows] = React.useState<(string | number)[][]>(
    Array.isArray(elementData?.data?.rows)
      ? elementData.data.rows
      : [['Row 1 Col 1', 'Row 1 Col 2']]
  );

  // Spacer element state
  const [spacerHeight, setSpacerHeight] = React.useState(
    elementData?.data?.height || 20
  );

  // Divider element state
  const [dividerStyle, setDividerStyle] = React.useState(
    elementData?.data?.style || 'solid'
  );
  const [dividerColor, setDividerColor] = React.useState(
    String(elementData?.data?.color || '#000000')
  );
  const [dividerThickness, setDividerThickness] = React.useState(
    elementData?.data?.thickness || 1
  );

  // Common styles
  const [fontSize, setFontSize] = React.useState(
    (elementData?.styles as any)?.fontSize || 16
  );
  const [textAlign, setTextAlign] = React.useState<
    'left' | 'center' | 'right' | 'justify'
  >(
    ((elementData?.styles as any)?.textAlign as
      | 'left'
      | 'center'
      | 'right'
      | 'justify') || 'left'
  );
  const [color, setColor] = React.useState(
    (elementData?.styles as any)?.color || '#000000'
  );
  const [backgroundColor, setBackgroundColor] = React.useState(
    (elementData?.styles as any)?.backgroundColor || '#ffffff'
  );
  const [padding, setPadding] = React.useState(
    typeof (elementData?.styles as any)?.padding === 'number'
      ? (elementData?.styles as any).padding
      : 0
  );
  const [margin, setMargin] = React.useState(
    typeof (elementData?.styles as any)?.margin === 'number'
      ? (elementData?.styles as any).margin
      : 0
  );

  // Store original values for undo functionality
  const [originalValues] = React.useState(() => ({
    text: String(elementData?.data?.text || ''),
    isRichText: Boolean(elementData?.data?.isRichText),
    imageSrc: String(elementData?.data?.src || ''),
    imageAlt: String(elementData?.data?.alt || ''),
    imageWidth: elementData?.data?.width || 300,
    imageHeight: elementData?.data?.height || 200,
    imageCaption: String(elementData?.data?.caption || ''),
    videoSrc: String(elementData?.data?.src || ''),
    videoTitle: String(elementData?.data?.title || ''),
    videoWidth: elementData?.data?.width || 560,
    videoHeight: elementData?.data?.height || 315,
    tableHeaders: Array.isArray(elementData?.data?.headers)
      ? elementData.data.headers
      : ['Column 1', 'Column 2'],
    tableRows: Array.isArray(elementData?.data?.rows)
      ? elementData.data.rows
      : [['Row 1 Col 1', 'Row 1 Col 2']],
    spacerHeight: elementData?.data?.height || 20,
    dividerStyle: elementData?.data?.style || 'solid',
    dividerColor: String(elementData?.data?.color || '#000000'),
    dividerThickness: elementData?.data?.thickness || 1,
    fontSize: (elementData?.styles as any)?.fontSize || 16,
    textAlign:
      ((elementData?.styles as any)?.textAlign as
        | 'left'
        | 'center'
        | 'right'
        | 'justify') || 'left',
    color: (elementData?.styles as any)?.color || '#000000',
    backgroundColor: (elementData?.styles as any)?.backgroundColor || '#ffffff',
    padding:
      typeof (elementData?.styles as any)?.padding === 'number'
        ? (elementData?.styles as any).padding
        : 0,
    margin:
      typeof (elementData?.styles as any)?.margin === 'number'
        ? (elementData?.styles as any).margin
        : 0,
  }));

  // Live update function that applies changes immediately
  const applyLiveUpdate = React.useCallback(() => {
    if (!elementData) return;

    if (isEditingContainer) {
      // For containers, update the container directly
      const updatedContainer = {
        ...container,
        styles: {
          ...container?.styles,
          backgroundColor,
          padding: {
            top: padding,
            right: padding,
            bottom: padding,
            left: padding,
          },
          margin: { top: margin, right: margin, bottom: margin, left: margin },
        },
      };
      updateContainerRef.current(
        element.sectionId,
        element.containerId,
        updatedContainer
      );
      return;
    }

    let updatedData = { ...elementData.data };
    let updatedStyles = { ...elementData.styles };

    switch (elementData.type) {
      case 'text':
        updatedData = { ...updatedData, text, isRichText };
        updatedStyles = {
          ...updatedStyles,
          fontSize,
          textAlign,
          color,
          backgroundColor,
          padding: {
            top: padding,
            right: padding,
            bottom: padding,
            left: padding,
          },
          margin: { top: margin, right: margin, bottom: margin, left: margin },
        };
        break;
      case 'image':
        updatedData = {
          ...updatedData,
          src: imageSrc,
          alt: imageAlt,
          width: imageWidth,
          height: imageHeight,
          caption: imageCaption,
        };
        updatedStyles = {
          ...updatedStyles,
          padding: {
            top: padding,
            right: padding,
            bottom: padding,
            left: padding,
          },
          margin: { top: margin, right: margin, bottom: margin, left: margin },
        };
        break;
      case 'video':
        updatedData = {
          ...updatedData,
          src: videoSrc,
          title: videoTitle,
          width: videoWidth,
          height: videoHeight,
        };
        updatedStyles = {
          ...updatedStyles,
          padding: {
            top: padding,
            right: padding,
            bottom: padding,
            left: padding,
          },
          margin: { top: margin, right: margin, bottom: margin, left: margin },
        };
        break;
      case 'table':
        updatedData = {
          ...updatedData,
          headers: tableHeaders,
          rows: tableRows,
        };
        updatedStyles = {
          ...updatedStyles,
          padding: {
            top: padding,
            right: padding,
            bottom: padding,
            left: padding,
          },
          margin: { top: margin, right: margin, bottom: margin, left: margin },
        };
        break;
      case 'spacer':
        updatedData = { ...updatedData, height: spacerHeight };
        break;
      case 'divider':
        updatedData = {
          ...updatedData,
          style: dividerStyle,
          color: dividerColor,
          thickness: dividerThickness,
        };
        updatedStyles = {
          ...updatedStyles,
          padding: {
            top: padding,
            right: padding,
            bottom: padding,
            left: padding,
          },
          margin: { top: margin, right: margin, bottom: margin, left: margin },
        };
        break;
    }

    const updatedElement: ContainerElement = {
      ...elementData,
      data: updatedData,
      styles: updatedStyles,
    };
    updateContainerElementRef.current(
      element.sectionId,
      element.containerId,
      element.elementId,
      updatedElement
    );
  }, [
    elementData,
    isEditingContainer,
    container,
    text,
    isRichText,
    imageSrc,
    imageAlt,
    imageWidth,
    imageHeight,
    imageCaption,
    videoSrc,
    videoTitle,
    videoWidth,
    videoHeight,
    tableHeaders,
    tableRows,
    spacerHeight,
    dividerStyle,
    dividerColor,
    dividerThickness,
    fontSize,
    textAlign,
    color,
    backgroundColor,
    padding,
    margin,
    element.sectionId,
    element.containerId,
    element.elementId,
  ]);

  // Apply live updates when values change with debouncing
  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      applyLiveUpdate();
    }, 100); // Debounce updates by 100ms

    return () => clearTimeout(timeoutId);
  }, [applyLiveUpdate]);

  // Undo function to restore original values
  const handleUndo = () => {
    setText(originalValues.text);
    setIsRichText(originalValues.isRichText);
    setImageSrc(originalValues.imageSrc);
    setImageAlt(originalValues.imageAlt);
    setImageWidth(originalValues.imageWidth);
    setImageHeight(originalValues.imageHeight);
    setImageCaption(originalValues.imageCaption);
    setVideoSrc(originalValues.videoSrc);
    setVideoTitle(originalValues.videoTitle);
    setVideoWidth(originalValues.videoWidth);
    setVideoHeight(originalValues.videoHeight);
    setTableHeaders(originalValues.tableHeaders);
    setTableRows(originalValues.tableRows);
    setSpacerHeight(originalValues.spacerHeight);
    setDividerStyle(originalValues.dividerStyle);
    setDividerColor(originalValues.dividerColor);
    setDividerThickness(originalValues.dividerThickness);
    setFontSize(originalValues.fontSize);
    setTextAlign(originalValues.textAlign);
    setColor(originalValues.color);
    setBackgroundColor(originalValues.backgroundColor);
    setPadding(originalValues.padding);
    setMargin(originalValues.margin);
  };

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
          </>
        );

      case 'image':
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
                placeholder='Describe the image'
              />
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Width (px)
                </label>
                <input
                  type='number'
                  value={String(imageWidth)}
                  onChange={e => setImageWidth(Number(e.target.value))}
                  className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  min='50'
                  max='1200'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Height (px)
                </label>
                <input
                  type='number'
                  value={String(imageHeight)}
                  onChange={e => setImageHeight(Number(e.target.value))}
                  className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  min='50'
                  max='800'
                />
              </div>
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Caption (optional)
              </label>
              <input
                type='text'
                value={imageCaption}
                onChange={e => setImageCaption(e.target.value)}
                className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                placeholder='Image caption'
              />
            </div>
          </>
        );

      case 'video':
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
                placeholder='https://youtube.com/watch?v=...'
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
                placeholder='Video title'
              />
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Width (px)
                </label>
                <input
                  type='number'
                  value={String(videoWidth)}
                  onChange={e => setVideoWidth(Number(e.target.value))}
                  className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  min='200'
                  max='1200'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Height (px)
                </label>
                <input
                  type='number'
                  value={String(videoHeight)}
                  onChange={e => setVideoHeight(Number(e.target.value))}
                  className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  min='150'
                  max='800'
                />
              </div>
            </div>
          </>
        );

      case 'table':
        return (
          <>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Headers (comma-separated)
              </label>
              <input
                type='text'
                value={tableHeaders.join(', ')}
                onChange={e =>
                  setTableHeaders(e.target.value.split(',').map(h => h.trim()))
                }
                className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                placeholder='Header 1, Header 2, Header 3'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Rows (one per line, comma-separated values)
              </label>
              <textarea
                value={tableRows.map(row => row.join(', ')).join('\n')}
                onChange={e =>
                  setTableRows(
                    e.target.value
                      .split('\n')
                      .map(row => row.split(',').map(cell => cell.trim()))
                  )
                }
                className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                rows={4}
                placeholder='Row 1 Col 1, Row 1 Col 2, Row 1 Col 3&#10;Row 2 Col 1, Row 2 Col 2, Row 2 Col 3'
              />
            </div>
          </>
        );

      case 'spacer':
        return (
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Height (px)
            </label>
            <input
              type='number'
              value={String(spacerHeight)}
              onChange={e => setSpacerHeight(Number(e.target.value))}
              className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              min='1'
              max='200'
            />
          </div>
        );

      case 'divider':
        return (
          <>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Style
              </label>
              <select
                value={String(dividerStyle)}
                onChange={e => setDividerStyle(e.target.value)}
                className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              >
                <option value='solid'>Solid</option>
                <option value='dashed'>Dashed</option>
                <option value='dotted'>Dotted</option>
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
                  value={String(dividerThickness)}
                  onChange={e => setDividerThickness(Number(e.target.value))}
                  className='w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                  min='1'
                  max='10'
                />
              </div>
            </div>
          </>
        );

      case 'container':
        return (
          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Container Settings
              </label>
              <p className='text-sm text-gray-500'>
                Container editing is not fully implemented yet.
              </p>
              <p className='text-sm text-gray-500'>
                Columns: {container?.columns || 1}
              </p>
              <p className='text-sm text-gray-500'>
                Layout: {container?.layout || 'equal'}
              </p>
            </div>
          </div>
        );

      default:
        return (
          <div className='text-gray-500'>
            No editor available for this element type.
          </div>
        );
    }
  };

  const renderCommonStyles = () => {
    if (elementData.type === 'spacer') return null;

    return (
      <>
        <div className='border-t pt-4'>
          <h4 className='text-sm font-medium text-gray-700 mb-3'>Styling</h4>

          {elementData.type === 'text' && (
            <div className='grid grid-cols-2 gap-4 mb-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Font Size
                </label>
                <input
                  type='number'
                  value={String(fontSize)}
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
                  value={String(textAlign)}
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
          )}

          <div className='grid grid-cols-2 gap-4 mb-4'>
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
                value={String(padding)}
                onChange={e => setPadding(Number(e.target.value))}
                className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                min='0'
                max='100'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Margin (px)
              </label>
              <input
                type='number'
                value={String(margin)}
                onChange={e => setMargin(Number(e.target.value))}
                className='w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                min='0'
                max='100'
              />
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className='space-y-4'>
      <div className='flex items-center gap-2 mb-4'>
        <span className='text-lg'>
          {getElementTypes().find(t => t.type === elementData.type)?.icon}
        </span>
        <h3 className='text-lg font-semibold capitalize'>
          {elementData.type} Element
        </h3>
      </div>

      {renderElementFields()}
      {renderCommonStyles()}

      <div className='flex justify-between items-center pt-4 border-t'>
        <div className='text-sm text-gray-500'>
          Changes are applied automatically
        </div>
        <button
          onClick={handleUndo}
          className='px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2'
        >
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6'
            />
          </svg>
          Undo
        </button>
      </div>
    </div>
  );
}

// Element types configuration
const getElementTypes = () => [
  { type: 'text', label: 'Text', icon: '📝' },
  { type: 'image', label: 'Image', icon: '🖼️' },
  { type: 'video', label: 'Video', icon: '🎥' },
  { type: 'table', label: 'Table', icon: '📊' },
  { type: 'spacer', label: 'Spacer', icon: '⬜' },
  { type: 'divider', label: 'Divider', icon: '➖' },
  { type: 'container', label: 'Container', icon: '📦' },
];

interface ElementEditorSidebarProps {
  isOpen: boolean;
  editingElement: {
    sectionId: string;
    containerId: string;
    elementId: string;
  } | null;
  onClose: () => void;
}

export function ElementEditorSidebar({
  isOpen,
  editingElement,
  onClose,
}: ElementEditorSidebarProps) {
  if (!isOpen || !editingElement) return null;

  return (
    <div className='w-96 border-l border-gray-200 bg-white flex flex-col'>
      <div className='p-4 border-b border-gray-200'>
        <div className='flex items-center justify-between'>
          <h3 className='text-lg font-semibold'>Edit Element</h3>
          <button
            onClick={onClose}
            className='p-2 rounded-lg hover:bg-gray-100 transition-colors'
          >
            ×
          </button>
        </div>
      </div>
      <div className='flex-1 overflow-y-auto p-4'>
        <ElementEditor element={editingElement} onCancel={onClose} />
      </div>
    </div>
  );
}
