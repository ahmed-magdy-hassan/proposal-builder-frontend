'use client';

import {
  BarChart3,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  DollarSign,
  Eye,
  FileText,
  Layers,
  Plus,
  Settings,
  Target,
  UserCheck,
  Users,
} from 'lucide-react';

import { useProposalContext } from '@/contexts/EventDrivenProposalContext';
import { cn } from '@/lib/utils';

const sectionIcons = {
  'cover-page': FileText,
  introduction: FileText,
  'who-we-are': Users,
  'similar-projects': Briefcase,
  'client-project-overview': Eye,
  'goals-objectives': Target,
  'target-audience': Users,
  'development-scope': Settings,
  'project-plan-phases': BarChart3,
  'project-timeline': Clock,
  'project-timeline-investment': Clock,
  'investment-table': DollarSign,
  'budget-pricing': DollarSign,
  'payment-terms': CreditCard,
  'website-payment': CreditCard,
  'roles-responsibilities': UserCheck,
  custom: FileText,
};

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

interface SectionListProps {
  selectedSection: string | null;
  onSectionSelect: (sectionId: string) => void;
  expandedSections: Set<string>;
  onToggleSection: (sectionId: string) => void;
  expandedContainers: Set<string>;
  onToggleContainer: (containerId: string) => void;
  onEditElement: (
    sectionId: string,
    containerId: string,
    elementId: string
  ) => void;
}

export function SectionList({
  selectedSection,
  onSectionSelect,
  expandedSections,
  onToggleSection,
  expandedContainers,
  onToggleContainer,
  onEditElement,
}: SectionListProps) {
  const { proposal, addSection } = useProposalContext();

  const handleAddSection = () => {
    const newSection = {
      id: `section-custom-${Date.now()}`,
      title: 'New Section',
      type: 'introduction' as const,
      content: [],
      containers: [],
      order: proposal.sections.length,
      isVisible: true,
    };
    addSection(newSection);
  };

  return (
    <div className='space-y-2'>
      <div className='flex items-center justify-between px-3 py-2'>
        <h3 className='text-sm font-medium text-gray-700'>Sections</h3>
        <button
          onClick={handleAddSection}
          className='p-1 text-gray-400 hover:text-gray-600 transition-colors'
          title='Add Section'
        >
          <Plus size={16} />
        </button>
      </div>

      <div className='space-y-1'>
        {proposal.sections
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((section, sectionIndex) => {
            const Icon = sectionIcons[section.type] || FileText;
            const isSelected = selectedSection === section.id;
            const isExpanded = expandedSections.has(section.id);

            return (
              <div
                key={section.id || `section-${sectionIndex}`}
                className='space-y-1'
              >
                <div
                  className={cn(
                    'flex items-center gap-2 p-2 text-sm rounded-lg cursor-pointer transition-colors',
                    isSelected
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                  )}
                  onClick={() => onSectionSelect(section.id)}
                >
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      onToggleSection(section.id);
                    }}
                    className='p-1 hover:bg-gray-200 rounded transition-colors'
                  >
                    {isExpanded ? (
                      <ChevronDown size={14} />
                    ) : (
                      <ChevronRight size={14} />
                    )}
                  </button>
                  <Icon size={16} className='flex-shrink-0' />
                  <span className='truncate'>{section.title}</span>
                </div>

                {isExpanded && (
                  <div className='ml-6 space-y-1'>
                    {section.containers && section.containers.length > 0 ? (
                      section.containers.map((container, containerIndex) => {
                        const isContainerExpanded = expandedContainers.has(
                          container.id
                        );
                        return (
                          <div
                            key={container.id || `container-${containerIndex}`}
                            className='space-y-1'
                          >
                            {/* Container Header */}
                            <div className='flex items-center gap-2 p-2 pl-4 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded cursor-pointer transition-colors min-w-0'>
                              <button
                                onClick={e => {
                                  e.stopPropagation();
                                  onToggleContainer(container.id);
                                }}
                                className='p-1 hover:bg-gray-200 rounded transition-colors'
                              >
                                {isContainerExpanded ? (
                                  <ChevronDown size={12} />
                                ) : (
                                  <ChevronRight size={12} />
                                )}
                              </button>
                              <Layers size={14} className='flex-shrink-0' />
                              <span className='truncate'>
                                Container {containerIndex + 1}
                              </span>
                            </div>

                            {/* Container Children */}
                            {isContainerExpanded && (
                              <div className='ml-6 space-y-1'>
                                {container.children.map(
                                  (element, elementIndex) => {
                                    const elementType = getElementTypes().find(
                                      t => t.type === element.type
                                    );
                                    return (
                                      <div
                                        key={
                                          element.id ||
                                          `element-${elementIndex}`
                                        }
                                        className='flex items-center gap-2 p-2 pl-4 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded cursor-pointer transition-colors min-w-0'
                                        onClick={() =>
                                          onEditElement(
                                            section.id,
                                            container.id,
                                            element.id
                                          )
                                        }
                                      >
                                        <span className='flex-shrink-0'>
                                          {elementType?.icon || '📄'}
                                        </span>
                                        <span className='truncate'>
                                          {elementType?.label || element.type}
                                        </span>
                                      </div>
                                    );
                                  }
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })
                    ) : (
                      <div
                        key={`no-containers-${section.id}`}
                        className='p-2 pl-4 text-xs text-gray-400 italic'
                      >
                        No containers yet
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}
