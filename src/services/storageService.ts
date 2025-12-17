/**
 * Storage Service for localStorage operations
 * Requirements: 6.4, 8.3, 3.10, 3.11
 * 
 * Handles persistence of analysis results and theme preferences
 * using localStorage with JSON serialization/deserialization.
 */

import type { AnalysisResult, StoredAnalysis, Theme } from '../types';

// Storage keys
const STORAGE_KEYS = {
  ANALYSES: 'req2task_analyses',
  THEME: 'req2task_theme',
} as const;

/**
 * Creates a summary from the requirement text (first 100 characters)
 */
function createSummary(requirement: string): string {
  return requirement.slice(0, 100);
}

/**
 * Converts an AnalysisResult to a StoredAnalysis by adding a summary
 */
function toStoredAnalysis(analysis: AnalysisResult): StoredAnalysis {
  return {
    ...analysis,
    summary: createSummary(analysis.input.requirement),
  };
}

/**
 * Storage Service Interface
 */
export interface StorageService {
  saveAnalysis(analysis: AnalysisResult): void;
  getAnalyses(): StoredAnalysis[];
  getAnalysisById(id: string): StoredAnalysis | null;
  clearHistory(): void;
  getTheme(): Theme | null;
  setTheme(theme: Theme): void;
}

/**
 * Creates a StorageService instance that uses localStorage
 * Requirements: 6.4 - persist data to local storage for retrieval across sessions
 * Requirements: 8.3 - apply previously selected theme preference from storage
 * Requirements: 3.10, 3.11 - JSON serialization/deserialization
 */
export function createStorageService(): StorageService {
  return {
    /**
     * Saves an analysis result to localStorage
     * Converts AnalysisResult to StoredAnalysis by adding summary
     */
    saveAnalysis(analysis: AnalysisResult): void {
      const storedAnalysis = toStoredAnalysis(analysis);
      const existing = this.getAnalyses();
      const updated = [storedAnalysis, ...existing];
      localStorage.setItem(STORAGE_KEYS.ANALYSES, JSON.stringify(updated));
    },

    /**
     * Retrieves all stored analyses from localStorage
     * Returns empty array if no analyses exist or on parse error
     */
    getAnalyses(): StoredAnalysis[] {
      const data = localStorage.getItem(STORAGE_KEYS.ANALYSES);
      if (!data) {
        return [];
      }
      try {
        return JSON.parse(data) as StoredAnalysis[];
      } catch {
        return [];
      }
    },

    /**
     * Retrieves a single analysis by ID
     * Returns null if not found
     */
    getAnalysisById(id: string): StoredAnalysis | null {
      const analyses = this.getAnalyses();
      return analyses.find((a) => a.id === id) ?? null;
    },

    /**
     * Clears all stored analyses from localStorage
     */
    clearHistory(): void {
      localStorage.removeItem(STORAGE_KEYS.ANALYSES);
    },

    /**
     * Retrieves the stored theme preference
     * Returns null if no theme is stored or on invalid value
     */
    getTheme(): Theme | null {
      const theme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (theme === 'light' || theme === 'dark') {
        return theme;
      }
      return null;
    },

    /**
     * Saves the theme preference to localStorage
     */
    setTheme(theme: Theme): void {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    },
  };
}

// Default singleton instance
export const storageService = createStorageService();
