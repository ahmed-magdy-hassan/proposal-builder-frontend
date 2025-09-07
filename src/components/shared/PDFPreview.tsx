'use client';

import { forwardRef, memo, useImperativeHandle } from 'react';

import { SectionRenderer } from '@/components/sections/SectionRenderer';
import { UI_CONSTANTS } from '@/constants';
import { usePageStyles } from '@/hooks/usePageStyles';
import { usePDFPreview } from '@/hooks/usePDFPreview';
import { PDFPageProps, PDFPreviewRef } from '@/types/toolbar';

export type { PDFPreviewRef };

export const PDFPreview = memo(
  forwardRef<PDFPreviewRef>((props, ref) => {
    const { previewRef, setSectionRef, scrollToSection, visibleSections } =
      usePDFPreview();

    useImperativeHandle(ref, () => ({
      scrollToSection,
    }));

    return (
      <div ref={previewRef} className='h-full overflow-auto bg-gray-100 p-8'>
        <div className='max-w-4xl mx-auto space-y-8'>
          {visibleSections.map(section => (
            <PDFPage
              key={section.id}
              section={section}
              setSectionRef={setSectionRef}
            />
          ))}
        </div>
      </div>
    );
  })
);

PDFPreview.displayName = 'PDFPreview';

// Separate component for individual PDF pages
const PDFPage = memo(({ section, setSectionRef }: PDFPageProps) => {
  const { pageContainerStyles, pageContentBackground, pageContentStyles } =
    usePageStyles(section);

  return (
    <div
      ref={el => setSectionRef(section.id, el)}
      id={`section-${section.id}`}
      className='pdf-page shadow-2xl mx-auto bg-white border border-gray-200'
      style={{
        height: UI_CONSTANTS.PAGE.HEIGHT,
        width: UI_CONSTANTS.PAGE.WIDTH,
        transformOrigin: 'top center',
        transition: `transform ${UI_CONSTANTS.ANIMATION.FAST}ms ease-in-out`,
        marginBottom: '2rem', // Add space between pages
        ...pageContainerStyles,
      }}
    >
      <div
        className='page-content'
        style={{
          minHeight: UI_CONSTANTS.PAGE.HEIGHT,
          padding: UI_CONSTANTS.PAGE.PADDING,
          position: 'relative',
          backgroundColor: pageContentBackground,
          ...pageContentStyles,
        }}
      >
        <SectionRenderer section={section} />
      </div>
    </div>
  );
});

PDFPage.displayName = 'PDFPage';
