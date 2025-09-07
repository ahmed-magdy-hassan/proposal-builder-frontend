import { Loader2 } from 'lucide-react';
import React from 'react';

import { useUI } from '@/hooks/useUI';

const LoadingSpinner = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <Loader2 className={`${sizeClasses[size]} animate-spin text-blue-500`} />
  );
};

const LoadingOverlay = ({ children }: { children: React.ReactNode }) => (
  <div className='fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50'>
    <div className='flex flex-col items-center gap-4'>
      <LoadingSpinner size='lg' />
      <p className='text-sm text-gray-600'>Loading...</p>
    </div>
  </div>
);

const LoadingButton = ({
  loading,
  children,
  className = '',
  ...props
}: {
  loading: boolean;
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => (
  <button
    className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    disabled={loading}
    {...props}
  >
    {loading && <LoadingSpinner size='sm' />}
    {children}
  </button>
);

const LoadingCard = ({
  loading,
  children,
  className = '',
  ...props
}: {
  loading: boolean;
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => (
  <div className={`relative ${className}`} {...props}>
    {children}
    {loading && (
      <div className='absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg'>
        <div className='flex flex-col items-center gap-2'>
          <LoadingSpinner size='md' />
          <p className='text-xs text-gray-600'>Loading...</p>
        </div>
      </div>
    )}
  </div>
);

export const LoadingSystem = () => {
  const { loading, saving, exporting } = useUI();

  if (loading) {
    return <LoadingOverlay>Loading application...</LoadingOverlay>;
  }

  return null;
};

export { LoadingSpinner, LoadingOverlay, LoadingButton, LoadingCard };
export default LoadingSystem;
