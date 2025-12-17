# Req2Task - AI-Powered Requirement Analyzer

Transform unstructured business requirements into structured, actionable technical tasks.

## Problem Statement

Product managers, project managers, and digitalization specialists often struggle to convert raw business requirements into clear technical deliverables. This manual process is time-consuming, error-prone, and can lead to miscommunication between business and technical teams.

Req2Task solves this by using AI to automatically analyze business requirements and generate:
- Functional and technical task breakdowns
- Assumptions and risks identification
- Dependency mapping
- Ready-to-use Jira-style tickets

## Features

- **AI-Powered Analysis**: Automatically parse and structure business requirements
- **Contextual Configuration**: Customize analysis based on project type, complexity, and team structure
- **Comprehensive Output**:
  - Functional tasks with priorities
  - Technical tasks categorized by backend, frontend, and API/integration
  - Assumptions derived from requirements
  - Risks with impact levels
  - Internal and external dependencies
  - Jira-style tickets with acceptance criteria and effort estimates
- **Export Options**:
  - Copy sections to clipboard
  - Export full analysis as PDF
  - Export Jira tickets as JSON
- **Analysis History**: Access and review past analyses
- **Theme Support**: Light and dark mode with persistent preferences
- **Mobile-First Design**: Responsive UI optimized for all device sizes
- **Sample Requirements**: Pre-filled examples to quickly understand the app

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| State Management | React Context + useReducer |
| Routing | React Router v6 |
| PDF Export | jsPDF |
| Icons | Lucide React |
| Testing | Vitest + fast-check (property-based testing) |
| Component Testing | React Testing Library |

## Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd req2task-analyzer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |

## Usage

1. **Enter Requirement**: Paste your business requirement in the text area or load a sample
2. **Configure Analysis**: Select project type, complexity level, and team type
3. **Analyze**: Click "Analyze Requirement" to generate structured output
4. **Review Results**: Explore collapsible sections for tasks, assumptions, risks, and more
5. **Export**: Copy to clipboard, export as PDF, or download Jira tickets as JSON
6. **History**: Access past analyses from the History tab

## Project Structure

```
src/
├── components/
│   ├── common/       # Reusable UI components (Button, Card, Toast, etc.)
│   ├── input/        # Input components (RequirementInput, selectors)
│   ├── layout/       # Layout components (AppShell, Header, Navigation)
│   └── results/      # Results display components
├── context/          # React Context for state management
├── pages/            # Page components (Home, History, Settings)
├── router/           # React Router configuration
├── services/         # Business logic (AI, Storage, Export services)
├── test/             # Test setup and utilities
└── types/            # TypeScript type definitions
```

## Future Improvements

- **Real AI Integration**: Connect to OpenAI/Gemini APIs for production-grade analysis
- **Team Collaboration**: Share analyses with team members
- **Custom Templates**: Create and save custom output templates
- **Jira Integration**: Direct export to Jira via API
- **Batch Processing**: Analyze multiple requirements at once
- **Analytics Dashboard**: Track requirement patterns and team productivity
- **Offline Support**: Full PWA capabilities for offline usage
- **Multi-language Support**: Internationalization for global teams
- **Custom AI Prompts**: Allow users to customize AI analysis prompts
- **Version History**: Track changes to requirements over time

## License

MIT
