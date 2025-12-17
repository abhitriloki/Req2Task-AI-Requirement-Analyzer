import { ReactNode } from 'react';
import { useApp } from '../../context/AppContext';

/**
 * AppShell layout component - Main layout wrapper
 * Implements responsive container and handles theme class application
 * Requirements: 10.1, 10.2, 10.3
 */

export interface AppShellProps {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}

export function AppShell({ children, header, footer }: AppShellProps) {
  const { state } = useApp();
  const { theme } = state;

  return (
    <div className={`${theme === 'dark' ? 'dark' : ''}`}>
      <div className="min-h-screen bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-surface-100 transition-colors duration-200">
        {/* Header area */}
        {header && (
          <header className="sticky top-0 z-40 bg-white dark:bg-surface-800 border-b border-surface-200 dark:border-surface-700">
            {header}
          </header>
        )}

        {/* Main content area - responsive container */}
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-6">
          {children}
        </main>

        {/* Footer/Navigation area */}
        {footer && (
          <footer className="fixed bottom-0 left-0 right-0 z-40 md:relative md:bottom-auto">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}

export default AppShell;
