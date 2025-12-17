import { HTMLAttributes } from 'react';

/**
 * LoadingSpinner component for loading states
 * Requirements: 1.1, 4.8
 */

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface LoadingSpinnerProps extends HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize;
  label?: string;
}

const sizeStyles: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

export function LoadingSpinner({ size = 'md', label, className = '', ...props }: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label || 'Loading'}
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      {...props}
    >
      <div className="relative">
        <svg
          className={`animate-spin text-primary-500 ${sizeStyles[size]}`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
      {label && (
        <span className="text-sm text-surface-600 dark:text-surface-400 animate-pulse-soft">{label}</span>
      )}
      <span className="sr-only">{label || 'Loading'}</span>
    </div>
  );
}

export default LoadingSpinner;
