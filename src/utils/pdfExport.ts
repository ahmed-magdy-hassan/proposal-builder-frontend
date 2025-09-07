import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import {
  Container,
  ContainerElement,
  PageStyles,
  PDFExportOptions,
  ProposalData,
  ProposalSection,
} from '@/types';

interface ContentItem {
  id: string;
  type: string;
  data: Record<string, unknown>;
  styles?: Record<string, unknown>;
  order: number;
  content?: ContentItem[];
}

export class PDFExporter {
  private proposal: ProposalData;
  private options: PDFExportOptions;

  constructor(proposal: ProposalData, options: PDFExportOptions) {
    this.proposal = proposal;
    this.options = options;
  }

  async exportToPDF(): Promise<void> {
    const pdf = new jsPDF({
      orientation: this.options.orientation,
      unit: 'mm',
      format: this.options.format,
    });

    // Set metadata
    if (this.options.includeMetadata) {
      pdf.setProperties({
        title: this.proposal.title,
        subject: `Proposal for ${this.proposal.client}`,
        author: this.proposal.metadata.author,
        keywords: this.proposal.metadata.keywords.join(', '),
        creator: 'Voima Proposal Builder',
      });
    }

    // Add QR code if requested
    if (this.options.includeQRCode && this.options.qrCodeData) {
      await this.addQRCode(pdf);
    }

    // Wait for DOM to be ready and elements to be rendered
    await new Promise(resolve => setTimeout(resolve, 500));

    // Process each section using the actual preview elements
    const sections = this.proposal.sections
      .filter(s => s.isVisible)
      .slice()
      .sort((a, b) => a.order - b.order);
    console.log('PDF Export: Processing sections:', sections.length);

    if (sections.length === 0) {
      throw new Error(
        'No visible sections found to export. Please ensure at least one section is visible.'
      );
    }

    let sectionsProcessed = 0;

    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      console.log(
        `PDF Export: Looking for section element with ID: section-${section.id}`
      );

      // Try multiple times to find the element
      let sectionElement: HTMLElement | null = null;
      let attempts = 0;
      const maxAttempts = 10;

      while (!sectionElement && attempts < maxAttempts) {
        sectionElement = document.querySelector(
          `#section-${section.id}`
        ) as HTMLElement;
        if (!sectionElement) {
          await new Promise(resolve => setTimeout(resolve, 100));
          attempts++;
        }
      }

      if (sectionElement) {
        console.log(
          `PDF Export: Found section element for ${section.title}`,
          sectionElement
        );
        try {
          await this.addSectionElementToPDF(pdf, sectionElement, i > 0);
          sectionsProcessed++;
        } catch (error) {
          console.error(
            `PDF Export: Error processing section ${section.title}:`,
            error
          );
        }
      } else {
        console.warn(
          `PDF Export: Section element not found for ${section.title} (ID: section-${section.id}) after ${maxAttempts} attempts`
        );
      }
    }

    if (sectionsProcessed === 0) {
      throw new Error(
        'No sections could be processed for PDF export. Please ensure the preview is visible and sections are rendered.'
      );
    }

    // Save the PDF
    const fileName = `${this.proposal.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_proposal.pdf`;
    pdf.save(fileName);
  }

  private async addSectionElementToPDF(
    pdf: jsPDF,
    sectionElement: HTMLElement,
    addNewPage: boolean
  ): Promise<void> {
    try {
      console.log('PDF Export: Adding section to PDF', {
        sectionId: sectionElement.id,
        addNewPage,
        elementWidth: sectionElement.offsetWidth,
        elementHeight: sectionElement.offsetHeight,
        elementContent: sectionElement.innerHTML.substring(0, 500) + '...',
        hasChildren: sectionElement.children.length,
        childrenTypes: Array.from(sectionElement.children).map(
          child => child.tagName
        ),
      });

      // Add new page if needed
      if (addNewPage) {
        pdf.addPage();
      }

      // Convert the actual preview element to canvas with better settings for gradients
      const canvas = await html2canvas(sectionElement, {
        scale: 3, // Higher scale for better quality
        useCORS: true,
        allowTaint: true,
        backgroundColor: null, // Don't force white background
        width: sectionElement.offsetWidth,
        height: sectionElement.offsetHeight,
        scrollX: 0,
        scrollY: 0,
        logging: true, // Enable logging for debugging
        removeContainer: false, // Keep container for better rendering
        foreignObjectRendering: true, // Better support for CSS
        imageTimeout: 15000, // Longer timeout for complex styles
      });

      console.log('PDF Export: Canvas created', {
        canvasWidth: canvas.width,
        canvasHeight: canvas.height,
        canvasDataURL: canvas.toDataURL().substring(0, 100) + '...',
      });

      // Calculate dimensions to fit A4 page
      const pageWidth = this.getPageWidth() - this.options.margin * 2;
      const pageHeight = this.getPageHeight() - this.options.margin * 2;

      // Calculate image dimensions maintaining aspect ratio
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      // If image is too tall, scale it down to fit
      const finalHeight = Math.min(imgHeight, pageHeight);
      const finalWidth = (canvas.width * finalHeight) / canvas.height;

      // Add image to PDF
      const imgData = canvas.toDataURL('image/png', this.getQuality());
      pdf.addImage(
        imgData,
        'PNG',
        this.options.margin + (pageWidth - finalWidth) / 2, // Center horizontally
        this.options.margin,
        finalWidth,
        finalHeight
      );
    } catch (error) {
      console.error('Error capturing section for PDF:', error);
      // Fallback to the old method if there's an error
      await this.addSectionToPDF(
        pdf,
        this.getSectionFromElement(sectionElement)
      );
    }
  }

  private getSectionFromElement(
    element: HTMLElement
  ): ProposalSection | undefined {
    const sectionId = element.id.replace('section-', '');
    return this.proposal.sections.find(s => s.id === sectionId);
  }

  private applyPageStylesToElement(
    element: HTMLElement,
    pageStyles: PageStyles
  ): void {
    if (pageStyles.backgroundType === 'gradient' && pageStyles.gradient) {
      const gradient = pageStyles.gradient;
      if (gradient.type === 'linear') {
        element.style.background = `linear-gradient(${gradient.direction}, ${gradient.stops.map((stop: { color: string; position: number }) => `${stop.color} ${stop.position}%`).join(', ')})`;
      } else if (gradient.type === 'radial') {
        element.style.background = `radial-gradient(${gradient.stops.map((stop: { color: string; position: number }) => `${stop.color} ${stop.position}%`).join(', ')})`;
      }
    } else if (
      pageStyles.backgroundType === 'solid' &&
      pageStyles.backgroundColor
    ) {
      element.style.backgroundColor = pageStyles.backgroundColor;
    }

    if (pageStyles.textColor) {
      element.style.color = pageStyles.textColor;
    }

    if (pageStyles.backgroundPosition) {
      element.style.backgroundPosition = pageStyles.backgroundPosition;
    }
  }

  private async addSectionToPDF(
    pdf: jsPDF,
    section: ProposalSection | undefined
  ): Promise<void> {
    if (!section) return;
    // Create a temporary container for the section
    const tempContainer = document.createElement('div');
    tempContainer.style.position = 'absolute';
    tempContainer.style.left = '-9999px';
    tempContainer.style.width = `${this.getPageWidth()}px`;
    tempContainer.style.height = `${this.getPageHeight()}px`;
    tempContainer.style.backgroundColor = 'white';
    tempContainer.style.padding = '20px';
    tempContainer.style.fontFamily = this.proposal.theme.fonts.body;
    tempContainer.style.fontSize = '14px';
    tempContainer.style.lineHeight = '1.6';
    tempContainer.style.color = this.proposal.theme.colors.text;

    // Apply page styles if they exist
    if (section.pageStyles) {
      this.applyPageStylesToElement(tempContainer, section.pageStyles);
    }

    // Add section title
    const titleElement = document.createElement('h1');
    titleElement.textContent = section.title;
    titleElement.style.fontSize = '24px';
    titleElement.style.fontWeight = 'bold';
    titleElement.style.marginBottom = '20px';
    titleElement.style.textAlign = 'center';
    titleElement.style.color = this.proposal.theme.colors.primary;
    tempContainer.appendChild(titleElement);

    // Add section content - prioritize containers over legacy content
    if (section.containers && section.containers.length > 0) {
      // Render containers
      for (const container of section.containers
        .slice()
        .sort((a, b) => a.order - b.order)) {
        const containerElement = this.createContainerElement(container);
        if (containerElement) {
          tempContainer.appendChild(containerElement);
        }
      }
    } else {
      // Fallback to legacy content
      for (const content of section.content
        .slice()
        .sort((a, b) => a.order - b.order)) {
        const contentElement = this.createContentElement(
          content as ContentItem
        );
        if (contentElement) {
          tempContainer.appendChild(contentElement);
        }
      }
    }

    document.body.appendChild(tempContainer);

    try {
      // Convert to canvas with better settings
      const canvas = await html2canvas(tempContainer, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null, // Don't force white background
        width: tempContainer.offsetWidth,
        height: tempContainer.offsetHeight,
        logging: false,
        removeContainer: false,
        foreignObjectRendering: true,
        imageTimeout: 15000,
      });

      // Add new page if needed
      if (pdf.getNumberOfPages() > 1) {
        pdf.addPage();
      }

      // Calculate dimensions
      const imgWidth = this.getPageWidth() - this.options.margin * 2;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const pageHeight = this.getPageHeight() - this.options.margin * 2;

      // Check if content fits on current page
      if (imgHeight > pageHeight) {
        // Split content across multiple pages
        await this.splitContentAcrossPages(
          pdf,
          canvas,
          imgWidth,
          imgHeight,
          pageHeight
        );
      } else {
        // Add content to current page
        const imgData = canvas.toDataURL('image/png', this.getQuality());
        pdf.addImage(
          imgData,
          'PNG',
          this.options.margin,
          this.options.margin,
          imgWidth,
          imgHeight
        );
      }
    } finally {
      document.body.removeChild(tempContainer);
    }
  }

  private createContainerElement(container: Container): HTMLElement | null {
    const containerElement = document.createElement('div');
    containerElement.style.marginBottom = '20px';

    // Apply container styles
    if (container.styles) {
      if (container.styles.backgroundColor) {
        containerElement.style.backgroundColor =
          container.styles.backgroundColor;
      }

      if (container.styles.padding) {
        const padding = container.styles.padding;
        containerElement.style.padding = `${padding.top || 0}px ${padding.right || 0}px ${padding.bottom || 0}px ${padding.left || 0}px`;
      }

      if (container.styles.margin) {
        const margin = container.styles.margin;
        containerElement.style.margin = `${margin.top || 0}px ${margin.right || 0}px ${margin.bottom || 0}px ${margin.left || 0}px`;
      }

      if (container.styles.borderRadius) {
        containerElement.style.borderRadius = `${container.styles.borderRadius}px`;
      }

      if (container.styles.border) {
        const border = container.styles.border;
        containerElement.style.border = `${border.width || 1}px ${border.style || 'solid'} ${border.color || '#000000'}`;
      }

      if (container.styles.gap) {
        containerElement.style.gap = `${container.styles.gap}px`;
      }
    }

    // Create column layout
    const columnsContainer = document.createElement('div');
    columnsContainer.style.display = 'flex';
    columnsContainer.style.flexWrap = 'wrap';
    columnsContainer.style.gap = container.styles?.gap
      ? `${container.styles.gap}px`
      : '16px';

    // Distribute elements across columns
    const elementsPerColumn = Math.ceil(
      container.children.length / container.columns
    );
    const columns: ContainerElement[][] = Array.from(
      { length: container.columns },
      () => []
    );

    container.children
      .slice()
      .sort((a, b) => a.order - b.order)
      .forEach((element, index) => {
        const columnIndex = Math.floor(index / elementsPerColumn);
        if (columnIndex < container.columns) {
          columns[columnIndex].push(element);
        }
      });

    // Create column elements
    columns.forEach((columnElements, columnIndex) => {
      const columnElement = document.createElement('div');

      // Set column width
      if (container.layout === 'custom' && container.columnWidths) {
        columnElement.style.width = `${container.columnWidths[columnIndex] || 100 / container.columns}%`;
      } else {
        columnElement.style.width = `${100 / container.columns}%`;
      }

      columnElement.style.padding = '0 8px';
      columnElement.style.boxSizing = 'border-box';

      // Add elements to column
      columnElements.forEach(element => {
        const elementEl = this.createContainerElementElement(element);
        if (elementEl) {
          columnElement.appendChild(elementEl);
        }
      });

      columnsContainer.appendChild(columnElement);
    });

    containerElement.appendChild(columnsContainer);
    return containerElement;
  }

  private createContainerElementElement(
    element: ContainerElement
  ): HTMLElement | null {
    const container = document.createElement('div');
    container.style.marginBottom = '12px';

    // Apply element styles
    if (element.styles) {
      if (element.styles.fontSize) {
        container.style.fontSize = `${element.styles.fontSize}px`;
      }
      if (element.styles.fontFamily) {
        container.style.fontFamily = element.styles.fontFamily;
      }
      if (element.styles.color) {
        container.style.color = element.styles.color;
      }
      if (element.styles.textAlign) {
        container.style.textAlign = element.styles.textAlign;
      }
      if (element.styles.fontWeight) {
        container.style.fontWeight = String(element.styles.fontWeight);
      }
      if (element.styles.lineHeight) {
        container.style.lineHeight = String(element.styles.lineHeight);
      }
    }

    switch (element.type) {
      case 'text':
        const textElement = document.createElement('div');
        const textData = element.data as Record<string, unknown>;
        if (textData.isRichText) {
          textElement.innerHTML = String(textData.html || textData.text || '');
        } else {
          textElement.textContent = String(textData.text || '');
        }
        container.appendChild(textElement);
        break;

      case 'image':
        const imgElement = document.createElement('img');
        const imageData = element.data as Record<string, unknown>;
        imgElement.src = String(imageData.src || '');
        imgElement.alt = String(imageData.alt || '');
        imgElement.style.maxWidth = '100%';
        imgElement.style.height = 'auto';
        imgElement.style.display = 'block';
        container.appendChild(imgElement);

        if (imageData.caption) {
          const captionElement = document.createElement('p');
          captionElement.textContent = String(imageData.caption);
          captionElement.style.fontSize = '12px';
          captionElement.style.fontStyle = 'italic';
          captionElement.style.textAlign = 'center';
          captionElement.style.marginTop = '8px';
          container.appendChild(captionElement);
        }
        break;

      case 'video':
        // For PDF, we'll show a placeholder for videos
        const videoPlaceholder = document.createElement('div');
        videoPlaceholder.style.backgroundColor = '#f0f0f0';
        videoPlaceholder.style.border = '2px dashed #ccc';
        videoPlaceholder.style.padding = '20px';
        videoPlaceholder.style.textAlign = 'center';
        videoPlaceholder.style.borderRadius = '8px';
        videoPlaceholder.innerHTML = `
          <div style="font-size: 24px; margin-bottom: 8px;">🎥</div>
          <div style="font-size: 14px; color: #666;">Video: ${element.data?.src ? 'Video file' : 'No source'}</div>
        `;
        container.appendChild(videoPlaceholder);
        break;

      case 'table':
        const tableElement = this.createTableElement(element.data || {});
        container.appendChild(tableElement);
        break;

      case 'spacer':
        const spacerElement = document.createElement('div');
        spacerElement.style.height = `${element.data?.height || 20}px`;
        container.appendChild(spacerElement);
        break;

      case 'divider':
        const dividerElement = document.createElement('hr');
        dividerElement.style.border = 'none';
        dividerElement.style.borderTop = `${element.data?.thickness || 1}px ${element.data?.style || 'solid'} ${element.data?.color || '#e5e7eb'}`;
        dividerElement.style.margin = '16px 0';
        container.appendChild(dividerElement);
        break;

      case 'image-text':
        const imageTextElement = this.createImageTextElement(
          element.data || {}
        );
        container.appendChild(imageTextElement);
        break;

      case 'colored-background':
        const coloredElement = this.createColoredBackgroundElement(
          element.data || {}
        );
        container.appendChild(coloredElement);
        break;

      case 'container':
        // Handle nested containers recursively
        const nestedContainer = this.createContainerElement(
          element as unknown as Container
        );
        if (nestedContainer) {
          container.appendChild(nestedContainer);
        }
        break;

      default:
        return null;
    }

    return container;
  }

  private createImageTextElement(data: Record<string, unknown>): HTMLElement {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.alignItems = 'center';
    container.style.gap = `${data.spacing || 16}px`;

    const imageElement = document.createElement('img');
    const imageData = data.image as Record<string, unknown> | undefined;
    imageElement.src = (imageData?.src as string) || '';
    imageElement.alt = (imageData?.alt as string) || '';
    imageElement.style.maxWidth = '200px';
    imageElement.style.height = 'auto';
    imageElement.style.flexShrink = '0';

    const textElement = document.createElement('div');
    textElement.style.flex = '1';
    const textData = data.text as Record<string, unknown> | undefined;
    if (textData?.isRichText) {
      textElement.innerHTML =
        (textData.html as string) || (textData.text as string) || '';
    } else {
      textElement.textContent = (textData?.text as string) || '';
    }

    // Apply layout
    if (data.layout === 'image-left') {
      container.appendChild(imageElement);
      container.appendChild(textElement);
    } else if (data.layout === 'image-right') {
      container.appendChild(textElement);
      container.appendChild(imageElement);
    } else if (data.layout === 'image-top') {
      container.style.flexDirection = 'column';
      container.appendChild(imageElement);
      container.appendChild(textElement);
    } else if (data.layout === 'image-bottom') {
      container.style.flexDirection = 'column';
      container.appendChild(textElement);
      container.appendChild(imageElement);
    }

    return container;
  }

  private createColoredBackgroundElement(
    data: Record<string, unknown>
  ): HTMLElement {
    const element = document.createElement('div');
    element.style.backgroundColor =
      (data.backgroundColor as string) || '#f0f0f0';
    element.style.color = (data.textColor as string) || '#000000';
    element.style.padding = `${(data.padding as number) || 20}px`;
    element.style.borderRadius = `${(data.borderRadius as number) || 8}px`;
    element.style.textAlign = (data.textAlign as string) || 'left';

    const textData = data.text as Record<string, unknown> | undefined;
    if (textData?.isRichText) {
      element.innerHTML =
        (textData.html as string) || (textData.text as string) || '';
    } else {
      element.textContent = (textData?.text as string) || '';
    }

    return element;
  }

  private createContentElement(content: ContentItem): HTMLElement | null {
    const container = document.createElement('div');
    container.style.marginBottom = '16px';

    switch (content.type) {
      case 'text':
        const textElement = document.createElement('div');
        // Handle rich text properly
        if (content.data.isRichText) {
          textElement.innerHTML =
            (content.data.html as string) ||
            (content.data.text as string) ||
            '';
        } else {
          textElement.textContent = (content.data.text as string) || '';
        }

        // Apply all custom styles
        const styles =
          ((content.data?.style || content.styles) as Record<
            string,
            unknown
          >) || {};
        textElement.style.fontSize = styles.fontSize
          ? `${styles.fontSize}px`
          : '14px';
        textElement.style.fontFamily =
          (styles.fontFamily as string) || this.proposal.theme.fonts.body;
        textElement.style.color =
          (styles.color as string) || this.proposal.theme.colors.text;
        textElement.style.textAlign = (styles.textAlign as string) || 'left';
        textElement.style.lineHeight = styles.lineHeight
          ? `${styles.lineHeight}`
          : '1.6';
        textElement.style.fontWeight =
          (styles.fontWeight as string) || 'normal';
        textElement.style.letterSpacing =
          (styles.letterSpacing as string) || 'normal';
        textElement.style.marginBottom = (styles.marginBottom as string) || '0';
        textElement.style.margin = (styles.margin as string) || '0';
        textElement.style.maxWidth = (styles.maxWidth as string) || 'none';
        textElement.style.textShadow = (styles.textShadow as string) || 'none';

        container.appendChild(textElement);
        break;

      case 'image':
        const imgElement = document.createElement('img');
        imgElement.src = (content.data?.src as string) || '';
        imgElement.alt = (content.data?.alt as string) || '';
        imgElement.style.maxWidth = '100%';
        imgElement.style.height = 'auto';
        imgElement.style.display = 'block';
        imgElement.style.margin = '0 auto';
        container.appendChild(imgElement);

        if (content.data?.caption) {
          const captionElement = document.createElement('p');
          captionElement.textContent = content.data.caption as string;
          captionElement.style.fontSize = '12px';
          captionElement.style.fontStyle = 'italic';
          captionElement.style.textAlign = 'center';
          captionElement.style.marginTop = '8px';
          captionElement.style.color = this.proposal.theme.colors.textSecondary;
          container.appendChild(captionElement);
        }
        break;

      case 'table':
        const tableElement = this.createTableElement(content.data);
        container.appendChild(tableElement);
        break;

      case 'colored-background':
        const coloredElement = document.createElement('div');

        // Apply background styling
        if (
          content.data?.backgroundType === 'gradient' &&
          content.data?.gradient
        ) {
          const gradient = content.data.gradient as Record<string, unknown>;
          if (gradient.type === 'linear') {
            const stops = gradient.stops as Array<{
              color: string;
              position: number;
            }>;
            coloredElement.style.background = `linear-gradient(${gradient.direction}, ${stops.map((stop: { color: string; position: number }) => `${stop.color} ${stop.position}%`).join(', ')})`;
          } else if (gradient.type === 'radial') {
            const stops = gradient.stops as Array<{
              color: string;
              position: number;
            }>;
            coloredElement.style.background = `radial-gradient(${stops.map((stop: { color: string; position: number }) => `${stop.color} ${stop.position}%`).join(', ')})`;
          }
        } else if (content.data?.backgroundColor) {
          coloredElement.style.backgroundColor = content.data
            .backgroundColor as string;
        }

        coloredElement.style.color =
          (content.data?.textColor as string) || '#000000';
        coloredElement.style.padding =
          (content.data?.padding as string) || '20px';
        coloredElement.style.borderRadius = `${(content.data?.borderRadius as number) || 8}px`;
        coloredElement.style.textAlign =
          (content.data?.textAlign as string) || 'left';
        coloredElement.style.minHeight =
          (content.data?.minHeight as string) || 'auto';

        // Handle rich text properly
        const textData = content.data?.text as
          | Record<string, unknown>
          | undefined;
        if (textData?.isRichText) {
          coloredElement.innerHTML =
            (textData.html as string) || (textData.text as string) || '';
        } else {
          coloredElement.textContent = (textData?.text as string) || '';
        }

        // Apply individual content styles
        for (const childContent of content.content || []) {
          const childElement = this.createContentElement(childContent);
          if (childElement) {
            coloredElement.appendChild(childElement);
          }
        }

        container.appendChild(coloredElement);
        break;

      case 'spacer':
        const spacerElement = document.createElement('div');
        spacerElement.style.height = `${(content.data?.height as number) || 20}px`;
        container.appendChild(spacerElement);
        break;

      case 'divider':
        const dividerElement = document.createElement('hr');
        dividerElement.style.border = 'none';
        dividerElement.style.borderTop = `${(content.data?.thickness as number) || 1}px ${(content.data?.style as string) || 'solid'} ${(content.data?.color as string) || '#e5e7eb'}`;
        dividerElement.style.margin = '16px 0';
        container.appendChild(dividerElement);
        break;

      default:
        return null;
    }

    return container;
  }

  private createTableElement(data: Record<string, unknown>): HTMLElement {
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.marginBottom = '16px';

    // Create header
    const headers = data.headers as string[] | undefined;
    if (headers && headers.length > 0) {
      const thead = document.createElement('thead');
      const headerRow = document.createElement('tr');
      headerRow.style.backgroundColor = '#f8f9fa';

      headers.forEach((header: string) => {
        const th = document.createElement('th');
        th.textContent = header;
        th.style.border = '1px solid #dee2e6';
        th.style.padding = '8px 12px';
        th.style.textAlign = 'left';
        th.style.fontWeight = 'bold';
        th.style.fontSize = '14px';
        headerRow.appendChild(th);
      });

      thead.appendChild(headerRow);
      table.appendChild(thead);
    }

    // Create body
    const rows = data.rows as unknown[][] | undefined;
    if (rows && rows.length > 0) {
      const tbody = document.createElement('tbody');

      rows.forEach((row: unknown[], rowIndex: number) => {
        const tr = document.createElement('tr');

        // Highlight subtotal and total rows
        if (data.hasSubtotal && data.subtotalRow === rowIndex) {
          tr.style.backgroundColor = '#e3f2fd';
          tr.style.fontWeight = 'bold';
        }
        if (data.hasTotal && data.totalRow === rowIndex) {
          tr.style.backgroundColor = '#e8f5e8';
          tr.style.fontWeight = 'bold';
          tr.style.fontSize = '16px';
        }

        row.forEach((cell: unknown, cellIndex: number) => {
          const td = document.createElement('td');
          td.textContent = String(cell);
          td.style.border = '1px solid #dee2e6';
          td.style.padding = '8px 12px';
          td.style.fontSize = '14px';

          // Format currency for last column
          if (cellIndex === row.length - 1 && typeof cell === 'number') {
            td.textContent = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: (data.currency as string) || 'USD',
            }).format(cell);
          }

          tr.appendChild(td);
        });

        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
    }

    return table;
  }

  private async splitContentAcrossPages(
    pdf: jsPDF,
    canvas: HTMLCanvasElement,
    imgWidth: number,
    imgHeight: number,
    pageHeight: number
  ): Promise<void> {
    const totalPages = Math.ceil(imgHeight / pageHeight);

    for (let i = 0; i < totalPages; i++) {
      if (i > 0) {
        pdf.addPage();
      }

      const yOffset = i * pageHeight;
      const currentPageHeight = Math.min(pageHeight, imgHeight - yOffset);

      // Create a temporary canvas for this page
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = currentPageHeight * 2; // Scale factor

      const ctx = pageCanvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(
          canvas,
          0,
          yOffset * 2, // Source y position (scaled)
          canvas.width,
          currentPageHeight * 2, // Source dimensions (scaled)
          0,
          0, // Destination position
          canvas.width,
          currentPageHeight * 2 // Destination dimensions (scaled)
        );
      }

      const imgData = pageCanvas.toDataURL('image/png', this.getQuality());
      pdf.addImage(
        imgData,
        'PNG',
        this.options.margin,
        this.options.margin,
        imgWidth,
        currentPageHeight
      );
    }
  }

  private async addQRCode(pdf: jsPDF): Promise<void> {
    // This would integrate with a QR code library
    // For now, we'll add a placeholder
    const qrCodeText = `Contact: ${this.proposal.metadata.author}\nProposal: ${this.proposal.title}`;
    pdf.setFontSize(10);
    pdf.text(qrCodeText, this.options.margin, this.getPageHeight() - 20);
  }

  private getPageWidth(): number {
    const format = this.options.format;
    const orientation = this.options.orientation;

    if (format === 'A4') {
      return orientation === 'portrait' ? 210 : 297;
    } else if (format === 'A3') {
      return orientation === 'portrait' ? 297 : 420;
    } else {
      // Letter
      return orientation === 'portrait' ? 216 : 279;
    }
  }

  private getPageHeight(): number {
    const format = this.options.format;
    const orientation = this.options.orientation;

    if (format === 'A4') {
      return orientation === 'portrait' ? 297 : 210;
    } else if (format === 'A3') {
      return orientation === 'portrait' ? 420 : 297;
    } else {
      // Letter
      return orientation === 'portrait' ? 279 : 216;
    }
  }

  private getQuality(): number {
    switch (this.options.quality) {
      case 'draft':
        return 0.5;
      case 'normal':
        return 0.8;
      case 'high':
        return 1.0;
      default:
        return 0.8;
    }
  }
}

export async function exportProposalToPDF(
  proposal: ProposalData,
  options: PDFExportOptions = {
    format: 'A4',
    orientation: 'portrait',
    margin: 20,
    quality: 'high',
    includeMetadata: true,
    includeQRCode: false,
  }
): Promise<void> {
  const exporter = new PDFExporter(proposal, options);
  await exporter.exportToPDF();
}
