import { HTMLAttributes, ReactNode } from 'react';

/**
 * Card component with optional header
 * Requirements: 1.1, 4.8
 */

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  header?: ReactNode;
  headerClassName?: string;
}

export function Card({ header, headerClassName = '', className = '', children, ...props }: CardProps) {
  return (
    <div
      className={`
        bg-white dark:bg-surface-800
        rounded-xl shadow-sm
        border border-surface-200 dark:border-surface-700
        overflow-hidden
        transition-shadow duration-200 ease-out
        ${className}
      `.trim().replace(/\s+/g, ' ')}
      {...props}
    >
      {header && (
        <div className={`px-4 py-3 border-b border-surface-200 dark:border-surface-700 ${headerClassName}`}>
          {header}
        </div>
      )}
      <div className="p-4">
        {children}
      </div>
    </div>
  );
}

export default Card;
