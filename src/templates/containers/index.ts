import basicContainer from './basic-container.json';
import coverPageContainer from './cover-page-container.json';

export const containerTemplates = {
  'basic-container': basicContainer,
  'cover-page-container': coverPageContainer,
};

export function getContainerTemplate(templateId: string) {
  return containerTemplates[templateId as keyof typeof containerTemplates];
}

export function getAllContainerTemplates() {
  return Object.values(containerTemplates);
}
