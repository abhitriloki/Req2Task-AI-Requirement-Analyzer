/**
 * AnalyzeButton component - Sticky action button for triggering analysis
 * Requirements: 2.6 - Display sticky bottom action button on mobile
 * Requirements: 3.2 - Show loading state during analysis
 */

import { forwardRef } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '../common/Button';

export interface AnalyzeButtonProps {
  /** Click handler for the button */
  onClick: () => void;
  /** Whether the button is in loading state */
  isLoading?: boolean;
  /** Whether the button is disabled (e.g., invalid input) */
  disabled?: boolean;
  /** Whether to use sticky positioning (for mobile) */
  sticky?: boolean;
  /** Custom class name */
  className?: string;
}

export const AnalyzeButton = forwardRef<HTMLButtonElement, AnalyzeButtonProps>(
  ({ onClick, isLoading = false, disabled = false, sticky = true, className = '' }, ref) => {
    const buttonContent = (
      <Button
        ref={ref}
        onClick={onClick}
        isLoading={isLoading}
        disabled={disabled || isLoading}
        variant="primary"
        size="lg"
        className={`w-full ${className}`}
      >
        {!isLoading && <Sparkles className="w-5 h-5 mr-2" />}
        {isLoading ? 'Analyzing...' : 'Analyze Requirement'}
      </Button>
    );

    if (sticky) {
      return (
        <div
          className={`
            fixed bottom-0 left-0 right-0
            p-4 pb-safe
            bg-white/95 dark:bg-surface-900/95
            backdrop-blur-sm
            border-t border-surface-200 dark:border-surface-700
            md:static md:p-0 md:bg-transparent md:border-0 md:backdrop-blur-none
            z-50
          `.trim().replace(/\s+/g, ' ')}
        >
          {buttonContent}
        </div>
      );
    }

    return buttonContent;
  }
);

AnalyzeButton.displayName = 'AnalyzeButton';

export default AnalyzeButton;
