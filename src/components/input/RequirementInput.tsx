/**
 * RequirementInput component - Large text area for entering business requirements
 * Requirements: 1.2 - Display prominent text input area
 * Requirements: 2.1 - Accept and store requirement text
 * Requirements: 2.5 - Validate empty/whitespace input
 */

import { ChangeEvent, forwardRef, useCallback, useMemo } from 'react';

export interface RequirementInputProps {
  /** Current value of the input */
  value: string;
  /** Callback when value changes */
  onChange: (value: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Maximum character limit */
  maxLength?: number;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Custom class name */
  className?: string;
}

/**
 * Validates if the input is empty or contains only whitespace
 * Returns true if the input is valid (non-empty, non-whitespace)
 */
export function isValidRequirement(value: string): boolean {
  return value.trim().length > 0;
}

export const RequirementInput = forwardRef<HTMLTextAreaElement, RequirementInputProps>(
  (
    {
      value,
      onChange,
      placeholder = 'Paste your business requirement here...\n\nExample: "As a user, I want to be able to reset my password via email so that I can regain access to my account if I forget my credentials."',
      maxLength = 10000,
      disabled = false,
      className = '',
    },
    ref
  ) => {
    const handleChange = useCallback(
      (e: ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e.target.value);
      },
      [onChange]
    );

    const characterCount = value.length;
    const isOverLimit = characterCount > maxLength;
    const isValid = isValidRequirement(value);
    const showValidationError = value.length > 0 && !isValid;

    const characterCountColor = useMemo(() => {
      if (isOverLimit) return 'text-red-500';
      if (characterCount > maxLength * 0.9) return 'text-amber-500';
      return 'text-surface-400 dark:text-surface-500';
    }, [characterCount, maxLength, isOverLimit]);

    return (
      <div className={`relative ${className}`}>
        <textarea
          ref={ref}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength + 100} // Allow slight overflow for UX
          aria-label="Business requirement input"
          aria-invalid={showValidationError || isOverLimit}
          aria-describedby="requirement-input-help"
          className={`
            w-full min-h-[200px] p-4
            text-base leading-relaxed
            bg-white dark:bg-surface-800
            border-2 rounded-lg
            placeholder:text-surface-400 dark:placeholder:text-surface-500
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
            disabled:bg-surface-100 disabled:cursor-not-allowed
            dark:disabled:bg-surface-700
            transition-colors duration-200
            resize-y
            ${
              showValidationError || isOverLimit
                ? 'border-red-400 dark:border-red-500'
                : 'border-surface-200 dark:border-surface-600'
            }
          `.trim().replace(/\s+/g, ' ')}
        />
        
        <div className="flex items-center justify-between mt-2 text-sm">
          <div id="requirement-input-help">
            {showValidationError && (
              <span className="text-red-500" role="alert">
                Please enter a valid requirement (not just whitespace)
              </span>
            )}
            {isOverLimit && (
              <span className="text-red-500" role="alert">
                Requirement exceeds maximum length
              </span>
            )}
          </div>
          
          <span className={characterCountColor}>
            {characterCount.toLocaleString()} / {maxLength.toLocaleString()}
          </span>
        </div>
      </div>
    );
  }
);

RequirementInput.displayName = 'RequirementInput';

export default RequirementInput;
