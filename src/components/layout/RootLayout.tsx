/**
 * RootLayout component - Main layout wrapper with header and navigation
 * Requirements: 1.1 - Dashboard landing page
 * Requirements: 7.1 - Bottom navigation bar with tabs for Home, History, Settings
 */

import { Outlet } from 'react-router-dom';
import { AppShell } from './AppShell';
import { Header } from './Header';
import { BottomNavigation } from './BottomNavigation';

/**
 * RootLayout wraps all pages with consistent layout:
 * - Header at the top
 * - Main content area (via Outlet)
 * - Bottom navigation for mobile
 */
export function RootLayout() {
  return (
    <AppShell
      header={<Header />}
      footer={<BottomNavigation />}
    >
      <Outlet />
    </AppShell>
  );
}

export default RootLayout;
