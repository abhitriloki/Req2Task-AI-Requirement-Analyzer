/**
 * HistoryPage component - Display list of past analyses
 * Requirements: 6.1 - Display list of previously analyzed requirements
 * Requirements: 6.2 - Show requirement summary, analysis date, and project type
 * Requirements: 6.3 - Display full analysis results when item is selected
 */

import { useState, useCallback } from 'react';
import { History, Calendar, Folder, ChevronRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResultsContainer } from '../components/results/ResultsContainer';
import { FunctionalTasks } from '../components/results/FunctionalTasks';
import { TechnicalTasks } from '../components/results/TechnicalTasks';
import { Assumptions } from '../components/results/Assumptions';
import { Risks } from '../components/results/Risks';
import { Dependencies } from '../components/results/Dependencies';
import { JiraTickets } from '../components/results/JiraTickets';
import { Button } from '../components/common/Button';
import type { StoredAnalysis, ProjectType } from '../types';

/**
 * Project type display labels
 */
const projectTypeLabels: Record<ProjectType, string> = {
  'web-app': 'Web App',
  'mobile-app': 'Mobile App',
  'saas': 'SaaS',
  'internal-tool': 'Internal Tool',
};

/**
 * Format date for display
 */
function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function HistoryPage() {
  const { state } = useApp();
  const { history } = state;
  const [selectedAnalysis, setSelectedAnalysis] = useState<StoredAnalysis | null>(null);


  /**
   * Handle selecting a history item to view full results
   */
  const handleSelectItem = useCallback((analysis: StoredAnalysis) => {
    setSelectedAnalysis(analysis);
  }, []);

  /**
   * Handle going back to the list view
   */
  const handleBack = useCallback(() => {
    setSelectedAnalysis(null);
  }, []);

  // Show full analysis results when an item is selected
  if (selectedAnalysis) {
    return (
      <div className="space-y-4">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to History
        </Button>

        {/* Analysis Summary Header */}
        <div className="p-4 rounded-lg bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
          <h2 className="font-semibold text-surface-900 dark:text-surface-100 mb-2">
            {selectedAnalysis.summary}...
          </h2>
          <div className="flex flex-wrap gap-4 text-sm text-surface-600 dark:text-surface-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(selectedAnalysis.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Folder className="w-4 h-4" />
              {projectTypeLabels[selectedAnalysis.input.projectType]}
            </span>
          </div>
        </div>

        {/* Full Results */}
        <ResultsContainer analysis={selectedAnalysis}>
          <FunctionalTasks tasks={selectedAnalysis.functionalTasks} />
          <TechnicalTasks tasks={selectedAnalysis.technicalTasks} />
          <Assumptions assumptions={selectedAnalysis.assumptions} />
          <Risks risks={selectedAnalysis.risks} />
          <Dependencies dependencies={selectedAnalysis.dependencies} />
          <JiraTickets tickets={selectedAnalysis.jiraTickets} />
        </ResultsContainer>
      </div>
    );
  }

  // Show history list
  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex items-center gap-2">
        <History className="w-6 h-6 text-primary-500" />
        <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-100">
          Analysis History
        </h2>
      </div>

      {/* Empty State */}
      {history.length === 0 && (
        <div className="text-center py-12">
          <History className="w-12 h-12 text-surface-300 dark:text-surface-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-surface-700 dark:text-surface-300 mb-2">
            No analyses yet
          </h3>
          <p className="text-surface-500 dark:text-surface-400">
            Your analyzed requirements will appear here for easy reference.
          </p>
        </div>
      )}

      {/* History List */}
      {history.length > 0 && (
        <div className="space-y-2">
          {history.map((analysis) => (
            <HistoryItem
              key={analysis.id}
              analysis={analysis}
              onClick={() => handleSelectItem(analysis)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * History item component
 */
interface HistoryItemProps {
  analysis: StoredAnalysis;
  onClick: () => void;
}

function HistoryItem({ analysis, onClick }: HistoryItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full p-4 rounded-lg bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors text-left group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Summary */}
          <p className="font-medium text-surface-900 dark:text-surface-100 truncate mb-2">
            {analysis.summary}...
          </p>
          
          {/* Metadata */}
          <div className="flex flex-wrap gap-3 text-sm text-surface-500 dark:text-surface-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(analysis.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Folder className="w-3.5 h-3.5" />
              {projectTypeLabels[analysis.input.projectType]}
            </span>
          </div>
        </div>
        
        {/* Arrow indicator */}
        <ChevronRight className="w-5 h-5 text-surface-400 group-hover:text-primary-500 transition-colors flex-shrink-0 mt-1" />
      </div>
    </button>
  );
}

export default HistoryPage;
