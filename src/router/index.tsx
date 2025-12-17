/**
 * Router configuration constants for Req2Task application
 * Requirements: 7.2 - Navigate to corresponding screen when navigation item is tapped
 */

/**
 * Route path constants for type-safe navigation
 */
export const ROUTES = {
  HOME: '/',
  HISTORY: '/history',
  SETTINGS: '/settings',
} as const;

/**
 * Route type for navigation components
 */
export type RoutePath = typeof ROUTES[keyof typeof ROUTES];

/**
 * Map navigation tabs to routes
 */
export const TAB_ROUTES = {
  home: ROUTES.HOME,
  history: ROUTES.HISTORY,
  settings: ROUTES.SETTINGS,
} as const;

/**
 * Map routes to navigation tabs
 */
export const ROUTE_TABS = {
  [ROUTES.HOME]: 'home',
  [ROUTES.HISTORY]: 'history',
  [ROUTES.SETTINGS]: 'settings',
} as const;
