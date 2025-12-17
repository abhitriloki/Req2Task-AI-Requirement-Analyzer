import { AlertTriangle } from 'lucide-react';
import { CollapsibleCard } from '../common/CollapsibleCard';
import type { Risk, ImpactLevel } from '../../types';

/**
 * Risks component - Displays risks with impact level badges
 * Requirements: 4.5
 */

export interface RisksProps {
  risks: Risk[];
  className?: string;
}

const impactStyles: Record<ImpactLevel, string> = {
  high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
};

function ImpactBadge({ impact }: { impact: ImpactLevel }) {
  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded text-xs font-medium
        ${impactStyles[impact]}
      `}
    >
      {impact.charAt(0).toUpperCase() + impact.slice(1)} Impact
    </span>
  );
}

function formatRisksForCopy(risks: Risk[]): string {
  return risks
    .map((risk, index) => `${index + 1}. [${risk.impactLevel.toUpperCase()} IMPACT] ${risk.description}`)
    .join('\n');
}

export function Risks({ risks, className = '' }: RisksProps) {
  if (risks.length === 0) {
    return null;
  }

  return (
    <CollapsibleCard
      title={`Risks (${risks.length})`}
      copyContent={formatRisksForCopy(risks)}
      className={className}
    >
      <ul className="space-y-3">
        {risks.map((risk) => (
          <li
            key={risk.id}
            className="p-3 rounded-lg bg-surface-50 dark:bg-surface-700/50"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-surface-800 dark:text-surface-200">
                    {risk.description}
                  </p>
                  <ImpactBadge impact={risk.impactLevel} />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </CollapsibleCard>
  );
}

export default Risks;
