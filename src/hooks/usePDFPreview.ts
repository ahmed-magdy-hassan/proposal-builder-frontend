import { useCallback, useEffect, useRef } from 'react';

import { UI_CONSTANTS } from '@/constants';
import { useProposalContext } from '@/contexts/EventDrivenProposalContext';

export function usePDFPreview() {
  const { proposal, selectedSection, setSelectedSection, zoom } =
    useProposalContext();
  const previewRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isScrollDetectionRef = useRef(false);

  // Set up intersection observer for scroll detection
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    // Clean up existing observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        // Find the section that's most visible (highest intersection ratio)
        let mostVisibleEntry: IntersectionObserverEntry | null = null;
        let highestRatio = 0;

        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio > highestRatio) {
            highestRatio = entry.intersectionRatio;
            mostVisibleEntry = entry;
          }
        });

        if (mostVisibleEntry && !isScrollDetectionRef.current) {
          const target = (mostVisibleEntry as IntersectionObserverEntry)
            .target as Element;
          if (target && target.id) {
            const sectionId = target.id.replace('section-', '');
            // Only update if it's different from current selection
            if (sectionId !== selectedSection) {
              setSelectedSection(sectionId);
            }
          }
        }
      },
      {
        root: previewRef.current,
        rootMargin: UI_CONSTANTS.INTERSECTION_OBSERVER.ROOT_MARGIN,
        threshold: [...UI_CONSTANTS.INTERSECTION_OBSERVER.THRESHOLDS],
      }
    );

    observerRef.current = observer;

    // Small delay to ensure refs are set
    const timeoutId = setTimeout(() => {
      // Observe all section elements
      const sectionElements = Object.values(sectionRefs.current).filter(
        Boolean
      );
      sectionElements.forEach(element => {
        if (element) {
          observer.observe(element);
        }
      });
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [proposal.sections, selectedSection, setSelectedSection]);

  // Apply zoom to all pages
  useEffect(() => {
    const pages = document.querySelectorAll('.pdf-page');
    pages.forEach(page => {
      (page as HTMLElement).style.transform = `scale(${zoom / 100})`;
    });
  }, [zoom]);

  const scrollToSection = useCallback((sectionId: string) => {
    const sectionElement = sectionRefs.current[sectionId];
    if (sectionElement && previewRef.current) {
      // Temporarily disable scroll detection to prevent conflicts
      isScrollDetectionRef.current = true;

      const container = previewRef.current;
      const sectionRect = sectionElement.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();

      // Calculate the scroll position to center the section
      const scrollTop =
        container.scrollTop +
        sectionRect.top -
        containerRect.top -
        containerRect.height / 2 +
        sectionRect.height / 2;

      // Add a temporary highlight effect
      sectionElement.style.transition = 'box-shadow 0.3s ease-in-out';
      sectionElement.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.3)';

      container.scrollTo({
        top: scrollTop,
        behavior: 'smooth',
      });

      // Remove highlight after animation and re-enable scroll detection
      setTimeout(() => {
        sectionElement.style.boxShadow = '';
        isScrollDetectionRef.current = false;
      }, 2000);
    }
  }, []);

  const setSectionRef = useCallback(
    (sectionId: string, element: HTMLDivElement | null) => {
      sectionRefs.current[sectionId] = element;
    },
    []
  );

  return {
    previewRef,
    setSectionRef,
    scrollToSection,
    sections: proposal.sections || [],
    visibleSections: (proposal.sections || [])
      .filter(section => section.isVisible)
      .slice()
      .sort((a, b) => a.order - b.order),
  };
}
