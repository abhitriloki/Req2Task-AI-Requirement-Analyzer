/**
 * ProjectTypeSelect component - Dropdown for selecting project type
 * Requirements: 2.2 - Provide Project Type selector with options
 */

import { ChangeEvent, forwardRef } from 'react';
import type { ProjectType } from '../../types';

export interface ProjectTypeSelectProps {
  /** Current selected value */
  value: ProjectType;
  /** Callback when value changes */
  onChange: (value: ProjectType) => void;
  /** Whether the select is disabled */
  disabled?: boolean;
  /** Custom class name */
  className?: string;
}

const PROJECT_TYPE_OPTIONS: { value: ProjectType; label: string }[] = [
  { value: 'web-app', label: 'Web App' },
  { value: 'mobile-app', label: 'Mobile App' },
  { value: 'saas', label: 'SaaS' },
  { value: 'internal-tool', label: 'Internal Tool' },
];

export const ProjectTypeSelect = forwardRef<HTMLSelectElement, ProjectTypeSelectProps>(
  ({ value, onChange, disabled = false, className = '' }, ref) => {
    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
      onChange(e.target.value as ProjectType);
    };

    return (
      <div className={className}>
        <label
          htmlFor="project-type-select"
          className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1"
        >
          Project Type
        </label>
        <select
          ref={ref}
          id="project-type-select"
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
          {PROJECT_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

ProjectTypeSelect.displayName = 'ProjectTypeSelect';

export default ProjectTypeSelect;
