# Voima Proposal Builder - Default Templates

This folder contains default JSON templates for each proposal section. These templates provide a starting point with professional content, styling, and structure.

## Template Structure

Each template follows the same structure as a `ProposalSection`:

```json
{
  "id": "section-id",
  "title": "Section Title",
  "type": "section-type",
  "order": 0,
  "content": [
    // Array of content blocks
  ]
}
```

## Available Templates

### 1. Cover Page (`cover-page.json`)

- Professional cover page with gradient background
- Company branding and project title
- Client information and date

### 2. Introduction (`introduction.json`)

- Deep ocean background with octopus imagery
- Welcoming message and project overview
- Professional introduction text

### 3. Who We Are (`who-we-are.json`)

- Company information and team details
- Core values and statistics
- Professional team presentation

### 4. Similar Projects (`similar-projects.json`)

- Portfolio showcase with project examples
- Case studies with results
- Visual project presentations

### 5. Client Project Overview (`client-project-overview.json`)

- Project understanding and vision
- Timeline overview and deliverables
- Client-specific project details

### 6. Goals & Objectives (`goals-objectives.json`)

- Primary goals and success metrics
- ROI expectations and value proposition
- Measurable objectives table

### 7. Target Audience (`target-audience.json`)

- Audience analysis and personas
- User journey mapping
- Design implications for different segments

### 8. Development Scope (`development-scope.json`)

- Technical requirements and technologies
- Frontend and backend development details
- Performance standards and security measures

### 9. Project Plan in Phases (`project-plan-phases.json`)

- Detailed phase breakdown
- Timeline and deliverables for each phase
- Milestone tracking and dependencies

### 10. Project Timeline & Investment (`project-timeline-investment.json`)

- Investment overview and payment structure
- Timeline breakdown with costs
- Additional services and value summary

### 11. Investment Table (`investment-table.json`)

- Detailed cost breakdown
- Hourly rates and service categories
- Payment schedule and terms

### 12. Website Payment (`website-payment.json`)

- Payment methods and terms
- Security and privacy information
- Contact information for billing

### 13. Roles & Responsibilities (`roles-responsibilities.json`)

- Team structure and responsibilities
- Communication plan
- Success metrics and KPIs

## Content Types

Each template uses various content types:

- **Text**: Headings, paragraphs, and formatted text
- **Image**: Photos, illustrations, and graphics
- **Image-Text**: Combined image and text layouts
- **Table**: Data tables and comparisons
- **Colored Background**: Sections with custom backgrounds
- **Spacer**: Vertical spacing elements
- **Divider**: Visual separators

## Usage

### Loading a Template

```typescript
import { loadTemplateForSection } from '@/templates';

const template = loadTemplateForSection('introduction');
if (template) {
  // Use the template to create a new section
  addSection(template);
}
```

### Getting All Templates

```typescript
import { getAllTemplates } from '@/templates';

const allTemplates = getAllTemplates();
```

### Customizing Templates

Templates can be customized by:

1. **Editing the JSON files** directly
2. **Using the editor** to modify content after loading
3. **Creating new templates** following the same structure

## Template Customization

### Adding New Templates

1. Create a new JSON file in the `sections/` folder
2. Follow the existing template structure
3. Add the template to `index.ts` exports
4. Update the section type mapping

### Modifying Existing Templates

1. Edit the JSON file directly
2. Ensure all required fields are present
3. Test the template in the application
4. Update documentation if needed

## Best Practices

1. **Consistent Styling**: Use the same color schemes and fonts across templates
2. **Professional Content**: Ensure all text is professional and error-free
3. **Responsive Design**: Consider mobile and desktop layouts
4. **Accessibility**: Include proper alt text and semantic structure
5. **Performance**: Optimize images and content for fast loading

## File Organization

```
src/templates/
├── README.md                 # This documentation
├── index.ts                  # Template loader and exports
└── sections/                 # Individual template files
    ├── cover-page.json
    ├── introduction.json
    ├── who-we-are.json
    └── ... (other templates)
```

## Support

For questions about templates or customization, contact the development team or refer to the main application documentation.
