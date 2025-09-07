'use client';

import {
  BarChart3,
  Briefcase,
  Clock,
  CreditCard,
  DollarSign,
  Eye,
  FileText,
  GripVertical,
  Settings,
  Target,
  UserCheck,
  Users,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { useSortableItem } from '@/hooks/useDragAndDrop';
import { cn } from '@/lib/utils';
import { ProposalSection } from '@/types';

interface SortableSectionProps {
  section: ProposalSection;
  isSelected: boolean;
  onClick: () => void;
  children?: React.ReactNode;
}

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

export function SortableSection({
  section,
  isSelected,
  onClick,
  children,
}: SortableSectionProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const { attributes, listeners, setNodeRef, style, isDragging } =
    useSortableItem(section.id, !isClient);

  const Icon = sectionIcons[section.type] || FileText;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn('group relative', isDragging && 'opacity-50 z-50')}
    >
      <div
        className={cn(
          'w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 cursor-pointer',
          'hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          isSelected
            ? 'bg-blue-50 text-blue-700 border border-blue-200'
            : 'text-gray-700 hover:text-gray-900',
          isDragging && 'shadow-lg border-2 border-blue-300'
        )}
        onClick={onClick}
      >
        {/* Drag Handle */}
        <div
          {...attributes}
          {...listeners}
          className='flex-shrink-0 p-1 rounded hover:bg-gray-200 cursor-grab active:cursor-grabbing'
        >
          <GripVertical size={16} className='text-gray-400' />
        </div>

        {/* Section Icon */}
        <Icon
          size={18}
          className={cn(
            'flex-shrink-0',
            isSelected ? 'text-blue-600' : 'text-gray-500'
          )}
        />

        {/* Section Info */}
        <div className='flex-1 min-w-0'>
          <div className='font-medium truncate'>{section.title}</div>
          <div className='text-sm text-gray-500 capitalize'>
            {section.type.replace('-', ' ')}
          </div>
        </div>

        {/* Children (e.g., content count, status indicators) */}
        {children}
      </div>
    </div>
  );
}
