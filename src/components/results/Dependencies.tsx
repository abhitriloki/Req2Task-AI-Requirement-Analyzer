import { Link2, ExternalLink } from 'lucide-react';
import { CollapsibleCard } from '../common/CollapsibleCard';
import type { Dependency, DependencyType } from '../../types';

/**
 * Dependencies component - Separates internal and external dependencies
 * Requirements: 4.6
 */

export interface DependenciesProps {
  dependencies: Dependency[];
  className?: string;
}

const typeConfig: Record<DependencyType, { label: string; icon: typeof Link2 }> = {
  internal: { label: 'Internal Dependencies', icon: Link2 },
  external: { label: 'External Dependencies', icon: ExternalLink },
};

function formatDependenciesForCopy(dependencies: Dependency[]): string {
  const lines: string[] = [];
  
  const internal = dependencies.filter(d => d.type === 'internal');
  const external = dependencies.filter(d => d.type === 'external');
  
  if (internal.length > 0) {
    lines.push('Internal Dependencies:');
    internal.forEach((dep, index) => {
      lines.push(`  ${index + 1}. ${dep.description}`);
    });
  }
  
  if (external.length > 0) {
    if (lines.length > 0) lines.push('');
    lines.push('External Dependencies:');
    external.forEach((dep, index) => {
      lines.push(`  ${index + 1}. ${dep.description}`);
    });
  }
  
  return lines.join('\n');
}

function DependencySection({ 
  type, 
  dependencies 
}: { 
  type: DependencyType; 
  dependencies: Dependency[] 
}) {
  if (dependencies.length === 0) return null;
  
  const { label, icon: Icon } = typeConfig[type];
  
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Icon className="h-4 w-4 text-surface-500" />
        <h4 className="text-sm font-semibold text-surface-700 dark:text-surface-300">
          {label}
        </h4>
      </div>
      <ul className="space-y-2 ml-6">
        {dependencies.map((dep) => (
          <li
            key={dep.id}
            className="flex items-start gap-2 text-surface-700 dark:text-surface-300"
          >
            <span className="text-primary-500 mt-1.5">•</span>
            <span>{dep.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Dependencies({ dependencies, className = '' }: DependenciesProps) {
  if (dependencies.length === 0) {
    return null;
  }

  const internal = dependencies.filter(d => d.type === 'internal');
  const external = dependencies.filter(d => d.type === 'external');

  return (
    <CollapsibleCard
      title={`Dependencies (${dependencies.length})`}
      copyContent={formatDependenciesForCopy(dependencies)}
      className={className}
    >
      <div className="space-y-4">
        <DependencySection type="internal" dependencies={internal} />
        <DependencySection type="external" dependencies={external} />
      </div>
    </CollapsibleCard>
  );
}

export default Dependencies;
