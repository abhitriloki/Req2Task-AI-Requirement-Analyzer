/**
 * Export Service for clipboard, PDF, and JSON export operations
 * Requirements: 5.1, 5.2, 5.3
 * 
 * Provides functionality to copy content to clipboard, export analysis
 * results as PDF, and export Jira tickets as JSON.
 */

import { jsPDF } from 'jspdf';
import type { AnalysisResult, JiraTicket } from '../types';

/**
 * Export Service Interface
 */
export interface ExportService {
  copyToClipboard(content: string): Promise<void>;
  exportToPDF(analysis: AnalysisResult): void;
  exportJiraTickets(tickets: JiraTicket[]): void;
}

/**
 * Copies content to clipboard using the Clipboard API
 * Falls back to execCommand for browsers without Clipboard API support
 * Requirements: 5.1 - Copy section content to system clipboard
 * 
 * @param content - The string content to copy to clipboard
 * @throws Error if clipboard operation fails
 */
async function copyToClipboard(content: string): Promise<void> {
  // Try modern Clipboard API first
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    await navigator.clipboard.writeText(content);
    return;
  }

  // Fallback for browsers without Clipboard API
  const textArea = document.createElement('textarea');
  textArea.value = content;
  
  // Prevent scrolling to bottom of page
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  textArea.style.top = '0';
  
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    const successful = document.execCommand('copy');
    if (!successful) {
      throw new Error('Fallback clipboard copy failed');
    }
  } finally {
    document.body.removeChild(textArea);
  }
}


/**
 * Formats the analysis result for PDF output
 */
function formatAnalysisForPDF(analysis: AnalysisResult): string[] {
  const lines: string[] = [];
  
  // Header
  lines.push('REQ2TASK ANALYSIS REPORT');
  lines.push('');
  lines.push(`Generated: ${new Date(analysis.createdAt).toLocaleString()}`);
  lines.push(`Project Type: ${analysis.input.projectType}`);
  lines.push(`Complexity: ${analysis.input.complexity}`);
  lines.push(`Team Type: ${analysis.input.teamType}`);
  lines.push('');
  
  // Original Requirement
  lines.push('ORIGINAL REQUIREMENT');
  lines.push('-'.repeat(40));
  lines.push(analysis.input.requirement);
  lines.push('');
  
  // Functional Tasks
  lines.push('FUNCTIONAL TASKS');
  lines.push('-'.repeat(40));
  analysis.functionalTasks.forEach((task, index) => {
    lines.push(`${index + 1}. ${task.title} [${task.priority.toUpperCase()}]`);
    lines.push(`   ${task.description}`);
  });
  lines.push('');
  
  // Technical Tasks
  lines.push('TECHNICAL TASKS');
  lines.push('-'.repeat(40));
  const categories = ['backend', 'frontend', 'api-integration'] as const;
  categories.forEach(category => {
    const categoryTasks = analysis.technicalTasks.filter(t => t.category === category);
    if (categoryTasks.length > 0) {
      lines.push(`[${category.toUpperCase()}]`);
      categoryTasks.forEach((task, index) => {
        lines.push(`  ${index + 1}. ${task.title} [${task.priority.toUpperCase()}]`);
        lines.push(`     ${task.description}`);
      });
    }
  });
  lines.push('');
  
  // Assumptions
  lines.push('ASSUMPTIONS');
  lines.push('-'.repeat(40));
  analysis.assumptions.forEach((assumption, index) => {
    lines.push(`${index + 1}. ${assumption.text}`);
  });
  lines.push('');
  
  // Risks
  lines.push('RISKS');
  lines.push('-'.repeat(40));
  analysis.risks.forEach((risk, index) => {
    lines.push(`${index + 1}. [${risk.impactLevel.toUpperCase()} IMPACT] ${risk.description}`);
  });
  lines.push('');
  
  // Dependencies
  lines.push('DEPENDENCIES');
  lines.push('-'.repeat(40));
  const internalDeps = analysis.dependencies.filter(d => d.type === 'internal');
  const externalDeps = analysis.dependencies.filter(d => d.type === 'external');
  
  if (internalDeps.length > 0) {
    lines.push('Internal:');
    internalDeps.forEach((dep, index) => {
      lines.push(`  ${index + 1}. ${dep.description}`);
    });
  }
  if (externalDeps.length > 0) {
    lines.push('External:');
    externalDeps.forEach((dep, index) => {
      lines.push(`  ${index + 1}. ${dep.description}`);
    });
  }
  lines.push('');
  
  // Jira Tickets
  lines.push('JIRA TICKETS');
  lines.push('-'.repeat(40));
  analysis.jiraTickets.forEach((ticket, index) => {
    lines.push(`${index + 1}. ${ticket.title} [${ticket.effortEstimate}]`);
    lines.push(`   ${ticket.description}`);
    lines.push('   Acceptance Criteria:');
    ticket.acceptanceCriteria.forEach((criteria) => {
      lines.push(`     - ${criteria}`);
    });
    lines.push('');
  });
  
  return lines;
}

/**
 * Exports analysis result as a PDF document
 * Requirements: 5.2 - Generate and download PDF containing all analysis results
 * 
 * @param analysis - The analysis result to export
 */
function exportToPDF(analysis: AnalysisResult): void {
  const doc = new jsPDF();
  const lines = formatAnalysisForPDF(analysis);
  
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const lineHeight = 6;
  const maxWidth = pageWidth - margin * 2;
  
  let y = margin;
  
  lines.forEach(line => {
    // Check if we need a new page
    if (y > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
    
    // Handle long lines by splitting them
    if (line.length > 0) {
      const splitLines = doc.splitTextToSize(line, maxWidth);
      splitLines.forEach((splitLine: string) => {
        if (y > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
        doc.setFontSize(10);
        doc.text(splitLine, margin, y);
        y += lineHeight;
      });
    } else {
      y += lineHeight / 2; // Smaller gap for empty lines
    }
  });
  
  // Generate filename with timestamp
  const timestamp = new Date().toISOString().slice(0, 10);
  const filename = `req2task-analysis-${timestamp}.pdf`;
  
  doc.save(filename);
}

/**
 * Exports Jira tickets as a downloadable JSON file
 * Requirements: 5.3 - Generate and download Jira tickets in JSON format
 * 
 * @param tickets - Array of Jira tickets to export
 */
function exportJiraTickets(tickets: JiraTicket[]): void {
  const jsonContent = JSON.stringify(tickets, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  
  // Generate filename with timestamp
  const timestamp = new Date().toISOString().slice(0, 10);
  link.download = `jira-tickets-${timestamp}.json`;
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up the URL object
  URL.revokeObjectURL(url);
}

/**
 * Creates an ExportService instance
 */
export function createExportService(): ExportService {
  return {
    copyToClipboard,
    exportToPDF,
    exportJiraTickets,
  };
}

// Default singleton instance
export const exportService = createExportService();
