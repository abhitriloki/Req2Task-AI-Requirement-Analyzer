import { CollapsibleCard } from '../common/CollapsibleCard';
import type { FunctionalTask, Priority } from '../../types';

/**
 * FunctionalTasks component - Displays functional tasks with priority badges
 * Requirements: 4.2
 */

export interface FunctionalTasksProps {
  tasks: FunctionalTask[];
  className?: string;
}

const priorityStyles: Record<Priority, string> = {
  high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
};

function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded text-xs font-medium
        ${priorityStyles[priority]}
      `}
    >
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  );
}

function formatTasksForCopy(tasks: FunctionalTask[]): string {
  return tasks
    .map((task, index) => `${index + 1}. ${task.title} [${task.priority.toUpperCase()}]\n   ${task.description}`)
    .join('\n\n');
}

export function FunctionalTasks({ tasks, className = '' }: FunctionalTasksProps) {
  if (tasks.length === 0) {
    return null;
  }

  return (
    <CollapsibleCard
      title={`Functional Tasks (${tasks.length})`}
      copyContent={formatTasksForCopy(tasks)}
      className={className}
    >
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="p-3 rounded-lg bg-surface-50 dark:bg-surface-700/50"
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="font-medium text-surface-900 dark:text-surface-100">
                {task.title}
              </h4>
              <PriorityBadge priority={task.priority} />
            </div>
            <p className="text-sm text-surface-600 dark:text-surface-400">
              {task.description}
            </p>
          </li>
        ))}
      </ul>
    </CollapsibleCard>
  );
}

export default FunctionalTasks;
