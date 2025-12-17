/**
 * HomePage component - Dashboard with requirement input and analysis results
 * Requirements: 1.1 - Dashboard landing page with clear explanation
 * Requirements: 1.2 - Display prominent text input area
 * Requirements: 9.1 - Provide option to load sample requirement
 * Requirements: 9.2 - Populate input with realistic business requirement example
 */

import { useState, useCallback } from 'react';
import { Sparkles, FileText, Zap, Target, Lightbulb } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { aiService } from '../services/aiService';
import { RequirementInput, isValidRequirement } from '../components/input/RequirementInput';
import { ProjectTypeSelect } from '../components/input/ProjectTypeSelect';
import { ComplexitySelect } from '../components/input/ComplexitySelect';
import { TeamTypeSelect } from '../components/input/TeamTypeSelect';
import { AnalyzeButton } from '../components/input/AnalyzeButton';
import { ResultsContainer } from '../components/results/ResultsContainer';
import { FunctionalTasks } from '../components/results/FunctionalTasks';
import { TechnicalTasks } from '../components/results/TechnicalTasks';
import { Assumptions } from '../components/results/Assumptions';
import { Risks } from '../components/results/Risks';
import { Dependencies } from '../components/results/Dependencies';
import { JiraTickets } from '../components/results/JiraTickets';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import type { ProjectType, Complexity, TeamType } from '../types';

/**
 * Sample business requirement for demonstration
 */
const SAMPLE_REQUIREMENT = `As a project manager, I want to be able to create and manage project timelines with milestones and dependencies, so that I can effectively track project progress and identify potential delays.

The system should allow me to:
- Create projects with start and end dates
- Add milestones with target completion dates
- Define task dependencies (predecessor/successor relationships)
- View a Gantt chart visualization of the project timeline
- Receive notifications when milestones are at risk of being missed
- Generate progress reports for stakeholders

The solution should integrate with our existing team collaboration tools and support both web and mobile access.`;

export function HomePage() {
  const { state, startAnalysis, completeAnalysis } = useApp();
  const { currentAnalysis, isAnalyzing } = state;

  // Form state
  const [requirement, setRequirement] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>('web-app');
  const [complexity, setComplexity] = useState<Complexity>('medium');
  const [teamType, setTeamType] = useState<TeamType>('startup');

  const isInputValid = isValidRequirement(requirement);


  /**
   * Load sample requirement into the input
   */
  const handleLoadSample = useCallback(() => {
    setRequirement(SAMPLE_REQUIREMENT);
  }, []);

  /**
   * Handle analyze button click
   */
  const handleAnalyze = useCallback(async () => {
    if (!isInputValid || isAnalyzing) return;

    startAnalysis();

    try {
      const result = await aiService.analyzeRequirement({
        requirement,
        projectType,
        complexity,
        teamType,
      });
      completeAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      // Error handling could be enhanced with toast notifications
    }
  }, [requirement, projectType, complexity, teamType, isInputValid, isAnalyzing, startAnalysis, completeAnalysis]);

  return (
    <div className="space-y-6">
      {/* App Explanation Section */}
      <section className="text-center py-4">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Sparkles className="w-8 h-8 text-primary-500" />
          <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100">
            Transform Requirements into Tasks
          </h2>
        </div>
        <p className="text-surface-600 dark:text-surface-400 max-w-2xl mx-auto">
          Paste your business requirement below and let AI analyze it to generate structured 
          functional tasks, technical tasks, assumptions, risks, dependencies, and Jira-ready tickets.
        </p>
      </section>

      {/* Feature Highlights */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <FeatureCard icon={FileText} title="Functional Tasks" description="User-facing deliverables" />
        <FeatureCard icon={Zap} title="Technical Tasks" description="Backend, frontend, API" />
        <FeatureCard icon={Target} title="Risks & Dependencies" description="Identify blockers early" />
        <FeatureCard icon={Lightbulb} title="Jira Tickets" description="Ready to import" />
      </section>

      {/* Input Section */}
      <Card>
        <div className="space-y-4">
          {/* Requirement Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">
                Business Requirement
              </label>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLoadSample}
                disabled={isAnalyzing}
              >
                Load Sample
              </Button>
            </div>
            <RequirementInput
              value={requirement}
              onChange={setRequirement}
              disabled={isAnalyzing}
            />
          </div>

          {/* Configuration Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <ProjectTypeSelect
              value={projectType}
              onChange={setProjectType}
              disabled={isAnalyzing}
            />
            <ComplexitySelect
              value={complexity}
              onChange={setComplexity}
              disabled={isAnalyzing}
            />
            <TeamTypeSelect
              value={teamType}
              onChange={setTeamType}
              disabled={isAnalyzing}
            />
          </div>

          {/* Analyze Button (non-sticky on desktop) */}
          <div className="hidden md:block">
            <AnalyzeButton
              onClick={handleAnalyze}
              isLoading={isAnalyzing}
              disabled={!isInputValid}
              sticky={false}
            />
          </div>
        </div>
      </Card>

      {/* Mobile Sticky Analyze Button */}
      <div className="md:hidden">
        <AnalyzeButton
          onClick={handleAnalyze}
          isLoading={isAnalyzing}
          disabled={!isInputValid}
          sticky={true}
        />
      </div>

      {/* Results Section */}
      {currentAnalysis && (
        <div className="animate-fade-in-up">
          <ResultsContainer analysis={currentAnalysis}>
            <FunctionalTasks tasks={currentAnalysis.functionalTasks} />
            <TechnicalTasks tasks={currentAnalysis.technicalTasks} />
            <Assumptions assumptions={currentAnalysis.assumptions} />
            <Risks risks={currentAnalysis.risks} />
            <Dependencies dependencies={currentAnalysis.dependencies} />
            <JiraTickets tickets={currentAnalysis.jiraTickets} />
          </ResultsContainer>
        </div>
      )}
    </div>
  );
}

/**
 * Feature highlight card component
 */
interface FeatureCardProps {
  icon: typeof FileText;
  title: string;
  description: string;
}

function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center p-3 rounded-lg bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 hover-lift animate-icon-bounce cursor-default">
      <Icon className="w-6 h-6 text-primary-500 mb-2 transition-transform duration-200" />
      <h3 className="text-sm font-medium text-surface-900 dark:text-surface-100 text-center">
        {title}
      </h3>
      <p className="text-xs text-surface-500 dark:text-surface-400 text-center">
        {description}
      </p>
    </div>
  );
}

export default HomePage;
