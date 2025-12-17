/**
 * Core type definitions for Req2Task Analyzer
 * Requirements: 3.3, 3.4, 3.5, 3.6, 3.7, 3.8
 */

// ============================================
// Input Types
// ============================================

/**
 * Classification of the project type
 */
export type ProjectType = 'web-app' | 'mobile-app' | 'saas' | 'internal-tool';

/**
 * Assessment of requirement complexity
 */
export type Complexity = 'low' | 'medium' | 'high';

/**
 * Classification of the team structure
 */
export type TeamType = 'startup' | 'enterprise';

/**
 * Priority level for tasks
 */
export type Priority = 'high' | 'medium' | 'low';

/**
 * T-shirt sizing for effort estimates
 */
export type EffortEstimate = 'S' | 'M' | 'L';

/**
 * Impact level for risks
 */
export type ImpactLevel = 'high' | 'medium' | 'low';

/**
 * Category for technical tasks
 */
export type TechnicalTaskCategory = 'backend' | 'frontend' | 'api-integration';

/**
 * Dependency type classification
 */
export type DependencyType = 'internal' | 'external';

/**
 * Theme options for the application
 */
export type Theme = 'light' | 'dark';

// ============================================
// Input Interfaces
// ============================================

/**
 * Input parameters for requirement analysis
 */
export interface AnalysisInput {
  requirement: string;
  projectType: ProjectType;
  complexity: Complexity;
  teamType: TeamType;
}


// ============================================
// Output Interfaces
// ============================================

/**
 * A user-facing task derived from the business requirement
 * Requirements: 3.3
 */
export interface FunctionalTask {
  id: string;
  title: string;
  description: string;
  priority: Priority;
}

/**
 * An implementation-specific task categorized by type
 * Requirements: 3.4
 */
export interface TechnicalTask {
  id: string;
  title: string;
  description: string;
  category: TechnicalTaskCategory;
  priority: Priority;
}

/**
 * An assumption derived from the requirement
 * Requirements: 3.5
 */
export interface Assumption {
  id: string;
  text: string;
}

/**
 * A risk with description and impact level
 * Requirements: 3.6
 */
export interface Risk {
  id: string;
  description: string;
  impactLevel: ImpactLevel;
}

/**
 * A dependency categorized as internal or external
 * Requirements: 3.7
 */
export interface Dependency {
  id: string;
  description: string;
  type: DependencyType;
}

/**
 * A Jira-style ticket with structured work item details
 * Requirements: 3.8
 */
export interface JiraTicket {
  id: string;
  title: string;
  description: string;
  acceptanceCriteria: string[];
  effortEstimate: EffortEstimate;
}

// ============================================
// Analysis Result Interfaces
// ============================================

/**
 * The complete structured output from requirement analysis
 */
export interface AnalysisResult {
  id: string;
  input: AnalysisInput;
  functionalTasks: FunctionalTask[];
  technicalTasks: TechnicalTask[];
  assumptions: Assumption[];
  risks: Risk[];
  dependencies: Dependency[];
  jiraTickets: JiraTicket[];
  createdAt: string;
}

/**
 * Extended analysis result with summary for history storage
 */
export interface StoredAnalysis extends AnalysisResult {
  /** First 100 characters of the requirement */
  summary: string;
}

// ============================================
// State Management Types
// ============================================

/**
 * Application state interface
 */
export interface AppState {
  theme: Theme;
  currentAnalysis: AnalysisResult | null;
  isAnalyzing: boolean;
  history: StoredAnalysis[];
}

/**
 * Action types for state management
 */
export type AppAction =
  | { type: 'SET_THEME'; payload: Theme }
  | { type: 'START_ANALYSIS' }
  | { type: 'COMPLETE_ANALYSIS'; payload: AnalysisResult }
  | { type: 'LOAD_HISTORY'; payload: StoredAnalysis[] }
  | { type: 'CLEAR_ANALYSIS' };
