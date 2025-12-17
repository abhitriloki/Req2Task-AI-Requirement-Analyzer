import { Ticket, CheckCircle2 } from 'lucide-react';
import { CollapsibleCard } from '../common/CollapsibleCard';
import type { JiraTicket, EffortEstimate } from '../../types';

/**
 * JiraTickets component - Displays ticket preview cards
 * Requirements: 4.7
 */

export interface JiraTicketsProps {
  tickets: JiraTicket[];
  className?: string;
}

const effortStyles: Record<EffortEstimate, string> = {
  S: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  M: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  L: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const effortLabels: Record<EffortEstimate, string> = {
  S: 'Small',
  M: 'Medium',
  L: 'Large',
};

function EffortBadge({ effort }: { effort: EffortEstimate }) {
  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded text-xs font-medium
        ${effortStyles[effort]}
      `}
    >
      {effortLabels[effort]} ({effort})
    </span>
  );
}

function formatTicketsForCopy(tickets: JiraTicket[]): string {
  return tickets
    .map((ticket, index) => {
      const lines = [
        `${index + 1}. ${ticket.title} [${ticket.effortEstimate}]`,
        `   ${ticket.description}`,
        '   Acceptance Criteria:',
        ...ticket.acceptanceCriteria.map(ac => `     - ${ac}`),
      ];
      return lines.join('\n');
    })
    .join('\n\n');
}

export function JiraTickets({ tickets, className = '' }: JiraTicketsProps) {
  if (tickets.length === 0) {
    return null;
  }

  return (
    <CollapsibleCard
      title={`Jira Tickets (${tickets.length})`}
      copyContent={formatTicketsForCopy(tickets)}
      className={className}
    >
      <div className="space-y-4">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="p-4 rounded-lg border border-surface-200 dark:border-surface-600 bg-surface-50 dark:bg-surface-700/50"
          >
            {/* Ticket Header */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <Ticket className="h-4 w-4 text-primary-500" />
                <h4 className="font-medium text-surface-900 dark:text-surface-100">
                  {ticket.title}
                </h4>
              </div>
              <EffortBadge effort={ticket.effortEstimate} />
            </div>

            {/* Description */}
            <p className="text-sm text-surface-600 dark:text-surface-400 mb-3">
              {ticket.description}
            </p>

            {/* Acceptance Criteria */}
            {ticket.acceptanceCriteria.length > 0 && (
              <div>
                <h5 className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wide mb-2">
                  Acceptance Criteria
                </h5>
                <ul className="space-y-1.5">
                  {ticket.acceptanceCriteria.map((criteria, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-surface-700 dark:text-surface-300"
                    >
                      <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </CollapsibleCard>
  );
}

export default JiraTickets;
