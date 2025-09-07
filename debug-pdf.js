// Debug script to test PDF export
// Run this in the browser console on localhost:3001

console.log('=== PDF Export Debug ===');

// Check if sections are loaded
const sections = document.querySelectorAll('.pdf-page');
console.log('Found PDF pages:', sections.length);

sections.forEach((section, index) => {
  console.log(`Section ${index}:`, {
    id: section.id,
    className: section.className,
    innerHTML: section.innerHTML.substring(0, 200) + '...',
    offsetWidth: section.offsetWidth,
    offsetHeight: section.offsetHeight,
  });
});

// Check if there are any visible sections
const visibleSections = document.querySelectorAll('.pdf-page[id^="section-"]');
console.log('Visible sections with IDs:', visibleSections.length);

visibleSections.forEach((section, index) => {
  console.log(`Visible Section ${index}:`, {
    id: section.id,
    content: section.textContent?.substring(0, 100) + '...',
  });
});

// Test html2canvas on first section
if (sections.length > 0) {
  console.log('Testing html2canvas on first section...');

  html2canvas(sections[0], {
    scale: 1,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    logging: true,
  })
    .then(canvas => {
      console.log('Canvas created successfully:', {
        width: canvas.width,
        height: canvas.height,
      });
    })
    .catch(error => {
      console.error('html2canvas error:', error);
    });
}
