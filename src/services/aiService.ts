/**
 * AI Service for requirement analysis
 * Requirements: 3.1, 3.9
 * 
 * Provides AI-powered analysis of business requirements.
 * Uses mock responses when no API key is configured.
 */

import type {
  AnalysisInput,
  AnalysisResult,
  FunctionalTask,
  TechnicalTask,
  Assumption,
  Risk,
  Dependency,
  JiraTicket,
  Priority,
  ImpactLevel,
  EffortEstimate,
  TechnicalTaskCategory,
} from '../types';

/**
 * AI Service Interface
 */
export interface AIService {
  analyzeRequirement(input: AnalysisInput): Promise<AnalysisResult>;
}

/**
 * Generates a unique ID
 */
function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Determines task count based on complexity
 */
function getTaskCountByComplexity(complexity: AnalysisInput['complexity']): {
  functional: number;
  technical: number;
  assumptions: number;
  risks: number;
  dependencies: number;
  tickets: number;
} {
  switch (complexity) {
    case 'low':
      return { functional: 2, technical: 3, assumptions: 2, risks: 1, dependencies: 2, tickets: 2 };
    case 'medium':
      return { functional: 4, technical: 6, assumptions: 4, risks: 3, dependencies: 4, tickets: 4 };
    case 'high':
      return { functional: 6, technical: 9, assumptions: 6, risks: 5, dependencies: 6, tickets: 6 };
  }
}

/**
 * Gets priority distribution based on team type
 */
function getPriorityForIndex(index: number, teamType: AnalysisInput['teamType']): Priority {
  if (teamType === 'startup') {
    if (index === 0) return 'high';
    if (index < 3) return 'medium';
    return 'low';
  } else {
    if (index % 3 === 0) return 'high';
    if (index % 3 === 1) return 'medium';
    return 'low';
  }
}

/**
 * Gets impact level for risks based on index
 */
function getImpactLevel(index: number): ImpactLevel {
  if (index === 0) return 'high';
  if (index % 2 === 0) return 'medium';
  return 'low';
}

/**
 * Gets effort estimate based on complexity and index
 */
function getEffortEstimate(complexity: AnalysisInput['complexity'], index: number): EffortEstimate {
  if (complexity === 'high') {
    if (index === 0) return 'L';
    if (index < 3) return 'M';
    return 'S';
  } else if (complexity === 'medium') {
    if (index === 0) return 'M';
    return index % 2 === 0 ? 'M' : 'S';
  }
  return 'S';
}

/**
 * Gets technical task category based on project type and index
 */
function getTechnicalCategory(
  projectType: AnalysisInput['projectType'],
  index: number
): TechnicalTaskCategory {
  if (projectType === 'mobile-app') {
    if (index % 3 === 0) return 'frontend';
    if (index % 3 === 1) return 'backend';
    return 'api-integration';
  } else if (projectType === 'internal-tool') {
    if (index % 3 === 0) return 'backend';
    if (index % 3 === 1) return 'frontend';
    return 'api-integration';
  }
  // Default distribution for web-app and saas
  if (index % 3 === 0) return 'backend';
  if (index % 3 === 1) return 'frontend';
  return 'api-integration';
}


interface TaskTemplate {
  title: string;
  description: string;
}

interface RiskTemplate {
  description: string;
  impact: ImpactLevel;
}

/**
 * Template data for generating realistic mock responses
 */
const FUNCTIONAL_TASK_TEMPLATES: Record<AnalysisInput['projectType'], TaskTemplate[]> = {
  'web-app': [
    { title: 'User Authentication', description: 'Implement secure user login and registration flow' },
    { title: 'Dashboard View', description: 'Create main dashboard with key metrics and navigation' },
    { title: 'Data Management', description: 'Enable CRUD operations for core data entities' },
    { title: 'Search Functionality', description: 'Implement search with filters and sorting' },
    { title: 'User Profile', description: 'Allow users to view and edit their profile information' },
    { title: 'Notifications', description: 'Implement in-app notification system' },
  ],
  'mobile-app': [
    { title: 'Onboarding Flow', description: 'Create intuitive first-time user experience' },
    { title: 'Push Notifications', description: 'Implement push notification handling' },
    { title: 'Offline Mode', description: 'Enable core functionality without network connection' },
    { title: 'Biometric Auth', description: 'Support fingerprint and face recognition login' },
    { title: 'Camera Integration', description: 'Implement photo capture and upload' },
    { title: 'Location Services', description: 'Integrate GPS and location-based features' },
  ],
  'saas': [
    { title: 'Subscription Management', description: 'Handle plan selection and billing' },
    { title: 'Multi-tenant Setup', description: 'Implement organization-level data isolation' },
    { title: 'Admin Console', description: 'Create administrative dashboard for account management' },
    { title: 'Usage Analytics', description: 'Track and display usage metrics per tenant' },
    { title: 'API Access', description: 'Provide API keys and documentation for integrations' },
    { title: 'Team Management', description: 'Enable user roles and permissions within organizations' },
  ],
  'internal-tool': [
    { title: 'Data Import', description: 'Support bulk data import from various formats' },
    { title: 'Report Generation', description: 'Create customizable report templates' },
    { title: 'Workflow Automation', description: 'Implement automated task processing' },
    { title: 'Audit Logging', description: 'Track all user actions for compliance' },
    { title: 'Batch Processing', description: 'Handle large-scale data operations' },
    { title: 'Integration Hub', description: 'Connect with existing internal systems' },
  ],
};

const TECHNICAL_TASK_TEMPLATES: Record<TechnicalTaskCategory, TaskTemplate[]> = {
  backend: [
    { title: 'Database Schema Design', description: 'Design and implement database models' },
    { title: 'API Endpoints', description: 'Create RESTful API endpoints for core operations' },
    { title: 'Authentication Service', description: 'Implement JWT-based authentication' },
    { title: 'Data Validation', description: 'Add server-side input validation' },
    { title: 'Caching Layer', description: 'Implement Redis caching for performance' },
  ],
  frontend: [
    { title: 'Component Library', description: 'Build reusable UI component library' },
    { title: 'State Management', description: 'Set up global state management solution' },
    { title: 'Form Handling', description: 'Implement form validation and submission' },
    { title: 'Responsive Layout', description: 'Ensure mobile-first responsive design' },
    { title: 'Error Boundaries', description: 'Add error handling and fallback UI' },
  ],
  'api-integration': [
    { title: 'Third-party Auth', description: 'Integrate OAuth providers (Google, GitHub)' },
    { title: 'Payment Gateway', description: 'Connect payment processing service' },
    { title: 'Email Service', description: 'Integrate transactional email provider' },
    { title: 'Analytics SDK', description: 'Add analytics tracking integration' },
    { title: 'Cloud Storage', description: 'Integrate file storage service' },
  ],
};

const ASSUMPTION_TEMPLATES: Record<AnalysisInput['teamType'], string[]> = {
  startup: [
    'The team has experience with modern development frameworks',
    'MVP approach is acceptable for initial release',
    'Cloud infrastructure is already provisioned',
    'Design mockups will be provided separately',
    'Third-party services have been pre-approved',
    'Agile methodology will be followed',
  ],
  enterprise: [
    'Security review and approval process is in place',
    'Existing authentication system will be leveraged',
    'Compliance requirements (SOC2, GDPR) must be met',
    'Integration with existing enterprise systems is required',
    'Change management process will be followed',
    'Documentation standards must be adhered to',
  ],
};

const RISK_TEMPLATES: Record<AnalysisInput['complexity'], RiskTemplate[]> = {
  low: [
    { description: 'Minor scope changes may occur during development', impact: 'low' },
  ],
  medium: [
    { description: 'Third-party API changes could affect integration timeline', impact: 'medium' },
    { description: 'Resource availability may impact delivery schedule', impact: 'medium' },
    { description: 'Technical debt from rapid development may need addressing', impact: 'low' },
  ],
  high: [
    { description: 'Complex integrations may require additional discovery phase', impact: 'high' },
    { description: 'Performance requirements may necessitate architecture changes', impact: 'high' },
    { description: 'Security vulnerabilities could delay release', impact: 'high' },
    { description: 'Data migration complexity may exceed estimates', impact: 'medium' },
    { description: 'Regulatory compliance may require additional features', impact: 'medium' },
  ],
};

const INTERNAL_DEPENDENCY_TEMPLATES: string[] = [
  'Design team to provide UI/UX specifications',
  'DevOps team to set up CI/CD pipeline',
  'QA team for testing and validation',
  'Product team for requirement clarification',
  'Security team for vulnerability assessment',
  'Database team for schema review',
];

const EXTERNAL_DEPENDENCY_TEMPLATES: string[] = [
  'Third-party API documentation and access',
  'Cloud service provider account setup',
  'Payment processor merchant account',
  'Email service provider configuration',
  'Analytics platform integration keys',
  'SSL certificate provisioning',
];


/**
 * Generates mock functional tasks based on project type
 */
function generateFunctionalTasks(
  input: AnalysisInput,
  count: number
): FunctionalTask[] {
  const templates = FUNCTIONAL_TASK_TEMPLATES[input.projectType];
  const tasks: FunctionalTask[] = [];
  const maxCount = Math.min(count, templates.length);
  
  for (let i = 0; i < maxCount; i++) {
    const template = templates[i]!;
    tasks.push({
      id: generateId(),
      title: template.title,
      description: template.description,
      priority: getPriorityForIndex(i, input.teamType),
    });
  }
  
  return tasks;
}

/**
 * Generates mock technical tasks with category distribution based on project type
 */
function generateTechnicalTasks(
  input: AnalysisInput,
  count: number
): TechnicalTask[] {
  const tasks: TechnicalTask[] = [];
  
  for (let i = 0; i < count; i++) {
    const category = getTechnicalCategory(input.projectType, i);
    const categoryTemplates = TECHNICAL_TASK_TEMPLATES[category];
    const templateIndex = Math.floor(i / 3) % categoryTemplates.length;
    const template = categoryTemplates[templateIndex]!;
    
    tasks.push({
      id: generateId(),
      title: template.title,
      description: template.description,
      category,
      priority: getPriorityForIndex(i, input.teamType),
    });
  }
  
  return tasks;
}

/**
 * Generates mock assumptions based on team type
 */
function generateAssumptions(
  input: AnalysisInput,
  count: number
): Assumption[] {
  const templates = ASSUMPTION_TEMPLATES[input.teamType];
  const assumptions: Assumption[] = [];
  const maxCount = Math.min(count, templates.length);
  
  for (let i = 0; i < maxCount; i++) {
    const text = templates[i]!;
    assumptions.push({
      id: generateId(),
      text,
    });
  }
  
  return assumptions;
}

/**
 * Generates mock risks based on complexity
 */
function generateRisks(
  input: AnalysisInput,
  count: number
): Risk[] {
  const templates = RISK_TEMPLATES[input.complexity];
  const risks: Risk[] = [];
  const maxCount = Math.min(count, templates.length);
  
  for (let i = 0; i < maxCount; i++) {
    const template = templates[i]!;
    risks.push({
      id: generateId(),
      description: template.description,
      impactLevel: getImpactLevel(i),
    });
  }
  
  return risks;
}

/**
 * Generates mock dependencies with balanced internal/external distribution
 */
function generateDependencies(count: number): Dependency[] {
  const dependencies: Dependency[] = [];
  
  for (let i = 0; i < count; i++) {
    const isInternal = i % 2 === 0;
    const templates = isInternal ? INTERNAL_DEPENDENCY_TEMPLATES : EXTERNAL_DEPENDENCY_TEMPLATES;
    const templateIndex = Math.floor(i / 2) % templates.length;
    const description = templates[templateIndex]!;
    
    dependencies.push({
      id: generateId(),
      description,
      type: isInternal ? 'internal' : 'external',
    });
  }
  
  return dependencies;
}

/**
 * Generates mock Jira tickets based on functional tasks
 */
function generateJiraTickets(
  input: AnalysisInput,
  functionalTasks: FunctionalTask[],
  count: number
): JiraTicket[] {
  const tickets: JiraTicket[] = [];
  const maxCount = Math.min(count, functionalTasks.length);
  
  for (let i = 0; i < maxCount; i++) {
    const task = functionalTasks[i]!;
    tickets.push({
      id: generateId(),
      title: `[${input.projectType.toUpperCase()}] ${task.title}`,
      description: task.description,
      acceptanceCriteria: [
        'Feature is implemented according to specifications',
        'Unit tests are written and passing',
        'Code review is completed',
        task.priority === 'high' ? 'Performance benchmarks are met' : 'Documentation is updated',
      ],
      effortEstimate: getEffortEstimate(input.complexity, i),
    });
  }
  
  return tickets;
}

/**
 * Simulates AI processing delay
 */
function simulateProcessingDelay(): Promise<void> {
  const delay = 500 + Math.random() * 1000; // 500-1500ms
  return new Promise((resolve) => setTimeout(resolve, delay));
}

/**
 * Generates a complete mock analysis result
 * Requirements: 3.9 - Use mock AI responses that simulate realistic analysis output
 */
function generateMockAnalysisResult(input: AnalysisInput): AnalysisResult {
  const counts = getTaskCountByComplexity(input.complexity);
  
  const functionalTasks = generateFunctionalTasks(input, counts.functional);
  const technicalTasks = generateTechnicalTasks(input, counts.technical);
  const assumptions = generateAssumptions(input, counts.assumptions);
  const risks = generateRisks(input, counts.risks);
  const dependencies = generateDependencies(counts.dependencies);
  const jiraTickets = generateJiraTickets(input, functionalTasks, counts.tickets);
  
  return {
    id: generateId(),
    input,
    functionalTasks,
    technicalTasks,
    assumptions,
    risks,
    dependencies,
    jiraTickets,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Creates an AI Service instance
 * Requirements: 3.1 - Process input using AI logic to generate structured output
 * Requirements: 3.9 - Use mock AI responses when no API key is configured
 */
export function createAIService(): AIService {
  return {
    /**
     * Analyzes a business requirement and generates structured output
     * Currently uses mock responses; can be extended to use real AI APIs
     */
    async analyzeRequirement(input: AnalysisInput): Promise<AnalysisResult> {
      // Simulate AI processing time for realistic UX
      await simulateProcessingDelay();
      
      // Generate mock response based on input parameters
      return generateMockAnalysisResult(input);
    },
  };
}

// Default singleton instance
export const aiService = createAIService();
