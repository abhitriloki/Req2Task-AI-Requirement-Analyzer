import { CollapsibleCard } from '../common/CollapsibleCard';
import type { TechnicalTask, TechnicalTaskCategory, Priority } from '../../types';

/**
 * TechnicalTasks component - Groups tasks by category with headers
 * Requirements: 4.3
 */

export interface TechnicalTasksProps {
  tasks: TechnicalTask[];
  className?: string;
}

const priorityStyles: Record<Priority, string> = {
  high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
};

const categoryLabels: Record<TechnicalTaskCategory, string> = {
  backend: 'Backend',
  frontend: 'Frontend',
  'api-integration': 'API Integration',
};

const categoryOrder: TechnicalTaskCategory[] = ['backend', 'frontend', 'api-integration'];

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

function formatTasksForCopy(tasks: TechnicalTask[]): string {
  const lines: string[] = [];
  
  categoryOrder.forEach(category => {
    const categoryTasks = tasks.filter(t => t.category === category);
    if (categoryTasks.length > 0) {
      lines.push(`[${categoryLabels[category].toUpperCase()}]`);
      categoryTasks.forEach((task, index) => {
        lines.push(`${index + 1}. ${task.title} [${task.priority.toUpperCase()}]`);
        lines.push(`   ${task.description}`);
      });
      lines.push('');
    }
  });
  
  return lines.join('\n').trim();
}

export function TechnicalTasks({ tasks, className = '' }: TechnicalTasksProps) {
  if (tasks.length === 0) {
    return null;
  }

  // Group tasks by category
  const groupedTasks = categoryOrder.reduce((acc, category) => {
    acc[category] = tasks.filter(task => task.category === category);
    return acc;
  }, {} as Record<TechnicalTaskCategory, TechnicalTask[]>);

  return (
    <CollapsibleCard
      title={`Technical Tasks (${tasks.length})`}
      copyContent={formatTasksForCopy(tasks)}
      className={className}
    >
      <div className="space-y-4">
        {categoryOrder.map(category => {
          const categoryTasks = groupedTasks[category];
          if (categoryTasks.length === 0) return null;

          return (
            <div key={category}>
              <h4 className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-2 uppercase tracking-wide">
                {categoryLabels[category]}
              </h4>
              <ul className="space-y-2">
                {categoryTasks.map((task) => (
                  <li
                    key={task.id}
                    className="p-3 rounded-lg bg-surface-50 dark:bg-surface-700/50"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h5 className="font-medium text-surface-900 dark:text-surface-100">
                        {task.title}
                      </h5>
                      <PriorityBadge priority={task.priority} />
                    </div>
                    <p className="text-sm text-surface-600 dark:text-surface-400">
                      {task.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </CollapsibleCard>
  );
}

export default TechnicalTasks;
