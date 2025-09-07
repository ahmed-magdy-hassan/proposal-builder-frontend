import { useMemo } from 'react';

import { UI_CONSTANTS } from '@/constants';
import { ProposalSection } from '@/types';

export function usePageStyles(section: ProposalSection) {
  const pageContainerStyles = useMemo((): React.CSSProperties => {
    const styles: React.CSSProperties = {
      backgroundColor: UI_CONSTANTS.DEFAULTS.BACKGROUND_COLOR,
      height: UI_CONSTANTS.PAGE.HEIGHT,
      width: UI_CONSTANTS.PAGE.WIDTH,
      minHeight: '100%',
    };

    if (!section.pageStyles) return styles;

    // Background styles
    if (
      section.pageStyles.backgroundType === 'solid' &&
      section.pageStyles.backgroundColor
    ) {
      styles.backgroundColor = section.pageStyles.backgroundColor;
    } else if (
      section.pageStyles.backgroundType === 'gradient' &&
      section.pageStyles.gradient
    ) {
      const gradient = section.pageStyles.gradient;
      const stops = gradient.stops
        .map(
          (stop: { color: string; position: number }) =>
            `${stop.color} ${stop.position}%`
        )
        .join(', ');
      if (gradient.type === 'linear') {
        styles.background = `linear-gradient(${gradient.direction || '135deg'}, ${stops})`;
      } else if (gradient.type === 'radial') {
        styles.background = `radial-gradient(circle, ${stops})`;
      }
    } else if (
      section.pageStyles.backgroundType === 'image' &&
      section.pageStyles.backgroundImage
    ) {
      const bgImage = section.pageStyles.backgroundImage;
      styles.backgroundImage = `url(${bgImage.url})`;
      styles.backgroundSize = bgImage.size || 'cover';
      styles.backgroundPosition = bgImage.position || 'center';
      if (bgImage.opacity !== undefined) {
        styles.opacity = bgImage.opacity;
      }
    }

    return styles;
  }, [section.pageStyles]);

  const pageContentBackground = useMemo(() => {
    // If page styles are applied, make content transparent to show page background
    if (section.pageStyles) return 'transparent';

    // Default white background when no page styles
    return UI_CONSTANTS.DEFAULTS.BACKGROUND_COLOR;
  }, [section.pageStyles]);

  const pageContentStyles = useMemo((): React.CSSProperties => {
    if (!section.pageStyles) return {};

    const styles: React.CSSProperties = {};

    switch (section.pageStyles.backgroundPosition) {
      case 'top':
        // Top section background - content area is transparent to show page background
        break;
      case 'bottom':
        // Bottom section background - content area is transparent to show page background
        break;
      case 'center':
        // Center background - content area is transparent to show page background
        break;
      case 'full':
      default:
        // Full page background - content area is transparent to show page background
        break;
    }

    return styles;
  }, [section.pageStyles]);

  return {
    pageContainerStyles,
    pageContentBackground,
    pageContentStyles,
  };
}
