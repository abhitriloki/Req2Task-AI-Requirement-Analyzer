/**
 * TeamTypeSelect component - Dropdown for selecting team type
 * Requirements: 2.4 - Provide Team Type selector with options
 */

import { ChangeEvent, forwardRef } from 'react';
import type { TeamType } from '../../types';

export interface TeamTypeSelectProps {
  /** Current selected value */
  value: TeamType;
  /** Callback when value changes */
  onChange: (value: TeamType) => void;
  /** Whether the select is disabled */
  disabled?: boolean;
  /** Custom class name */
  className?: string;
}

const TEAM_TYPE_OPTIONS: { value: TeamType; label: string }[] = [
  { value: 'startup', label: 'Startup' },
  { value: 'enterprise', label: 'Enterprise' },
];

export const TeamTypeSelect = forwardRef<HTMLSelectElement, TeamTypeSelectProps>(
  ({ value, onChange, disabled = false, className = '' }, ref) => {
    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
      onChange(e.target.value as TeamType);
    };

    return (
      <div className={className}>
        <label
          htmlFor="team-type-select"
          className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1"
        >
          Team Type
        </label>
        <select
          ref={ref}
          id="team-type-select"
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
          {TEAM_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

TeamTypeSelect.displayName = 'TeamTypeSelect';

export default TeamTypeSelect;
