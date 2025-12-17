/**
 * ComplexitySelect component - Dropdown for selecting complexity level
 * Requirements: 2.3 - Provide Complexity selector with options
 */

import { ChangeEvent, forwardRef } from 'react';
import type { Complexity } from '../../types';

export interface ComplexitySelectProps {
  /** Current selected value */
  value: Complexity;
  /** Callback when value changes */
  onChange: (value: Complexity) => void;
  /** Whether the select is disabled */
  disabled?: boolean;
  /** Custom class name */
  className?: string;
}

const COMPLEXITY_OPTIONS: { value: Complexity; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const ComplexitySelect = forwardRef<HTMLSelectElement, ComplexitySelectProps>(
  ({ value, onChange, disabled = false, className = '' }, ref) => {
    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
      onChange(e.target.value as Complexity);
    };

    return (
      <div className={className}>
        <label
          htmlFor="complexity-select"
          className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1"
        >
          Complexity
        </label>
        <select
          ref={ref}
          id="complexity-select"
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={`
            w-full px-3 py-2
            text-base
            bg-white dark:bg-surface-800
            border border-surface-200 dark:border-surface-600
            rounded-lg
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
            disabled:bg-surface-100 disabled:cursor-not-allowed
            dark:disabled:bg-surface-700
            transition-colors duration-200
          `.trim().replace(/\s+/g, ' ')}
        >
          {COMPLEXITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

ComplexitySelect.displayName = 'ComplexitySelect';

export default ComplexitySelect;
