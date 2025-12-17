import { CollapsibleCard } from '../common/CollapsibleCard';
import type { Assumption } from '../../types';

/**
 * Assumptions component - Displays assumptions as a bullet list
 * Requirements: 4.4
 */

export interface AssumptionsProps {
  assumptions: Assumption[];
  className?: string;
}

function formatAssumptionsForCopy(assumptions: Assumption[]): string {
  return assumptions
    .map((assumption, index) => `${index + 1}. ${assumption.text}`)
    .join('\n');
}

export function Assumptions({ assumptions, className = '' }: AssumptionsProps) {
  if (assumptions.length === 0) {
    return null;
  }

  return (
    <CollapsibleCard
      title={`Assumptions (${assumptions.length})`}
      copyContent={formatAssumptionsForCopy(assumptions)}
      className={className}
    >
      <ul className="space-y-2">
        {assumptions.map((assumption) => (
          <li
            key={assumption.id}
            className="flex items-start gap-2 text-surface-700 dark:text-surface-300"
          >
            <span className="text-primary-500 mt-1.5">•</span>
            <span>{assumption.text}</span>
          </li>
        ))}
      </ul>
    </CollapsibleCard>
  );
}

export default Assumptions;
