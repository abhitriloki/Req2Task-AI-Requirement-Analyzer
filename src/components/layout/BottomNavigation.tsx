import { Home, History, Settings } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTE_TABS, TAB_ROUTES } from '../../router';

/**
 * BottomNavigation component - Mobile navigation bar
 * Requirements: 7.1 - Bottom navigation bar with tabs for Home, History, Settings
 * Requirements: 7.2 - Navigate to corresponding screen when navigation item is tapped
 * Requirements: 7.3 - Large tap targets suitable for touch interaction
 */

export type NavTab = 'home' | 'history' | 'settings';

interface NavItem {
  id: NavTab;
  label: string;
  icon: typeof Home;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'history', label: 'History', icon: History },
  { id: 'settings', label: 'Settings', icon: Settings },
];

/**
 * Get active tab from current route path
 */
function getActiveTabFromPath(pathname: string): NavTab {
  const tab = ROUTE_TABS[pathname as keyof typeof ROUTE_TABS];
  return (tab as NavTab) || 'home';
}

/**
 * BottomNavigation with React Router integration
 * Can be used with or without explicit props for flexibility
 */
export interface BottomNavigationProps {
  activeTab?: NavTab;
  onTabChange?: (tab: NavTab) => void;
}

export function BottomNavigation({ activeTab: propActiveTab, onTabChange }: BottomNavigationProps = {}) {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Use prop if provided, otherwise derive from current route
  const activeTab = propActiveTab ?? getActiveTabFromPath(location.pathname);

  const handleTabChange = (tab: NavTab) => {
    // Call prop callback if provided
    if (onTabChange) {
      onTabChange(tab);
    }
    // Navigate to the corresponding route
    navigate(TAB_ROUTES[tab]);
  };

  return (
    <nav className="bg-white dark:bg-surface-800 border-t border-surface-200 dark:border-surface-700 md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`
                flex flex-col items-center justify-center
                min-w-[80px] min-h-[64px] px-4 py-2
                transition-colors duration-200
                focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500
                ${isActive 
                  ? 'text-primary-600 dark:text-primary-400' 
                  : 'text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-300'
                }
              `.trim().replace(/\s+/g, ' ')}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Navigate to ${item.label}`}
            >
              <Icon 
                className={`w-6 h-6 mb-1 ${isActive ? 'stroke-[2.5]' : 'stroke-[2]'}`} 
              />
              <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNavigation;
