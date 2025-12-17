import { ReactNode } from 'react';
import { FileDown, FileJson } from 'lucide-react';
import { Button } from '../common/Button';
import { exportService } from '../../services/exportService';
import type { AnalysisResult } from '../../types';

/**
 * ResultsContainer component - Wraps all result sections with export buttons
 * Requirements: 4.1, 5.2, 5.3
 */

export interface ResultsContainerProps {
  analysis: AnalysisResult;
  children: ReactNode;
  className?: string;
}

export function ResultsContainer({
  analysis,
  children,
  className = '',
}: ResultsContainerProps) {
  const handleExportPDF = () => {
    exportService.exportToPDF(analysis);
  };

  const handleExportJira = () => {
    exportService.exportJiraTickets(analysis.jiraTickets);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Export Actions Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-surface-200 dark:border-surface-700">
        <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
          Analysis Results
        </h2>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExportPDF}
            className="flex items-center gap-1.5"
          >
            <FileDown className="h-4 w-4" />
            Export PDF
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExportJira}
            className="flex items-center gap-1.5"
          >
            <FileJson className="h-4 w-4" />
            Export Jira JSON
          </Button>
        </div>
      </div>

      {/* Results Sections */}
      <div className="space-y-4 animate-stagger">
        {children}
      </div>
    </div>
  );
}

export default ResultsContainer;
