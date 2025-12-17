# Design Document

## Overview

Req2Task is a React-based single-page application (SPA) that transforms unstructured business requirements into structured technical deliverables. The application follows a mobile-first design philosophy with a modern SaaS aesthetic inspired by tools like Notion, Linear, and Jira.

The architecture emphasizes:
- Clean component separation for maintainability
- Local-first data persistence with localStorage
- Pluggable AI integration (mock by default, real API ready)
- Responsive design with mobile-optimized interactions

## Architecture

```mermaid
graph TB
    subgraph "Frontend (React SPA)"
        UI[UI Components]
        Pages[Page Components]
        Hooks[Custom Hooks]
        State[State Management]
    end
    
    subgraph "Services Layer"
        AI[AI Service]
        Storage[Storage Service]
        Export[Export Service]
    end
    
    subgraph "Data Layer"
        LocalStorage[(localStorage)]
        MockAI[Mock AI Responses]
        RealAI[OpenAI/Gemini API]
    end
    
    UI --> Pages
    Pages --> Hooks
    Hooks --> State
    Pages --> AI
    Pages --> Storage
    Pages --> Export
    
    AI --> MockAI
    AI -.-> RealAI
    Storage --> LocalStorage
```

### Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context + useReducer
- **Routing**: React Router v6
- **PDF Export**: jsPDF
- **Icons**: Lucide React
- **Testing**: Vitest + fast-check (property-based testing)

## Components and Interfaces

### Page Components

```typescript
// Pages structure
/pages
  ├── HomePage.tsx        // Dashboard with requirement input
  ├── HistoryPage.tsx     // Past analyses list
  └── SettingsPage.tsx    // Theme and preferences
```

### UI Components

```typescript
// Reusable UI components
/components
  ├── layout/
  │   ├── AppShell.tsx           // Main layout wrapper
  │   ├── BottomNavigation.tsx   // Mobile navigation bar
  │   └── Header.tsx             // App header
  ├── input/
  │   ├── RequirementInput.tsx   // Large text area for requirements
  │   ├── ProjectTypeSelect.tsx  // Project type dropdown
  │   ├── ComplexitySelect.tsx   // Complexity selector
  │   └── TeamTypeSelect.tsx     // Team type selector
  ├── results/
  │   ├── ResultsContainer.tsx   // Results wrapper
  │   ├── CollapsibleCard.tsx    // Expandable section card
  │   ├── FunctionalTasks.tsx    // Functional tasks display
  │   ├── TechnicalTasks.tsx     // Technical tasks by category
  │   ├── Assumptions.tsx        // Assumptions list
  │   ├── Risks.tsx              // Risks with impact levels
  │   ├── Dependencies.tsx       // Dependencies categorized
  │   └── JiraTickets.tsx        // Jira-style ticket preview
  ├── common/
  │   ├── Button.tsx             // Reusable button
  │   ├── Card.tsx               // Base card component
  │   ├── LoadingSpinner.tsx     // Loading indicator
  │   └── Toast.tsx              // Notification toast
  └── history/
      └── HistoryItem.tsx        // History list item
```

### Service Interfaces

```typescript
// AI Service Interface
interface AIService {
  analyzeRequirement(input: AnalysisInput): Promise<AnalysisResult>;
}

// Storage Service Interface
interface StorageService {
  saveAnalysis(analysis: StoredAnalysis): void;
  getAnalyses(): StoredAnalysis[];
  getAnalysisById(id: string): StoredAnalysis | null;
  clearHistory(): void;
}

// Export Service Interface
interface ExportService {
  copyToClipboard(content: string): Promise<void>;
  exportToPDF(analysis: AnalysisResult): void;
  exportJiraTickets(tickets: JiraTicket[]): void;
}
```

## Data Models

### Input Models

```typescript
type ProjectType = 'web-app' | 'mobile-app' | 'saas' | 'internal-tool';
type Complexity = 'low' | 'medium' | 'high';
type TeamType = 'startup' | 'enterprise';
type Priority = 'high' | 'medium' | 'low';
type EffortEstimate = 'S' | 'M' | 'L';
type ImpactLevel = 'high' | 'medium' | 'low';

interface AnalysisInput {
  requirement: string;
  projectType: ProjectType;
  complexity: Complexity;
  teamType: TeamType;
}
```

### Output Models

```typescript
interface FunctionalTask {
  id: string;
  title: string;
  description: string;
  priority: Priority;
}

interface TechnicalTask {
  id: string;
  title: string;
  description: string;
  category: 'backend' | 'frontend' | 'api-integration';
  priority: Priority;
}

interface Assumption {
  id: string;
  text: string;
}

interface Risk {
  id: string;
  description: string;
  impactLevel: ImpactLevel;
}

interface Dependency {
  id: string;
  description: string;
  type: 'internal' | 'external';
}

interface JiraTicket {
  id: string;
  title: string;
  description: string;
  acceptanceCriteria: string[];
  effortEstimate: EffortEstimate;
}

interface AnalysisResult {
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

interface StoredAnalysis extends AnalysisResult {
  summary: string; // First 100 chars of requirement
}
```

### State Models

```typescript
interface AppState {
  theme: 'light' | 'dark';
  currentAnalysis: AnalysisResult | null;
  isAnalyzing: boolean;
  history: StoredAnalysis[];
}

type AppAction =
  | { type: 'SET_THEME'; payload: 'light' | 'dark' }
  | { type: 'START_ANALYSIS' }
  | { type: 'COMPLETE_ANALYSIS'; payload: AnalysisResult }
  | { type: 'LOAD_HISTORY'; payload: StoredAnalysis[] }
  | { type: 'CLEAR_ANALYSIS' };
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Analysis Result Structure Completeness

*For any* valid AnalysisInput, when the AI service processes it, the resulting AnalysisResult SHALL contain:
- At least one functional task with non-empty title, description, and valid priority
- At least one technical task with non-empty title, description, valid category, and valid priority
- At least one assumption with non-empty text
- At least one risk with non-empty description and valid impact level
- At least one dependency with non-empty description and valid type
- At least one Jira ticket with non-empty title, description, at least one acceptance criterion, and valid effort estimate

**Validates: Requirements 3.3, 3.4, 3.5, 3.6, 3.7, 3.8**

### Property 2: Analysis Result Serialization Round-Trip

*For any* valid AnalysisResult object, serializing it to JSON and then deserializing the JSON back SHALL produce an object equivalent to the original.

**Validates: Requirements 3.10, 3.11**

### Property 3: Input State Synchronization

*For any* string entered into the requirement input area, the application state SHALL reflect that exact string value.

**Validates: Requirements 2.1**

### Property 4: Empty Input Validation

*For any* string composed entirely of whitespace characters (including empty string), attempting to submit for analysis SHALL be rejected and the analysis SHALL NOT proceed.

**Validates: Requirements 2.5**

### Property 5: Clipboard Copy Fidelity

*For any* section content string, when copied to clipboard, the clipboard SHALL contain the exact same string content.

**Validates: Requirements 5.1**

### Property 6: Jira Export JSON Validity

*For any* array of JiraTicket objects, the exported JSON SHALL be valid JSON that, when parsed, contains all original tickets with their complete data.

**Validates: Requirements 5.3**

### Property 7: History List Completeness

*For any* set of stored analyses, navigating to the History screen SHALL display all stored analyses without omission.

**Validates: Requirements 6.1**

### Property 8: History Item Display Fields

*For any* StoredAnalysis object displayed in history, the rendered output SHALL contain the requirement summary, analysis date, and project type.

**Validates: Requirements 6.2**

### Property 9: History Item Retrieval

*For any* history item selected by the user, the full AnalysisResult SHALL be retrievable and displayed.

**Validates: Requirements 6.3**

### Property 10: History Persistence Round-Trip

*For any* AnalysisResult saved to storage, retrieving it from storage SHALL produce an equivalent object.

**Validates: Requirements 6.4**

### Property 11: Navigation Routing

*For any* navigation item in the bottom navigation bar, tapping it SHALL result in the application navigating to the corresponding route.

**Validates: Requirements 7.2**

### Property 12: Theme Change Application

*For any* theme value ('light' or 'dark'), when selected, the application state SHALL immediately reflect the new theme value.

**Validates: Requirements 8.2**

### Property 13: Theme Persistence Round-Trip

*For any* theme preference saved to storage, reloading the application SHALL apply that same theme preference.

**Validates: Requirements 8.3**

### Property 14: Technical Task Grouping

*For any* set of technical tasks, when displayed, tasks SHALL be grouped by their category (backend, frontend, api-integration) with no task appearing in the wrong group.

**Validates: Requirements 4.3**

### Property 15: Dependency Categorization

*For any* set of dependencies, when displayed, each dependency SHALL appear in its correct category (internal or external) based on its type property.

**Validates: Requirements 4.6**

## Error Handling

### Input Validation Errors

| Error Condition | Handling Strategy |
|----------------|-------------------|
| Empty requirement text | Display inline validation message, disable submit button |
| Whitespace-only requirement | Treat as empty, display validation message |
| Extremely long input (>10000 chars) | Display warning, allow submission with truncation notice |

### AI Service Errors

| Error Condition | Handling Strategy |
|----------------|-------------------|
| API timeout | Display error toast, offer retry option |
| API rate limit | Display informative message with retry countdown |
| Invalid API response | Fall back to mock response, log error |
| Network failure | Display offline message, suggest retry |

### Storage Errors

| Error Condition | Handling Strategy |
|----------------|-------------------|
| localStorage full | Display warning, offer to clear old history |
| localStorage unavailable | Use in-memory storage, warn user data won't persist |
| Corrupted stored data | Clear corrupted entries, notify user |

### Export Errors

| Error Condition | Handling Strategy |
|----------------|-------------------|
| Clipboard API unavailable | Display fallback with selectable text |
| PDF generation failure | Display error toast, offer JSON export as alternative |
| Download blocked | Provide instructions for enabling downloads |

## Testing Strategy

### Testing Framework

- **Unit Testing**: Vitest
- **Property-Based Testing**: fast-check
- **Component Testing**: React Testing Library
- **E2E Testing**: Playwright (optional, for future)

### Unit Testing Approach

Unit tests will cover:
- Component rendering with various props
- User interaction handlers
- Service method behavior with specific inputs
- Edge cases and error conditions

### Property-Based Testing Approach

Property-based tests will use fast-check to verify universal properties:

1. **Configuration**: Each property test will run a minimum of 100 iterations
2. **Annotation Format**: Each test will be tagged with `**Feature: req2task-analyzer, Property {number}: {property_text}**`
3. **Generator Strategy**: Smart generators will constrain inputs to valid domain values

#### Generator Definitions

```typescript
// AnalysisInput generator
const analysisInputArb = fc.record({
  requirement: fc.string({ minLength: 1, maxLength: 5000 }),
  projectType: fc.constantFrom('web-app', 'mobile-app', 'saas', 'internal-tool'),
  complexity: fc.constantFrom('low', 'medium', 'high'),
  teamType: fc.constantFrom('startup', 'enterprise')
});

// AnalysisResult generator
const analysisResultArb = fc.record({
  id: fc.uuid(),
  input: analysisInputArb,
  functionalTasks: fc.array(functionalTaskArb, { minLength: 1, maxLength: 10 }),
  technicalTasks: fc.array(technicalTaskArb, { minLength: 1, maxLength: 15 }),
  assumptions: fc.array(assumptionArb, { minLength: 1, maxLength: 10 }),
  risks: fc.array(riskArb, { minLength: 1, maxLength: 5 }),
  dependencies: fc.array(dependencyArb, { minLength: 1, maxLength: 8 }),
  jiraTickets: fc.array(jiraTicketArb, { minLength: 1, maxLength: 10 }),
  createdAt: fc.date().map(d => d.toISOString())
});

// Theme generator
const themeArb = fc.constantFrom('light', 'dark');
```

### Test Organization

```
/src
  /__tests__
    /unit
      - aiService.test.ts
      - storageService.test.ts
      - exportService.test.ts
    /properties
      - analysisResult.property.test.ts
      - storage.property.test.ts
      - theme.property.test.ts
      - navigation.property.test.ts
    /components
      - RequirementInput.test.tsx
      - CollapsibleCard.test.tsx
      - ResultsContainer.test.tsx
```

### Coverage Goals

- Unit test coverage: >80% for services
- Property tests: All 15 correctness properties implemented
- Component tests: Critical user interactions covered
