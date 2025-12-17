import { Sun, Moon, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';

/**
 * Header component - App header with logo, title, and theme toggle
 * Requirements: 1.1 - Dashboard landing page with clear explanation
 */

export function Header() {
  const { state, setTheme } = useApp();
  const { theme } = state;

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="flex items-center justify-between px-4 py-3 sm:px-6">
      {/* Logo and Title */}
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-500 text-white">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
            Req2Task
          </h1>
          <p className="text-xs text-surface-500 dark:text-surface-400 hidden sm:block">
            AI Requirement Analyzer
          </p>
        </div>
      </div>

      {/* Theme Toggle Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        className="p-2"
      >
        {theme === 'light' ? (
          <Moon className="w-5 h-5" />
        ) : (
          <Sun className="w-5 h-5" />
        )}
      </Button>
    </div>
  );
}

export default Header;
