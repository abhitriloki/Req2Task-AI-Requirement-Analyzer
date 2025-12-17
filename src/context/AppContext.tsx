/**
 * Application Context with useReducer for state management
 * Requirements: 2.1 - Input state synchronization
 * Requirements: 8.2 - Theme change application
 */

import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, AppAction, Theme, AnalysisResult, StoredAnalysis } from '../types';
import { storageService } from '../services/storageService';

/**
 * Initial application state
 */
const initialState: AppState = {
  theme: 'light',
  currentAnalysis: null,
  isAnalyzing: false,
  history: [],
};

/**
 * Reducer function for application state management
 * Handles all state transitions based on action types
 */
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload,
      };
    case 'START_ANALYSIS':
      return {
        ...state,
        isAnalyzing: true,
        currentAnalysis: null,
      };
    case 'COMPLETE_ANALYSIS':
      return {
        ...state,
        isAnalyzing: false,
        currentAnalysis: action.payload,
      };
    case 'LOAD_HISTORY':
      return {
        ...state,
        history: action.payload,
      };
    case 'CLEAR_ANALYSIS':
      return {
        ...state,
        currentAnalysis: null,
        isAnalyzing: false,
      };
    default:
      return state;
  }
}


/**
 * Context value interface including state and dispatch helpers
 */
interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Helper functions for common operations
  setTheme: (theme: Theme) => void;
  startAnalysis: () => void;
  completeAnalysis: (result: AnalysisResult) => void;
  loadHistory: (history: StoredAnalysis[]) => void;
  clearAnalysis: () => void;
}

/**
 * Application context - provides state and dispatch to all children
 */
const AppContext = createContext<AppContextValue | undefined>(undefined);

/**
 * Props for AppProvider component
 */
interface AppProviderProps {
  children: ReactNode;
}

/**
 * AppProvider component - wraps the application with state management
 * Initializes theme from localStorage on mount
 */
export function AppProvider({ children }: AppProviderProps): React.ReactElement {
  const [state, dispatch] = useReducer(appReducer, initialState);

  /**
   * Load theme from storage on initial mount
   * Requirements: 8.3 - Apply previously selected theme preference from storage
   */
  useEffect(() => {
    const storedTheme = storageService.getTheme();
    if (storedTheme) {
      dispatch({ type: 'SET_THEME', payload: storedTheme });
    }
  }, []);

  // Load history from storage on initial mount
  useEffect(() => {
    const storedHistory = storageService.getAnalyses();
    dispatch({ type: 'LOAD_HISTORY', payload: storedHistory });
  }, []);

  /**
   * Persist theme changes to storage
   * Requirements: 8.3 - Save theme preference for retrieval across sessions
   */
  useEffect(() => {
    storageService.setTheme(state.theme);
  }, [state.theme]);

  // Helper functions for common operations
  const setTheme = (theme: Theme): void => {
    dispatch({ type: 'SET_THEME', payload: theme });
  };

  const startAnalysis = (): void => {
    dispatch({ type: 'START_ANALYSIS' });
  };

  const completeAnalysis = (result: AnalysisResult): void => {
    dispatch({ type: 'COMPLETE_ANALYSIS', payload: result });
    // Also save to storage and update history
    storageService.saveAnalysis(result);
    const updatedHistory = storageService.getAnalyses();
    dispatch({ type: 'LOAD_HISTORY', payload: updatedHistory });
  };

  const loadHistory = (history: StoredAnalysis[]): void => {
    dispatch({ type: 'LOAD_HISTORY', payload: history });
  };

  const clearAnalysis = (): void => {
    dispatch({ type: 'CLEAR_ANALYSIS' });
  };

  const value: AppContextValue = {
    state,
    dispatch,
    setTheme,
    startAnalysis,
    completeAnalysis,
    loadHistory,
    clearAnalysis,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Custom hook for consuming the AppContext
 * Throws an error if used outside of AppProvider
 * Requirements: 2.1 - provides access to input state
 * Requirements: 8.2 - provides theme change functionality
 */
export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// Export the context for testing purposes
export { AppContext };
