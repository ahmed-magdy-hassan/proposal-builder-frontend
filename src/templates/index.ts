import clientProjectOverview from './sections/client-project-overview.json';
import coverPage from './sections/cover-page.json';
import developmentScope from './sections/development-scope.json';
import goalsObjectives from './sections/goals-objectives.json';
import introduction from './sections/introduction.json';
import investmentTable from './sections/investment-table.json';
import projectPlanPhases from './sections/project-plan-phases.json';
import projectTimelineInvestment from './sections/project-timeline-investment.json';
import rolesResponsibilities from './sections/roles-responsibilities.json';
import similarProjects from './sections/similar-projects.json';
import targetAudience from './sections/target-audience.json';
import websitePayment from './sections/website-payment.json';
import whoWeAre from './sections/who-we-are.json';

export const defaultTemplates = {
  cover: coverPage,
  'cover-page': coverPage, // Keep both for backward compatibility
  intro: introduction,
  introduction: introduction, // Keep both for backward compatibility
  'who-we-are': whoWeAre,
  'similar-projects': similarProjects,
  'client-project-overview': clientProjectOverview,
  'goals-objectives': goalsObjectives,
  'target-audience': targetAudience,
  'development-scope': developmentScope,
  'project-plan-phases': projectPlanPhases,
  'project-timeline-investment': projectTimelineInvestment,
  'investment-table': investmentTable,
  'website-payment': websitePayment,
  'roles-responsibilities': rolesResponsibilities,
};

export function getDefaultTemplate(sectionType: string) {
  return defaultTemplates[sectionType as keyof typeof defaultTemplates] || null;
}

export function getAllTemplates() {
  return defaultTemplates;
}

// Helper function to flatten nested content structure
function flattenContent(content: any[]): any[] {
  const flattened: any[] = [];

  function processItem(item: any) {
    if (item.content && Array.isArray(item.content)) {
      // If item has nested content, process each nested item
      item.content.forEach((nestedItem: any) => {
        processItem(nestedItem);
      });
    } else {
      // If item doesn't have nested content, add it to flattened array
      flattened.push(item);
    }
  }

  content.forEach(processItem);
  return flattened;
}

export function loadTemplateForSection(sectionType: string) {
  const template = getDefaultTemplate(sectionType);
  if (template) {
    // Generate a unique ID for the new section
    const uniqueId = `${sectionType}-${Date.now()}`;

    // Handle both new container structure and legacy content structure
    const result: any = {
      ...template,
      id: uniqueId,
    };

    // If template has containers, use them as-is
    if ('containers' in template && template.containers) {
      result.containers = template.containers;
    }

    // If template has content, flatten it for legacy support
    if (template.content) {
      result.content = flattenContent(template.content);
    }

    return result;
  }
  return null;
}
