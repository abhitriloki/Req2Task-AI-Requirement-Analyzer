/**
 * SettingsPage component - Theme toggle and clear history options
 * Requirements: 8.1 - Provide option to toggle between light and dark mode
 */

import { useState, useCallback } from 'react';
import { Settings, Sun, Moon, Trash2, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { storageService } from '../services/storageService';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export function SettingsPage() {
  const { state, setTheme, loadHistory } = useApp();
  const { theme, history } = state;
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  /**
   * Toggle theme between light and dark
   */
  const handleThemeToggle = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  /**
   * Show clear history confirmation
   */
  const handleClearClick = useCallback(() => {
    setShowClearConfirm(true);
  }, []);

  /**
   * Cancel clear history
   */
  const handleCancelClear = useCallback(() => {
    setShowClearConfirm(false);
  }, []);

  /**
   * Confirm and clear history
   */
  const handleConfirmClear = useCallback(() => {
    storageService.clearHistory();
    loadHistory([]);
    setShowClearConfirm(false);
  }, [loadHistory]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-2">
        <Settings className="w-6 h-6 text-primary-500" />
        <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-100">
          Settings
        </h2>
      </div>

      {/* Theme Setting */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {theme === 'light' ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-blue-400" />
            )}
            <div>
              <h3 className="font-medium text-surface-900 dark:text-surface-100">
                Theme
              </h3>
              <p className="text-sm text-surface-500 dark:text-surface-400">
                {theme === 'light' ? 'Light mode' : 'Dark mode'}
              </p>
            </div>
          </div>
          
          {/* Theme Toggle Switch */}
          <button
            onClick={handleThemeToggle}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full
              transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
              ${theme === 'dark' ? 'bg-primary-500' : 'bg-surface-300'}
            `}
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label="Toggle dark mode"
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white shadow-sm
                transition-transform duration-200
                ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>
      </Card>

      {/* Clear History Setting */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trash2 className="w-5 h-5 text-surface-500" />
            <div>
              <h3 className="font-medium text-surface-900 dark:text-surface-100">
                Clear History
              </h3>
              <p className="text-sm text-surface-500 dark:text-surface-400">
                {history.length} {history.length === 1 ? 'analysis' : 'analyses'} stored
              </p>
            </div>
          </div>
          
          <Button
            variant="secondary"
            size="sm"
            onClick={handleClearClick}
            disabled={history.length === 0}
          >
            Clear All
          </Button>
        </div>

        {/* Clear Confirmation */}
        {showClearConfirm && (
          <div className="mt-4 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-red-800 dark:text-red-200 mb-1">
                  Clear all history?
                </h4>
                <p className="text-sm text-red-600 dark:text-red-300 mb-3">
                  This will permanently delete all {history.length} stored {history.length === 1 ? 'analysis' : 'analyses'}. This action cannot be undone.
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCancelClear}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleConfirmClear}
                    className="bg-red-500 hover:bg-red-600"
                  >
                    Delete All
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* App Info */}
      <Card>
        <div className="text-center text-sm text-surface-500 dark:text-surface-400">
          <p className="font-medium text-surface-700 dark:text-surface-300 mb-1">
            Req2Task - AI Requirement Analyzer
          </p>
          <p>Transform business requirements into structured technical tasks</p>
        </div>
      </Card>
    </div>
  );
}

export default SettingsPage;
