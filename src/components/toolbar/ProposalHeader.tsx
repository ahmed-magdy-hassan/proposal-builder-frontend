import { memo } from 'react';

import { ProposalHeaderProps } from '@/types/toolbar';

export const ProposalHeader = memo(function ProposalHeader({
  title,
  client,
}: ProposalHeaderProps) {
  return (
    <div className='flex items-center gap-2'>
      <h1 className='text-xl font-semibold text-gray-900'>
        {title || 'Untitled Proposal'}
      </h1>
      <span className='text-sm text-gray-500'>
        for {client || 'Client Name'}
      </span>
    </div>
  );
});
